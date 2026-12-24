#!/usr/bin/env node
'use strict';
// Orbital boxes, exceptions and Zeff on this page. node tests/core.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8'), i = src.indexOf('const MODEL={'), j = src.indexOf('\n};', i);
const M = new Function(src.slice(i, j + 3) + ';return MODEL')();
const box = s => M.boxes(M.bySym(s)[1]);
assert.deepEqual(box('N').p, [1, 1, 1]); assert.deepEqual(box('O').p, [2, 1, 1]); assert.equal(box('O').last, 1); assert.deepEqual([box('Be').s, box('Be').np], [2, 0]); assert.deepEqual([box('Ga').np, box('Ga').last], [1, 1]); assert.equal(box('Kr').last, 3);
for (const p of [2, 3, 4]) { const els = M.period(p); assert.equal(els.length, 8); els.forEach((e, k) => { if (k) assert.equal(e[6] < els[k - 1][6], ['whyNewP', 'whyPair'].includes(M.whyIE(e)), 'dip at ' + e[0]); }); }
for (const [s, z] of [['Na', '2.2'], ['K', '2.2'], ['Al', '3.5'], ['Ga', '5.0'], ['Cl', '6.1']]) assert.equal(M.zeff(M.bySym(s)[1]).toFixed(1), z);
// every exception that the questions can show has a reason that fits it
let n = 0; for (const a of M.EL) for (const b of M.EL) for (const p of [0, 1, 2]) { if (a[1] >= b[1] || M.col(a, p) === null || M.col(b, p) === null || M.col(a, p) === M.col(b, p) || M.followsTrend(a, b, p) !== false) continue; n++;
  if (a[2] === b[2]) { const w = M.whyEx(a, b, p), g = b[3]; assert.ok(p === 1 ? (w === 'exP' ? g === 13 && a[3] === 2 : g === 16 && a[3] === 15) : p === 0 && (g === 18 || Math.abs(a[4] - b[4]) === 1), a[0] + b[0] + p); }
  else assert.ok(b[2] === 4 && a[2] === 3 && [13, 14, 15].includes(b[3]) && M.zeff(b[1]) > M.zeff(a[1]) + 1, a[0] + b[0] + p); }
assert.ok(n > 8); console.log('PASS periodic-trends core (' + n + ' exceptions explained)');
