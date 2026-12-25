/* Which came first, the chicken or the egg: every number and verdict on the page. No text. */
(function (root) {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (!isFinite(x)) return '–';
  let s = Math.abs(x).toFixed(d); const neg = x < 0 && Number(s) !== 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.');
  return (neg ? '−' : '') + s;
}
const sig = (x, n) => { if (x === 0) return 0; const k = 10 ** (n - 1 - Math.floor(Math.log10(Math.abs(x)))); return Math.round(x * k) / k; };

/* ch2: years before present, each with the range the sources give */
const EGGS = {
  cell: { mid: 635e6, lo: 635e6, hi: 720e6 },        // crown animals originated in the Cryogenian: the figure used is its end, a minimum
  land: { mid: 319e6, lo: 308.5e6, hi: 358.9e6 },    // last common ancestor of amniotes: median of molecular dates; tracks from the earliest Carboniferous
  shell: { mid: 195e6, lo: 191e6, hi: 199e6 }        // oldest preserved amniote eggs, Sinemurian
};
const NOW = 2026, bce = y => NOW + y - 1;             // years before 2026 for a year BCE
const BONES = { lo: bce(1250), hi: bce(1650) }, SPLIT = { lo: 6200, hi: 12800 };
const CLOCK = { egg: 'land', years: 3500 };
function clock(o) {
  const { egg, years } = { ...CLOCK, ...o }, e = EGGS[egg];
  return { age: e.mid, ratio: e.mid / years, lo: e.lo / years, hi: e.hi / years, sec: 86400 * years / e.mid, metres: e.mid / years * 0.01 };
}

/* ch3: a row bird 0, egg 1, bird 1, egg 2, bird 2 …  Egg i is laid by bird i − 1 and hatches bird i. Bird i is a chicken when i ≥ line. */
const ROW = { birds: 9, line: 4, wide: 0, means: 'hatch' };
function order(o) {
  const { line, wide, means } = { ...ROW, ...o }, lo = clamp(line - wide, 1, 7), hi = clamp(line + wide, 1, 7);
  const eggOf = k => (means === 'hatch' ? k : k + 1), first = means === 'any' ? 'egg' : means === 'hatch' ? 'egg' : 'chicken';
  return { lo, hi, settled: lo === hi, first, bird: k => k, eggOf, egg: eggOf(line), isEgg: (i, k) => means === 'any' || (means === 'hatch' ? i >= k : i - 1 >= k) };
}

/* ch4: a population with one inherited trait. Child = mean of two parents + a random part. Birds a little ahead leave slightly more young. */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const POP = { N: 100, G: 600, b: 0.03, seed: 1, line: 9 }, VS = 0.5;
const cache = new Map();
function history(b, seed) {
  const key = b + '|' + seed; if (cache.has(key)) return cache.get(key);
  const { N, G } = POP, r = rng(seed * 7919 + 13), gauss = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const X = [], PA = [], PB = []; let x = new Float64Array(N); for (let i = 0; i < N; i++) x[i] = gauss();
  let m0 = 0; for (const v of x) m0 += v / N; for (let i = 0; i < N; i++) x[i] -= m0;
  X.push(x); PA.push(null); PB.push(null);
  for (let g = 1; g <= G; g++) {
    const c = new Float64Array(N); let s = 0; const mid = x[0]; for (let i = 0; i < N; i++) { s += Math.exp(b * (x[i] - mid)); c[i] = s; }
    const pick = () => { const u = r() * s; let a = 0, z = N - 1; while (a < z) { const m = (a + z) >> 1; if (c[m] > u) z = m; else a = m + 1; } return a; };
    const y = new Float64Array(N), A = new Uint8Array(N), B = new Uint8Array(N);
    for (let i = 0; i < N; i++) { A[i] = pick(); do { B[i] = pick(); } while (B[i] === A[i]); y[i] = (x[A[i]] + x[B[i]]) / 2 + Math.sqrt(VS) * gauss(); }
    X.push(y); PA.push(A); PB.push(B); x = y;
  }
  let near = 0, k = 0; for (let g = 1; g <= G; g++) for (let i = 0; i < N; i++) { near += Math.abs(X[g][i] - X[g - 1][PA[g][i]]) + Math.abs(X[g][i] - X[g - 1][PB[g][i]]); k += 2; }
  const mean = X.map(v => v.reduce((a, q) => a + q, 0) / N), min = X.map(v => Math.min(...v)), max = X.map(v => Math.max(...v));
  const h = { X, PA, PB, mean, min, max, near: near / k }; if (cache.size > 12) cache.clear(); cache.set(key, h); return h;
}
function population(o) {
  const { b, seed, line } = { ...POP, ...o }, { N, G } = POP, h = history(b, seed);
  const share = h.X.map(v => { let n = 0; for (const q of v) if (q >= line) n++; return n / N; });
  const first = share.findIndex(s => s > 0), half = share.findIndex(s => s >= 0.5); let last = -1; for (let g = G; g >= 0; g--) if (share[g] < 1) { last = g; break; }
  const never = first < 0, done = !never && last < G;
  let zero = 0, full = 0; if (done) for (let g = first; g <= last; g++) { if (share[g] === 0) zero++; if (share[g] === 1) full++; }
  let bird = null;
  if (first > 0) { const v = h.X[first]; let i = 0; for (let j = 1; j < N; j++) if (v[j] > v[i]) i = j; bird = { x: v[i], next: Math.max(...v.filter((_, j) => j !== i)), a: h.X[first - 1][h.PA[first][i]], b: h.X[first - 1][h.PB[first][i]] }; }
  return { ...h, share, first, half, last, never, done, zero, full, span: done ? last - first : NaN, bird, step: (h.mean[G] - h.mean[0]) / G, gone: h.mean[G] - h.mean[0], over: never ? 0 : Math.round(share[first] * N) };
}

/* ch7: where on the tree did a gene appear? The tree is a comb: each species branches off one step nearer the chicken. */
const COMB = ['lizard', 'turtle', 'croc', 'ostrich', 'goose', 'guinea', 'chicken'];
const REPORT = { lizard: 'yes', turtle: 'yes', croc: 'yes', ostrich: 'yes', goose: 'yes', guinea: 'yes' };
function origin(st) {
  const s = COMB.map(k => (k === 'chicken' ? 'yes' : st[k] || 'open')), young = s.indexOf('yes');  // latest possible origin: the branch above the outermost "yes"
  let old = young; while (old > 0 && s[old - 1] === 'open') old--;                                    // it could be older, until a species known to lack it stands in the way
  const lost = s.filter((v, i) => i > young && v === 'no').length;
  return { young, old, sure: young === old, lost, onlyChicken: young === COMB.length - 1, open: s.filter(v => v === 'open').length, s };
}

/* ch8: two things that feed each other. a' = p b (1 − a) − d a,  b' = q a (1 − b) − d b */
const LOOP = { a0: 0.01, b0: 0, p: 1, q: 1 }, FADE = 0.5, TEND = 40;
function settle(p, q, d = FADE) { const k = p * q - d * d; return k > 1e-9 ? { a: k / (q * (p + d)), b: k / (p * (q + d)), k } : { a: 0, b: 0, k }; }
function loop(o) {
  const { a0, b0, p, q } = { ...LOOP, ...o }, d = FADE, n = 800, h = TEND / n, A = [a0], B = [b0];
  const f = (a, b) => [p * b * (1 - a) - d * a, q * a * (1 - b) - d * b];
  for (let i = 0; i < n; i++) {
    const a = A[i], b = B[i], k1 = f(a, b), k2 = f(a + h / 2 * k1[0], b + h / 2 * k1[1]), k3 = f(a + h / 2 * k2[0], b + h / 2 * k2[1]), k4 = f(a + h * k3[0], b + h * k3[1]);
    A.push(a + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])); B.push(b + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]));
  }
  const E = settle(p, q), none = a0 === 0 && b0 === 0, edge = Math.abs(p * q - d * d) < 1e-9;
  return { A, B, n, h, end: none ? { a: 0, b: 0 } : E, none, edge, up: !none && !edge && E.k > 0, start: none ? 'none' : a0 > 0 && b0 > 0 ? 'both' : a0 > 0 ? 'a' : 'b' };
}

const api = { clamp, fmt, sig, EGGS, NOW, bce, BONES, SPLIT, CLOCK, clock, ROW, order, rng, POP, VS, history, population, COMB, REPORT, origin, LOOP, FADE, TEND, settle, loop };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.EggModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
