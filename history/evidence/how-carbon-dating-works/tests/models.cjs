'use strict';
// Checks the models, the numbers in the prose, copy parity and registry names for "How Does Carbon Dating Work". Run: node history/evidence/how-carbon-dating-works/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), RAW = require(path.join(DIR, 'curve.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0; const ok = (m, c, x = '') => { n++; if (!c) { fails++; console.error('FAIL ' + m, x); } }, near = (m, a, b, tol) => ok(m, Math.abs(a - b) <= tol, `${a} vs ${b} ± ${tol}`);

/* the curve against rows and sums of the published file (intcal20.14c, 9,501 rows) */
{
  ok('all 9,501 rows', M.T.length === 9501 && RAW.sig.length === 9501); ok('checksum of the ages', M.MU.reduce((a, b) => a + b, 0) === 100142442); ok('checksum of the errors', M.SG.reduce((a, b) => a + b, 0) === 488502);
  for (const [t, a, s] of [[0, 199, 11], [1175, 1203, 9], [2500, 2482, 14], [3000, 2889, 16], [5000, 4439, 15], [15000, 12595, 38], [55000, 50100, 1024]]) { const c = M.curveAt(t); ok(`IntCal20 row ${t} cal BP`, c.age === a && c.sig === s, JSON.stringify(c)); }
  const src = fs.readFileSync(path.join(DIR, 'curve.js'), 'utf8'); ok('curve.js names its source, licence and changes', /RDC\.2020\.41/.test(src) && /CC BY 4\.0/.test(src) && /Changes:/.test(src));
}
/* conventions (Stuiver & Polach 1977) */
near('one half-life', M.share(5568), 0.5, 1e-4); near('mean life 8033', M.LIBBY / Math.LN2, 8033, 0.5); near('age undoes share', M.age(M.share(3210)), 3210, 1e-6); ok('no year 0', M.year(1949) === 1 && M.year(1950) === -1 && M.toBP(-1) === 1950 && M.toBP(1) === 1949);
/* calibration against published OxCal 4.4 / IntCal20 ranges, 95.4%, outer ends in BC. Tolerance 5 years (the first 16 are printed rounded to 5).
   Vijande-Vila and others 2026 (10.1371/journal.pone.0359220, table 1); Alessandri and others 2026 (10.1371/journal.pone.0351625); Casas del Turuñuelo 2023 (10.1371/journal.pone.0293654), on the Hallstatt plateau */
const PINS = [[3503, 30, 1920, 1742], [3483, 30, 1890, 1695], [3468, 23, 1880, 1695], [3441, 30, 1880, 1630], [3430, 30, 1875, 1625], [3412, 30, 1870, 1620], [3372, 23, 1740, 1545], [3370, 30, 1740, 1540], [3343, 28, 1735, 1535], [3248, 28, 1610, 1440], [3510, 30, 1920, 1745], [3480, 30, 1890, 1695], [3440, 30, 1880, 1630], [3420, 30, 1875, 1620], [3380, 30, 1745, 1545], [3360, 30, 1740, 1540], [2540, 24, 794, 551], [2548, 23, 796, 567], [2420, 15, 717, 409], [2410, 15, 541, 406], [2400, 15, 537, 403], [2355, 15, 455, 390]];
ok('twenty-two published dates, six on the plateau, as the text says', PINS.length === 22 && PINS.filter(p => p[0] < 2600).length === 6);
for (const [m, s, a, b] of PINS) { const L = M.calibrate({ m, s }).list; near(`OxCal ${m} ± ${s}, older end`, -M.year(L[0][0]), a, 5); near(`OxCal ${m} ± ${s}, younger end`, -M.year(L[L.length - 1][1]), b, 5); }
{ const L = M.calibrate({ m: 4737, s: 45, lev: 0.682 }).list; near('Loubens cave 68.2%, older', -M.year(L[0][0]), 3630, 10); near('Loubens cave 68.2%, younger', -M.year(L[L.length - 1][1]), 3380, 10); } // Belcastro 2021
for (const m of [150, 700, 2450, 4550, 12000, 30000, 49000]) { const c = M.calibrate({ m, s: 30 }), q = c.list.reduce((a, r) => a + r[2], 0); let sum = 0; for (const p of c.p) sum += p; near(`${m}: probabilities add to 1`, sum, 1, 1e-9); ok(`${m}: listed ranges hold about 95%`, q > 0.93 && q < 0.985, q); ok(`${m}: ranges in order, not overlapping`, c.list.every((r, i) => r[0] >= r[1] && (!i || c.list[i - 1][1] > r[0] + 5))); }
ok('recent and very old ages are flagged', M.calibrate({ m: 150, s: 27 }).young && M.calibrate({ m: 50000, s: 150 }).old && !M.calibrate({ m: 4550, s: 27 }).young);
ok('Iceman: three ranges inside 3360–3100 BC as published (Rom 1999)', (() => { const L = M.calibrate({ m: 4550, s: 27 }).list; return L.length === 3 && -M.year(L[0][0]) <= 3375 && -M.year(L[2][1]) >= 3095; })());
ok('the label 1200 BC lies outside the ranges of 3150 ± 40', M.calibrate({ m: 3150, s: 40 }).list.every(r => -M.year(r[1]) > 1290));
ok('text: raw age wrong by more than 1,000 years at 10,000', 10000 - M.curveAt(10000).age > 1000); ok('text: deviation tops 5,000 years', Math.max(...M.T.map((t, i) => t - M.MU[i])) > 5000);
ok('text: true years 750 to 410 BC all read near 2450', (() => { for (let y = 750; y >= 410; y -= 10) if (Math.abs(M.curveAt(M.toBP(-y)).age - 2450) > 90) return false; return true; })());

