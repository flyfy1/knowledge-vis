'use strict';
// The two-source map with changeable distance and frequency. node tests/spread.cjs
const assert = require('node:assert/strict'), M = require('../spread.js'); let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
ok(M.lines(6).l === 5 && M.lines(6).s === 6 && M.lines(1).l === 1 && M.lines(10).l === 9, 'lines between the sources');
for (let d = 1.5; d <= 10; d += 0.5) ok(M.lines(d).l + M.lines(d).s >= M.lines(d - 0.5).l + M.lines(d - 0.5).s, 'wider apart, never fewer lines');
// swing size against the largest height seen over one period, for equal and unequal frequencies
for (const q of [1, 1.05, 1.2]) for (const [x, y] of [[0, 3], [2, -1], [-5, 4]]) for (const d of [2, 6]) for (const t0 of [0, 7, 31]) {
  let a = 0, b = 0; const w = 2 * Math.PI / M.T; for (let i = 0; i < 64; i++) { const s = i / 64 * M.T, k = w * (t0 + s); }
  const mid = M.swing(x, y, t0, d, q); let hi = 0; for (let s = -M.T / 2; s <= M.T / 2; s += 0.01) hi = Math.max(hi, Math.abs(M.height(x, y, t0 + s, d, q))); ok(hi >= mid - 0.35 && (q !== 1 || Math.abs(hi - mid) < 0.001), 'swing ' + [q, x, y, d, t0]);
}
for (const q of [1.04, 1.1, 1.2]) { ok(Math.abs(M.swing(2, 1, 3, 6, q) - M.swing(2, 1, 3 + M.beat(q), 6, q)) < 1e-9, 'returns after one beat'); ok(Math.abs(M.swing(1, 2, 0, 6, 1) - M.swing(1, 2, 25, 6, 1)) < 1e-12, 'steady when equal'); }
console.log('PASS interference spread: ' + n + ' checks');
