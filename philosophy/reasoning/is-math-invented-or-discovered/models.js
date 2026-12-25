/* Is math invented or discovered?: every number and verdict on the page. No text. */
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
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ch3: a table for combining n signs. Sign 0 changes nothing, so its row and column are fixed.
   Laws: 'id' nothing more; 'latin' every sign once in each row and column; 'assoc' grouping makes no difference as well. */
const LAWS = ['id', 'latin', 'assoc'], tables = new Map();
const isAssoc = (T, n) => { for (let a = 1; a < n; a++) for (let b = 1; b < n; b++) for (let c = 1; c < n; c++) if (T[T[a * n + b] * n + c] !== T[a * n + T[b * n + c]]) return false; return true; };
function squares(n) {
  const out = [], T = Array(n * n).fill(-1); for (let i = 0; i < n; i++) { T[i] = i; T[i * n] = i; }
  const cells = []; for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) cells.push([r, c]);
  (function go(k) {
    if (k === cells.length) { out.push(T.slice()); return; }
    const [r, c] = cells[k];
    for (let v = 0; v < n; v++) { let ok = true; for (let j = 0; j < c && ok; j++) if (T[r * n + j] === v) ok = false; for (let i = 0; i < r && ok; i++) if (T[i * n + c] === v) ok = false; if (ok) { T[r * n + c] = v; go(k + 1); T[r * n + c] = -1; } }
  })(0);
  return out;
}
function allTables(n, law) { const key = n + law; if (!tables.has(key)) { const L = squares(n); tables.set(n + 'latin', L); tables.set(n + 'assoc', L.filter(T => isAssoc(T, n))); } return tables.get(key); }
const perms = a => (a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
const permCache = new Map();
/* the same table after every renaming of the signs (sign 0 keeps its name); the smallest spelling stands for the pattern */
function pattern(T, n) {
  if (!permCache.has(n)) permCache.set(n, perms([...Array(n - 1).keys()].map(i => i + 1)).map(p => [0, ...p]));
  let best = null;
  for (const p of permCache.get(n)) { const U = Array(n * n); for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) U[p[a] * n + p[b]] = p[T[a * n + b]]; const s = U.join(''); if (best === null || s < best) best = s; }
  return best;
}
/* fills: {cellIndex: value} chosen by the reader */
function table(o) {
  const { n, law, fills } = { n: 5, law: 'assoc', fills: {}, ...o }, keys = Object.keys(fills).map(Number), free = (n - 1) ** 2;
  const cells = []; for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) cells.push(r * n + c);
  if (law === 'id') return { total: n ** free, left: n ** (free - keys.length), forced: {}, nForced: 0, open: free - keys.length, mine: keys.length, free, kinds: null, clash: false, done: keys.length === free };
  const all = allTables(n, law), fit = all.filter(T => keys.every(k => T[k] === fills[k])), forced = {};
  if (fit.length) for (const k of cells) if (!(k in fills)) { const v = fit[0][k]; if (fit.every(T => T[k] === v)) forced[k] = v; }
  const nForced = Object.keys(forced).length;
  return { total: all.length, left: fit.length, forced, nForced, open: free - keys.length - nForced, mine: keys.length, free, kinds: new Set(fit.map(T => pattern(T, n))).size, clash: !fit.length, done: fit.length === 1 };
}

/* ch4: an equilateral triangle with side s, measured in radii of curvature */
const DEG = 180 / Math.PI;
function triangle(o) {
  const { geo, q } = { geo: 'sphere', q: 100, ...o }, s = q / 100 * Math.PI / 2;   // q: hundredths of a quarter great circle
  const c = geo === 'sphere' ? Math.cos(s) / (1 + Math.cos(s)) : geo === 'hyper' ? Math.cosh(s) / (1 + Math.cosh(s)) : 0.5;
  const A = Math.acos(c), sum = 3 * A, area = geo === 'plane' ? Math.sqrt(3) / 4 * s * s : Math.abs(sum - Math.PI);
  return { s, angle: A * DEG, sum: sum * DEG, off: (sum - Math.PI) * DEG, area };
}
/* the three corners on the unit sphere, the plane or the hyperboloid, and points along each side */
function corners(geo, s) {
  const k = Math.sqrt(3) / 2, rho = geo === 'sphere' ? Math.asin(Math.min(1, Math.sin(s / 2) / k)) : geo === 'hyper' ? Math.asinh(Math.sinh(s / 2) / k) : s / 2 / k;
  return [0, 1, 2].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 3, S = geo === 'sphere' ? Math.sin(rho) : geo === 'hyper' ? Math.sinh(rho) : rho, Z = geo === 'sphere' ? Math.cos(rho) : geo === 'hyper' ? Math.cosh(rho) : 1; return [S * Math.cos(a), S * Math.sin(a), Z]; });
}
function side(geo, s, p, q, t) {
  const f = geo === 'sphere' ? Math.sin : geo === 'hyper' ? Math.sinh : x => x, a = f((1 - t) * s) / f(s), b = f(t * s) / f(s);
  return [0, 1, 2].map(i => a * p[i] + b * q[i]);
}

