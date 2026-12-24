#!/usr/bin/env node
'use strict';
// Bond model, the price table and the worked example. node tests/core.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const { pv, bondPV, ytm, duration, verdict } = require('../app.js'), r2 = v => Math.round(v * 100) / 100, near = (a, b, e = 0.005) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);
for (let r = 1; r <= 12; r++) for (const n of [2, 5, 10]) near(ytm(bondPV(50, n, 1000, r / 100), 50, n, 1000) * 100, r, 1e-9);
for (let p = 780; p < 1240; p += 5) assert.ok(ytm(p, 50, 5, 1000) > ytm(p + 5, 50, 5, 1000), 'dearer means a lower yield');
for (let r = 1; r <= 10; r++) { const fair = bondPV(50, 5, 1000, r / 100); assert.ok(fair >= 780 && fair <= 1240); assert.equal(verdict(ytm(fair, 50, 5, 1000), r / 100), 'askSame'); assert.equal(verdict(ytm(fair - 5, 50, 5, 1000), r / 100), 'askCheap'); assert.equal(verdict(ytm(fair + 5, 50, 5, 1000), r / 100), 'askDear'); }
[46.30, 42.87, 39.69, 36.75].forEach((v, i) => near(r2(pv(50, 0.08, i + 1)), v)); near(r2(pv(1050, 0.08, 5)), 714.61);
const table = { 3: [1038.27, 1091.59, 1170.60], 5: [1000, 1000, 1000], 6: [981.67, 957.88, 926.40], 8: [946.50, 880.22, 798.70] };
for (const r in table) [2, 5, 10].forEach((n, i) => near(bondPV(50, n, 1000, r / 100), table[r][i], 0.0051));
near(1000 - bondPV(50, 10, 1000, 0.06), 73.60); near(bondPV(50, 10, 1000, 0.04) - 1000, 81.11); near(50 / 880.22 * 100, 5.7, 0.05);
for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(__dirname, `../content.${l}.md`), 'utf8'); for (const v of ['73.60', '81.11', '880.22', '714.61']) assert.ok(s.includes(v), l + ' ' + v); }
// duration: zero coupon waits the full term, coupons shorten it, and it predicts small changes
for (const n of [1, 5, 10, 30]) near(duration(0, n, 1000, 0.05), n, 1e-9);
for (let c = 0; c < 10; c++) assert.ok(duration(c * 10, 10, 1000, 0.05) > duration(c * 10 + 10, 10, 1000, 0.05));
for (const [c, n, r] of [[50, 10, 0.05], [30, 25, 0.03], [80, 4, 0.09]]) near((bondPV(c, n, 1000, r + 1e-5) / bondPV(c, n, 1000, r) - 1) / 1e-5, -duration(c, n, 1000, r) / (1 + r), 0.01);
for (let r = 1; r <= 10; r++) near(1000 - bondPV(50, 5, 1000, r / 100), bondPV((r - 5) * 10, 5, 0, r / 100), 1e-9); // the discount is the missing coupons
near(1000 - bondPV(50, 5, 1000, 0.08), 119.78);
console.log('PASS interest-rates-bonds core');
