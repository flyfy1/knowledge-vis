'use strict';
// Checks the page's models against published tables and separate calculations written here, then every {=…} prose number,
// the numbers typed in the prose, the conditions of the result sentences, copy parity and REGISTRY.json.
// Run: node food/cooking/why-popcorn-pops/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const W = M.WU;

/* steam curve: the two values printed in Wu & Schwartzberg 1992, boiling at 1 atm, the pressure cooker of the live page,
   and the slope against Clausius–Clapeyron with the enthalpy and volume of steam at 180 °C (2,014 kJ/kg, 0.194 m³/kg) */
near('1.0021 MPa at 180 °C', M.psat(180), 10.021, 0.02); near('931 kPa at 177 °C (printed as 135 psia)', M.psat(177), 9.31, 0.06);
near('1 atm at 100 °C', M.psat(100), 1.01325, 0.002); near('pressure cooker, about 1 bar extra at 120 °C', M.psat(120) - M.ATM, 1, 0.05);
near('slope at 180 °C', (M.psat(180.1) - M.psat(179.9)) / 0.2 * 1e5, 2014e3 / (453.15 * (0.194 - 0.001127)), 300);
ok('last 10 degrees add about twice the climb from 20 to 100 °C', Math.abs((M.psat(180) - M.psat(170)) / (M.psat(100) - M.psat(20)) - 2.1) < 0.1);

/* moisture bases, and the water a kernel loses */
for (const m of [7.61, 13.77, 16.69, 21.89, 28.17]) near('dry → wet → dry', M.toDry(M.toWet(m)), m, 1e-9);
for (const q of W.water) { near(`water adds up, ${q.m0}%`, q.before + q.pop + q.left, q.m0, 0.02); const s = q.before / q.m0; ok('lost before the pop 16–24 %', s > 0.155 && s < 0.24, s); }

/* ch2: water-binding curve against the five published points; bursting solved independently by stepping */
for (const q of W.water) near(`share of the pure-water pressure at ${q.left}%`, M.share(q.left), q.a, 0.026);
for (const wet of [10, 13, 14, 17]) for (const hold of [3, 7, 10]) { let T = 60; while ((1 - Math.exp(-0.825 * 100 * wet / (100 - wet) / 6.02)) * M.psat(T) - 1.01325 < hold) T += 0.01; near(`burst ${wet}% ${hold} bar`, M.kernel({ wet, hold }).burst, T, 0.011); }
{ const fit = M.kernel({ T: W.pop[1].T, wet: M.toWet(W.pop[1].m) }).across; for (const r of W.pop) near(`limit ${fit.toFixed(2)} bar, popping at ${r.m}% dry basis`, M.kernel({ wet: M.toWet(r.m), hold: fit }).burst, r.T, 2.5); }
for (let T = 20; T <= 200; T++) for (const hold of [3, 7, 10]) { const k = M.kernel({ T, wet: 14, hold }); ok('burst sentence only past the burst', (k.load >= 1) === (T >= k.burst), T); ok('kernel below pure water', k.P < k.pure); }

/* ch3: spread and counts */
near('oven set, 34 % at 170', M.batch({ T: 170, set: 'oven' }).share, 0.34, 1e-6); near('oven set, 96 % at 180', M.batch({ T: 180, set: 'oven' }).share, 0.96, 1e-6);
near('planner: middle 171.9', M.SETS.oven.mu, 171.9, 0.05); near('planner: spread 4.6', M.SETS.oven.sd, 4.6, 0.05);
near('average of the five rows', W.pop.reduce((s, r) => s + r.T, 0) / 5, W.all.T, 0.05);
{ let area = 0; for (let i = 0; i < 90000; i++) area += Math.exp(-((-8 + (i + 0.5) * 1e-4) ** 2) / 2) * 1e-4 / Math.sqrt(2 * Math.PI); near('normal curve by summation', M.cdf(1), area, 1e-6); }
for (const set of ['air', 'oven']) { let last = -1; for (let T = 150; T <= 210; T++) { const b = M.batch({ T, set }); ok('count never falls', b.popped >= last); last = b.popped; ok('count follows the curve', Math.abs(b.popped - 100 * b.share) <= 6, `${set} ${T}: ${b.popped} vs ${100 * b.share}`); } ok('all popped at 210', last === 100, last); }
ok('about a third against nearly all at 180', M.batch({ T: 180 }).popped === 35 && M.batch({ T: 180, set: 'oven' }).popped === 97);
ok('most within 8 degrees', M.cdf(8 / 7.7) - M.cdf(-8 / 7.7) > 0.69);

