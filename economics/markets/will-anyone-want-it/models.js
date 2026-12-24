/* Will anyone want it: every model on the page. No visible text here. Default settings are the page's own; published
   figures copied from papers are in PUB (sources in BRIEF.md). */
(function (root, make) {
  const M = make();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.WantModels = M;
})(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d) {
  d = d == null ? 0 : d;
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, p = s.split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '\u2212' : '') + p.join('.');
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* normal distribution: the upper tail by a continued fraction far out and a series near zero */
const phi = z => 0.3989422804014327 * Math.exp(-z * z / 2);
function Phi(z) {
  const a = Math.abs(z); let up;
  if (a < 3) { let t = a, s = a; for (let k = 1; k < 80; k++) { t *= a * a / (2 * k + 1); s += t; } up = 0.5 - phi(a) * s; }
  else { let f = a; for (let k = 60; k > 0; k--) f = a + k / f; up = phi(a) / f; }
  return z > 0 ? 1 - up : up;
}

/* exact binomial sums, added term by term from logs */
const LG = [0]; const lf = n => { for (let i = LG.length; i <= n; i++) LG[i] = LG[i - 1] + Math.log(i); return LG[n]; };
const pmf = (k, n, p) => (p <= 0 ? (k === 0 ? 1 : 0) : p >= 1 ? (k === n ? 1 : 0) : Math.exp(lf(n) - lf(k) - lf(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p)));
const atMost = (k, n, p) => { if (k < 0) return 0; if (k >= n) return 1; let s = 0; for (let i = 0; i <= k; i++) s += pmf(i, n, p); return Math.min(1, s); };
const atLeast = (k, n, p) => { if (k <= 0) return 1; if (k > n) return 0; let s = 0; if (k > n * p) { for (let i = k; i <= n; i++) { const q = pmf(i, n, p); s += q; if (q < 1e-18 && i > n * p) break; } return Math.min(1, s); } return 1 - atMost(k - 1, n, p); };
function solve(f, lo, hi) { for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; }

/* ch1: what people say and what they pay. True limits V are spread evenly from 0 to TOP. A person says V x K, where K is
   lognormal over people with median m and log spread s (s = 0: everybody overstates by the same factor). */
const TOP = 100, COST = 20, SKEW = Math.sqrt(2 * Math.log(2.60 / 1.35));
const paid = p => Math.max(0, Math.min(1, 1 - p / TOP));
function said(p, m, s) {
  const a = p / TOP; if (a <= 0) return 1;
  if (s < 1e-9) return Math.max(0, 1 - a / m);
  const mu = Math.log(m), l = Math.log(a);
  return Phi((mu - l) / s) - a * Math.exp(-mu + s * s / 2) * Phi((mu - s * s - l) / s);
}
const PMAX = 500;
function gap(o) {
  const p = Object.assign({ m: 1.21, s: 0, price: 60 }, o), income = (f, x) => 100 * (x - COST) * f(x), S = x => said(x, p.m, p.s);
  let at = COST, best = -1; for (let x = COST; x <= PMAX; x += 0.5) { const y = income(S, x); if (y > best + 1e-9) { best = y; at = x; } }
  const trueAt = (TOP + COST) / 2, trueBest = income(paid, trueAt), real = income(paid, at);
  return { p, saidBuy: S(p.price), paidBuy: paid(p.price), saidInc: income(S, p.price), paidInc: income(paid, p.price), at, hoped: best, real, trueAt, trueBest, lost: 1 - real / trueBest, over: real > 1e-9 ? best / real : Infinity, S };
}

/* ch3: k buyers among n visitors. Exact (Clopper-Pearson) 95% limits; the chance of so few if the true rate were r. */
function limits(k, n, conf) {
  const a = 1 - (conf || 0.95), two = a / 2;
  return { lo: k === 0 ? 0 : solve(p => two - atLeast(k, n, p), 0, 1), hi: k === n ? 1 : solve(p => atMost(k, n, p) - two, 0, 1) };
}
const zeroTop = n => 1 - Math.pow(0.05, 1 / n); // one-sided 95%: the rule of three is 3/n
const heard = (p, n) => 1 - Math.pow(1 - p, n);
function few(o) { const p = Object.assign({ n: 30, k: 0, r: 0.05 }, o); p.k = Math.min(p.k, p.n); return Object.assign({ p, rate: p.k / p.n, soFew: atMost(p.k, p.n, p.r), top: p.k === 0 ? zeroTop(p.n) : null }, limits(p.k, p.n)); }

