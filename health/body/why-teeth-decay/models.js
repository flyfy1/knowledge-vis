/* Why teeth decay: every number the page computes. Runs in the browser and in Node. No DOM.
   Settings marked "own setting" are chosen for this page. Sources for the others are in BRIEF.md. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.TeethModels = m; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d = 0) { const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'), g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + g + (f ? '.' + f : ''); }

/* ── 1. Is the liquid full of tooth mineral or not? ──
   Hydroxyapatite Ca10(PO4)6(OH)2 dissolves when the ion product {Ca}^10 {PO4}^6 {OH}^2 is below its solubility product; fluorapatite has {F}^2 in place of {OH}^2.
   Activities from the Davies equation at one ionic strength; phosphate shared out between its four forms by pH. Concentrations in mol/L.
   Solubility products as printed by Simmer 2020; ionic strength, free calcium and total phosphate of plaque fluid from the NIST measurements (2000). */
const CHEM = { hap: 5.5e-118, fap: 5.0e-123, pk: [2.15, 7.20, 12.35], pw: 14, I: 0.15, A: 0.509 };
const FLUID = { plaque: { Ca: 0.85, P: 11.5 }, poor: { Ca: 0.5, P: 3 }, rich: { Ca: 2, P: 14 } }; // free calcium and total phosphate in mmol/L. plaque: measured averages. poor and rich: own settings
const lgGamma = (z, I = CHEM.I) => { const r = Math.sqrt(I); return -CHEM.A * z * z * (r / (1 + r) - 0.3 * I); };
function phosphate(P, pH) { // log10 activity of PO4(3−) when the total is P
  const h = Math.pow(10, -pH), k = CHEM.pk.map(p => Math.pow(10, -p)), g = z => Math.pow(10, lgGamma(z));
  const h2 = k[0] / h, h1 = h2 * k[1] / h, h0 = h1 * k[2] / h; // activities relative to H3PO4
  return Math.log10(P * h0 / (1 + h2 / g(1) + h1 / g(2) + h0 / g(3)));
}
/* log10 of ion product over solubility product, divided by the 18 ions of one formula unit: 0 = exactly full, minus = dissolves, plus = can grow */
function full({ Ca, P, pH, F = 0 }) {
  const base = 10 * (Math.log10(Ca / 1000) + lgGamma(2)) + 6 * phosphate(P / 1000, pH);
  const hap = (base + 2 * (pH - CHEM.pw) - Math.log10(CHEM.hap)) / 18;
  const fap = F > 0 ? (base + 2 * (Math.log10(F / 19000) + lgGamma(1)) - Math.log10(CHEM.fap)) / 18 : -Infinity; // F in mg/L
  return { hap, fap };
}
function critical(o, which = 'hap') { let a = 2, b = 9; if (which === 'fap' && !(o.F > 0)) return null; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (full({ ...o, pH: m })[which] > 0) b = m; else a = m; } return (a + b) / 2; }

/* ── 2. The pH of plaque after sugar ──
   Baseline and lowest value for five groups: Stephan 1944, as reprinted in a 2010 review. The shape between them is an own setting:
   the acid drop rises with time constant 4 min and is cleared with 15 min, which puts the lowest point near 7 min and the return within 60. */
const STEPHAN = { free: [7.1, 5.5], inactive: [7.2, 6.1], slight: [6.8, 4.9], marked: [6.2, 4.6], extreme: [5.5, 4.3] };
const DIP = { up: 4, down: 15, line: 5.5 };
const tMin = Math.log(DIP.down / DIP.up) * DIP.up * DIP.down / (DIP.down - DIP.up);
const raw = t => (t <= 0 ? 0 : Math.exp(-t / DIP.down) - Math.exp(-t / DIP.up)), top = raw(tMin);
const dip = t => raw(t) / top; // 0 to 1
function plaque(group, at, t) { const [rest, low] = STEPHAN[group]; let d = 0; for (const a of at) d = Math.max(d, dip(t - a)); return rest - (rest - low) * d; } // overlapping dips: the deeper one counts
function below(group, at, line, T0 = 0, T1 = 90, step = 0.05) { let n = 0, runs = 0, was = false; const N = Math.round((T1 - T0) / step); for (let i = 0; i < N; i++) { const b = plaque(group, at, T0 + (i + 0.5) * step) < line; if (b) n++; if (b && !was) runs++; was = b; } return { min: n * step, runs }; }

/* ── 3. Four invented days, in minutes after midnight. Every day holds the same total of sugar. ── */
const range = (a, b, s) => { const o = []; for (let t = a; t <= b; t += s) o.push(t); return o; };
const DAYS = { three: [480, 750, 1110], snacks: [480, 600, 750, 900, 1110, 1260], ten: [480, 560, 640, 750, 840, 930, 1020, 1110, 1200, 1290], sip: [480, ...range(540, 720, 20), 750, ...range(840, 1020, 20), 1110] };
const DAY = { from: 420, to: 1440 };
function day(k, group, line) { const at = DAYS[k], b = below(group, at, line, DAY.from, DAY.to, 0.1), one = below(group, DAYS.three, line, DAY.from, DAY.to, 0.1); return { at, n: at.length, min: Math.round(b.min), runs: b.runs, base: Math.round(one.min), always: STEPHAN[group][0] <= line, times: one.min > 0 ? b.min / one.min : null }; }

/* ── 4. What a prevented fraction means ── new cases per 100 children in one year with and without. Marinho 2003, full text: control groups gained 2.6 (mid range) and 1.14 (lowest) surfaces per child per year */
const TRIAL = { pasteHigh: { ctl: 260, pf: 0.24, unit: 'surf' }, pasteLow: { ctl: 114, pf: 0.24, unit: 'surf' }, sealHigh: { ctl: 40, trt: 6.25, unit: 'child' }, sealLow: { ctl: 16, trt: 5.2, unit: 'child' } };
function trial(k) { const t = TRIAL[k], trt = t.trt != null ? t.trt : t.ctl * (1 - t.pf), fewer = t.ctl - trt; return { ...t, trt, fewer, rel: fewer / t.ctl, nnt: 100 / fewer, a: Math.round(t.ctl), b: Math.round(trt) }; }

/* ── 5. Vipeholm: new carious surfaces per person per year, from tables 50 and 52 of the 1954 report ── [key, total sugar g/day, sugar between meals g/day, rate] */
const VIP = [['meals', 330, 0, 89 / 208], ['choc', 140, 30, 1.17], ['toffee8', 180, 40, 3.18], ['caramel', 170, 70, 3.02], ['toffee24', 300, 120, 4.02]];

return { clamp, fmt, CHEM, FLUID, lgGamma, phosphate, full, critical, STEPHAN, DIP, tMin, dip, plaque, below, DAYS, DAY, day, TRIAL, trial, VIP };
});
