'use strict';
// Checks the page's models against published values and separate calculations written here, then the prose numbers,
// the figures drawn to scale, copy parity and REGISTRY.json.
// Run: node food/cooking/why-jam-sets/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const text = l => Object.values(l).join('\n');

/* ch1: the grid. On n × (n + 1) points the two bars are joined in exactly half of all batches at p = 1/2 (planar duality) */
{
  const N = 6000; let half = 0; const f = []; for (let s = 1; s <= N; s++) { const x = M.firstSpan(M.grid(s)); f.push(x); if (x < 0.5) half++; }
  near('joined in half of the batches at 50 %', half / N, 0.5, 3.3 * 0.5 / Math.sqrt(N)); f.sort((a, b) => a - b); ok('nine batches in ten join between 42 and 58 %', f[N * 0.05] > 0.42 && f[N * 0.95] < 0.58, [f[N * 0.05], f[N * 0.95]].join());
  // a separate flood fill agrees with the union-find on every batch the page can show
  const flood = (links, p) => { const adj = Array.from({ length: M.COLS * M.ROWS }, () => []); links.forEach(l => { if (l.u < p) { adj[l.a].push(l.b); adj[l.b].push(l.a); } }); const seen = new Set(), q = []; for (let x = 0; x < M.COLS; x++) { seen.add(x); q.push(x); } while (q.length) for (const v of adj[q.pop()]) if (!seen.has(v)) { seen.add(v); q.push(v); } for (let x = 0; x < M.COLS; x++) if (seen.has((M.ROWS - 1) * M.COLS + x)) return true; return false; };
  let bad = 0, said = 0; for (let s = 1; s <= 40; s++) { const g = M.grid(s), first = M.firstSpan(g); for (let p = 0; p <= 100; p += 2) { const r = M.net(g, p / 100); if (r.spans !== flood(g, p / 100)) bad++; if (r.spans !== (first < p / 100)) bad++; if (r.spans !== r.links.some(l => l.held)) bad++; } const at = Math.floor(first * 100) + 1; if (!M.net(g, at / 100).spans || M.net(g, (at - 1) / 100).spans) said++; }
  ok('flood fill agrees; gold means joined', bad === 0, bad); ok('the percentage in the sentence is the first whole one that joins', said === 0, said);
  ok('opening: 40 % does not join, 60 % does', !M.net(M.grid(2), 0.4).spans && M.net(M.grid(2), 0.6).spans);
}
/* ch5: boiling. Gerlach's table (Browne 1912, p. 651) was not used to build the curve */
{
  const gap = M.GERLACH.filter(g => g[0] <= 80).map(([w, T]) => M.boil(w) - T); ok('10 to 80 %: within 1 °C of the printed table', gap.every(d => Math.abs(d) < 1), gap.map(d => d.toFixed(2)).join());
  const worst = gap.reduce((a, d) => (Math.abs(d) > Math.abs(a) ? d : a), 0); near('largest gap, at 70 %', worst, -0.9, 0.05); near('which is the 70 % row', M.boil(70) - 106.5, worst, 1e-9);
  // a second, later source: Ziegler's factor for pure sugar, 1.90 °C per (g sugar / g water) at 75 °C, 0.6 % more per °C (stated for 65 to 85 °C; stretched here)
  for (const w of [50, 55, 60, 65, 70]) near(`Ziegler, ${w} %`, M.rise(w), 1.9 * (1 + 0.006 * 29) * w / (100 - w), 0.45);
  // steam tables: 101.325 kPa at 100 °C, 143.38 at 110, 198.67 at 120; 70.18 at 90
  for (const [k, T] of [[70.18, 90], [101.325, 100], [143.38, 110], [198.67, 120]]) near(`steam table ${T} °C`, M.boilKPa(k), T, 0.2);
  near('simple law, 65 %, by hand', M.simpleRise(65), 0.512 * (65 / 342.3) / 0.035, 1e-9); ok('simple law is too low everywhere in the lab', [40, 50, 60, 70, 75].every(w => M.simpleRise(w) < M.rise(w)));
  near('the kitchen rule means 66 % sugar', M.ruleShare(0), 66.2, 0.1); { const [a, b] = [60, 70].map(w => M.GERLACH.find(g => g[0] === w)[1] - 100), k = w => Math.log(w / (100 - w)), z = k(60) + Math.log(M.RULE / a) * (k(70) - k(60)) / Math.log(b / a), r = Math.exp(z); near('printed table, straight line', 60 + 10 * (M.RULE - a) / (b - a), 64.1, 0.1); near('printed table, power law', 100 * r / (1 + r), 65.3, 0.1); } ok('and stays inside 65 to 68 % up to 3,600 m', [0, 1200, 2400, 3600].every(m => M.ruleShare(m) > 65 && M.ruleShare(m) < 68), M.ruleShare(3600));
  // the US home canning guide, whole °F
  M.USDA.forEach((F, i) => near(`USDA, ${i},000 ft`, M.boilKPa(M.air(i * 304.8)) + M.RULE, (F - 32) / 1.8, 0.45));
  near('8 °F', M.RULE, 4.4, 0.05); near('220 °F', (220 - 32) / 1.8, 104.4, 0.05);
  let bad = 0; const seen = new Set(); for (let W = 40; W <= 150; W++) for (let a = 0; a <= 3600; a += 300) { const q = M.pot(W); seen.add(q.kind); if (W < 150 && !(M.boil(q.w, a) > M.boil(M.pot(W + 1).w, a))) bad++; if ((q.kind === 'jam') !== (Math.round(q.w) >= 65 && Math.round(q.w) <= 68)) bad++; } ok('less water, hotter pot', bad === 0, bad); ok('all four sentences', seen.size === 4);
  ok('best range is inside "jam"', [65, 66, 67, 68].every(w => M.pot(100 * (100 - w) / w).kind === 'jam'));
}
/* ch3: water activity, Clemson's table: 55 % table sugar at 0.91, 65 % at 0.85 */
near('activity, 55 %', M.activity(55), 0.91, 0.015); near('activity, 65 %', M.activity(65), 0.85, 0.015);
/* ch4: every cell against the statements it stands for */
{
  let bad = 0; const seen = new Set();
  for (const k of ['hm', 'lmno', 'lmca']) for (const s of M.SUGARS) for (const h of M.PHS) { const q = M.sets(k, s, h); seen.add(q.r); for (const L of [Z, E]) for (const key of ['ch4.res.' + q.r, 'ch4.why.' + q.why, 'ch4.cv.' + q.r, 'ch4.say.' + (k === 'hm' ? q.r : q.why)]) if (L[key] == null) bad++;
    if (k === 'hm') { if ((s < 55 || h >= 4) !== (q.r === 'no')) bad++; if (q.r === 'good' && !(s >= 65 && s <= 68 && h >= 3.1 && h <= 3.3)) bad++; if (q.r === 'weak' && s !== 64) bad++; if (q.r === 'hard' && !(s > 70 || h < 3)) bad++; if (q.r === 'split' && !(s === 58 || h === 3.5)) bad++; }
    if (k === 'lmno' && q.r !== 'no') bad++; if (k === 'lmca' && (h >= 3) !== (q.r === 'good')) bad++; }
  ok('cells match the published statements', bad === 0, bad); ok('all outcomes occur', seen.size === 5, [...seen].join());
}
/* ch7: gels remember */
{
  const go = (k, ...T) => { let s = 'liquid', at = 95; for (const x of T) { s = M.gelMove(k, s, at, x); at = x; } return s; };
  ok('cooled: all set', ['mammal', 'fish', 'agar'].every(k => go(k, 3) === 'gel')); ok('mouth: gelatin melts, agar stays', go('mammal', 3, 37) === 'liquid' && go('fish', 3, 37) === 'liquid' && go('agar', 3, 37) === 'gel');
  ok('agar at 60 °C: gel from the cold, liquid from the boil', go('agar', 3, 60) === 'gel' && go('agar', 3, 100, 60) === 'liquid'); ok('gelatin at 25 °C after the fridge is still a gel; at 60 it has no memory', go('mammal', 3, 25) === 'gel' && go('mammal', 3, 60) === 'liquid'); ok('agar never melts below 85', go('agar', 3, 85) === 'gel');
  ok('a jump ends like a slow drag', go('agar', 3, 100, 50, 38, 20, 70) === go('agar', 3, 100, 20, 70));
}
/* ch8: enzyme. Built from 83 % left after 60 min at 50 °C and 313.18 kJ/mol; the ends of the study are the check */
{
  near('50 °C, 60 min', M.enzyme(50, 60), 0.83, 1e-9); ok('40 °C, 60 min: no loss', M.enzyme(40, 60) > 0.99, M.enzyme(40, 60)); ok('80 °C, 8 min: almost all gone', M.enzyme(80, 8) < 0.001);
  // second-hand (search extract of the full text): 51 % left after 8 min at 60 °C
  near('60 °C, 8 min, second-hand', M.enzyme(60, 8), 0.51, 0.08);
  const g = M.grid(3), pc = M.firstSpan(g); let bad = 0; const seen = new Set();
  for (const T of [40, 50, 55, 60, 65, 70, 80]) for (const m of [0, 1, 5, 20]) for (let h = 0; h <= 24; h += 0.5) for (const k of ['gelatine', 'plant']) { const r = M.pineapple(k, T, m, h, g), f = M.hoursToFall(r.a, pc); seen.add(r.kind); if (k === 'plant' ? !r.spans : r.spans !== (h < f)) bad++; if (r.kind === 'dead' && !(r.spans && r.a < 0.02)) bad++; }
  ok('the net falls at the hour shown', bad === 0, bad); ok('all five sentences', seen.size === 5, [...seen].join()); near('falls by hand', M.hoursToFall(1, pc), Math.log(0.75 / pc) / 0.1, 1e-9); ok('more than half the links are left then', pc > 0.5, pc);
}
/* figures drawn to scale */
{
  const fig = f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8'), bars = f => [...fig(f).matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"[^>]*class="bar"/g)].map(m => [Number(m[1]), Number(m[1]) + Number(m[2])]);
  const same = (name, a, b, t) => ok(name, a.length === b.length && a.every((r, i) => Math.abs(r[0] - b[i][0]) < t && Math.abs(r[1] - b[i][1]) < t), JSON.stringify(a));
  same('dg-peel', bars('dg-peel.html').map(r => r.map(x => (x - 14) / 8)), [[20, 30], [10, 15], [10, 20]], 0.05); same('dg-sugar', bars('dg-sugar.html').map(r => r.map(x => (x - 14) / 3.3)), [[55, 75], [65, 68], [56, 65], [0, 80]], 0.05); same('dg-ph', bars('dg-ph.html').map(r => r.map(x => 2 + (x - 20) / 64)), [[2.5, 3.5], [3.1, 3.3], [3, 7]], 0.01);
  const lv = c => [...fig('dg-aw.html').matchAll(new RegExp(`cy="([\\d.]+)"[^>]*class="${c}"`, 'g'))].map(m => 1 - (m[1] - 46) / 620); ok('dg-aw left', [0.91, 0.85, 0.8, 0.6].every((v, i) => Math.abs(lv('lv')[i] - v) < 0.001), lv('lv').join()); ok('dg-aw right', [1, M.activity(55), M.activity(65)].every((v, i) => Math.abs(lv('rv')[i] - v) < 0.001), lv('rv').join());
  const dots = [...fig('dg-alt.html').matchAll(/cy="([\d.]+)"[^>]*class="usda"/g)].map(m => 90 + (210 - m[1]) / 10.5); ok('dg-alt dots', dots.length === 9 && M.USDA.every((F, i) => Math.abs(dots[i] - (F - 32) / 1.8) < 0.02), dots.join());
  for (const [k, v] of Object.entries(B)) ok('binding ' + k, /^[\d.,]+$/.test(v), v);
}
/* copy parity, safety wording, links, REGISTRY */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort(); ok('same keys', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !ke.includes(k)).concat(ke.filter(k => !kz.includes(k))).join());
  const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of kz) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), k);
  ok('says near the top that it is no preserving method', /not a way to make or preserve anything/.test(text(E)) && /不是做果酱或保存食物的方法/.test(text(Z))); ok('points to tested recipes', (text(E).match(/recipe tested by a food safety body/g) || []).length >= 3 && (text(Z).match(/食品安全机构检验过的配方/g) || []).length >= 3);
  ok('no storage time or claim of safety', !/keeps for|shelf life|safe to eat|is safe (to|for)/i.test(text(E)) && !/保质期|可以放心吃|能存放/.test(text(Z)));
  // ch4: the page's own rule is labelled beside the table and in the lab; no sentence promises a set jam
  ok('own rule labelled', /我自己定的/.test(text(Z)) && /my own rule/.test(text(E)) && /本页自己的规矩/.test(Z['ch4.model.how']) && /own rule/.test(E['ch4.model.how']));
  for (const k of ['good', 'weak', 'hard', 'split', 'no', 'calcium', 'lm']) ok('ch4 sentence speaks for the sources: ' + k, k === 'good' ? /还要看果胶够不够/.test(Z['ch4.say.good']) && /also needs enough pectin/.test(E['ch4.say.good']) : /资料/.test(Z['ch4.say.' + k]) && /sources|Some put/.test(E['ch4.say.' + k]), Z['ch4.say.' + k]);
  ok('links to the food safety pages', [Z, E].every(l => /href="https:\/\/nchfp\.uga\.edu\/papers\/guide\/GUIDE07/.test(text(l)) && /href="https:\/\/extension\.oregonstate\.edu\/food\/preservation\/jams-jellies-problems-solutions"/.test(text(l)))); ok('hot sugar burns', /烫人/.test(text(Z)) && /burns so badly/.test(text(E)));
  const src = ['zh', 'en'].map(l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8')).join('\n'); ok('no link to held pages', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(src));
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('six concepts', R.concepts.length === 6); ok('slugs agree', R.slug === P.slug && R.path === P.path); for (const c of R.concepts) ok('anchor exists ' + c.id, html.includes(`id="${c.anchor.slice(1)}"`)); for (const [l, T] of [['zh', Z], ['en', E]]) { ok('REGISTRY desc = front matter, ' + l, R.desc[l] === T['doc.desc'], T['doc.desc']); ok('REGISTRY title is the heading, ' + l, Object.values(T).includes(R.title[l])); }
  ok('English description at most 160 characters', R.desc.en.length <= 160, R.desc.en.length);
}
console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