/* ch4: the foam. Steam volume against the ideal gas; the published ratio comes back when `need` stays */
near('1,673 ml per g within 2 % of an ideal gas', 8.314462 / 0.018015 * 373.15 / 101325 * 1000 / M.V100, 1, 0.02);
for (let row = 0; row < 5; row++) { const p = M.puff({ row }); near('the needed share gives the measured size', M.puff({ row, keep: p.need }).ratio, W.water[row].ratio, 1e-9); ok('more than enough steam', p.need < 0.12, p.need); near('nothing kept, no growth', M.puff({ row, keep: 0 }).ratio, 1, 1e-12); near('30 times less air, 30 times the steam', (M.puff({ row, keep: 0.1, out: 1 / 30 }).ratio - 1) / (M.puff({ row, keep: 0.1 }).ratio - 1), 30, 1e-9); }
near('adiabatic stretch 10 bar to 1, planner 5.9', M.stretch(10, 1), 5.88, 0.02);
{ let V = 1, P = 8; for (let i = 0; P > M.ATM; i++) { const dV = V * 1e-5; P -= 1.3 * P * dV / V; V += dV; } near('stretch by small steps', M.stretch(8), V, 0.01); }

/* ch2: the paper's own share before the burst. Second route: steam tables at 180 °C (0.7 MPa: 284.7 ml/g, ideal gas times 0.953) instead of the fit */
{ const T6 = [[13.77, 9.28, 1.93, 76.6, 102, 36.89], [16.69, 11.06, 2.83, 62.7, 83.6, 42.37], [21.89, 12.51, 5.22, 41.9, 55.9, 47.84], [28.17, 15.02, 6.47, 44.9, 59.9, 58.84]], a = T6.map(([m0, dw, m2, va, ea, eb]) => { const V0 = (va + (m2 - m0) / 100) / (ea - 1), grown = V0 * (eb - 1) - (m2 - m0) / 100; return 461.52 * 453.15 * 0.953 / (grown / (dw / 100) * 1e-3) / 1.0021e6; });
  a.forEach((x, i) => near('share before the burst, row ' + (i + 1), M.implied(i + 1), x, 0.012)); near('lowest share', +B['ch2.alo'] / 100, Math.min(...a), 0.012); near('highest share', +B['ch2.ahi'] / 100, Math.max(...a), 0.012);
  ok('the gold line is higher than the paper at every row', a.every(x => x < M.kernel({ wet: 14 }).a - 0.1)); for (const [k, x] of [['ch2.tlo', Math.max(...a)], ['ch2.thi', Math.min(...a)]]) { let t = 150; while (x * M.psat(t) < 7 + 1.01325) t += 0.01; near(k, +B[k], t, 1); ok('a few degrees from 183.5', Math.abs(t - 183.5) < 5, t); } }
near('hull estimate of 2015: 2 × 10 MPa × 160 µm / 3.1 mm', 2 * 10e6 * 160e-6 / 3.1e-3 / 1e5, 10, 0.5); near('17 of 50', 17 / 50, 0.34, 1e-9); near('48 of 50', 48 / 50, 0.96, 1e-9);

near('steam that must stay if the walls set before any pressure is let go: 21.4 of 41.4 volumes', +B['ch4.hold'], 100 * 21.4 / 41.37, 0.6);

