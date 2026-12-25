'use strict';
// Checks every table of cells against text typed or read from the sources, not from models.js; pins the prose numbers;
// checks copy parity, the dot numbers stated in the prose, REGISTRY.json and accessibility hygiene.
// Run: node language/writing/how-braille-works/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), rd = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const ctx = { window: {} }; vm.runInNewContext(rd(`copy.${l}.js`), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const eq = (name, a, b) => ok(name, a === b, `${a} | ${b}`);
const dotsOf = ch => { const v = ch.codePointAt(0) - 0x2800; return [1, 2, 3, 4, 5, 6].filter(d => v >> (d - 1) & 1).join(''); };
const str = L => L.map(M.uni).join('');

/* English: characters copied from the Rules of Unified English Braille, 2024 */
{ const L = '⠁⠃⠉⠙⠑⠋⠛⠓⠊⠚⠅⠇⠍⠝⠕⠏⠟⠗⠎⠞⠥⠧⠺⠭⠽⠵'; [...L].forEach((c, i) => eq('letter ' + String.fromCharCode(97 + i), M.LET[String.fromCharCode(97 + i)], dotsOf(c)));
  [...'⠚⠁⠃⠉⠙⠑⠋⠛⠓⠊'].forEach((c, i) => eq('digit ' + i, M.DIG[i], dotsOf(c)));
  const W = { but: '⠃', can: '⠉', do: '⠙', every: '⠑', from: '⠋', go: '⠛', have: '⠓', just: '⠚', knowledge: '⠅', like: '⠇', more: '⠍', not: '⠝', people: '⠏', quite: '⠟', rather: '⠗', so: '⠎', that: '⠞', us: '⠥', very: '⠧', will: '⠺', it: '⠭', you: '⠽', as: '⠵', child: '⠡', shall: '⠩', this: '⠹', which: '⠱', out: '⠳', still: '⠌', and: '⠯', for: '⠿', of: '⠷', the: '⠮', with: '⠾', be: '⠆', enough: '⠢', were: '⠶', his: '⠦', in: '⠔', was: '⠴' };
  for (const [w, c] of Object.entries(W)) eq('standing alone: ' + w, M.ALONE[dotsOf(c)], w); eq('no other wordsigns', Object.keys(M.ALONE).length, Object.keys(W).length);
  const G = { and: '⠯', for: '⠿', of: '⠷', the: '⠮', with: '⠾', ch: '⠡', gh: '⠣', sh: '⠩', th: '⠹', wh: '⠱', ed: '⠫', er: '⠻', ou: '⠳', ow: '⠪', st: '⠌', ing: '⠬', ar: '⠜', ea: '⠂', 'be, bb': '⠆', 'con, cc': '⠒', dis: '⠲', en: '⠢', ff: '⠖', gg: '⠶', in: '⠔' };
  for (const [w, c] of Object.entries(G)) eq('group: ' + w, M.GROUP[dotsOf(c)], w); eq('no other groupsigns', Object.keys(M.GROUP).length, Object.keys(G).length);
  for (const [c, k] of Object.entries({ '⠂': 'comma', '⠆': 'semi', '⠒': 'colon', '⠲': 'stop', '⠖': 'excl', '⠦': 'quest', '⠤': 'hyph', '⠄': 'apos', '⠴': 'quote', '⠠': 'cap', '⠼': 'num', '⠰': 'g1' })) eq('sign ' + k, M.SIGN[dotsOf(c)], k);
  eq('prefixes: six more with only right-hand dots', Object.keys(M.SIGN).filter(k => M.SIGN[k] === 'pre').sort().join(), ['⠈', '⠘', '⠸', '⠐', '⠨'].map(dotsOf).sort().join());
  for (let m = 1; m < 64; m++) { const c = M.fromMask(m), e = M.english(c); ok('every cell has an English use ' + c, Object.values(e).some(Boolean)); eq('mask round trip', M.mask(c), m); }
  eq('62', str(M.plain('62')), '⠼⠋⠃'); eq('1959', str(M.plain('1959')), '⠼⠁⠊⠑⠊'); eq('Braille', str(M.plain('Braille')), '⠠⠃⠗⠁⠊⠇⠇⠑'); }
{ // our own sentences: the output of liblouis 3.40 (lou_translate, unicode.dis with en-ueb-g2.ctb), copied here, spaces as blank cells
  const P = { dinner: '⠠⠺⠑ ⠩ ⠓ ⠙⠔⠝⠻ ⠁⠋ ⠮ ⠩⠪⠲', story: '⠠⠍⠽ ⠎⠊⠌⠻ ⠊⠎ ⠗⠂⠙⠬ ⠁ ⠌⠕⠗⠽⠲', child: '⠠⠑ ⠡ ⠉ ⠓ ⠁ ⠛⠙ ⠋⠗⠲', you: '⠠⠽ ⠉ ⠙ ⠞ ⠯ ⠠⠊ ⠺ ⠝⠲', braille: '⠃⠗⠇', friend: '⠋⠗', today: '⠞⠙', people: '⠏' };
  for (const it of M.ITEMS) { const full = M.contract(it, ['w', 'g', 's']); eq('contracted ' + it.id, str(full.flatMap(s => s.cells)), P[it.id].replace(/ /g, '\u2800')); eq('nothing on = spelled out ' + it.id, str(M.contract(it, []).flatMap(s => s.cells)), str(M.plain(M.textOf(it)))); ok('shorter ' + it.id, M.count(full) < M.plain(M.textOf(it)).length); }
  eq('all examples are used', M.ITEMS.length, Object.keys(P).length); }
{ // ch3: rows by adding dots. French letters: World Braille Usage 2013, p. 180
  const FR = { 'ç': '12346', 'é': '123456', 'à': '12356', 'è': '2346', 'ù': '23456', 'â': '16', 'ê': '126', 'î': '146', 'ô': '1456', 'û': '156', 'ë': '1246', 'ï': '12456', 'ü': '1256', 'œ': '246', w: '2456' };
  for (const x of ['', '3', '36', '6']) M.TOP.forEach((l, i) => { const c = M.add(l, x), e = M.ROWS[x].en[i], f = M.ROWS[x].fr[i]; eq(`English ${l}+${x}`, M.LET[e] || Object.keys(M.GROUP).find(k => M.GROUP[k] === e), c); eq(`French ${l}+${x}`, FR[f] || M.LET[f], c); }); }
{ // ADA table 407.4.7.1.3: number of cells
  const A = { stop: 3, alarm: 4, open: 3, close: 5, main: 3, phone: 4 }; for (const [id, , c] of M.LIFT) eq('lift ' + id, c.length, A[id]); eq('PHONE', str(M.LIFT[5][2]), '⠏⠓⠐⠕'); eq('STOP', str(M.LIFT[0][2]), '⠌⠕⠏'); eq('ALARM', str(M.LIFT[1][2]), '⠁⠇⠜⠍'); eq('OPEN', str(M.LIFT[2][2]), '⠕⠏⠢'); eq('MAIN', str(M.LIFT[4][2]), '⠍⠁⠔'); eq('CLOSE', str(M.LIFT[3][2]), str(M.plain('close'))); }

