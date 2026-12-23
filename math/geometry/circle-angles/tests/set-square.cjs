#!/usr/bin/env node
'use strict';
// The set square of step 7: its corner is a right angle, XY is a diameter, and two such lines cross at the centre.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return src.slice(i, j); };
const { O, R, setSquare, crossing } = new Function(cut('const clamp', 'const fmt1') + cut('const O = ', '/* 把位置角') + cut('function setSquare', 'function renderSquare') + 'return { O, R, setSquare, crossing };')();
let n = 0;
for (let pos = 0; pos < 360; pos += 7) for (let tilt = -40; tilt <= 40; tilt += 5) {
  const g = setSquare(pos, tilt), h = setSquare(pos + 60, tilt), c = crossing([g.X, g.Y], [h.X, h.Y]);
  assert.ok(Math.abs(g.corner - 90) < 1e-9 && Math.abs(g.len - 2) < 1e-9, `${pos} ${tilt}`);
  for (const p of [g.V, g.X, g.Y]) assert.ok(Math.abs(Math.hypot(p[0] - O[0], p[1] - O[1]) - R) < 1e-9);
  assert.ok(c && Math.hypot(c[0] - O[0], c[1] - O[1]) < 1e-9); assert.equal(crossing([g.X, g.Y], [g.X, g.Y]), null); n++;
}
console.log(`PASS set square: ${n} positions`);
