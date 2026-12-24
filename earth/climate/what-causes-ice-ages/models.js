/* What caused the ice ages: the models behind the labs and the figures. No text here. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined';
const B = node ? require('./orbit-terms.js') : root.BergerTerms, D = node ? require('./records.js') : root.IceRecords;
const RAD = Math.PI / 180, SEC = RAD / 3600, S0 = 1361;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const fmt = (x, d) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0; return (x < 0 && !z ? '\u2212' : '') + (Number(s) >= 1000 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : s); };
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
const norm = a => { const m = mean(a), d = Math.sqrt(mean(a.map(x => (x - m) ** 2))) || 1; return a.map(x => (x - m) / d); };
const corr = (a, b) => { const p = norm(a), q = norm(b); return mean(p.map((x, i) => x * q[i])); };
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ───────── the orbit: Berger 1978. kyr counts from 1950, negative in the past ───────── */
function orbit(kyr) {
  const y = kyr * 1000; let ob = 23.320556, c = 0, s = 0, mv = 0;
  B.obamp.forEach((a, i) => { ob += a / 3600 * Math.cos(B.obrate[i] * SEC * y + B.obphas[i] * RAD); });
  B.ecamp.forEach((a, i) => { const q = B.ecrate[i] * SEC * y + B.ecphas[i] * RAD; c += a * Math.cos(q); s += a * Math.sin(q); });
  B.mvamp.forEach((a, i) => { mv += a / 3600 * Math.sin(B.mvrate[i] * SEC * y + B.mvphas[i] * RAD); });
  const om = Math.atan2(s, c) / RAD + 50.439273 / 3600 * y + 3.392506 + mv;
  return { e: Math.hypot(c, s), tilt: ob, om: ((om % 360) + 360) % 360 };   // om: longitude of perihelion from the moving equinox, as tabulated by Berger
}
/* mean sunlight over one day, W/m2, at a latitude when the Sun's longitude is lon (90 = June solstice). The Sun is nearest when lon = om + 180 */
function daily(o, lat, lon, s0) {
  const L = lon * RAD, p = lat * RAD, sd = Math.sin(o.tilt * RAD) * Math.sin(L), cd = Math.sqrt(1 - sd * sd), near = (1 + o.e * Math.cos(L - (o.om + 180) * RAD)) / (1 - o.e * o.e);
  const h = Math.acos(clamp(-Math.tan(p) * sd / cd, -1, 1));
  return (s0 || S0) / Math.PI * near * near * (h * Math.sin(p) * sd + Math.cos(p) * cd * Math.sin(h));
}
const june65 = kyr => daily(orbit(kyr), 65, 90);
const yearMean = o => S0 / 4 / Math.sqrt(1 - o.e * o.e);                     // whole Earth, whole year
/* days from the March to the September equinox: Kepler's second law */
function summerDays(o) {
  const E = v => { const e = o.e, x = 2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(v / 2), Math.sqrt(1 + e) * Math.cos(v / 2)); return x - e * Math.sin(x); };
  const a = E((180 - o.om) * RAD), b = E((360 - o.om) * RAD); return (((b - a) / (2 * Math.PI) % 1) + 1) % 1 * 365.2422;
}
let J = null; const juneSeries = () => J || (J = Array.from({ length: 901 }, (_, i) => june65(i - 800)));   // -800 ... +100 kyr
const juneMean = () => mean(juneSeries().slice(0, 801)), juneSd = () => { const a = juneSeries().slice(0, 801), m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };

