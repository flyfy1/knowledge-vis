/* What blood pressure numbers mean: every number the page computes. Runs in the browser and in Node. No DOM.
   Settings marked "own setting" are chosen for this page. Sources for the others are in BRIEF.md. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.PressureModels = m; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d = 0) { const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'), g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + g + (f ? '.' + f : ''); }
const signed = (x, d = 0) => (Number(Math.abs(x).toFixed(d)) === 0 ? fmt(0, d) : (x > 0 ? '+' : '') + fmt(x, d));

/* ── 1. The artery as an elastic reservoir (two-element windkessel) ──
   C dP/dt = Q(t) − P/R. Q is half a sine wave during ejection and zero otherwise; repeated until every beat is the same.
   Units: mL, seconds, mmHg. Solved in closed form (see `beat`), and checked in tests against step-by-step integration. */
const HEART = { SV: 70, C: 1.1, HR: 70, R: 1.16 }; // own settings, chosen so that the first picture is close to 120 over 80; SV as in the lesson on blood circulation. C in mL/mmHg, R in mmHg·s/mL
const ejection = HR => clamp(0.42 - 0.0017 * HR, 0.16, 0.36); // seconds of ejection; own setting, shorter at a fast heart rate
function wave(o = {}) {
  const p = Object.assign({}, HEART, o), T = 60 / p.HR, Te = ejection(p.HR), k = 1 / (p.R * p.C), w = Math.PI / Te, A = p.SV * Math.PI / (2 * Te) / p.C, den = k * k + w * w;
  const forced = t => A * (k * Math.sin(w * t) - w * Math.cos(w * t) + w * Math.exp(-k * t)) / den; // from zero pressure at the start of the beat
  const P0 = forced(Te) * Math.exp(-k * (T - Te)) / (1 - Math.exp(-k * T)); // pressure at the start of every beat
  const at = t => { t = ((t % T) + T) % T; return t <= Te ? P0 * Math.exp(-k * t) + forced(t) : (P0 * Math.exp(-k * Te) + forced(Te)) * Math.exp(-k * (t - Te)); };
  let hi = -1, lo = 1e9, tHi = 0, tLo = 0; for (let i = 0; i <= 4000; i++) { const t = T * i / 4000, v = at(t); if (v > hi) { hi = v; tHi = t; } if (v < lo) { lo = v; tLo = t; } }
  const mean = p.SV * p.HR / 60 * p.R; // exact: over a full beat what flows in flows out
  return { at, T, Te, sys: hi, dia: lo, tHi, tLo, mean, pp: hi - lo, co: p.SV * p.HR / 1000, tau: p.R * p.C, third: lo + (hi - lo) / 3, p };
}
const PRESET = { base: {}, stiff: { C: 0.55 }, narrow: { R: 1.5 }, fast: { HR: 110 } };
/* a vessel narrowed to a fraction r of its radius, everything else equal (Poiseuille) */
const resist = r => Math.pow(r, -4);

/* ── 2. Reading a pressure with a cuff and an ear ── */
const ARM = { sys: 120, dia: 80, start: 160 }; // the pressures inside the model arm, as in Yong and Geddes 1987
function cuff({ rate, HR, phase = 0.5 }) { // phase: where in the beat the cuff passes the systolic pressure, 0 to 1
  const T = 60 / HR, tS = (ARM.start - ARM.sys) / rate, first = tS - Math.floor(tS / T) * T + phase * T, beats = [];
  const end = (ARM.start - ARM.dia) / rate + 2.5 * T;
  for (let t = first % T; t <= end; t += T) { const p = ARM.start - rate * t; beats.push({ t, p, on: p <= ARM.sys && p >= ARM.dia }); }
  const on = beats.filter(b => b.on), sys = on.length ? on[0].p : null, dia = on.length ? on[on.length - 1].p : null;
  return { beats, T, end, sys, dia, worst: rate * T, errS: sys == null ? null : sys - ARM.sys, errD: dia == null ? null : dia - ARM.dia, n: on.length };
}

/* ── 3. Blood flow through a narrowed coronary artery ──
   Pressure lost in the narrowing = viscous part (∝ Q) + jet part (∝ Q²), with the coefficients of Young and Tsai as printed in PLoS One 2021, PMC8486142.
   Behind it lie the small vessels, which open up as needed until they can open no further. */
