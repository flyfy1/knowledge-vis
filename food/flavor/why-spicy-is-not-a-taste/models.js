/* Why spicy is not a taste: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.SpicyModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}

/* ───── ch2: the TRPV1 gate. Allosteric model and fitted parameters of Matta & Ahern 2007 (J Physiol, PMC2375500).
   D = 1100 couples the voltage sensor (J) to the gate and C = 23367 the heat sensor (K); this pairing reproduces the voltage curves
   the paper reports, the reverse one does not. tests/models.cjs checks it.
   Voltage, heat and capsaicin each multiply the open/closed ratio. cap in µM at the receptor, T in °C, V in mV. */
const GATE = { L: 4.2e-4, J0: 0.0169, z: 0.6, C: 23367, dH: 205e3, dS: 615, D: 1100, KD: 10, P: 750, V: -60 };
function openShare(T, cap = 0, V = GATE.V) {
  const g = GATE, TK = T + 273.15, R = 8.314462, J = g.J0 * Math.exp(g.z * 96485 * V / 1000 / (R * TK));
  const K = Math.exp(-(g.dH - TK * g.dS) / (R * TK)), Q = cap / g.KD;
  const r = g.L * (1 + J * g.D) * (1 + K * g.C) * (1 + Q * g.P) / ((1 + J) * (1 + K) * (1 + Q));
  return r / (1 + r);
}
/* temperature at which a gate reaches a given open share (bisection; null outside −20 to 80 °C) */
function tempFor(share, cap = 0, V = GATE.V) {
  let a = -20, b = 80; if (openShare(a, cap, V) > share || openShare(b, cap, V) < share) return null;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (openShare(m, cap, V) < share) a = m; else b = m; }
  return (a + b) / 2;
}
/* the temperature that would open the gate as far with no capsaicin at all */
const feelsLike = (T, cap) => tempFor(openShare(T, cap), 0);

/* ───── ch4: Scoville units. ASTA Method 21.3 heat factors: 16 SHU per mg/kg (capsaicin, dihydrocapsaicin), 9.3 (nordihydrocapsaicin) */
const HEAT = { cap: 16, dihydro: 16, nordihydro: 9.3 };
const shu = ({ cap = 0, dihydro = 0, nordihydro = 0 }) => cap * HEAT.cap + dihydro * HEAT.dihydro + nordihydro * HEAT.nordihydro;
/* a panel dilutes until each taster loses the burn. Personal limits scatter around 1/16 mg/kg by a factor `spread` (one standard deviation, log-normal): this page's illustration */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function panel({ mgkg = 312.5, spread = 2, n = 5, seed = 1 } = {}) {
  const r = rng(seed * 7919), z = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const each = Array.from({ length: n }, () => mgkg * HEAT.cap * Math.pow(spread, z())).sort((a, b) => a - b);
  return { each, result: each[(n - 1) / 2], exact: mgkg * HEAT.cap };
}

/* ───── ch5: dose to burn. Nolden & Hayes 2017 (PMC5383096): burn = 23 + 21.5 log10(ppm), 0.11 to 22 ppm, on a 0–100 scale with word labels */
const BURN = { a: 23, b: 21.5, lo: 0.11, hi: 22 };
/* Nolden et al. 2024 (PMC10842799), infrequent eaters: mean ratings at visits 1 and 2, before any training */
const LATER = [[3, (20.3 + 17.3) / 2], [6, (28.9 + 27.7) / 2], [9, (28.0 + 28.3) / 2]];
const LATER_STEP = (LATER[2][1] - LATER[0][1]) / Math.log2(LATER[2][0] / LATER[0][0]);
const burn = ppm => Math.max(0, BURN.a + BURN.b * Math.log10(ppm));
function dish({ grams = 4, heat = 5000, total = 500 }) {
  const mg = grams / 1000 * heat / HEAT.cap, ppm = mg / (total / 1000);
  return { mg, ppm, burn: burn(ppm), inRange: ppm >= BURN.lo && ppm <= BURN.hi, state: ppm < BURN.lo ? 'low' : ppm > BURN.hi ? 'high' : 2 * ppm > BURN.hi ? 'edge' : 'in' };
}
const DOUBLE = BURN.b * Math.log10(2);

/* ───── ch6: the "fat soaks it up" idea on its own. Capsaicin shared between water and fat at equilibrium; octanol stands in for milk fat (log Kow 3.04, PubChem) */
const KOW = Math.pow(10, 3.04), FATD = 0.92;
function fatOnly(fatPct) { const v = fatPct / 100 / FATD, free = (1 - v) / ((1 - v) + KOW * v); return { free, drop: -BURN.b * Math.log10(free) }; }

/* ───── ch7: repeated doses on one spot of the tongue; not a meal (Cunningham & Hayes 2025 found a plateau with real food). Two opposing states: s (sensitised, fades in minutes) and d (desensitised, fades in hours).
   Every number here is this page's own, chosen to reproduce Green 1989. It says nothing about weeks of practice. */
const SIT = { ds: 0.02, smax: 14, tauS: 5, dd: 0.4, dmax: 0.4, tauD: 600 };
/* bites: list of times in minutes; returns the relative burn of each (first = 1) */
function sitting(times, p = SIT) {
  let s = 0, d = 0, t = times[0];
  return times.map(x => {
    s *= Math.exp(-(x - t) / p.tauS); d *= Math.exp(-(x - t) / p.tauD); t = x;
    const r = (1 + s) * (1 - d); s += p.ds * (p.smax - s) ; d += p.dd * (p.dmax - d); return { t: x, r, s, d };
  });
}
/* `bites` before a pause and as many after it, one every `every` minutes */
function meal({ bites = 10, every = 1, pause = 15, rounds = 2 }) {
  const ts = []; let t = 0; for (let k = 0; k < rounds; k++) { for (let i = 0; i < bites; i++) { ts.push(t); t += every; } t += pause - every; }
  return sitting(ts).map((o, i) => ({ ...o, round: Math.floor(i / bites) }));
}
return { clamp, fmt, GATE, openShare, tempFor, feelsLike, HEAT, shu, panel, BURN, LATER, LATER_STEP, burn, dish, DOUBLE, KOW, fatOnly, SIT, sitting, meal };
});
