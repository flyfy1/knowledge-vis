'use strict';
// Recomputes every model with a different method. Run: node philosophy/reasoning/is-math-invented-or-discovered/tests/models.cjs
const M = require('../models.js');
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));

/* ch3: published counts. Reduced Latin squares 1, 4, 56 (OEIS A000315), loops 1, 2, 6 up to renaming (A057771), groups 1, 2, 1 (A000001) */
const PUB = { 3: [1, 1, 1], 4: [4, 2, 2], 5: [56, 6, 1] };
for (const s of [3, 4, 5]) { const L = M.table({ n: s, law: 'latin' }), G = M.table({ n: s, law: 'assoc' }); ok(L.total === PUB[s][0] && L.kinds === PUB[s][1] && G.kinds === PUB[s][2], 'published counts ' + s); ok(M.table({ n: s, law: 'id' }).total === s ** ((s - 1) ** 2), 'one rule ' + s); }
/* the five-sign tables with all rules: build them from the clock by renaming, and compare the two sets */
for (const s of [3, 5]) {
  const set = new Set(), rest = [...Array(s - 1).keys()].map(i => i + 1), go = (p, left) => { if (!left.length) { const T = Array(s * s); for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) T[p[a] * s + p[b]] = p[(a + b) % s]; set.add(T.join('')); return; } left.forEach((x, i) => go([...p, x], [...left.slice(0, i), ...left.slice(i + 1)])); };
  go([0], rest); const mine = new Set(M.allTables(s, 'assoc').map(T => T.join(''))); ok(set.size === mine.size && [...set].every(x => mine.has(x)), 'every table is the clock ' + s);
}
/* four signs: clock and the pattern where everything undoes itself */
{ const T = M.allTables(4, 'assoc'); ok(T.filter(t => [1, 2, 3].every(i => t[i * 5] === 0)).length === 1 && T.length === 4, 'four signs'); }
/* forced cells: brute force over the tables, for every single and double choice at size 5 */
for (const law of ['latin', 'assoc']) for (const a of [6, 7, 12, 18, 24]) for (const b of [7, 8, 13, 19]) for (let u = 0; u < 5; u++) for (let v = 0; v < 5; v++) {
  if (a === b) continue; const fit = M.allTables(5, law).filter(T => T[a] === u && T[b] === v), R = M.table({ n: 5, law, fills: { [a]: u, [b]: v } }); let f = 0;
  if (fit.length) for (let r = 1; r < 5; r++) for (let c = 1; c < 5; c++) { const k = r * 5 + c; if (k !== a && k !== b && new Set(fit.map(T => T[k])).size === 1) f++; }
  ok(R.left === fit.length && R.nForced === f && R.clash === !fit.length, `forced ${law} ${a} ${b} ${u} ${v}`);
}

/* ch4: angles from tangent vectors at a corner, area by adding up small pieces */
const dot3 = (a, b, h) => a[0] * b[0] + a[1] * b[1] + (h ? -1 : 1) * a[2] * b[2];
for (const geo of ['sphere', 'hyper']) for (let q = 5; q <= 130; q += 5) {
  const h = geo === 'hyper', R = M.triangle({ geo, q }), [A, B, C] = M.corners(geo, R.s), g = h ? -1 : 1, tan = (p, x) => { const k = dot3(p, x, h) * g, t = x.map((v, i) => v - k * p[i]), L = Math.sqrt(dot3(t, t, h)); return t.map(v => v / L); };
  const ang = Math.acos(dot3(tan(A, B), tan(A, C), h)) * 180 / Math.PI; ok(near(ang, R.angle, 1e-7), `angle ${geo} ${q} ${ang} ${R.angle}`);
  const len = h ? Math.acosh(-dot3(A, B, h)) : Math.acos(dot3(A, B, h)); ok(near(len, R.s, 1e-7), `side ${geo} ${q}`);
  /* area in polar form about the centre: integral of (1 - cos r) or (cosh r - 1) over the angle, r = distance to the side */
  let area = 0; const N = 3000, rho = Math.acos(M.clamp(A[2], -1, 1)), P = geo === 'sphere' ? rho : Math.acosh(A[2]); const apo = geo === 'sphere' ? Math.atan(Math.tan(P) * Math.cos(Math.PI / 3)) : Math.atanh(Math.tanh(P) * Math.cos(Math.PI / 3));
  for (let i = 0; i < N; i++) { const a = -Math.PI / 3 + (i + 0.5) / N * 2 * Math.PI / 3, r = geo === 'sphere' ? Math.atan(Math.tan(apo) / Math.cos(a)) : Math.atanh(Math.tanh(apo) / Math.cos(a)); area += (geo === 'sphere' ? 1 - Math.cos(r) : Math.cosh(r) - 1) * 2 * Math.PI / 3 / N; }
  ok(near(3 * area, R.area, 1e-5), `area ${geo} ${q}: ${3 * area} ${R.area}`); ok(geo === 'sphere' ? R.off > 0 : R.off < 0, 'sign ' + geo + q);
}
ok(near(M.triangle({ geo: 'sphere', q: 100 }).sum, 270), 'octant'); for (let q = 5; q <= 130; q += 5) ok(near(M.triangle({ geo: 'plane', q }).sum, 180), 'plane ' + q);

