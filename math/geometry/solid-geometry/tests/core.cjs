'use strict';
// node math/geometry/solid-geometry/tests/core.cjs : the numbers of the parts merged on 2026-12-23
const assert = require('node:assert/strict');
const M = require('../app.js');
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-12, a + ' should be ' + b);
// the cube as three pyramids: equal volumes, together the cube; no base touches the tip; same edge lengths
[0, 1, 2].forEach(i => near(M.pyr3Vol(i), 1 / 3));
const edges = i => { const p = [...M.PYR3.bases[i], M.PYR3.apex].map(k => M.CUBE_V[k]); return p.flatMap((a, x) => p.slice(x + 1).map(b => Math.hypot(...a.map((v, d) => v - b[d])).toFixed(6))).sort().join(); };
[0, 1, 2].forEach(i => { assert.ok(!M.PYR3.bases[i].includes(M.PYR3.apex)); assert.equal(edges(i), edges(0)); });
// every sample point of the cube lies in exactly one piece: the one whose base coordinate is smallest
// (pyramid i is { p : p_i <= p_j for all j }); check the vertices of each piece satisfy that
[0, 1, 2].forEach(i => [...M.PYR3.bases[i], M.PYR3.apex].forEach(k => assert.ok(M.CUBE_V[k][i] <= Math.min(...M.CUBE_V[k]))));
// Euler counts in the text
const euler = faces => { const v = new Set(faces.flat()), e = new Set(faces.flatMap(f => f.map((a, i) => [a, f[(i + 1) % f.length]].sort().join()))); return [v.size, e.size, faces.length]; };
const ring = (a, b) => [0, 1, 2, 3].map(i => [a + i, a + (i + 1) % 4, b + (i + 1) % 4, b + i].map(k => String(k).padStart(2, '0')));
// picture frame: rings 0 outer top, 4 outer bottom, 8 inner top, 12 inner bottom
assert.deepEqual(euler([...ring(0, 4), ...ring(8, 12), ...ring(0, 8), ...ring(4, 12)]), [16, 32, 16]);
// a cube with corner 7 cut off: three pentagons, three squares, one triangle
const F = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];
const cut = F.map(f => f.flatMap((v, i) => v === 7 ? [f[(i + 3) % 4], f[(i + 1) % 4]].map(n => 'c' + n) : [String(v)]));
assert.deepEqual(euler([...cut, ['c3', 'c5', 'c6']]), [10, 15, 7]);
console.log('solid-geometry core: PASS');
