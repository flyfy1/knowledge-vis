/* How cancer starts: the page's models. Every rate, patch count and tissue size is this page's own unless BRIEF.md names a
   source; none of them describes a particular person, and no model takes a reader's own details.
   - ch3  a k-step chain. A cell line must pass through k changes in order; each change has the same chance u per year.
          The exact hazard of finishing at age t is u^k t^(k-1)/(k-1)!, so log hazard rises (k-1)-fold with log age.
          REAL holds SEER's age-specific colorectal incidence, 2013-2017 (CSR 1975-2017, Table 6.10).
   - ch4  a ring of stem-cell patches (a Moran process with selection). Each replacement: one patch is emptied and a
          neighbour's descendant fills it, the fitter neighbour more often; a new driver appears with chance mu.
   - ch7  the ch3 chain with one or two rates multiplied while a person smokes, so that stopping early and stopping late
          differ; scaled to the published 16 % lung cancer death risk of a man who never stops.
   - ch9  tumours with log-normally distributed growth rates and a steady stream of onsets: which ones one round finds.
   - ch10 a lesion of M cells: how many cells resistant to one drug, and to two, are expected before treatment starts.
          The factor F = 1 + s b / (d' - b) comes from Bozic et al. 2013 (eLife 2:e00747) and reproduces their table.
   UMD: window.CancerModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CancerModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const parts = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (parts[1] ? '.' + parts[1] : '');
  }
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const fact = k => { let f = 1; for (let i = 2; i <= k; i++) f *= i; return f; };
  function logSlope(xs, ys) {                                                  // least-squares slope of log y on log x
    const X = xs.map(Math.log), Y = ys.map(Math.log), n = X.length;
    const mx = X.reduce((a, b) => a + b, 0) / n, my = Y.reduce((a, b) => a + b, 0) / n;
    let num = 0, den = 0;
    for (let i = 0; i < n; i++) { num += (X[i] - mx) * (Y[i] - my); den += (X[i] - mx) * (X[i] - mx); }
    return num / den;
  }
  function invnorm(p) {                                                        // Acklam's approximation, enough for a grid
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.3577518672690, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const pl = 0.02425;
    let q, r;
    if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - pl) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }

  /* ───────── ch3: a chain of k changes ───────── */
  // SEER 2013-2017, colon and rectum, invasive, both sexes, all races, new cases per 100,000 per year, by age group
  const REAL = {
    age: [27.5, 32.5, 37.5, 42.5, 47.5, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5, 82.5],
    rate: [3.1, 6.1, 10.8, 19.4, 33.3, 61.8, 67.8, 88.2, 118.1, 146.2, 188.3, 234.6],
  };
  // the real rate at any age, straight-line between the mid-points of SEER's five-year bands
  function realAt(a) {
    const A = REAL.age, R = REAL.rate;
    if (a <= A[0]) return R[0];
    for (let i = 0; i < A.length - 1; i++) if (a <= A[i + 1]) return R[i] + (a - A[i]) / (A[i + 1] - A[i]) * (R[i + 1] - R[i]);
    return R[R.length - 1];
  }
  const realRatio = (lo, hi) => realAt(hi) / realAt(lo);
  function realSlope(lo, hi) {
    const a = [], r = [];
    REAL.age.forEach((x, i) => { if (x >= lo && x <= hi) { a.push(x); r.push(REAL.rate[i]); } });
    return logSlope(a, r);
  }
  const CH = { k: 6, u: 0.0022, lines: 1e6, T: 85 };
  function chain(P) {
    const o = Object.assign({}, CH, P || {});
    // Armitage and Doll's approximation: it ignores the lines that have already finished, so it runs a little high
    const h = t => o.lines * Math.pow(o.u, o.k) * Math.pow(t, o.k - 1) / fact(o.k - 1);   // completions per year, per line-set
    const cum = t => 1 - Math.exp(-o.lines * Math.pow(o.u * t, o.k) / fact(o.k));
    const ages = REAL.age.filter(a => a <= o.T);
    return { o, h, cum, per100k: t => h(t) * 1e5, slope: o.k - 1, ages,
      model: ages.map(a => h(a) * 1e5), r5080: h(80) / h(50), risk80: cum(80),
      fitSlope: logSlope(ages, ages.map(a => h(a))) };
  }
  // the same chain without the approximation: one line's waiting time for k changes is Erlang(k, u)
  function erlang(k, u, t) {
    const e = Math.exp(-u * t);
    const pdf = Math.pow(u, k) * Math.pow(t, k - 1) * e / fact(k - 1);
    let left = 0;
    for (let j = 0; j < k; j++) left += e * Math.pow(u * t, j) / fact(j);       // P(fewer than k changes so far)
    return { pdf, hazard: pdf / left, approx: Math.pow(u, k) * Math.pow(t, k - 1) / fact(k - 1) };
  }

  /* ───────── ch4: a ring of stem-cell patches ───────── */
  const TIS = { N: 2000, mu: 2.2e-5, s: 0.06, years: 70, per: 40 };            // per: replacement events per patch per year
  function tissue(P, seed) {
    const o = Object.assign({}, TIS, P || {}), R = rng((seed || 1) * 7919 + 17);
    const id = new Int32Array(o.N), fit = new Float64Array(o.N);                // id 0 = no driver
    fit.fill(1);
    let next = 1;
    const snap = [], every = 5;
    const covered = () => { let c = 0; for (let i = 0; i < o.N; i++) if (id[i]) c++; return c / o.N; };
    const count = () => { const m = new Map(); for (let i = 0; i < o.N; i++) if (id[i]) m.set(id[i], (m.get(id[i]) || 0) + 1); return m; };
    const take = y => { const m = count(); return { year: y, covered: covered(), clones: m.size, biggest: m.size ? Math.max.apply(null, Array.from(m.values())) / o.N : 0, id: Int32Array.from(id) }; };
    snap.push(take(0));
    for (let y = 1; y <= o.years; y++) {
      for (let e = 0; e < o.N * o.per; e++) {
        const i = Math.floor(R() * o.N), L = (i + o.N - 1) % o.N, Rt = (i + 1) % o.N;
        const p = R() * (fit[L] + fit[Rt]) < fit[L] ? L : Rt;                   // the fitter neighbour fills the gap more often
        id[i] = id[p]; fit[i] = fit[p];
        if (R() < o.mu) { id[i] = next++; fit[i] = fit[i] * (1 + o.s); }        // a new driver on top of whatever is there
      }
      if (y % every === 0 || y === o.years) snap.push(take(y));
    }
    return { o, snap, at: y => snap.reduce((b, s) => (Math.abs(s.year - y) < Math.abs(b.year - y) ? s : b), snap[0]) };
  }
  // with no advantage at all, every replacement puts back a mutant with chance mu, so the expected share is this
  const neutralCovered = (mu, per, years) => 1 - Math.pow(1 - mu, per * years);
  // On a ring, a clone stays in one piece, so the number of patches it holds is a birth-and-death chain with two moving
  // edges: it grows when one of the two patches just outside it is emptied and a clone patch fills it, r/(1+r) of the
  // time, and shrinks when one of its own two edge patches is emptied and the wild-type side fills it, 1/(1+r) of the
  // time. The two ends of the chain are not like the middle: a clone of one patch has two wild-type neighbours, so it is
  // lost for certain whenever its own patch is emptied, and a clone of N-1 patches swallows the last patch for certain.
  // Those two states make the ring differ from a plain Moran process, so the fixation chance is summed, not closed-form.
  function moranFix(s, N) {
    const r = 1 + s;
    const up = c => (c === N - 1 ? 1 / N : (2 / N) * r / (1 + r));
    const down = c => (c === 1 ? 1 / N : (2 / N) / (1 + r));
    let sum = 0, prod = 1;
    for (let j = 1; j <= N - 1; j++) { prod *= down(j) / up(j); sum += prod; }
    return 1 / (1 + sum);
  }
  // the same thing counted by running the ring itself, patch by patch: one patch starts with a driver, nothing else mutates
  function fixSim(N, s, trials, seed) {
    const R = rng((seed || 5) * 15485863 + 3);
    let won = 0;
    for (let t = 0; t < trials; t++) {
      const id = new Uint8Array(N), fit = new Float64Array(N);
      fit.fill(1);
      id[0] = 1; fit[0] = 1 + s;
      let c = 1, guard = 0;
      while (c > 0 && c < N && guard++ < 4e6) {
        const i = Math.floor(R() * N), L = (i + N - 1) % N, Rt = (i + 1) % N;
        const p = R() * (fit[L] + fit[Rt]) < fit[L] ? L : Rt;
        if (id[i] !== id[p]) c += id[p] ? 1 : -1;
        id[i] = id[p]; fit[i] = fit[p];
      }
      if (c === N) won++;
    }
    return won / trials;
  }

  /* ───────── ch7: smoking as an early or a late change ───────── */
  // early and late are the two free numbers of this lab. They were not picked by hand: a grid search over both multipliers
  // chose the pair that comes closest to the five published figures at once — Peto et al. 2000's cumulative risk of lung
  // cancer death by 75 for British men at 1990 rates (2 / 3 / 6 / 10 % for stopping at 30 / 40 / 50 / 60, and about 0.4 %
  // for a lifelong non-smoker). Two numbers fitted to five, so the agreement is a fit, not a prediction.
  const SM = { k: 6, early: 34, late: 7, start: 20, quit: 200, T: 75, where: 'both', h: 0.02, target: 0.16 };
  function smoke(P) {
    const o = Object.assign({}, SM, P || {});
    const m = Array(o.k).fill(1);
    if (o.where === 'first' || o.where === 'both') m[0] = o.early;
    if (o.where === 'last' || o.where === 'both') m[o.k - 2] = o.late;
    if (o.where === 'all') { const g = Math.pow(o.early * o.late, 1 / o.k); for (let j = 0; j < o.k; j++) m[j] = g; }
    const run = quit => {
      const x = Array(o.k).fill(0), curve = []; let H = 0;
      for (let i = 0; i < Math.round(o.T / o.h); i++) {
        const t = (i + 0.5) * o.h, on = t >= o.start && t < quit;
        let prev = 1; const flow = [];
        for (let j = 0; j < o.k; j++) { flow.push((on ? m[j] : 1) * prev); prev = x[j]; }
        H += flow[o.k - 1] * o.h;
        for (let j = 0; j < o.k - 1; j++) x[j] += flow[j] * o.h;
        if ((i + 1) % Math.round(1 / o.h) === 0) curve.push({ age: Math.round((i + 1) * o.h), H });
      }
      return { H, curve };
    };
    const ever = run(1e9), scale = ever.H > 0 ? -Math.log(1 - o.target) / ever.H : 0;
    const risk = q => 1 - Math.exp(-scale * run(q).H);
    return { o, m, scale, now: risk(o.quit), risk, ever: o.target, never: risk(-1),
      curve: run(o.quit).curve.map(p => ({ age: p.age, risk: 1 - Math.exp(-scale * p.H) })),
      curveEver: ever.curve.map(p => ({ age: p.age, risk: 1 - Math.exp(-scale * p.H) })) };
  }

  /* ───────── ch9: one screening round, and which tumours it finds ───────── */
  // The diameter doubles every `dbl` years (one diameter doubling is three volume doublings, so this is not the cell-number
  // doubling time of ch5). The spread across tumours is log-normal, fitted here to the three figures measured in Norway
  // (Weedon-Fekjaer 2008): a mean of 1.7 years from 10 mm to 20 mm, 5 % under 1.2 months and 5 % over 6.3 years. The
  // detection curve goes through their 26 % at 5 mm and 91 % at 10 mm. The starting size and the size at which a tumour
  // makes itself felt are this page's own, and the growth law is held to apply outside the 10-20 mm range it was fitted in.
  const SC = { med: 0.79, sd: 1.26, start: 0.02, sym: 25, s5: 0.26, s10: 0.91, grid: 2000, slowYears: 20 };
  function screen(P) {
    const o = Object.assign({}, SC, P || {});
    const l5 = Math.log(o.s5 / (1 - o.s5)), l10 = Math.log(o.s10 / (1 - o.s10));
    const b = (l10 - l5) / Math.log(2), a = l5 - b * Math.log(5);               // logistic in log diameter through both points
    const sens = d => 1 / (1 + Math.exp(-(a + b * Math.log(d))));
    const dbl = q => Math.exp(Math.log(o.med) + o.sd * invnorm(q));             // the q-th quantile of the growth-rate spread
    const steps = Math.log2(o.sym / o.start);                                   // doublings from the starting size to symptoms
    let inc = 0, incT = 0, det = 0, detT = 0, slow = 0, big = 0;
    const rows = [];
    for (let i = 0; i < o.grid; i++) {
      const q = (i + 0.5) / o.grid, T = dbl(q);                                 // one onset per class per year: equal incidence
      let hit = 0, slowHit = 0;
      for (let j = 0; j < 400; j++) {                                           // integrate over its silent life, in years
        const f = (j + 0.5) / 400, d = o.start * Math.pow(2, f * steps), w = steps * T / 400;
        const s = sens(d);
        hit += s * w;                                                           // expected finds per year of onsets
        if ((1 - f) * steps * T > o.slowYears) slowHit += s * w;                // still this many years from symptoms
      }
      inc += 1; incT += T; det += hit; detT += hit * T; slow += slowHit;
      if (T > 4) big += hit;
      rows.push({ q, T, life: steps * T, hit });
    }
    return { o, sens, dbl, steps, rows,
      meanIncident: incT / inc,                                                 // mean doubling time of all tumours that arise
      meanFound: detT / det,                                                    // mean doubling time of those one round finds
      bias: (detT / det) / (incT / inc),
      slowShare: slow / det,                                                    // share of finds that are 20+ years from symptoms
      over4: big / det,
      perOnset: det };                                                          // finds per year of onsets: the backlog found
  }

  /* ───────── ch10: how many cells already resist ───────── */
  const RS = { M: 1e9, u: 1e-9, n1: 50, n2: 50, n12: 1, b: 0.14, d: 0.13, dT: 0.17 };
  // Bozic et al. 2013, Table 1: the chance that two drugs given together fail, by the number of cells in the lesion, when
  // one mutation (n12 = 1) or no mutation (n12 = 0) makes a cell resistant to both. Theirs, for comparison, not recomputed.
  const BOZIC = [{ M: 8.5e8, cross: 0.677, none: 0.001 }, { M: 1.3e9, cross: 0.828, none: 0.002 }, { M: 1.6e9, cross: 0.881, none: 0.002 },
    { M: 2.0e10, cross: null, none: 0.026 }, { M: 5.4e10, cross: null, none: 0.068 }, { M: 1.0e11, cross: null, none: 0.128 },
    { M: 1.7e11, cross: null, none: 0.203 }, { M: 2.6e11, cross: null, none: 0.283 }];
  function resist(P) {
    const o = Object.assign({}, RS, P || {});
    const surv = 1 - o.d / o.b;                                                 // chance a single new lineage is not lost by chance
    const F = 1 + surv * o.b / (o.dT - o.b);                                    // lineages already there, plus those arising as the lesion shrinks
    const fail = x => 1 - Math.exp(-F * x);                                     // Poisson: the chance that at least one is there
    return { o, surv, F,
      linesOne: o.M * o.n1 * o.u,                                               // resistant lineages expected, not cells
      linesBoth: o.M * o.n12 * o.u,
      linesDouble: o.M * o.n1 * o.n2 * o.u * o.u,
      failMono: fail(o.M * o.n1 * o.u),
      failDual: fail(o.M * o.n12 * o.u),                                        // only a cell resistant to both matters
      failSeq: fail(o.M * (o.n12 + o.n2) * o.u),                                // this page's own: the clone resistant to drug 1 regrows to M, then needs to resist drug 2
      failPreOnly: fail(o.M * o.n1 * o.n2 * o.u * o.u) };                       // a lower bound: only double mutants already present
  }

  return { fmt, rng, fact, logSlope, invnorm, REAL, realAt, realRatio, realSlope, CH, chain, erlang, TIS, tissue, neutralCovered, moranFix,
    fixSim, SM, smoke, SC, screen, RS, BOZIC, resist };
});
