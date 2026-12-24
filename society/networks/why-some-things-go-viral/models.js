/* Why some things go viral: models. No text, no DOM. Works in the browser (window.ViralModels) and in node. */
(root => {
'use strict';
const fmt = (x, d = 0) => (x < 0 ? '\u2212' : '') + Math.abs(x).toFixed(d).replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, ',');
const rng = seed => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/* log-gamma, Stirling series after shifting the argument above 10 */
function lg(x) { let s = 0; while (x < 10) { s -= Math.log(x); x++; } const y = 1 / (x * x); return s + (x - 0.5) * Math.log(x) - x + 0.9189385332046727 + (1 / 12 - y * (1 / 360 - y * (1 / 1260 - y / 1680))) / x; }

/* published figures quoted on the page */
/* Goel, Watts and Goldstein 2012, table I: one-node cascades %, mean size, adoptions within one step of a seed % */
const SEVEN = [['kind', 89, 1.2, 99], ['zync', 73, 1.4, 96], ['game', 94, 1.2, 97], ['news', 95, 1.2, 98], ['video', 96, 1.1, 96], ['sense', 84, 1.4, 94], ['voice', 92, 1.2, 94]];
const TWITTER = { mean: 1.3, big: 100, share: 0.00025, huge: 1000, hugeShare: 0.00001, near: 0.99 }; /* Goel et al. 2016: 1 in 4,000 reach 100, 1 in 100,000 reach 1,000, 99% start a tree or follow a starter directly */
const R2 = [['content', 0.05], ['basic', 0.2], ['past', 0.42], ['best', 0.48]]; /* Martin et al. 2016 */
const FEED = [['friends', 19.2], ['groups', 14.3], ['pages', 14.7], ['rec', 39.0], ['other', 12.8]]; /* Meta, US, Q1 2026 */

/* ch2, ch3: random branching. A share brings on average R more; k says how unevenly (small k: a few bring nearly all) */
const ALIKE = Infinity;
function offspring(rnd, R, k) { /* Poisson, or Poisson with a gamma-distributed mean */
  let m = R; if (k !== ALIKE) m = R / k * gamma(rnd, k);
  if (m > 40) { const z = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()); return Math.max(0, Math.round(m + Math.sqrt(m) * z)); }
  const L = Math.exp(-m); let j = 0, p = rnd(); while (p > L) { j++; p *= rnd(); } return j;
}
function gamma(rnd, a) { /* Marsaglia and Tsang */
  if (a < 1) return gamma(rnd, a + 1) * Math.pow(1 - rnd(), 1 / a);
  const d = a - 1 / 3, c = 1 / Math.sqrt(9 * d);
  for (;;) { const x = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()), v = (1 + c * x) ** 3; if (v > 0 && Math.log(1 - rnd()) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v; }
}
function family(rnd, R, k, cap = 2000) { /* total number of posts in the chain, the first one included; stops at cap */
  let total = 1, now = 1; while (now > 0) { let next = 0; for (let i = 0; i < now; i++) { next += offspring(rnd, R, k); if (total + next >= cap) return cap; } total += next; now = next; } return total;
}
function batch(R, k, n, seed, cap) { const r = rng(seed), o = []; for (let i = 0; i < n; i++) o.push(family(r, R, k, cap)); return o; }
function pSize(n, R, k) { /* Otter-Dwass: P(total = n) = P(n independent offspring counts add to n - 1) / n */
  const j = n - 1, mu = n * R; let l;
  if (k === ALIKE) l = -mu + j * Math.log(mu) - lg(j + 1);
  else { const m = n * k; l = lg(m + j) - lg(j + 1) - lg(m) - m * Math.log1p(R / k) + j * Math.log(R / (R + k)); }
  return Math.exp(l) / n;
}
function tail(R, k, top = 1000) { const t = [1, 1]; let s = 0; for (let n = 1; n < top; n++) { s += pSize(n, R, k); t.push(Math.max(0, 1 - s)); } return t; } /* t[n] = P(total >= n) */
function dies(R, k) { let q = 0; for (let i = 0; i < 20000; i++) { const g = k === ALIKE ? Math.exp(R * (q - 1)) : Math.pow(1 + R * (1 - q) / k, -k); if (Math.abs(g - q) < 1e-13) return g; q = g; } return q; }
const mean = R => (R < 1 ? 1 / (1 - R) : Infinity);
const fromMean = m => 1 - 1 / m;
const nearRoot = R => (1 + R) / mean(R); /* share of everyone who started a chain or came straight after the starter */