/* ch5: count parallels from sets, over every pair, and the size formulas for these designs */
const WANT = { w3: 0, w4: 1, w5: 2, w7: 0, w9: 1 };
for (const w of M.ORDER) {
  const W = M.WORLDS[w], V = W.pts.length, R = M.rules(w); ok(R.one && R.two && R.off, 'rules ' + w);
  ok(W.lines.reduce((s, l) => s + l.length * (l.length - 1) / 2, 0) === V * (V - 1) / 2, 'pairs covered once ' + w);
  for (const L of W.lines) for (let p = 0; p < V; p++) if (!L.includes(p)) ok(W.lines.filter(l => l.includes(p) && new Set([...l, ...L]).size === l.length + L.length).length === WANT[w], `parallels ${w}`);
  const all = M.views(w).length; let at = 0; const seen = new Set(); for (let i = 0; i < all; i++) { seen.add(at); at = (at + 11) % all; } ok(seen.size === all, 'the button reaches every pair ' + w);
}

/* ch6: closed forms */
for (const [start, n0] of [['hex', 6], ['square', 4]]) M.roadA({ start, k: 10 }).forEach((v, i) => ok(v.n === n0 * 2 ** i && near(v.half, v.n * Math.sin(Math.PI / v.n), 1e-9), `polygon ${start} ${i}`));
ok(M.roadA({ k: 5 }).at(-1).half.toFixed(8) === '3.14145247' && M.roadA({ k: 4 }).at(-1).half.toFixed(7) === '3.1410320', 'the published values for 96 and 192 sides');
for (const t of [5, 20, 100, 200]) { let s = 0; for (let k = t; k >= 1; k--) s += (k % 2 ? 4 : -4) / (2 * k - 1); ok(near(s, M.roadB({ terms: t }).at(-1), 1e-12), 'sum ' + t); ok(Math.abs(M.roadB({ terms: t, fix: 'third' }).at(-1) - Math.PI) < Math.abs(M.roadB({ terms: t, fix: 'first' }).at(-1) - Math.PI) && Math.abs(M.roadB({ terms: t, fix: 'first' }).at(-1) - Math.PI) < Math.abs(s - Math.PI), 'corrections help ' + t); }
ok(M.agree(3.14, 3.1449) === 2 && M.agree(3.1, 3.2) === 0 && M.agree(1, 1) === 12, 'decimals');

/* ch8: truth table written the other way round: which sets of claims have a model */
{ const C = M.CLAIMS; let sets = 0;
  for (let k = 0; k < 32; k++) { const keep = C.filter((_, i) => k >> i & 1), has = x => keep.includes(x), truth = has('truth') || has('know'); const bad = has('face') && truth && has('know') && has('apart') && has('link'); ok(M.trilemma(keep).ok === !bad, 'claims ' + keep.join()); sets++; }
  ok(sets === 32 && M.trilemma(C.filter(c => c !== 'link')).reach === 'no' && M.trilemma(C.filter(c => c !== 'apart')).reach === 'yes' && M.trilemma(C.filter(c => c !== 'face')).exist === 'open', 'what follows'); }

/* ch10: sphere ratios from corner coordinates, the 30 orders by counting */
const phi = (1 + Math.sqrt(5)) / 2, sgn = [-1, 1], perm = [];
for (const a of sgn) for (const b of sgn) perm.push([0, a, b * phi], [a, b * phi, 0], [b * phi, 0, a]);
const dod = []; for (const a of sgn) for (const b of sgn) { for (const c of sgn) dod.push([a, b, c]); dod.push([0, a / phi, b * phi], [a / phi, b * phi, 0], [b * phi, 0, a / phi]); }
const VERT = { tetra: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], cube: dod.filter(v => v.every(x => Math.abs(x) === 1)), octa: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], dodeca: dod, icosa: perm };
for (const [k, V] of Object.entries(VERT)) {
  const R = Math.hypot(...V[0]); let r = 1e9; const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sub = (a, b) => a.map((x, i) => x - b[i]), d = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) for (let l = j + 1; l < V.length; l++) { const N = cross(sub(V[j], V[i]), sub(V[l], V[i])), L = Math.hypot(...N); if (L < 1e-9) continue; const h = V.map(v => d(sub(v, V[i]), N) / L); if (h.every(x => x < 1e-9) || h.every(x => x > -1e-9)) r = Math.min(r, Math.abs(d(V[i], N) / L)); }
  ok(near(R / r, M.SOLID[k], 1e-9), `solid ${k} ${R / r}`);
}
ok(M.ORDERS.length === 30, 'thirty orders'); { const m = M.nest({}), t = M.nest({ mode: 'thick' }); ok(m.rank === 1 && t.rank === 1, 'Kepler’s order is the best'); ok(near(m.miss, [Math.sqrt(3) / (1432 / 778.5), 3 / (778.5 / 228), M.SOLID.dodeca / (228 / 149.6), M.SOLID.icosa / (149.6 / 108.2), Math.sqrt(3) / (108.2 / 57.9)].reduce((s, x) => s + Math.abs(x - 1), 0) / 5), 'miss'); }
for (let s = 1; s <= 60; s++) { const G = M.invented(s); ok(near(G.reduce((a, b) => a * b, 1), 1432 / 57.9, 1e-9) && G.every(g => g >= 1), 'invented system ' + s); }
{ const a = M.luck(2000), b = M.luck(20000); ok(Math.abs(a - b) < 0.01 && b > 0.03 && b < 0.05, `chance fits ${a} ${b}`); }

if (fails.length) { console.error(fails.slice(0, 20).map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
