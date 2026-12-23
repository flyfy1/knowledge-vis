#!/usr/bin/env node
'use strict';
// A link that says "step 2" must lead to a page that shows a step 2. Rebuilt lessons use questions as headings and no
// longer number their steps, so an old link text would name something the reader cannot find. Anchors are not affected.
//   node tests/step-links.cjs
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const pages = Object.entries(JSON.parse(fs.readFileSync(path.join(root, 'site-registry.json'), 'utf8')).pages).map(([slug, p]) => ({ slug, ...p })).filter(p => p.path);
const read = f => { try { return fs.readFileSync(path.join(root, f), 'utf8'); } catch (e) { return ''; } };
const NUM = { zh: /第 ?(\d+) ?步/g, en: /\bsteps?[ -](\d+)\b/gi };
const numbers = (s, lang) => new Set([...s.matchAll(NUM[lang])].map(m => m[1]));

// The step numbers a page shows above its sections, or null when it has no such line at all in either source form.
function shown(page, lang) {
  const md = read(page.path + `content.${lang}.md`);
  if (md) return numbers(md.split('\n').filter(l => /step-kicker/.test(l) || /^[A-Za-z]+\d*[A-Za-z]*:/.test(l)).filter(l => !/\[\[|<a /.test(l)).filter(l => new RegExp('^[^:]*:? *"?(第 ?\\d+ ?步|step \\d+)|^(第 ?\\d+ ?步|step \\d+)', 'i').test(l)).join('\n'), lang);
  return numbers(read(page.path + 'index.html') + read(page.path + 'i18n.js') + read(page.path + `copy.${lang}.js`), lang);
}

function check(list) {
  const bySlug = new Map(list.map(p => [p.slug, p])), cache = new Map(), bad = [];
  let n = 0;
  const has = (slug, lang, num) => {
    const key = slug + lang;
    if (!cache.has(key)) cache.set(key, shown(bySlug.get(slug), lang));
    return cache.get(key).has(num);
  };
  for (const page of list) for (const lang of ['zh', 'en']) {
    const text = read(page.path + `content.${lang}.md`);
    const links = [...text.matchAll(/\[\[([a-z0-9-]+)(?:#[\w-]+)?\|([^\]]*)\]\]/g)].map(m => [m[1], m[2]])
      .concat([...text.matchAll(/<a [^>]*href="[^"]*?\/([a-z0-9-]+)\/(?:#[\w-]+)?"[^>]*>([^<]*)<\/a>/g)].map(m => [m[1], m[2]]));
    for (const [slug, label] of links) {
      if (!bySlug.has(slug)) continue;
      for (const num of numbers(label, lang)) { n++; if (!has(slug, lang, num)) bad.push(`${page.path}content.${lang}.md: "${label}" -> ${slug} shows no step ${num}`); }
    }
  }
  return { n, bad };
}

const { n, bad } = check(pages);
assert.deepEqual(bad, [], 'link texts that name a step the target does not show');
assert.ok(n > 0, 'the scan found links to check');
console.log(`PASS step links: ${n} link texts name a step number, and every target shows it`);
