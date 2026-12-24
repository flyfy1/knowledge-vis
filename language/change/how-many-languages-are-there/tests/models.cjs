'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node language/change/how-many-languages-are-there/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const D = require(path.join(DIR, 'data.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
/* totals: Glottolog's published table (site, 5.4) typed in by hand against data.js */
{ const R = D.rows, S = D.iso, G = D.onlyG;
  ok('published rows', R.spoken + R.spokenPast === 7685 && R.sign + R.signPast === 228 && [R.unclass, R.pidgin, R.unattested, R.artificial, R.register, R.mixed].join() === '124,87,64,31,20,4');
  ok('published total 8,243', Object.values(R).reduce((a, x) => a + x, 0) - R.book === 8243); ok('8,623 entries in seven kinds', M.tally(M.KINDS) === 8623 && M.tally([]) === 0 && M.tally(['spoken', 'sign']) === 6938);
  ok('living codes split up', S.both + S.other + S.book + S.past + S.dialect === S.living); ok('two lists, one overlap', S.living - (S.living - S.both) + G.nocode + G.othercode === 6938);
  ok('status adds up', D.status.slice(0, 5).reduce((a, x) => a + x, 0) + D.status[6] === R.spoken && D.status[5] === R.spokenPast); ok('latitudes', D.lat.reduce((a, x) => a + x[1], 0) === 6712); ok('sizes', D.sizes.reduce((a, x) => a + x, 0) === D.sized); }

ok('marks: 7,016, 7,685 and Glottolog\'s published 8,243', M.MARKS.map(m => m[1]).join() === '7016,7685,8243');

/* ch3: the page says no line matches all 14 pairs for either catalogue */
{ const P = M.PAIRS; ok('fourteen pairs', P.length === 14 && P.every((p, i) => !i || p.d > P[i - 1].d));
  let best = 0; for (let c = 0; c <= 80; c++) { const r = M.cut(c), one = P.filter(p => p.d < c).length; ok(`cut ${c}`, r.one === one && r.iso === P.filter(p => (p.iso === 1) === (p.d < c)).length && r.glo === P.filter(p => (p.glo === 1) === (p.d < c)).length); best = Math.max(best, r.iso, r.glo); } ok('no line matches all', best === 13, best); const z = M.cut(0); ok('a line at 0 also scores 13 and 13', z.iso === 13 && z.glo === 13); }
/* ch6 prose: Ethnologue 2026 native speakers in millions, largest first, as listed on Wikipedia (24 December 2026) */
{ const S = [988, 487, 372, 347, 252, 232, 156, 145, 124, 86, 86, 85, 83, 83, 83, 83, 82, 79, 78, 78, 76, 76], sum = S.reduce((a, x) => a + x, 0); ok('22 languages, 4.16 billion', S.length === 22 && sum === 4161); near('about half of 8.3 billion', sum / 8300, 0.5, 0.02); }

/* ch5: seeded runs against the exact mean, extinction chance and spread, from an ODE worked out here */
{ for (const [b, d] of [[0.6, 0.3], [0.3, 0.6], [0.5, 0.5], [0, 1], [1, 0]]) { let m = 100, v = 0, q = 0; const h = 1e-4; for (let i = 0; i < 50000; i++) { v += h * (2 * (b - d) * v + (b + d) * m); m += h * (b - d) * m; q += h * (d - (b + d) * q + b * q * q); }
    near(`mean ${b}/${d}`, M.grown(b, d, 5), m, 0.002 * m + 0.01); near(`sd ${b}/${d}`, M.spread(b, d, 5), Math.sqrt(v), 0.01 * Math.sqrt(v) + 0.05); near(`gone ${b}/${d}`, M.gone(b, d, 5), q, 0.001);
    let t = 0, l = 0; const N = 400; for (let s = 1; s <= N; s++) { const a = M.at(M.history(b, d, s), 5); t += a.tot / N; l += a.lost / N; if (s < 20) ok('sizes add up', a.size.reduce((x, y) => x + y, 0) === a.tot && a.size.length + a.lost === 100); } near(`runs mean ${b}/${d}`, t, m, 4 * Math.sqrt(v / N) + 0.01); near(`runs gone ${b}/${d}`, l, 100 * q, 1); }
  const a = M.at(M.history(0.6, 0.3, 3), 0); ok('nothing at time 0', a.tot === 100 && a.lost === 0); ok('no rates, no change', M.at(M.history(0, 0, 1), 5).tot === 100); }

