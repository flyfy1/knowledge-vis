/* Can children wait: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   - ch2  how far a correlation can wander in a small sample (Fisher's z).
   - ch3  one background factor behind two scores: raw and adjusted coefficients, and what a training would do.
   - ch4  when to stop waiting (McGuire and Kable 2013): predicted remaining wait, discounting, quitting time.
   - ch6  the card sort by age: the logistic curve from Doebel and Zelazo's 2015 odds ratios.
   - ch8  near and far transfer: how much of a gain sits in the shared skill, and the sample size needed to see it.
   UMD: window.WaitModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WaitModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function solve(f, lo, hi) { // bisection for an increasing f
    for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (f(m) < 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  const PhiInv = p => solve(x => Phi(x) - p, -9, 9);

  /* ───────── published figures ───────── */
  // within and falk: Falk, Kosse and Pinger 2020, table 2 (correlation inside the 552; family background only held fixed)
  const WATTS = { n: 918, nFocal: 552, raw: 0.236, bg: 0.081, all: 0.050, g1raw: 0.279, beh: -0.062, within: 0.286, falk: 0.137, ceilFocal: 0.45, ceilAll: 0.55, under20: 0.23, step: [0.230, 0.300, 0.234], corrMath: 0.37 };
  const SHODA = { lo: 0.42, hi: 0.57, n: 35, reached: 185, cohort: 653 };
  const AGE26 = { n: 702, eduRaw: 0.17, eduAdj: 0.04, bmiRaw: -0.17, bmiAdj: -0.07 };
  const COHORT = [{ s: 298.45, n: 165 }, { s: 359.36, n: 135 }, { s: 425.96, n: 540 }];
  const KIDD = { n: 14, cap: 15, broken: 181.57 / 60, kept: 722.43 / 60, fullKept: 9 / 14, fullBroken: 1 / 14, none: 6 };
  const CULT = { nso: 53 / 76, ger: 35 / 125 };
  const KASSAI = { near: 0.44, far: 0.11, pFar: 0.11, ciLo: -0.03, ciHi: 0.25 };

  /* ───────── ch2: the spread of r in samples of n ───────── */
  const atanh = r => 0.5 * Math.log((1 + r) / (1 - r));
  function rRange(r, n) { const z = atanh(r), se = 1 / Math.sqrt(n - 3); return { lo: Math.tanh(z - 1.959964 * se), hi: Math.tanh(z + 1.959964 * se), se }; }
  const rAbove = (r, n, cut) => 1 - Phi((atanh(cut) - atanh(r)) * Math.sqrt(n - 3));
  const rPdf = (x, r, n) => { const s = Math.sqrt(n - 3); return phi((atanh(x) - atanh(r)) * s) * s / (1 - x * x); };
  // how much a cap shrinks a correlation when a share q of a bell-shaped score sits at the cap
  function capFactor(q) { const c = PhiInv(1 - q), P = 1 - q, m = -phi(c) + c * q, m2 = P - c * phi(c) + c * c * q; return P / Math.sqrt(m2 - m * m); }

  /* ───────── ch3: a background factor behind waiting and later scores ───────── */
  // F stands for everything held fixed: family background and early abilities. F–W correlation a, F→A path g, W→A path b (standardised). Raw coefficient b + a·g; with F held fixed, b.
  // arrow 'back': F comes first, so training the wait passes on b. arrow 'path': waiting builds F, so it passes on b + a·g. Both are extremes.
  const CH3 = { a: 0.35, g: 0.45, b: 0.08 }; // OWN, chosen so that raw and adjusted come close to the published .236 and .081
  function background(P) {
    P = Object.assign({}, CH3, P);
    const raw = P.b + P.a * P.g, varA = P.g * P.g + P.b * P.b + 2 * P.a * P.g * P.b;
    return { raw, adj: P.b, share: 1 - P.b / raw, valid: varA < 1, train: P.arrow === 'path' ? raw : P.b };
  }

  function children(P, n, seed) { // simulated children for the scatter: background F, waiting W, achievement A
    P = Object.assign({}, CH3, P); const r = rng(seed), out = [], e = Math.sqrt(Math.max(0, 1 - (P.g * P.g + P.b * P.b + 2 * P.a * P.g * P.b)));
    for (let i = 0; i < n; i++) { const F = gauss(r), W = P.a * F + Math.sqrt(1 - P.a * P.a) * gauss(r); out.push({ F, W, A: P.g * F + P.b * W + e * gauss(r) }); }
    return out;
  }

  /* ───────── ch4: when to stop waiting ───────── */
  // Belief 'long': generalised Pareto with shape k, scale chosen so that the median is t0 minutes.
  // Belief 'bell': normal(t0, 0.3·t0) given that the time so far has passed.
  const CH4 = { k: 0.81, t0: 5, m: 1.5, delta: 0.95 };
  const slope = k => Math.pow(2, k) - 1;
  function remaining(t, P) {
    P = Object.assign({}, CH4, P);
    if (P.belief === 'bell') { const s = 0.3 * P.t0, u = Phi((t - P.t0) / s); return u > 1 - 1e-7 ? 0 : P.t0 + s * PhiInv((1 + u) / 2) - t; }
    return P.t0 + slope(P.k) * t;
  }
  const patience = P => { P = Object.assign({}, CH4, P); return Math.log(P.m) / -Math.log(P.delta); }; // longest wait still worth it
  function quitTime(P) { // 0: does not start; Infinity: never gives up
    P = Object.assign({}, CH4, P);
    const L = patience(P);
    if (P.t0 >= L) return 0;
    return P.belief === 'bell' || P.k <= 1e-9 ? Infinity : (L - P.t0) / slope(P.k);
  }

  /* ───────── ch6: the card sort by age ───────── */
  // Odds ratios for age and wording, and the paper's 41% at 3.5 years for all standard versions together (100 conditions
  // naming only the relevant feature, 21 naming both), fix the two curves. half: age at which 50% pass when both are named.
  const SORT = { p42: 0.41, nRel: 100, nBoth: 21, or2y: 10.35, orLabel: 2.13 };
  const logit = p => Math.log(p / (1 - p)), expit = x => 1 / (1 + Math.exp(-x));
  const sortB = Math.log(SORT.or2y) / 24, mixLabel = Math.log(SORT.orLabel) * SORT.nRel / (SORT.nRel + SORT.nBoth);
  SORT.half = 42 - (logit(SORT.p42) - mixLabel) / sortB;
  const passSort = (months, label) => expit(sortB * (months - SORT.half) + (label ? Math.log(SORT.orLabel) : 0));
  const passAll = months => expit(sortB * (months - SORT.half) + mixLabel); // all standard versions together
  const labelMonths = Math.log(SORT.orLabel) / sortB;

  /* ───────── ch8: transfer ───────── */
  // Every task score = shared skill + task-specific skill. If a share s of the gain d on the trained task sits in the
  // shared skill, a different task with the same mix gains s·d.
  const CH8 = { d: KASSAI.near, s: KASSAI.far / KASSAI.near };
  const farGain = (d, s) => d * s;
  const perGroup = d => d > 0 ? Math.ceil(2 * Math.pow((1.959964 + 0.841621) / d, 2)) : Infinity; // 80% power, two-sided 5%
  const superiority = d => Phi(d / Math.SQRT2);
  const overlap = d => 2 * Phi(-Math.abs(d) / 2);
  function ciFromP(est, p) { const se = Math.abs(est) / PhiInv(1 - p / 2); return { se, lo: est - 1.959964 * se, hi: est + 1.959964 * se }; }

  return { fmt, clamp, rng, gauss, children, phi, Phi, PhiInv, WATTS, SHODA, AGE26, COHORT, KIDD, CULT, KASSAI, rRange, rAbove, rPdf, capFactor, CH3, background,
    CH4, slope, remaining, patience, quitTime, SORT, sortB, passSort, passAll, labelMonths,
    CH8, farGain, perGroup, superiority, overlap, ciFromP };
});
