'use strict';
// Pins the page's models against hand counts, brute force and independent recomputation, and every prose number
// ({=…} bindings) against the model. Also: the data against the sibling page's corpus, copy parity, no Han in app.js /
// models.js, no CJK in the English copy, every literal key app.js uses exists, registry anchors, diagram literals.
// Run: node language/writing/how-chinese-characters-work/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const D = require(path.join(DIR, 'hanzi-data.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eqB = (keys, want) => ok('bindings ' + keys.join(' '), keys.every((k, i) => B[k] === want[i]), keys.map(k => B[k]).join(' | '));
const isHan = c => /[一-鿿]/.test(c);
const K = M.book(D), BG = M.bigramTable(D);

/* data against the sibling page's corpus (the same book, cleaned the same way) */
{
  const sib = path.join(DIR, '..', '..', 'statistics', 'why-a-few-words-do-most-of-the-work', 'corpus.zh.js');
  const han = Array.from(require(sib)).filter(isHan), cut = Math.floor(han.length * 0.85);
  const cnt = a => { const m = new Map(); for (const c of a) m.set(c, (m.get(c) || 0) + 1); return m; };
  const tr = cnt(han.slice(0, cut)), te = cnt(han.slice(cut));
  ok('book: N and split match the sibling corpus', K.N.all === han.length && K.N.train === cut && D.book.trainChars === cut);
  ok('book: every type count matches a direct recount', K.types.every((c, i) => K.train[i] === (tr.get(c) || 0) && K.test[i] === (te.get(c) || 0)) && K.V === new Set(han).size);
  ok('book: ranked by training count, ties by code point (no test information)', K.types.every((c, i) => !i || K.train[i] < K.train[i - 1] || (K.train[i] === K.train[i - 1] && c.codePointAt(0) > K.types[i - 1].codePointAt(0))));
  ok('book: test text is the last 15%', Array.from(D.book.testText).filter(isHan).join('') === han.slice(cut).join(''));
  ok('book: passage is inside the test text', D.book.testText.includes(D.book.passage));
}

/* ch3: phonetic classes */
{
  const T = [['fāng', 'fāng', 'same'], ['fāng', 'fáng', 'tone'], ['gōng', 'jiāng', 'none'], ['qīng', 'jīng', 'rhyme'], ['bāo', 'bào', 'tone'], ['gǔ', 'kū', 'rhyme'], ['pí', 'pō', 'initial'], ['mǎ', 'ma', 'tone'], ['yě', 'tā', 'none'], ['zhōng', 'chōng', 'rhyme']];
  ok('ch3 matchClass on hand cases', T.every(([a, b, k]) => M.matchClass(a, b) === k), T.map(([a, b]) => M.matchClass(a, b)).join(','));
  ok('ch3 parsePy tones', M.parsePy('lǜ').tone === 4 && M.parsePy('ma').tone === 5 && M.parsePy('zhōng').ini === 'zh' && M.parsePy('ān').ini === '');
  // independent reclassification with a different tone stripper
  const strip = s => s.normalize('NFD').replace(/[̀-̌]/g, m => (m === '̈' ? m : '')).normalize('NFC');
  let syl = 0, tot = 0, exact = 0;
  for (const [, p, ms] of D.fam) for (const [, c] of ms) { tot++; if (strip(p) === strip(c)) { syl++; if (p === c) exact++; } }
  const F = M.famStats(D.fam);
  ok('ch3 famStats: classes sum to the total and agree with an independent count', Object.values(F.n).reduce((a, b) => a + b, 0) === F.tot && F.tot === tot && F.n.same + F.n.tone === syl && F.n.same === exact);
  ok('ch3 thirteen families, 6–11 members each', D.fam.length === 13 && D.fam.every(f => f[2].length >= 6 && f[2].length <= 11));
  const fam = p => D.fam.find(f => f[0] === p);
  ok('ch3 prose: the fang family is all fang, the ye family has no ye', fam('方')[2].every(m => strip(m[1]) === 'fang') && fam('也')[2].every(m => !/^ye$/.test(strip(m[1]))));
  eqB(['ch3.tot', 'ch3.syl', 'ch3.same', 'ch3.rhyme', 'ch3.none', 'ch3.fang', 'ch3.ye'], [String(tot), Math.round(100 * syl / tot) + '%', Math.round(100 * exact / tot) + '%', '20%', '23%', '9', '7']);
}

