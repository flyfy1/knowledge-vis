#!/usr/bin/env node
'use strict';
// Numbers in the prose and the quadrant rule of the two-branch figure. node tests/core.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const M = require('../app.js'), r2 = v => Math.round(v * 100) / 100;
for (let k = -12; k <= 12; k += 2) for (let x = -8; x <= 8; x += 0.5) {
  const c = M.branchCase(k, x); assert.equal(c, k === 0 ? 'zero' : x === 0 ? 'x0' : 'point'); if (c !== 'point') continue;
  const y = M.inv(k, x); assert.ok((k > 0 ? [1, 3] : [2, 4]).includes(M.quadrant(x, y))); assert.ok(Math.abs(Math.abs(x) * Math.abs(y) - Math.abs(k)) < 1e-12);
}
for (const [x, y] of [[10, 0.6], [100, 0.06], [10000, 0.0006]]) assert.ok(Math.abs(M.inv(6, x) - y) < 1e-12);
const cents = 12000; assert.equal(Math.floor(cents / 7), 1714); assert.ok(cents % 7 > 0);
assert.equal(M.inv(24, 4), 6); assert.equal(M.workDays(4), 15); for (const q of M.QUESTIONS) assert.equal(r2(M.inv(q.x0 * q.y0, q.x1)) * q.x1, q.x0 * q.y0);
for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(__dirname, `../content.${l}.md`), 'utf8'); for (const k of ['brRo', 'brX0', 'brZero', 'brOff', 'brK']) assert.ok(new RegExp('^' + k + ': ', 'm').test(s), l + k); }
console.log('PASS inverse proportion core');
