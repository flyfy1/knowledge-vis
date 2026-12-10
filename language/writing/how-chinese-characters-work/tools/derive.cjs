'use strict';
/* Builds hanzi-data.js, the page's only Han data, from two local sources (neither is shipped):
     1. the Unihan database (Unicode 18.0 data files, dated 2026-07-31): readings (kHanyuPinlu, kMandarin,
        kTGHZ2013), stroke counts (kTotalStrokes), radical/stroke index (kRSUnicode), variants
        (kSimplifiedVariant, kTraditionalVariant), the 2013 Table of General Standard Chinese Characters (kTGH),
        GB 2312 positions (kGB0) and English definitions (kDefinition);
     2. Lu Xun, Call to Arms (Project Gutenberg #27166, traditional characters), cleaned exactly as
        language/statistics/why-a-few-words-do-most-of-the-work/tools/corpus.cjs does; the result is checked to equal
        that page's corpus.zh.js character for character after mapping to simplified.
   Usage: node tools/derive.cjs <unihan-dir> <nahan.txt>
   Hand-written inputs (phonetic families, radical display forms, IME sentences with their pinyin, conversion
   sentences with their traditional forms) are in this file and are checked against Unihan here. */
const fs = require('fs'), path = require('path');
const [UDIR, NAHAN] = process.argv.slice(2);
if (!UDIR || !NAHAN) { console.error('usage: node tools/derive.cjs <unihan-dir> <nahan.txt>'); process.exit(2); }
const DIR = path.join(__dirname, '..');
const SIB = path.join(DIR, '..', '..', 'statistics', 'why-a-few-words-do-most-of-the-work', 'corpus.zh.js');

