'use strict';
// Checks the page's models against published tables and separate calculations written here, then every {=…} prose number,
// numbers typed in the prose, copy parity and REGISTRY.json.
// Run: node food/drinks/how-coffee-and-tea-extract/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;

/* ch1: the worked example by hand; the immersion formula on a published table */
{
  const c = M.cup(); near('20 g, 300 g: 250 g to drink', c.drink, 250, 1e-9); near('2.8 / 200 = 1.4 %', 2.8 / 200 * 100, 1.4, 1e-9); near('3.5 g / 20 g', c.drip, 17.5, 1e-9);
  near('steeped: (x) with x / (300 + x) = 1.4 %', c.soak, 0.014 * 300 / 0.986 / 20 * 100, 1e-9);
  for (const [tds, y] of [[4.30, 22.47], [3.46, 17.92]]) near('Batali 2022, ratio 5, TDS ' + tds, M.soakYield({ dose: 1, water: 5, tds }), y, 0.02);
  near('scale error 0.14 g in 2.8 g is about 0.9 point of yield', 17.5 * 0.14 / 2.8, 0.9, 0.05); near('held liquid holds 0.7 g', 50 * 0.014, 0.7, 1e-9); near('the rest', 20 - 3.5 - 0.7, 15.8, 1e-9);
  near('espresso: 20 g to 40 g at 20 % is 10 %', 20 * 0.2 / 40 * 100, 10, 1e-9);
}
/* ch2: the closed form against small steps; the end point against the 2021 model; the 1:15 brews not used here */
{
  for (const T of [4, 22, 94]) {
    const s = M.soak({ T, roast: 'medium' }), q = M.SOAK[T]; let c = q.c0; const dt = s.reach() / 40000; for (let i = 0; i < 40000; i++) c += dt * s.k * (q.ceq - c);
    near('95 % of the end point by small steps, ' + T, c / q.ceq, 0.95, 1e-3); ok('end point within 12 % of the 2021 equilibrium model', Math.abs(s.end / M.eqYield - 1) < 0.12, s.end);
  }
  near('equilibrium model at ratio 5 (thesis 4.31 %)', M.eqTds(5), 4.31, 0.2); near('at ratio 15 (measured 1.36 ± 0.09)', M.eqTds(15), 1.36, 0.09); near('at ratio 25 (measured about 0.75)', M.eqTds(25), 0.75, 0.12);
  const h = M.soak({ T: 94 }); near('held out: 1:15 at 94 °C measured 1.34 %, model a tenth high', h.at15(1e9) / 1.34, 1.1, 0.02); near('rinse share at 94 °C (0.511)', h.rinse, 0.511, 0.002);
  ok('plateau near 20 minutes', h.reach() / 60 > 15 && h.reach() / 60 < 22); ok('dark slower than light', M.soak({ roast: 'dark' }).k < M.soak({ roast: 'light' }).k);
  ok('cold ends nearly as high', M.soak({ T: 4 }).end / h.end > 0.84);
}
/* ch3: the thesis relation, the held-out grind, the square law, a full diffusion solution */
{
  const k = avg(Object.values(M.SOAK[94].k)); near('D = k r² / 12 gives the thesis value at 94 °C', k * 486e-6 ** 2 / 12, 4.08e-11, 0.02e-11);
  near('unstirred, 972 µm: chapter 2 batch against chapter 3 average, per min', M.soak({ T: 94 }).k / M.STILL, 21.52e-4 * 60 / 0.069, 1e-9); near('chapter 2 rate as printed', Number(B['ch2.k94']), 21.52e-4 * 60, 0.005);
  for (const z of [580, 972, 1319]) near('unstirred: one rate whatever the size, ' + z, M.grain({ size: z, stirred: false }).k * 60, 0.069, 1e-9); ok('unstirred rate within the spread of the separate 1160 µm batch (0.0936)', Math.abs(0.0936 - 0.069) < 2 * 0.017);
  { const q = z => 12 * 9.37e-11 / (z / 2e6) ** 2 * 60; near('stirred, 360 µm: 1.90 ± 0.26 per min', q(360), 1.9, 0.26); near('stirred, 1319 µm: a third below 0.24', q(1319) / 0.24, 0.65, 0.03); for (const z of [360, 1160, 1319]) near('model rate ' + z, M.grain({ size: z }).k * 60, q(z), 1e-9); near('measured slowdown, finest to coarsest', 1.90 / 0.24, 8, 0.1); near('square law slowdown', (1319 / 360) ** 2, 13, 0.5); }
  near('rinse at 972 µm', M.grain({ size: 972 }).rinse, 0.511, 1e-6);
  near('1160 µm stirred, 0.273 per min, model a quarter low', M.grain({ size: 1160, stirred: true }).k * 60 / 0.273, 0.75, 0.05);
  near('measured gain from stirring: nearly three times', 0.273 / 0.0936, 2.9, 0.05); near('half the size, a quarter of the time', M.grain({ size: 600 }).k / M.grain({ size: 1200 }).k, 4, 1e-9);
  // sphere with constant surface concentration (Crank): the page's exponential is a stand-in for this series
  const D = 9.37e-11, r = 580e-6, F = t => { let s = 0; for (let j = 1; j < 400; j++) s += Math.exp(-j * j * Math.PI ** 2 * D * t / r / r) / j / j; return 1 - 6 / Math.PI ** 2 * s; };
  for (const m of [2, 5, 10, 20]) { const e = 1 - Math.exp(-12 * D * m * 60 / r / r); ok('exponential within 0.21 of the full solution at ' + m + ' min', Math.abs(F(m * 60) - e) < 0.21, F(m * 60) - e); }
  const g = M.grain({ size: 900, dust: 10 }), a1 = 0.1 * 6 / 50, a2 = 0.9 * 6 / 900; near('dust share of the surface by hand', g.dustArea, a1 / (a1 + a2), 1e-9); ok('a tenth of the weight, most of the surface', g.dustArea > 0.5);
  near('exact sphere after 1 min: 39 %', F(60), 0.39, 0.005); near('the curve: 18 %', 1 - Math.exp(-12 * D * 60 / r / r), 0.18, 0.005); near('2 points apart at 10 min', F(600) - (1 - Math.exp(-12 * D * 600 / r / r)), 0.02, 0.005);
  near('number share of dust: far above 99 %', 1 / (1 + (0.9 / 0.9 ** 3) / (0.1 / 0.05 ** 3)), 1, 0.01);
  ok('grain empties to the end point', Math.abs(g.yield(1e6) - M.eqYield) < 1e-6 && M.grain({ size: 300, dust: 30 }).reach() === 0);
  for (const p of [0.8, 0.95]) near('reach inverts frac', g.frac(g.reach(p)), p, 1e-9);
}
/* ch6: the published tables */
{
  // Batali 2022, Table 1: [pH, mL NaOH] at 92, 22 and 4 °C, three coffees by light, medium, dark
  const B22 = [[[4.88, 10.03], [4.93, 10.00], [4.97, 11.03]], [[5.01, 8.40], [5.10, 9.47], [5.15, 9.00]], [[5.40, 6.20], [5.59, 6.75], [5.66, 6.70]], [[4.81, 10.10], [4.87, 10.17], [4.91, 10.37]], [[4.95, 9.43], [5.04, 9.13], [5.07, 10.00]], [[5.38, 6.40], [5.52, 7.17], [5.60, 6.80]], [[4.94, 9.25], [5.00, 9.97], [5.07, 9.23]], [[5.08, 8.67], [5.17, 8.80], [5.21, 9.03]], [[5.48, 5.60], [5.72, 5.57], [5.81, 6.23]]];
  B22.forEach((q, i) => { const gap = q[2][0] - q[0][0]; ok('hot has the lower pH, set ' + i, q[0][0] < q[1][0] && q[0][0] < q[2][0]); ok('gap about 0.1, dark 0.2 to 0.3', i % 3 === 2 ? gap > 0.2 && gap < 0.35 : gap > 0.08 && gap < 0.15, gap); });
  for (const T of [0, 1, 2]) { const r = avg([0, 3, 6].map(i => B22[i][T][1])) / avg([2, 5, 8].map(i => B22[i][T][1])); ok('light roasts hold 50 to 60 % more titratable acid', r > 1.5 && r < 1.62, r); }
  let nHot = 0; for (const [k, v] of Object.entries(M.ACID)) {
    if (v.hot[2] > v.cold[2] && v.hot[1] > v.cold[1]) nHot++;
    for (const q of [v.hot, v.cold]) { near(k + ' at pH 6', M.titrate(q, q[1]), 6, 1e-9); near(k + ' at pH 8', M.titrate(q, q[2]), 8, 1e-9); near(k + ' start', M.titrate(q, 0), q[0], 1e-9); ok(k + ' starts between 4.85 and 5.13', q[0] >= 4.85 && q[0] <= 5.13); ok('reserve over a thousand times the loose acid, ' + k, M.reserve(q[2]) / M.freeAcid(q[0]) > 1000, M.reserve(q[2]) / M.freeAcid(q[0])); }
  }
  ok('hot holds more in all six', nHot === 6); near('loose acid at pH 5 in 40 mL', M.freeAcid(5), 4e-4, 1e-12);
}
/* ch8: the fit against a separate search, and against the measured points */
{
  for (const kind of ['green', 'black']) for (const T of [80, 100]) {
    const f = M.teaFit(kind, T), pts = M.TEA[kind][T], err = (A, k) => pts.reduce((s, [t, y, se]) => s + ((A * (1 - Math.exp(-k * t)) - y) / se) ** 2, 0);
    let best = 1e9; for (let A = 15; A < 60; A += 0.05) for (let k = 0.05; k < 1.2; k += 0.005) best = Math.min(best, err(A, k)); ok(`no better fit exists, ${kind} ${T}`, f.err <= best + 1e-3, [f.err, best]);
    pts.forEach(([t, y, se]) => ok(`${kind} ${T} at ${t} min within one standard error`, Math.abs(f.A * (1 - Math.exp(-f.k * t)) - y) <= se * 1.05, f.A * (1 - Math.exp(-f.k * t)) - y));
    const s = M.steeps({ kind, T, first: 2, next: 3 }); near('shares add up', s.share.reduce((a, b) => a + b), 1, 1e-12); near('two steeps of 2 and 3 min equal 5 min', s.mg[0] + s.mg[1], s.at(5), 1e-9);
  }
}
near('estimates for half a minute, lowest', Number(B['ch8.rlow']), 10, 0.5); near('and highest', Number(B['ch8.rhigh']), 22, 0.5);
/* ch9: clearance cut by 55 % */
near('half-life roughly doubles', 1 / (1 - 0.55), 2.2, 0.05);
/* ch9: small steps, and the peak levels EFSA showed */
{
  let gut = 1, body = 0, peak = 0, when = 0; const dt = 1e-4; for (let t = 0; t < 10; t += dt) { const a = M.KA * gut * dt; gut -= a; body += a - Math.LN2 / 4 * body * dt; if (body > peak) { peak = body; when = t; } }
  near('level at 10 h by small steps', M.bateman(10, 4), body, 1e-3); ok('peak between 30 and 120 min', when > 0.5 && when < 2, when); near('peak about 50 minutes', when * 60, 50, 3);
  for (const [mg, c] of [[50, 1.2], [150, 3.6]]) near(`EFSA slide: ${mg} mg gives ${c} mg per kg of blood (60 kg, 0.67 L/kg)`, mg * peak / (0.67 * 60) / c, 1, 0.12);
  const d = h => M.day({ half: h }).level(23); near('after the peak, 2^(−t/half) with a small lag', d(4) / (2 ** (-15 / 4) + 2 ** (-9 / 4)), 1.04, 0.02); ok('more than ten times apart', d(8) / d(2) > 10, d(8) / d(2));
}
/* numbers typed in the prose */
{
  const all = l => Object.values(l === 'zh' ? Z : E).join('\n'), has = (a, b) => { ok('zh has ' + a, all('zh').includes(a)); ok('en has ' + b, all('en').includes(b)); };
  has('355 毫升', '355 mL'); near('12 fl oz', 12 * 29.5735, 355, 0.2); near('3 mg/kg in pounds', 3 / 2.20462, 1.4, 0.05);
  for (const [c, F] of [[4, 39], [22, 72], [94, 201], [92, 198], [93, 199], [87, 189], [90, 194], [5, 41], [65, 149], [70, 158], [80, 176], [280, 536], [100, 212]]) near(c + ' °C', c * 1.8 + 32, F, 0.6);
  has('259 到 564', '259 to 564'); has('8.8 小时', '8.8 hours'); has('14 到 61', '14 to 61');
}
/* bindings used, copies aligned, English free of Chinese */
for (const [k, v] of Object.entries(B)) for (const l of ['zh', 'en']) ok(`${k} finite (${l})`, /^\d/.test(v) && fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8').includes(`{=${k}}`));
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
for (const k of Object.keys(E)) if (!/^(site\.|nav\.)/.test(k)) ok('no Chinese in English ' + k, !/[\u4e00-\u9fff]/.test(E[k]), E[k].slice(0, 60));
/* registry */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), S = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', R.concepts.length <= 7); ok('no status before registration', P.status === undefined);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐-–·'’]/g, ''), own = new Map();
  for (const [id, c] of Object.entries(S.concepts)) if (c.page !== R.slug) for (const s of [id, c.title.zh, c.title.en, ...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) own.set(sq(s), id);
  for (const c of R.concepts) { for (const s of [c.id, c.title.zh, c.title.en, ...c.aliases.zh, ...c.aliases.en]) ok('free name ' + s, !own.has(sq(s)), own.get(sq(s))); for (const p of c.relatedPages) ok('live page ' + p, !!S.pages[p]); ok('anchor ' + c.anchor, Z[c.anchor.slice(1) + '.law'] != null); }
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
