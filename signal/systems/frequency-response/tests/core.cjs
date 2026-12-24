'use strict';
// node signal/systems/frequency-response/tests/core.cjs : the numbers of the two passages merged on 2026-12-23
const assert = require('node:assert/strict');
const near = (a, b, tol, what) => assert.ok(Math.abs(a - b) <= tol, what + ': ' + a + ' should be ' + b);
// band-pass |H| = 1/sqrt(1 + Q^2 (f/f0 - f0/f)^2): half-power points for f0 = 100 Hz, Q = 1
const H = (f, f0, Q) => 1 / Math.hypot(1, Q * (f / f0 - f0 / f));
const half = (f0, Q) => { const r = Math.hypot(1, 1 / (2 * Q)); return [f0 * (r - 1 / (2 * Q)), f0 * (r + 1 / (2 * Q))]; };
const [f1, f2] = half(100, 1);
near(f1, 61.8, .05, 'f1'); near(f2, 161.8, .05, 'f2');
for (const Q of [.5, 1, 5, 20]) { const [a, b] = half(100, Q); near(a * b, 1e4, 1e-6, 'f1 f2 = f0^2'); near(100 / (b - a), Q, 1e-9, 'Q = f0/df'); near(H(a, 100, Q), Math.SQRT1_2, 1e-12, 'half power'); near(H(b, 100, Q), Math.SQRT1_2, 1e-12, 'half power'); }
// RC low-pass far below 1/tau: delay atan(w tau)/w is close to tau and |H| is close to 1
for (const x of [.01, .05, .1]) { near(Math.atan(x) / x, 1, .004, 'delay / tau'); near(1 / Math.hypot(1, x), 1, .005, '|H|'); }
// waveform views
const W = require('../waves.js');
{ const n = 4000; for (const f of [50, 200, 1000]) { const r = W.twoTone(f), T = 1 / f; let d = 0, y = 0; for (let i = 0; i < n; i++) { const u = T * i / n; d += (r.real(u) - r.equal(u)) ** 2; y += r.real(u) ** 2; } near(r.miss, Math.sqrt(d / y), 1e-6, 'share at ' + f); } }
assert.ok(W.twoTone(50).miss < .001, 'under 0.1% at 50 Hz'); near(W.twoTone(1000).miss, .16, .01, 'about 16% at 1000 Hz');
near(W.answer('ma', { M: 8 }, 500)[0], 0, 1e-12, 'moving average zero'); near(-20 * Math.log10(W.answer('ma', { M: 8 }, 50)[0]), .14, .01, 'moving average at 50 Hz');
for (const [tool, n, want] of [['rc1', 1, 14], ['rc2', 2, 22], ['rc4', 4, 34]]) { const fc = 50 / Math.sqrt(10 ** (.1 / n) - 1), dB = f => -20 * Math.log10(W.answer(tool, { fc }, f)[0]); near(dB(50), 1, 1e-9, 'keeps'); near(dB(500), want, .5, tool); }
console.log('frequency-response core: PASS');