/* ch3: counting */
near('decays per minute per gram of living carbon', M.count({ t: 0, mg: 1000 }).decays / 1440, 13.6, 0.3); // Libby about 14
near('about one atom in a trillion', M.LAB.ratio, 1e-12, 3e-13);
{ let hit = 0, N = 400; for (let i = 0; i < N; i++) { const c = M.count({ t: 5000, mg: 1, seed: i + 1 }); if (Math.abs(c.age5700 - 5000) <= 2 * c.err) hit++; } ok('±2 errors holds the true age about 95% of the time', hit / N > 0.92, hit / N); }
ok('50 decays are far worse than atoms', M.count({ how: 'decay' }).err > 20 * M.count().err); ok('60,000 years is beyond the limit', M.count({ t: 60000 }).beyond && M.count({ t: 60000, mg: 1000 }).beyond && !M.count({ t: 30000 }).beyond); near('10,000 counted: 1% is about 80 years', M.MEAN * 0.01, 80, 1);

/* ch6: exact posteriors against a rejection sampler and a direct sum */
{
  const o = M.sequence({ k: 3, gap: 20, s: 30, seed: 5 }), X = M.solve(o, 'order'), S = M.solve(o, 'single'), R = M.rng(99), draw = p => { let u = R(), i = 0; while (i < p.length - 1 && (u -= p[i]) > 0) i++; return i; }, got = [0, 0, 0]; let N = 0;
  for (let i = 0; i < 60000; i++) { const d = S.post.map(draw); if (d[0] >= d[1] && d[1] >= d[2]) { N++; d.forEach((v, j) => { got[j] += v; }); } } const mean = p => p.reduce((a, q, i) => a + q * i, 0);
  X.post.forEach((p, j) => { near(`order: sample ${j + 1} matches rejection sampling (${N} kept)`, mean(p), got[j] / N, 2); near(`order: sample ${j + 1} adds to 1`, p.reduce((a, b) => a + b, 0), 1, 1e-9); });
  const G = M.solve(o, 'rings'); let best = 0, at = 0; for (let t = 2600; t < 3600; t++) { let l = 0; o.m.forEach((m, i) => { const c = M.curveAt(t - i * o.gap), v = o.s ** 2 + c.sig ** 2; l += -((m - c.age) ** 2) / 2 / v - Math.log(v) / 2; }); if (!best || l > best) { best = l; at = t; } } ok('rings: best year agrees with a direct search', G.post[0].indexOf(Math.max(...G.post[0])) + G.lo === at, at);
  let single = 0, order = 0, rings = 0, hs = 0, ho = 0, hr = 0, tot = 0, wide = 0; for (const from of Object.values(M.ERA)) for (let s = 1; s <= 60; s++) { const q = { from, k: 5, gap: 25, s: 30, seed: s }, a = M.ordered(q, 'single'), b = M.ordered(q, 'order'), c = M.ordered(q, 'rings'); single += a.mean; order += b.mean; rings += c.mean; hs += a.hit; ho += b.hit; hr += c.hit; tot += 5; }
  ok('order beats alone, rings beat order', single > order * 1.15 && order > rings * 1.1, [single, order, rings].map(x => x / 120)); ok('coverage alone', hs / tot > 0.92, hs / tot); ok('coverage in order', ho / tot > 0.88, ho / tot); ok('coverage with rings', hr / tot > 0.9, hr / tot);
  { let h = 0; for (let s = 1; s <= 200; s++) for (const from of Object.values(M.ERA)) h += M.ordered({ from, k: 8, gap: 5, s: 30, seed: s }, 'order').hit; near('text: eight samples 5 years apart, about seven in ten', h / 3200, 0.7, 0.04); }
  { // the shortfall comes from the prior: true years drawn from it (ordered, uniform over 2,000 years) are covered 95% of the time
    const Q = M.rng(4242); let h = 0; const S = 250; for (let s = 0; s < S; s++) { const truth = Array.from({ length: 8 }, () => 2000 + Math.floor(Q() * 2001)).sort((a, b) => b - a), m = truth.map(t => { const c = M.curveAt(t); return Math.round(c.age + Math.hypot(30, c.sig) * Math.sqrt(-2 * Math.log(1 - Q())) * Math.cos(2 * Math.PI * Q())); }); h += M.ordered({ truth, m, s: 30, gap: 0 }, 'order').hit; } near('text: drawn from the prior, coverage is back at 95%', h / S / 8, 0.95, 0.02); }
  near('text: maize against wheat, 15 per mil of carbon-13, over 200 years', 2 * 0.015 * M.MEAN, 241, 1);
  for (let s = 1; s <= 40; s++) { const q = M.ordered({ k: 6, gap: 5, s: 30, seed: s }, 'order'); wide += mean(q.post[0]) - mean(q.post[5]); } ok('text: order alone pushes samples apart', wide / 40 > 25 * 1.5, wide / 40);
}
/* ch7: Jarman and others 2018 (grave 529: 1281 ± 27, 15.3% marine; charnel and grave 387: 31.8%) */
{ const a = M.seafood({ part: 0.153, m: 1281, s: 27 }), y = M.toBP(873), has = l => l.some(r => r[0] >= y && r[1] <= y); ok('Repton 529: 873 outside before, inside after', !has(a.raw.list) && has(a.fixed.list)); near('Repton 529: older end uncorrected, published AD 670', M.year(a.raw.list[0][0]), 670, 10);
  near('all land: no shift', M.seafood({ part: 0 }).shift, 0, 1e-9); near('all sea: the full 400', M.seafood({ part: 1 }).shift, 400, 1e-6); near('mixing by atoms', M.mixed(1000, 0.3, 400), M.age(0.7 * M.share(1000) + 0.3 * M.share(1400)), 1e-9); }