/* ch4: radicals */
{
  let all = 0; const chars = new Set();
  for (const r of Object.keys(D.rad)) { const R = M.radical(D, r); ok('ch4 radical ' + r + ' lists align', R.chars.length === R.res.length); all += R.chars.length; R.chars.forEach(c => chars.add(c)); }
  ok('ch4 the radical lists hold the 3,500 first-level characters exactly once', all === 3500 && chars.size === 3500);
  ok('ch4 every first-level character is in the basic CJK block', [...chars].every(c => c.codePointAt(0) >= 0x4E00 && c.codePointAt(0) <= 0x9FFF));
  // brute force: for each character, how many share its radical and remaining strokes
  let sum = 0;
  for (const r of Object.keys(D.rad)) { const R = M.radical(D, r); R.res.forEach(s => { sum += R.res.filter(x => x === s).length; }); }
  near('ch4 allBucketMean = brute force', M.allBucketMean(D), sum / 3500, 1e-12);
  const W = M.radical(D, 85); let ws = 0; W.res.forEach(s => { ws += W.res.filter(x => x === s).length; });
  near('ch4 water bucket mean = brute force', M.bucketStats(W).mean, ws / W.res.length, 1e-12);
  const t = M.radicalTable(D);
  ok('ch4 the biggest three are hand, water, mouth', t[0][0] === 64 && t[1][0] === 85 && t[2][0] === 30);
  eqB(['ch4.l1', 'ch4.nrad', 'ch4.top10', 'ch4.hand', 'ch4.water', 'ch4.mouth', 'ch4.bucket', 'ch4.waterMean', 'ch4.waterMax', 'ch4.waterMaxAt'],
    ['3,500', String(t.length), Math.round(100 * t.slice(0, 10).reduce((a, x) => a + x[1], 0) / 3500) + '%', String(t[0][1]), String(t[1][1]), String(t[2][1]), (sum / 3500).toFixed(1), (ws / W.res.length).toFixed(1), '28', '5']);
}

/* ch6: conversion and strokes */
{
  const P = M.convScore(D, true), Q = M.convScore(D, false);
  ok('ch6 the phrase table converts all 7 sentences correctly', D.simp.conv.every(([s, t]) => M.toTrad(D, s, true) === t) && P.wrong === 0);
  let wrong = 0, chg = 0, tot = 0;
  for (const [s, t] of D.simp.conv) { const S = Array.from(s), T = Array.from(t); S.forEach((c, i) => { tot++; const v = Array.from(D.simp.cmap[c] || c); const pick = v.includes(c) ? c : v[0]; if (pick !== T[i]) wrong++; if (T[i] !== c) chg++; }); }
  ok('ch6 naive conversion: independent count', Q.wrong === wrong && Q.changed === chg && Q.tot === tot);
  // strokes, recomputed from the raw data
  const src = D.book.src; let s = 0, tr = 0, ch = 0;
  K.types.forEach((c, i) => { const k = K.all[i]; s += k * K.strokes[i]; if (src[c]) src[c].forEach(([tc, m, st]) => { tr += m * st; if (tc !== c) ch += m; }); else tr += k * K.strokes[i]; });
  ok('ch6 src counts add up to each type\'s count', Object.entries(src).every(([c, L]) => L.reduce((a, x) => a + x[1], 0) === K.all[K.idx.get(c)]));
  const st = M.bookStrokes(K);
  near('ch6 strokes simp', st.simp, s / K.N.all, 1e-12); near('ch6 strokes trad', st.trad, tr / K.N.all, 1e-12);
  ok('ch6 the commonest characters are unchanged', Array.from('的一了是不我在人有').every(c => !src[c]));
  eqB(['ch6.trad', 'ch6.simp', 'ch6.saved', 'ch6.changed', 'ch6.convTot', 'ch6.convChanged', 'ch6.naiveWrong', 'ch6.phrWrong'],
    [(tr / K.N.all).toFixed(1), (s / K.N.all).toFixed(1), Math.round(100 * (1 - s / tr)) + '%', Math.round(100 * ch / K.N.all) + '%', String(tot), String(chg), String(wrong), '0']);
}

