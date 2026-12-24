'use strict';
// node earth/climate/atmospheric-circulation/tests/core.cjs : the heat-transport model of step 1 and the numbers quoted beside it
const assert = require('assert'), M = require('../app.js'), rad = Math.PI / 180;
const near = (a, b, tol, m) => assert(Math.abs(a - b) <= tol, `${m}: ${a} should be ${b}`);
const gap = D => M.tempAt(0, D) - M.tempAt(90, D);
assert(gap(0) > 100, 'without transport the gap exceeds 100 degrees'); near(gap(.6), 45, 2, 'gap at D = 0.6');
near(M.transportPW(35.264, .6), 5.3, .3, 'peak transport at D = 0.6'); near(M.transportPW(0, .6), 0, 1e-9, 'no transport across the equator'); near(M.transportPW(90, .6), 0, 1e-9, 'none at the pole');
for (const D of [0, .3, .6, 1.2]) {
  let mean = 0, n = 2000; for (let i = 0; i < n; i++) mean += M.tempAt(Math.asin((i + .5) / n) / rad, D) / n;
  near(mean, (M.EB.Q0 - M.EB.A) / M.EB.B, 1e-3, 'global mean does not depend on D = ' + D);
  // balance: heat absorbed minus emitted poleward of 40 degrees equals the transport across 40 degrees
  let net = 0; const x0 = Math.sin(40 * rad), P2 = x => (3 * x * x - 1) / 2; for (let i = 0; i < n; i++) { const x = x0 + (1 - x0) * (i + .5) / n; net += (M.EB.A + M.EB.B * M.tempAt(Math.asin(x) / rad, D) - M.EB.Q0 - M.EB.Q2 * P2(x)) * (1 - x0) / n; }
  near(net * 2 * Math.PI * M.EB.a ** 2 / 1e15, M.transportPW(40, D), 1e-3, 'energy balance poleward of 40 degrees, D = ' + D);
}
// 500 hPa height per degree, and the Held-Hou width
near(287 / 9.81 * Math.log(2), 20, .5, 'metres per degree');
const hh = hours => Math.sqrt(5 * 9.81 * 1e4 * (120 / 300) / (3 * (7.292e-5 * 24 / hours) ** 2 * 6.371e6 ** 2)) / rad;
near(gap(0), 120, 2, 'the gap the estimate uses is the one step 1 shows'); near(hh(24), 32, .5, 'Hadley width'); near(hh(12), 16, .5, 'Hadley width, 12-hour day');
/* ---- restored labs (2026-12-24) ---- */
// surplus equatorward of 35.3 degrees, deficit beyond, for any transport strength
const net = (lat, D) => { const x = Math.sin(lat * rad); return M.EB.Q0 + M.EB.Q2 * (3 * x * x - 1) / 2 - M.EB.A - M.EB.B * M.tempAt(lat, D); };
for (const D of [.3, .6, 1.2]) assert(net(34, D) > 0 && net(37, D) < 0, 'surplus turns into deficit near 35 degrees, D = ' + D);
// pressure surfaces: 20 m per degree, more tilt higher up, reversed when the land is colder
assert.strictEqual(M.columns(0).diff, 0); near(M.columns(1).diff, 20, .5, 'height difference per degree'); near(M.columns(10).diff, 203, 1, 'at +10'); near(M.columns(-20).diff, -M.columns(20).diff, 1e-9, 'mirror image');
const tilt = p => M.levelHeight(p, 265) - M.levelHeight(p, 255); assert(tilt(300) > tilt(500) && tilt(500) > tilt(900), 'the tilt grows with height');
near(M.levelHeight(500, 260), 5270, 10, 'height of 500 hPa');
// Hadley edge: the page's function against the formula above, and the numbers in the hint and the quiz
for (const h of [6, 24, 96]) near(M.hadleyEdge(h, 120), hh(h), 1e-9, 'same estimate, ' + h + ' h');
assert.strictEqual(Math.round(M.hadleyEdge(24, 120)), 32); assert.strictEqual(Math.round(M.hadleyEdge(48, 120)), 63); near(M.hadleyEdge(12, 120), 16, .5, '12 h');
near(M.hadleyEdge(48, 120) / M.hadleyEdge(24, 120), 2, 1e-9, 'half the spin, twice the width'); near(M.hadleyEdge(24, 40), 18, .5, 'gap 40'); near(M.hadleyEdge(24, 160), 36, .5, 'gap 160');
assert(M.hadleyEdge(96, 160) > 90 && M.hadleyEdge(48, 120) > 45 && M.hadleyEdge(48, 120) < 90, 'all three readouts occur');
// monsoon: sea flatter and later than land, the numbers in the hint, and no wind when both store the same heat
const at = (r, m) => r.land[M.MONTH_DAY[m - 1]] - r.sea[M.MONTH_DAY[m - 1]], m50 = M.monsoon(50), m10 = M.monsoon(10), m1 = M.monsoon(1);
const r1 = v => Math.round(v * 10) / 10, shown = (r, m) => r1(r1(r.land[M.MONTH_DAY[m - 1]]) - r1(r.sea[M.MONTH_DAY[m - 1]])); assert.strictEqual(shown(m50, 7), 24.4, 'July, 50 m'); assert.strictEqual(shown(m10, 7), 20.8, 'July, 10 m'); assert(m50.seaSwing < 2 && m10.seaSwing > 7.5 && m10.seaSwing < 8, 'swing of the sea');
assert.deepStrictEqual([M.monthOf(m50.landPeak), M.monthOf(m50.seaPeak)], [7, 9]); assert(M.monsoonWind(at(m50, 7)) === 'onshore' && M.monsoonWind(at(m50, 1)) === 'offshore', 'summer from the sea, winter from the land');
for (let m = 1; m <= 12; m++) assert.strictEqual(M.monsoonWind(at(m1, m)), 'calm', 'equal heat storage, no monsoon');
const sun = Array.from({ length: 365 }, (_, d) => M.dailySun(20, d)); assert(sun.indexOf(Math.max(...sun)) < m50.landPeak, 'the land peaks after the sunlight');
{ // the exact daily steps against a fine Euler integration of the same equation, 10 m
  const mean = sun.reduce((a, b) => a + b) / 365; let T = 0, worst = 0; for (let y = 0; y < 8; y++) for (let d = 0; d < 365; d++) { for (let k = 0; k < 24; k++) T += 3600 * ((sun[d] - mean) * .7 - 2.09 * T) / 4.18e7; if (y === 7) worst = Math.max(worst, Math.abs(T - m10.sea[d])); }
  near(worst, 0, .02, 'independent integration');
}
console.log('atmospheric-circulation core: PASS');