/* ── Unihan ── */
const U = new Map(); // char -> { field: value }
const cp = s => String.fromCodePoint(parseInt(s.replace('U+', ''), 16));
for (const f of fs.readdirSync(UDIR).filter(f => /^Unihan_.*\.txt$/.test(f))) {
  for (const line of fs.readFileSync(path.join(UDIR, f), 'utf8').split('\n')) {
    if (!line.startsWith('U+')) continue;
    const [code, field, value] = line.split('\t');
    const c = cp(code); let o = U.get(c); if (!o) U.set(c, o = { cp: parseInt(code.slice(2), 16) }); o[field] = value;
  }
}
const get = (c, f) => (U.get(c) || {})[f];
const pinlu = c => { const v = get(c, 'kHanyuPinlu'); if (!v) return []; return [...v.matchAll(/([^\s(]+)\((\d+)\)/g)].map(m => [m[1], +m[2]]); };
// main reading: the most frequent reading in kHanyuPinlu, else the first kMandarin value
function reading(c) { const p = pinlu(c); if (p.length) return p.slice().sort((a, b) => b[1] - a[1])[0][0]; const m = get(c, 'kMandarin'); return m ? m.split(' ')[0] : null; }
const toneless = s => s.normalize('NFD').replace(/[̀́̄̌]/g, '').normalize('NFC').replace('ü', 'v');
function readingsAll(c) {
  const out = new Set(pinlu(c).map(x => toneless(x[0])));
  for (const m of (get(c, 'kMandarin') || '').split(' ').filter(Boolean)) out.add(toneless(m));
  for (const m of (get(c, 'kTGHZ2013') || '').split(' ').filter(Boolean)) out.add(toneless(m.split(':')[1]));
  return out;
}
const strokes = (c, trad) => { const v = (get(c, 'kTotalStrokes') || '').split(' ').map(Number); return trad ? v[v.length - 1] : v[0]; };
const tghIndex = c => { const v = get(c, 'kTGH'); return v ? +v.split(':')[1] : 0; };
const level = c => { const i = tghIndex(c); return !i ? 0 : i <= 3500 ? 1 : i <= 6500 ? 2 : 3; };
const variants = (c, f) => (get(c, f) || '').split(' ').filter(Boolean).map(cp);

/* ── the book, rebuilt from the raw traditional text ── */
const T2S = new Map();
for (const [c, o] of U) if (o.kSimplifiedVariant) { const to = variants(c, 'kSimplifiedVariant'); T2S.set(c, to.includes(c) ? c : to[0]); }
T2S.set('著', '着');
let z = fs.readFileSync(NAHAN, 'utf8').replace(/^﻿/, '');
z = z.split('*** START OF THIS PROJECT GUTENBERG EBOOK NA HAN ***')[1].split('*** END OF THIS PROJECT GUTENBERG EBOOK')[0];
const TITLES = new Set(['《吶喊》自序', '一件小事', '狂人日記', '鴨的喜劇', '端午節', '故鄉', '孔乙己', '藥', '阿Q正傳', '兔和貓',
  '社戲', '風波', '頭發的故事', '明天', '白光']);
const keep = []; let inNotes = false;
for (const raw of z.replace(/\r/g, '').split('\n')) {
  const l = raw.trim();
  if (!l || /^Produced by|^《魯迅︰吶喊》$|^﹝《吶喊》﹞$|^第.章/.test(l)) continue;
  if (TITLES.has(l)) { inNotes = false; continue; }
  if (/^□?注釋/.test(l)) { inNotes = true; continue; }
  if (!inNotes) keep.push(l);
}
const PUNCT = '，。、；：？！“”‘’（）《》—…';
const MAPP = { '︰': '：', '「': '“', '」': '”', '『': '‘', '』': '’', '﹝': '（', '﹞': '）', '•': '' };
let simp = '', trad = [];
for (let ch of keep.join('')) {
  if (MAPP[ch] != null) ch = MAPP[ch];
  if (/[一-鿿]/.test(ch)) { const s = T2S.get(ch) || ch; simp += s; trad.push([s, ch]); }
  else if (PUNCT.includes(ch)) simp += ch;
}
const sib = require(SIB);
if (simp !== sib) { console.error('rebuilt corpus differs from the sibling corpus.zh.js'); process.exit(1); }
const han = [...simp].filter(c => /[一-鿿]/.test(c));
const CUT = Math.floor(han.length * 0.85);
// split the punctuated text at the CUT-th Han character
let pos = 0, k = 0; const chars = [...simp];
for (let i = 0; i < chars.length; i++) if (/[一-鿿]/.test(chars[i])) { if (k === CUT) { pos = i; break; } k++; }
const trainText = chars.slice(0, pos).join(''), testText = chars.slice(pos).join('');
const count = arr => { const m = new Map(); for (const c of arr) m.set(c, (m.get(c) || 0) + 1); return m; };
const trainHan = han.slice(0, CUT), testHan = han.slice(CUT);
const ctr = count(trainHan), cte = count(testHan), call = count(han);
// ranked by the training counts only; ties by code point (never by test counts, which would leak the answer)
const types = [...call.keys()].sort((a, b) => (ctr.get(b) || 0) - (ctr.get(a) || 0) || a.codePointAt(0) - b.codePointAt(0));
// traditional sources of each simplified type (only where a source differs from the type)
const srcs = new Map();
for (const [s, t] of trad) { if (!srcs.has(s)) srcs.set(s, new Map()); const m = srcs.get(s); m.set(t, (m.get(t) || 0) + 1); }
const src = {};
for (const [s, m] of srcs) if ([...m.keys()].some(t => t !== s)) src[s] = [...m].map(([t, n]) => [t, n, strokes(t, true)]);

/* bigrams: train counts for every adjacent Han pair that occurs in the test text (the only ones the page needs) */
const pairs = text => { const out = []; let prev = null; for (const c of text) { if (/[一-鿿]/.test(c)) { if (prev) out.push(prev + c); prev = c; } else prev = null; } return out; };
const trainPairs = count(pairs(trainText));
const testPairSet = new Set(pairs(testText));

/* ── IME: sentences, hand pinyin checked against Unihan readings ── */
const IME = [
  ['他是谁', 'ta shi shui', 'p'], ['我们', 'wo men', 'p'], ['中国人', 'zhong guo ren', 'p'], ['知道', 'zhi dao', 'p'],
  ['事情', 'shi qing', 'p'], ['没有', 'mei you', 'p'],
  // from the held-out last 15% of the book
  ['谁知道未来事呢', 'shui zhi dao wei lai shi ne', 't'], ['这回又完了', 'zhe hui you wan le', 't'],
  ['到山里去', 'dao shan li qu', 't'], ['一代不如一代', 'yi dai bu ru yi dai', 't'],
  ['两个耳朵早通红了', 'liang ge er duo zao tong hong le', 't'], ['第二天的日中', 'di er tian de ri zhong', 't'],
  ['便叫乡下人捞将上来', 'bian jiao xiang xia ren lao jiang shang lai', 't'], ['他决定的想', 'ta jue ding de xiang', 't'],
];
const L1 = [...U.keys()].filter(c => level(c) === 1);
const bySyl = new Map();
for (const c of L1) for (const r of readingsAll(c)) { if (!bySyl.has(r)) bySyl.set(r, []); bySyl.get(r).push(c); }
const ime = [];
for (const [text, py, kind] of IME) {
  const syl = py.split(' '), cs = [...text];
  if (syl.length !== cs.length) throw new Error('IME length ' + text);
  if (kind === 't' && !testText.includes(text)) throw new Error('IME sentence not in the test part: ' + text);
  const cands = syl.map((s, i) => {
    if (!readingsAll(cs[i]).has(s)) throw new Error(`IME: ${cs[i]} has no reading ${s}`);
    const list = (bySyl.get(s) || []).slice().sort((a, b) => (ctr.get(b) || 0) - (ctr.get(a) || 0) || a.codePointAt(0) - b.codePointAt(0));
    if (!list.includes(cs[i])) throw new Error('IME: target not a candidate ' + cs[i]);
    return list.join('');
  });
  const bi = [];
  for (let i = 1; i < syl.length; i++) for (const a of cands[i - 1]) for (const b of cands[i]) { const n = trainPairs.get(a + b); if (n) bi.push(a + b + n); }
  ime.push({ text, py, kind, cands, bi: bi.join(',') });
}

/* ── phonetic families (hand list; readings from Unihan) ── */
const FAM = [
  ['青', '清情晴请精睛猜倩蜻'], ['包', '抱跑泡饱炮袍胞雹刨苞'], ['工', '江红功攻空贡杠扛虹项'], ['方', '房放防访纺芳仿坊妨'],
  ['主', '住注柱驻蛀拄'], ['古', '故姑估枯苦固咕胡沽菇辜'], ['皮', '被披波坡破疲玻跛颇'], ['马', '妈吗骂码蚂玛'],
  ['可', '河何柯苛阿啊坷'], ['少', '吵炒抄秒妙钞'], ['也', '他她地池驰弛施'], ['中', '钟忠种肿仲冲衷'], ['合', '哈给拾答盒恰洽鸽'],
];
// citation reading: the first kMandarin value (dictionary tone, not the neutral tone of 眼睛 or 收拾)
const OVERRIDE = { '地': 'dì' }; // kMandarin lists de first; the lexical reading ('earth') is dì
const rd = c => OVERRIDE[c] || (get(c, 'kMandarin') || '').split(' ')[0] || reading(c);
const fam = FAM.map(([p, ms]) => [p, rd(p), [...ms].map(c => [c, rd(c), level(c), call.get(c) || 0])]);
for (const [p, , ms] of fam) for (const [c, r] of ms) if (!r) throw new Error('no reading ' + c);

/* ── radicals of the 3,500 first-level characters (kRSUnicode) ── */
const RAD = { 9: '亻', 18: '刂', 30: '口', 32: '土', 38: '女', 46: '山', 61: '忄', 64: '扌', 72: '日', 75: '木', 85: '氵', 86: '火', 96: '王', 104: '疒', 112: '石', 115: '禾', 118: '竹', 119: '米', 120: '纟', 130: '月', 140: '艹', 142: '虫', 145: '衤', 149: '讠', 154: '贝', 157: '足', 162: '辶', 167: '钅', 170: '阝' };
const RADBASE = { 9: '人', 18: '刀', 30: '口', 32: '土', 38: '女', 46: '山', 61: '心', 64: '手', 72: '日', 75: '木', 85: '水', 86: '火', 96: '玉', 104: '疒', 112: '石', 115: '禾', 118: '竹', 119: '米', 120: '糸', 130: '肉', 140: '艸', 142: '虫', 145: '衣', 149: '言', 154: '貝', 157: '足', 162: '辵', 167: '金', 170: '阜' };
for (const [n, c] of Object.entries(RADBASE)) { const rs = (get(c, 'kRSUnicode') || '').split(' ')[0]; if (rs.replace("'", '').split('.')[0] !== n) throw new Error(`radical ${n} ${c}: kRSUnicode ${rs}`); }
const radOf = c => { const rs = (get(c, 'kRSUnicode') || '').split(' ')[0]; const [r, s] = rs.split('.'); return [parseInt(r, 10), +s]; };
const rad = {}; // radical number -> [chars, residual strokes]
for (const c of L1) { const [r, s] = radOf(c); (rad[r] = rad[r] || []).push([c, s]); }
const radPack = {};
for (const [r, list] of Object.entries(rad)) { list.sort((a, b) => (call.get(b[0]) || 0) - (call.get(a[0]) || 0) || a[1] - b[1] || a[0].codePointAt(0) - b[0].codePointAt(0)); radPack[r] = [list.map(x => x[0]).join(''), list.map(x => x[1]).join(',')]; }
const defs = {}; // English first sense for the characters a radical view shows (top 30 of each selectable radical)
for (const r of Object.keys(RAD)) for (const [c] of (rad[r] || []).slice(0, 30)) defs[c] = (get(c, 'kDefinition') || '').split(/[;,]/)[0].trim().slice(0, 28);

/* ── simplification: one-to-many and stroke counts over the first-level list ── */
let oneMany = 0, changed = 0, sS = 0, sT = 0; const manyList = [];
for (const c of L1) {
  const tv = variants(c, 'kTraditionalVariant');
  if (!tv.length) continue;
  const forms = new Set(tv); // may include c itself
  if ([...forms].some(t => t !== c)) { changed++; const tt = tv.find(t => t !== c); sS += strokes(c); sT += strokes(tt, true); }
  if (forms.size >= 2) { oneMany++; manyList.push(c + tv.join('')); }
}
/* conversion sentences: gold traditional forms written by hand, each character checked against Unihan variants */
const CONV = [['他的头发很长', '他的頭髮很長'], ['我们发现了一只鸟', '我們發現了一隻鳥'], ['后来皇后笑了', '後來皇后笑了'],
  ['饼干和干部', '餅乾和幹部'], ['面条和面子', '麵條和面子'], ['日历和历史', '日曆和歷史'], ['钟表在桌上', '鐘錶在桌上']];
const PHR = { '头发': '頭髮', '发现': '發現', '一只': '一隻', '后来': '後來', '皇后': '皇后', '饼干': '餅乾', '干部': '幹部', '面条': '麵條', '面子': '面子', '日历': '日曆', '历史': '歷史', '钟表': '鐘錶' };
const cmap = {};
for (const [s, t] of CONV) {
  const S = [...s], T = [...t]; if (S.length !== T.length) throw new Error('conv length ' + s);
  S.forEach((c, i) => {
    const tv = variants(c, 'kTraditionalVariant'); const ok = T[i] === c ? (!tv.length || tv.includes(c)) : tv.includes(T[i]);
    if (!ok) throw new Error(`conv: ${c} -> ${T[i]} not in kTraditionalVariant (${tv.join('')})`);
    cmap[c] = tv.length ? tv.join('') : c;
  });
}
const strokeOf = {}; for (const [s, t] of CONV) for (const c of [...s]) strokeOf[c] = strokes(c); for (const [, t] of CONV) for (const c of [...t]) strokeOf[c] = strokes(c, true);

/* ── Unicode and older character sets ── */
const unified = [...U.values()].filter(o => o.kRSUnicode && !o.kCompatibilityVariant);
const inR = (o, a, b) => o.cp >= a && o.cp <= b;
const uni = {
  version: '18.0',
  uro: unified.filter(o => inR(o, 0x4E00, 0x9FFF)).length,
  extA: unified.filter(o => inR(o, 0x3400, 0x4DBF)).length,
  compatUnified: unified.filter(o => inR(o, 0xF900, 0xFAFF)).length,
  plane2: unified.filter(o => inR(o, 0x20000, 0x2FFFF)).length,
  plane3: unified.filter(o => inR(o, 0x30000, 0x3FFFF)).length,
  total: unified.length,
  uroMax: Math.max(...unified.filter(o => inR(o, 0x4E00, 0x9FFF)).map(o => o.cp)),
};
let gb1 = 0, gb2 = 0; for (const o of U.values()) if (o.kGB0) { const row = +o.kGB0.slice(0, 2); if (row >= 16 && row <= 55) gb1++; else if (row >= 56 && row <= 87) gb2++; }
let tgh = [0, 0, 0]; for (const c of U.keys()) { const l = level(c); if (l) tgh[l - 1]++; }

/* ── write ── */
const passageStart = testText.indexOf('他突然仰面向天');
const passage = testText.slice(passageStart, testText.indexOf('惨然的奔出去了。') + '惨然的奔出去了。'.length);
const D = {
  source: 'Unihan 18.0 (2026-07-31) and Lu Xun, Call to Arms (Gutenberg #27166); built by tools/derive.cjs',
  book: {
    types: types.join(''), train: types.map(c => ctr.get(c) || 0).join(','), test: types.map(c => cte.get(c) || 0).join(','),
    level: types.map(level).join(''), strokes: types.map(c => strokes(c)).join(','), py: types.map(c => toneless(reading(c) || '?')).join(','),
    src, testText, bigrams: [...testPairSet].filter(p => trainPairs.get(p)).map(p => p + trainPairs.get(p)).join(','),
    trainChars: CUT, passage,
  },
  fam, rad: radPack, radShow: RAD, defs, ime,
  simp: { l1Changed: changed, l1OneMany: oneMany, l1StrokesS: sS, l1StrokesT: sT, manyExamples: manyList.slice(0, 400).join(' '), conv: CONV, phr: PHR, cmap, strokeOf },
  uni, gb: [gb1, gb2], tgh,
};
const out = `/* GENERATED by tools/derive.cjs from Unihan 18.0 and Lu Xun's Call to Arms (public domain); do not edit. */\n(function (root) {\n  var D = ${JSON.stringify(D)};\n  if (typeof module === 'object' && module.exports) module.exports = D; else root.HANZI_DATA = D;\n}(typeof self !== 'undefined' ? self : this));\n`;
fs.writeFileSync(path.join(DIR, 'hanzi-data.js'), out);
console.log('wrote hanzi-data.js', out.length, 'bytes; types', types.length, 'train', CUT, 'test', han.length - CUT,
  'pairs', D.book.bigrams.split(',').length, 'L1', L1.length, 'oneMany', oneMany, 'changed', changed, 'uni', JSON.stringify(uni), 'gb', gb1, gb2, 'tgh', tgh.join('/'));
for (const [p, r, ms] of fam) console.log(p, r, ms.map(m => m[0] + m[1]).join(' '));
for (const x of ime) console.log(x.text, x.cands.map(c => c.length).join('/'), 'bi', x.bi.split(',').filter(Boolean).length);
console.log('srcs', Object.keys(src).length, 'radicals in L1', Object.keys(rad).length);
