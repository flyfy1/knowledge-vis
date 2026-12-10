/* Why populations shrink and age: the page's models.
   - life table   a Siler hazard mu(x) = L*(a1*exp(-b1*x) + a2) + sqrt(L)*a3*exp(b3*x); one level L is solved by bisection so that
                  life expectancy at birth equals the e0 the reader sets. The senescent term is the Gompertz law. TUNED, a toy
                  table, not any country's.
   - fertility    age-specific fertility rates f(x) = TFR * g(x), g a normal shape over ages 15-49 (mean 29, sd 5.5) renormalised.
   - ch1 / ch4 / ch8 / ch9  the cohort-component projection (Leslie-style, one-year ages 0-109, two sexes): each year every
                  one-year group survives to the next age, women aged 15-49 have f(x) births, births split by the sex ratio at
                  birth, net migrants are added with a young-adult age profile. The starting population is the stable
                  population of a past regime (TFR0, e0 at start), built from the model itself.
   - ch2          net reproduction rate NRR = sum f(x) * l_f(x + 0.5) / (1 + SRB); replacement TFR = TFR / NRR; the long-run
                  growth factor per year is the Euler-Lotka root.
   - ch3 / ch7    a cohort fertility model: each birth cohort of women has a completed fertility and a mean age of childbearing;
                  period TFR in year t sums the rates of all cohorts at their age in year t (tempo and quantum, Bongaarts and
                  Feeney 1998). Ch7 reuses it for a policy that moves births earlier and adds births.
   UMD: window.PopModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PopModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const AGES = 110;           // ages 0..109; nobody passes 110 in the toy
  const SRB = 1.05;           // boys per girl at birth (biological norm about 1.05)

  /* ───────── life table ───────── */
  const SIL = { a1: 0.012, b1: 1.6, a2: 0.0002, a3: 0.000025, b3: 0.098 };
  function cumHaz(x, L) {
    const s = Math.sqrt(L);
    return L * (SIL.a1 / SIL.b1 * (1 - Math.exp(-SIL.b1 * x)) + SIL.a2 * x) + s * SIL.a3 / SIL.b3 * (Math.exp(SIL.b3 * x) - 1);
  }
  const surv = (x, L) => Math.exp(-cumHaz(x, L));
  function e0Of(L) {   // life expectancy at birth, trapezoid on 0.05-year steps to age 130
    let s = 0, h = 0.05, prev = 1;
    for (let x = h; x <= 130 + 1e-9; x += h) { const v = surv(x, L); s += (prev + v) / 2 * h; prev = v; }
    return s;
  }
  const levelCache = new Map();
  function levelFor(e0) {   // bisection on log L: e0 falls as L rises
    const k = Math.round(e0 * 1000) / 1000;
    if (levelCache.has(k)) return levelCache.get(k);
    let lo = Math.log(1e-3), hi = Math.log(400);
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (e0Of(Math.exp(mid)) > e0) lo = mid; else hi = mid; }
    const L = Math.exp((lo + hi) / 2); levelCache.set(k, L); return L;
  }
  // a life table for one sex: lmid[x] = survival from birth to the middle of age x (x + 0.5); p[x] = lmid[x+1] / lmid[x]
  function table(e0) {
    const L = levelFor(e0), lmid = [], p = [];
    for (let x = 0; x < AGES; x++) lmid.push(surv(x + 0.5, L));
    for (let x = 0; x < AGES; x++) p.push(x + 1 < AGES ? lmid[x + 1] / lmid[x] : 0);
    return { e0, L, lmid, p, l: x => surv(x, L) };
  }
  const GAP = 5;   // women live about 5 years longer than men in the toy (e0 of women = E + 2.5, men = E - 2.5)
  const tables = E => ({ f: table(E + GAP / 2), m: table(E - GAP / 2) });

  /* ───────── fertility schedule ───────── */
  function schedule(tfr, mean, sd) {
    mean = mean == null ? 29 : mean; sd = sd == null ? 5.5 : sd;
    const g = new Array(AGES).fill(0); let s = 0;
    for (let x = 15; x <= 49; x++) { g[x] = Math.exp(-0.5 * Math.pow((x + 0.5 - mean) / sd, 2)); s += g[x]; }
    return g.map(v => tfr * v / s);
  }

  /* ───────── ch2: NRR, replacement and the Euler-Lotka root ───────── */
  function nrr(P) {
    P = Object.assign({ tfr: 1.0, e0: 80, srb: SRB }, P);
    const tf = table(P.e0 + GAP / 2), f = schedule(P.tfr);
    let R0 = 0, R1 = 0;
    for (let x = 15; x <= 49; x++) { const v = f[x] * tf.lmid[x] / (1 + P.srb); R0 += v; R1 += v * (x + 1); }
    const T = R1 / R0;                                      // mean generation length (birth to the daughter's entry at age 0)
    const lam = lotka(f, tf.lmid, P.srb);
    const rep = P.tfr / R0;                                  // TFR that gives NRR = 1 with this mortality and sex ratio
    const s30 = tf.l(29);                                    // a girl's chance to reach the mean age of childbearing
    return { P, R0, T, lam, r: Math.log(lam), rep, s30, gen2: R0 * R0, century: Math.pow(lam, 100), halve: R0 < 1 ? Math.log(0.5) / Math.log(lam) : Infinity };
  }
  // the discrete Euler-Lotka equation: sum f(x) lmid_f(x) / (1+srb) * lam^-(x+1) = 1
  function lotka(f, lmid, srb) {
    const F = lam => { let s = 0; for (let x = 15; x <= 49; x++) s += f[x] * lmid[x] / (1 + srb) * Math.pow(lam, -(x + 1)); return s - 1; };
    let lo = 0.8, hi = 1.2;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (F(mid) > 0) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }

  /* ───────── the cohort-component projection ───────── */
  // the stable population of a regime (tfr, e0), scaled to `total` (millions)
  function stable(tfr, e0, total, srb) {
    srb = srb == null ? SRB : srb;
    const T = tables(e0), f = schedule(tfr), lam = lotka(f, T.f.lmid, srb);
    const F = [], Mm = []; let s = 0;
    for (let x = 0; x < AGES; x++) { const d = Math.pow(lam, -(x + 1)); F.push(d * T.f.lmid[x] / (1 + srb)); Mm.push(d * T.m.lmid[x] * srb / (1 + srb)); s += F[x] + Mm[x]; }
    const k = total / s;
    return { F: F.map(v => v * k), M: Mm.map(v => v * k), lam };
  }
  // net migrants by age (share of the year's total), a young-adult profile centred on 27
  const MIG = (() => { const w = []; let s = 0; for (let x = 0; x < AGES; x++) { const v = x <= 65 ? Math.exp(-0.5 * Math.pow((x - 27) / 8, 2)) : 0; w.push(v); s += v; } return w.map(v => v / s); })();

  // the starting country: the stable population of TFR 3.0 and life expectancy 65; from year 0 fertility is `tfr` and life
  // expectancy moves to `e0` over `ramp` years
  const CH1 = { tfr0: 3.0, e00: 65, total: 100, tfr: 1.2, e0: 82, mig: 0, years: 100, ramp: 40 };
  function project(P) {
    P = Object.assign({}, CH1, P);
    const st = P.start || stable(P.tfr0, P.e00, P.total);
    let F = st.F.slice(), Mm = st.M.slice();
    const f = schedule(P.tfr);
    const L0 = [levelFor(P.e00 + GAP / 2), levelFor(P.e00 - GAP / 2)], L1 = [levelFor(P.e0 + GAP / 2), levelFor(P.e0 - GAP / 2)];
    const tableAt = t => {   // log of the mortality level moves linearly from the start to the target over `ramp` years
      const w = P.ramp > 0 ? Math.min(1, t / P.ramp) : 1;
      return [0, 1].map(s => { const L = Math.exp(Math.log(L0[s]) + w * (Math.log(L1[s]) - Math.log(L0[s]))); const lm = []; for (let x = 0; x < AGES; x++) lm.push(surv(x + 0.5, L)); return lm; });
    };
    // row 0 records the births of the year before the change, at the old fertility tfr0
    const f0 = schedule(P.tfr0); let B0 = 0; for (let x = 15; x <= 49; x++) B0 += F[x] * f0[x];
    const rows = [snap(0, F, Mm, B0, 0)];
    for (let t = 0; t < P.years; t++) {
      const [lf, lm] = tableAt(t + 0.5);
      let B = 0; for (let x = 15; x <= 49; x++) B += F[x] * f[x];
      const NF = new Array(AGES).fill(0), NM = new Array(AGES).fill(0);
      for (let x = 0; x + 1 < AGES; x++) { NF[x + 1] = F[x] * lf[x + 1] / lf[x]; NM[x + 1] = Mm[x] * lm[x + 1] / lm[x]; }
      NF[0] = B / (1 + SRB) * lf[0]; NM[0] = B * SRB / (1 + SRB) * lm[0];
      const tot = F.reduce((a, b) => a + b, 0) + Mm.reduce((a, b) => a + b, 0);
      const mig = P.mig / 1000 * tot;
      for (let x = 0; x < AGES; x++) { NF[x] += mig / 2 * MIG[x]; NM[x] += mig / 2 * MIG[x]; }
      F = NF; Mm = NM;
      rows.push(snap(t + 1, F, Mm, B, mig));
    }
    let peak = rows[0], tPeak = 0;
    rows.forEach((r, i) => { if (r.total > peak.total) { peak = r; tPeak = i; } });
    return { P, rows, peak, tPeak, at: y => rows[y] };
  }
  function snap(t, F, Mm, B, mig) {
    const tot = F.reduce((a, b) => a + b, 0) + Mm.reduce((a, b) => a + b, 0);
    const band = (a, b) => { let s = 0; for (let x = a; x <= Math.min(b, AGES - 1); x++) s += F[x] + Mm[x]; return s; };
    let acc = 0, med = 0;
    for (let x = 0; x < AGES; x++) { const v = F[x] + Mm[x]; if (acc + v >= tot / 2) { med = x + (tot / 2 - acc) / v; break; } acc += v; }
    return { t, F: F.slice(), M: Mm.slice(), total: tot, births: B, mig, med, band, s65: band(65, 200) / tot, s014: band(0, 14) / tot };
  }

  /* ───────── ch4: momentum ───────── */
  const CH4 = { tfr0: 3.0, e0: 75, years: 150 };
  function momentum(P) {
    P = Object.assign({}, CH4, P);
    const st = stable(P.tfr0, P.e0, 100);
    const rep = nrr({ tfr: 1, e0: P.e0 }).rep;   // replacement TFR for this mortality
    const pr = project({ start: st, tfr0: P.tfr0, e00: P.e0, e0: P.e0, tfr: rep, mig: 0, years: P.years, ramp: 0 });
    const end = pr.rows[P.years].total, M = end / 100;
    // years until 90% of the eventual change has happened
    let t90 = P.years; for (let i = 0; i < pr.rows.length; i++) if (Math.abs(pr.rows[i].total - 100) >= 0.9 * Math.abs(end - 100)) { t90 = i; break; }
    // Keyfitz (1971): M = b * e0 / (r * mu) * (R0 - 1) / R0, with b the birth rate of the initial stable population,
    // r its growth rate, mu the mean age of childbearing in the stationary population and e0 the (female) life expectancy
    const n0 = nrr({ tfr: P.tfr0, e0: P.e0 });
    const f = schedule(1), tf = table(P.e0 + GAP / 2);
    let a = 0, b2 = 0; for (let x = 15; x <= 49; x++) { a += f[x] * tf.lmid[x]; b2 += f[x] * tf.lmid[x] * (x + 0.5); }
    const mu = b2 / a;
    const s0 = pr.rows[0], f0 = schedule(P.tfr0);
    let B0 = 0; for (let x = 15; x <= 49; x++) B0 += st.F[x] * f0[x];
    const birthRate = B0 / s0.total, ef = P.e0 + GAP / 2;
    const keyfitz = birthRate * ef / (n0.r * mu) * (n0.R0 - 1) / n0.R0;
    return { P, pr, rep, M, t90, keyfitz, under15: s0.s014, birthRate, mu };
  }

  /* ───────── ch8: dependency over time with a retirement age ───────── */
  const CH8 = { tfr: 1.2, e0: 82, R: 65, repl: 0.5 };
  function dependency(P) {
    P = Object.assign({}, CH8, P);
    const pr = project({ tfr: P.tfr, e0: P.e0, years: 80 });
    const ratio = (row, R) => row.band(R, 200) / row.band(20, R - 1);       // retirees per worker-age person
    const rows = pr.rows.map(r => ({ t: r.t, old: ratio(r, P.R), old65: ratio(r, 65), rate: P.repl * ratio(r, P.R) }));
    // the retirement age (whole years) that would keep year 50's ratio at or below year 0's ratio at 65
    const target = ratio(pr.rows[0], 65);
    let Rneed = null; for (let R = 60; R <= 80; R++) if (ratio(pr.rows[50], R) <= target) { Rneed = R; break; }
    return { P, pr, rows, at: y => rows[y], Rneed, target };
  }

  /* ───────── ch3 / ch7: moving births in time (tempo and quantum) ─────────
     A stationary baseline: every cohort of women has completed fertility cf, spread over ages 15-49 by a normal shape with
     mean m0. A timing change moves each birth that would have happened at time tau to tau' = tau + d(tau) (d > 0 postpones,
     d < 0 brings forward); a quantum change multiplies births that land inside a window. Each one-year slice of births is
     cut into SUB pieces and dropped into the period year it lands in; period TFR(t) is the sum landing in year t, a cohort's
     completed fertility the sum over its own pieces. Bongaarts and Feeney (1998): TFR' = TFR / (1 - r), r the yearly change
     of the period mean age. */
  const SUB = 100;
  function moveBirths(P, d, bonus, t0, t1) {
    // a continuous age density (normal, sd 4.5, cut to 15-50), sampled at SUB points per year of age
    const N = 35 * SUB, w = []; let ws = 0;
    for (let j = 0; j < N; j++) { const a = 15 + (j + 0.5) / SUB, v = Math.exp(-0.5 * Math.pow((a - P.m0) / 4.5, 2)); w.push(v); ws += v; }
    const n = t1 - t0 + 1;
    const tfr = new Array(n).fill(0), ages = new Array(n).fill(0), coh = new Map();
    for (let c = t0 - 50; c <= t1; c++) {
      let cf = 0;
      for (let j = 0; j < N; j++) {
        const age = 15 + (j + 0.5) / SUB, tau = c + age, sh = d(tau), t = tau + sh, v = P.cf * w[j] / ws * (1 + bonus(t));
        cf += v;
        const i = Math.floor(t) - t0;
        if (i >= 0 && i < n) { tfr[i] += v; ages[i] += v * (age + sh); }
      }
      coh.set(c, cf);
    }
    const rows = tfr.map((v, i) => ({ t: t0 + i, tfr: v, mean: ages[i] / v }));
    // r from a centred difference over five years, which smooths the year-to-year steps of the binning
    for (let i = 0; i < rows.length; i++) {
      const a = rows[Math.max(0, i - 2)], b = rows[Math.min(rows.length - 1, i + 2)];
      const r = (b.mean - a.mean) / Math.max(1, b.t - a.t);
      rows[i].r = r; rows[i].bf = rows[i].tfr / (1 - r);
    }
    return { rows, at: t => rows[t - t0], cohort: c => coh.get(c) };
  }
  function shape(mean, sd) { const g = []; let s = 0; for (let x = 15; x <= 49; x++) { const v = Math.exp(-0.5 * Math.pow((x + 0.5 - mean) / sd, 2)); g.push(v); s += v; } return g.map(v => v / s); }

  // ch3: during period years 0..D the period mean age of childbearing rises r years per year
  const CH3 = { cf: 1.8, r: 0.15, D: 20, m0: 26 };
  function tempo(P) {
    P = Object.assign({}, CH3, P);
    const s = P.r / (1 - P.r), tau1 = P.D / (1 + s);          // d(tau) = s * tau on [0, tau1], so tau' = tau (1 + s) covers [0, D]
    const d = tau => tau <= 0 ? 0 : s * Math.min(tau, tau1);
    const m = moveBirths(P, d, () => 0, -10, P.D + 30);
    let low = m.rows[0]; m.rows.forEach(r => { if (r.tfr < low.tfr) low = r; });
    const mid = m.at(Math.round(P.D / 2));
    let lost = 0; m.rows.forEach(r => { lost += P.cf - r.tfr; });
    const cf = [-60, -40, -30, -20, 0, 10].map(c => m.cohort(c));
    return { P, rows: m.rows, at: m.at, low, mid, theory: P.cf * (1 - P.r), shift: P.r * P.D, lost, cohortCF: cf };
  }
  // ch7: a policy for years 0..D brings births forward by up to A years (ramping over K years, back over K years after it ends)
  // and adds q births per woman to the period rate while it lasts
  const CH7 = { cf: 1.3, m0: 30, q: 0.05, A: 0.4, D: 8, K: 3 };
  function policy(P) {
    P = Object.assign({}, CH7, P);
    // a(tau): advance as a function of the original time; tau' = tau - a(tau)
    const a = tau => tau <= 0 ? 0 : tau < P.K ? P.A * tau / P.K : tau <= P.D ? P.A : tau < P.D + P.K ? P.A * (1 - (tau - P.D) / P.K) : 0;
    const m = moveBirths(P, tau => -a(tau), t => (t >= 0 && t < P.D ? P.q / P.cf : 0), -10, P.D + 30);
    let hi = m.rows[0], lo = m.rows[0];
    m.rows.forEach(r => { if (r.tfr > hi.tfr) hi = r; if (r.t >= P.D - 1 && r.tfr < lo.tfr) lo = r; });
    let best = 0; for (let c = -60; c <= P.D; c++) best = Math.max(best, m.cohort(c) - P.cf);
    const plateau = m.at(Math.max(P.K, Math.min(P.D - 1, P.K + 1)));
    let gain = 0; m.rows.forEach(r => { gain += r.tfr - P.cf; });
    return { P, rows: m.rows, at: m.at, hi, lo, best, plateau, gain };
  }

  /* ───────── dated readings used in the prose (approximate, from memory; see BRIEF.md) ───────── */
  const READINGS = {
    korea2023: 0.72, korea2024: 0.75, japan2024: 1.15, chinaBirths2016: 17.86, chinaBirths2023: 9.02, chinaBirths2024: 9.54,
    unPeak: 10.3, ihmePeak: 9.73, ihme2100: 8.79
  };

  return { fmt, clamp, AGES, SRB, SIL, surv, e0Of, levelFor, table, tables, schedule, nrr, lotka, stable, MIG, CH1, project,
    CH4, momentum, CH8, dependency, shape, moveBirths, CH3, tempo, CH7, policy, READINGS };
});
