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
// worked examples in the text (2026-12-25): each quoted value is recomputed and must stand in both languages
{
  const [zhT, enT] = ['zh', 'en'].map(l => require('node:fs').readFileSync(require('node:path').join(__dirname, '../content.' + l + '.md'), 'utf8').split('\n'));
  const says = (key, v, d) => { const s = (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); for (const t of [zhT, enT]) { const line = t.find(l => l.startsWith(key + ':') || l.includes('{#' + key + ' ')); assert.ok(line && line.includes(s), key + ' should quote ' + s); } };
  const deg = 180 / Math.PI, ma = (M, w) => { let a = 0, b = 0; for (let n = 0; n < M; n++) { a += Math.cos(w * n); b += Math.sin(w * n); } return Math.hypot(a, b) / M; };
  says('s1f3', Math.sqrt(5), 3); says('s1f3', 1 / Math.sqrt(5), 3); says('s1f3', Math.atan(2) * deg, 1); for (const x of [.5, 1, 2]) says('tfC', 1 / Math.hypot(1, x), 3);
  says('s2db', -20 * Math.log10(Math.hypot(1, 10)), 2);
  near(ma(4, Math.PI / 2), 0, 1e-12, 'quarter turns cancel'); near(ma(4, Math.PI), 0, 1e-12, 'half turns cancel'); near(ma(4, 2 * Math.PI), 1, 1e-12, 'full turns do not'); says('s3g2', ma(4, Math.PI / 4), 3); says('arE', ma(4, Math.PI / 4), 3); says('arD', 4 * ma(4, Math.PI / 4), 2); near(ma(4, Math.PI / 4), 1 / (4 * Math.sin(Math.PI / 8)), 1e-12, 'the chord formula'); says('s3f', 2 * Math.PI * 500 / 4000, 3);
  // the circle through the joints: every arrow spans ω, the sum spans Mω, chord = diameter × sin(half the angle)
  for (const [M, w] of [[4, Math.PI / 4], [8, .3], [5, 2]]) { let x = 0, y = 0; const J = [[0, 0]]; for (let n = 0; n < M; n++) { x += Math.cos(w * n); y += Math.sin(w * n); J.push([x, y]); } const R = 1 / (2 * Math.sin(w / 2)), c = [.5, R * Math.cos(w / 2)]; for (const j of J) near(Math.hypot(j[0] - c[0], j[1] - c[1]), R, 1e-12, 'joints on one circle'); near(Math.hypot(x, y), Math.abs(2 * R * Math.sin(M * w / 2)), 1e-12, 'the sum as a chord'); }
  says('s6w', 10 ** .05 - 1, 3);
  const phi = w => -Math.atan(w * .6), slope = (phi(2.1) - phi(1.9)) / .2; says('s4w', phi(1.9), 4); says('s4w', phi(2.1), 4); says('s4w', slope, 3); says('s4w', phi(2.1) - phi(1.9), 4); near(-slope, .6 / (1 + 1.44), 1e-3, 'group delay'); says('s4w', -phi(2) / 2, 3);
  const hp = x => x / Math.hypot(1, x); says('s5w', hp(.1), 4); says('s5w', hp(1), 3); says('s5w', hp(10), 3); says('s5q', H(2, 1, 5), 3); says('s5q', H(.5, 1, 5), 3); says('s5q', H(2, 1, 1), 3); near(1 / (2 * Math.PI * Math.sqrt(.1 * 25.3e-6)), 100, .1, 'f0 from L and C');
  const fc1 = 50 / Math.sqrt(10 ** .1 - 1), fc2 = 50 / Math.sqrt(10 ** .05 - 1), loss = (q, c) => 10 * Math.log10(1 + (q / c) ** 2); says('s6w', fc1, 1); says('s6w', loss(500, fc1), 1); says('s6w', fc2, 1); says('s6w', loss(500, fc2), 1); says('s6w', 2 * loss(500, fc2), 1); says('s6a', 10 ** (-1 / 20), 3); says('ex11', ma(8, 2 * Math.PI * 50 / 4000), 3);
}
console.log('frequency-response core: PASS');
