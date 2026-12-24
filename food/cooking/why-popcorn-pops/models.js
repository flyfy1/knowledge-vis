/* Why popcorn pops: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.PopModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const ATM = 1.01325;                                        // bar
/* moisture: papers give water per dry matter (dry basis); the page speaks of the share of the whole kernel */
const toDry = wet => 100 * wet / (100 - wet), toWet = dry => 100 * dry / (100 + dry);

/* pressure of steam over pure water, bar absolute (Wagner–Pruss saturation equation) */
function psat(T) {
  const K = T + 273.15, x = 1 - K / 647.096;
  return 220.64 * Math.exp(647.096 / K * (-7.85951783 * x + 1.84408259 * x ** 1.5 - 11.7866497 * x ** 3 + 22.6807411 * x ** 3.5 - 15.9618719 * x ** 4 + 1.80122502 * x ** 7.5));
}

/* ───── Wu & Schwartzberg 1992, Tables I and VI (moisture as % of dry matter) ───── */
const WU = {
  pop: [{ m: 11.4, T: 188.8, sd: 4.5 }, { m: 14.8, T: 184.3, sd: 7.9 }, { m: 16.0, T: 181.2, sd: 5.9 }, { m: 18.7, T: 181.5, sd: 7.0 }, { m: 20.0, T: 181.6, sd: 9.2 }],
  all: { T: 183.5, sd: 7.7 },
  burst: { abs: [110, 120], across: [95, 105] },            // psi, "roughly"
  water: [                                                  // start, lost before, lost in the pop, left; share of saturated pressure at 180 °C; volume ratio; final ml per g dry
    { m0: 7.61, before: 1.20, pop: 5.92, left: 0.49, a: 0.06, ratio: 15.90, v: 11.67 },
    { m0: 13.77, before: 2.56, pop: 9.28, left: 1.93, a: 0.25, ratio: 24.69, v: 18.03 },
    { m0: 16.69, before: 2.80, pop: 11.06, left: 2.83, a: 0.36, ratio: 22.40, v: 16.93 },
    { m0: 21.89, before: 4.16, pop: 12.51, left: 5.22, a: 0.60, ratio: 22.43, v: 16.97 },
    { m0: 28.17, before: 6.68, pop: 15.02, left: 6.47, a: 0.67, ratio: 10.51, v: 8.21 }],
};
const PSI = 0.0689476;                                      // bar

/* how much of the pure-water pressure the water in a kernel gives. One-parameter curve through the five points above
   (0.5 to 6.5 % water); above that it is an extrapolation, and the page says so. */
const AW0 = 6.02, share = m => 1 - Math.exp(-m / AW0);
const KEEP = 0.825;                                         // share of the water still there at the burst: 16–19 % is lost before

/* The paper's own share before the burst, worked back from Table VI. Row a of its estimated volume ratios uses the listed volume of vapour
   (vap, ml per g dry) and so gives the starting volume; row b (estB) uses the pressure before the pop. P·v of steam at 180 °C from the table's own pairs. */
const EST = [[205.6, 274, 22.62], [76.6, 102, 36.89], [62.7, 83.6, 42.37], [41.9, 55.9, 47.84], [44.9, 59.9, 58.84]];
function implied(row) {
  const w = WU.water[row], [vap, estA, estB] = EST[row], solid = (vap + w.left / 100 - estA * w.m0 / 100) / (estA - 1);
  const v = (estB * (solid + w.m0 / 100) - solid - w.left / 100) / (w.pop / 100);                    // ml of vapour per gram of water
  return 209.2 / (v + 12.6) / 1.0021;                       // P·v = 209.2 − 12.6 P (MPa) fits the five pairs; divided by the paper's 1.0021 MPa at 180 °C
}

/* ───── ch2: a sealed kernel ───── */
function kernel({ T = 150, wet = 14, hold = 7 } = {}) {     // hold: bar across the hull
  const m = toDry(wet) * KEEP, a = share(m), pure = psat(T), P = a * pure, across = P - ATM;
  return { a, pure, P, across, load: across / hold, burst: burstAt(a, hold) };
}
function burstAt(a, hold) { let lo = 60, hi = 280; for (let i = 0; i < 60; i++) { const t = (lo + hi) / 2; if (a * psat(t) - ATM < hold) lo = t; else hi = t; } return (lo + hi) / 2; }

