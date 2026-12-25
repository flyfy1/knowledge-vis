/* Why soda fizzes: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.SodaModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
/* ───── constants. Units: g, L, bar, °C unless a name says otherwise ───── */
const K0 = 273.15, MCO2 = 44.01, R = 0.0831446, ATM = 1.013;        // L·bar/(mol·K); outside air at sea level, bar
/* Henry: NIST Chemistry WebBook, CO2 in water, 0.034 mol/(kg·bar) at 298.15 K, 2400 K. The same pair as how-bread-rises. 1 kg of drink is counted as 1 L. */
const kH = T => MCO2 * 0.034 * Math.exp(2400 * (1 / (T + K0) - 1 / 298.15));       // g per litre for each bar of CO2
const gas = T => MCO2 / (R * (T + K0));                              // g of CO2 in a litre of gas at 1 bar
const VOL = 1.96;                                                    // g per litre for one "volume" (University of Florida guide FS379)
const hold = T => kH(T) * ATM;                                       // what a drink keeps under 1 atm of pure CO2, the state at a bubble's skin
const HEAD = 0.05;                                                   // air space as a share of the drink: this page's setting (25 mL over 500 mL)

/* ───── ch2: a closed bottle. The gas is shared between drink and space so that Henry's law holds ───── */
function bottle(vol, T, head = HEAD) {
  const total = vol * VOL, P = total / (kH(T) + head * gas(T)), inDrink = kH(T) * P;
  return { total, P, inDrink, inSpace: total - inDrink, share: total ? (total - inDrink) / total : 0, times: P / ATM, kind: vol === 0 ? 'none' : P <= ATM ? 'quiet' : 'push' };
}

/* ───── ch4: does a bubble of radius r (µm) live in a drink with c g/L? Surface tension 0.072 N/m (Kuntzleman 2021), D 2e-9 m²/s (Zenit 2018) ───── */
const SIG = 0.072, D = 2e-9, lap = r => 2 * SIG / (r * 1e-6) / 1e5;                 // extra pressure from the skin, bar
function survive(r, T, c) {
  const have = c / kH(T), need = ATM + lap(r), rc = have > ATM ? 2 * SIG / ((have - ATM) * 1e5) * 1e6 : Infinity;
  let kind = rc === Infinity ? 'flat' : Math.abs(r / rc - 1) < 0.03 ? 'edge' : r < rc ? 'shrink' : 'grow';
  // steady diffusion to a sphere; the gas inside is at ATM + 2σ/r
  let x = r * 1e-6, t = 0;
  if (kind !== 'edge') for (let i = 0; i < 20000; i++) {
    const p = ATM + 2 * SIG / x / 1e5, v = D * (c - kH(T) * p) / (x * gas(T) * (ATM + 4 * SIG / (3 * x) / 1e5)), dt = 0.004 * x / Math.abs(v);
    x += v * dt; t += dt; if (x >= 2e-6 * r || x <= 0.05e-6 * r) break;
  }
  return { have, need, rc, kind, ms: t * 1000 };                     // ms: to double, or to shrink to a twentieth
}
const stops = (r, T) => kH(T) * (ATM + lap(r));                       // the gas content at which a pit of this size falls silent

/* ───── ch5: a rising bubble. Average radius from Liger-Belair and others, as printed in Mathijssen 2023, eq. 26 (SI units) ───── */
const START = 0.01;                                                  // radius when it leaves the fibre, mm (same review)
function rise(c, T, h) {                                              // h in cm
  const dc = (c - hold(T)) / MCO2 * 1000, p = ATM * 1e5;              // mol/m³, Pa
  if (dc <= 0 || h <= 0) return { d: 0, r: 0, kind: 'none', times: 0, lift: 0 };
  const r = 2.7e-3 * Math.pow(T + K0, 5 / 9) * Math.pow(1 / 9810, 2 / 9) * Math.cbrt(dc / p) * Math.cbrt(h / 100) * 1000;
  return { r, d: 2 * r, times: Math.pow(r / START, 3), lift: 100 * 9810 * h / 100 / p, kind: 'grow' };
}

