#!/usr/bin/env node
'use strict';
/* Builds corpus.en.js and corpus.zh.js from two public-domain Project Gutenberg texts.
   Raw inputs (not committed; fetched 2026-12-02 from the gutenberg.pglaf.org mirror):
     - eBook #11, Lewis Carroll, Alice's Adventures in Wonderland (1865): 11-0.txt
     - eBook #27166, 魯迅《吶喊》(1923), traditional characters: 27166-0.txt
     - Unihan_Variants.txt (Unicode 17 Unihan database) for the traditional → simplified mapping
   Usage: node tools/corpus.cjs <dir holding alice.txt, nahan.txt and Unihan_Variants.txt>
   English: the twelve chapters only (Gutenberg header, contents list and licence dropped), lower case, every run of
   characters outside a–z becomes one space ("don't" → "don t" is avoided by deleting apostrophes first), chapter
   headings ("chapter iv") removed. Chinese: Lu Xun's text only. The 1981-style editorial notes (注釋 blocks) and their
   kana footnote markers are removed, CJK characters are mapped to simplified with kSimplifiedVariant (a character
   that lists itself keeps itself; 著 → 着, the particle Lu Xun writes with 著), Chinese punctuation is kept, every
   other character (spaces, line breaks, Latin, digits) is dropped. */
const fs = require('fs'), path = require('path');
const SRC = process.argv[2];
if (!SRC) { console.error('usage: node tools/corpus.cjs <raw dir>'); process.exit(1); }
const DIR = path.join(__dirname, '..');

/* English */
let a = fs.readFileSync(path.join(SRC, 'alice.txt'), 'utf8').replace(/^﻿/, '');
a = a.split('*** START OF THE PROJECT GUTENBERG EBOOK 11 ***')[1].split('*** END OF THE PROJECT GUTENBERG EBOOK')[0];
const first = a.indexOf('CHAPTER I.\r\nDown') >= 0 ? a.indexOf('CHAPTER I.\r\nDown') : a.indexOf('CHAPTER I.\nDown');
a = a.slice(first).replace(/^CHAPTER [IVXL]+\.\s*$/gm, ' ');
const en = a.toLowerCase().replace(/[’‘']/g, '').replace(/[^a-z]+/g, ' ').trim();

/* Chinese */
const T2S = new Map();
for (const line of fs.readFileSync(path.join(SRC, 'Unihan_Variants.txt'), 'utf8').split('\n')) {
  const m = line.match(/^U\+([0-9A-F]+)\tkSimplifiedVariant\t(.+)$/); if (!m) continue;
  const from = String.fromCodePoint(parseInt(m[1], 16)), to = m[2].trim().split(/\s+/).map(u => String.fromCodePoint(parseInt(u.slice(2), 16)));
  T2S.set(from, to.includes(from) ? from : to[0]);
}
T2S.set('著', '着');
let z = fs.readFileSync(path.join(SRC, 'nahan.txt'), 'utf8').replace(/^﻿/, '');
z = z.split('*** START OF THIS PROJECT GUTENBERG EBOOK NA HAN ***')[1].split('*** END OF THIS PROJECT GUTENBERG EBOOK')[0];
// Each story ends with a notes section that opens with a 注釋 line and runs to the next story's title. Drop the
// notes, the titles, the chapter headings of 阿Q正傳 and the "Produced by" credit.
const TITLES = new Set(['《吶喊》自序', '一件小事', '狂人日記', '鴨的喜劇', '端午節', '故鄉', '孔乙己', '藥', '阿Q正傳', '兔和貓',
  '社戲', '風波', '頭發的故事', '明天', '白光']);
const keep = [];
let inNotes = false;
for (const raw of z.replace(/\r/g, '').split('\n')) {
  const l = raw.trim();
  if (!l || /^Produced by|^《魯迅︰吶喊》$|^﹝《吶喊》﹞$|^第.章/.test(l)) continue;
  if (TITLES.has(l)) { inNotes = false; continue; }
  if (/^□?注釋/.test(l)) { inNotes = true; continue; }
  if (!inNotes) keep.push(l);
}
const PUNCT = '，。、；：？！“”‘’（）《》—…';
const MAPP = { '︰': '：', '「': '“', '」': '”', '『': '‘', '』': '’', '﹝': '（', '﹞': '）', '•': '' };
let zh = '';
for (let ch of keep.join('')) {
  if (MAPP[ch] != null) ch = MAPP[ch];
  if (/[一-鿿]/.test(ch)) zh += T2S.get(ch) || ch;
  else if (PUNCT.includes(ch)) zh += ch;
}

const wrap = (name, s, head) => `/* ${head} */\n(function (root) {\n  var T = ${JSON.stringify(s)};\n  if (typeof module === 'object' && module.exports) module.exports = T; else root.${name} = T;\n}(typeof self !== 'undefined' ? self : this));\n`;
fs.writeFileSync(path.join(DIR, 'corpus.en.js'), wrap('LANG_CORPUS_EN', en,
  "Lewis Carroll, Alice's Adventures in Wonderland (1865; public domain), Project Gutenberg eBook #11, chapters I–XII, reduced to lower-case a–z words separated by single spaces. Built by tools/corpus.cjs."));
fs.writeFileSync(path.join(DIR, 'corpus.zh.js'), wrap('LANG_CORPUS_ZH', zh,
  "Lu Xun (鲁迅), Call to Arms (《呐喊》, 1923; public domain), Project Gutenberg eBook #27166, editorial notes removed, mapped to simplified characters with Unihan kSimplifiedVariant, Chinese punctuation kept. Built by tools/corpus.cjs."));
console.log('en words', en.split(' ').length, 'zh chars', [...zh].filter(c => /[一-鿿]/.test(c)).length);
