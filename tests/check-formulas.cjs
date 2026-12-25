#!/usr/bin/env node
'use strict';
// scripts/check-formulas.cjs: marks, words, distance, chapter border, skips.   node tests/check-formulas.cjs
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), assert = require('node:assert/strict');
const { check } = require('../scripts/check-formulas.cjs');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'formulas-')), file = path.join(dir, 'content.zh.md');
const level = src => { fs.writeFileSync(file, src); return check(file).rows.map(r => r.level); };
const F = '**F = ma** {#eq .eq}\n\n';
try {
  assert.deepEqual(level('## 一 {#ch1}\n\n' + F + '甲。 {#a .fx-letters .fx-derived}\n'), ['ok'], 'one paragraph with both marks');
  assert.deepEqual(level('## 一 {#ch1}\n\n' + F + '{.fx-letters}\n- 甲\n- 乙\n\n丙。 {#b .fx-taken}\n'), ['ok'], 'marks on a list and on a paragraph');
  assert.deepEqual(level('## 一 {#ch1}\n\n' + F + 'F 是力（牛顿）。这是量出来的。\n'), ['MARK'], 'words only');
  assert.deepEqual(level('## 一 {#ch1}\n\n' + F + '甲。\n'), ['WARN'], 'nothing near');
  assert.deepEqual(level('## 一 {#ch1}\n\n' + F + '## 二 {#ch2}\n\n甲。 {#a .fx-letters .fx-derived}\n'), ['WARN'], 'marks in the next chapter do not count');
  assert.deepEqual(level('## 一 {#ch1}\n\n' + F + '甲。\n\n'.repeat(6) + '乙。 {#a .fx-letters .fx-derived}\n'), ['WARN'], 'marks too far away do not count');
  assert.deepEqual(level('## 一 {#ch1}\n\n**2 + 3 = 5** {#eq .eq .fx-skip}\n\n**2 × 3 = 6** {#x.calc .eq}\n'), [], 'skipped');
  console.log('check-formulas: 7 checks passed');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
