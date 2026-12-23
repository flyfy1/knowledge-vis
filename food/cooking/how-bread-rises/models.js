/* How bread rises: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.BreadModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  let s = Math.abs(x).toFixed(d);
  const neg = x < 0 && Number(s) !== 0;
  const [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const R = 8.314462, KPA = 101.325;            // J/(mol K); standard pressure, kPa
const MOL = { co2: 44.01, glucose: 180.16 };
const F2C = f => (f - 32) / 1.8, C2F = c => c * 1.8 + 32;

/* ───── ch3: baker's percentages, counting the flour and water hidden in a starter ───── */
function dough({ flour = 500, water = 300, salt = 10, yeast = 5, starter = 0, starterHyd = 100 } = {}) {
  const sf = starter / (1 + starterHyd / 100), sw = starter - sf;
  const F = flour + sf, W = water + sw, total = flour + water + salt + yeast + starter;
  return { F, W, total, sf, sw, hyd: W / F * 100, naive: water / flour * 100, salt: salt / F * 100, yeast: yeast / F * 100, pre: sf / F * 100 };
}

/* ───── ch4–5: gas and rise ─────
   Amounts are per 100 g of flour. Gas doubles between 25 and 35 °C (Q10 = 2). RATE is fitted to one bun recipe. */
const RISE = { q10: 2, rate30: 2.3, dough: 1.12 };          // rate30: mL of gas per minute per gram of instant dry yeast at 30 °C
const kH = T => 0.034 * Math.exp(2400 * (1 / (T + 273.15) - 1 / 298.15));   // mol/(kg bar), NIST WebBook
const molVol = (T, p = KPA) => R * (T + 273.15) / p * 1000;                  // mL per mol
const solub = T => kH(T) * (KPA / 100) * MOL.co2;                            // g CO2 per kg water at 1 atm of CO2
const solubML = T => kH(T) * (KPA / 100) * molVol(T);                        // mL of CO2 per kg water
function rise({ yeast = 1, T = 26, hyd = 62, salt = 2, target = 2 } = {}) {
  const mass = 100 + hyd + salt + yeast, V0 = mass / RISE.dough;
  const r = RISE.rate30 * yeast * Math.pow(RISE.q10, (T - 30) / 10);
  const S = solubML(T) * hyd / 1000;                          // gas that disappears into the water first, mL
  const gas = t => r * t, mult = t => 1 + Math.max(0, r * t - S) / V0;
  const time = m => ((m - 1) * V0 + S) / r;
  const sugar = mL => mL / molVol(T) / 2 * MOL.glucose;       // glucose -> 2 ethanol + 2 CO2
  return { mass, V0, r, S, gas, mult, time, t: time(target), sugar, sugarT: sugar(r * time(target)) };
}
/* desired dough temperature, baker's rule: the three temperatures and the friction rise add up to 3 × target */
const FRICTION = { hand: 4, machine: 13 };                                  // °C, King Arthur: 6–8 °F by hand, 22–24 °F in a stand mixer
const waterTemp = ({ target = 26, flour = 22, room = 22, friction = 4 } = {}) => 3 * target - flour - room - friction;

/* ───── ch6: sourdough yeast and lactic acid bacteria (curve and coefficients from M. Gänzle) ───── */
const SOUR = { lab: { a: 0.1267, b: 1.5404, c: -0.1931, max: 41 }, yeast: { a: 0.0124, b: 2.9810, c: -0.3355, max: 36 } };
const grow = (o, T) => { const x = o.max - T; return x <= 0 ? 0 : o.a * Math.pow(x, o.b) * Math.exp(o.c * x); };
const peak = o => o.max + o.b / o.c;
function sour({ T = 26, h = 6 } = {}) {
  const l = grow(SOUR.lab, T), y = grow(SOUR.yeast, T);
  return { l, y, tl: Math.LN2 / l, ty: Math.LN2 / y, xl: Math.exp(l * h), xy: Math.exp(y * h), ratio: Math.exp((l - y) * h) };
}

/* ───── ch7: what heating does to a bubble that sits in wet dough and stays at constant pressure ───── */
function pSat(T) {                                                          // kPa, Wagner and Pruss saturation equation
  const Tc = 647.096, K = T + 273.15, u = 1 - K / Tc;
  return 22064 * Math.exp(Tc / K * (-7.85951783 * u + 1.84408259 * u ** 1.5 - 11.7866497 * u ** 3 + 22.6807411 * u ** 3.5 - 15.9618719 * u ** 4 + 1.80122502 * u ** 7.5));
}
function spring({ T0 = 30, T1 = 70, P = KPA, gas = 1, water = 60, V0 = 146 } = {}) {
  // gas: starting gas volume as a multiple of the gas-free dough volume V0 (mL); water in g
  const Vg0 = gas * V0, w = water / 1000, k = T => kH(T) / 100 * 1000;      // mmol per kg and kPa
  const pc0 = P - pSat(T0), K0 = T0 + 273.15, K1 = T1 + 273.15;
  const pc1 = P - pSat(T1);
  const n0 = pc0 * Vg0 / (R * K0);                                          // mmol in the bubbles
  const heat = Vg0 * K1 / K0;                                               // step 1: the same gas, only hotter
  const vap = heat * pc0 / pc1;                                             // step 2: water vapour joins in
  const out = Math.max(0, k(T0) * pc0 * w - k(T1) * pc1 * w);               // step 3: CO2 leaves the water, mmol
  const all = (n0 + out) * R * K1 / pc1;
  return { Vg0, heat, vap, all, g: { heat: heat / Vg0, vap: vap / Vg0, all: all / Vg0 }, loaf0: V0 + Vg0, loaf: V0 + all, rise: (all - Vg0) / (V0 + Vg0),
    share: { heat: (heat - Vg0) / (all - Vg0), vap: (vap - heat) / (all - Vg0), co2: (all - vap) / (all - Vg0) } };
}

