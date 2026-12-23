#!/usr/bin/env node
'use strict';
// The landform map of step 2: every sentence of its readouts, checked on the model. node tests/landforms.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const M = require('../landforms.js'), B = M.hillB, F = M.features(), at = k => B(...F[k].at);
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const cut = (l, k = 400) => M.profile(B, l[0], l[1], k).map(p => p.h), mid = a => a[a.length / 2 | 0];
ok(Math.round(at('peak')) === 199, 'summit 199 m: ' + at('peak'));
for (const L of [140, 160, 180]) ok(M.contour(M.grid(B, 120), L).length > 0, 'ring at ' + L);
// saddle: lowest along the summit line, highest across it; 80 m does not cross it, 60 m passes below it
ok(at('saddle') > 60 && at('saddle') < 80, 'saddle ' + at('saddle'));
ok(Math.min(...cut(F.saddle.cut).slice(80, 321)) >= mid(cut(F.saddle.cut)) - 1e-6, 'saddle is the low point along');
ok(Math.max(...cut(F.saddle.cross).slice(120, 281)) <= mid(cut(F.saddle.cross)) + 1e-6, 'saddle is the high point across');
// ridge: high in the middle, rising to the north-east; valley: low in the middle, falling to the south
ok(mid(cut(F.ridge.cut)) > cut(F.ridge.cut)[0] && mid(cut(F.ridge.cut)) > cut(F.ridge.cut)[400], 'ridge profile');
ok(mid(cut(F.valley.cut)) < cut(F.valley.cut)[0] && mid(cut(F.valley.cut)) < cut(F.valley.cut)[400], 'valley profile');
const along = (k, s) => { const a = F[k].axis, u = [a[1][0] - a[0][0], a[1][1] - a[0][1]], L = Math.hypot(...u); return B(F[k].at[0] + u[0] / L * s, F[k].at[1] + u[1] / L * s); };
for (let s = -0.1; s < 0.09; s += 0.02) { ok(along('ridge', s) > along('ridge', s + 0.02), 'the ridge climbs to the north-east'); ok(along('valley', s) > along('valley', s + 0.02), 'the valley falls to the south'); }
// basin: floor below 60 m inside a rim of at least 74 m, so the 60 m line is there twice
ok(Math.round(at('basin')) === 55 && Math.floor(M.basinRim()) === 74, 'basin floor and rim');
let c = 0; const row = cut(F.basin.cut, 720); for (let k = 1; k < row.length; k++) if ((row[k - 1] - 60) * (row[k] - 60) < 0) c++;
ok(c === 4, '60 m is crossed four times');
const src = l => fs.readFileSync(path.join(__dirname, '..', `content.${l}.md`), 'utf8');
for (const l of ['zh', 'en']) for (const k of ['rdPeak', 'rdRidge', 'rdValley', 'rdSaddle', 'rdBasin', 'lfMap']) ok(new RegExp('^' + k + ': ', 'm').test(src(l)), l + ' ' + k);
console.log(`PASS landforms: ${n} checks`);
