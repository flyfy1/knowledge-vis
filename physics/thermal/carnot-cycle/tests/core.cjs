'use strict';
// Numbers the worked examples and the entropy lab state, derived from the page's model (app.js).
const assert = require('node:assert/strict');
const M = require('../app.js');
const near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} is not within ${d} of ${b}`);
// Example 1, and the same cycle for one mole.
near(M.heatHot(500, 2.5), 458, 0.5); near(M.heatCold(300, 2.5), 275, 0.5); near(M.netWork(500, 300, 2.5), 183, 0.5);
near(8.314 * M.heatHot(500, 2.5), 3809, 0.5); near(8.314 * M.netWork(500, 300, 2.5), 1524, 0.5);
near(M.loopWork(500, 300, 2.5), M.netWork(500, 300, 2.5), 0.01); // enclosed area = Q_h - Q_c
near(M.heatHot(500, 2.5) / 500, 0.916, 0.0005); near(M.heatCold(300, 2.5) / 300, 0.916, 0.0005);
// Entropy lab: the total changes sign exactly at the Carnot efficiency, for every slider setting.
for (let Th = 300; Th <= 900; Th += 10) for (let Tc = 100; Tc <= Th - 10; Tc += 10) {
  const e = M.efficiency(Th, Tc);
  near(M.entropyLedger(Th, Tc, e, 1000).total, 0, 1e-12);
  for (let c = 0; c <= 95; c++) if (Math.abs(c / 100 - e) > 1e-9) assert.equal(M.entropyLedger(Th, Tc, c / 100, 1000).total < 0, c / 100 > e);
}
near(M.entropyLedger(500, 300, 0.5, 1000).total, -1 / 3, 1e-12);
// Heating COP is the cooling COP plus one.
for (const [h, c] of [[300, 270], [330, 200], [293, 268]]) near(h / (h - c), M.cop(h, c) + 1, 1e-12);
// Strips under the curve: too much, and closing in.
for (const T of [200, 400, 600]) for (const V of [1.5, 3, 5]) { let last = Infinity; for (let n = 1; n <= 40; n++) { const e = M.stripWork(T, 1, V, n) - T * Math.log(V); assert.ok(e > 0 && e < last); last = e; } }
for (let r = 1.5; r <= 4; r += 0.1) near(M.netWork(500, 300, r) / M.heatHot(500, r), 0.4, 1e-12);
assert.ok(M.heatHot(900, 4) < 1500);
console.log('PASS: carnot-cycle numbers and entropy lab');
