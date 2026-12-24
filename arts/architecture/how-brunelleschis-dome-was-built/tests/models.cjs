'use strict';
// Checks every calculation the essay and its labs rest on. Run: node arts/architecture/how-brunelleschis-dome-was-built/tests/models.cjs
const fs = require('fs'), path = require('path'), M = require('../models.js');
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} vs ${b}`);

/* ── the octagon and the pointed fifth ── */
near(M.CORNER, 45.24, 1e-9, 'corner to corner'); near(M.FLATS, 41.8, 0.05, 'side to side'); near(M.ARC, 36.19, 0.01, 'arc = 4/5'); near(M.BRACCIO, 0.58, 0.005, 'braccio');
{ const P = Array.from({ length: 8 }, (_, i) => [22.62 * Math.cos((i + 0.5) * Math.PI / 4), 22.62 * Math.sin((i + 0.5) * Math.PI / 4)]); near(2 * (P[0][0] + P[7][0]) / 2, M.FLATS, 1e-9, 'flats from the corner points'); near(8 * Math.hypot(P[0][0] - P[1][0], P[0][1] - P[1][1]), 138.5, 0.1, 'a ring is over 100 m long'); }
near(M.reach(0), 22.62, 1e-9, 'the arc starts at the corner'); near(M.CORNER / 5, 22.62 - M.OFF, 1e-9, 'centre one part in from the far corner');
for (let z = 0; z <= 32; z += 0.5) { const e = 1e-5, s = (M.reach(z + e) - M.reach(Math.max(0, z - e))) / (z ? 2 * e : e); near(Math.atan(-s) * 180 / Math.PI, M.lean(z), 0.01, `the bed is square to the curve at ${z}`); near(M.heightOf(M.lean(z)), z, 1e-9, 'height and lean agree'); ok(M.reach(z) > 0, 'below the crown'); }
near(M.lean(30 * M.BRACCIO), 29, 0.5, '30 braccia'); near(30 * M.BRACCIO, 17.4, 0.05, '30 braccia in metres'); near(M.heightOf(M.grip(0.6)), 18.6, 0.05, 'height at which 0.6 fails'); near(M.lean(32), 62, 0.5, 'near the top');

/* ── one brick ── */
near(M.grip(0.6), 30.96, 0.01, 'friction angle for 0.6');
for (let mu = 0.3; mu <= 1.001; mu += 0.05) for (let z = 0; z <= 32; z += 0.5) { const a = M.lean(z), b = M.brick(a, mu), slides = Math.sin(a * Math.PI / 180) > mu * Math.cos(a * Math.PI / 180); if (b.state === 'hold') ok(!slides, 'holds'); if (b.state === 'slide') ok(slides, 'slides'); if (b.state === 'edge') ok(Math.abs(a - M.grip(mu)) < 0.5, 'edge'); }

/* ── the ring: the forces on every stone balance ── */
for (let a = 10; a <= 60; a++) for (let k = 0; k <= 24; k++) { const q = M.ring(24, k, a, 0.6), rough = Math.tan(a * Math.PI / 180) <= 0.6; ok(q.state === (!k ? 'empty' : rough ? 'rough' : k === 24 ? 'closed' : 'open'), `ring state ${a} ${k}`); ok(q.loose === (q.state === 'open' ? k : 0), 'loose');
  if (q.state === 'closed') { near(2 * q.squeeze * Math.sin(Math.PI / 24), q.push, 1e-9, 'two neighbours give the push'); const e = a * Math.PI / 180, N = Math.cos(e) + q.push * Math.sin(e), down = Math.sin(e) - q.push * Math.cos(e); near(down, 0.6 * N, 1e-9, 'friction and push hold the stone'); } }

/* ── uprights ── */
for (const u of [0, 8, 16, 32]) { let worst = 0; for (let k = 0; k <= 96; k++) { const q = M.course(u, k); worst = Math.max(worst, q.loose); ok(q.piece === (u ? 96 / u : 96) && q.loose < q.piece, 'loose is less than a piece'); ok(q.state === (!k ? 'start' : u ? (q.loose ? 'part' : 'shut') : k < 96 ? 'bare' : 'ring'), 'course state'); if (q.state === 'bare') ok(q.loose === k, 'everything waits'); if (q.state === 'part') ok(q.piece - q.loose > 0, 'to go'); } ok(worst === M.course(u, 0).most, `most waiting for ${u}`); }
near(M.course(8, 0).thrust / M.course(16, 0).thrust, 4, 1e-9, 'twice the length, four times the push'); ok(M.course(0, 95).loose === 95, '95 wait'); ok(M.course(0, 96).thrust === null && M.course(8, 0).thrust > M.course(16, 0).thrust && M.course(16, 0).thrust > M.course(32, 0).thrust, 'closer uprights, smaller push');

/* ── the half-sphere: closed form against equilibrium ── */
near(M.TURN, 51.83, 0.01, 'hoop force changes sign'); near(M.hoop(M.TURN), 0, 1e-9, 'zero there'); near(M.hoop(90), 1, 1e-9, 'rim'); near(M.hoop(0), -0.5, 1e-9, 'top');
for (let a = 20; a <= 90; a++) { const e = a * Math.PI / 180, weight = 2 * Math.PI * (1 - Math.cos(e)); near(M.down(a) * Math.sin(e) * 2 * Math.PI * Math.sin(e), weight, 1e-9, 'the push down the curve carries the cap'); near(M.hoop(a) - M.down(a), -Math.cos(e), 1e-9, 'balance square to the shell'); ok((M.hoop(a) > 0) === (a > 51.83), 'sign'); }

/* ── the hoist ── */
for (const d of ['thick', 'mid', 'thin']) for (let kg = 100; kg <= 2000; kg += 50) for (let l = 10; l <= 60; l += 5) { const q = M.hoist(d, kg, l / 100); near(q.need * M.HOIST.walk * q.time / q.put, 1, 1e-9, 'pull × way = work put in'); near(q.out / q.put, 1 - l / 100, 1e-9, 'loss'); ok(q.can === (kg <= q.most + 1e-9), 'limit'); const f = M.fits(kg, l / 100); if (f.length && !q.can) ok(f.includes('thin') && d !== 'thin', 'a thinner drum will do'); if (q.can && d !== 'thin') ok(M.hoist('thin', kg, l / 100).need < q.need && M.hoist('thin', kg, l / 100).time > q.time, 'thinner is easier and slower'); }
ok(M.fits(2000, 0.6).length === 0 && M.fits(1000, 0.35).join() === 'thin' && M.fits(400, 0.35).length === 3, 'every message can be reached');

/* ── the page ── */
{ const B = require('../bindings.cjs')(M), DIR = path.join(__dirname, '..'), HELD = ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works'];
  ok(Object.values(B).every(v => typeof v === 'string' && v && !/NaN|undefined/.test(v)), 'bindings');
  for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); HELD.forEach(h => ok(!s.includes(h), `${l} links to ${h}`)); ok((s.match(/^## /gm) || []).length === 11, `${l}: eleven chapters`); ok(s.includes('51.8°') && s.includes('41.8') && s.includes('45.2'), `${l}: numbers written by hand`); } }

if (fails.length) console.error(fails.slice(0, 40).map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`); process.exit(fails.length ? 1 : 0);
