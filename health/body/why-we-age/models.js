/* Why we age: the page's models.
   - ch1  Gompertz–Makeham mortality from age 30: h(x) = A + g30·2^((x − 30)/D). A is the age-independent ("Makeham")
          part, g30 the age-dependent part at 30, D the mortality-rate doubling time (about 8 years in human adults).
          Survival has a closed form: H(x) = A(x − 30) + g30·D/ln2·(2^((x − 30)/D) − 1), S = e^(−H). In the pure
          Gompertz case (A = 0) halving g30 moves every quantile of the age at death later by exactly D years.
   - ch2  Hamilton's force of selection in a population that does not age at all (Medawar's thought experiment): adults
          die only of outside causes at a constant yearly rate e, breed at a constant rate from maturity on, and the
          population is stationary (r = 0). A variant that kills its carrier at age a costs the share of lifetime
          reproduction still to come, s(a) = e^(−e·(a − mat)) for a ≥ mat (1 before). Mutation–selection balance for
          a dominant harmful variant: frequency ≈ μ/s.
   - ch3  antagonistic pleiotropy in the same population, yearly ages 0–120: a variant adds b to fecundity at ages 15–29
          and an extra yearly death risk c from age L on. Fitness = lifetime reproduction R0 relative to the wild type;
          frequency follows p' = p·w/(p·w + 1 − p) per generation. The cost in a protected world is measured on the
          ch1 curve (years of life expectancy at 15 lost by carriers).
   - ch4  reliability theory (Gavrilov and Gavrilova 2001): an organism is n vital blocks in series; each block has
          redundant elements in parallel that fail at a constant rate k (no ageing in any part). Fully built (m working
          elements each): block survival 1 − (1 − e^(−kt))^m (Weibull-like hazard). Built with defects (the number of
          working elements is Poisson with mean λ, blocks with none excluded): block survival
          (1 − e^(−λe^(−kt)))/(1 − e^(−λ)), hazard k·u·e^(−u)/(1 − e^(−u)) with u = λe^(−kt) (Gompertz-like, then a
          plateau at n·k).
   - ch8  a period life table, yearly ages 0–120: infant death probability q0, a child hazard at 1–14, then the ch1
          Gompertz–Makeham hazard (with its own parameters) from 15 on. e0 = Σ L(x), L(x) = (l(x) + l(x + 1))/2,
          except L(0) = l(1) + 0.1·d(0) (infant deaths fall early in the first year).
   - ch9  slowing ageing from a treatment age T on (the ch1 curve): the age-dependent part grows with doubling time
          D/(1 − X) after T, and a share f of it is removed (one cause of old-age death "cured").
   Every parameter is chosen for the model unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.AgeingModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AgeingModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const LN2 = Math.log(2);
  // first x in [lo, hi] where a decreasing function f crosses level v (bisection)
  function crossDown(f, v, lo, hi) {
    if (f(lo) <= v) return lo;
    if (f(hi) > v) return Infinity;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) > v) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  /* ───────── ch1: Gompertz–Makeham ───────── */
  // A and g30 chosen so that the yearly death risk is about 0.08% at 30 and about 5% at 80, roughly a rich country today
  // with both sexes together (illustrative; BRIEF.md). D = 8 years is the usual round figure for human adults.
  const GM = { A: 0.0002, g30: 0.0006, D: 8, from: 30 };
  function gm(P) {
    const p = Object.assign({}, GM, P || {});
    const b = LN2 / p.D;
    const h = x => p.A + p.g30 * Math.pow(2, (x - p.from) / p.D);
    const H = x => p.A * (x - p.from) + p.g30 / b * (Math.pow(2, (x - p.from) / p.D) - 1);
    const S = x => Math.exp(-H(x));
    const dens = x => h(x) * S(x);
    const median = crossDown(S, 0.5, p.from, 200);
    const p1 = crossDown(S, 0.01, p.from, 200);
    const p90 = crossDown(S, 0.9, p.from, 200);
    // mean age at death: from + ∫ S (Simpson, step 0.05 years, to where S is negligible)
    let mean = p.from; { const end = Math.min(260, crossDown(S, 1e-12, p.from, 260)), n = Math.max(2, 2 * Math.ceil((end - p.from) / 0.1)), dx = (end - p.from) / n;
      let s = S(p.from) + S(end); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * S(p.from + i * dx); mean += s * dx / 3; }
    // modal age at death: maximum of the density on a 0.01-year grid
    let mode = p.from, best = -1; for (let x = p.from; x <= 160; x += 0.01) { const d = dens(x); if (d > best) { best = d; mode = x; } }
    return { p, b, h, H, S, dens, median, mean, mode, p1, p90, s80: S(80), s100: S(100), h30: h(30), h80: h(80) };
  }
  // the age at which the yearly death risk reaches a level (Gompertz part plus Makeham part)
  function ageAtHazard(P, v) { const G = gm(P); return G.p.from + G.p.D * Math.log2((v - G.p.A) / G.p.g30); }

  /* ───────── ch2: force of selection (Hamilton), no ageing ───────── */
  const SEL = { ext: 0.05, mat: 15, age: 60, mu: 1e-5 };
  function sel(P) {
    const p = Object.assign({}, SEL, P || {});
    const s = a => (a < p.mat ? 1 : Math.exp(-p.ext * (a - p.mat)));
    const sa = s(p.age), s20 = s(20);
    const q = Math.min(1, p.mu / sa), q20 = p.mu / s20;
    // the age at which a variant's cost falls below its mutation rate: selection can no longer hold it down
    const blind = p.mat + Math.log(1 / p.mu) / p.ext;
    return { p, s, sa, s20, q, q20, ratio: q / q20, blind, alive: Math.exp(-p.ext * p.age) };
  }

  /* ───────── ch3: antagonistic pleiotropy ───────── */
  const AP = { ext: 0.05, mat: 15, b: 0.1, early: 30, c: 0.01, late: 60, p0: 0.01, gens: 300 };
  function lifeR0(p, carrier) {
    let l = 1, R0 = 0;
    for (let x = 0; x <= 120; x++) {
      const fec = x >= p.mat ? 1 * (carrier && x < p.early ? 1 + p.b : 1) : 0;
      R0 += l * fec;
      const hz = p.ext + (carrier && x >= p.late ? p.c : 0);
      l *= Math.exp(-hz);
    }
    return R0;
  }
  // remaining life expectancy at 15 on the ch1 curve (extended back to 15), with an extra hazard c from age L on
  function e15(c, L) {
    const h = x => GM.A + GM.g30 * Math.pow(2, (x - 30) / GM.D) + (x >= L ? c : 0);
    let l = 1, e = 0; const dx = 0.05;
    for (let x = 15; x < 160; x += dx) { const l2 = l * Math.exp(-h(x + dx / 2) * dx); e += (l + l2) / 2 * dx; l = l2; if (l < 1e-12) break; }
    return e;
  }
  function ap(P) {
    const p = Object.assign({}, AP, P || {});
    const Rw = lifeR0(p, false), Rv = lifeR0(p, true), w = Rv / Rw;
    const traj = [p.p0]; let half = null;
    for (let g = 1; g <= p.gens; g++) { const q = traj[g - 1]; const n = q * w / (q * w + 1 - q); traj.push(n); if (half == null && n >= 0.5) half = g; }
    const lost = e15(0, 999) - e15(p.c, p.late);
    return { p, Rw, Rv, w, traj, half, final: traj[p.gens], lost };
  }

  /* ───────── ch4: reliability (Gavrilov) ───────── */
  // n, lam and k tuned so that the defect model gives a yearly risk near 0.08% at 30 and a doubling time near 8 years
  const REL = { n: 1000, lam: 16, k: 0.01, mode: 'defects' };
  function rel(P) {
    const p = Object.assign({}, REL, P || {});
    const m = Math.max(1, Math.round(p.lam));
    let hb, Sb;
    if (p.mode === 'defects') {
      const z = 1 - Math.exp(-p.lam);
      Sb = t => (1 - Math.exp(-p.lam * Math.exp(-p.k * t))) / z;
      hb = t => { const u = p.lam * Math.exp(-p.k * t); return u < 1e-9 ? p.k : p.k * u * Math.exp(-u) / -Math.expm1(-u); };
    } else {
      Sb = t => 1 - Math.pow(-Math.expm1(-p.k * t), m);
      hb = t => { const F = -Math.expm1(-p.k * t); return m * Math.pow(F, m - 1) * p.k * Math.exp(-p.k * t) / (1 - Math.pow(F, m)); };
    }
    const h = t => p.n * hb(t);
    const S = t => Math.pow(Sb(t), p.n);
    const dbl = (a, c) => (c - a) / Math.log2(h(c) / h(a));
    const median = crossDown(S, 0.5, 0, 400);
    return { p, m, h, S, h30: h(30), dbl4080: dbl(40, 80), dbl80100: dbl(80, 100), plateau: p.n * p.k, median };
  }

  /* ───────── ch8: life table ───────── */
  // presets are illustrative shapes, not any country's table: "high" is roughly the level of an industrial country
  // around 1900, "low" roughly a rich country today (BRIEF.md)
  const LT = {
    high: { q0: 0.15, child: 0.008, A: 0.005, g30: 0.0022, D: 8.5 },
    low: { q0: 0.004, child: 0.0002, A: 0.0002, g30: 0.0006, D: 8 },
  };
  function life(P) {
    const p = Object.assign({}, LT.high, P || {});
    const hAd = x => p.A + p.g30 * Math.pow(2, (x - 30) / p.D);
    const l = [1], d = [];
    for (let x = 0; x <= 120; x++) {
      let q;
      if (x === 0) q = p.q0;
      else if (x < 15) q = 1 - Math.exp(-p.child);
      else { // integrate the adult hazard over the year
        q = 1 - Math.exp(-(p.A + p.g30 / (LN2 / p.D) * (Math.pow(2, (x + 1 - 30) / p.D) - Math.pow(2, (x - 30) / p.D))));
      }
      if (x === 120) q = 1;
      d.push(l[x] * q); l.push(l[x] * (1 - q));
    }
    const L = x => (x === 0 ? l[1] + 0.1 * d[0] : (l[x] + l[x + 1]) / 2);
    const eAt = a => { let s = 0; for (let x = a; x <= 120; x++) s += L(x); return s / l[a]; };
    const e0 = eAt(0), e15 = eAt(15) + 15, e65 = eAt(65);
    let modal = 15; for (let x = 15; x <= 120; x++) if (d[x] > d[modal]) modal = x;
    let p1 = 120; for (let x = 0; x <= 120; x++) if (l[x] < 0.01) { p1 = x; break; }
    const under5 = 1 - l[5];
    return { p, l, d, e0, e15, e65, modal, p1, under5, hAd };
  }

  /* ───────── ch9: slowing ageing from age T ───────── */
  const SLOW = { T: 50, X: 0.1, f: 0 };
  function slow(P) {
    const p = Object.assign({}, SLOW, P || {});
    const base = gm({}), g = base.p;
    const gT = g.g30 * Math.pow(2, (p.T - 30) / g.D);
    const hNew = x => (x < p.T ? base.h(x) : g.A + (1 - p.f) * gT * Math.pow(2, (x - p.T) * (1 - p.X) / g.D));
    // conditional on reaching T: survival, mean, median and share reaching 100, by integration (step 0.02 years)
    const run = hf => { let l = 1, e = 0, med = null, s100 = null; const dx = 0.02; const curve = [[p.T, 1]];
      for (let x = p.T; x < 300; x += dx) { const l2 = l * Math.exp(-hf(x + dx / 2) * dx); e += (l + l2) / 2 * dx;
        if (med == null && l2 < 0.5) med = x + dx * (l - 0.5) / (l - l2);
        if (s100 == null && x + dx >= 100 - 1e-9) s100 = l2;
        l = l2; if (Math.abs((x - p.T) % 0.5) < dx / 2) curve.push([x + dx, l]); if (l < 1e-10) break; }
      return { e, med, s100, curve }; };
    const B = run(base.h), N = run(hNew);
    return { p, base: B, now: N, gain: N.e - B.e, eqDelay: g.D * Math.log2(1 / (1 - p.f)) };
  }

  return {
    fmt, clamp, crossDown, LN2,
    GM, gm, ageAtHazard,
    SEL, sel,
    AP, ap, lifeR0, e15,
    REL, rel,
    LT, life,
    SLOW, slow,
  };
});