/* Chinese tables against World Braille Usage 2013, p. 195 (typed from that book; the model was typed from GF 0019-2018) */
{ const I = 'b12 p1234 m134 f124 d145 t2345 n1345 l123 g1245 j1245 k13 q13 h125 x125 zh34 ch12345 sh156 r245 z1356 c14 s234'; for (const s of I.split(' ')) { const [, k, c] = /^([a-z]+)(\d+)$/.exec(s); eq('initial ' + k, M.INI[k], c); } eq('21 initials', Object.keys(M.INI).length, 21); eq('18 cells', new Set(Object.values(M.INI)).size, 18);
  const F = { a: '35', o: '26', e: '26', i: '24', u: '136', 'ü': '346', er: '1235', ai: '246', ao: '235', ei: '2346', ou: '12356', ia: '1246', iao: '345', ie: '15', iou: '1256', ua: '123456', uai: '13456', uei: '2456', uo: '135', 'üe': '23456', an: '1236', ang: '236', en: '356', eng: '3456', ian: '146', iang: '1346', in: '126', ing: '16', uan: '12456', uang: '2356', uen: '25', ong: '256', ueng: '256', 'üan': '12346', 'ün': '456', iong: '1456' };
  eq('finals', Object.keys(M.FIN).sort().join(), Object.keys(F).sort().join()); for (const [k, c] of Object.entries(F)) eq('final ' + k, M.FIN[k], c); eq('tones', [1, 2, 3, 4].map(t => M.TONE[t]).join(), '1,2,3,23'); }
{ // worked examples of GF 0019-2018, 10.2 and 7, read off the scan: the short form printed there
  const X = [['ci2', '14'], ['he2 ping2', '125 26 1234 16'], ['ren2 min2', '245 356 134 126'], ['fei1 chang2', '124 2346 12345 236'], ['hong2 qi2', '125 256 13 24'], ['cheng2 nian2', '12345 3456 1345 146'], ['tian2 tou2', '2345 146 2345 12356 2'], ['ba4', '12 35'], ['zhong4 shi4', '34 256 156'], ['gan4 jin4', '1245 1236 1245 126'], ['qing2 kuang4', '13 16 13 2356'], ['he4 xin4', '125 26 23 125 126'], ['da4 qi4 ceng2', '145 35 13 24 23 14 3456'], ['kuai4 le4', '13 13456 123 26 23'], ['hong2 shi2 zi4 hui4', '125 256 156 2 1356 23 125 2456 23'], ['yu4', '346'], ['ai4 guo2', '246 1245 135 2'], ['yun4 yong4', '456 1456'], ['wang4 yuan3 jing4', '2356 12346 3 1245 16'], ['wu4 lian2 wang3', '136 123 146 2 2356 3'], ['wo3', '135'], ['wo4', '135 23'], ['ye3 xu3', '15 125 346 3'], ['you3 yi4', '1256 24 23'], ['er2 qie3', '1235 13 15 3'], ['er4 wei2 ma3', '1235 23 2456 2 134 35 3'], ['e4 yao4', '26 23 345'], ['ci2 ai4', '14 2 246'], ['shi4 ye4', '156 23 15 23'], ['fen1', '124 356'], ['fang1 fa3', '124 236 124 35 3'], ['fei1 fan2', '124 2346 124 1236 2'], ['fen4 fa1', '124 356 23 124 35'], ['feng1 fan1', '124 3456 124 1236'], ['o2', '26'], ['o3', '26'], ['zhong1', '34 256 1'], ['guo2', '1245 135 2'], ['mang2', '134 236', 1]];
  for (const [w, c] of X) eq('GF example ' + w, M.word(w.split(' ')).flat().join(' '), c);
  eq('every tone', M.word(['mang2'], 'full').flat().join(' '), '134 236 2'); }
{ // the omission rule against a second statement of it, over every reading in the table
  const T = { f: 1, p: 2, m: 2, t: 2, n: 2, h: 2, q: 2, ch: 2, r: 2, c: 2, b: 4, d: 4, l: 4, g: 4, k: 4, j: 4, x: 4, zh: 4, sh: 4, z: 4, s: 4 }, S = { yi: [1], er: [2], wo: [3], ye: [3], you: [3], o: [1, 2, 3, 4], e: [] };
  for (const k of M.KEYS) { const t = +k.slice(-1), b = k.slice(0, -1), y = /^[aoeyw]/.test(b), i = y ? '' : /^(zh|ch|sh|.)/.exec(b)[0], want = !t || (y ? (S[b] || [4]).includes(t) : T[i] === t && !['tou2', 'le4', 'zi4'].includes(k)); eq('omit ' + k, M.omitted(M.parse(k)), want); ok('cells ' + k, M.syllable(k, 'full').length >= 1 && M.syllable(k, 'full').length <= 3); } }
{ // the character table, recounted
  const chars = new Set(Object.values(M.SYL).flatMap(s => [...s])); eq('3,500 characters', chars.size, 3500); eq('left out: hng, yo', Object.keys(M.SYL).filter(k => !M.parse(k)).join(), 'hng0,yo0,yo1');
  const base = {}; for (const k of M.KEYS) base[k.slice(0, -1)] = 1; const names = Object.keys(base).length; const none = new Set(M.KEYS.map(k => M.syllable(k, 'none').join(' '))).size; eq('toneless = toneless syllables, less e/o, me/mo', none, names - (base.e && base.o ? 1 : 0) - (base.me && base.mo ? 1 : 0));
  const cl = [...M.GROUPS.rule.values()].filter(k => k.length > 1); eq('under the rules all clashes but o involve the neutral tone', cl.filter(k => !k.some(x => x.endsWith('0'))).map(k => k.join('=')).join(), 'o2=o4'); ok('le, zi, tou stay apart', !cl.some(k => k.includes('le0') || k.includes('zi0'))); }

