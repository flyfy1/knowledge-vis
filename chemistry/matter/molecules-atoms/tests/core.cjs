'use strict';
// Numbers behind the figures of the atoms and molecules page.
const assert = require('node:assert/strict');
const M = require('../app.js');
let n = 0; const eq = (a, b, m) => { assert.deepEqual(a, b, m); n++; };
for (let r = 0; r < M.RX.length; r++) for (let e = 0; e <= 4; e++) {
  eq(M.atomTotal(M.react(r, e)), M.atomTotal(M.react(r, 0)), 'atoms, reaction ' + r + ' after ' + e);
  eq(M.massOf(M.react(r, e)), M.massOf(M.react(r, 0)), 'mass, reaction ' + r + ' after ' + e);
  assert.ok(Object.values(M.react(r, e)).every(v => v >= 0)); n++;
}
eq([M.molCount(M.react(0, 0)), M.molCount(M.react(0, 4))], [12, 12], 'methane: twelve molecules before and after');
eq([M.molCount(M.react(1, 0)), M.molCount(M.react(1, 4))], [12, 8], 'hydrogen: twelve become eight');
eq([M.massOf(M.react(0, 0)), M.massOf(M.react(1, 0))], [320, 144], 'relative masses');
eq(M.SCEN.map(M.isChemical), [false, false, true, true, true, false, true, false, false], 'which changes are chemical');
M.SCEN.forEach((s, i) => eq(M.atomTotal(s.b), M.atomTotal(s.a), 'atoms balance in change ' + i));
for (const l of ['en', 'zh']) { const c = require('node:fs').readFileSync(require('node:path').join(__dirname, '../content.' + l + '.md'), 'utf8'); for (const k of ['sc7', 'sc8', 's3x7', 's3x8', 'rx0', 'rx1', 's4tot', 's4mass', 's4rx']) { assert.ok(c.includes('\n' + k + ':'), l + ' ' + k); n++; } }
console.log('PASS molecules-atoms core: ' + n + ' checks');
