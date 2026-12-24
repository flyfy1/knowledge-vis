'use strict';
// node math/linear-algebra/linear-transform/tests/core.cjs : the numbers of the two passages merged on 2026-12-23
const assert = require('node:assert/strict');
const near = (a, b, tol, what) => assert.ok(Math.abs(a - b) <= tol, what + ': ' + a + ' should be ' + b);
const det = ([[a, b], [c, d]]) => a * d - b * c;
const mul = (P, Q) => P.map(r => [0, 1].map(j => r[0] * Q[0][j] + r[1] * Q[1][j]));
const inv = M => { const D = det(M), [[a, b], [c, d]] = M; return [[d / D, -b / D], [-c / D, a / D]]; };
const A = [[1.2, .35], [-.2, .8]], B = [[.8, -.3], [.45, 1.1]];
near(det(A), 1.03, 1e-12, 'det A'); near(det(B), 1.015, 1e-12, 'det B');
near(det(mul(A, B)), 1.05, .005, 'det AB'); near(det(mul(B, A)), det(A) * det(B), 1e-12, 'det BA');
const N = [[1, 1.8], [.5, 1]], I = inv(N);
near(det(N), .1, 1e-12, 'near-zero determinant');
[[10, -18], [-5, 10]].forEach((r, i) => r.forEach((v, j) => near(I[i][j], v, 1e-9, 'inverse')));
near(I[0][1] * .01, -.18, 1e-9, 'shift x'); near(I[1][1] * .01, .1, 1e-9, 'shift y');
// labs restored on 2026-12-24 (model.js): the claims of their hints
const L = require('../model.js');
const ks = Array.from({ length: 17 }, (_, i) => -2 + i * .25);
ks.forEach(k => { const r = L.test('matrix', k); assert.ok(r.gapSum < 1e-9 && r.gapK < 1e-9); });
near(L.test('shift', 2).gapSum, .94, .005, 'the shift misses by its own length');
near(L.test('shift', 2).gapSum, Math.hypot(...L.RULE.shift), 1e-9, 'length of the shift');
assert.deepEqual(ks.filter(k => L.test('shift', k).gapK < 1e-9), [1]);
near(Math.hypot(...L.test('bend', 2).O), 0, 1e-12, 'the bend keeps the origin');
assert.ok(L.test('bend', 2).gapSum > .5);
const angles = Array.from({ length: 73 }, (_, i) => i * 5), sign = t => { const d = L.det(L.swing(t)); return Math.abs(d) < 1e-9 ? 0 : Math.sign(d); };
angles.forEach(t => { near(L.det(L.swing(t)), 1.68 * Math.sin((t - 30) * Math.PI / 180), 1e-9, 'det at ' + t); assert.equal(sign(t), t === 30 || t === 210 ? 0 : t > 30 && t < 210 ? 1 : -1); });
angles.forEach(t => { const m = L.swing(t); [L.F, L.SQUARE].forEach(P => near(L.area(P.map(q => L.apply(m, q))), L.det(m) * L.area(P), 1e-9, 'area')); });
// the farthest point of the error area, found by going round the circle
const far = s => { const i = L.inverse(L.near(s)); let r = 0; for (let a = 0; a < 3600; a++) r = Math.max(r, Math.hypot(...L.apply(i, [L.ERR * Math.cos(a * Math.PI / 1800), L.ERR * Math.sin(a * Math.PI / 1800)]))); return r; };
[[0, .13], [1, .36], [1.8, 2.34]].forEach(([s, v]) => { near(far(s), v, .005, 'reach at s = ' + s); near(far(s), L.reach(s), 1e-4, 'reach'); });
assert.equal(L.inverse(L.near(2)), null); assert.ok(L.det(L.near(2.1)) < 0 && L.inverse(L.near(2.1)));
near(Math.hypot(...L.apply(L.near(2), L.nullDir(L.near(2)))), 0, 1e-12, 'the pink line lands on one point');
const half = L.M(-1, 0, 0, -1), quarter = L.M(0, -1, 1, 0), ex = L.M(1.2, .35, -.2, .8);
[ex, L.M(2, -1.35, .4, -.05), L.M(1, 1, 2, 2)].forEach(m => { assert.ok(L.same(L.mul(m, half), L.mul(half, m))); assert.ok(!L.same(L.mul(m, quarter), L.mul(quarter, m))); });
near(det([[2, 1], [.5, -1]]), -2.5, 1e-12, 'quiz answer');
console.log('linear-transform core: PASS');
