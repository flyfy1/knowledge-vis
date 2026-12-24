/* What plastic is: the page's models. Constants marked "mine" are this page's settings; the others are published (see BRIEF.md).
   - ch2  chain growth: every step the chain goes on with chance p = 1 − 1/N or stops for good. Lengths are geometric.
   - ch3  one polyethylene chain in a melt: a random walk of stiff (Kuhn) pieces. Size and stiff length from Everaers et al. 2020,
          Table 1 (413 K); knots counted as mass ÷ entanglement mass; melting point from Broadhurst 1962: measured n-paraffins from
          his Table 2 up to 43 carbons (straight lines between six of them), his formula from 44.
   - ch4  stiffness against temperature. Below the softening range every material here is a 3 GPa glass; above it the stiffness
          is a rubber's, or, while crystals last, a value set by the crystalline share (log scale, straight line through two
          polyethylenes). Place and width of the polystyrene drop follow one measured curve (Agbossou et al. 1993, 5 Hz).
   - ch7  wear from the surface at a steady rate (µm a year), rates from Chamas et al. 2020, Table 1.
   - ch10 a recycling loop: each round returns collected × kept; an optional limit on the number of rounds.
   UMD: window.PlasticModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PlasticModels = factory();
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
  // about n significant figures, never in e-notation
  function sig(x, n) { if (!isFinite(x) || x === 0) return fmt(x); const e = Math.floor(Math.log10(Math.abs(x))), k = Math.pow(10, e - n + 1); return fmt(Math.round(x / k) * k, Math.max(0, n - 1 - e)); }
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ───────── ch2: chains that stop at random ───────── */
  // N = average length; chance of stopping at each step = 1/N
  function grow(N, count, seed) {
    const R = rng(seed), q = 1 / N, L = [];
    for (let i = 0; i < count; i++) L.push(N <= 1 ? 1 : 1 + Math.floor(Math.log(1 - R()) / Math.log(1 - q)));
    let s = 0, s2 = 0, mx = 0; for (const x of L) { s += x; s2 += x * x; if (x > mx) mx = x; }
    return { L, mean: s / count, massMean: s2 / s, ratio: s2 * count / (s * s), max: mx };
  }
  const chain = {
    // share of chains with length ≤ m, and share of the mass in chains longer than m
    below: (N, m) => 1 - Math.pow(1 - 1 / N, Math.floor(m)),
    massAbove: (N, m) => { const p = 1 - 1 / N; m = Math.floor(m); return Math.pow(p, m) * (1 + m * (1 - p)); },
    ratio: N => 2 - 1 / N,
    density: (N, x) => Math.exp(-x / N) / N,
  };
  const carothers = p => 1 / (1 - p);

  /* ───────── ch3: one polyethylene chain ───────── */
  const PE = { r2m: 1.25, lK: 13.7, MK: 150.4, rho: 0.785, Me: 1250, MeLo: 828, MeHi: 2600 }; // Å²·mol/g, Å, g/mol, g/cm³, g/mol
  const WAX = [[25, 53.55], [28, 61.25], [30, 65.45], [36, 75.95], [40, 81.55], [43, 85.35]]; // carbons, measured °C (Broadhurst 1962, Table 2)
  const massOf = n => 14.027 * n + 2.016;
  const paraffinTm = n => 414.3 * (n - 1.5) / (n + 5) - 273.15;
  function melt(n) {
    if (n >= 44) return paraffinTm(n);
    if (n <= WAX[0][0]) return WAX[0][1];
    for (let i = 1; i < WAX.length; i++) if (n <= WAX[i][0]) { const [a, x] = WAX[i - 1], [b, y] = WAX[i]; return x + (y - x) * (n - a) / (b - a); }
    return WAX[WAX.length - 1][1];
  }
  function coil(n) {
    const M = massOf(n), nK = M / PE.MK, R = Math.sqrt(PE.r2m * M) / 10, Rg = R / Math.sqrt(6);
    const perVol = PE.rho * 602.214 / M; // chains per nm³
    return { n, M, nK, R, L: nK * PE.lK / 10, knots: M / PE.Me, knotsLo: M / PE.MeHi, knotsHi: M / PE.MeLo, guests: perVol * 4 / 3 * Math.PI * Rg ** 3, tm: melt(n) };
  }
  // a walk of k unit steps in space, seen from the front: [x, y] points
  function walk(k, seed) {
    const R = rng(seed), P = [[0, 0]]; let x = 0, y = 0, z = 0;
    for (let i = 0; i < k; i++) { const c = 2 * R() - 1, s = Math.sqrt(1 - c * c), a = 2 * Math.PI * R(); x += s * Math.cos(a); y += s * Math.sin(a); z += c; P.push([x, y]); }
    return { P, end2: x * x + y * y + z * z };
  }

  /* ───────── ch4: stiffness against temperature ───────── */
  // tg, tm in °C; cr = crystalline share; rub = stiffness once loose and without crystals, Pa; d = how far above tg the middle of
  // the measured drop lies; flow = where it starts to run, °C (mine, from usual moulding temperatures). Sources: BRIEF.md.
  const MAT = {
    ps: { tg: 100, tm: null, cr: 0, rub: 1e6, d: 16.5, flow: 200 }, pvc: { tg: 80, tm: null, cr: 0, rub: 4e6, d: 0, flow: 170 },
    pet: { tg: 70, tm: 265, cr: 0.25, rub: 1e6, d: 0, flow: 273 },
    hdpe: { tg: -125, tm: 135, cr: 0.75, rub: 1e6, d: 0, flow: 143 }, ldpe: { tg: -125, tm: 111, cr: 0.5, rub: 1e6, d: 0, flow: 119 },
  };
  const STIFF = { glass: 3e9, hd: 1.42e9, ld: 0.26e9, w: 5, wm: 3, soft: 1e3 }; // Pa; w read off the polystyrene curve; wm, soft: mine
  STIFF.b = Math.log10(STIFF.hd / STIFF.ld) / 0.25; STIFF.a = Math.log10(STIFF.ld) - 0.5 * STIFF.b;
  // Fox mixing rule; the plasticiser's constant is set so that 50 parts per 100 of PVC give −10 °C (one laboratory's measurement)
  const K0 = 273.15, FOXW = 50 / 150, plT = FOXW / (1 / (K0 - 10) - (1 - FOXW) / (K0 + MAT.pvc.tg));
  const soften = w => 1 / (w / plT + (1 - w) / (K0 + MAT.pvc.tg)) - K0;
  const sgm = x => 1 / (1 + Math.exp(-Math.max(-60, Math.min(60, x))));
  function tgOf(o) { return o.mat === 'pvc' ? soften(o.oil || 0) : MAT[o.mat].tg; }
  function stiffness(o, T) {
    const m = MAT[o.mat], g = sgm((tgOf(o) + m.d - T) / STIFF.w), left = m.tm == null ? 0 : sgm((m.tm - T) / STIFF.wm); // left: crystals not yet melted
    const loose = Math.log10(m.rub), warm = loose + left * (STIFF.a + STIFF.b * m.cr - loose);
    let e = g * Math.log10(STIFF.glass) + (1 - g) * warm;
    if (!o.net) { const f = sgm((T - m.flow - 8) / 3); e = e * (1 - f) + Math.log10(STIFF.soft) * f; }
    return Math.pow(10, e);
  }
  function phase(o, T) {
    const m = MAT[o.mat], mid = tgOf(o) + m.d;
    if (T > m.flow) return o.net ? 'net' : 'melt';
    if (T < mid - 10) return 'glass';
    if (T <= mid + 10) return 'edge';
    if (m.tm != null && T < m.tm) return 'tough';
    return 'rubber';
  }

  /* ───────── ch7: wearing away from the surface ───────── */
  // µm a year: [mean, low, high]; null where the table gives no range
  const WEAR = {
    hdpeSea: [4.3, 0, 11], hdpeLand: [1.0, 0.91, 1.1], hdpeSun: [9.5, 4.5, 22], ldpeSea: [15, 0, 37], petSun: [110, null, null], petLand: [0, null, null], bagLand: [270, 20, 1400], bagSea: [16, 7.5, 29],
  };
  // a sheet loses mass evenly; a ball shrinks. sides: how many faces of the sheet are attacked
  function wear(o) {
    const h = o.h, k = o.k, s = o.shape === 'ball' ? 0 : (o.sides || 1);
    if (!(k > 0)) return { half: Infinity, all: Infinity, left: () => 1 };
    if (!s) { const r = h / 2; return { half: r * (1 - Math.cbrt(0.5)) / k, all: r / k, left: t => Math.pow(Math.max(0, 1 - k * t / r), 3) }; }
    return { half: h / 2 / (s * k), all: h / (s * k), left: t => Math.max(0, 1 - s * k * t / h) };
  }

  /* ───────── ch10: the loop ───────── */
  // c = collected, y = kept after sorting and processing, cap = most rounds the material stands (Infinity: no limit)
  function loop(o) {
    const r = o.c * o.y, cap = o.cap == null ? Infinity : o.cap, uses = []; let left = 1, total = 0;
    for (let i = 0; i <= Math.min(cap, 4000); i++) { if (i < 60) uses.push(left); total += left; left *= r; if (left < 1e-12) break; }
    return { r, uses, total, noCap: r < 1 ? 1 / (1 - r) : Infinity };
  }

  return { fmt, sig, rng, grow, chain, carothers, PE, WAX, massOf, paraffinTm, melt, coil, walk, MAT, STIFF, plT, soften, tgOf, stiffness, phase, WEAR, wear, loop };
});
