/* Why inventions spread slowly: models and the published figures they are drawn from. No text, no DOM. window.SpreadModels, or node. */
(root => {
'use strict';
const fmt = (x, d = 0) => (x < 0 && Number(Math.abs(x).toFixed(d)) !== 0 ? '\u2212' : '') + Math.abs(x).toFixed(d).replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, ',');
const phi = z => { /* standard normal distribution function, continued fraction in the tail and a series in the middle */
  const a = Math.abs(z), d = Math.exp(-a * a / 2) / Math.sqrt(2 * Math.PI); let q;
  if (a > 5) { let f = 0; for (let i = 60; i > 0; i--) f = i / (a + f); q = d / (a + f); } else { let t = a, s = a; for (let i = 1; i < 120; i++) { t *= a * a / (2 * i + 1); s += t; } q = 0.5 - d * s; }
  return z > 0 ? 1 - q : q;
};

/* ---- published figures ---- */
/* Bass 1969, table 1 (p, q, m in thousands) and table 2 (q/p, predicted year of peak sales, actual) */
const BASS = {
  fridge: { p: 0.0026167, q: 0.21566, m: 40001, ratio: 82.4, peak: 20.1, real: null, size: 2.20 }, freezer: { p: 0.018119, q: 0.17110, m: 21973, ratio: 9.4, peak: 11.6, real: 13, size: 1.2 },
  tv: { p: 0.027877, q: 0.25105, m: 96717, ratio: 9.0, peak: 7.8, real: 7, size: 7.5 }, softener: { p: 0.017703, q: 0.29695, m: 5793, ratio: 16.7, peak: 8.9, real: 9, size: 0.5 },
  aircon: { p: 0.010399, q: 0.41861, m: 16895, ratio: 40.2, peak: 8.6, real: 7, size: 1.8 }, dryer: { p: 0.017206, q: 0.35688, m: 15092, ratio: 20.7, peak: 8.1, real: 7, size: 1.5 },
  mower: { p: 0.0091837, q: 0.33790, m: 44751, ratio: 36.7, peak: 10.3, real: 11, size: 4.0 }, blanket: { p: 0.005876, q: 0.24387, m: 76589, ratio: 41.6, peak: 14.9, real: 14, size: 4.8 },
  coffee: { p: 0.017135, q: 0.30145, m: 58838, ratio: 18.1, peak: 9.0, real: 10, size: 4.8 }, iron: { p: 0.028632, q: 0.32791, m: 55696, ratio: 11.4, peak: 6.8, real: 7, size: 5.5 },
  player: { p: 0.024796, q: 0.65410, m: 21937, ratio: 26.3, peak: 4.8, real: 5, size: 3.8 }
};
/* USDA figures printed in Ryan and Gross 1950, table 1: % of corn acreage under hybrid seed, 1933 to 1942 */
const CORN = { y0: 1933, us: [0.1, 0.4, 1.1, 3.1, 7.9, 14.9, 22.5, 30.4, 39.1, 45.7], iowa: [0.7, 2.1, 6.0, 14.4, 30.7, 51.9, 73.4, 90.3, 96.9, 98.9], end: [1960, 96.3] };
const WAIT = [1.6, 4.4, 6.4, 9.2]; /* Ryan and Gross: mean years between hearing and first planting, by year of adoption */
/* Sutch 2008 */
const FARM = { usual: 38.2, best: 61.3, gain: 9.3, seed: 3, low: 32, high: 80 };
/* Devine 1983, table 3: thousand horsepower driving machines, electric motors (column 6) and direct drive (column 5); table 2, 1879 = 100 */
const DRIVE = { year: [1899, 1909, 1919, 1929], motor: [475, 4582, 15612, 33844], other: [9378, 13981, 13782, 9314] };
const DEVINE = { year: [1879, 1889, 1899, 1909, 1919, 1929, 1937, 1948, 1953], cap: [100, 77.5, 69.9, 59.4, 48.9, 74.5, 90.1, 113.6, 118.0] };
/* WIPO working paper 91, 2026: year of invention used, estimated mean lag in years, countries */
const LAG = [['spindle', 1779, 117, 25], ['tele', 1876, 51, 49], ['elec', 1882, 49, 73], ['car', 1885, 39, 60], ['tractor', 1892, 65, 86], ['pc', 1973, 14, 63], ['ev', 1973, 37, 21], ['solar', 1954, 56, 35], ['net', 1983, 6, 43], ['g4', 2009, 2, 32]];
/* Our World in Data, technology adoption by US households: landline, % */
const LINE = [[1903, 10], [1905, 14], [1907, 19.5], [1910, 24.5], [1913, 28], [1916, 31], [1920, 34], [1923, 37], [1926, 39], [1929, 41], [1931, 38], [1932, 35], [1934, 31], [1937, 34], [1940, 37], [1942, 41.5], [1945, 46], [1948, 58], [1952, 65], [1957, 75], [1962, 80], [1969, 90], [1980, 92.5], [1990, 93.5], [2002, 95], [2005, 92], [2009, 83], [2011, 70.5], [2014, 57.3], [2016, 50.7], [2018, 41.7]];
/* Our World in Data, solar module price (2025 US$/W) and cumulative capacity (MW), 1975 and 2025 */
const SOLAR = { x0: 0.54, x1: 2378041.5, c0: 132.3757, c1: 0.12021687 };
const PRINT = { cities: 205, all: 1811, blocks: 50, type: 200 }; /* Dittmar 2009, table 2; Milne's estimate in pounds, about 1810s, in Lin 2013 */
const WARD = { before: 98.4, after: 12.7, other: 36.2 }; /* Loudon 2013: deaths per 1,000 births, first clinic 1840-46 and 1848, second clinic 1840-46 */
const PORT = { t0: 1.7, t1: 30 }; /* Bernhofen and others 2013: tons per man-hour, 1965 and 1970/71 */

/* ---- ch2: Bass. p = moved by outside sources, q = moved by people who already have it, both per year ---- */
const bass = (p, q, t) => { const e = Math.exp(-(p + q) * t); return (1 - e) / (1 + q / p * e); };
const bassWhen = (p, q, F) => Math.log((1 + F * q / p) / (1 - F)) / (p + q);
const bassPeak = (p, q) => (q > p ? Math.log(q / p) / (p + q) : 0);
const bassAlone = (p, q) => (q > 0 ? p / q * Math.log(1 + q / p) : 1); /* share of all adopters moved by outside sources */

/* ---- ch3: hybrid corn, dollars per acre ---- */
const corn = ({ yield: y = FARM.usual, gain = FARM.gain, price = FARM.low, seed = FARM.seed } = {}) => { const more = y * gain / 100, worth = more * price / 100; return { more, worth, net: worth - seed, need: seed / (price / 100), needPct: 100 * seed / (price / 100) / y }; };

/* ---- ch4: learning curve and many thresholds. No one copies anyone: each buys once the price is below what it is worth to them ---- */
const LEARN = { start: 4, spread: 0.8, pilot: 0.01, act: 0.25 }; /* starting price in units of the median worth, spread of log worth, share made before sales open, share of the willing who act each year */
const costAt = (X, lr, x0 = LEARN.pilot) => LEARN.start * Math.pow(X / x0, Math.log2(1 - lr));
const willing = c => 1 - phi(Math.log(c) / LEARN.spread);
function learn({ lr = 0.2, push = 0, years = 60 } = {}) {
  const x0 = LEARN.pilot; let F = 0; const o = [{ F: 0, c: costAt(x0 + push, lr), w: 0 }]; o[0].w = willing(o[0].c);
  for (let t = 1; t <= years; t++) { const c = costAt(x0 + push + F, lr), w = willing(c); F += LEARN.act * Math.max(0, w - F); const c2 = costAt(x0 + push + F, lr); o.push({ F, c: c2, w: willing(c2) }); }
  return { path: o, F, c: o[years].c, push, lr };
}
const learnRate = (c0, c1, x0, x1) => 1 - Math.pow(c1 / c0, 1 / Math.log2(x1 / x0));

/* ---- ch6: rebuilding a plant. Output against the old way: starts at -drop, climbs in a straight line for T years to +gain ---- */
function rebuild({ drop = 0.25, years = 8, gain = 0.25, turn = 0.05, span = 30 } = {}) {
  const T = years, G = gain, D = drop, one = t => (t >= T ? G : -D + (D + G) * t / T);
  const area = t => (t <= T ? -D * t + (D + G) * t * t / (2 * T) : (G - D) * T / 2 + G * (t - T)); /* running total for one plant */
  const all = t => turn * (area(t) - area(Math.max(0, t - 1 / turn))); /* an equal share of plants rebuilds every year until all have */
  const level = D * T / (D + G), even = D <= G ? 2 * D * T / (D + G) : T + T * (D - G) / (2 * G);
  let lo = 0, at = 0, half = null; for (let t = 0; t <= 80; t += 0.01) { const y = all(t); if (y < lo - 1e-12) { lo = y; at = t; } if (half == null && y >= G / 2) half = t; }
  return { o: { drop, years, gain, turn, span }, one, area, all, level, even, lo, at, half };
}

/* ---- ch9: logistic curves with a chosen ceiling. First the straight line through log(y / (K - y)), as on logistic paper ---- */
function fitCeil(ys, K, y0 = 0) {
  const P = ys.map((y, i) => [y0 + i, y]).filter(([, y]) => y < K * 0.995), n = P.length, z = P.map(([, y]) => Math.log(y / (K - y))); if (n < 3) return null;
  const mx = P.reduce((a, p) => a + p[0], 0) / n, mz = z.reduce((a, b) => a + b, 0) / n; let sxy = 0, sxx = 0; P.forEach(([x], i) => { sxy += (x - mx) * (z[i] - mz); sxx += (x - mx) ** 2; });
  const b = sxy / sxx, mid = mx - mz / b, f = t => K / (1 + Math.exp(-b * (t - mid))); return { K, b, mid, f, off: Math.sqrt(ys.reduce((a, y, i) => a + (y - f(y0 + i)) ** 2, 0) / ys.length), at: P.length };
}
/* least squares on the shares themselves: for a chosen ceiling, the slope and midpoint that bring the curve closest to the dots */
function fitLevels(ys, K, y0 = 0) {
  const n = ys.length, miss = (b, m) => { let s = 0; for (let i = 0; i < n; i++) { const e = ys[i] - K / (1 + Math.exp(-b * (i - m))); s += e * e; } return s; };
  let b = 0.8, m = 6, best = Infinity; for (let i = 1; i <= 15; i++) for (let j = -4; j <= 28; j++) { const s = miss(i * 0.2, j * 0.7); if (s < best) { best = s; b = i * 0.2; m = j * 0.7; } }
  let sb = 0.1, sm = 0.35; while (sm > 1e-7) { let moved = false; for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const B = Math.min(3, Math.max(0.02, b + x * sb)), s = miss(B, m + y * sm); if (s < best) { best = s; b = B; m += y * sm; moved = true; break; } } if (!moved) { sb /= 2; sm /= 2; } }
  return { K, b, mid: y0 + m, f: t => K / (1 + Math.exp(-b * (t - y0 - m))), off: Math.sqrt(best / n) };
}
const upTo = (last, set = 'us') => CORN[set].slice(0, last - CORN.y0 + 1);
const fitUs = (K, last) => fitLevels(upTo(last), K, CORN.y0);
const memo = {}, scan = (last, set = 'us') => memo[set + last] || (memo[set + last] = (() => { const o = [], ys = upTo(last, set); for (let K = Math.ceil(ys[ys.length - 1]); K <= 100; K++) o.push([K, fitLevels(ys, K, CORN.y0).off]); return o; })()); /* a ceiling cannot lie below a share already reached */
const ceilings = (last, within = 1) => scan(last).filter(x => x[1] <= within).map(x => x[0]);
const least = o => o.reduce((a, b) => (b[1] < a[1] ? b : a))[0];
const bestCeil = (last, set) => least(scan(last, set));
/* the other method: a straight line through log(y / (K - y)), all dots used */
const logCeil = last => { const o = []; for (let K = Math.ceil(CORN.us[last - CORN.y0] / 0.995); K <= 100; K++) o.push([K, fitCeil(upTo(last), K).off]); return least(o); };
/* rough 95% interval from the F ratio, if one logistic curve were right and the misses were independent */
const F95 = { 4: 7.71, 7: 5.59 };
const band = last => { const n = upTo(last).length, o = scan(last), lim = Math.min(...o.map(x => x[1])) * Math.sqrt(1 + F95[n - 3] / (n - 3)), ok = o.filter(x => x[1] <= lim).map(x => x[0]); return [ok[0], ok[ok.length - 1]]; };
const span1090 = slope => Math.log(81) / slope;

/* ---- ch10: every invention draws its waiting time from one gamma distribution, but we can only see those that arrived by `now` ---- */
const NOW = 2026, SHAPE = 3;
const gcdf = (x, n) => { let s = 0, t = 1; for (let i = 0; i < n; i++) { if (i) t *= x / i; s += t; } return 1 - Math.exp(-x) * s; }; /* whole-number shape */
function seen({ mean = 40, faster = 0, year = 1950 } = {}) { /* faster: true mean shrinks by this share each decade after 1800 */
  const m = mean * Math.pow(1 - faster, Math.max(0, (year - 1800) / 10)), w = NOW - year, x = w * SHAPE / m, got = gcdf(x, SHAPE); return { real: m, got, avg: m * gcdf(x, SHAPE + 1) / got, window: w };
}

const api = { fmt, phi, BASS, CORN, WAIT, FARM, DRIVE, DEVINE, LAG, LINE, SOLAR, PRINT, WARD, PORT, LEARN, NOW, SHAPE, bass, bassWhen, bassPeak, bassAlone, corn, costAt, willing, learn, learnRate, rebuild, fitCeil, fitLevels, fitUs, ceilings, bestCeil, logCeil, band, span1090, seen };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SpreadModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