const COR = { D0: 3e-3, L: 6e-3, mu: 3.5e-3, rho: 1060, Kt: 1.52, Pa: 90, Pv: 5, gram: 75, rest: 1.13, max: 3.37 }; // D0, L, mu, Pa, Pv, gram: own settings. rest and max (mL/min per g): control group in Uren 1994
const MMHG = 133.322;
function lossCoef(s) { // s: share of the diameter lost, 0 to 0.95. Returns a, b in ΔP = aQ + bQ², mmHg and mL/s
  const A0 = Math.PI * COR.D0 * COR.D0 / 4, A1 = A0 * (1 - s) ** 2, q = 1e-6;
  const Kv = 32 * (COR.L / COR.D0) * (A0 / A1) ** 2;
  return { a: Kv * COR.mu / (COR.D0 * A0) * q / MMHG, b: COR.Kt * COR.rho / 2 * (A0 / A1 - 1) ** 2 / (A0 * A0) * q * q / MMHG };
}
const perS = f => f * COR.gram / 60;
const RMIN = (COR.Pa - COR.Pv) / perS(COR.max) - lossCoef(0).a; // the small vessels fully open: a clear artery then carries exactly `max`
function coronary(s) {
  const { a, b } = lossCoef(s), H = COR.Pa - COR.Pv, solve = R => (b < 1e-12 ? H / (a + R) : (-(a + R) + Math.sqrt((a + R) ** 2 + 4 * b * H)) / (2 * b));
  const qMax = solve(RMIN), need = perS(COR.rest), qRest = Math.min(need, qMax), per = q => q * 60 / COR.gram, drop = q => a * q + b * q * q;
  return { s, area: 1 - (1 - s) ** 2, rest: per(qRest), max: per(qMax), reserve: qMax / need, dropRest: drop(qRest), dropMax: drop(qMax), restOpen: RMIN / ((H - drop(qRest)) / qRest), short: qMax < need };
}

/* ── 4. Averaging readings that scatter ── */
function erf(x) { const t = 1 / (1 + 0.5 * Math.abs(x)); const y = 1 - t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? y : -y; }
const cdf = z => (1 + erf(z / Math.SQRT2)) / 2;
const SPREAD = { cv: 0.10, line: 140, lift: 10 }; // cv: Powers 2011, visit to visit within one person. lift: own setting for a steady error
function average({ mean, n, lift = 0 }) { // the average of n readings on different days
  const one = SPREAD.cv * mean, sd = one / Math.sqrt(n), over = 1 - cdf((SPREAD.line - mean - lift) / sd), high = mean >= SPREAD.line;
  return { one, sd, over, wrong: high ? 1 - over : over, high, centre: mean + lift, lo: mean + lift - 1.96 * sd, hi: mean + lift + 1.96 * sd };
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
function people({ mean, n, lift = 0 }, seed, N = 100) { const r = rng(seed), out = []; for (let i = 0; i < N; i++) { let s = 0; for (let j = 0; j < n; j++) s += mean + lift + SPREAD.cv * mean * normal(r); out.push(s / n); } return out; }

/* ── 5. Five trials, each over its own follow-up, per 1,000 people ── */
const TRIAL = { // ev: [events, people] with the lower and the higher target; hr: ratio and 95% interval; harm: [lower target %, higher target %]
  sprint: { ev: [[243, 4678], [319, 4683]], hr: [0.75, 0.64, 0.89], yrs: 3.26, got: [121.4, 136.2], harm: [4.7, 2.5], year: 2015 },
  step: { ev: [[147, 4243], [196, 4268]], hr: [0.74, 0.60, 0.92], yrs: 3.34, got: [127.5, 135.3], harm: [3.4, 2.6], year: 2021 },
  esprit: { pct: [9.7, 11.1], hr: [0.88, 0.78, 0.99], yrs: 3.4, got: [119.1, 134.8], harm: [0.4, 0.1], year: 2024 },
  bproad: { ev: [[393, 6414], [492, 6407]], hr: [0.79, 0.69, 0.90], yrs: 4.2, got: [121.6, 133.2], harm: [2.8, 2.0], year: 2024 },
  accord: { ev: [[208, 2362], [237, 2371]], hr: [0.88, 0.73, 1.06], yrs: 4.7, got: [119.3, 133.5], harm: [3.3, 1.3], year: 2010 }
};
function trial(k) {
  const t = TRIAL[k], r = t.pct ? t.pct.map(x => x * 10) : t.ev.map(e => e[0] / e[1] * 1000), low = Math.round(r[0]), high = Math.round(r[1]);
  return { ...t, low, high, fewer: high - low, range: [t.hr[2], t.hr[1]].map(h => Math.round(r[1] * (1 - h))), rel: Math.round((1 - t.hr[0]) * 100), harmLow: Math.round(t.harm[0] * 10), harmHigh: Math.round(t.harm[1] * 10), extra: Math.round(t.harm[0] * 10) - Math.round(t.harm[1] * 10), clear: t.hr[2] < 1 };
}

/* ── 6. What changes blood pressure: systolic effect, 95% interval (mmHg) ── */
const EFFECT = [ // key, effect, low, high
  ['saltN', -1.14, -1.65, -0.63], ['saltH', -7.75, -11.44, -4.07], ['weight', -4.44, -5.93, -2.95], ['walkN', -0.75, -2.2, 0.7], ['walkH', -8.3, -10.7, -6.0], ['iso', -8.24, null, null], ['alc', -5.50, -6.70, -4.30]
];
/* lines used by the guidelines: clinic [systolic, diastolic], home */
const LINES = { cn: { clinic: [140, 90], home: [135, 85] }, eu: { clinic: [140, 90], home: [135, 85] }, who: { clinic: [140, 90] }, us: { clinic: [130, 80], home: [130, 80] } };

return { clamp, fmt, signed, HEART, ejection, wave, PRESET, resist, ARM, cuff, COR, lossCoef, RMIN, perS, coronary, erf, cdf, SPREAD, average, rng, normal, people, TRIAL, trial, EFFECT, LINES };
});