/* ───── ch6: the same gas, different numbers of starting bubbles. 500 mL at 20 °C, 3.5 volumes, 25 mL of space, 20 cm deep.
   Mine: the counts, and sizes spread evenly (in ratio) from 10 to 100 µm radius. Growth: diffusion plus the rise rate, 400 µm/s in champagne
   (Mathijssen 2023), taken in proportion to the excess of gas. Speed: Stokes with the usual drag correction. ───── */
const SHK = { mL: 500, space: 25, T: 20, vol: 3.5, depth: 0.2, bins: 12 }, CHAMP = (8 - hold(10)) / gas(10);
function speed(r) { const nu = 1e-6; let v = 2 * 9.81 * r * r / (9 * nu); for (let i = 0; i < 25; i++) v = 0.5 * v + 0.5 * 2 * 9.81 * r * r / (9 * nu) / (1 + 0.15 * Math.pow(2 * r * v / nu, 0.687)); return v; }
function opened(count, waitMin, secs = 12) {
  const L = SHK.mL / 1000, b = bottle(SHK.vol, SHK.T), cs = hold(SHK.T), g1 = gas(SHK.T) * ATM; let c = b.inDrink;
  const S = Array.from({ length: SHK.bins }, (_, i) => { const r = 10e-6 * Math.pow(10, (i + 0.5) / SHK.bins); return { n: count / SHK.bins, r, s: speed(r) * waitMin * 60 }; });
  const dt = 0.02, pts = [[0, 0]], left = S.reduce((a, q) => a + q.n * Math.max(0, 1 - q.s / SHK.depth), 0) / count; let peak = 0, gone = 0, at5 = 0;
  for (let k = 1; k <= Math.round(secs / dt); k++) {
    const x = (c - cs) / g1; let V = 0, take = 0;                     // x: excess gas, as volumes of gas per volume of drink
    for (const q of S) {
      const f = Math.max(0, 1 - q.s / SHK.depth); if (!f) continue;
      const v0 = 4 / 3 * Math.PI * q.r ** 3; q.r += dt * x * (D / q.r + 400e-6 / CHAMP); const v1 = 4 / 3 * Math.PI * q.r ** 3;
      take += q.n * f * (v1 - v0) * 1e3 * g1; q.s += speed(q.r) * dt; V += q.n * Math.max(0, 1 - q.s / SHK.depth) * v1 * 1e6;
    }
    take = Math.min(take, (c - cs) * L); c -= take / L; gone += take; peak = Math.max(peak, V); if (k % 5 === 0) pts.push([k * dt, V]); if (Math.abs(k * dt - 5) < 1e-9) at5 = gone;
  }
  const excess = (b.inDrink - cs) * L;
  return { P: b.P, peak, pts, left, pct5: 100 * at5 / excess, excess, kind: peak > SHK.space ? 'spill' : peak > 3 ? 'rise' : 'calm' };
}

/* ───── ch11: going flat. Each opening swaps the gas in the space for air; each closing lets drink and space settle again ───── */
function flat(leftPct, T, times, vol = 3.5, drink = 500, space = 25) {
  const b = bottle(vol, T, space / drink), VL = drink * leftPct / 100, VG = drink + space - VL, bars = [b.inDrink]; let c = b.inDrink, P = b.P;
  for (let i = 0; i < times; i++) { P = c * VL / (kH(T) * VL + gas(T) * VG); c = kH(T) * P; bars.push(c); }
  return { bars, c, P, start: b.inDrink, keep: 100 * c / b.inDrink, floor: hold(T), each: 100 * kH(T) * VL / (kH(T) * VL + gas(T) * VG), kind: P <= ATM ? 'flat' : c / b.inDrink >= 0.6 ? 'lively' : 'weak' };
}
return { fmt, kH, gas, VOL, ATM, HEAD, hold, bottle, SIG, D, lap, survive, stops, START, rise, SHK, speed, opened, flat };
});