/* ch5: a test as a sieve. A share b of ideas would sell to r1 of visitors, the rest to r0. Pass = at least k buyers in n. */
function sieve(o) {
  const p = Object.assign({ b: 0.1, n: 200, k: 4, r1: 0.03, r0: 0.01 }, o), hit = atLeast(p.k, p.n, p.r1), slip = atLeast(p.k, p.n, p.r0);
  const good = p.b * hit, bad = (1 - p.b) * slip, pass = good + bad;
  return { p, hit, slip, good, bad, pass, ifPass: pass > 0 ? good / pass : 0, ifFail: pass < 1 ? p.b * (1 - hit) / (1 - pass) : 0 };
}

/* ch6: comparing two pages with N visitors a side, looking L times at equal steps, stopping at |z| > 1.96. Repeated
   integration of the density of the running sum that has not yet crossed (the method of Armitage, McPherson and Rowe). */
const Z = 1.959963984540054, Z80 = 0.8416212335729143;
const need = (a, b) => Math.ceil((Z + Z80) ** 2 * (a * (1 - a) + b * (1 - b)) / (a - b) ** 2);
function crossing(L, drift) {
  const G = 120; let xs = [0], w = [1], f = [1], up = [], dn = [];
  for (let k = 1; k <= L; k++) {
    const B = Z * Math.sqrt(k); let u = 0, d = 0;
    for (let i = 0; i < xs.length; i++) { const q = w[i] * f[i]; u += q * Phi(xs[i] + drift - B); d += q * Phi(-B - xs[i] - drift); }
    up.push(u); dn.push(d);
    const h = 2 * B / G, nx = [], nw = [], nf = [];
    for (let j = 0; j <= G; j++) { const y = -B + j * h; let s = 0; for (let i = 0; i < xs.length; i++) s += w[i] * f[i] * phi(y - xs[i] - drift); nx.push(y); nf.push(s); nw.push((j === 0 || j === G ? 1 : j % 2 ? 4 : 2) * h / 3); }
    xs = nx; w = nw; f = nf;
  }
  const sum = a => a.reduce((x, y) => x + y, 0);
  return { up, dn, win: sum(up), lose: sum(dn), any: sum(up) + sum(dn) };
}
function peek(o) {
  const p = Object.assign({ a: 0.02, b: 0.02, n: 14000, looks: 20 }, o), v = p.a * (1 - p.a) + p.b * (1 - p.b), full = (p.b - p.a) * Math.sqrt(p.n / v);
  return { p, full, once: crossing(1, full), many: crossing(p.looks, full / Math.sqrt(p.looks)), need: p.b === p.a ? null : need(p.a, p.b) };
}
function draw(r, m, p) { let c = 0; if (m * p < 40) { let i = 0; const q = Math.log(1 - p); for (;;) { i += Math.floor(Math.log(1 - r()) / q) + 1; if (i > m) return c; c++; } } for (let i = 0; i < m; i++) if (r() < p) c++; return c; }
function runs(o, count, seed) {
  const p = Object.assign({ a: 0.02, b: 0.02, n: 14000, looks: 20 }, o), r = rng(seed), out = [];
  for (let c = 0; c < count; c++) {
    let x = 0, y = 0, m = 0, stop = -1; const z = [];
    for (let k = 1; k <= p.looks; k++) {
      const add = Math.round(p.n * k / p.looks) - m; m += add; x += draw(r, add, p.a); y += draw(r, add, p.b);
      const q = (x + y) / (2 * m), se = Math.sqrt(2 * q * (1 - q) / m), v = se > 0 ? (y - x) / m / se : 0; z.push(v);
      if (stop < 0 && Math.abs(v) > Z) stop = k - 1;
    }
    out.push({ z, stop });
  }
  return out;
}