/* ch5 */
near('film A in the air 69 ms; an ideal 1 cm jump 90 ms', M.CLOCK.land - M.CLOCK.jump, 69, 0.01); near('20 µJ lifts 172 mg about 1 cm', 20e-6 / (172e-6 * 9.81), 0.01, 0.002);
ok('stages in order', ['start', 'crack', 'leg', 'jump', 'land', 'second', 'sound', 'done'].every((s, i) => M.stage([0, 7, 14, 50, 95, 103, 130, 170][i]) === s));
for (const c of [Z, E]) { ok('the two films are not joined', /不能连起来/.test(c['ch5.limit']) || /can't be joined/.test(c['ch5.limit']), c['ch5.limit']); ok('the pop comes before any jump of kernel B', /还没有离开底面|had not yet left/.test(c['ch5.p3']), c['ch5.p3']); }
near('30 cm costs 0.87 ms', M.heard(0, 0.3), 0.3 / 343 * 1000, 1e-9); ok('100 ms needs more than 30 m', M.CLOCK.c * 0.1 > 34 && M.CLOCK.c * 0.1 < 35);
{ let y = 0, v = Math.sqrt(2 * 9.81 * 0.01), t = 0; const h = 1e-6; do { y += v * h - 4.905 * h * h; v -= 9.81 * h; t += h; } while (y > 0); near('1 cm jump in the air', M.flight(0.01), t, 1e-5); }
ok('slow motion: no more than three marks a second at 1/100 speed', [M.CLOCK.pop, ...M.CLOCK.bursts].every((x, i, a) => !i || (x - a[i - 1]) / 10 > 1 / 3));

/* ch6: whole kernel, then a second integration with a finer step; more hole never helps, more heat does */
{ const w = M.leak({}); near('whole kernel: 82.5 % of its water at the burst', M.leak({ wet: M.toWet(14.8) }).left, 0.825, 0.005); ok('pops', !!w.pop); near('temperature at 95 s in 200 °C air is the measured 184.3', 200 - 180 * Math.exp(-95 / 39), 184.3, 0.5);
  for (const [d, air] of [[0, 200], [8, 200], [14, 230], [20, 200]]) { const a = M.leak({ d, air }), b = M.leak({ d, air, dt: 0.01 }); near(`finer step, ${d} µm ${air} °C, peak`, a.peak, b.peak, 0.03); ok('same outcome', !!a.pop === !!b.pop); }
  for (const air of [195, 200, 210, 220, 230]) { let left = 2, dead = false; for (let d = 0; d <= 30; d++) { const r = M.leak({ d, air }); if (r.pop) { ok('no comeback with a bigger hole', !dead); ok('less water with a bigger hole', r.left <= left + 1e-3, `${air} ${d}`); left = r.left; } else dead = true; } ok('a whole kernel pops at every setting', !!M.leak({ air }).pop, air); ok('30 µm always fails', dead); }
  const limit = air => { let d = 0; while (M.leak({ d: d + 1, air }).pop) d++; return d; }; ok('faster heating tolerates a bigger hole', limit(230) > limit(200) && limit(200) < 20, `${limit(200)} ${limit(230)}`);
  for (const q of W.water.slice(1, 4)) { const r = M.leak({ wet: M.toWet(q.m0), air: 211 }); ok('loss before the pop in 211 °C air, model 12–15 %, paper 17–19 %', 1 - r.left > 0.11 && 1 - r.left < 0.2, 1 - r.left); }
  const flow = 0.667 * 8e5 * Math.PI * (5e-6) ** 2 / Math.sqrt(461.5 * 450) * 1e6; ok('a 10 µm hole leaks about 0.1 mg/s', flow > 0.08 && flow < 0.1, flow); }

/* prose numbers typed by hand, from the sources */
const has = (k, s, l = [Z, E]) => l.forEach(c => ok(`${k} says ${s}`, String(c[k]).includes(s), c[k]));
has('ch1.p2', '194'); near('5.8 times the side', Math.cbrt(194), 5.8, 0.02); has('ch3.t3', '183.5'); has('ch3.t2', '34%'); has('ch3.t2', '96%');
has('ch6.d1', '38%'); has('ch6.d1', '8%'); ok('cut kernels: under a quarter of the volume', 8.1 / 35.5 < 0.25); has('ch6.d2', '8.4%'); has('ch6.d2', '1.5%'); has('ch6.d3', '47%');
has('ch8.p2', '71%'); has('ch8.p2', '53.5'); has('ch7.p4', '188.8'); near('hulls 2.5 times as thick', 107.7 / 40, 2.6, 0.15); near('1 MPa', 10, 10.13, 0.2);
W.water.forEach((q, i) => ok('moisture button', Z['ch4.row.' + i] === M.fmt(M.toWet(q.m0), 0) + '%' && E['ch4.row.' + i] === Z['ch4.row.' + i], Z['ch4.row.' + i]));
ok('drawn growth figures', ['16', '25', '22', '22', '11'].every((s, i) => M.fmt(W.water[i].ratio, 0) === s));
near('100 g from 10 % to 14 %', (10 + +B['ch11.add']) / (100 + +B['ch11.add']), 0.14, 0.0005); near('vacuum flakes', (3.75 + 3.85 + 3.62 + 3.79 + 4.14) / (2.76 + 2.41 + 1.99 + 2.35 + 2.48), +B['ch4.vac'], 0.05);
near('seven pressure cookers', 7 / 1, 7, 0.5);

/* copy and registry */
ok('same keys', JSON.stringify(Object.keys(Z).sort()) === JSON.stringify(Object.keys(E).sort()));
for (const k of Object.keys(Z)) ok('same placeholders ' + k, JSON.stringify([...new Set(Z[k].match(/\{\w+\}/g) || [])].sort()) === JSON.stringify([...new Set(E[k].match(/\{\w+\}/g) || [])].sort()), k);
const held = /how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/;
for (const c of [Z, E]) ok('no link to a held page', !held.test(JSON.stringify(c)));
const G = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
ok('at most 5 concepts and the frontier', G.concepts.length === 6); for (const l of ['zh', 'en']) ok('title and description', (l === 'zh' ? Z : E)['doc.desc'] === G.desc[l]);
ok('description lengths', G.desc.en.length >= 120 && G.desc.en.length <= 165 && G.desc.zh.length <= 95, `${G.desc.en.length} ${G.desc.zh.length}`);
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