/* ch7: coverage */
{
  let c = 0; for (let i = 0; i < 1000; i++) c += K.test[i];
  near('ch7 coverTest(1000) by hand', M.coverTest(K, 1000), c / K.N.test, 1e-12);
  ok('ch7 coverage at all seen characters + unseen = 1', Math.abs(M.coverTest(K, K.seen) + M.unseenTest(K) - 1) < 1e-12);
  const sorted = K.all.slice().sort((a, b) => b - a); let s = 0, k80 = 0; for (let i = 0; i < sorted.length; i++) { s += sorted[i]; if (s >= 0.8 * K.N.all) { k80 = i + 1; break; } }
  ok('ch7 typesFor(0.8) by hand', M.typesFor(K, 0.8) === k80);
  ok('ch7 coverage rises with N and level 2 covers more than level 1', M.coverTest(K, 500) < M.coverTest(K, 1000) && M.coverLevel(K, 2) >= M.coverLevel(K, 1));
  ok('ch7 the 2013 table levels: 3,500 / 3,000 / 1,605 = 8,105', D.tgh[0] === 3500 && D.tgh[1] === 3000 && D.tgh[2] === 1605 && D.tgh.reduce((a, b) => a + b, 0) === 8105);
  const lv = c => K.level[K.idx.get(c)];
  ok('ch7 prose: the two rare characters are second level and absent from the first 85%', ['笏', '仵'].every(c => lv(c) === 2 && K.train[K.idx.get(c)] === 0 && K.test[K.idx.get(c)] > 0));
  ok('ch7 prose: 2,000 characters cover between 97% and 98.5%, as the 1988 list roughly reports', M.coverTest(K, 2000) > 0.97 && M.coverTest(K, 2000) < 0.985);
  eqB(['ch7.N', 'ch7.V', 'ch7.train', 'ch7.test', 'ch7.tghAll'], ['59,208', '2,465', '50,326', '8,882', '8,105']);
  eqB(['ch7.c100', 'ch7.c500', 'ch7.c1000', 'ch7.c2000', 'ch7.unseen', 'ch7.t80', 'ch7.t90', 'ch7.t99', 'ch7.once', 'ch7.l1', 'ch7.l2'],
    ['51%', '81%', '91%', '97.2%', '2.0%', String(k80), '754', '1,895', '22%', '99.3%', '99.9%']);
}

/* ch8: information */
{
  near('ch8 entropy of a uniform table is log2 V', M.entropy([5, 5, 5, 5]), 2, 1e-12);
  let h = 0; for (const x of K.all) h -= x / K.N.all * Math.log2(x / K.N.all);
  near('ch8 H1 by hand', M.entropy(K.all), h, 1e-12);
  // unigram cross-entropy on the test text, recomputed directly
  let b = 0, m = 0; for (const c of Array.from(D.book.testText)) if (isHan(c)) { const i = K.idx.get(c); b -= Math.log2((K.train[i] + 0.5) / (K.N.train + 0.5 * K.V)); m++; }
  near('ch8 unigram bits per character by hand', M.bitsPerChar(K, BG, D.book.testText, 0), b / m, 1e-9);
  ok('ch8 the bigram model beats the unigram on held-out text', M.bitsPerChar(K, BG, D.book.testText, 0.5) < M.bitsPerChar(K, BG, D.book.testText, 0));
  const S0 = M.surprisal(K, BG, D.book.passage, 0), S5 = M.surprisal(K, BG, D.book.passage, 0.5);
  const at = c => S0.findIndex(x => x.c === c);
  ok('ch8 prose: the two never-seen characters top the passage at lam 0', (() => { const mx = Math.max(...S0.filter(x => !x.punct).map(x => x.bits)); return Math.abs(S0[at('笏')].bits - mx) < 1e-9 && Math.abs(S0[at('峰')].bits - mx) < 1e-9; })());
  ok('ch8 prose: shuo, wei and liang get much easier with the previous character', ['烁', '围', '亮'].every(c => S0[at(c)].bits - S5[at(c)].bits > 5));
  const PL = M.pinyinLetters(K, D.book.testText);
  ok('ch8 pinyin letters are 2–4 per character', PL.han === K.N.test && PL.letters / PL.han > 2 && PL.letters / PL.han < 4);
  eqB(['ch8.H0', 'ch8.H1', 'ch8.xUni', 'ch8.lpc', 'ch8.bpl'], [Math.log2(K.V).toFixed(2), h.toFixed(2), (b / m).toFixed(2), (PL.letters / PL.han).toFixed(1), (b / m / (PL.letters / PL.han)).toFixed(1)]);
  eqB(['ch8.xBi', 'ch8.letters', 'ch8.maxBits', 'ch8.shuoUni', 'ch8.shuoBi'], ['7.95', '26,087', '16.7', '15.1', '4.3']);
}

