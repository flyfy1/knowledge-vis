'use strict';
// Model and copy tests for "How Do Children Learn to Read?". Run: node childhood/learning/how-children-learn-to-read/tests/models.cjs
// Each model is compared with the printed tables or with a calculation done another way, never with itself.
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, extra) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (extra ? ': ' + extra : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const rng = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

/* ch2: every subset of the eight signs, counted by striking letters out of the words */
{
  ok('ch2 24 different words from the eight letters', new Set(M.WORDS).size === 24 && M.WORDS.every(w => /^[atsminuk]+$/.test(w)));
  ok('ch2 24 signs, three per part, all different', M.SIGNS.length === 24 && new Set(M.SIGNS.map(s => s.p + '/' + s.m)).size === 24);
  let bad = 0;
  for (let mask = 0; mask < 256; mask++) {
    const known = new Set([...Array(8).keys()].filter(i => mask >> i & 1)), re = new RegExp(`^[${[...known].map(i => M.LETTERS[i]).join('') || '-'}]+$`), can = M.WORDS.filter(w => re.test(w)), odd = can.filter(w => M.ODD[w]).length;
    const a = M.tally(M.script('reg', known)), b = M.tally(M.script('exc', known)), c = M.tally(M.script('cmp', known)), k = known.size;
    if (a.ok !== can.length || a.off || b.ok !== can.length - odd || b.off !== odd || c.ok !== k || c.near !== k || c.off !== k) bad++;
  }
  ok('ch2 all 256 choices', bad === 0, String(bad));
  ok('ch2 the odd words are the first six and none is said as written', Object.keys(M.ODD).join() === M.WORDS.slice(0, 6).join() && Object.entries(M.ODD).every(([w, s]) => w !== s));
  M.FAMILY.forEach((f, p) => { const r = M.PARTS[p]; ok(`ch2 family ${r}`, f[0] === r && f[1] !== r && f[1][1] === r[1] && f[2][1] !== r[1] && f[2][0] !== r[0]); });
}

/* ch4: the paper's rows typed again, as printed: Finnish, Greek, Italian, Spanish, Portuguese, French P1 P2, Austrian, German, Norwegian, Icelandic, Swedish, Dutch, Danish P1 P2, Scottish P1 P2 */
{
  const row = s => s.split(' ').map(Number), N = row('70 44 38 40 38 45 29 57 28 40 37 25 28 65 40 30 30'), A = row('7.87 6.75 6.89 6.84 7.01 6.69 7.94 7.55 7.40 7.94 6.86 7.48 6.97 7.65 8.55 5.59 6.56');
  const W = row('98.29 97.60 95.32 94.72 73.54 79.07 99.23 97.47 97.72 91.81 94.07 95.11 95.44 71.07 92.57 33.89 76.39'), X = row('95.04 92.05 89.40 88.82 76.90 84.94 97.42 91.91 94.35 90.76 86.49 87.67 82.24 53.72 81.25 29.26 63.52');
  M.EURO.forEach((g, i) => ok(`ch4 ${g.key}`, g.n === N[i] && g.age === A[i] && g.word === W[i] && g.non === X[i])); ok('ch4 seventeen groups', M.EURO.length === 17);
  const one = M.EURO.map((g, i) => i).filter(i => M.EURO[i].grade === 1), z = v => { const m = v.reduce((a, b) => a + b) / v.length, s = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length); return v.map(x => (x - m) / s); };
  const r = (I, Y) => { const a = z(I.map(i => A[i])), b = z(I.map(i => Y[i])); return a.reduce((s, x, i) => s + x * b[i], 0) / a.length; }, no = one.filter(i => i !== 15);
  for (const [k, Y] of [['word', W], ['non', X]]) { near(`ch4 link ${k}`, M.ageLink(k, false), r(one, Y), 1e-12); near(`ch4 link ${k} without Scotland`, M.ageLink(k, true), r(no, Y), 1e-12); ok(`ch4 little is left ${k}`, Math.abs(r(no, Y)) < 0.1); ok(`ch4 Scotland lowest, Denmark next ${k}`, one.slice().sort((a, b) => Y[a] - Y[b]).slice(0, 2).join() === '15,13'); }
  ok('ch4 fourteen first-year groups', one.length === 14); ok('ch4 the Scottish group is over a year younger than any other', Math.min(...no.map(i => A[i])) - A[15] > 1); near('ch4 Denmark about two years older', A[13] - A[15], 2, 0.1);
}

