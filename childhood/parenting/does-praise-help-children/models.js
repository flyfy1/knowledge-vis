/* Does praise help children?: models. Runs in the browser and in node; no DOM, no text.
   Scores are in standard deviations (SD) unless a comment says otherwise. Two halves of a group get the two conditions. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.PraiseModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const Z95 = 1.959964, Z80 = 0.841621;
  const fmt = (x, d) => { const s = Math.abs(x).toFixed(d == null ? 0 : d); return (x < 0 && Number(s) !== 0 ? '−' : '') + s.replace(/\B(?=(\d{3})+(?!\d))/, ','); };

  /* seeded random numbers: mulberry32 and Box–Muller */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const normal = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
  /* normal distribution function, by the complementary error function (Numerical Recipes, error below 1.2e-7) */
  function Phi(x) {
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const e = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - e / 2 : e / 2;
  }
  /* chance that an estimate with true value d and standard error se lies more than 1.96 se from zero, on either side */
  const detect = (d, se) => 1 - Phi(Z95 - d / se) + Phi(-Z95 - d / se);

  /* ch2: the same experiment again. n children in each of two groups; the spread is taken as known. */
  const seTwo = n => Math.sqrt(2 / n);
  function repeats(d, n, count, seed) { const R = rng(seed), se = seTwo(n), out = []; for (let i = 0; i < count; i++) { const v = d + se * normal(R); out.push({ v, lo: v - Z95 * se, hi: v + Z95 * se, sig: Math.abs(v) > Z95 * se }); } return out; }
  function again(d, n) { const p = detect(d, seTwo(n)); return { one: p, oneOfThree: 3 * p * (1 - p) * (1 - p), wrong: Phi(-d / seTwo(n)) }; }
  const anyOf = k => 1 - Math.pow(0.95, k);

  /* ch3: easy or hard? A pupil expects each hard try to add b points (of 100) to the chance of solving hard tasks and values each point at V;
     a solved task counts +1, a failed one −c. The belief moves a fifth of the way towards what a try really added, a. All settings are this page's. */
  const TASK = { easy: 0.9, hard: 0.4, cap: 0.95, V: 0.2, k: 0.2, rounds: 20 };
  const need = (ph, c) => Math.max(0, (TASK.easy - ph) * (1 + c) / TASK.V);
  function choose(b, c, a) {
    const log = []; let ph = TASK.hard, hard = 0;
    for (let r = 0; r < TASK.rounds; r++) { const w = need(ph, c), go = b >= w - 1e-9; log.push({ b, need: w, ph, go }); if (go) { hard++; b += TASK.k * (a - b); ph = Math.min(TASK.cap, ph + a / 100); } }
    return { log, hard, ph };
  }

  /* ch5: one school, one year before and one year with the programme, n pupils each year */
  const rise = (d, n) => Phi(d / seTwo(n));
  const perGroup = d => 2 * Math.pow((Z95 + Z80) / d, 2);
  function schools(d, n, count, seed) { const R = rng(seed), se = seTwo(n); return Array.from({ length: count }, () => d + se * normal(R)); }

  /* ch6: two groups of pupils with gains a and b; share s in the first; half of each group gets the lesson; N pupils in all */
  const mix = (a, b, s) => a * s + b * (1 - s);
  const seGroup = m => Math.sqrt(4 / m);
  const seGap = (N, s) => Math.sqrt(4 / (N * s) + 4 / (N * (1 - s)));
  const luck = (N, s) => Math.sqrt(2 / Math.PI) * seGap(N, s); // average size of the gap that luck alone makes
  const gapPower = (a, b, s, N) => detect(a - b, seGap(N, s));
  const gapNeeds = (a, b, s) => Math.pow((Z95 + Z80) / (a - b), 2) * (4 / s + 4 / (1 - s));
  function trial(a, b, s, N, seed) { const R = rng(seed), g = (t, m) => { const se = seGroup(m), v = t + se * normal(R); return { v, lo: v - Z95 * se, hi: v + Z95 * se }; }; return [g(a, N * s), g(b, N * (1 - s))]; }

  /* ch8: K studies of N pupils; true effects spread around mu with standard deviation tau (random-effects model) */
  const K = 60;
  function pile(mu, tau, N, seed) {
    const R = rng(seed), v = 4 / N, est = [];
    for (let i = 0; i < K; i++) { const t = mu + tau * normal(R); est.push({ t, y: t + Math.sqrt(v) * normal(R) }); }
    const m = est.reduce((s, e) => s + e.y, 0) / K, q = est.reduce((s, e) => s + (e.y - m) * (e.y - m), 0) / (K - 1), se = Math.sqrt(q / K);
    return { est, m, lo: m - Z95 * se, hi: m + Z95 * se };
  }
  const spread = (mu, tau, N) => ({ lo: mu - Z95 * tau, hi: mu + Z95 * tau, real: tau * tau / (tau * tau + 4 / N), pos: tau ? Phi(mu / tau) : mu > 0 ? 1 : 0, half: Z95 * Math.sqrt((tau * tau + 4 / N) / K) });
  const REVIEWS = { mb: { mu: 0.05, tau: Math.sqrt(0.005) }, bu: { mu: 0.135, tau: 0.43 / (2 * Z95) }, ti: { mu: 0.09, tau: 0.62 / (2 * Z95) } };

  /* published figures drawn on the page; sources in BRIEF.md. the redo rows are worked out from the authors' open data (change on the main test, scaled as in their script). */
  const FIG = {
    first: { effort: [1.21, 1.63, 38], ability: [-0.92, 1.53, 39], praised: [0.13, 1.57, 46] }, // 1998, study 1: change from first to last set
    redo: [['h1', 0.288, 95, 95], ['h2', 0.005, 74, 74], ['h3', 0.231, 71, 70]],
    beijing: { ability: [0.11, 1.15, 37], effort: [1.03, 1.27, 35], none: [1.13, 1.34, 31], finals: [[7.32, 1.25], [7.54, 1.15], [8.06, 1.18]] },
    nation: { low: 0.10, lowD: 0.11, lowN: 6320, high: 0.01, highN: 6170, math: [33, 36] },
    trials: [['us1', 0.10, 0.04, 0.16], ['us2', 0.01, -0.03, 0.06], ['e1', -0.01, -0.04, 0.01], ['e2', 0, -0.02, 0.02], ['e3', 0, -0.03, 0.03]],
    bench: [['a', 0.03], ['b', 0.11], ['c', 0.20]],
    who: [['a', 0.05], ['b', 0.10], ['c', 0.14], ['d', 0.18]],
    three: [['a', 0.05, 0.02, 0.09, -0.09, 0.19], ['b', 0.14, 0.06, 0.22, -0.08, 0.35], ['c', 0.09, null, null, -0.22, 0.40]],
    talk: { all: 3, person: 16, process: 18, other: 66 },
  };
  const seD = (d, n1, n2) => Math.sqrt(1 / n1 + 1 / n2 + d * d / (2 * (n1 + n2)));
  const dOf = (p, q) => { const [m1, s1, n1] = p, [m2, s2, n2] = q; return (m1 - m2) / Math.sqrt(((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / (n1 + n2 - 2)); };
  /* a difference in SD with its 95% interval */
  const ci = (d, n1, n2) => ({ d, lo: d - Z95 * seD(d, n1, n2), hi: d + Z95 * seD(d, n1, n2) });
  const between = (p, q) => ci(dOf(p, q), p[2], q[2]);

  return { fmt, rng, normal, Phi, detect, seTwo, repeats, again, anyOf, TASK, need, choose, rise, perGroup, schools, mix, seGroup, seGap, luck, gapPower, gapNeeds, trial, K, pile, spread, REVIEWS, FIG, seD, ci, between, dOf, Z95 };
});