/* ch9: Viterbi against brute force, the scores, Unicode and GB 2312 */
{
  const IM = M.imeModel(K, D);
  const brute = (x, lam) => {
    const C = x.cands.map(s => Array.from(s)); let best = null;
    const rec = (t, path, lp) => { if (t === C.length) { if (!best || lp > best.lp) best = { lp, path }; return; } for (const c of C[t]) rec(t + 1, path + c, lp + Math.log2(t ? cbi(path[path.length - 1], c, lam) : cuni(c))); };
    rec(0, '', 0); return best;
  };
  const cuni = c => { const i = K.idx.get(c), k = i == null ? 0 : K.train[i]; return (k + 0.5) / (K.N.train + 0.5 * K.V); };
  const pairs = new Map(); for (const x of D.ime) for (const s of x.bi.split(',')) { if (s) { const a = Array.from(s); pairs.set(a[0] + a[1], Number(a.slice(2).join(''))); } }
  const cbi = (a, b, lam) => { const u = cuni(b), i = K.idx.get(a), na = i == null ? 0 : K.train[i]; return lam && na ? lam * (pairs.get(a + b) || 0) / na + (1 - lam) * u : u; };
  for (const x of D.ime.filter(x => x.cands.reduce((p, s) => p * Array.from(s).length, 1) <= 5000)) for (const lam of [0, 0.5]) {
    const v = M.viterbi(IM, x, lam), bf = brute(x, lam);
    ok(`ch9 Viterbi = brute force on ${x.py} at ${lam}`, v.text === bf.path && Math.abs(v.bits + bf.lp) < 1e-9, v.text + ' vs ' + bf.path);
  }
  ok('ch9 every target character is among its candidates', D.ime.every(x => Array.from(x.text).every((c, i) => Array.from(x.cands[i]).includes(c))));
  ok('ch9 eight held-out sentences, six common phrases', D.ime.filter(x => x.kind === 't').length === 8 && D.ime.filter(x => x.kind === 'p').length === 6);
  const U = M.imeScore(IM, D, 0, 't'), Bi = M.imeScore(IM, D, 0.5, 't');
  ok('ch9 the bigram beats frequency alone on unseen sentences', Bi.ok > U.ok);
  const out = t => M.viterbi(IM, D.ime.find(x => x.text === t), 0).text, out5 = t => M.viterbi(IM, D.ime.find(x => x.text === t), 0.5).text;
  ok('ch9 prose: frequency alone mistypes zhongguoren and zhidao; the bigram fixes them; tashishui stays wrong', out('中国人') !== '中国人' && out('知道') !== '知道' && out5('中国人') === '中国人' && out5('知道') === '知道' && out5('他是谁') === '他是说');
  ok('ch9 Unicode: the basic block is full (U+4E00–U+9FFF) and the parts add to the total', D.uni.uro === 0x9FFF - 0x4E00 + 1 && D.uni.uro + D.uni.extA + D.uni.compatUnified + D.uni.plane2 + D.uni.plane3 === D.uni.total);
  ok('ch9 GB 2312: 3,755 + 3,008 = 6,763', D.gb[0] === 3755 && D.gb[1] === 3008 && D.gb[0] + D.gb[1] === 6763);
  eqB(['ch9.uro0', 'ch9.uro', 'ch9.total', 'ch9.gb', 'ch9.shi'], ['20,902', '20,992', '101,997', '6,763', '47']);
  eqB(['ch9.tot', 'ch9.uniOk', 'ch9.uniAcc', 'ch9.biOk', 'ch9.biAcc', 'ch9.sUni', 'ch9.sBi'], [String(U.tot), String(U.ok), Math.round(100 * U.acc) + '%', String(Bi.ok), Math.round(100 * Bi.acc) + '%', String(U.sent), String(Bi.sent)]);
  // diagram: bar widths in dg-unicode are to scale (200 units = the largest value)
  const svg = fs.readFileSync(path.join(DIR, 'figures', 'dg-unicode.html'), 'utf8');
  const bars = [...svg.matchAll(/width="([\d.]+)"[^>]*data-v="(\d+)"/g)].map(m => [Number(m[1]), Number(m[2])]);
  ok('dg-unicode bars to scale and their values match the data', bars.length === 6 && bars.every(([w, v]) => Math.abs(w - 200 * v / D.uni.plane2) < 0.11) && [3500, D.gb[0] + D.gb[1], D.uni.uro, D.uni.extA, D.uni.plane2, D.uni.plane3].every(v => bars.some(b => b[1] === v)));
}

/* copy, code and registry hygiene */
{
  ok('copy: zh and en have the same keys', JSON.stringify(Object.keys(Z).sort()) === JSON.stringify(Object.keys(E).sort()));
  ok('copy: no CJK characters in the English strings (Han is written as entities)', Object.values(E).every(s => !/[⺀-鿿　-〿＀-￯]/.test(s)));
  for (const f of ['app.js', 'models.js']) ok(`${f}: no Han characters`, !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, f), 'utf8')));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const keys = [...app.matchAll(/\bt\('([a-z0-9.]+)'/gi)].map(m => m[1]).filter(k => !k.endsWith('.'));
  ok('app.js: every literal key exists in both languages', keys.every(k => k in Z && k in E), keys.filter(k => !(k in Z) || !(k in E)).join(','));
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
  ok('registry: at most 5 concepts plus a frontier, every anchor a chapter', reg.concepts.length <= 6 && reg.concepts.every(c => zh.includes('{' + c.anchor + '}')));
  ok('registry: subtopic writing under language', reg.category === 'language' && reg.subtopic === 'writing');
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