/* ch5: read a text word by word instead of using the formula */
{
  for (const [N, p, k] of [[1000, 0.8, 3], [1000, 0.4, 3], [300, 0.5, 1], [3000, 0.2, 5]]) {
    const R = rng(N + k), cum = []; let s = 0; for (let r = 1; r <= 300; r++) cum.push(s += 1 / r);
    let got = 0, share = 0; const T = 400;
    for (let t = 0; t < T; t++) { const hit = new Int32Array(300); for (let i = 0; i < N; i++) { const u = R() * s; let lo = 0, hi = 299; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < u) lo = m + 1; else hi = m; } if (R() < p) hit[lo]++; } hit.forEach((h, i) => { if (h >= k) { got++; share += 1 / (i + 1) / s; } }); }
    const q = M.selfTeach(N, p, k); near(`ch5 words ${N} ${p} ${k}`, q.words, got / T, 1); near(`ch5 share ${N} ${p} ${k}`, q.text, share / T, 0.01);
  }
  for (const n0 of [0, 1000, 5000]) ok('ch5 nothing read right, nothing learnt', M.selfTeach(n0, 0, 1).words === 0); ok('ch5 nothing read', M.selfTeach(0, 1, 1).words === 0);
  for (const n0 of [400, 1000, 4000]) for (const k of [1, 3, 8]) near('ch5 half the chance is half the reading', M.selfTeach(n0, 0.4, k).words, M.selfTeach(n0 / 2, 0.8, k).words, 1e-9);
  let up = true; for (const k of [1, 3, 8]) for (let i = 1; i <= 50; i++) if (M.selfTeach(i * 100, 0.8, k).words < M.selfTeach(i * 100 - 100, 0.8, k).words) up = false; ok('ch5 more reading never loses words', up);
}

/* ch6: the words shown must match the pronunciations used */
{
  const cons = { bear: 'b r', beer: 'b r', bar: 'b r', bore: 'b r', cat: 'k t', squirrel: 's k w r l', monkey: 'm ng k', boy: 'b', great: 'g r t', greet: 'g r t', grit: 'g r t', good: 'g d', fun: 'f n', long: 'l ng', sad: 's d', goat: 'g t', one: 'w n', an: 'n', on: 'n', in: 'n', own: 'n', this: 'dh s', her: 'h r', tea: 't' };
  const bare = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), rhyme = s => bare(s).replace(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/, '');
  for (const it of M.ITEMS) {
    const e = E['ch6.words.' + it.key].split('|'), z = Z['ch6.words.' + it.key].split('|'); ok(`ch6 ${it.key} eight words in both`, e.length === 8 && z.length === 8 && it.words.length === 8);
    it.words.forEach(([s], i) => ok(`ch6 ${it.key} ${e[i]}`, s === (it.kind === 'en' ? cons[e[i]] : rhyme(e[i].split(',')[0])), s));
    if (it.kind === 'en') ok(`ch6 ${it.key} same words`, z.every((w, i) => w.split(' ')[0] === e[i])); ok(`ch6 ${it.key} answer fits its sentence`, it.words[it.answer][2] === 1);
    const S = { sound: 1, sentence: 1 }, both = M.left(it, S), trap = 'ef'.includes(it.key);
    ok(`ch6 ${it.key} sound and sentence leave one`, both.length === 1 && (both[0] === it.answer) === !trap); if (!trap) for (const k of ['sound', 'part', 'sentence']) ok(`ch6 ${it.key} ${k} alone is not enough`, M.left(it, { [k]: 1 }).length > 1);
  }
  ok('ch6 all three clues on the river leave nothing', M.left(M.ITEMS[5], { sound: 1, part: 1, sentence: 1 }).length === 0);
}