/* sizes and pages */
{ eq('64', new Set(Array.from({ length: 64 }, (_, m) => M.fromMask(m))).size, 64); eq('choose adds up', [0, 1, 2, 3, 4, 5, 6].reduce((a, k) => a + M.choose(6, k), 0), 64);
  ok('sizes inside the ADA ranges for signs', M.SIZE.dot >= 2.3 && M.SIZE.dot <= 2.5 && M.SIZE.cell >= 6.1 && M.SIZE.cell <= 7.6 && M.SIZE.line === 10);
  ok('40 cells fit 11.5 inches', 40 * M.SIZE.cell < 11.5 * 25.4 && 25 * M.SIZE.line < 11 * 25.4);
  for (const w of [40, 30, 20]) { // break the lines again on the text itself
    const text = Array(40).fill(M.SAMPLE).join(' '), L = ['']; for (const x of text.split(' ')) { const c = str(M.plain(x)), l = L[L.length - 1]; if (l && l.length + 1 + c.length > w) L.push(c); else L[L.length - 1] = l ? l + '\u2800' + c : c; } ok('lines hold ' + w, L.every(l => l.length <= w)); eq('lines ' + w, L.length / 40, M.linesPer(w)); { const S = Array(40).fill(M.SW2).flat(), R = ['']; for (const c of S) { const l = R[R.length - 1], c1 = 'x'.repeat(c); if (l && l.length + 1 + c > w) R.push(c1); else R[R.length - 1] = l ? l + ' ' + c1 : c1; } eq('contracted lines ' + w, R.length / 40, M.linesPer(w, true)); eq('contracted pages ' + w, M.book(300, 1800, w, true).pages, Math.ceil(300 * 1800 / (M.SAMPLE.length + 1) * R.length / 40 / 25 - 1e-9)); } eq('300 pages ' + w, M.book(300, 1800, w, false).pages, Math.ceil(300 * 1800 / (M.SAMPLE.length + 1) * L.length / 40 / 25 - 1e-9)); }
  { const full = M.plain(M.SAMPLE).length, short = M.cellsIn(true) - 1; eq('one length for each word', M.SW2.length, M.SAMPLE.split(' ').length); eq('spelled out, as liblouis en-ueb-g1', full, 304); eq('contracted, as liblouis en-ueb-g2', short, 233); ok('no word grows', M.SW2.every((n, i) => n <= M.SW[i])); }
  ok('small print pages can need fewer', M.book(100, 800, 40, true).pages < 100); }

