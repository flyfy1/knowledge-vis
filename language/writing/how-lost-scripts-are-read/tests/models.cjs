'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node language/writing/how-lost-scripts-are-read/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const D = require(path.join(DIR, 'data.js')), P = require(path.join(DIR, 'signs.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
/* ch2: the texts really have the stated inventories; the estimate agrees with its own formula and with the verdict words */
{ const G = {}; for (const k of ['kana', 'latin', 'han']) { G[k] = M.growth(D[k]); ok(`${k} length`, D[k].length === 1500); ok(`${k} distinct`, G[k][1500] === new Set(D[k]).size && Math.max(...D[k]) + 1 === G[k][1500]); ok(`${k} numbered by first appearance`, D[k].every((x, i) => x <= G[k][i])); }
  ok('known inventories: 25 letters, 68 kana, 493 characters', [G.latin, G.kana, G.han].map(g => g[1500]).join() === '25,68,493', [G.latin, G.kana, G.han].map(g => g[1500]).join());
  const ALICE = require(path.join(DIR, '../../statistics/why-a-few-words-do-most-of-the-work/corpus.en.js')).replace(/[^a-z]/g, '').slice(0, 1500), id = new Map(); ok('text B is Alice', [...ALICE].every((c, i) => { if (!id.has(c)) id.set(c, id.size); return id.get(c) === D.latin[i]; }));
  near('Mackay, both forms', M.mackay(100, 45), 100 * 100 / 55 - 100, 1e-9);
  for (const [k, kind] of [['latin', 'letters'], ['kana', 'syllables'], ['han', 'words']]) for (let L = 100; L <= 1500; L += 20) ok(`${k} at ${L}: estimate has the right kind`, M.kindOf(M.mackay(L, G[k][L])) === kind, M.mackay(L, G[k][L]));
  ok('enough different shapes', M.GLYPHS.length >= G.han[1500] && new Set(M.GLYPHS.map(g => JSON.stringify(M.glyph(0, 1) && [g.m, g.dot, g.ring]))).size === M.GLYPHS.length); }

/* ch3: spellings and the only consistent choice, found by a separate matcher that uses nothing but the rule "one sign, one letter" */
{ ok('cartouches', M.CARTS.map(c => c.signs.join(' ')).join('|') === 'p t1 o l m i i s|k1 l i o p a t2 r a|a l k2 s i n t2 r s2');
  const fits = ns => { const v = {}; return M.CARTS.every((c, i) => ns[i].length === c.signs.length && c.signs.every((g, k) => { if (v[g] && v[g] !== ns[i][k]) return false; v[g] = ns[i][k]; return true; })); };
  const all = []; for (const a of M.NAMELIST) for (const b of M.NAMELIST) for (const c of M.NAMELIST) { const f = fits([a, b, c]); if (f) all.push([a, b, c].join()); ok(`page agrees ${a} ${b} ${c}`, M.tryNames([a, b, c]).ok === f); }
  ok('exactly one set of names', all.join('|') === 'PTOLMEES,KLEOPATRA,ALKSENTRS', all.join('|'));
  for (const [i, w] of [[1, 'KLEOPATRA'], [2, 'ALKSENTRS']]) ok(`ring ${i + 1} alone has one answer`, M.NAMELIST.filter(n => M.tryNames(i === 1 ? ['PTOLMEES', n, ''] : ['PTOLMEES', '', n]).ok).join() === w);
  ok('two signs for T', M.tryNames(['PTOLMEES', 'KLEOPATRA', '']).letter.t1 === 'T' && M.tryNames(['PTOLMEES', 'KLEOPATRA', '']).letter.t2 === 'T');
  ok('counts of signs read', M.tryNames(['PTOLMEES', '', '']).known === 7 && M.tryNames(['PTOLMEES', 'KLEOPATRA', 'ALKSENTRS']).known === 14, M.tryNames(['PTOLMEES', 'KLEOPATRA', 'ALKSENTRS']).known); }