/* ch8: a grid of a hundred by a hundred, and the side worth lengthening */
{
  for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) {
    let c = 0; for (let x = 0; x < 100; x++) for (let y = 0; y < 100; y++) if (x < 5 * i && y < 5 * j) c++; const w = i / 20, l = j / 20, a = M.understood(w, l); if (Math.abs(a - c / 1e4) > 1e-9) ok(`ch8 ${i} ${j}`, false);
    const up = x => Math.min(1, x + 0.1), gw = M.understood(up(w), l) - a, gl = M.understood(w, up(l)) - a; if (a > 0 && w !== l && (w < l) !== (gw > gl)) ok(`ch8 gain ${i} ${j}`, false, `${gw} ${gl}`);
  }
  ok('ch8 the start is lower than either', M.understood(M.START8.w, M.START8.l) < Math.min(M.START8.w, M.START8.l));
}

/* ch9: walk the passage; every letter is seen, and each widening saves no more than the last */
for (const [l, C] of [['zh', Z], ['en', E]]) {
  const len = [...C['ch9.text']].length; ok(`ch9 ${l} passage is plain characters`, len === C['ch9.text'].length); let prev = null, save = null;
  for (let r = 2; r <= 16; r += 2) { const s = M.stops(len, r), seen = new Set(); s.forEach(p => { for (let x = p; x <= Math.min(len - 1, p + r); x++) seen.add(x); }); let c = 1, at = 0; while (at + r < len - 1) { at += r / 2; c++; } ok(`ch9 ${l} ${r}`, seen.size === len && s.length === c && s.every((p, i) => !i || p > s[i - 1])); if (prev != null) { const d = prev - s.length; ok(`ch9 ${l} saving ${r}`, d >= 0 && (save == null || d <= save), `${d} after ${save}`); save = d; } prev = s.length; }
}

/* prose numbers and printed figures */
const want = { 'ch2.four': '5', 'ch2.all': '24', 'ch2.last': '8', 'ch3.ps': '61%', 'ch4.fi': '98%', 'ch4.da': '71%', 'ch4.sc': '34%', 'ch4.sc2': '76%', 'ch4.r': '0.64', 'ch4.rx': '0.06', 'ch5.words': '62', 'ch5.text': '72%', 'ch6.exact': '8', 'ch7.low': '31', 'ch8.w': '60%', 'ch8.l': '80%', 'ch8.a': '48%', 'ch9.two': '43/131', 'ch9.four': '21/65', 'ch9.eight': '10/32', 'ch9.twelve': '7/21' };
for (const [k, v] of Object.entries(want)) { const b = typeof B[k] === 'object' ? B[k].zh + '/' + B[k].en : B[k]; ok(`prose ${k}`, b === v, `${b} vs ${v}`); }
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null));
ok('printed figures', JSON.stringify(M.FIG) === '{"phone":{"cn":{"yes":[12,83],"no":[18,21]},"pt":{"yes":[30,72],"no":[30,19]}},"phonics":{"nrp":0.41,"early":0.55,"late":0.27,"camilli":0.24,"five":[0.22,0.3],"seven":0.07},"home":{"dialogic":0.59,"shared":0.194,"active":0.028},"span":{"en":[4,15],"zh":[1,2]}}');
for (const C of [Z, E]) ok('no link to a held page', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(JSON.stringify(C)));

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
  ok('page.json: essay layout, not registered yet', PJ.layout === 'essay' && PJ.status === undefined);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  for (const [l, C] of [['zh', Z], ['en', E]]) { ok(`${l} title matches the page`, Object.values(C).includes(REG.title[l])); ok(`${l} desc matches the page`, C['doc.desc'] === REG.desc[l]); }
  const SLUG = 'how-children-learn-to-read', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