/* ───────── ice and reflection: Budyko 1969, solved exactly. y = sine of latitude, ice where it is colder than -10 C ───────── */
const EBM = { Q: S0 / 4, A: 202, B: 1.9, C: 3.04, dark: 0.32, Tc: -10 };
const sun = y => 1 - 0.241 * (3 * y * y - 1), sunTo = y => y - 0.241 * (y * y * y - y);          // sunTo: integral of sun from 0 to y
function ebm(bright) {                                                      // bright: the share of sunlight that ice reflects
  const m = EBM, abs = y => (1 - m.dark) * sunTo(y) + (1 - bright) * (1 - sunTo(y));
  const qOf = y => (m.B + m.C) * (m.Tc + m.A / m.B) / (sun(y) * (1 - (m.dark + bright) / 2) + m.C / m.B * abs(y));   // sunlight for which the ice edge rests at y
  const Tbar = (q, y) => (q * abs(y) - m.A) / m.B;
  const qFree = (m.B + m.C) * (m.Tc + m.A / m.B) / (sun(1) * (1 - m.dark) + m.C / m.B * abs(1));                    // the pole stays above -10 with no ice
  const qIced = (m.B + m.C) * (m.Tc + m.A / m.B) / (sun(0) * (1 - bright) + m.C / m.B * abs(0));                    // the equator thaws on a frozen Earth
  let yFold = 1, qFold = Infinity; for (let i = 0; i <= 4000; i++) { const y = i / 4000, q = qOf(y); if (q < qFold) { qFold = q; yFold = y; } }
  /* from a starting edge, let the edge move until it rests: towards the equator when it is too cold there, towards the pole when too warm */
  function settle(y, q) {
    if (y <= 0) { if (q < qIced) return 0; y = 1e-4; } else if (y >= 1) { if (q >= qFree) return 1; y = 1 - 1e-4; }
    const cold = qOf(y) > q, step = cold ? -0.0005 : 0.0005;
    while (y > 0 && y < 1 && (qOf(y) > q) === cold) y += step;
    if (y <= 0) return 0; if (y >= 1) return 1; let a = y - step, b = y; for (let i = 0; i < 40; i++) { const c = (a + b) / 2; (qOf(c) > q) === cold ? a = c : b = c; } return (a + b) / 2;
  }
  return { qOf, Tbar, qFree, qIced, qFold, yFold, settle };
}
const latOf = y => Math.asin(clamp(y, 0, 1)) / RAD;

/* ───────── lead and lag: a push F rises from 0 to 1 over 7,000 years; the gas follows the temperature and pushes back ───────── */
function lag({ gain, wait, heat = 0.3, years = 24 }) {                       // time in thousands of years
  const dt = 0.01, n = Math.round(years / dt), F = t => clamp((t - 3) / 7, 0, 1); let T = 0, C = 0; const o = { t: [], F: [], T: [], C: [] };
  for (let i = 0; i <= n; i++) {
    const t = i * dt; if (i % 5 === 0) { o.t.push(t); o.F.push(F(t)); o.T.push(T); o.C.push(C); }
    const f = (T0, C0, t0) => [(F(t0) + gain * C0 - T0) / heat, (T0 - C0) / wait], a = f(T, C, t), b = f(T + a[0] * dt / 2, C + a[1] * dt / 2, t + dt / 2); T += b[0] * dt; C += b[1] * dt;
  }
  const end = 1 / (1 - gain), half = k => { const i = o[k].findIndex(v => v >= end / 2); return o.t[i - 1] + (end / 2 - o[k][i - 1]) / (o[k][i] - o[k][i - 1]) * 0.05; };
  return Object.assign(o, { end, share: gain, behind: (half('C') - half('T')) * 1000 });
}
const co2Force = (a, b) => 5.35 * Math.log(b / a);

/* ───────── slow to grow, quick to melt: Imbrie & Imbrie 1980. dy/dt = (1 -+ b)/Tm (x - y) ───────── */
function imbrie({ Tm = 17, b = 0.6, from = -800, to = 100 } = {}) {
  const x = k => -(june65i(k) - juneMean()) / juneSd(), dt = 0.25; let y = 0; const spin = -1000, out = [];
  for (let k = spin; k <= to + 1e-9; k += dt) { if (k >= from && Math.abs(k - Math.round(k)) < 1e-9) out.push(y); const g = x(k) - y; y += dt * (g > 0 ? 1 - b : 1 + b) / Tm * g; }
  return { y: out, grow: Tm / (1 - b), melt: Tm / (1 + b) };
}
let JX = null; function june65i(k) { if (!JX) JX = Array.from({ length: 1101 }, (_, i) => june65(i - 1000)); const p = clamp(k + 1000, 0, 1100), i = Math.min(1099, Math.floor(p)); return JX[i] + (JX[i + 1] - JX[i]) * (p - i); }
/* LR04 at thousands of years before 1950, by linear interpolation of the 2,000-year values, per mil */
const lr = k => { const p = clamp(k / 2, 0, D.lr04.length - 1), i = Math.min(D.lr04.length - 2, Math.floor(p)); return (D.lr04[i] + (D.lr04[i + 1] - D.lr04[i]) * (p - i)) / 100; };

