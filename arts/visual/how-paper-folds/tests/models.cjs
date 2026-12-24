'use strict';
// Checks every calculation the essay and its labs rest on. Run: node arts/visual/how-paper-folds/tests/models.cjs
const fs = require('fs'), path = require('path'), M = require('../models.js');
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} vs ${b}`);
let seed = 20261224; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

/* ── folding in half: MathWorld lists L/(πt) = 0, 1, 4, 14, 50, 186, 714 ── */
[0, 1, 4, 14, 50, 186, 714].forEach((v, k) => near(M.strip(1, k) / Math.PI, v, 1e-9, `strip ${k}`));
for (let k = 1; k <= 16; k++) { // fold by fold, layer by layer
  let s = 0; for (let j = 1; j <= k; j++) for (let i = 1; i <= Math.pow(2, j - 1); i++) s += Math.PI * i * 1e-4;
  near(s / M.strip(1e-4, k), 1, 1e-9, `half circles add up to the formula, ${k}`);
  let u = 0; for (let j = 1; j <= k; j++) u += M.turn(1e-4, j); near(u / M.strip(1e-4, k), 1, 1e-12, `turns add up, ${k}`);
}
near(M.strip(1e-4, 7), 0.88, 0.005, 'strip, 7 folds'); near(M.strip(1e-4, 12), 879, 0.5, 'strip, 12 folds'); near(M.strip(1e-4, 13), 3515, 1, 'strip, 13 folds');
near(M.square(1e-4, 7), 0.16, 0.002, 'square, 7 folds'); near(M.square(1e-4, 12), 29.1, 0.05, 'square, 12 folds'); near(M.square(1e-4, 8), 0.455, 0.001, 'square, 8 folds');
ok(M.most('strip', 1e-4, 0.297) === 6 && M.most('square', 1e-4, 0.297) === 7 && M.most('square', 1e-4, 0.21) === 7, 'A4 paper: 6 as a strip, 7 as a square'); ok(M.most('strip', 1e-4, 1219) === 12, '1,219 m of 0.1 mm paper: 12');
near(M.strip(1e-4, 12) / M.strip(1e-4, 11), 4, 0.01, 'one more fold needs four times the strip'); near(M.square(1e-4, 9) / M.square(1e-4, 8), Math.pow(2, 1.5), 1e-9, 'one more fold needs 2.83 times the side');
for (const kind of ['strip', 'square']) for (let k = 0; k < 400; k++) { const t = 2e-5 * Math.pow(25, rnd()), L = 0.1 * Math.pow(2e5, rnd()), m = M.most(kind, t, L); ok(M.need(kind, t, m) <= L * 1.0001 && M.need(kind, t, m + 1) > L, `${kind} most is the most`); const s = M.stack(kind, t, L, m); ok(s.layers === Math.pow(2, m), 'layers'); }
for (let k = 0; k < 200; k++) { const t = 1e-4, L = 0.3 * Math.pow(1e4, rnd()), m = M.most('strip', t, L), s = M.stack('strip', t, L, m); let bends = 0; for (let j = 1; j <= m; j++) for (let i = 1; i <= Math.pow(2, j - 1); i++) bends += Math.PI * i * t; near((s.long * s.layers + bends) / L, 1, 1e-9, 'flat part and bends make up the whole strip'); let half = 0; for (let i = 1; i <= s.layers; i++) half += Math.PI * i * t; ok(s.long >= 0 && s.long < half / s.layers, `at the limit the flat part cannot pay for the next bend: ${s.long / s.high}`); }
/* doubling: 42 folds pass the Moon */
near(1e-4 * Math.pow(2, 42) / 1e3, 439805, 1, '42 folds in km'); ok(1e-4 * Math.pow(2, 41) < M.MOON && 1e-4 * Math.pow(2, 42) > M.MOON && M.foldsTo(1e-4, M.MOON) === 42, '42 is the first past the Moon');
near(1e-4 * 1024, 0.1024, 1e-12, '10 folds'); near(1e-4 * Math.pow(2, 20), 104.86, 0.01, '20 folds'); near(1e-4 * Math.pow(2, 27), 13421.8, 0.1, '27 folds'); ok(M.foldsTo(1e-4, 8849) === 27, 'Everest at 27');
near(M.strip(1e-4, 42) / 9.4607e15, 107053, 500, 'strip for 42 folds in light years');

/* ── bending: closed form against a sum over 20,000 layers ── */
for (const y of [0.005, 0.01, 0.03]) for (const rt of [1, 2, 5, 10, 20, 40, 49, 51, 80, 200]) {
  const N = 20000; let m = 0; for (let i = 0; i < N; i++) { const z = (i + 0.5) / N - 0.5, e = z / rt; m += Math.max(-y, Math.min(y, e)) * z / N; } // moment per E·t²
  const b = M.bend(rt, y); near(b.keep, (1 / rt - 12 * m) * rt, 1e-4, `spring-back rt=${rt} y=${y}`); near(b.peak, 0.5 / rt, 1e-12, 'strain at the skin'); ok(b.keep >= -1e-12 && b.keep < 1, 'keeps between none and all'); }
ok(M.bend(50, 0.01).keep === 0 && M.bend(60, 0.01).keep === 0 && M.bend(49, 0.01).keep > 0, 'with 1% the turning point is radius = 50 thicknesses'); near(180 * M.bend(1, 0.01).keep, 174.6, 0.1, 'sharp fold keeps 175°'); near(180 * M.bend(20, 0.01).keep, 77.8, 0.1, 'soft bend');

/* ── one corner ── */
ok(M.ways([90, 90, 90, 90]) === 8 && M.ways([60, 90, 120, 90]) === 4 && M.ways([45, 90, 135, 90]) === 4, 'four creases: 8 and 4 ways');
ok(M.ways([45, 45, 135, 135]) === 6, `four creases, mirror symmetric: ${M.ways([45, 45, 135, 135])} ways, Hull has 6`); ok(M.ways([20, 10, 40, 50, 60, 60, 60, 60]) === 48, 'Hull: 48 ways');
ok(M.ways([60, 60, 60, 60, 60, 60]) === 30, 'six equal angles: 2·C(6,2) = 30');
near(3 * M.LAND ** 3 - 3 * M.LAND ** 2 + 3 * M.LAND - 1, 0, 1e-12, 'the fold solves the cubic 3h³ − 3h² + 3h − 1 = 0');
ok(M.ways([60, 60, 120, 120]) === 6 && M.ways([60, 120, 120, 60]) === 6, 'corner of the zigzag map: 6 ways');
{ let flat = 0, cnt = 0, ord = 0; for (let k = 0; k < 400; k++) { // every flat fold obeys Maekawa; the smallest strict angle has one mountain and one valley beside it
  const p = [0]; const m = rnd() < 0.5 ? 2 : 3; const cut = (parts, tot) => { const w = Array.from({ length: parts }, () => 1 + Math.floor(rnd() * 8)), s = w.reduce((a, b) => a + b, 0); return w.map(x => x * tot / s); };
  const o = cut(m, 180), e = cut(m, 180), a = []; for (let i = 0; i < m; i++) a.push(o[i], e[i]);
  ok(M.anglesOK(a), 'angles'); for (const s of M.orders(a)) { flat++; ok(M.countOK(s.f), 'mountains and valleys differ by two'); a.forEach((x, i) => { const L = a[(i + a.length - 1) % a.length], R = a[(i + 1) % a.length]; if (x < L - 1e-6 && x < R - 1e-6) ok(s.f[i] !== s.f[(i + 1) % a.length], 'a narrow sector has one of each beside it'); }); }
  const f = a.map(() => (rnd() < 0.5 ? 1 : 0)), v = M.verdict(a, f); if (v === 'count') cnt++; if (v === 'order') ord++; ok((v === 'flat') === M.orders(a).some(s => s.f.join() === f.join()), 'verdict'); }
  ok(flat > 1000 && cnt > 50 && ord > 20, `cases seen ${flat} ${cnt} ${ord}`); }
ok(M.verdict([60, 90, 110, 100], [1, 1, 1, 0]) === 'angles' && M.verdict([60, 90, 120, 90], [1, 1, 0, 0]) === 'count', 'verdicts');
{ const at = [0, 60, 150, 260], q = M.settle(at, 15); ok(q && M.anglesOK(q.map((x, i) => (i < 3 ? q[i + 1] - x : 360 - x + q[0]))), 'settle balances the corner'); }
/* the triangle of Figure 7: each corner folds alone, and no labels suit all three */
{ const a = [60, 90, 120, 90], good = M.orders(a).map(o => o.f); ok(good.length > 0 && good.every(f => f[0] !== f[1]), 'the two sides of the 60° angle always differ'); let c = 0; for (let k = 0; k < 8; k++) { const x = [k & 1, (k >> 1) & 1, (k >> 2) & 1]; if (x[0] !== x[1] && x[1] !== x[2] && x[2] !== x[0]) c++; } ok(c === 0, 'three sides cannot all differ'); }
/* stamps: the published sequence 1, 2, 6, 16, 50, 144, 462 */
[1, 2, 6, 16, 50, 144, 462].forEach((v, i) => ok(M.stamps(i + 1) === v, `stamps ${i + 1}: ${M.stamps(i + 1)}`));

/* ── rigid parallelograms ── */
{ const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); let bad = 0, flat = 0;
  for (let g = 50; g <= 90; g += 1) for (let q = 0; q <= 89; q += 1) { const P = M.sheet(g, q, 4, 4), F = M.sheet(g, 0, 4, 4);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const A = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]], B = [F[i][j], F[i + 1][j], F[i + 1][j + 1], F[i][j + 1]]; for (let u = 0; u < 4; u++) for (let v = u + 1; v < 4; v++) if (Math.abs(d(A[u], A[v]) - d(B[u], B[v])) > 1e-9) bad++; // sides and both diagonals
      const s = [1, 2, 3].map(k => [0, 1, 2].map(x => A[k][x] - A[0][x])), det = s[0][0] * (s[1][1] * s[2][2] - s[1][2] * s[2][1]) - s[0][1] * (s[1][0] * s[2][2] - s[1][2] * s[2][0]) + s[0][2] * (s[1][0] * s[2][1] - s[1][1] * s[2][0]); if (Math.abs(det) > 1e-9) flat++; } }
  ok(bad === 0, `${bad} lengths changed`); ok(flat === 0, `${flat} panels not flat`);
  for (let g = 50; g < 90; g += 5) for (let q = 1; q < 90; q += 1) { const a = M.spread(g, q - 1, 6, 6), b = M.spread(g, q, 6, 6); ok(b.w < a.w && 6 * M.cell(g, q).L < 6 * M.cell(g, q - 1).L, 'both directions shrink together'); }
  const a = M.spread(90, 0, 6, 6), b = M.spread(90, 80, 6, 6); near(a.w, b.w, 1e-9, 'right angles: the width does not change'); ok(b.l < 0.2 * a.l, 'right angles: only one way shuts'); }

/* ── the cube root of two ── */
near(M.ratio(M.LAND), Math.cbrt(2), 1e-12, 'the fold gives the cube root of two'); near(M.ratio(M.LAND), 1.259921, 1e-6, 'brief'); { let c = 0; for (let h = 0.01; h < 1; h += 0.001) if (M.miss(h) * M.miss(h + 0.001) < 0) c++; ok(c === 1, 'only one place fits'); }
{ const q = M.markAt(M.LAND); ok(q[0] > 0 && q[0] < 1, 'the mark lands on the paper'); near(Math.hypot(q[0], q[1] - M.LAND), 1 / 3, 1e-12, 'the mark stays a third from the corner'); }
for (let h = 0.2; h <= 0.8; h += 0.01) { const C = M.crease(h); ok(C.length === 2, `crease crosses two edges at ${h}`); C.forEach(p => near(Math.hypot(p[0] - 1, p[1]), Math.hypot(p[0], p[1] - h), 1e-9, 'points of the crease are equally far from both')); ok(M.flap(h).length >= 3, 'flap'); }
near(M.ratio(M.LAND - 0.5 / 150) / Math.cbrt(2) - 1, 0.0136, 0.0005, 'half a millimetre in 15 cm');

/* ── the page: bindings, links and sources ── */
{ const B = require('../bindings.cjs')(M), DIR = path.join(__dirname, '..'), HELD = ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works'];
  ok(Object.values(B).every(v => typeof v === 'string' && v && !/NaN|undefined/.test(v)), 'bindings');
  for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); HELD.forEach(h => ok(!s.includes(h), `${l} links to ${h}`)); ok((s.match(/^## /gm) || []).length === 11, `${l}: eleven chapters`); } }

if (fails.length) console.error(fails.slice(0, 40).map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`); process.exit(fails.length ? 1 : 0);