/* ───── ch9: heat into a loaf (cylinder) or a bun (ball); water leaves only at 100 °C ─────
   Properties of bread from Purlis and Salvadori 2010. */
const BAKE = { sv: 3.36, W: 0.65, L: 2.257e6, h: 7.68, eps: 0.9, sig: 5.67e-8 };
const kBread = T => 0.9 / (1 + Math.exp(-0.1 * (T - 80.01))) + 0.2;
function bake({ mode = 'oven', D = 5.6, shape = 1, Toven = 200, T0 = 25, minutes = 30, n = 40, h = BAKE.h, sv = BAKE.sv } = {}) {
  const Ro = D / 200, dr = Ro / n, cw = 4190, cs = T => 5 * (T + 273.15) + 25;
  const rho = 1000 / sv / (1 + BAKE.W);                                     // kg of dry matter per m³ (sv: mL of dough per gram)
  const Cwet = T => rho * (cs(T) + BAKE.W * cw), Cdry = T => rho * cs(T);
  const lat = rho * BAKE.W * BAKE.L;
  const T = new Float64Array(n).fill(T0), dry = new Float64Array(n);        // dry: share of the shell's water already gone
  const A = i => Math.pow(i * dr, shape), vol = i => (Math.pow((i + 1) * dr, shape + 1) - Math.pow(i * dr, shape + 1)) / (shape + 1);
  const Vt = Math.pow(Ro, shape + 1) / (shape + 1), vols = Array.from({ length: n }, (_, i) => vol(i)), ar = Array.from({ length: n + 1 }, (_, i) => A(i));
  const kk = i => (dry[i] > 0 ? 0.2 + 0.9 * (1 - dry[i]) * 0.88 : kBread(T[i]));
  const dt = 0.2 * dr * dr * rho * 1600 / 1.1, steps = Math.ceil(minutes * 60 / dt), q = new Float64Array(n + 1);
  const rec = [], every = Math.max(1, Math.round(20 / dt)); let Ts = T0;
  const snap = t => { let water = 0, dr0 = 0; for (let i = 0; i < n; i++) { water += dry[i] * vols[i]; dr0 += dry[i]; }
    rec.push({ T: Float32Array.from(T), dry: Float32Array.from(dry), t: t / 60, core: T[0], surf: Ts, crust: dr0 * dr * 1000, loss: water / Vt * BAKE.W / (1 + BAKE.W) }); };
  snap(0);
  for (let s = 1; s <= steps; s++) {
    for (let i = 1; i < n; i++) { const a = kk(i - 1), b = kk(i); q[i] = ar[i] * (2 * a * b / (a + b)) * (T[i] - T[i - 1]) / dr; }
    const kn = kk(n - 1), g = 2 * kn / dr;
    if (mode === 'steam') { Ts = 100; q[n] = ar[n] * g * (100 - T[n - 1]); }
    else { const K = Toven + 273.15; for (let j = 0; j < 3; j++) { const hr = h + BAKE.eps * BAKE.sig * (K * K + (Ts + 273.15) ** 2) * (K + Ts + 273.15); Ts = (hr * Toven + g * T[n - 1]) / (hr + g); if (j === 2) q[n] = ar[n] * hr * (Toven - Ts); } }
    for (let i = 0; i < n; i++) {
      let E = (q[i + 1] - q[i]) * dt / vols[i];                             // J/m³ gained
      if (dry[i] >= 1) { T[i] += E / Cdry(T[i]); continue; }
      const room = (100 - T[i]) * Cwet(T[i]);
      if (E <= room) { T[i] += E / Cwet(T[i]); continue; }
      E -= Math.max(0, room); T[i] = 100; dry[i] += E / lat;
      if (dry[i] > 1) { T[i] += (dry[i] - 1) * lat / Cdry(100); dry[i] = 1; }
    }
    if (s % every === 0) snap(s * dt);
  }
  const at = (key, m) => { let j = rec.findIndex(r => r.t >= m); if (j < 0) j = rec.length - 1; if (j === 0) return rec[0][key]; const a = rec[j - 1], b = rec[j]; return a[key] + (b[key] - a[key]) * clamp((m - a.t) / (b.t - a.t), 0, 1); };
  const reach = c => { const j = rec.findIndex(r => r.core >= c); if (j < 1) return j === 0 ? 0 : null; const a = rec[j - 1], b = rec[j]; return a.t + (b.t - a.t) * (c - a.core) / (b.core - a.core); };
  const profile = m => rec.reduce((a, b) => (Math.abs(b.t - m) < Math.abs(a.t - m) ? b : a));
  return { rec, at, reach, profile, rho };
}
/* the two pieces the page offers: a long loaf in an oven, a round bun in a steamer (2 mL per gram, as measured in the 2026 bun study) */
const piece = ({ mode, D, O = 220, minutes = 60 }) => (mode === 'steam' ? bake({ mode, shape: 2, sv: 2, D, minutes }) : bake({ D, Toven: O, minutes }));
return { clamp, fmt, F2C, C2F, R, KPA, MOL, dough, RISE, kH, molVol, solub, solubML, rise, FRICTION, waterTemp, SOUR, grow, peak, sour, pSat, spring, BAKE, kBread, bake, piece };
});