/* ch5: from the displayed words alone: every partition consistent with the clues is the same grid; one heading and one labelling */
{ const G = M.GRID, last = G.families.map(f => f.map(w => w[w.length - 1]));
  ok('three forms differ only in the last sign', G.families.every(f => f.every(w => w.length === 3 && w.slice(0, -1).join() === f[0].slice(0, -1).join())));
  ok('twelve different last signs', new Set(last.flat()).size === 12);
  const same = (a, b) => last.some(r => r.includes(a) && r.includes(b)) ? 'row' : last[0].some((_, c) => last.some(r => r[c] === a) && last.some(r => r[c] === b)) ? 'col' : ''; ok('clues are consistent: no pair shares both', last.flat().every(a => last.flat().filter(b => b !== a && same(a, b) === 'row').length === 2 && last.flat().filter(b => b !== a && same(a, b) === 'col').length === 3));
  ok('sorted grid accepted', M.judgeGrid(last.flat(), G).ok); { const c = last.flat(); [c[0], c[4]] = [c[4], c[0]]; ok('one swap rejected', !M.judgeGrid(c, G).ok); }
  // brute force without the page's namings(): every map of rows and columns, every heading
  const P4 = M.perms(['k', 'm', 'n', 't']), P3 = M.perms(['a', 'i', 'u']), sols = [];
  G.headings.forEach((h, hi) => { for (const cp of P4) for (const vp of P3) { const rd = h.map(g => { const r = last.findIndex(x => x.includes(g)); return cp[r] + vp[last[r].indexOf(g)]; }).join('-'); if (rd === 'ki-ma-tu-ni') sols.push([hi, cp, vp]); } });
  ok('144 namings before the name', P4.length * P3.length === 144); ok('exactly one heading and one naming spell Ki-ma-tu-ni', sols.length === 1 && sols[0][0] === 1, sols.length);
  for (const perm of [last.flat(), [2, 0, 3, 1].flatMap(r => [last[r][1], last[r][2], last[r][0]])]) { ok('any order of rows and columns works', M.judgeGrid(perm, G).ok); ok('counts per heading', G.headings.map(h => M.namings(perm, h, G.town).length).join() === '0,1,0,0'); const nm = M.namings(perm, G.headings[1], G.town)[0]; ok('second town, never used, reads Ta-ni-mu', M.readWord(G.headings[0], perm, nm) === 'tanimu'); }
  ok('reason given for a clash is true: ends of the other four-sign headings stand in different columns', G.headings.every((h, i) => i === 1 || h.length !== 4 || last.findIndex(r => r.includes(h[0])) < 0 || last.find(r => r.includes(h[0])).indexOf(h[0]) !== last.find(r => r.includes(h[3])).indexOf(h[3]))); ok('first heading has three signs', G.headings[0].length === 3); }

/* ch6: key size with whole numbers; Shannon's own figure; the curves can be recomputed */
{ let f = 1n; for (let i = 2n; i <= 26n; i++) f *= i; near('26! in bits', M.KEYBITS, Math.log2(Number(f)), 1e-9); ok('about 4 with 26 zeros', String(f).length === 27 && String(f)[0] === '4');
  const U = d => M.unicity(M.KEYBITS, M.H0, d); near('unicity at 1 bit', U(1), 23.9, 0.05); ok('0.6 to 1.3 bits gives 22 to 26, near Shannon\'s 30', U(0.6) > 21 && U(1.3) < 27);
  const LB = M.logBig(D.big); ok('messages are not in the training part', D.pass.length === 8 && D.pass.every(p => p.length === 600 && /^[a-z]+$/.test(p)) && D.trainLetters === D.uni.reduce((a, b) => a + b, 0));
  for (const n of [60, 200, 600]) { const i = M.LENS.indexOf(n); near(`pairs at ${n}`, M.PCT(D, 'pairs', n, LB), D.curve.pairs[i], 1e-4); near(`counts at ${n}`, M.PCT(D, 'count', n, LB), D.curve.count[i], 1e-4); }
  ok('counts alone stay under half', Math.max(...D.curve.count) < 0.5); ok('pairs above 90% from 240', M.LENS.every((n, i) => n < 240 || D.curve.pairs[i] > 0.9));
  const { c, key } = M.encipher('thequickbrownfox', 5); ok('cipher is one to one', new Set(key).size === 26 && c.every((x, i) => x === key['thequickbrownfox'.charCodeAt(i) - 97])); }