/* prose: numbers and dot lists */
for (const [k, v] of Object.entries({ 'z.full': '1,179', 'z.rule': '1,158', 'z.none': '397', 'z.left': '36', 'z.shi4': '23', 'p.40': '573', 'p.40s': '428', 'p.save': '23', 'p.cells': '1,000', 's.a': '37', 's.b': '21', 's.c': '33', 's.d': '18', 'a.cell': '62' })) eq('binding ' + k, B[k], v);
{ const L = { 'li.kai': 'kai1', 'li.guan': 'guan1', 'li.shang': 'shang4', 'li.xia': 'xia4' };
  for (const [k, s] of Object.entries(L)) for (const [l, C] of [['zh', Z], ['en', E]]) { const key = Object.keys(C).find(x => x === k || x.endsWith('.' + k)); ok('list item ' + k, !!key, k); if (!key) continue; const got = [...C[key].matchAll(l === 'zh' ? /点位 ([\d、]+)/g : /dots? ([\d, ]*\d)/g)].map(m => m[1].replace(/\D/g, '')).join(' '); eq(`${l} ${s}`, got, M.syllable(s, 'rule').join(' ')); } }
{ const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort(); eq('same keys', zk.join(), ek.join());
  ok('no Chinese in the English copy', !ek.some(k => /[\u3000-\u9fff\uff00-\uffef]/.test(E[k])), ek.filter(k => /[\u3000-\u9fff\uff00-\uffef]/.test(E[k])).join());
  const bad = /inspir|suffer(ing|s)? from|afflict|handicap|wheelchair-bound|despite (his|her|their) blind|(?<!for )the blind\b|励志|身残志坚|不幸|可怜|瞎|残废|失明之苦|正常人/i; for (const [l, C] of [['zh', Z], ['en', E]]) ok('wording ' + l, !Object.values(C).some(v => bad.test(v.replace(/for the Blind/g, ''))), Object.keys(C).filter(k => bad.test(C[k])).join());
  const held = /how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/; ok('no link to held pages', !held.test(rd('index.html') + rd('refs.json'))); }

