'use strict';
const assert = require('node:assert/strict'), M = require('../causes.js');
for (const x of M.START) { assert.equal(M.drift(x, 0, 0, 6), x, 'no difference, no motion'); for (const d of [1, 3, 5]) { const q = M.drift(x, 0, d, 4); assert.ok(Math.abs(q) >= Math.abs(x) - 1e-9 && q * x > 0, 'always away from the warm spot'); } }
for (let d = 0; d <= 5; d += 0.5) assert.ok(M.BASE + d <= M.TM, 'the spot stays below the melting point: freezing cannot warm it further'); assert.ok(M.pull(-8) < M.pull(-12));
for (let a = -25; a <= -7; a++) { const p = M.stall(a); assert.ok(p > 0 && p < 0.24 && Math.abs(M.temp(a, p) - M.TM) < 1e-9 && M.temp(a, 0.4) === M.TM); } assert.equal(Math.round(M.stall(-18) * 100), 14);
console.log('PASS frozen-bubble causes');
