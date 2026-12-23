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
console.log('linear-transform core: PASS');
