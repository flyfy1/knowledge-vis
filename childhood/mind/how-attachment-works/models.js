/* How attachment works: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   - ch2  the secure base as a control loop: alarm sets the wanted distance, comfort takes the alarm down (closed form).
   - ch4  the 32 samples of van IJzendoorn and Kroonenberg 1988: chi-square between and within countries, and the exact
          binomial range that sampling alone would give.
   - ch5  what r = .25 means: two bell-shaped scores, a line for "secure", groups by the parent's sensitivity.
   - ch6  the same model read forwards: 100 secure and 100 insecure children and a line for "marked difficulty".
   - ch7  stability over years: a chain that forgets and a root that stays.
   - ch9  how big a difference a study of a given size would notice.
   UMD: window.AttachModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AttachModels = factory();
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
  const WORLD = { secure: 0.516, avoidant: 0.147, resistant: 0.102, disorg: 0.235, studies: 285, pairs: 20720 }; // Madigan et al. 2023
  // regions in Madigan et al. 2023: secure, avoidant, resistant, disorganised (%), number of samples
  const REGIONS = { africa: [59.6, 10.7, 7.3, 22.4, 4], asia: [62.2, 8.9, 19.2, 9.7, 5], europe: [56.6, 14.8, 8.4, 20.2, 57], israel: [54.9, 5.6, 18.7, 20.8, 6], namerica: [49.7, 15.2, 9.7, 25.4, 203], samerica: [44.2, 22.9, 21.7, 11.2, null] };
  // van IJzendoorn and Kroonenberg 1988, table 1: avoidant (A), secure (B), resistant (C) in each of the 32 samples
  const SAMPLES = {
    de: [[7, 31, 2], [24, 16, 6], [17, 30, 3]],
    gb: [[16, 54, 2]],
    nl: [[33, 98, 5], [13, 20, 4], [6, 30, 3], [14, 21, 4]],
    se: [[11, 38, 2]],
    il: [[7, 47, 28], [1, 29, 6]],
    jp: [[5, 24, 7], [0, 41, 19]],
    cn: [[9, 18, 9]],
    us: [[22, 70, 13], [17, 28, 2], [9, 45, 11], [15, 37, 8], [11, 29, 1], [31, 61, 9], [5, 34, 9], [3, 62, 1], [46, 118, 48], [5, 30, 5], [8, 18, 13], [11, 25, 4], [7, 25, 7], [4, 50, 5], [9, 20, 8], [7, 30, 6], [10, 30, 10], [40, 85, 13]],
  };
  const COUNTRIES = ['gb', 'se', 'jp', 'nl', 'us', 'il', 'de', 'cn']; // from the highest secure share to the lowest
  const R = { sens: 0.25, sensM: 0.26, sensF: 0.21, trans: 0.31, transOld: 0.47 }; // Madigan 2024; Verhage 2016
  const D = { ext: 0.31, extSSP: 0.18, int: 0.15, soc: 0.39, train: 0.20, trainSens: 0.33 }; // Fearon 2010; Groh 2012, 2014; Bakermans-Kranenburg 2003
  const BEIP = { stay: 0.175, foster: 0.492, never: 0.647 };

  /* ───────── ch2: the secure base ───────── */
  // Alarm jumps by a at each fright and fades with time constant tau (minutes; how fast comfort works). The wanted distance
  // is 1 − alarm; the child gets there with lag theta. All settings OWN; distance 1 = as far as this child roams when calm.
  const LOOP = { a: 0.6, tau: 1.5, slow: 5, theta: 0.4, at: [2, 6], end: 12, far: 0.8 };
  function distance(t, P) {
    P = Object.assign({}, LOOP, P);
    let f = 0;
    for (const s of P.at) if (t > s) { const u = t - s; f += P.a * P.tau / (P.tau - P.theta) * (Math.exp(-u / P.tau) - Math.exp(-u / P.theta)); }
    return clamp(1 - f, 0, 1);
  }
  function loopStats(P) {
    P = Object.assign({}, LOOP, P);
    const dt = 0.005; let far = 0, n = 0, back = Infinity, dipped = false;
    for (let t = dt / 2; t < P.end; t += dt) { const d = distance(t, P); n++; if (d >= P.far) far++; if (t > P.at[0] && t < P.at[1]) { if (d < P.far) dipped = true; else if (dipped && back === Infinity) back = t - P.at[0]; } }
    return { share: far / n, back: dipped ? back : 0 }; // back: minutes after the first fright; 0 hardly moved, Infinity not before the second
  }

  /* ───────── ch4: the 1988 table ───────── */
  const flat = [].concat(...Object.values(SAMPLES));
  const sum3 = rows => rows.reduce((s, r) => [s[0] + r[0], s[1] + r[1], s[2] + r[2]], [0, 0, 0]);
  const TOTAL = sum3(flat), N88 = TOTAL[0] + TOTAL[1] + TOTAL[2], P88 = TOTAL.map(v => v / N88);
  const size = r => r[0] + r[1] + r[2];
  const chi = rows => rows.reduce((s, r) => s + r.reduce((q, v, j) => { const e = size(r) * P88[j]; return q + (v - e) * (v - e) / e; }, 0), 0);
  const country = k => sum3(SAMPLES[k]);
  function partition() { const total = chi(flat), between = chi(COUNTRIES.map(country)); return { total, between, within: total - between, us: chi(SAMPLES.us) - chi([country('us')]), df: (flat.length - 1) * 2 }; }
  function binomRange(n, p) { // central 95% of an exact binomial, as counts
    let q = Math.pow(1 - p, n), c = q, lo = -1, hi = n;
    for (let k = 0; k <= n; k++) { if (k) { q *= (n - k + 1) / k * p / (1 - p); c += q; } if (lo < 0 && c >= 0.025) lo = k; if (c >= 0.975) { hi = k; break; } }
    return { lo, hi };
  }
  function outside(j) { // samples whose own share lies outside what sampling around the pooled share would give
    return flat.filter(r => { const b = binomRange(size(r), P88[j]); return r[j] < b.lo || r[j] > b.hi; }).length;
  }

  /* ───────── ch5: what a correlation means ───────── */
  // Two standard bell-shaped scores with correlation r. "Secure" is above the line that a share `base` passes. OWN: treating
  // the pooled r as a correlation between two continuous scores.
  function secureIn(r, base, x0, x1) { // share secure among those whose own score lies between x0 and x1
    const c = -PhiInv(base), s = Math.sqrt(1 - r * r), n = 2000, a = Math.max(-8, x0), b = Math.min(8, x1), h = (b - a) / n;
    let up = 0, all = 0;
    for (let i = 0; i <= n; i++) { const x = a + i * h, w = (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * phi(x); all += w; up += w * Phi((r * x - c) / s); }
    return up / all;
  }
  function groups(r, base, cut) { const z = cut === 'quarter' ? PhiInv(0.75) : 0; return { hi: secureIn(r, base, z, 8), lo: secureIn(r, base, -8, -z), var: r * r }; }

  /* ───────── ch6: reading it forwards ───────── */
  const dToR = d => d / Math.sqrt(d * d + 4);
  // guess: of one insecure and one secure child, how often the insecure one has the higher score
  function outcome(d, line, base) { // line: share of secure children beyond the line (OWN)
    base = base == null ? WORLD.secure : base;
    const ins = Phi(PhiInv(line) + d), sec = line;
    return { sec, ins, wasSecure: base * sec / (base * sec + (1 - base) * ins), guess: Phi(d / Math.SQRT2), r: dToR(d) };
  }

  /* ───────── ch7: stability ───────── */
  // R: correlation of two measurements taken together; s: share of the standing kept from one year to the next; f: share of
  // the stable part that never moves. chain: R·s^t. root: R·(f + (1 − f)·s^t). Defaults OWN.
  const STAY = { R: 0.35, s: 0.75, f: 0.4 };
  const chain = (t, P) => { P = Object.assign({}, STAY, P); return P.R * Math.pow(P.s, t); };
  const rooted = (t, P) => { P = Object.assign({}, STAY, P); return P.R * (P.f + (1 - P.f) * Math.pow(P.s, t)); };
  const POINTS = [ // years between the two measurements (midpoints of the published age bands, OWN placing), correlation
    { t: 0.5, r: 0.32, k: 'a' }, { t: 1, r: 0.20, k: 'a' }, { t: 3.3, r: 0.31, k: 'a' }, // Opie 2021
    { t: 20, r: 0.44, k: 'b' }, // Waters 2000, kappa, 50 people; the .39 of Fraley 2002 and Pinquart 2013 pools all intervals and has no place on this axis
    { t: 17.6, r: 0.14, k: 'c' }, // Pinquart 2013
    { t: 16.8, r: 0.04, k: 'd' }, { t: 15.6, r: 0.12, k: 'd' }, // Groh 2014
  ];

  /* ───────── ch9: what a study can notice ───────── */
  const POWER = { base: 0.65, diff: 0.20, n: 14 }; // diff OWN; base as in Bilgin, Wolke 2021; n is the size of the arms when the sleep trial began
  function power(p1, p2, n1, n2) { // two-sided 5% test of two shares, bell-curve approximation
    const p = (p1 * n1 + p2 * n2) / (n1 + n2), s0 = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2)), s1 = Math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2), d = Math.abs(p1 - p2);
    return Phi((d - 1.959964 * s0) / s1) + Phi((-d - 1.959964 * s0) / s1);
  }
  function needed(p1, p2, ratio) { // total number for an 80% chance, group sizes n1 = ratio·n2
    ratio = ratio || 1; let n = 4; while (n < 1e6 && power(p1, p2, ratio * n / (1 + ratio), n / (1 + ratio)) < 0.8) n++; return n;
  }

  return { fmt, clamp, rng, gauss, phi, Phi, PhiInv, WORLD, REGIONS, SAMPLES, COUNTRIES, R, D, BEIP,
    LOOP, distance, loopStats, flat, size, TOTAL, N88, P88, country, chi, partition, binomRange, outside,
    secureIn, groups, dToR, outcome, STAY, chain, rooted, POINTS, POWER, power, needed };
});
