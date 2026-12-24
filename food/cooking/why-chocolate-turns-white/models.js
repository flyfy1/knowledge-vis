/* Why chocolate turns white: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.ChocModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}

/* ───── ch3: two published sets of melting points for forms I to VI, °C (both as quoted by Chen 2021) ───── */
const NAMES = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const MELT = { wille: [17.3, 23.3, 25.5, 27.5, 33.9, 36.3], lovegren: [13, 20, 23, 25, 30, 33.5] };
const solid = (set, T) => NAMES.filter((_, i) => MELT[set][i] > T);

/* ───── ch4: a tempering path for dark chocolate. Shares of the cocoa butter as form IV, form V and liquid; they always add to 1.
   Colder means faster growth. On warming, each form melts away over a range of temperatures. The published ranges are 21 to 33 °C (IV)
   and 30 to 34.5 °C (V); where the ends sit inside them, and every rate, is the page's own choice. ───── */
const TM5 = MELT.wille[4], RANGE4 = [27.5, 31], RANGE5 = [32, 34];
const STEP = { hot: 5, down: 9, cool: 17, up: 20, end: 30 };       // minutes
const RATE = { new4: 0.0006, grow4: 0.012, new5: 0.00066, grow5: 0.004, turn: 0.01, melt: 2 };
const stays = ([lo, hi], T) => Math.min(1, Math.max(0, (hi - T) / (hi - lo)));   // share of a form that is still solid at T
function tempAt(p, t) {
  const mix = (a, b, u) => a + (b - a) * u;
  if (t <= STEP.hot) return p.hot;
  if (t <= STEP.down) return mix(p.hot, p.cool, (t - STEP.hot) / (STEP.down - STEP.hot));
  if (t <= STEP.cool) return p.cool;
  if (t <= STEP.up) return mix(p.cool, p.work, (t - STEP.cool) / (STEP.up - STEP.cool));
  return p.work;
}
function temper({ hot = 48, cool = 27, work = 31 } = {}) {
  const p = { hot, cool, work }, dt = 0.05, n = Math.round(STEP.end / dt), pts = [];
  let a = 0, b = 0.6, had4 = 0, had5 = b;                          // it starts as a set bar: form V only
  for (let i = 0; i <= n; i++) {
    const t = i * dt, T = tempAt(p, t), warming = t <= STEP.hot || (t > STEP.cool && work > cool);
    if (i % 5 === 0) pts.push({ t, T, iv: a, v: b, liquid: 1 - a - b });
    const L = Math.max(0, 1 - a - b), fall = x => (x < 1e-5 ? 0 : x) * Math.exp(-RATE.melt * dt);
    if (warming && T > RANGE4[0]) { const left = had4 * stays(RANGE4, T); if (a > left) a = left + fall(a - left); }
    else { a += (RATE.new4 + RATE.grow4 * a) * Math.max(0, RANGE4[1] - T) * L * dt; const turn = RATE.turn * a * dt; a -= turn; b += turn; had4 = a; }
    if (warming && T > RANGE5[0]) { const left = had5 * stays(RANGE5, T); if (b > left) b = left + fall(b - left); }
    else { b += (RATE.new5 + RATE.grow5 * b) * Math.max(0, RANGE5[0] - T) * L * dt; had5 = b; }
  }
  const last = pts[pts.length - 1], hotEnd = pts.find(q => q.t >= STEP.hot - 1e-9);
  const most = Math.max(...pts.filter(q => q.t > STEP.down && q.t <= STEP.cool).map(q => q.iv + q.v));   // most solid before the rewarming
  const kind = work >= TM5 ? 'lost' : hotEnd.v > 0.005 ? 'old' : most > 0.12 ? 'thick' : last.iv > 0.0005 ? 'mixed' : last.v < 0.02 ? 'few' : last.v <= 0.05 ? 'good' : 'many';
  return { pts, last, hotEnd, most, kind };
}