/* accessibility: names, words, no typing, no canvas */
{ const F = fs.readdirSync(path.join(DIR, 'figures')), all = F.map(f => [f, rd('figures/' + f)]);
  for (const [f, s] of all) { ok(f + ': no typing, no canvas', !/<canvas|type="(text|search|number)"|<textarea|contenteditable/.test(s));
    if (/^dg-/.test(f) && /role="img"/.test(s)) ok(f + ': words beside the picture', /<details class="txt">/.test(s) && Z[f.replace(/^dg-|\.html$/g, m => (m === 'dg-' ? 'dg.' : '')) + '.aria'].length > 30);
    for (const m of s.matchAll(/data-cell="(\d*)">.*?<span class="dn">([^<]*)<\/span>/g)) eq(f + ': printed dots', m[2].replace(/ /g, ''), m[1]);
    for (const m of s.matchAll(/data-cell="(\d*)"><svg[^>]*>(.*?)<\/svg>/g)) eq(f + ': drawn dots', [...m[2].matchAll(/<circle cx="(\d+)" cy="(\d+)" r="3\.6"/g)].map(c => (c[1] === '15' ? 3 : 0) + (c[2] - 5) / 10 + 1).sort().join(''), m[1]); }
  const alpha = rd('figures/dg-alpha.html'); for (const [l, c] of Object.entries(M.LET)) ok('alphabet table ' + l, alpha.includes(`<b lang="en">${l}</b><span class="cell" data-cell="${c}">`));
  const ini = rd('figures/dg-ini.html'), fin = rd('figures/dg-fin.html'); eq('18 initial cells', (ini.match(/<li>/g) || []).length, 18); eq('final cells', (fin.match(/<li>/g) || []).length, new Set(Object.values(M.FIN)).size); }

/* registry */
{ const R = JSON.parse(rd('REGISTRY.json')), S = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), J = JSON.stringify(S), others = Object.entries(S.concepts).map(([k, c]) => Object.assign({ key: k }, c)).filter(c => c.page !== R.slug);
  ok('registry read', others.length > 500, others.length);
  ok('at most six concepts and a frontier', R.concepts.length <= 7); const html = rd('index.html');
  for (const c of R.concepts) { ok('new id ' + c.id, !others.some(o => o.key === c.id)); ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)); (c.relatedPages || []).forEach(p => ok('page ' + p, J.includes(`"${p}"`))); }
  const used = new Set(others.flatMap(c => [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || []), c.title.zh, c.title.en]).map(x => x.toLowerCase())); for (const c of R.concepts) for (const a of [...c.aliases.zh, ...c.aliases.en]) ok('alias free: ' + a, !used.has(a.toLowerCase()));
  const head = l => /^# (.*?) \{#hero\}/m.exec(rd(`content.${l}.md`))[1], desc = l => /^desc: (.*)$/m.exec(rd(`content.${l}.md`))[1]; for (const l of ['zh', 'en']) { eq('title ' + l, R.title[l], head(l)); eq('desc ' + l, R.desc[l], desc(l)); } ok('English description length', desc('en').length <= 160, desc('en').length); }
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
