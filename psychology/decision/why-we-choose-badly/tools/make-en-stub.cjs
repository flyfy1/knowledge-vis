#!/usr/bin/env node
'use strict';
/* Writes ../content.en.md as a copy of ../content.zh.md while the translation is pending (page.json
   "languages": {"en": "stub"}; specs/site-template.md §9a step 2). Only the front matter (lang, title, desc) and the
   hero heading are English, taken from REGISTRY.json, which the build compares with them. The translator replaces the
   file with a real translation; delete this tool then. */
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..');
const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8').split('\n');
let fm = 0;
const out = zh.map(l => {
  if (l === '---' && fm < 2) { fm++; return l; }
  if (fm === 1) return l.startsWith('lang:') ? 'lang: en' : l.startsWith('title:') ? 'title: ' + R.title.en + ' · A Hands-on Essay' : l.startsWith('desc:') ? 'desc: ' + R.desc.en : l;
  if (/^# .*\{#hero\}$/.test(l)) return '# ' + R.title.en + ' {#hero}';
  return l;
});
fs.writeFileSync(path.join(DIR, 'content.en.md'), out.join('\n'));
console.log('content.en.md: copy of the Chinese with English title and desc, ' + out.length + ' lines');
