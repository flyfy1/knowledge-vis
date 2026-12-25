'use strict';
// Checks every calculation the essay and its labs rest on. Run: node history/technology/how-roman-aqueducts-worked/tests/models.cjs
const fs = require('fs'), path = require('path'), M = require('../models.js');
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} vs ${b}`);
const G = 9.81;

/* ── channel flow against a formula that models.js doesn't use ── */
/* Darcy–Weisbach: v = sqrt(8 g R S / f), with the Swamee–Jain friction factor; wall roughness 1 mm stands for plaster */
function darcy(w, d, s, ks) { const r = w * d / (w + 2 * d), D = 4 * r; let v = 0.5; for (let i = 0; i < 60; i++) { const re = v * D / 1.1e-6, f = 0.25 / Math.log10(ks / (3.7 * D) + 5.74 / Math.pow(re, 0.9)) ** 2; v = Math.sqrt(8 * G * r * s / f); } return v; }
for (const w of [0.9, 1.2, 1.5, 1.8]) for (const d of [0.6, 0.8, 1]) for (const s of [7, 25, 33.3, 67]) { const a = M.flow(w, d, s / 1e5, 0.013).v, b = darcy(w, d, s / 1e5, 0.001); near(a / b, 1, 0.12, `Manning against Darcy–Weisbach ${w} ${d} ${s}`); }
/* the planning brief's figures; one agreement (not a test of the formula) with the site sheet's "around 400 l/s" */
near(M.flow(1.2, 1, 1 / 3000, 0.017).day, 58000, 500, 'rough'); near(M.flow(1.2, 1, 1 / 3000, 0.013).day, 76000, 500, 'smooth'); near(M.flow(1.2, 1, 7e-5, 0.013).q * 1000, 400, 10, 'the 7 cm/km stretch agrees with the sheet'); near(M.flow(1.2, 1, 3e-5, 0.013).day, 22700, 100, 'the 3 cm/km stretch'); ok([3e-5, 7e-5].every(s => { const d = M.flow(1.2, 1, s, 0.013).day; return d > 20000 && d < 40000; }), 'with smooth walls both flat stretches fall within the reported range'); near(M.flow(1.2, 1, 7e-5, 0.017).day, 26500, 100, '7 cm/km, rough'); ok(M.flow(1.2, 1, 3e-5, 0.017).day < 20000, '3 cm/km with rough walls falls short'); for (const s of [3e-5, 7e-5]) near(M.flow(1.2, 1.4, s, 0.013).q / M.flow(1.2, 1, s, 0.013).q, 1.5, 0.03, '1.4 m deep: half as much again');
/* the same 400 l/s in every stretch: a slope four times gentler needs deeper water; darcy() agrees */
for (const s of [67, 17, 7, 3]) for (const q of [0.23, 0.4]) { const d = M.depthFor(q, 1.2, s / 1e5, 0.013); near(M.flow(1.2, d, s / 1e5, 0.013).q, q, 1e-6, 'depthFor turns flow round'); near(darcy(1.2, d, s / 1e5, 0.001) * 1.2 * d, q, 0.12 * q, 'depth against Darcy–Weisbach'); } near(M.depthFor(0.4, 1.2, 67e-5, 0.013), 0.42, 0.01, 'steep and shallow'); near(M.depthFor(0.4, 1.2, 7e-5, 0.013), 1, 0.01, 'flat and deep'); ok(M.flow(1.2, 1, 24.8e-5, 0.013).day > 60000, 'the average slope overshoots with the newer fall too');
ok(M.reynolds(M.flow(1.2, 1, 7e-5, 0.013).v, 0.375) > 1e5, 'turbulent'); near(M.flow(1.2, 1, 4e-4, 0.013).v / M.flow(1.2, 1, 1e-4, 0.013).v, 2, 1e-9, 'four times the slope, twice the speed'); ok(M.flow(1.2, 1, 0, 0.013).q === 0 && M.flow(0, 1, 1e-4, 0.013).q === 0, 'nothing flows');

/* ── the budget of fall ── */
ok(M.LEGS.reduce((a, b) => a + b, 0) === 50, '50 km'); near([67, 7, 17, 3].reduce((a, s, i) => a + s * M.LEGS[i] / 100, 0), 13.6, 0.05, 'rounded slopes of figure 2');
for (const T of [17, 12.3]) for (let a = 0; a <= 14; a += 0.5) for (let b = 0; b <= 8; b += 0.5) for (let c = 0; c <= 8; c += 0.5) {
  const q = M.budget(T, a, b, c); near(q.drops.reduce((x, y) => x + y, 0), T, 1e-6, 'the shares add up'); near(q.bridge, 60 - a, 1e-9, 'bridge');
  ok(q.state === (T - a - b - c < -1e-6 ? 'over' : Math.min(...q.drops) <= 1e-9 ? 'stop' : q.cap < 20000 ? 'thin' : 'ok'), `state ${T} ${a} ${b} ${c}`); if (q.state === 'ok' || q.state === 'thin') ok(q.cap > 0 && q.drops.every((d, i) => M.flow(1.2, 1, d / M.LEGS[i] / 1000, 0.013).day >= q.cap - 1e-6), 'the flattest stretch carries least'); }
ok(M.budget(17, 10, 0.7, 2.5).state === 'ok' && M.budget(12.3, 10, 0.7, 2.5).state === 'over', 'the text: the same spending is too much'); near(1 / (0.25 / 12 / 100), 4800, 1e-6, 'Morgan'); near(4800 / 200, 24, 1e-9, 'Gwilt'); near(17 / 50, 0.34, 1e-9, '34 cm');

/* ── the leaning table ── */
for (const s of [7, 25, 100]) for (let km = 1; km <= 10; km++) for (let i = 0; i <= 50; i++) { const e = i * 0.02, q = M.level(km, s, e, false), t = M.level(km, s, e, true); let z = 0; for (let k = 0; k < q.sets; k++) z += e / 1000; near(q.off, z, 1e-9, 'errors added one by one'); near(q.got, q.want - q.off, 1e-12, 'left'); ok(t.off <= e / 1000 + 1e-12, 'turned: one reading at most');
  if (q.state === 'back') ok(q.got < 0, 'back'); if (q.state === 'less') ok(q.got > 0 && q.got < q.want, 'less'); if (q.state === 'true') ok(e === 0, 'true'); near(q.off / q.want, M.level(10, s, e, false).off / M.level(10, s, e, false).want, 0.003 * (e * 100 / s / 6 + 1), 'the share stays the same'); }
ok(M.level(1, 7, 0, false).sets === 167 && ['less', 'flat', 'back'].join() === [0.3, 0.42, 0.6].map(e => M.level(2, 7, e, false).state).join(), 'every message can be reached');

/* the text: half a millimetre a set-up over 1 km. By chance it grows with the root of the number, always one way with the number itself */
{ let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, runs = []; for (let r = 0; r < 4000; r++) { let z = 0; for (let k = 0; k < 167; k++) z += rnd() < 0.5 ? 0.5 : -0.5; runs.push(z * z); } const typical = Math.sqrt(runs.reduce((a, b) => a + b, 0) / runs.length); near(typical, 0.5 * Math.sqrt(167), 0.3, 'by chance'); ok(typical > 6 && typical < 7, '6 or 7 mm'); ok(M.level(1, 7, 0.5, false).off > 0.08 && M.level(1, 7, 0.5, false).off > M.level(1, 7, 0.5, false).want, 'one way: over 80 mm, more than the 70 mm fall'); }

/* ── tunnel, trench or arch ── */
{ const seen = new Set(); for (let z = 80; z <= 125; z++) for (const t of [1, 5, 12, 20]) for (const a of [1, 8, 20]) for (const r of [5, 12, 20, 30]) { const q = M.route(z, t, a, r); near(q.len.tunnel + q.len.trench + q.len.wall + q.len.arch, 4000, 1e-9, 'lengths add up'); near(q.cost, q.len.trench + 2 * q.len.wall + t * q.len.tunnel + a * q.len.arch, 1e-9, 'cost'); if (q.state === 'straight') ok(q.cost < q.about, 'straight'); if (q.state === 'round') ok(q.cost > q.about, 'round'); ok(q.high < 70, 'height of arches'); seen.add(q.state); } ok(seen.size === 3, 'every message'); for (let z = 80; z < 125; z++) ok(M.route(z + 1, 5, 8, 20).len.tunnel <= M.route(z, 5, 8, 20).len.tunnel && M.route(z + 1, 5, 8, 20).len.arch >= M.route(z, 5, 8, 20).len.arch, 'higher: less tunnel, more arch'); }

/* ── the siphon ── */
{ const q = M.siphon(140, 18, -8); near(q.depth, 122, 1e-9, 'Beaunant'); near(q.bar, 12, 0.1, '12 bar'); near(q.split, 1000 * G * 122 * 0.18 / G / 1000, 1e-9, 'pressure × bore'); ok(q.state === 'run' && M.siphon(140, 0, 3).state === 'stop' && M.siphon(40, 0, 0).state === 'even', 'states'); { /* push on a bend: turn the momentum-free force balance out by components */ const F = 1000 * G * 122 * Math.PI * 0.09 ** 2, a = Math.PI / 4, fx = F * (1 - Math.cos(a)), fy = F * Math.sin(a); near(M.bend(122, 45), Math.hypot(fx, fy) / G / 1000, 1e-9, 'bend'); ok(M.bend(122, 45) > 1.9 * M.bend(122, 22.5), 'two gentle bends each take about half'); } near(313.7 - 305.75, 7.95, 1e-9, 'about 8 m'); near(M.siphon(50, 0, -1).bar - M.siphon(40, 0, -1).bar, 0.98, 0.01, 'one bar in 10 m'); }

/* ── Frontinus ── */
ok(M.QUIN === 14018, 'quinariae'); near(M.supply(41.5), 581747, 1, 'Di Fenizio'); near(M.supply(38), 532684, 1, '10 cm of water'); near(M.supply(40), 560720, 1, 'Deming'); near(M.supply(32.8), 459790, 1, 'Taylor'); near(4063 / 14018, 0.29, 0.005, 'outside the city');
near(100 * M.paces.under / M.paces.all, 87, 0.5, 'underground'); ok(M.ROME.length === 8 && M.ROME.every(r => r[2] < r[1]), 'eight'); near(46606 - 36230 - 10176, 200, 1e-9, 'Claudia is 200 short'); ok(M.ROME.slice(2, 5).concat(M.ROME.slice(6)).filter(r => r[0] !== 'julia').every(r => r[2] / r[1] > 0.77 && r[2] / r[1] < 0.92), 'the others: 77 to 91%');

/* ── the crust ── */
for (const w of [0.9, 1.2, 1.8]) for (const s of [7, 25, 33.3, 67]) for (const r of [0.013, 0.017]) { let last = 2; for (let y = 0; y <= 200; y += 5) { const q = M.crust(w, s, y, r); near(q.width, w - 0.004 * y, 1e-9, 'width'); ok(q.left < last && q.day > 0, 'less every year'); last = q.left; ok(q.state === (q.day >= 40000 ? 'over' : q.day >= 20000 ? 'near' : 'under'), 'state'); } near(M.crust(w, s, 0, r).left, 1, 1e-9, 'clean'); }
ok(M.crust(1.2, 33.3, 0, 0.013).state === 'over' && M.crust(1.2, 7, 0, 0.013).state === 'near' && M.crust(1.2, 7, 200, 0.013).left < 0.12, 'what the text says');

/* ── the worked line for Nîmes ── */
{ const R = 1.2 / 3.2, v = R ** (2 / 3) * Math.sqrt(1 / 3000) / 0.013; near(R, 0.375, 1e-12, 'R'); near(R ** (2 / 3), 0.52, 0.001, 'R to the two thirds'); near(Math.sqrt(1 / 3000), 0.0183, 0.0001, 'root of the slope'); near(v, 0.73, 0.001, 'speed'); near(v * 1.2 * 86400, M.flow(1.2, 1, 1 / 3000, 0.013).day, 1, 'a day'); }

/* ── the page ── */
{ const B = require('../bindings.cjs')(M), DIR = path.join(__dirname, '..'), HELD = ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works'];
  ok(Object.values(B).every(v => typeof v === 'string' && v && !/NaN|undefined/.test(v)), 'bindings');
  for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); HELD.forEach(h => ok(!s.includes(h), `${l} links to ${h}`)); ok((s.match(/^## /gm) || []).length === 11, `${l}: eleven chapters`); Object.keys(B).forEach(k => ok(s.includes(`{=${k}}`), `${l}: ${k} unused`)); ok(s.includes('12.27') && s.includes('4,800') && s.includes('14,018') && s.includes('305.75'), `${l}: numbers written by hand`); } }

if (fails.length) console.error(fails.slice(0, 40).map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`); process.exit(fails.length ? 1 : 0);
