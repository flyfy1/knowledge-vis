/* Why salt melts ice: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.SaltModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
/* a smooth line through points that never overshoots them (Fritsch–Carlson) */
function smooth(P, start) {                               // start: slope at the first point, when it is known
  const n = P.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  const h = i => P[i + 1][0] - P[i][0];                 // slopes from the parabola through three neighbours
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (h(i) * d[i - 1] + h(i - 1) * d[i]) / (h(i) + h(i - 1));
  m[0] = start == null ? 2 * d[0] - m[1] : start; m[n - 1] = 2 * d[n - 2] - m[n - 2];
  for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b; if (s > 9) { const k = 3 / Math.sqrt(s); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; } }
  return x => {
    if (x <= P[0][0]) return P[0][1];
    if (x >= P[n - 1][0]) return P[n - 1][1];
    let i = 0; while (x > P[i + 1][0]) i++;
    const [x0, y0] = P[i], [x1, y1] = P[i + 1], h = x1 - x0, u = (x - x0) / h;
    return (1 + 2 * u) * (1 - u) ** 2 * y0 + u * (1 - u) ** 2 * h * m[i] + u * u * (3 - 2 * u) * y1 + u * u * (u - 1) * h * m[i + 1];
  };
}
const wt = g => 100 * g / (100 + g);                    // g of solute per 100 g of water → % of the brine's weight
const per100 = w => 100 * w / (100 - w);                // and back

/* ───── freezing points of brine, °C, against % by weight. 5 to 22 %: ASHRAE Handbook (Fundamentals 2025, ch. 31), read second-hand.
   Last points: the lowest melting temperatures given in Clear Roads CR 22-03 (NaCl: 23.3 %, −6 °F = −21.1 °C; −51 °C for CaCl2, at the 30 % of the Minnesota handbook). ───── */
const POINTS = {
  nacl: [[0, 0], [5, -3.05], [10, -6.56], [12, -8.18], [15, -10.89], [18, -14.04], [20, -16.46], [22, -19.18], [23.3, -21.1]],
  cacl2: [[0, 0], [5, -2.35], [10, -5.86], [12, -7.70], [15, -11.01], [18, -15.11], [20, -18.30], [22, -21.70], [30, -51]],
};
const EUT = { nacl: { T: -21.1, w: 23.3 }, cacl2: { T: -51, w: 30 } };
/* sucrose: °C below zero against g per 100 g of water (Leighton 1927 from Pickering 1891, as printed by Goff 2016) */
const SUGAR = [0, .18, .35, .53, .72, .90, 1.10, 1.29, 1.47, 1.67, 1.86, 2.03, 2.21, 2.40, 2.60, 2.78, 2.99, 3.20, 3.42, 3.63, 3.85, 4.10, 4.33, 4.54, 4.77, 5.00, 5.26, 5.53, 5.77, 5.99, 6.23, 6.50, 6.80, 7.04, 7.32, 7.56, 7.80, 8.04, 8.33, 8.62, 8.92, 9.19, 9.45, 9.71, 9.96, 10.22, 10.47, 10.72, 10.97, 11.19, 11.41, 11.63, 11.88, 12.14, 12.40, 12.67, 12.88, 13.08, 13.28, 13.48, 13.68].map((y, i) => [3 * i, y]);
const curve = { nacl: smooth(POINTS.nacl, -1.86 * 2 * 10 / 58.44), cacl2: smooth(POINTS.cacl2, -1.86 * 3 * 10 / 110.98) }, sugarDrop = smooth(SUGAR);
/* measured freezing point of g grams in 100 g of water */
const freeze = (kind, g) => (kind === 'sugar' ? -sugarDrop(g) : curve[kind](wt(g)));
/* the strength (% by weight) of the brine that is in balance with ice at T; at the lowest melting point and below, the strongest one */
function strength(kind, T) {
  const e = EUT[kind]; if (T >= 0) return 0; if (T <= e.T) return e.w;
  let a = 0, b = e.w; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (curve[kind](m) > T) a = m; else b = m; } return (a + b) / 2;
}
/* the simple law: 1.86 °C for each mole of particles in a kilogram of water */
const KF = 1.86, SOL = { nacl: { M: 58.44, i: 2 }, cacl2: { M: 110.98, i: 3 }, sugar: { M: 342.3, i: 1 } };
const particles = (kind, g) => SOL[kind].i * g * 10 / SOL[kind].M;       // moles in 1 kg of water
const law = (kind, g) => -KF * particles(kind, g);

/* ───── ch3: ten grams of what? ───── */
function compare(kind, g) {
  const all = { nacl: freeze('nacl', g), cacl2: freeze('cacl2', g), sugar: freeze('sugar', g) }, gap = all.cacl2 - all.nacl;
  return { all, T: all[kind], law: law(kind, g), n: particles(kind, g), kind: Math.abs(gap) < 0.15 ? 'tie' : gap > 0 ? 'salt' : 'calcium' };
}
/* ───── ch4: ice, brine or both; g of salt per 100 g of water, ice counted as water ───── */
function mix(g, T) {
  const w = wt(g), f = freeze('nacl', g);
  if (g === 0) return { w, f, ice: T < 0 ? 100 : T > 0 ? 0 : NaN, brine: NaN, kind: T < 0 ? 'pure' : T > 0 ? 'water' : 'zero' };
  if (T < EUT.nacl.T) return { w, f, ice: 100, brine: NaN, kind: 'solid' };
  if (T >= f) return { w, f, ice: 0, brine: w, kind: 'liquid' };
  const s = strength('nacl', T);
  return { w, f, ice: 100 * (1 - g * (100 - s) / (100 * s)), brine: s, kind: 'both' };   // ice: % of the water that is frozen
}
/* ───── ch5: the heat account. 1 kg of ice and s g of salt start at 0 °C; H kJ come in from outside. Units: kg, kJ, °C.
   Melting takes 334 kJ/kg; dissolving takes 3.9 kJ/mol. Ice 2.09, water 4.186 kJ/(kg·°C); salt 0.86 is the page's own round figure. ───── */
