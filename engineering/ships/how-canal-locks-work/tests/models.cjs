'use strict';
// Checks every calculation the essay and its labs rest on. Run: node engineering/ships/how-canal-locks-work/tests/models.cjs
const fs = require('fs'), path = require('path'), M = require('../models.js');
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} vs ${b}`);
const G = 9.81;

/* ── the push on a gate: add up thin strips ── */
const strips = (a, b) => { let s = 0; const N = 20000, h = a / N; for (let i = 0; i < N; i++) { const z = (i + 0.5) * h; s += (z - Math.max(0, z - (a - b))) * h; } return s; }; // depth below the higher water, less depth below the lower water
for (const [a, b] of [[10, 4], [26, 17], [5, 5], [16, 4], [8, 0]]) near(M.push(a, b), strips(a, b), 0.01, `push ${a} ${b}`);

/* ── one chamber ── */
for (let lift = 2; lift <= 12; lift++) for (const p of [0, 0.25, 0.5, 0.99, 1]) for (const s of [0, 1400, 4200]) { const q = M.chamber(lift, p, s);
  near(q.draught, s / 1400, 1e-9, 'draught'); ok(q.draught < M.ONE.low, 'she floats clear of the floor'); near(q.through, 1920 * lift * p, 1e-6, 'water through the valve'); near(q.lower, strips(4 + lift * p, 4) * 16, 0.6, 'lower gate'); ok(q.upper >= 0 && q.lower >= 0, 'signs');
  ok((q.state === 'low') === (q.lower === 0), 'the lower gate is free only at the bottom'); ok((q.state === 'high') === (q.upper === 0), 'the upper gate is free only at the top'); }
/* bookkeeping of the upper level: the water in the chamber with a ship floating in it, before and after */
for (const D of [0, 1400, 4200]) { const A = 1920, H = 6, d = 4, lowW = A * d - D, highW = A * (d + H) - D; near(highW - lowW, A * H, 1e-9, 'the filling does not depend on the ship');
  const up = (highW - lowW) + (A * (d + H) - highW); near(up, M.net(A * H, D, true), 1e-9, 'up: she leaves, and as much water comes in'); const down = (A * (d + H) - A * d) - D; near(down, M.net(A * H, D, false), 1e-9, 'down: she comes in and pushes water out'); near(up + down, 2 * A * H, 1e-9, 'both'); }

/* ── the mitre gate, by balancing one leaf ── */
for (let a = 5; a <= 40; a++) for (const h of [1, 6, 15]) { const q = M.mitre(a, h, true), t = a * Math.PI / 180, l = 10 / Math.cos(t), rise = 10 * Math.tan(t), W = q.w * l, N = W * l / 2 / rise; near(N / q.thrust, 1, 1e-9, `moments about the hinge ${a}`);
  const Rx = N - W * Math.sin(t), Ry = W * Math.cos(t); near(Math.hypot(Rx, Ry) / N, 1, 1e-9, 'the wall takes the same push'); near(q.bend, (l / 20) ** 2, 1e-9, 'bending'); near(q.leaf, l, 1e-9, 'leaf'); near(Ry * 2, q.all, 1e-6, 'the two walls carry the whole push'); }
near(M.mitre(18.435, 6, true).thrust / M.mitre(18.435, 6, true).all, 0.8333, 0.001, 'rise 1 in 3'); near(M.mitre(45, 6, true).thrust / M.mitre(45, 6, true).all, 0.5, 1e-9, '45 degrees');
ok(['level', 'wrong', 'flat', 'steep', 'ok'].join() === [M.mitre(20, 0, true), M.mitre(20, 5, false), M.mitre(8, 5, true), M.mitre(35, 5, true), M.mitre(20, 5, true)].map(q => q.state).join(), 'mitre messages');

/* ── filling, stepped through time ── */
for (const H of [2, 5, 9, 25]) for (const a of [10, 30, 60]) for (const tv of [60, 240, 480]) { const q = M.fill(H, a, tv); let h = H, t = 0, t10 = null, vol = 0; const dt = 0.05; while (h > 1e-7 && t < 20000) { const Q = 0.65 * a * Math.min(1, (t + dt / 2) / tv) * Math.sqrt(2 * G * h); if (t10 === null && h <= 0.1) t10 = t; h -= Q * dt / 10200; vol += Q * dt; t += dt; }
  near(t / q.T, 1, 0.01, `time ${H} ${a} ${tv}`); near((t - t10) / q.tail, 1, 0.03, `last 10 cm ${H} ${a} ${tv}`); near(vol / (10200 * H), 1, 0.002, 'volume'); near(q.left(q.T), 0, 1e-9, 'full'); near(M.fill(H, a, 2 * tv).T - q.T, q.slower, 1e-9, 'slower'); near(M.fill(H, a, 2 * tv).pull / q.pull, 0.5, 1e-9, 'half the pull'); near(q.flow(tv / 1000) / (tv / 1000) / (q.start / tv), 1, 0.01, 'first growth of the flow'); ok(q.share > 0 && q.share < 1, 'share'); }
{ const q = M.fill(9, 30, 0.001); near(q.T, 2 * 10200 * 9 / q.start, 0.01, 'twice the time at the first flow'); near(q.share, Math.sqrt(0.1 / 9), 1e-4, 'square root'); }
/* the slope of the surface: sum the forces on slices of water filled from one end */
{ const q = M.fill(9, 30, 240), Ac = 34 * 14, L = 300, N = 3000; let dh = 0; for (let i = 0; i < N; i++) { const x = (i + 0.5) / N; dh += q.start / 240 / Ac * (1 - x) / G * L / N; } near(dh / L, q.slope, 1e-9, 'mean slope'); }

/* ── ch7: layers of the worked example: n basins, each fills one layer; e + e/m from upstream ── */
{ const n = 3, m = 1, e = 9 / (n + 1 + 1 / m); near(e, 1.8, 1e-12, 'layer'); near(n * e, 5.4, 1e-12, 'saved height'); near(n * e / 9, M.basins(n, m).saved, 1e-12, 'share'); }

/* ── the flight ── */
for (let k = 1; k <= 6; k++) for (const g of [1, 2, 3, 6]) { const q = M.flight(k, g); near(q.per, (2 * g - 2 + k) / (2 * g), 1e-9, `chamberfuls ${k} ${g}`); near(q.water, q.per * M.FLIGHT.A * M.FLIGHT.lift / k, 1e-6, 'water'); near(q.against, 2 * q.per / k, 1e-9, 'against one lock taking turns');
  ok({ one: q.against === 1, same: Math.abs(q.against - 1) < 1e-9, more: q.against > 1, less: q.against < 1 }[q.state], `message ${k} ${g}`); ok(q.take.length === 12, 'twelve ships'); }
/* Droitwich Canals table, lock fills per boat: same way, then taking turns */
for (let k = 1; k <= 4; k++) { const a = M.flight(k, 2).per, b = M.flight(k, 6).per; near((3 * b - a) / 2, 1, 1e-9, `${k} steps, all the same way: one fill`); } /* per = 1 + c/g, taken to g without end */ near(M.flight(1, 1).per, 0.5, 1e-9, 'one, turns'); near(M.flight(2, 1).per, 1, 1e-9, 'two, turns'); near(M.flight(3, 1).per, 1.5, 1e-9, 'three, turns'); near(M.flight(4, 1).per, 2, 1e-9, 'four, turns');

/* ── side basins: fill and empty until it settles ── */
for (let k = 0; k <= 6; k++) for (const m of [0.5, 1, 2]) { const q = M.basins(k, m), H = 9, lev = new Array(k).fill(0).map((_, i) => H * (k - i) / (k + 1)); let top = 0, c = 0; // any start; the basins find their own levels
  for (let r = 0; r < 400; r++) { top = 0; for (let i = k - 1; i >= 0; i--) if (lev[i] > c) { const y = (c + m * lev[i]) / (1 + m); lev[i] = y; c = y; } top = H - c; c = H; for (let i = 0; i < k; i++) if (c > lev[i]) { const y = (c + m * lev[i]) / (1 + m); lev[i] = y; c = y; } c = 0; }
  near(1 - top / H, q.saved, 0.004, `saved ${k} ${m}`); near(q.saved, k ? k / (k + 1 + 1 / m) : 0, 1e-12, 'formula'); near(q.use, 90000 * (1 - q.saved), 1e-6, 'use'); near(M.basins(k + 1, m).saved - q.saved, q.more, 1e-12, 'one more'); q.list.forEach((b, i) => ok(b.top <= H && b.bottom >= 0 && b.top - b.bottom > 0 && (!i || b.top < q.list[i - 1].top), 'basins lie one below another')); }
[1 / 3, 0.5, 0.6].forEach((v, i) => near(M.basins(i + 1, 1).saved, v, 1e-12, 'n over n + 2')); near(M.basins(3, 70 / 55).saved, 0.627, 0.001, 'Panama, basins 70 m and chamber 55 m wide');
{ const a = 2 * Math.PI * (5.4864 / 2) ** 2; let h = 8.636, t = 0; while (h > 1e-7) { h -= 0.65 * a * Math.sqrt(2 * G * h) / 10200 * 0.02; t += 0.02; } near(t / 60, M.fill(M.FLIGHT.lift / 3, a, 0.001).T / 60, 0.02, 'Panama filling'); ok(t / 60 > 6.5 && t / 60 < 8, 'near the published 8 minutes'); }
ok(new Set([0, 1, 2, 3, 4, 5, 6].map(k => M.basins(k, 1).state)).size === 3, 'basin messages');

/* ── printed figures ── */
near(M.PAN.transit / M.PAN.gallon / 1e6, 53.4, 0.1, 'million gallons'); near(M.PAN.lake / 1e6, 423, 1, 'lake'); near(M.PAN.mm, 0.48, 0.01, 'mm'); near(M.PAN.transit * 36 / 1e6, 7.27, 0.01, '7 billion litres a day (World Weather Attribution)'); near(M.FLIGHT.lift, 25.9, 0.05, '85 ft'); near(M.PAN.level, 9.9, 0.05, 'chamberful'); near(2 * M.GORGE.total / M.GORGE.steps, 45.2, 1e-9, 'Three Gorges head'); near(237000 / 22.6 / (280 * 34), 1.1, 0.01, 'Three Gorges chamber'); near(M.TANK.water, 7560, 1e-9, 'tank'); near(M.slide(13, 0.02), 0.8, 0.02, 'salt');

/* ── the page ── */
{ const B = require('../bindings.cjs')(M), DIR = path.join(__dirname, '..'), HELD = ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works', 'how-roman-aqueducts-worked'];
  ok(Object.values(B).every(v => typeof v === 'string' && v && !/NaN|undefined/.test(v)), 'bindings');
  for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); HELD.forEach(h => ok(!s.includes(h), `${l} links to ${h}`)); ok((s.match(/^## /gm) || []).length === 11, `${l}: eleven chapters`); Object.keys(B).forEach(k => ok(s.includes(`{=${k}}`), `${l}: ${k} unused`)); ok(['5,609', '56,307', '984', '45.2', '13,951'].every(x => s.includes(x)), `${l}: numbers written by hand`); } }

if (fails.length) console.error(fails.slice(0, 40).map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`); process.exit(fails.length ? 1 : 0);
