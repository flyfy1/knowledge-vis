'use strict';
// Checks every calculation the essay and its labs rest on. Run: node engineering/structures/why-the-tower-of-pisa-leans/tests/models.cjs
const fs = require('fs'), path = require('path'), M = require('../models.js');
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} vs ${b}`);
const rad = a => a * Math.PI / 180;

/* ── the block, against direct integration of a straight-line pressure over the ring ── */
near(M.AREA, 285, 1.5, 'contact area as in the paper of 2019'); near(M.AVG, 500, 6, 'mean pressure as in the paper of 2009'); near(M.TIP, rad(1) && Math.atan(9.8 / 22.6) / rad(1), 1e-9, 'tip');
{ const p = M.press(327); let force = 0, mom = 0; const N = 800, d = M.D / N; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = -M.R + (i + 0.5) * d, y = -M.R + (j + 0.5) * d, r = Math.hypot(x, y); if (r > M.R || r < M.DI / 2) continue; const q = M.AVG + (p.low - M.AVG) * x / M.R; force += q * d * d; mom += q * x * d * d; }
  near(force / 1000, M.W, 0.5, 'pressure carries the weight'); near(mom / 1000, 327, 2, 'pressure carries the moment'); }
near(M.rest(M.LIFT).high, 0, 1e-6, 'north edge at zero'); ok(M.LIFT < M.TIP, 'lifts long before it tips');
for (let a = 0; a <= 30; a += 0.1) { const q = M.rest(a); ok(q.state === (a >= M.TIP ? 'fall' : a >= M.LIFT ? 'lift' : 'both'), 'block state'); ok((q.state === 'both') === (q.high > 0), 'pressing means a positive pressure'); if (q.state === 'lift') ok(22.6 * Math.sin(rad(a)) < 9.8 + 1e-6 || a > 23, 'still over the base'); }

/* ── springy ground: the sum of rounds, counted one by one ── */
near(M.hold(2.85, 1), 1.12, 0.005, 'half-space ratio as published'); near(Math.PI * M.D ** 4 / 64 * 0.157 / (M.W * M.H), 0.36, 0.006, 'separate springs as published');
for (let s = 0.4; s <= 1.3; s += 0.01) for (let E = 1; E <= 6; E += 0.25) { const q = M.lean(E, s, 0.1); let sum = 0, a = 0.1; for (let i = 0; i < 400000 && a > 1e-12 && a < 1e6; i++) { sum += a; a *= q.r; } if (q.state === 'run') ok(q.r >= 1 && sum > 100, 'runs away'); else { near(sum / q.end, 1, 1e-3, 'rounds add up'); ok((q.state === 'grow') === (q.end > 0.2), 'grow means more than double'); } ok((s < q.top) === (q.fs > 1), 'tallest height is the limit'); }

/* ── build and wait ── */
{ const a = M.build(M.NONSTOP, 30), b = M.build(M.REAL, 30), c = M.build(M.HALF, 30); ok(a.gone && a.n === 5, 'no pauses: fails soon after the load of 1178'); ok(b.state === 'done' && Math.abs(b.year - 1370) < 1, 'real dates stand'); ok(c.gone && c.n === 8, 'first pause only: fails at the top'); ok(M.build([], 30).state === 'start', 'start'); }
{ const q = M.build([M.up(1), M.wait(30)], 30), goal = 100 + 0.42 * 25; near(q.s, goal + (100 - goal) * Math.exp(-1), 1e-6, 'one hardening time leaves 1/e'); }
for (let t = 10; t <= 100; t += 5) for (const list of [M.NONSTOP, M.REAL, M.HALF]) for (let k = 0; k <= list.length; k++) { const q = M.build(list.slice(0, k), t); ok(q.gone === (q.load > q.s), 'fails exactly when gold passes blue'); if (q.state === 'wait' || q.state === 'ok') { const next = M.build(list.slice(0, k).concat({ up: true, dt: 1e-6 }), t); ok(next.gone === (q.state === 'wait'), 'the sentence about the next part is right'); } }

/* ── the bent shaft ── */
near(M.shaft(5.5, 1.6, false).top, 54.5 * Math.sin(rad(5.5)), 1e-9, 'straight shaft'); near(M.shaft(5.5, 1.6, true).high, 3.9, 1e-9, 'bell chamber'); ok(M.shaft(1.6, 1.6, true).state === 'plumb' && M.shaft(1, 1.6, true).state === 'back' && M.shaft(5.5, 1.6, true).state === 'bent' && M.shaft(5.5, 1.6, false).state === 'line', 'shaft states');
for (let b = 0; b <= 6; b += 0.1) for (let c = 0; c <= 4; c += 0.1) { const q = M.shaft(b, c, true); if (q.state === 'bent') ok(q.high > 0 && q.top <= q.straight + 1e-9, 'bent: less offset'); if (q.state === 'back') ok(q.high < 0, 'back: north'); }

/* ── soil extraction ── */
near(M.resp(5), 0, 1e-9, 'nothing on the line'); for (let x = 2; x <= 13.9; x += 0.1) ok((M.resp(x) >= -1e-9) === (x >= 5 - 1e-9), 'sign changes at the line');
near(7 * (0.14 * M.resp(9.3) + 0.86 * M.resp(11.3)), 130, 25, 'trial digging, roughly'); /* 69% below the foundation as in the paper of 2003; the one of 2022 has 30%, and the page says so */ near(38 * (0.69 * M.resp(8.8) + 0.31 * M.resp(11.3)), 1670, 80, 'full digging, roughly');
for (let x = 2; x <= 13.5; x += 0.1) { let xs = [], q; do { xs = xs.concat(x); q = M.dig(xs); near(q.turned, xs.length * 5 * M.resp(x), 1e-6, 'adds up'); near(q.lean, 5.5 - q.turned / 3600, 1e-9, 'lean'); } while (q.state !== 'done' && q.state !== 'lost' && xs.length < 60); ok(q.state === 'done' ? q.turned >= 1800 : q.state === 'lost' ? q.turned <= -360 : true, 'end states'); }

/* ── numbers printed in the text ── */
near(5.5 - 1997 / 3600, 4.945, 0.001, 'base in June 2026'); near(1800 / 3600 * rad(1) * M.D * 100, 17, 0.2, 'north edge against south edge, cm'); near(141.8e6 / 9.81 / 1000, 14450, 60, 'tonnes'); near(6 / 3600 * rad(1) * 54500, 1.6, 0.1, '6 arcsec a year at the top, mm'); near(1.5 / 3600 * rad(1) * 56000, 0.41, 0.01, '1.5 arcsec at the top, mm'); near(29 * 2.54, 74, 0.5, 'roof limit, cm'); near(0.25 * 25.4, 6, 0.5, 'settlement limit, mm');
ok(M.fmt(-0.001, 1) === '0.0' && M.fmt(1997) === '1,997' && M.fmt(-45) === '−45', 'number format');

/* ── content: both languages carry the same keys, bindings and links ── */
{ const D = path.join(__dirname, '..'), zh = fs.readFileSync(path.join(D, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(D, 'content.en.md'), 'utf8'), reg = JSON.parse(fs.readFileSync(path.join(D, 'REGISTRY.json'), 'utf8')), all = (s, r) => (s.match(r) || []).join(' ');
  for (const [r, m] of [[/\{=[\w.]+\}/g, 'bindings'], [/\[\[[^|\]]+/g, 'links'], [/^[\w.]+(?=: )/gm, 'keys'], [/href="[^"]+"/g, 'sources'], [/class="tag \w+"/g, 'marks'], [/\{#\w+/g, 'anchors']]) ok(all(zh, r) === all(en, r), `${m} differ between zh and en`);
  const used = [...zh.matchAll(/\{=([\w.]+)\}/g)].map(x => x[1]), have = Object.keys(require('../bindings.cjs')(M)); for (const k of have) ok(used.includes(k), 'unused binding ' + k); for (const k of used) ok(have.includes(k), 'missing binding ' + k);
  for (const [l, s] of [['zh', zh], ['en', en]]) { ok(s.includes('# ' + reg.title[l] + ' {#hero}'), 'title ' + l); ok(s.includes('desc: ' + reg.desc[l]), 'desc ' + l); }
  ok(!/[\u4e00-\u9fff]/.test(en), 'no Chinese in the English text'); for (const x of ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works']) ok(!zh.includes(x) && !en.includes(x), 'held page linked: ' + x); }

if (fails.length) { console.error([...new Set(fails)].slice(0, 30).map(f => 'FAIL ' + f).join('\n')); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
