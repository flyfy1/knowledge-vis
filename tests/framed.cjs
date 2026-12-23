'use strict';
// Framed pages (specs/site-template.md §3d): the content format and its failure modes.
const assert = require('node:assert/strict');
const { parseFramed } = require('../scripts/lib/framed.cjs');

const doc = [
  '---', 'lang: en', '---', '', '<!-- a note', 'for editors -->', '',
  '## A heading {#ch1.title}', '',
  '::: strings', 'toc.ch1: Short', 'pad: "  spaced  "', 'data:= [1,2]', 'colon.value: a: b', ':::', '',
  '::: prose ch1',
  'First **line** {#ch1.p1}', '',
  '\\- not a list {#ch1.p2 .law tag=div style="margin-top:2em"}', '',
  '### Lab title {#ch1.model.title}', '',
  '{.c compact=1}', '- one {#ch1.l1}', '- two {#ch1.l2 i18n=text}',
  ':::', '',
].join('\n');

const { entries, slots } = parseFramed(doc, 'x.md');
const get = k => entries.find(e => e.key === k);
assert.equal(get('ch1.title').value, 'A heading');
assert.equal(get('pad').value, '  spaced  ');
assert.deepEqual(get('data').value, [1, 2]);
assert.equal(get('colon.value').value, 'a: b');
assert.equal(get('ch1.p2').value, '- not a list');
assert.equal(get('ch1.model.title').block, 'text');
assert.equal(get('ch1.l2').block, 'text');
assert.deepEqual(slots.ch1.map(b => b.type), ['p', 'p', 'h3', 'list']);
assert.deepEqual([slots.ch1[1].tag, slots.ch1[1].cls, slots.ch1[1].style], ['div', ['law'], 'margin-top:2em']);
assert.deepEqual([slots.ch1[3].cls, slots.ch1[3].compact], [['c'], true]);

const bad = (text, re) => assert.throws(() => parseFramed(text, 'x.md'), re);
bad('::: prose a\nno key\n:::', /ends with its key/);
bad('::: prose a\nx {.c}\n:::', /ends with its key/);
bad('::: strings\na: 1\na: 2\n:::', /duplicate key a/);
bad('::: prose a\n:::\n::: prose a\n:::', /duplicate prose block/);
bad('::: strings\na: 1', /unclosed/);
bad('stray text', /expected/);
console.log('PASS: framed content format');
