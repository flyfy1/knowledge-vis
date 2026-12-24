/* Why oil and water don't mix: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.OilModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const R = 8.314462, G = 9.81, NA = 6.02214e23;
const RHO = { water: 998, oil: 920 };                       // kg/m³ near 20 °C; the oil value is the one on the live density page

/* ───── ch1: drops rising (Stokes) ───── */
function rise({ r = 50, mu = 1, H = 100, t = 60 } = {}) {   // r: µm; mu: mPa·s; H: mm; t: s
  const a = r * 1e-6, m = mu * 1e-3, v = 2 * (RHO.water - RHO.oil) * G * a * a / (9 * m);   // m/s
  return { v, time: H * 1e-3 / v, clear: Math.min(1, v * t / (H * 1e-3)), Re: 2 * a * RHO.water * v / m };
}

/* the same drop with the usual drag correction for faster flow (Schiller–Naumann, solid ball): how much too fast Stokes is */
function stokesExcess(r, mu = 1) {
  const s = rise({ r, mu }); let v = s.v;
  for (let i = 0; i < 200; i++) v = s.v / (1 + 0.15 * (s.Re * v / s.v) ** 0.687);
  return s.v / v - 1;
}

/* ───── ch2: a little oil in a lot of water: benzene ─────
   Solubility minimum and heat capacity from Gill et al., as given in IUPAC Solubility Data Series 37 (1989).
   Mole-fraction scale, the one used for butane in which-way-reactions-go ch10. */
const BENZ = { cp: 225, Tm: 289.0, lnx: -7.843, M: 78.11, Mw: 18.015 };
const BEST = [[273, .169], [278, .180], [283, .178], [288, .176], [293, .176], [298, .177], [303, .181], [308, .186], [313, .193], [318, .199], [323, .208], [328, .219], [333, .231], [338, .241], [343, .267]];   // K, g per 100 g of solution, "Best" values, same volume, table 2
function dissolve(C) {                                      // C: °C
  const T = C + 273.15, u = T / BENZ.Tm;
  const lnx = BENZ.lnx + BENZ.cp / R * (Math.log(u) + 1 / u - 1), x = Math.exp(lnx);
  const dG = -R * T * lnx / 1000, dH = BENZ.cp * (T - BENZ.Tm) / 1000;                     // kJ/mol
  return { x, g: 100 * x * BENZ.M / (x * BENZ.M + (1 - x) * BENZ.Mw), dG, dH, dS: dG - dH };  // dS: the entropy part of the cost, −TΔS
}
function bisect(f, a, b) { const s = f(a) > 0; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((f(m) > 0) === s) a = m; else b = m; } return (a + b) / 2; }
const crossOver = () => bisect(c => { const d = dissolve(c); return d.dS - d.dH; }, 20, 120);   // °C where the two parts are equal
/* a flat hexane–water surface: measured interfacial tension, [K, mN/m] (Ghatee and Ghazipour 2014, table in NIST ThermoML).
   A straight line through the points gives the tension at 25 °C; its slope gives the entropy part. */
const HEX = [[298.15, 50.0], [302.15, 49.7], [315.65, 48.5], [322.15, 47.9], [333.15, 47.0], [343.15, 46.2]];
function flat(T = 298.15, pts = HEX) {                      // mJ/m²; dS is the entropy part of the cost, T dγ/dT
  const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
  const k = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0), dG = my + k * (T - mx);
  return { dG, dS: T * k, dH: dG - T * k };
}

/* ───── ch3–4: breaking oil into drops, and covering them ───── */
const GAMMA = 28;                                           // mN/m, stripped sunflower oil against water (PMC12337646)
const YOLK = { g: 17, protein: 0.159, water: 0.523 };       // one large yolk, USDA FoodData Central 172184
function drops({ oil = 100, r = 3, load = 2, protein = YOLK.g * YOLK.protein, share = 0.5 } = {}) {   // ml, µm, mg/m², g, fraction
  const V = oil * 1e-6, a = r * 1e-6, area = 3 * V / a;
  const have = protein * share, need = area * load / 1000;  // g
  return { area, n: V / (4 / 3 * Math.PI * a ** 3), energy: GAMMA * 1e-3 * area, lap: 2 * GAMMA * 1e-3 / a / 1000, have, need, cover: have / need, rmin: 3 * V * load / 1000 / have * 1e6 };
}
/* the same balance in the published form: drop diameter (µm) from oil fraction, load (mg/m²) and emulsifier in the water (g/l) */
const poorRegime = ({ phi, load, c }) => 6 * phi * load * 1e-6 / (c * (1 - phi)) * 1e6;

/* ───── ch5: how tightly the drops are packed ───── */
const PACK = { loose: 0.55, random: 0.64, best: Math.PI / Math.sqrt(18) };
function pack({ oil = 150, water = 40 } = {}) {
  const phi = oil / (oil + water);
  return { phi, ratio: oil / water, wt: oil * RHO.oil / (oil * RHO.oil + water * RHO.water), gap: Math.max(0, Math.cbrt(PACK.random / phi) - 1), thick: phi < PACK.random ? (1 - phi / PACK.random) ** -2 : Infinity,
    zone: phi < PACK.loose ? 'free' : phi < PACK.random ? 'crowd' : phi < PACK.best ? 'jam' : 'press' };
}
const holds = (phi, water) => water * phi / (1 - phi);      // ml of oil that a given amount of water can surround at that fraction

/* ───── ch7: single soap molecules and clusters ─────
   n single molecules ⇌ one cluster; K is set so that singles and clusters hold equal amounts when the singles are at c0. */
const SDS = { cmc: 8.2, M: 288.38 };                        // mmol/l at 25 °C (NSRDS-NBS 36); g/mol
function soap({ c = 12, n = 60, c0 = SDS.cmc } = {}) {       // mmol/l
  const single = c <= 0 ? 0 : bisect(m => m + c0 * (m / c0) ** n - c, 0, c), inn = c - single;
  return { single, inn, share: c > 0 ? inn / c : 0, perMl: inn / n * 1e-6 * NA, g: c * SDS.M / 1000 };
}
return { fmt, R, RHO, NA, rise, stokesExcess, BENZ, BEST, dissolve, crossOver, HEX, flat, GAMMA, YOLK, drops, poorRegime, PACK, pack, holds, SDS, soap };
});
