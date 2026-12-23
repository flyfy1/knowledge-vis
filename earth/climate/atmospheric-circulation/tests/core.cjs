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
console.log('atmospheric-circulation core: PASS');
