'use strict';
// Checks the page's models against published values and separate calculations written here, then the prose numbers,
// the result sentences at every setting, copy parity, links and REGISTRY.json.
// Run: node food/cooking/how-cheese-is-made/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);

/* ch2: cutting solved a second way, by small steps; review: about 85 % cut at 60 % of the visible clotting time */
for (const dose of [0.5, 1, 2, 3]) {
  let hair = 1, t = 0; const dt = 1e-3; while (hair > 0.15) { hair -= M.REN.k * dose * hair * dt; t += dt; }
  const r = M.rennet({ E: dose }); near(`time to 85 % at ${dose}×`, r.tNeed, t, 0.02); near('clumping takes the same time', r.tClot - r.tNeed, M.REN.wait, 1e-9);
}
near('85 % at 0.6 of the clotting time', M.cut(0.6 * M.rennet({ E: 1 }).tClot, 1), 0.85, 1e-9);
near('twice the enzyme, half the time to the same share', M.rennet({ E: 2 }).tNeed * 2, M.rennet({ E: 1 }).tNeed, 1e-9);
ok('but not half the clotting time', M.rennet({ E: 2 }).tClot > 0.65 * M.rennet({ E: 1 }).tClot);
ok('default time shows the hidden stage', M.rennet({ t: 20, E: 1 }).state === 'stick');
for (let t = 0; t <= 60; t++) for (let e = 0.5; e <= 3; e += 0.25) { const r = M.rennet({ t, E: e }); ok('"cut" only below 85 %', (r.state === 'cut') === (r.share < 0.85 - 1e-9), `${t} ${e} ${r.share}`); if (r.state === 'cut') ok('shown share below 85', Math.floor(100 * r.share + 1e-6) < 85); if (r.state === 'stick') ok('minutes left is an upper bound', Math.ceil(r.tClot - t) >= r.tClot - t && r.tClot > t); }
ok('acid marks', M.acid(6.6) === 'milk' && M.acid(5.5) === 'way' && M.acid(4.7) === 'curd' && M.acid(4.6) === 'curd' && M.acid(4.5) === 'past');

/* ch4: Hill & Ferrer, table 17.1 (milk 3.3 / 3.2, moisture 40 %): yield about 10 %, cheese 31 % fat and 25 % protein */
{ const k = M.cheese({ milk: 100, fat: 3.3, protein: 3.2, moist: 40 }); near('yield about 10 %', k.y, 10, 0.15); near('31 % fat', 100 * k.fatShare, 31, 0.5); near('25 % protein', 100 * k.casein / k.y, 25, 1); }
{ const q = M.cheese(); near('planner: 95 % of casein, 90 % of fat, 1.04 kg', (0.34 * 0.78 * 0.95 + 0.38 * 0.9) * 1.09 / 0.62, 1.04, 0.01); near('within 3 % of the planner', q.y / 1.044, 1, 0.03); }
for (let m = 30; m <= 50; m++) for (const f of [2.5, 3.8, 5.5]) { const k = M.cheese({ moist: m, fat: f }), z = M.cheese({ fat: f }); near('parts add up', k.fat + k.casein + k.other + k.water, k.y, 1e-9); near('cheese and whey add up', k.y + k.whey, 10, 1e-9); near('the difference is all water', k.y - z.y, k.water - z.water, 1e-9); near('moisture', k.water / k.y, m / 100, 1e-9); }

/* ch5: points as printed; windows; the sentence and the nearest cheese at every slider step */
near('calcium falls by 89.4 % over the series', 1 - M.ZHAO[0].ca / M.ZHAO[7].ca, 0.894, 0.001); ok('less than a fifth', M.ZHAO[1].ca / M.ZHAO[2].ca < 0.2); ok('best melting is the 5.33 cheese', M.ZHAO.filter(z => z.left).sort((a, b) => a.left - b.left)[0].pH === 5.33);
for (const way of ['culture', 'direct']) for (let i = 440; i <= 653; i++) { const pH = i / 100, s = M.stretch({ pH, way }), w = M.WIN[way]; ok('sentence matches the range', s.state === (pH < w[0] ? 'sour' : pH <= w[1] ? 'in' : 'sweet'), pH); ok('no calcium in the gap', (s.ca == null) === (pH > 4.69 && pH < 5.33), pH); ok('nearest', M.ZHAO.every(z => Math.abs(z.pH - pH) >= Math.abs(s.near.pH - pH) - 1e-9), pH); if (s.ca != null) ok('between neighbours', s.ca >= 72 && s.ca <= 681, pH); }

