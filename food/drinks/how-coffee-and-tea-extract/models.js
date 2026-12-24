/* How coffee and tea extract: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.BrewModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}

/* ───── ch1: strength (TDS, % of the drink) and extraction yield (% of the dry coffee) ───── */
const cupYield = ({ dose, drink, tds }) => tds * drink / dose;              // drip: only what reached the cup
const soakYield = ({ dose, water, tds }) => water / dose * tds / (1 - tds / 100);   // immersion: the liquid held by the grounds counts too
function cup({ dose = 20, water = 300, tds = 1.4, hold = 2.5 } = {}) {       // hold: g of liquid kept by each g of grounds
  const drink = water - hold * dose;
  return { drink, solids: tds * drink / 100, drip: cupYield({ dose, drink, tds }), soak: soakYield({ dose, water, tds }), ratio: water / dose };
}

/* ───── ch2: soaking, after Liang (thesis ch. 3): a quick rinse to C0, then slow diffusion to Ceq ─────
   Measured at 5 g of water per g of coffee, median grind 972 µm, not stirred. Concentrations in %, k in 1/s. */
const SOAK = {
  4: { c0: 0.37, ceq: 3.71, k: { light: 1.134e-4, medium: 0.758e-4, dark: 0.472e-4 } },
  22: { c0: 0.86, ceq: 4.14, k: { light: 1.807e-4, medium: 0.934e-4, dark: 0.585e-4 } },
  94: { c0: 2.20, ceq: 4.31, k: { light: 27.48e-4, medium: 21.52e-4, dark: 13.11e-4 } },
};
const RATIO = 5;
function soak({ T = 94, roast = 'medium' } = {}) {
  const s = SOAK[T], k = s.k[roast], tds = t => s.ceq - (s.ceq - s.c0) * Math.exp(-k * t);
  const y = c => soakYield({ dose: 1, water: RATIO, tds: c });
  return { k, tds, yield: t => y(tds(t)), end: y(s.ceq), start: y(s.c0), rinse: s.c0 / s.ceq,
    at15: t => { const e = y(tds(t)); return e / (15 + e / 100); },         // the same yield in 15 g of water per g
    reach: (p = 0.95) => (s.c0 / s.ceq >= p ? 0 : Math.log((s.ceq - s.c0) / ((1 - p) * s.ceq)) / k) };
}
/* the 2021 equilibrium model: one constant for all dissolved matter */
const EQ = { K: 0.717, Emax: 30 };
const eqTds = R => EQ.K * EQ.Emax / (R + EQ.K * EQ.Emax / 100);
const eqYield = EQ.K * EQ.Emax;                                              // R·TDS/(1−TDS)

/* ───── ch3: grind. One size of large grain plus 0.05 mm dust ─────
   Stirred: k = 12 D / r², the relation the thesis fits to its stirred brews (D at 99 °C).
   Not stirred: the thesis found almost the same rate for the six grinds from 579 to 1319 µm, 0.069 ± 0.017 per minute, so it is a constant.
   DEPTH is chosen so that a 972 µm grain rinses 51.1 % at once. */
const D = 9.37e-11;                                                          // m²/s
const STILL = 0.069 / 60;                                                    // 1/s
const DUST = 50e-6;
const DEPTH = 486e-6 * (1 - Math.cbrt(1 - 0.511));
function grain({ size = 900, dust = 10, stirred = true } = {}) {
  const r = size / 2 * 1e-6, f = dust / 100, rinse = r <= DEPTH ? 1 : 1 - (1 - DEPTH / r) ** 3, k = stirred ? 12 * D / (r * r) : STILL;
  const part = t => rinse + (1 - rinse) * (1 - Math.exp(-k * t)), frac = t => f + (1 - f) * part(t);
  const left = p => (1 - p) / ((1 - f) * (1 - rinse) || 1e-12);
  return { r, k, rinse, part, frac, yield: t => eqYield * frac(t), reach: (p = 0.95) => (left(p) >= 1 ? 0 : -Math.log(left(p)) / k),
    dustArea: (f / DUST) / (f / DUST + (1 - f) / (2 * r)), area: 6 * (f / DUST + (1 - f) / (2 * r)) / (6 / 900e-6) };
}