/* ch7: V visitors shared equally by K ideas. True effect d of an idea on the buying rate, in percentage points: middle MID,
   scale W, tail normal (thin) or Student t with tail index a (fat). Each test splits its visitors in two; the noise is that of
   a buying rate of BASE. An idea is kept when its best estimate (prior and data together) is above zero. gain(n) is the
   average true effect per idea tried, counting zero for the ones dropped; K ideas bring K x gain(V / K). */
const BASE = 0.05, MID = -0.2, W = 0.5;
const lgam = x => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -0.000005395239384953]; let y = x, t = x + 5.5, s = 1.000000000190015; t -= (x + 0.5) * Math.log(t); for (const q of c) s += q / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
function prior(a, w, mid) { // density over a grid that is fine in the middle and stretches far out
  const N = 900, x = [], g = [], U = a ? 9 : 2.6, c = a ? Math.exp(lgam((a + 1) / 2) - lgam(a / 2)) / Math.sqrt(a * Math.PI) : 0;
  for (let i = 0; i <= N; i++) { const u = -U + 2 * U * i / N, y = Math.sinh(u), h = 2 * U / N * Math.cosh(u) * (i === 0 || i === N ? 0.5 : 1); x.push(mid + w * y); g.push(h * (a ? c * Math.pow(1 + y * y / a, -(a + 1) / 2) : phi(y))); }
  return { x, g };
}
const PRI = {}, noise = n => 100 * Math.sqrt(4 * BASE * (1 - BASE) / n);
function gainThin(n, w, mid) { const se = noise(n), s = w * w / Math.sqrt(w * w + se * se), q = mid / s; return mid * Phi(q) + s * phi(q); }
function gainFat(n, a, w, mid) {
  const id = [a, w, mid].join(), P = PRI[id] || (PRI[id] = prior(a, w, mid)), se = noise(n);
  // the kept ideas are those with an estimate above a cut-off, where the best guess of the true effect passes zero
  const guess = y => { let s = 0; for (let i = 0; i < P.x.length; i++) { const z = (y - P.x[i]) / se; if (z > -9 && z < 9) s += P.g[i] * P.x[i] * phi(z); } return s; };
  const cut = (guess(0) >= 0 ? -solve(y => guess(-y), 0, 60 * se + 5) : solve(y => -guess(y), 0, 60 * se + 5));
  let s = 0; for (let i = 0; i < P.x.length; i++) s += P.g[i] * P.x[i] * Phi((P.x[i] - cut) / se);
  return s;
}
const gain = (n, a, w = W, mid = MID) => (a ? gainFat(n, a, w, mid) : gainThin(n, w, mid));
const KS = [1, 2, 3, 5, 7, 10, 15, 20, 30, 50, 70, 100, 150, 200], CACHE = {};
function split(o) {
  const p = Object.assign({ v: 20000, k: 10, a: 0, w: W, mid: MID }, o), g = k => k * gain(p.v / k, p.a, p.w, p.mid), key = [p.v, p.a, p.w, p.mid].join(), curve = CACHE[key] || (CACHE[key] = KS.map(k => ({ k, y: g(k) })));
  const top = curve.reduce((x, y) => (y.y > x.y ? y : x)), now = curve.find(c => c.k === p.k) || { k: p.k, y: g(p.k) };
  return { p, curve, top, now, each: p.v / p.k, share: now.y / top.y, noise: noise(p.v / p.k) };
}

/* published figures, copied (BRIEF.md) */
const PUB = {
  over: 21, median: 1.35, mean: 2.60,
  car: { yes: 95, yesBought: 42, no: 905, noBought: 9 },
  bls: [100, 79.6, 68.9, 61.4, 55.3, 50.6, 46.7, 42.8, 39.9, 37.6, 34.7],
  trial: { n: [59, 57], exit: [24, 20], pivot: [19, 11], revenue: [9, 8] },
  rct: [['r1', 3.5], ['r2', 9.6], ['r3', 15.8], ['r4', 9.7], ['all', 9.8]]
};
return { fmt, rng, phi, Phi, pmf, atMost, atLeast, TOP, COST, SKEW, PMAX, paid, said, gap, limits, zeroTop, heard, few, sieve, Z, need, crossing, peek, runs, BASE, MID, W, noise, gain, gainFat, KS, split, PUB };
});