/* the review's overall span for stretching is pH 5.0 to 5.5, direct acid 5.5 to 5.7; most of the first lies where no cheese was measured */
ok('ranges as published', M.WIN.culture.join() === '5,5.5' && M.WIN.direct.join() === '5.5,5.7'); { const g = M.ZHAO[2].pH - M.WIN.culture[0], s = M.WIN.culture[1] - M.WIN.culture[0]; ok('most of the range is unmeasured', g / s > 0.5 && g / s < 1, g / s); }

/* ch7 */
for (const N of [1, 8, 64]) near('eight times as many, half as wide', M.eyes({ n: 8 * N }).d * 2, M.eyes({ n: N }).d, 1e-9);
for (let k = 0; k <= 9; k++) for (const gas of [10, 150, 200]) { const N = 2 ** k, e = M.eyes({ n: N, gas }), P = M.places(N); near('volume comes back', N * 4 / 3 * Math.PI * (e.d / 2) ** 3, gas, 1e-6); ok('count', P.length === N); let bad = 0; const r = e.d / 2 - 1e-9; P.forEach((a, i) => { if (a.some(v => v - r < 0 || v + r > 10)) bad++; for (let j = 0; j < i; j++) if (Math.hypot(a[0] - P[j][0], a[1] - P[j][1], a[2] - P[j][2]) < 2 * r) bad++; }); ok(`holes stay inside and apart, ${N}, ${gas} ml`, !bad, bad); }
near('planner: 0.1 mol is 2.4 litres at 20 °C', 0.1 * M.molar(20), 2.4, 0.01);
ok('default holes in the textbook range', M.eyes().d >= 1.9 && M.eyes().d <= 2.5); { const d = M.eyes({ n: 16 }).d; ok('one step fewer is too large', d > 2.5); }

/* prose */
for (const [k, v] of Object.entries(B)) ok('binding finite ' + k, /\d/.test(v), v);
ok('prose numbers', B['ch2.t1'] === '18' && B['ch2.c2'] === '21' && B['ch4.y'] === '1.07' && B['ch4.book'] === '9.9' && B['ch7.d8'] === '3.3' && B['ch7.d64'] === '1.6', JSON.stringify(B)); near('"exactly half" after rounding', M.eyes({ n: 8 }).d / M.eyes({ n: 64 }).d, 2, 1e-9);
ok('water per point', B['ch4.step'] === '1.6');
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
for (const k of Object.keys(Z)) { const v = s => (s.match(/\{\w+\}/g) || []).sort().join(); ok('same placeholders ' + k, v(Z[k]) === v(E[k])); ok('no Chinese in English ' + k, k === 'doc.lang' || !/[\u4e00-\u9fff]/.test(E[k]), E[k].slice(0, 60)); }
const links = s => [...s.matchAll(/\[\[([\w-]+)(?:#(\w+))?\|/g)].map(m => [m[1], m[2]]);
ok('same links', JSON.stringify(links(zh)) === JSON.stringify(links(en)));
{ const reg = JSON.parse(fs.readFileSync(path.join(DIR, '..', '..', '..', 'site-registry.json'), 'utf8')), pages = reg.pages || reg; const held = ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works'];
  for (const [p, a] of links(zh)) { ok('live page ' + p, pages[p] && pages[p].status === 'live'); ok('not held ' + p, !held.includes(p)); if (pages[p] && a) ok(`anchor ${p}#${a}`, new RegExp(`id="${a}"`).test(fs.readFileSync(path.join(DIR, '..', '..', '..', pages[p].path, 'index.html'), 'utf8'))); }
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')); ok('six concepts', R.concepts.length === 6); ok('titles', zh.includes(`# ${R.title.zh} {#hero}`) && en.includes(`# ${R.title.en} {#hero}`)); ok('descriptions', zh.includes('desc: ' + R.desc.zh) && en.includes('desc: ' + R.desc.en)); ok('description lengths', R.desc.zh.length <= 95 && R.desc.en.length >= 120 && R.desc.en.length <= 165, R.desc.en.length);
  const all = reg.concepts || {}, taken = new Set(); for (const [id, q] of Object.entries(all)) if (q.page !== R.slug && q.aliases) for (const l of ['zh', 'en']) for (const s of q.aliases[l] || []) taken.add(s.toLowerCase());
  for (const q of R.concepts) { ok('new id ' + q.id, !all[q.id] || all[q.id].page === R.slug); ok('anchor ' + q.anchor, zh.includes(`{${q.anchor}}`)); for (const l of ['zh', 'en']) for (const s of q.aliases[l]) ok('new alias ' + s, !taken.has(s.toLowerCase())); for (const p of q.relatedPages) ok('related ' + p, pages[p] && pages[p].status === 'live'); }
  ok('registry read', taken.size > 1000, taken.size); }
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