const HEAT = { melt: 334, dissolve: 3.9 / 0.05844, ice: 2.09, water: 4.186, salt: 0.86 };
function account(sg, H) {
  const s = sg / 1000, floor = EUT.nacl.T, r = 100 / EUT.nacl.w - 1;              // kg of water that 1 kg of salt needs at the lowest point
  const given = (m, T) => -T * (HEAT.ice * (1 - m) + HEAT.water * m + HEAT.salt * s), taken = (m, d) => HEAT.melt * m + HEAT.dissolve * d;
  const done = (T, m, d, kind) => ({ T, m, d, left: s - d, kind, melt: HEAT.melt * m, dissolve: HEAT.dissolve * d, fromIce: -T * HEAT.ice * (1 - m), fromBrine: -T * (HEAT.water * m + HEAT.salt * s), H });
  if (s === 0) return done(0, Math.min(1, H / HEAT.melt), 0, 'none');
  // lowest point, salt to spare: how much melts there?
  { const m = (H - floor * (HEAT.ice + HEAT.salt * s)) / (HEAT.melt + HEAT.dissolve / r + floor * (HEAT.water - HEAT.ice)), d = m / r; if (m <= 1 && d <= s) return done(floor, m, d, 'floor'); }
  // all the salt dissolved, ice left: the brine is as strong as T allows
  const wet = T => { const w = strength('nacl', T) / 100; return s * (1 - w) / w; };
  const Tall = curve.nacl(100 * s / (1 + s));                                    // freezing point when all the ice has melted
  if (taken(1, s) - given(1, Tall) <= H) return done(Math.min(0, -(taken(1, s) - H) / (HEAT.water + HEAT.salt * s)), 1, s, 'gone');
  let a = floor, b = Tall; for (let i = 0; i < 60; i++) { const T = (a + b) / 2, m = wet(T); if (taken(m, s) - given(m, T) < H) a = T; else b = T; }
  const T = (a + b) / 2; return done(T, wet(T), s, 'low');
}
/* ───── ch7: how much of the water in an ice cream mix is frozen (Goff 2016). Recipe, % by weight: sugar is the slider;
   10 milk solids, 2 whey solids, 4 corn syrup solids (42 DE), 12 fat as in Goff's worked example. ───── */
const RECIPE = { milk: 10, whey: 2, syrup: 4, fat: 12 }, TABLE_END = 180;
function cream(sugar, T) {
  const W = 100 - sugar - RECIPE.milk - RECIPE.whey - RECIPE.syrup - RECIPE.fat;
  const SE = RECIPE.milk * 0.545 + RECIPE.whey * 0.765 + sugar + RECIPE.syrup * 0.8, salts = (RECIPE.milk + RECIPE.whey) * 2.37;
  const at = f => { const L = W * (1 - f); return -sugarDrop(100 * SE / L) - salts / L; };       // f: share of the water that is ice
  const start = at(0), most = 1 - 100 * SE / (TABLE_END * W);                    // beyond this the opened table ends
  if (T >= start) return { W, start, f: 0, at, most, syrup: 100 * SE / W, kind: 'liquid' };
  let a = 0, b = most; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (at(m) > T) a = m; else b = m; }
  const f = (a + b) / 2; return { W, start, f, at, most, syrup: 100 * SE / (W * (1 - f)), kind: f < 0.5 ? 'some' : 'most' };
}
/* ───── ch11: how much ice a kilogram of deicer can melt at most, given time, and the agency's own practical limit (Minnesota handbook 2022, °F) ───── */
const LIMIT = { nacl: { low: (15 - 32) / 1.8, end: EUT.nacl.T }, cacl2: { low: (-20 - 32) / 1.8, end: EUT.cacl2.T } };
const AGENCY = [[30, 46.3], [25, 14.4], [20, 8.6], [15, 6.3], [10, 4.9], [5, 4.1], [0, 3.7], [-6, 3.2]].map(([F, lb]) => [(F - 32) / 1.8, lb]);
const ceiling = (kind, T) => { if (T >= 0) return Infinity; if (kind === 'sand' || T < EUT[kind].T - 0.05) return 0; const w = strength(kind, T); return (100 - w) / w; };
function road(kind, T) {
  if (T >= 0) return { kind: 'warm', max: Infinity };
  if (kind === 'sand') return { kind: 'sand', max: 0 };
  const L = LIMIT[kind]; return { kind: T < L.end ? 'never' : T < L.low ? 'slow' : 'works', max: ceiling(kind, T), low: L.low, end: L.end };
}
return { fmt, wt, per100, POINTS, EUT, SUGAR, curve, sugarDrop, freeze, strength, KF, SOL, particles, law, compare, mix, HEAT, account, RECIPE, cream, LIMIT, AGENCY, ceiling, road };
});
