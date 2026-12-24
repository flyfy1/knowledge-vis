'use strict';
// Checks the models, the numbers in the prose, copy parity and registry names for "Why Are There 60 Minutes in an Hour?". Run: node history/technology/why-an-hour-has-sixty-minutes/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0; const ok = (m, c, x = '') => { n++; if (!c) { fails++; console.error('FAIL ' + m, x); } }, near = (m, a, b, tol) => ok(m, Math.abs(a - b) <= tol, `${a} vs ${b} ± ${tol}`);

/* sharing */
ok('divisors of 60, 100, 12, 10, 120', [60, 100, 12, 10, 120].map(x => M.divisors(x).length).join() === '12,9,6,4,16'); ok('every smaller number has fewer divisors: known list', Array.from({ length: 144 }, (_, i) => i + 1).filter(M.fewer).join() === '1,2,4,6,12,24,36,48,60,120');
{ let s = 1; while (![1, 2, 3, 4, 5, 6].every(k => s % k === 0)) s++; ok('60 is the smallest number 1 to 6 all divide', s === 60, s); } ok('7 is the first number that does not divide 60', M.wholeCuts(60).join() === '2,3,4,5,6,10,12');
ok('Shuruppak: 45,42,51 in sixties, remainder 3', M.cut(1152000, 7).q === 45 * 3600 + 42 * 60 + 51 && M.cut(1152000, 7).r === 3 && 5 * 216000 + 20 * 3600 === 1152000); ok('100 ke leave 4 over in 12 shichen; 96, 108, 120 do not', M.cut(100, 12).r === 4 && [96, 108, 120].every(x => x % 12 === 0)); ok('108 ke: 9 each', 108 / 12 === 9);
/* wedges */
ok('counting signs: 1, 10, 60, 600, 3,600, 36,000', [10, 6, 10, 6, 10].reduce((a, k) => [...a, a[a.length - 1] * k], [1]).join() === '1,10,60,600,3600,36000'); ok('9,660 is 2, 41, 0', M.places(9660).join() === '2,41,0'); ok('147 squared is 6,0,9', M.places(147 * 147).join() === '6,0,9');
ok('two wedges apart: 61, 3,601, 3,660', M.readings([1, 0, 1], 'spaced').join() === '61,3601,3660'); ok('two wedges run together: six', M.readings([1, 0, 1], 'crammed').join() === '2,61,120,3601,3660,7200'); ok('gap sign settles 3,601', M.readings([1, 0, 1], 'late').join() === '3601'); for (const h of ['late', 'spaced', 'crammed']) ok('one wedge: 1, 60, 3,600 (' + h + ')', M.readings([0, 0, 1], h).join() === '1,60,3600');
{ // against brute force: every number whose marks look the same
  let bad = 0; for (const h of ['late', 'spaced', 'crammed']) { const by = new Map(); for (let v = 1; v < 216000; v++) { const k = M.written(M.places(v), h); if (!by.has(k)) by.set(k, []); by.get(k).push(v); } for (const v of [1, 2, 11, 12, 59, 60, 61, 120, 600, 3600, 3601, 3661, 5070, 9660, 21609, 36610, 215999]) if (by.get(M.written(M.places(v), h)).join() !== M.readings(M.places(v), h).join()) bad++; } ok('readings match brute force over all 215,999 numbers', bad === 0, bad); }