/* ch4: one shape for n people. A share b of the others get it from one big account; the rest pass it on, c at a time */
function shape({ n = 60, b = 0.5, c = 2, last = false } = {}) {
  const wide = Math.round(b * (n - 1)), relay = n - 1 - wide, parent = [-1];
  for (let i = 1; i <= relay; i++) parent.push(Math.floor((i - 1) / c));
  const hub = last ? relay : 0; for (let i = 0; i < wide; i++) parent.push(hub);
  return { n, parent, wide, relay, hub };
}
function virality(parent) { /* average distance between two people, by subtree sizes (Goel et al., theorem 2) */
  const n = parent.length, size = new Float64Array(n).fill(1), depth = new Int32Array(n), kids = new Int32Array(n);
  for (let i = 1; i < n; i++) { depth[i] = depth[parent[i]] + 1; kids[parent[i]]++; }
  for (let i = n - 1; i > 0; i--) size[parent[i]] += size[i];
  let a = 0, q = 0; for (let i = 0; i < n; i++) { a += size[i]; q += size[i] * size[i]; }
  return { v: 2 * n / (n - 1) * (a / n - q / (n * n)), depth, deep: Math.max(...depth), top: Math.max(...kids) / (n - 1) };
}

/* ch5: two songs. A listener picks A with chance (1 - s) q + s (A's count + 1) / (all counts + 2) */
const chance = (a, i, o) => (1 - o.s) * o.q + o.s * (a + 1) / (i + 2);
function songs({ q = 0.6, s = 0.9, N = 1000 } = {}) {
  const o = { q, s, N }; let p = new Float64Array(N + 1); p[0] = 1; const band = [], marks = new Set(); for (let x = 1; x < N; x = Math.max(x + 1, Math.round(x * 1.12))) marks.add(x); marks.add(N);
  for (let i = 0; i < N; i++) {
    for (let a = i; a >= 0; a--) { const w = p[a]; if (!w) continue; const c = chance(a, i, o); p[a + 1] += w * c; p[a] = w * (1 - c); }
    if (marks.has(i + 1)) { let sum = 0, lo = -1, hi = -1; for (let a = 0; a <= i + 1; a++) { sum += p[a]; if (lo < 0 && sum >= 0.1) lo = a; if (hi < 0 && sum >= 0.9) hi = a; } band.push([i + 1, lo / (i + 1), hi / (i + 1)]); }
  }
  let win = 0, tie = 0, m = 0; for (let a = 0; a <= N; a++) { m += a * p[a]; if (2 * a > N) win += p[a]; else if (2 * a === N) tie += p[a]; }
  return { o, p, band, win, tie, lose: 1 - win - tie, mean: m / N, lo: band[band.length - 1][1], hi: band[band.length - 1][2] };
}
function world(o, seed) { const r = rng(seed), y = []; let a = 0; for (let i = 0; i < o.N; i++) { if (r() < chance(a, i, o)) a++; y.push(a / (i + 1)); } return y; }

/* ch9: how much could be foreseen. First shares ~ Poisson(a), a = what the account usually gets (log-normal, mean m, spread s);
   each then starts a chain with R uniform on [R - d, R + d]. Exact split of the variance of the final number of shares */
function foresee({ m = 2, s = 1.2, R = 0.5, d = 0.2, k = ALIKE } = {}) {
  const lo = 1 - R - d, hi = 1 - R + d, w = 2 * d, flat = d < 1e-9;
  const e1 = flat ? 1 / lo : Math.log(hi / lo) / w, e2 = flat ? 1 / lo ** 2 : (1 / lo - 1 / hi) / w, e3 = flat ? 1 / lo ** 3 : (1 / lo ** 2 - 1 / hi ** 2) / (2 * w);
  const a2 = m * m * Math.exp(s * s), noise = m * (e3 + (k === ALIKE ? 0 : (e3 - 2 * e2 + e1) / k)), known = a2 * e2 - (m * e1) ** 2, all = known + noise;
  return { p: { m, s, R, d, k }, mean: m * e1, all, account: (a2 - m * m) * e1 * e1 / all, content: m * m * (e2 - e1 * e1) / all, both: known / all, luck: noise / all };
}
function posts(o, n, seed) { const r = rng(seed), out = []; for (let i = 0; i < n; i++) { const z = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), a = o.m * Math.exp(o.s * z - o.s * o.s / 2), R = o.R + o.d * (2 * r() - 1); let x = offspring(r, a, ALIKE), t = 0; while (x-- > 0) t += family(r, R, o.k, 20000); out.push([a / (1 - R), t]); } return out; }

/* ch11: h hits, m features, each present in a share b of all posts and none of them does anything */
function recipe({ h = 5, m = 20, b = 0.5 } = {}) { const all = Math.pow(b, h); return { p: { h, m, b }, each: all, expect: m * all, any: 1 - Math.pow(1 - all, m) }; }
function draw(o, seed) { const r = rng(seed), g = []; for (let i = 0; i < o.m; i++) { const hit = [], flop = []; for (let j = 0; j < o.h; j++) hit.push(r() < o.b); for (let j = 0; j < o.h; j++) flop.push(r() < o.b); g.push({ hit, flop, full: hit.every(Boolean) }); } return g; }

const api = { fmt, rng, SEVEN, TWITTER, R2, FEED, ALIKE, family, batch, pSize, tail, dies, mean, fromMean, nearRoot, shape, virality, songs, world, foresee, posts, recipe, draw };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ViralModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