/* ch5: small worlds of points and lines. Every pair of points lies on exactly one line in each of them. */
const pairs = n => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) L.push([i, j]); return L; };
const ring = (n, r = 1, a0 = -Math.PI / 2) => [...Array(n).keys()].map(i => [r * Math.cos(a0 + i * 2 * Math.PI / n), r * Math.sin(a0 + i * 2 * Math.PI / n)]);
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], TRI = ring(3);
const WORLDS = {
  w3: { pts: TRI, lines: pairs(3) },
  w4: { pts: [...TRI, [0, 0]], lines: pairs(4) },
  w5: { pts: ring(5), lines: pairs(5) },
  w7: { pts: [...TRI, mid(TRI[0], TRI[1]), mid(TRI[1], TRI[2]), mid(TRI[0], TRI[2]), [0, 0]], lines: [[0, 3, 1], [1, 4, 2], [0, 5, 2], [0, 6, 4], [1, 6, 5], [2, 6, 3], [3, 4, 5]] },
  w9: { pts: [...Array(9).keys()].map(i => [(i % 3 - 1) * 0.85, (Math.floor(i / 3) - 1) * 0.85]),
    lines: [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6], [1, 5, 6], [0, 5, 7], [1, 3, 8], [2, 3, 7]] }
};
const ORDER = ['w3', 'w4', 'w5', 'w7', 'w9'];
/* all pairs (line, point off it) of a world */
function views(w) { const W = WORLDS[w], V = []; W.lines.forEach((l, i) => W.pts.forEach((_, p) => { if (!l.includes(p)) V.push([i, p]); })); return V; }
function look(w, line, point) {
  const W = WORLDS[w], L = W.lines[line], through = W.lines.map((_, i) => i).filter(i => W.lines[i].includes(point));
  const miss = through.filter(i => !W.lines[i].some(p => L.includes(p)));
  return { through, miss, meet: through.filter(i => !miss.includes(i)) };
}
function rules(w) {
  const W = WORLDS[w], n = W.pts.length; let one = true, off = false;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (W.lines.filter(l => l.includes(i) && l.includes(j)).length !== 1) one = false;
  const two = W.lines.every(l => l.length >= 2); off = W.lines.every(l => l.length < n);
  const counts = new Set(views(w).map(([l, p]) => look(w, l, p).miss.length));
  return { one, two, off, counts: [...counts], n, lines: W.lines.length };
}

/* ch6: two roads to the size of a circle. Road A: areas of polygons (Liu Hui's doubling). Road B: 1 - 1/3 + 1/5 - … (Madhava), with his correction terms */
const START = { hex: { n: 6, s: 1 }, square: { n: 4, s: Math.SQRT2 } };
function roadA(o) {
  const { start, k } = { start: 'hex', k: 4, ...o }; let { n, s } = START[start]; const v = [];
  for (let i = 0; i <= k; i++) { v.push({ n, s, half: n * s / 2 }); s = s / Math.sqrt(2 + Math.sqrt(4 - s * s)); n *= 2; }   // half the perimeter for radius 1; same number as the area of the next polygon
  return v;
}
const FIX = { none: () => 0, first: n => 1 / (4 * n), third: n => (n * n + 1) / (4 * n ** 3 + 5 * n) };
function roadB(o) {
  const { terms, fix } = { terms: 20, fix: 'none', ...o }, v = []; let s = 0;
  for (let k = 1; k <= terms; k++) { s += (k % 2 ? 1 : -1) / (2 * k - 1); v.push(4 * (s + (k % 2 ? -1 : 1) * FIX[fix](k))); }
  return v;
}
/* decimals to which two numbers agree: difference below half a unit in that place */
function agree(a, b) { const d = Math.abs(a - b); let k = 0; while (k < 12 && d < 0.5 * 10 ** -(k + 1)) k++; return d < 0.5 ? k : -1; }