/* ───────── rhythms: variance at each period, straight line removed, ends tapered (Hann) ───────── */
function spectrum(a, dt, periods) {
  const n = a.length, mx = (n - 1) / 2, m = mean(a), sl = a.reduce((s, v, i) => s + (i - mx) * (v - m), 0) / a.reduce((s, v, i) => s + (i - mx) ** 2, 0), w = i => 0.5 - 0.5 * Math.cos(2 * Math.PI * (i + 0.5) / n), z = a.map((v, i) => (v - m - sl * (i - mx)) * w(i));
  return periods.map(p => { let c = 0, s = 0; const f = 2 * Math.PI * dt / p; z.forEach((v, i) => { c += v * Math.cos(f * i); s += v * Math.sin(f * i); }); return (c * c + s * s) / (n * n); });
}
const BANDS = { p100: [80, 130], p41: [35, 47], p21: [18, 25] };
function bands(a, dt) {                                                      // shares of the variance between periods of 15 and 200 thousand years
  const fr = [], T = a.length * dt; for (let f = 1 / 200; f <= 1 / 15; f += 0.25 / T) fr.push(f); const P = spectrum(a, dt, fr.map(f => 1 / f)), all = P.reduce((s, x) => s + x, 0), o = {};
  for (const [k, [lo, hi]] of Object.entries(BANDS)) o[k] = fr.reduce((s, f, i) => s + (1 / f >= lo && 1 / f <= hi ? P[i] : 0), 0) / all; return o;
}
const madeUp = (n, dt, seed) => { const g = rng(seed || 5); return Array.from({ length: n }, (_, i) => { const t = i * dt; return Math.sin(2 * Math.PI * t / 100) + 0.7 * Math.sin(2 * Math.PI * t / 41 + 1) + 0.5 * Math.sin(2 * Math.PI * t / 23 + 2) + (g() - 0.5) * 1.2; }); };
function windowOf(kind, start) { const n = 301; return kind === 'made' ? madeUp(n, 2, 5) : D.lr04.slice(start / 2, start / 2 + n).map(v => v / 100); }   // 600,000 years

/* ───────── moving the dates: how well can noise be made to match the orbit? ───────── */
const SPAN = 600, KNOT = 20;
function noise(seed) { const g = rng(seed), o = []; let v = 0; const gs = () => Math.sqrt(-2 * Math.log(1 - g())) * Math.cos(2 * Math.PI * g()); for (let i = 0; i < 100; i++) v = 0.92 * v + gs(); for (let i = 0; i <= SPAN; i++) { v = 0.92 * v + gs(); o.push(v); } return norm(o); }
const target = () => norm(Array.from({ length: SPAN + 1 }, (_, i) => june65(-i)));
const caveRec = () => norm(D.cave.slice(0, SPAN + 1).map(v => -v));           // strong monsoon upwards
/* every 20,000 years one date may move by up to max; between them the dates stretch evenly. Best set of moves found by dynamic programming */
function retune(rec, max) {
  const tg = target(), K = SPAN / KNOT, sh = []; for (let s = -max; s <= max; s++) sh.push(s);
  const at = p => { const q = clamp(p, 0, SPAN), i = Math.min(SPAN - 1, Math.floor(q)); return rec[i] + (rec[i + 1] - rec[i]) * (q - i); };
  const seg = (k, a, b) => { if (KNOT + b - a < 4) return -Infinity; let s = 0; for (let i = 0; i < KNOT; i++) s += at(k * KNOT + i + a + (b - a) * i / KNOT) * tg[k * KNOT + i]; return s; };
  let best = sh.map(s => (s === 0 ? 0 : -Infinity)); const from = [];
  for (let k = 0; k < K; k++) { const nx = sh.map(() => -Infinity), fr = sh.map(() => 0); sh.forEach((b, j) => sh.forEach((a, i) => { if (best[i] === -Infinity) return; const v = best[i] + seg(k, a, b); if (v > nx[j]) { nx[j] = v; fr[j] = i; } })); best = nx; from.push(fr); }
  let j = best.indexOf(Math.max(...best)); const moves = [sh[j]]; for (let k = K - 1; k >= 0; k--) { j = from[k][j]; moves.unshift(sh[j]); }
  const out = []; for (let i = 0; i <= SPAN; i++) { const k = Math.min(K - 1, Math.floor(i / KNOT)), q = (i - k * KNOT) / KNOT; out.push(at(i + moves[k] + (moves[k + 1] - moves[k]) * q)); }
  return { rec: out, moves, before: corr(rec, tg), after: corr(out, tg) };
}

const M = { RAD, S0, D, B, clamp, fmt, mean, norm, corr, rng, orbit, daily, june65, yearMean, summerDays, juneSeries, juneMean, juneSd, EBM, sun, sunTo, ebm, latOf, lag, co2Force, imbrie, lr, spectrum, bands, BANDS, madeUp, windowOf, SPAN, KNOT, noise, target, caveRec, retune };
if (node) module.exports = M; else root.IceModels = M;
})(typeof window !== 'undefined' ? window : globalThis);