/* ───── ch5: growth from seeds that are there at the start (Avrami, spheres) ───── */
const GROW = 1;                                                    // µm per minute, the page's own
const HALF0 = 202;                                                 // min to half-way without seeds, 23 °C, not stirred (Chen 2021)
const BALL = 4 * Math.PI / 3;
const N0 = Math.LN2 / (BALL * (GROW * HALF0) ** 3);                // nuclei per µm³ that appear on their own
function seeding({ share = 1, size = 25 } = {}) {                   // share: seeds, % of the fat; size: µm across
  const r = size / 2, N = share / 100 / (BALL * r ** 3);
  const parts = t => [BALL * N * (r + GROW * t) ** 3, BALL * N0 * (GROW * t) ** 3];
  const set = t => { const [s, o] = parts(t); return 1 - Math.exp(-s - o); };
  const reach = (q = 0.5) => { let a = 0, b = 2000; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (set(m) < q) a = m; else b = m; } return (a + b) / 2; };
  /* share of the set fat that grew on the seeds, by the time 99 % has set */
  const fromSeeds = () => { let s = 0, w = 0; const T = reach(0.99), n = 4000, dt = T / n; for (let i = 0; i < n; i++) { const t = (i + 0.5) * dt, R = r + GROW * t, a = 3 * N * R * R, b = 3 * N0 * (GROW * t) ** 2, left = 1 - set(t); s += a * left; w += (a + b) * left; } const x0 = set(0), grown = (1 - x0 - (1 - set(T))); return (x0 + (w ? s / w : 0) * grown) / (x0 + grown); };
  return { N, set, reach, fromSeeds, gap: N ? N ** (-1 / 3) : Infinity };
}

/* ───── ch6 and ch7: how much of the cocoa butter is solid, %. Read off the cocoa butter line in Figure 1a of Hou et al. 2025
   (Foods 14:557), every 5 °C, to within about 2 points; the text of the paper gives 55.8 to 58.9 at 25 °C and 0.9 to 1.4 at 35 °C. ───── */
const SOLID = [[0, 91], [5, 90], [10, 87], [15, 84], [20, 78], [25, 59], [30, 20], [35, 1], [40, 0]];
const SLOPE = (() => {                                              // monotone cubic (Fritsch–Carlson)
  const n = SOLID.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((SOLID[i + 1][1] - SOLID[i][1]) / (SOLID[i + 1][0] - SOLID[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b; if (s > 9) { const k = 3 / Math.sqrt(s); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; } }
  return m;
})();
function solidFat(T) {
  const n = SOLID.length;
  if (T <= SOLID[0][0]) return SOLID[0][1];
  if (T >= SOLID[n - 1][0]) return SOLID[n - 1][1];
  let i = 0; while (T > SOLID[i + 1][0]) i++;
  const [x0, y0] = SOLID[i], [x1, y1] = SOLID[i + 1], h = x1 - x0, u = (T - x0) / h;
  return (1 + 2 * u) * (1 - u) ** 2 * y0 + u * (1 - u) ** 2 * h * SLOPE[i] + u * u * (3 - 2 * u) * y1 + u * u * (u - 1) * h * SLOPE[i + 1];
}
/* the fat that is solid at the coolest temperature and liquid at the warmest */
function swing({ low = 20, high = 20 } = {}) {
  const hi = Math.max(low, high), a = solidFat(low), b = solidFat(hi), melted = a - b;
  return { low, high: hi, a, b, melted, kind: b < 5 ? 'gone' : melted < 0.5 ? 'still' : melted < 15 ? 'small' : 'big' };
}

/* ───── ch11: dew point, Magnus form; 17.625 and 243.04 °C are approximation AEKR in Table II of Alduchov and Eskridge 1996 ───── */
const gam = (T, rh) => Math.log(rh / 100) + 17.625 * T / (243.04 + T);
const dew = (T, rh) => { const g = gam(T, rh); return 243.04 * g / (17.625 - g); };
const rhFor = (T, Td) => 100 * Math.exp(17.625 * Td / (243.04 + Td) - 17.625 * T / (243.04 + T));   // the humidity at which the dew point is Td
function wet({ air = 25, rh = 60, bar = 5 } = {}) { const d = dew(air, rh), gap = bar - d; return { dew: d, gap, limit: rhFor(air, bar), kind: Math.abs(gap) < 1 ? 'edge' : gap < 0 ? 'wet' : 'dry' }; }

return { fmt, NAMES, MELT, solid, TM5, RANGE4, RANGE5, stays, STEP, RATE, tempAt, temper, GROW, HALF0, N0, seeding, SOLID, solidFat, swing, dew, rhFor, wet };
});