/* ch8: five claims that cannot all be kept. Checked by going through every way the world could be. */
const CLAIMS = ['face', 'truth', 'know', 'apart', 'link'];
/* F sentences are about objects; T they are true; K we know them; E the objects exist; R something from them reaches us */
const WAYS = (() => { const L = []; for (let i = 0; i < 32; i++) L.push({ F: !!(i & 1), T: !!(i & 2), K: !!(i & 4), E: !!(i & 8), R: !!(i & 16) }); return L.filter(w => (!w.K || w.T) && (!(w.F && w.T) || w.E)); })();   // what is known is true; true talk of objects needs the objects
const HOLDS = { face: w => w.F, truth: w => w.T, know: w => w.K, apart: w => !w.E || !w.R, link: w => !(w.K && w.F) || w.R };
const fits = keep => WAYS.filter(w => keep.every(c => HOLDS[c](w)));
function trilemma(keep) {
  const ok = fits(keep).length > 0, drop = CLAIMS.filter(c => !keep.includes(c));
  const spare = ok ? drop.filter(c => fits([...keep, c]).length > 0) : [];                                       // could be taken back
  const says = f => { const W = fits(keep); return W.length === 0 ? null : W.every(f) ? 'yes' : W.every(w => !f(w)) ? 'no' : 'open'; };
  return { ok, drop, spare, exist: says(w => w.E), reach: says(w => w.R), known: says(w => w.K) };
}

/* ch10: planets and Plato's solids. Outer over inner sphere of each solid. */
const SOLID = { tetra: 3, cube: Math.sqrt(3), octa: Math.sqrt(3), dodeca: Math.sqrt(3) * Math.tan(Math.PI / 5) , icosa: Math.sqrt(3) * Math.tan(Math.PI / 5) };
const PLANET = [['saturn', 1432.0, 1357.6, 1506.5], ['jupiter', 778.5, 740.6, 816.4], ['mars', 228.0, 206.7, 249.3], ['earth', 149.6, 147.1, 152.1], ['venus', 108.2, 107.5, 108.9], ['mercury', 57.9, 46.0, 69.8]];   // NASA fact sheet, million km: average, nearest, farthest
const KEPLER = ['cube', 'tetra', 'dodeca', 'icosa', 'octa'];
const gaps = mode => PLANET.slice(0, 5).map((p, i) => (mode === 'thick' ? p[2] / PLANET[i + 1][3] : p[1] / PLANET[i + 1][1]));
const SPREAD = PLANET[0][1] / PLANET[5][1];
/* six invented planets: the outermost and innermost as in the real system, four more thrown at random on a ratio scale */
function invented(seed) { const r = rng(seed * 7919 + 5), x = [0, r(), r(), r(), r(), 1].sort((a, b) => a - b); return x.slice(1).map((v, i) => SPREAD ** (v - x[i])); }
const miss = (order, G) => order.reduce((s, k, i) => s + Math.abs(SOLID[k] / G[i] - 1), 0) / 5;
const ORDERS = (() => { const seen = new Set(), out = []; for (const p of perms(KEPLER)) { const key = p.map(k => SOLID[k].toFixed(4)).join(); if (!seen.has(key)) { seen.add(key); out.push(p); } } return out; })();
function nest(o) {
  const { order, mode, seed } = { order: KEPLER, mode: 'avg', seed: 1, ...o }, G = mode === 'made' ? invented(seed) : gaps(mode), m = miss(order, G), all = ORDERS.map(p => miss(p, G)).sort((a, b) => a - b);
  let best = ORDERS[0]; for (const p of ORDERS) if (miss(p, G) < miss(best, G) - 1e-12) best = p;
  const off = order.map((k, i) => SOLID[k] / G[i] - 1); let worst = 0; off.forEach((v, i) => { if (Math.abs(v) > Math.abs(off[worst])) worst = i; });
  return { G, miss: m, off, worst, best, bestMiss: all[0], rank: 1 + all.filter(v => v < m - 1e-9).length, of: ORDERS.length };
}
/* share of invented systems whose best order does at least as well as Kepler's order does for the real averages */
function luck(N = 2000) { const k = miss(KEPLER, gaps('avg')); let c = 0; for (let s = 1; s <= N; s++) if (nest({ mode: 'made', seed: s }).bestMiss <= k) c++; return c / N; }

const api = { clamp, fmt, sig, rng, LAWS, squares, allTables, isAssoc, pattern, table, triangle, corners, side, WORLDS, ORDER, views, look, rules, roadA, roadB, agree, CLAIMS, trilemma, SOLID, PLANET, KEPLER, gaps, invented, miss, ORDERS, nest, luck };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MathModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