/* ch8: Taylor & Southon 2013 */
near('50,000 plus 1% modern: about 35,000', M.dirty(50000, 0.01), 35000, 1000); near('modern plus 1% dead: about 80', M.dirty(0, 0.01, 'dead'), 80, 5); near('5,000 plus 1%: about 4,950', M.dirty(5000, 0.01), 4950, 25); for (const [p, a] of [[0.01, 990], [0.05, 950], [0.1, 900], [0.2, 800]]) near(`1,000 plus ${p * 100}%`, M.dirty(1000, p), a, 30);
{ const r = M.curveAt(M.toBP(30)).age; near('foreign share turns AD 30 into 691', M.dirty(r, M.needed(r, 691)), 691, 1e-6); }
/* ch9, ch10 */
near('Earth of pure carbon-14: 167 halvings', 5.97e27 / 14 * 6.022e23 / Math.pow(2, M.lastAtom(M.EARTHMASS)), 1, 1e-6); ok('gone in under a million years', M.lastAtom(M.EARTHMASS) * M.NOW < 1e6); ok('Graven 2015: −250‰ equals over 2,000 years', M.looks(-250) > 2000 && M.looks(-250) < 2500);

const want = {"ch3.atoms":{"zh":"5,900 万","en":"59 million"},"ch3.day":"20","ch3.pct":"2.4","ch4.o10":"1,100","ch4.o20":"3,400","ch5.otzi":{"zh":"公元前 3369–3313、3296–3286、3240–3104 年","en":"3369–3313, 3296–3286 and 3240–3104 BC"},"ch5.steep":"73","ch5.flat":"300","ch7.s15":"60","ch7.s32":"130","ch8.old":"35,600","ch8.mid":"70","ch8.dead":"80","ch8.t30":"1,970","ch8.first":"62","ch8.fire":"75","ch8.shroud":{"zh":"公元 1273–1318、1360–1388 年","en":"AD 1273–1318 and 1360–1388"},"ch9.f50":"0.2","ch9.halv":{"zh":"1.2 万","en":"11,600"},"ch9.last":"167","ch10.coal":"160","ch10.high":"2,100","ch11.list":{"zh":"公元前 1503–1375、1350–1302 年","en":"1503–1375 and 1350–1302 BC"}};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8') + fs.readFileSync(path.join(DIR, 'curve.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, status left to the registrar', PJ.layout === 'essay' && (PJ.status == null || PJ.status === 'live'));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), me = 'how-carbon-dating-works';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7); for (const [l, c] of [['zh', Z], ['en', E]]) { ok(`registry title is the page title (${l})`, c['doc.title'].startsWith(REG.title[l])); ok(`registry description is the page description (${l})`, c['doc.desc'] === REG.desc[l]); }
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== me) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq)); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === me); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.filter(p => !SR.pages[p]).join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