/* ───── ch3: a batch of kernels, each with its own popping temperature ───── */
const SETS = { air: { mu: 183.5, sd: 7.7 }, oven: null };
function erf(x) { const s = x < 0 ? -1 : 1, z = Math.abs(x); let sum = z, t = z; if (z > 5) return s; for (let n = 1; n < 200; n++) { t *= -z * z / n; const d = t / (2 * n + 1); sum += d; if (Math.abs(d) < 1e-14) break; } return s * 2 / Math.sqrt(Math.PI) * sum; }
const cdf = z => 0.5 * (1 + erf(z / Math.SQRT2));
function inv(p) { let lo = -8, hi = 8; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (cdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
{ const a = inv(0.34), b = inv(0.96), sd = 10 / (b - a); SETS.oven = { mu: 170 - a * sd, sd }; }   // 34 % at 170 °C, 96 % at 180 °C (oven setting, 50 kernels each)
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const N = 100, Z = (() => { const q = rng(20261224), a = Array.from({ length: N }, () => inv(0.002 + 0.996 * q())); return a; })();
function batch({ T = 180, set = 'air' } = {}) {
  const S = SETS[set], th = Z.map(z => S.mu + z * S.sd);
  return { th, popped: th.filter(x => x <= T).length, share: cdf((T - S.mu) / S.sd), mu: S.mu, sd: S.sd };
}

/* ───── ch4: how much of the steam stays in the foam ───── */
const RV = 461.52, V100 = 1673;                              // J/kg·K; ml of steam per gram at 100 °C and 1 atm (steam tables)
function puff({ row = 2, keep = 0.1, out = 1 } = {}) {      // keep: share of the steam held in the foam; out: outside pressure, atm
  const w = WU.water[row], solid = w.v / w.ratio, steam = w.pop / 100 * V100 / out;                   // ml per gram of dry matter
  return { solid, steam, full: 1 + steam / solid, ratio: 1 + keep * steam / solid, need: (w.ratio - 1) * solid / steam, meas: w.ratio };
}
/* a sealed bubble that only stretches, with no new steam: P·V^1.3 = constant */
const stretch = (P, out = ATM) => (P / out) ** (1 / 1.3);

/* ───── ch5: two kernels, two films (milliseconds, Virot & Ponomarenko 2015). A, fig. 3a: crack, leg, jump, land. B, fig. 6: first and second split, pop.
   Each clock starts with its own film; the two must not be read as one kernel. ───── */
const CLOCK = { crack: 6.9, leg: 13.8, jump: 20.7, land: 89.7, first: 0, second: 100, pop: 106, bursts: [110, 115, 121], end: 156, mic: 0.3, c: 343 };
const heard = (ms, d) => ms + d / CLOCK.c * 1000;           // d in metres
function stage(ms) { return ms < CLOCK.crack ? 'start' : ms < CLOCK.leg ? 'crack' : ms < CLOCK.jump ? 'leg' : ms < CLOCK.land ? 'jump' : ms < CLOCK.second ? 'land' : ms < CLOCK.pop ? 'second' : ms <= CLOCK.end ? 'sound' : 'done'; }
const flight = h => 2 * Math.sqrt(2 * h / 9.81);            // seconds in the air for a jump of h metres

/* ───── ch6: a hull with a hole ───── */
const DRY = 0.1406 / 1.148;                                 // g of dry matter in Wu's average kernel (140.6 mg at 14.8 %)
const FLUX = 0.667 / Math.sqrt(RV);                         // choked flow of steam (exponent 1.3): kg/m²s = FLUX · P / √T
let KAPPA = 0;                                              // steady loss through a whole hull: share of the remaining water per second and bar
function leak({ d = 0, air = 200, wet = 13, hold = 7, tau = 39, kappa = KAPPA, dt = 0.1, max = 600 } = {}) {   // d: µm
  const area = Math.PI * (d * 1e-6 / 2) ** 2, m0 = toDry(wet), path = [];
  let m = m0, t = 0, T = 20, P = 0, peak = 0, tPeak = 0, pop = null;
  for (let i = 0; t <= max; i++) {
    T = air - (air - 20) * Math.exp(-t / tau); P = share(m) * psat(T);
    if (P > peak) { peak = P; tPeak = t; }
    if (i % 10 === 0) path.push([t, P, m, T]);
    if (P - ATM >= hold) { pop = { t, T, m }; break; }
    const hole = P > ATM ? FLUX * P * 1e5 / Math.sqrt(T + 273.15) * area * 1000 / DRY * 100 : 0;                 // % of dry matter per second
    m = Math.max(0, m - (kappa * m * P + hole) * dt); t += dt;
  }
  return { path, pop, peak, tPeak, m0, m, left: m / m0, t, T };
}
/* set KAPPA once: a whole kernel has lost 17.5 % of its water when it bursts (published: 16–19 %) */
{ let lo = 0, hi = 0.01; for (let i = 0; i < 40; i++) { const k = (lo + hi) / 2, r = leak({ kappa: k, wet: toWet(14.8) }); if (r.pop && r.left > 0.825) lo = k; else hi = k; } KAPPA = (lo + hi) / 2; }

return { fmt, ATM, PSI, WU, AW0, KEEP, CLOCK, SETS, N, V100, DRY, KAPPA, toDry, toWet, psat, share, EST, implied, kernel, burstAt, batch, cdf, inv, puff, stretch, heard, stage, flight, leak: o => leak({ kappa: KAPPA, ...o }) };
});
