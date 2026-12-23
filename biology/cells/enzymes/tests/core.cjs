#!/usr/bin/env node
'use strict';
// Temperature and cooling model, and the numbers in the prose. node tests/core.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8'), i = src.indexOf('MODEL={'), j = src.indexOf('\n};', i);
assert.ok(i > 0 && j > i, 'MODEL found'); const M = new Function('const MODEL=' + src.slice(i + 6, j + 2) + ';return MODEL')();
assert.ok(Math.abs(M.topt() - 46) < 1, 'optimum about 46 °C: ' + M.topt()); assert.ok(Math.abs(M.fold(50) - 0.5) < 1e-12);
assert.equal(M.cooled(20), 1); assert.equal(M.cooled(37), 1); assert.ok(M.cooled(60) < 0.05, 'heated to 60 °C: ' + M.cooled(60));
for (let T = 37; T < 80; T++) assert.ok(M.cooled(T + 1) < M.cooled(T), 'hotter leaves less');
const RT = 8.314e-3 * 310.15; assert.ok(Math.abs(RT * Math.LN10 - 6) < 0.1, 'x10 per ' + RT * Math.LN10); assert.ok(Math.abs(Math.exp(40 / RT) / 5e6 - 1) < 0.15, 'x ' + Math.exp(40 / RT));
assert.equal(Math.round(M.mm(5, 1, 1) * 100), 83); assert.equal(Math.round(M.mm(10, 1, 1) * 100), 91);
assert.equal((0.6 / 5).toFixed(2), '0.12'); assert.equal((0.12 / 0.05).toFixed(1), '2.4'); assert.equal((2.4 / 0.2).toFixed(0), '12');
assert.ok(src.includes("S.hot<37?'cool2':S.hot===37?'cool3':'cool1'"), 'below 37 °C: slowed; at 37 °C: neither cold nor heated; above: heated');
console.log('PASS enzymes core');
