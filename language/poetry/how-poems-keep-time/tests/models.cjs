'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node language/poetry/how-poems-keep-time/tests/models.cjs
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
/* ch3: fixed stresses against the CMU Pronouncing Dictionary entries (copied here); readings listed by a separate count */
{ const CMU = { compare: '01', "summer's": '10', darling: '10', yonder: '10', window: '10', batter: '10', desert: '10', marriage: '10', confusing: '010', ever: '10' };
  for (const L of M.LINES) { ok(`${L.id} has ten syllables`, L.s.length === 10); let w = '', c = '';
    for (const [s, end, k] of L.s) { w += s; c += k; if (end) { const id = w.toLowerCase().replace(/’/g, "'").replace(/[^a-z'-]/g, ''); if (c.length > 1 && id !== 'three-personed') ok(`dictionary ${id}`, CMU[id] === c, c); w = c = ''; } } }
  for (const L of M.LINES) { const free = L.s.filter(x => 'cf'.includes(x[2])).length, R = M.readings(L); ok(`${L.id} readings`, R.length === 2 ** free && new Set(R.map(String)).size === R.length);
    let usual = 0, strict = 0; for (let b = 0; b < 1024; b++) { const v = [...b.toString(2).padStart(10, '0')].map(Number); if (L.s.some((x, i) => (x[2] === '1' && !v[i]) || (x[2] === '0' && v[i]))) continue; const odd = v[2] + v[4] + v[6] + v[8]; if (!odd && (!v[0] || !v[1])) usual++; if (v.join('') === '0101010101') strict++; }
    ok(`${L.id} usual readings`, R.filter(M.usual).length === usual && usual > 0, usual); ok(`${L.id} strict readings`, R.filter(M.strict).length === strict); }
  ok('Donne has no strict reading', M.readings(M.LINES.find(x => x.id === 'batter')).every(r => !M.strict(r))); ok('Macbeth as read for sense', M.readings(M.LINES.find(x => x.id === 'desert')).some(r => r.join('') === '0100010001'));
  ok('feet', M.feet([1, 0, 0, 1, 0, 0, 1, 1, 0, 1]).join() === 'trochee,iamb,pyrrhic,spondee,iamb'); }

/* ch4: every one of the 4^n sequences judged syllable by syllable from the rules as written, not with breaks() */
{ const W = { A: 'ZZPPZ', B: 'PPZZP', a: 'PPPZZ', b: 'ZZZPP' }, op = { P: 'Z', Z: 'P' };
  for (const n of [5, 7]) for (const len of [4, 8]) { const line = k => (n === 7 ? op[W[k][1]].repeat(2) : '') + W[k], good = [];
    for (let i = 0; i < 4 ** len; i++) { const q = [...i.toString(4).padStart(len, '0')].map(d => 'ABab'[d]), l = q.map(line), e = l.map(x => x[n - 1]); if (l.every((x, j) => (j % 2 ? e[j] === 'P' && x[1] !== l[j - 1][1] : j === 0 || (e[j] === 'Z' && x[1] === l[j - 1][1])))) good.push(q.join('')); }
    ok(`four legal forms ${n} x ${len}`, good.length === 4 && good.sort().join() === M.poems(len, n).map(x => x.join('')).sort().join(), good.join()); for (const g of good) for (let k = 1; k <= len; k++) ok('one way on after any legal start', M.poems(len, n, [...g].slice(0, k)).length === 1); }
  ok('a broken start has no legal end', M.poems(8, 5, ['A', 'A']).length === 0); ok('reasons', M.breaks('A', 1, 'A', 5).join() === 'rhyme,dui' && M.breaks('A', 2, 'B', 5).join() === 'nian' && M.breaks('B', 2, 'B', 5).join() === 'end'); }

/* ch6: the ten poems. Expected classes come from Wang Li's remarks and the rhyme books, written out here by hand */
{ const by = id => D.poems.find(p => p.id === id), cls = id => by(id).lines.map(l => l.map(x => (x[3] === 'P' ? 'P' : 'Z')).join('')).join(' '), J = (id, h) => M.judge(by(id).lines, h);
  ok('ten poems, 380 characters', D.poems.length === 10 && D.poems.flatMap(p => p.lines.flat()).length === 380);
  ok('every entry complete', D.poems.every(p => p.lines.flat().every(x => x.length === 5 && /^[a-z]+$/.test(x[1]) && x[2] >= 1 && x[2] <= 4 && 'PSQR'.includes(x[3])))); ok('no entering tone before -n or -ng', D.poems.flatMap(p => p.lines.flat()).every(x => x[3] !== 'R' || !/n$|ng$/.test(x[1])));
  ok('Spring View', cls('chunwang') === 'ZZPPZ PPZZP ZPPZZ ZZZPP PZPPZ PPZZP ZPPZZ PZZPP', cls('chunwang')); ok('Stork Tower', cls('guanque') === 'ZZPPZ PPZZP ZPPZZ ZZZPP');
  for (const p of D.poems) { const a = M.judge(p.lines, 'then'); if (!['saishang', 'huanghe'].includes(p.id)) ok(`${p.id} keeps the later rules by the rhyme books`, a.c.off === 0 && a.broken === 0); ok(`${p.id} marks add up`, Object.values(a.c).reduce((x, y) => x + y, 0) === p.lines.flat().length); }
  ok('Wang Wei: third line does not adhere', J('saishang', 'then').c.off === 0 && J('saishang', 'then').links[2] === 'nonian' && J('saishang', 'then').broken === 1); ok('Yellow Crane Tower: the syllables Wang Li names, except the third of a type C line', J('huanghe', 'then').marks.flatMap((m, i) => m.map((x, j) => (x === 'off' ? by('huanghe').lines[i][j][1] : ''))).filter(Boolean).join() === 'cheng,he,qu,kong' && J('huanghe', 'then').marks[2][4] === 'free'); ok('Yellow Crane Tower: older first half', J('huanghe', 'then').marks.map((m, i) => (m.includes('off') ? i : '')).join('') === '023' && cls('huanghe').split(' ')[2] === 'PZZZZZZ' && cls('huanghe').split(' ')[3].endsWith('PPP'));
  const m = (id, i, j) => J(id, 'then').marks[i][j]; ok('wildfire couplet: bent and rescued', m('caoyuan', 2, 3) === 'bend' && m('caoyuan', 3, 2) === 'rescue'); ok('children line: third and fourth changed round', m('yueye', 2, 2) === 'special' && m('yueye', 2, 3) === 'special'); ok('Li Bai: lone level rescued twice', m('wusong', 1, 0) === 'bend' && m('wusong', 1, 2) === 'rescue' && m('wusong', 5, 0) === 'bend');
  ok('a lone level is outside the rules', M.judge([['ZPZZP'].map(s => [...s].map(k => ['', '', 1, k === 'P' ? 'P' : 'Q', 0]))[0]], 'then').marks[0][0] === 'off');
  ok('only entering-tone words change sides in Mandarin, with one exception', D.poems.flatMap(p => p.lines.flat()).filter(x => (x[2] <= 2) !== (x[3] === 'P') && x[3] !== 'R').map(x => x[1] + x[2]).join() === 'liao2'); }

/* ch8: chances added up over all patterns, and a seeded simulation */
{ const pr = (s, q) => [...s].reduce((a, x) => a * (x === '1' ? q : 1 - q), 1);
  for (const q of [0.25, 0.4, 0.6]) { let a = 0, b = 0; for (let i = 0; i < 1024; i++) { const s = i.toString(2).padStart(10, '0'), v = [...s].map(Number); if (s === '0101010101') a += pr(s, q); if (M.usual(v)) b += pr(s, q); } near(`strict ${q}`, M.chance('en', 'strict', q, 1), a, 1e-12); near(`usual ${q}`, M.chance('en', 'usual', q, 1), b, 1e-12); }
  ok('14 of 32 five-syllable patterns', Object.values(M.FITS5).flat().length === 14 && new Set(Object.values(M.FITS5).flat()).size === 14); near('even odds, one line', M.chance('zh', 'usual', 0.5, 1), 14 / 32, 1e-12); near('even odds, four patterns', M.chance('zh', 'strict', 0.5, 1), 4 / 32, 1e-12);
  let s = 2463; const rnd = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const type = w => Object.keys(M.FITS5).find(k => M.FITS5[k].includes(w)); let hit = 0; const N = 2000000; for (let i = 0; i < N; i++) { const a = [0, 1].map(() => type(Array.from({ length: 5 }, () => (rnd() < 0.5 ? 'P' : 'Z')).join(''))); if (a[0] && a[1] && !M.breaks(a[1], 1, a[0], 5).length) hit++; } near('two lines by simulation', hit / N, M.chance('zh', 'usual', 0.5, 2), 0.0008);
  ok('chances fall with every line', ['en', 'zh'].every(l => ['strict', 'usual'].every(h => [1, 2, 3, 4, 5, 6, 7].every(n => M.chance(l, h, 0.4, n + 1) < M.chance(l, h, 0.4, n))))); }

/* ch9: evening out keeps the total between first and last strong syllable; full evenness gives equal gaps */
{ for (const L of M.TIMED) { ok(`${L.id} has ten syllables`, L.s.length === 10); const a = M.timing(L, 0, 0); for (const e of [0, 0.35, 1]) { const d = M.timing(L, e, 400), at = d.at; near(`${L.id} total ${e}`, d.total, a.total, 1e-9); d.gaps.forEach((g, i) => near(`${L.id} gap`, d.start[at[i + 1]] - d.start[at[i]], g, 1e-9)); near(`${L.id} over the line end`, d.over, d.next + d.lead - d.start[at[at.length - 1]], 1e-9); } near(`${L.id} even`, M.timing(L, 1, 0).cv, 0, 1e-12); }
  ok('gaps as spoken', M.TIMED.map(L => M.timing(L, 0, 0).gaps.join('/')).join(' ') === '460/460/460/460 940/620/300 300/460/460/460/460', M.TIMED.map(L => M.timing(L, 0, 0).gaps.join('/')).join(' ')); }

/* counts quoted from tools/count_zh.py and tools/count_en.py; diagrams show the same numbers */
{ const F = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'); ok('figure 5', ['5,525', '16', '595', '422'].every(x => F('lone').includes(`>${x}</text>`))); ok('figure 6', [37, 68, 18, 94, 12, 84, 21, 79, 20, 86].every(x => F('stress').includes(`>${x}</text>`))); ok('figure 7', ['0.6%', '10.6%', '8.1%', '59.1%'].every(x => F('prose').includes(`>${x}</text>`))); ok('figure 8', [380, 468, 477, 483, 493].every(x => F('dauer').includes(`>${x}</text>`))); }

const want = { 'r.summer': '64', 'r.summerU': '12', 'h.n': '107', 'h.strict': '38', 'h.strictP': '36', 'h.turned': '29', 'h.turnedP': '27', 'h.polyP': '5', 'h.monoP': '13', 'c.combo8': '65,536', 't.all': '14,476', 't.poems': '9,445', 't.lone': '16', 't.loneP': '0.3', 't.resP': '41', 't.specP': '13', 't.tail3P': '0.8', 'p.r': '65', 'p.rl': '24', 'e.aliceU': '10.6', 'e.aliceS': '0.6', 'e.sonU': '59', 'e.cryU': '38', 'e.modelU': '10.9', 'e.modelS': '0.08', 'e.poem8m': '25' };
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
  const SLUG = 'how-poems-keep-time', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