/* ───── ch6: Rao & Fuller 2018. mL of 0.1 mol/L NaOH that take 40 mL of coffee to pH 6 and to pH 8 ───── */
const ACID = {
  brazil: { hot: [5.10, 3.17, 6.53], cold: [5.04, 2.83, 5.88] },
  ardi: { hot: [4.85, 3.62, 7.08], cold: [5.01, 2.55, 5.25] },
  yirgacheffe: { hot: [4.96, 3.83, 7.45], cold: [4.96, 2.58, 5.18] },
  myanmar: { hot: [4.92, 3.18, 6.40], cold: [5.13, 2.52, 5.32] },
  colombia: { hot: [4.99, 4.27, 7.85], cold: [5.00, 2.93, 5.52] },
  mexico: { hot: [4.95, 3.58, 6.68], cold: [5.08, 2.13, 4.75] },
};
const titrate = ([p0, a, b], v) => (v <= a ? p0 + (6 - p0) * v / a : v <= b ? 6 + 2 * (v - a) / (b - a) : 8);
const freeAcid = pH => 10 ** -pH * 0.040 * 1000;                             // mmol of H+ in 40 mL
const reserve = v => v * 0.1;                                                // mmol of base used

/* ───── ch8: caffeine out of 2 g of leaf in 200 mL (Ayakdaş 2025, Table 2; mean and standard error, mg) ───── */
const TEA = {
  green: { n: 12, 80: [[2, 11, 2.1], [5, 23, 2.8], [10, 28, 4.6]], 100: [[2, 15, 2.5], [5, 25, 3.1], [10, 27, 4.4]] },
  oolong: { n: 4, 80: [[2, 4, 1.6], [5, 11, 2.1], [10, 19, 3.7]], 100: [[2, 14, 3.9], [5, 25, 4.9], [10, 29, 2.4]] },
  black: { n: 41, 80: [[2, 14, 1.0], [5, 23, 1.4], [10, 28, 1.5]], 100: [[2, 17, 1.0], [5, 23, 1.3], [10, 27, 1.5]] },
};
const fits = {};
function teaFit(kind, T) {                                                   // least squares for A(1 − e^(−kt)), weighted by the standard errors
  const id = kind + T; if (fits[id]) return fits[id];
  let best = null;
  for (let k = 0.02; k <= 1.2; k += 0.001) {
    let a = 0, b = 0; for (const [t, y, se] of TEA[kind][T]) { const g = 1 - Math.exp(-k * t), w = 1 / (se * se); a += w * g * y; b += w * g * g; }
    const A = a / b; let err = 0; for (const [t, y, se] of TEA[kind][T]) err += ((A * (1 - Math.exp(-k * t)) - y) / se) ** 2;
    if (!best || err < best.err) best = { A, k, err };
  }
  return (fits[id] = best);
}
function steeps({ kind = 'black', T = 100, first = 0.5, next = 3 } = {}) {
  const f = teaFit(kind, T), a = 1 - Math.exp(-f.k * first), b = (1 - a) * (1 - Math.exp(-f.k * next)), c = (1 - a) * Math.exp(-f.k * next) * (1 - Math.exp(-f.k * next));
  return { ...f, share: [a, b, c, 1 - a - b - c], mg: [a, b, c].map(x => x * f.A), at: t => f.A * (1 - Math.exp(-f.k * t)) };
}

/* ───── ch9: caffeine over a day. One compartment, first-order uptake; the unit is "one cup's worth" ───── */
const KA = 4;                                                                // 1/h: peak about three quarters of an hour after a cup
function bateman(t, half, ka = KA) { if (t <= 0) return 0; const ke = Math.LN2 / half; return ka / (ka - ke) * (Math.exp(-ke * t) - Math.exp(-ka * t)); }
function day({ cups = 2, first = 8, gap = 6, half = 4 } = {}) {
  const at = Array.from({ length: cups }, (_, i) => first + i * gap), level = h => at.reduce((s, c) => s + bateman(h - c, half), 0);
  let peak = 0; for (let h = first; h <= 36; h += 0.05) peak = Math.max(peak, level(h));
  return { at, level, peak };
}

return { fmt, cupYield, soakYield, cup, SOAK, RATIO, soak, EQ, eqTds, eqYield, D, STILL, DUST, DEPTH, grain, ACID, titrate, freeAcid, reserve, TEA, teaFit, steeps, KA, bateman, day };
});
