'use strict';
// node philosophy/reasoning/are-we-living-in-a-simulation/tests/models.cjs
// Checks each model by an independent route and against published figures, then pins the numbers printed in the prose.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const M = require(path.join(D, 'models.js')), B = require(path.join(D, 'bindings.cjs'))(M);
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, want ${b} ± ${tol}`);

/* 1. The formula, by counting whole civilizations */
for (const [p, q, N] of [[0.1, 0.1, 1000], [0.5, 0.2, 7], [1, 1, 1], [0.05, 0.4, 50]]) { let sim = 0, all = 0; for (let i = 0; i < 1000; i++) { all++; if (i < 1000 * p * q) { sim += N; all += N; } } near(M.share(p * q, N), sim / all, 1e-9, `share ${p},${q},${N}`); }
near(M.share(0.1, 1), 1 / 11, 1e-12, 'f·N = 0.1: 9%'); near(M.share(0.01, 1000), 10 / 11, 1e-12, 'f·N = 10: 91%');
{ // from `enough` on, no choice of the two shares escapes all three; just below it, one does
  const v = []; for (let e = -6; e <= 0; e += 0.05) v.push(10 ** e); v.push(0, 0.01);
  for (const a of v) for (const b of v) { const r = M.three(a, b, M.enough * 1.0001); ok(r.p1 || r.p2 || r.p3, `escape at ${a},${b}`); }
  const r = M.three(0.01, 0.01, M.enough * 0.99); ok(!r.p1 && !r.p2 && !r.p3, 'below the limit all three can fail'); }

/* 2. Unequal worlds: head count, and the two examples printed in the 2011 paper */
for (const [f, N, r] of [[0.01, 1000, 10], [0.5, 3, 200], [1, 5, 50], [0.2, 1000, 1]]) { let sim = 0, all = 0; for (let i = 0; i < 1000; i++) { if (i < 1000 * f) { sim += N; all += N + 1; } else all += r; } near(M.unequal(f, N, r).sim, sim / all, 1e-9, `unequal ${f},${N},${r}`); }
for (const N of [1, 10, 1000]) { const q = M.unequal(0.5, N, 3); near(q.sim, N / (N + 4), 1e-12, '2011: N/(N+4)'); near(q.formula, N / (N + 2), 1e-12, '2011: N/(N+2)'); }
for (const N of [10, 1000]) near(1 - M.unequal(0.99, N, 99 * (99 * N - 1)).sim, 0.99, 1e-9, '2011: 99% live unsimulated lives');
for (const f of [0.001, 0.3]) near(M.unequal(f, 500, 1).sim, M.share(f, 500), 1e-12, 'equal worlds give the old formula');

/* 3. The average over f, by a fine sum; Kipping's limit */
for (const [a, e] of [[2, 3], [6, 6], [9, 1], [1, 12]]) { let s = 0; const K = 20000; for (let i = 0; i < K; i++) s += M.share(10 ** (-a * (i + 0.5) / K), 10 ** e); near(M.average(0, a, e).mean, s / K, 1e-6, `average ${a},${e}`); }
for (let b = 0; b <= 1; b += 0.05) for (let a = 0; a <= 9; a++) { let last = -1; for (let e = 0; e <= 12; e++) { const v = M.average(b, a, e).all; ok(v <= 1 - b + 1e-12 && v >= last - 1e-12, 'never above the ceiling, never falling'); last = v; } }
near(M.average(0.5, 0, 12).all, 0.5, 1e-9, 'Kipping 2020: tends to 50%'); ok(M.average(0.5, 0, 12).all < 0.5, 'and stays below');

/* 4. Sleeping Beauty: long run */
for (const k of [1, 2, 5, 10]) { let h = 0, w = 0; for (let s = 1; s <= 400; s++) { const r = M.beauty(k, 1000, s); h += r.heads; w += r.wakings; ok(r.heads + r.tails === 1000 && r.wakings === r.heads + k * r.tails, 'counts'); } near(h / 400000, 0.5, 0.004, 'heads by toss'); near(h / w, M.byWaking(k), 0.004, `heads by waking ${k}`); }
near(M.byWaking(2), 1 / 3, 1e-12, 'Elga: a third');

/* 5. Operations */
for (const [e, printed] of [[14, 33], [17, 36]]) { const exact = 100n * 10n ** 9n * 50n * 30n * 10n ** 6n * 10n ** BigInt(e); near(M.ops(10 ** e) / Number(exact), 1, 1e-12, 'the factors in the 2003 footnote'); ok(exact === 15n * 10n ** BigInt(printed), 'exactly fifteen times the total it prints'); }
ok(M.ops(1e17) / M.PLANET < 0.1, 'the planet needs less than a blink');
for (const r of [1e14, 1e16]) { const q = M.runs(r, M.PLANET, 1e-6); near(q.time * M.PLANET * 1e-6 / q.ops, 1, 1e-12, 'time'); near(q.perYear * q.time, M.YEAR, 1, 'runs a year'); }

/* 6. The grid: against a direct finite difference on a plane wave, and the small-wave series */
for (const x of [0.3, 1, 2]) for (const a of [0, 0.4, Math.PI / 4]) for (const better of [false, true]) {
  const wave = q => { const c = j => Math.cos(q * j); return better ? (30 - 32 * c(1) + 2 * c(2)) / 12 : 2 - 2 * c(1); };   // −second difference of e^{iqj}, 3 and 5 points
  near(M.onGrid(x, a, better) ** 2, wave(x * Math.cos(a)) + wave(x * Math.sin(a)), 1e-12, `grid ${x},${a},${better}`); }
for (const better of [false, true]) { const u = M.off(0.01999, better), v = M.off(0.02001, better); near(u.side / v.side, 1, 0.01, 'series joins'); near(u.diag / v.diag, 1, 0.01, 'series joins'); }
near(M.spacing(1) / 1e-27, 2, 0.1, 'Beane 2012: about 10⁻¹² fm at 10¹¹ GeV');

/* 7. The glider: back in shape after four steps, one square on */
{ let g = M.GLIDER; for (let i = 0; i < 4; i++) { g = M.life(g); ok(g.length === 5, 'five cells'); } const key = c => c.map(p => p.join()).sort().join(' '); ok(key(g) === key(M.GLIDER.map(([x, y]) => [x + 1, y + 1])), 'glider'); }

/* 8. The numbers printed in the prose */
const want = { 'ch2.f': '1%', 'ch2.s1': '91%', 'ch2.s2': '50%', 'ch2.s3': '50%', 'ch2.enough': '990,000', 'ch5.lo': '1.5 × 10³⁴', 'ch5.hi': '1.5 × 10³⁷', 'ch5.top': '2.2 × 10⁸' };
for (const k of Object.keys(want)) ok(B[k] === want[k], `prose ${k}: ${B[k]}, want ${want[k]}`); ok(Object.keys(want).length === Object.keys(B).length, 'every bound number is pinned');
for (const [v, s] of [[0, '0'], [1, '100'], [0.99999, '> 99.99'], [0.999, '99.9'], [0.00999999999999, '1'], [0.001, '0.1'], [0.0001, '0.01'], [0.99, '99'], [0.995, '99.5'], [0.00001, '10⁻³'], [0.5, '50']]) ok(M.pc(v) === s, `percent ${v}: ${M.pc(v)}`);

/* 9. Nothing is sent; no link to a held page; page.json has no status before registration */
{ const app = fs.readFileSync(path.join(D, 'app.js'), 'utf8'); ok(!/geolocation|fetch\(|XMLHttpRequest|sendBeacon/.test(app), 'app.js sends nothing');
  for (const l of ['zh', 'en']) ok(!/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works|is-time-travel-possible/.test(fs.readFileSync(path.join(D, `content.${l}.md`), 'utf8')), `${l}: no held page`);
  const s = JSON.parse(fs.readFileSync(path.join(D, 'page.json'), 'utf8')).status; ok(s === undefined || s === 'live', 'page.json: no status until registration'); }

if (bad.length) { console.error(bad.slice(0, 40).map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