/* seasons */
near('30 N midsummer', M.season(30, M.JUNE).day, 69.7, 0.05); near('30 N midwinter', M.season(30, M.DECEMBER).day, 50.3, 0.05); near('51.5 N midsummer', M.season(51.5, M.JUNE).day, 82.0, 0.06); near('51.5 N midwinter', M.season(51.5, M.DECEMBER).day, 38.0, 0.06);
{ const s = M.season(40, 200, 6), z = M.season(0, 200); near('sixth hour ends at noon', s.to, 12, 1e-9); near('day and night hours add to two', s.day + s.night, 120, 1e-9); near('equator: always 60', z.day, 60, 1e-9); near('June and December mirror each other', M.season(45, M.JUNE).day, M.season(45, M.DECEMBER).night, 1e-6); }
{ const a = M.season(34.5, M.JUNE).ke, b = M.season(34.5, M.DECEMBER).ke; ok('Book of Sui 60 and 40 ke, within one ke', Math.abs(a - 60) < 1 && Math.abs(b - 40) < 1, [a, b]); } ok('dates', M.date(1).m === 1 && M.date(80).d === 21 && M.date(80).m === 3 && M.date(171).m === 6 && M.date(354).m === 12 && M.date(365).d === 31);
/* what the season model leaves out: the edge of the Sun and refraction put sunrise at -0.833 degrees */
{ const real = (lat, day) => { const L = M.rad(lat), d = M.decl(day); return 24 / Math.PI * Math.acos((Math.sin(M.rad(-0.833)) - Math.sin(L) * Math.sin(d)) / (Math.cos(L) * Math.cos(d))); }, gap = (lat, day) => (real(lat, day) - M.daylight(lat, day)) * 60;
  near('Cairo: almanac day about 9 min longer', gap(30, M.JUNE), 9, 0.5); near('London: about 14 min longer', gap(51.5, M.JUNE), 14, 0.5); near('34.5 N midsummer with refraction, ke', real(34.5, M.JUNE) / 0.24, 60.3, 0.05); near('34.5 N midwinter with refraction, ke', real(34.5, M.DECEMBER) / 0.24, 41.0, 0.05);
  near('autumn equinox of the round orbit is about three days before 23 September (day 266)', 266 - (M.JUNE + M.DECEMBER) / 2, 3, 0.6); }
/* decimal time */
near('decimal units rebuild a day', M.DEC.second * 1e5, 86400, 1e-6); near('decimal hour', M.DEC.hour * 60, M.DEC.minute * 100, 1e-6); ok('noon and six', M.toDecimal(43200).h === 5 && M.toDecimal(64800).t === 75000); near('ten decimal minutes are one ke of a hundred', M.DEC.minute * 10, 86400 / 100, 1e-9); ok('22 Sep 1794 to 7 Apr 1795', M.days([1794, 8, 22], [1795, 3, 7]) === 197);
/* a day of your own */
{ let bad = 0; for (let h = 2; h <= 100; h++) for (let s = 2; s <= 100; s++) if (M.design(24, h, s).easy && M.design(24, h, s).step % 3 === 0) bad++; ok('no easy conversion has whole thirds', bad === 0); ok('step 10, 100, 10,000 are easy, 3,600 is not', M.tenPower(10000) && !M.tenPower(3600)); }
ok('ours: 6 + 7 + 7, France: 3 + 4 + 4', M.design(24, 60, 60).grid.map(r => r.filter(Boolean).length).join() === '6,7,7' && M.design(10, 100, 100).grid.map(r => r.filter(Boolean).length).join() === '3,4,4');
/* numbers printed in the prose */
const want = { 'ch2.d60': '12', 'ch2.d100': '9', 'ch2.men': '164,571', 'ch2.left': '3', 'ch5.s30': '69.7', 'ch5.w30': '50.3', 'ch5.s51': '82.0', 'ch5.w51': '38.0', 'ch6.ke100': '14.4', 'ch6.ke96': '15', 'ch6.shift': '144', 'ch6.s34': '59.6', 'ch6.w34': '40.4', 'ch8.hour': '144', 'ch8.min': '86.4', 'ch8.sec': '0.864', 'ch8.days': '197', 'ch8.film': '62.5', 'ch11.ours': '20', 'ch11.fr': '11' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]), zk.filter(k => !ek.includes(k)).concat(ek.filter(k => !zk.includes(k))).join());
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, status left to the registrar', PJ.layout === 'essay' && (PJ.status == null || PJ.status === 'live'));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), me = 'why-an-hour-has-sixty-minutes';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7); for (const [l, c] of [['zh', Z], ['en', E]]) { ok(`registry title is the page title (${l})`, c['doc.title'].startsWith(REG.title[l])); ok(`registry description is the page description (${l})`, c['doc.desc'] === REG.desc[l]); }
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== me) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq)); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === me); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.filter(p => !SR.pages[p]).join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