/* ch9: survivors recounted by reading words one at a time (backtracking), not by listing all 5,040 keys */
{ const count = (k, lang, spare) => { const out = new Set(), lex = M.LEX[lang], go = (i, map, miss, rd) => { if (i === k) { out.add(rd.join(' ')); return; } const w = M.INSCR[i];
      for (const x of lex) { if (x.length !== w.length) continue; const m2 = { ...map }; let good = true; for (let j = 0; j < w.length && good; j++) { if (m2[w[j]] == null) { if (Object.values(m2).includes(x[j])) good = false; else m2[w[j]] = x[j]; } else if (m2[w[j]] !== x[j]) good = false; } if (good) go(i + 1, m2, miss, [...rd, x]); } };
    go(0, {}, 0, []); return out.size; };
  for (const l of ['a', 'b']) for (let k = 1; k <= 7; k++) ok(`readings ${l} ${k}`, M.survivors(k, l, 0).n === count(k, l, 0), `${M.survivors(k, l, 0).n} vs ${count(k, l, 0)}`);
  const row = (l, s) => [1, 2, 3, 4, 5, 6, 7].map(k => M.survivors(k, l, s).n).join(); ok('right list', row('a', 0) === '9,6,3,1,1,1,1', row('a', 0)); ok('wrong list', row('b', 0) === '10,9,4,2,1,0,0', row('b', 0)); ok('wrong list, one exception', row('b', 1) === '210,231,40,15,3,1,1', row('b', 1));
  for (const s of [0, 1]) for (let k = 1; k <= 7; k++) { const r = M.survivors(k, 'a', s); ok(`original among the readings ${s} ${k}`, r.list.some(x => x.join(' ') === M.TRUE_WORDS.slice(0, k).join(' '))); }
  ok('lists share no word', !M.LEX.a.some(x => M.LEX.b.includes(x))); ok('seven signs', new Set(M.INSCR.flat()).size === 7 && M.LEX.a.length > 40 && M.LEX.b.length > 40); }

/* signs are shapes: no ancient or private-use character anywhere a phone would have to draw it */
{ for (const f of ['index.html', 'copy.zh.js', 'copy.en.js', 'app.js', 'signs.js', 'data.js', ...fs.readdirSync(path.join(DIR, 'figures')).map(x => 'figures/' + x)]) { const s = fs.readFileSync(path.join(DIR, f), 'utf8'), bad = [...s].filter(ch => { const c = ch.codePointAt(0); return c > 0xffff || (c >= 0xe000 && c <= 0xf8ff) || c === 0xfffd; }).filter(ch => !(f === 'index.html' && ch.codePointAt(0) >= 0x1f300 && ch.codePointAt(0) < 0x1fb00)); ok(`${f}: only ordinary characters`, bad.length === 0, bad.slice(0, 5).map(c => c.codePointAt(0).toString(16)).join()); }
  for (const c of M.CARTS) for (const g of [...c.signs, ...c.tail]) ok(`outline ${g}`, P['e_' + g] && P['e_' + g].d.length > 20); }

/* diagram figures */
{ near('Indus signs per object', 13372 / 2905, 4.6, 0.05); const F = fs.readFileSync(path.join(DIR, 'figures/dg-little.html'), 'utf8'); ok('diagram 9 numbers', ['7,400', '13,400', '15,000', '5.3', '4.6', '556'].every(x => F.includes(`>${x}</text>`))); near('rongorongo per object', 15000 / 27, 555.6, 0.1); }

const want = {"kana100": "45", "kana100r": "55", "kana100e": "82", "kanaAll": "68", "keybits": "88", "uni": "24", "key87": "440", "key87x": "5", "p200": "81", "c200": "31"};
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
  const SLUG = 'how-lost-scripts-are-read', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