/* ch6: census */
{ near('two languages', M.share('lang', 2), (528347193 + 97237669) / 1210854977, 1e-12); ok('half', M.half('lang') === 2 && M.half('mother') === 5 && M.share('mother', 4) < 0.5); for (const k of ['lang', 'mother']) ok(`${k} in order`, M.LISTS[k].length === 12 && M.LISTS[k].every((x, i, L) => !i || x[1] < L[i - 1][1])); ok('a language is never smaller than its mother tongue', M.LISTS.mother.every(([k, v]) => { const x = M.LISTS.lang.find(y => y[0] === k); return !x || x[1] >= v; })); }

/* ch8: month by month */
{ for (const [r, g] of [[9, 0.008], [26, 0], [30, 0.04], [0, 0.04], [3.5, 0]]) { let a = 0; for (let i = 0; i < 74000; i++) a += r * Math.exp(g * (i + 0.5) / 1000) / 1000; near(`lost ${r}/${g}`, M.lostBy(r, g, 74), Math.min(7016, a), 0.01); } near('growth from 9 to 26 in 131 years', Math.log(26.09 / 9) / 131, 0.008, 0.0005); }

/* ch9: expected value against many runs; direction of the errors on every slider setting */
{ for (const [a, b, c, h] of [[0.7, 0.6, 0, 0], [0.7, 0.6, 0.5, 0], [0.7, 0.6, 0, 0.3], [0.7, 0.6, 0.5, 0.3]]) { let e = 0; const N = 400; for (let s = 1; s <= N; s++) e += M.lists(a, b, c, h, s).est / N; near(`estimate ${[a, b, c, h]}`, e, M.expected(a, b, c, h), 6); }
  let low = true, fair = true; for (let a = 20; a <= 95; a += 5) for (let b = 20; b <= 95; b += 5) for (let c = 0; c <= 100; c += 20) for (let h = 0; h <= 50; h += 10) { const x = M.expected(a / 100, b / 100, c / 100, h / 100); if (c || h) low = low && x < 1000; else fair = fair && Math.abs(x - 1000) < 1e-6; } ok('copying and hard cases always lower it', low); ok('independent lists are fair', fair);
  const L = M.lists(0.2, 0.2, 0, 0.5, 4); ok('counts', L.seen === L.cell.filter(Boolean).length && Number.isFinite(L.est)); }

/* diagrams show the numbers in the data */
{ const F = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), has = (k, xs) => ok(`figure ${k}`, xs.every(x => F(k).includes(`>${x}</text>`)));
  has('count', ['6,938', '7,016', '7,170', '7,685', '8,243']); has('over', ['6,553', '463', '385', '140', '181', '86', '56', '329']); has('same', ['18', '27', '28', '36']); has('lat', ['1,839', '1,553', '1,119', '205']); has('size', ['349', '790', '1,475', '1,394', '1,082', '445']); has('stat', ['2,620', '1,598', '1,769', '419', '296']); has('rate', ['3.5', '9', '26']); }

const want = { 'g.sign': '225', 'o.gap': '78', 'o.dis': '848', 'c.vu': '116', 'c.pg': '858', 'l.trop': '75', 'v.dbl': '420', 'b.mean': '448', 'b.gone': '44', 'b.top': '32', 'f.n': '316', 'f.single': '120', 'f.top': '63', 's.small': '47', 'h.other': '55', 'x.elcat': '259', 'x.simons': '909', 'x.slogan': '1,924', 'a.asr': '23' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout', PJ.layout === 'essay');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const SLUG = 'how-many-languages-are-there', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
