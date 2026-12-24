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
// labs restored on 2026-12-24
const chi = k => { const c = M.counts(k); return [c.V, c.E, c.F, c.V - c.E + c.F]; };
assert.deepEqual(chi('cut'), [10, 15, 7, 2]); assert.deepEqual(chi('frame'), [16, 32, 16, 0]); assert.deepEqual(chi('cube'), [8, 12, 6, 2]);
['cut', 'frame'].forEach(k => M.SOLIDS[k].f.forEach(f => { // every face is flat
  const [a, b, c, ...rest] = f.map(i => M.SOLIDS[k].v[i]), d = (p, q) => p.map((v, i) => v - q[i]), u = d(b, a), w = d(c, a), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  rest.forEach(p => near(d(p, a).reduce((s, v, i) => s + v * n[i], 0), 0)); }));
// painted cube: the formulas against a count of every piece, and the numbers in the text
for (let n = 2; n <= 8; n++) { const c = [0, 0, 0, 0]; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) c[M.paintedFaces(n, i, j, k)]++; assert.deepEqual(M.painted(n), c); assert.equal(c[1] + 2 * c[2] + 3 * c[3], 6 * n * n); }
assert.equal(M.painted(4)[0] / 64, .125); assert.equal(Math.round(100 * M.painted(8)[0] / 512), 42);
// the three area graphs
for (let i = 0; i <= 50; i++) near(M.sectionAt([0, 0, 1], i / 50).area, 1);
const top = n => Math.max(...Array.from({ length: 101 }, (_, i) => M.sectionAt(n, i / 100).area));
near(top([1, 1, 0]), Math.SQRT2); near(M.sectionAt([1, 1, 0], .5).area, Math.SQRT2); near(top([1, 1, 1]), 3 * Math.sqrt(3) / 4);
assert.ok(Math.abs(M.sectionAt([1, 1, 1], 1 / 3).area - Math.sqrt(3) / 2) < 1e-6); assert.equal(M.sectionAt([1, 1, 1], .33).sides, 3); assert.equal(M.sectionAt([1, 1, 1], .34).sides, 6);
// an octahedron |x| + |y| + |z| = 1: sections of up to 6 sides, never 7 or 8 (a side for every edge pair crossed)
const oct = []; [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((a, i, all) => all.slice(i + 1).forEach(b => [1, -1].forEach(s => [1, -1].forEach(r => oct.push([a.map(v => s * v), b.map(v => r * v)])))));
const most = new Set(); for (let x = -10; x <= 10; x++) for (let y = -10; y <= 10; y++) for (let d = -9; d <= 9; d++) { const n = [x / 7 + .013, y / 7 + .007, 1], f = p => p.reduce((s, v, i) => s + v * n[i], 0) - d / 7 - .003; most.add(oct.filter(([a, b]) => f(a) * f(b) < 0).length); }
assert.equal(Math.max(...most), 6);
// pushing the tip moves the slices and leaves the estimate alone
[0, .3, 1].forEach(s => [1, 5, 50].forEach(k => near(M.slicesPushed(k, 1, s).reduce((v, q) => v + q.side ** 2 * (q.y1 - q.y0), 0), M.sliceVol(k, 1))));
assert.ok(M.slicesPushed(5, 1, 1)[4].mid > M.slicesPushed(5, 1, 0)[4].mid);
// nets: rolling and folding agree on all 16, the 11 that fold are all different, and the signs in the text hold
const shape = cells => { const all = []; let c = cells; for (let f = 0; f < 2; f++) { for (let r = 0; r < 4; r++) { c = c.map(([x, y]) => [-y, x]); const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); all.push(c.map(([x, y]) => [x - mx, y - my].join()).sort().join(' ')); } c = c.map(([x, y]) => [-x, y]); } return all.sort()[0]; };
assert.equal(M.NETS.length, 16); assert.equal(new Set(M.NETS.map(n => shape(n.cells))).size, 16); assert.equal(M.NETS.filter(n => n.ok).length, 11);
M.NETS.forEach(({ cells, ok }) => {
  assert.equal(M.foldsToCube(cells), ok); assert.equal(M.foldClash(cells).size === 0, ok);
  [0, .37, 1].forEach(q => M.foldNet(cells, q).forEach(P => P.forEach((p, i) => near(Math.hypot(...p.map((v, d) => v - P[(i + 1) % 4][d])), 1)))); // squares stay squares
  M.foldNet(cells, 0).forEach((P, i) => near(Math.hypot(P[0][0] - cells[i][0] + cells[0][0], P[0][1] - cells[i][1] + cells[0][1], P[0][2]), 0));
  const has = (x, y) => cells.some(c => c[0] === x && c[1] === y), run = (n, dx, dy) => cells.some(([x, y]) => Array.from({ length: n }, (_, i) => has(x + i * dx, y + i * dy)).every(Boolean));
  const sign = run(5, 1, 0) || run(5, 0, 1) || cells.some(([x, y]) => has(x + 1, y) && has(x, y + 1) && has(x + 1, y + 1));
  if (sign) assert.ok(!ok);
  if (run(4, 1, 0) && !sign) { const row = cells.find(([x, y]) => has(x + 1, y) && has(x + 2, y) && has(x + 3, y))[1], off = cells.filter(c => c[1] !== row).map(c => Math.sign(c[1] - row)); assert.equal(off[0] === -off[1], ok); }
});
console.log('solid-geometry core: PASS');
