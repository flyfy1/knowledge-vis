#!/usr/bin/env node
'use strict';
// Clock facts stated in the prose, computed from the two speeds. node tests/core.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const small = d => { d = ((d % 360) + 360) % 360; return Math.min(d, 360 - d); }, angle = (h, m) => small(30 * h + 0.5 * m - 6 * m);
assert.equal(angle(3, 30), 75); assert.equal(angle(9, 45), 22.5); assert.equal(30 * 3 + 15, 105); assert.equal(30 * 9 + 22.5, 292.5);
// lead = 5.5 t: times in [0, 720) at which the angle is a
const times = a => { const out = new Set(); for (let k = 0; k < 12; k++) for (const g of [a, 360 - a]) { const t = (360 * k + g) / 5.5; if (t < 720 - 1e-9) out.add(t.toFixed(9)); } return [...out].map(Number).sort((x, y) => x - y); };
assert.equal(times(0).length, 11); assert.equal(times(180).length, 11); for (const a of [1, 30, 90, 179]) assert.equal(times(a).length, 22);
const s = 720 / 11 * 60; assert.equal(Math.floor(s / 60), 65); assert.equal(Math.round(s % 60), 27);
const perHour = Array(12).fill(0); times(90).forEach(t => perHour[Math.floor(t / 60 + 1e-9)]++); assert.deepEqual(perHour, [2, 2, 1, 2, 2, 2, 2, 2, 1, 2, 2, 2]);
assert.ok(times(90).some(t => Math.abs(t - 180) < 1e-6) && times(90).some(t => Math.abs(t - 540) < 1e-6), '3:00 and 9:00');
for (const l of ['zh', 'en']) { const c = fs.readFileSync(path.join(__dirname, `../content.${l}.md`), 'utf8'); for (const v of ['75°', '292.5°', '1:05:27']) assert.ok(c.includes(v), l + ' ' + v); }
const A = require('../app.js'); for (let th = 0; th <= 180; th += 5) assert.equal(A.crossings(th).length, times(th).length, 'crossings ' + th);
for (let th = 5; th <= 175; th += 5) assert.equal(A.crossings(th).filter(x => x <= 720).length, 22);
console.log('PASS clock angles core');
