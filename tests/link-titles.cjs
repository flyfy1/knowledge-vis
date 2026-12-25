#!/usr/bin/env node
'use strict';
/* A link that names another page must name it by a title that page has today.
 *
 *   node tests/link-titles.cjs
 *
 * Pages are retitled when they are merged, and the links to them are written by hand in content.zh.md and
 * content.en.md, often months earlier. On 2026-12-25 forty-two of them still read like
 * "Population Growth · Where the S-Curve Comes From", a title no page has carried since that lesson was
 * merged: the reader clicks a name and lands on a page called something else, and a search engine sees link
 * text that describes nothing on the target.
 *
 * Checked here: link text written in the old "Title · Subtitle" form - the only form that names a page rather
 * than describing it - against the target's registered title in the same language. Punctuation, "&" and case
 * are ignored, and either may contain the other, so "Linear Map (Linear Transformation)" passes for
 * "Linear Map (Linear Transformation): Matrix and Examples". A link that describes the page in a reader's own
 * words ("the enzymes page", 「酶」) carries no middle dot and is not this test's business.
 */
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const reg = JSON.parse(fs.readFileSync(path.join(root, 'site-registry.json'), 'utf8')).pages;
const dirBySlug = new Map(Object.entries(reg).map(([s, p]) => [s, p.path.replace(/\/$/, '')]));
const bySlug = new Map([...dirBySlug].map(([s, d]) => [path.basename(d), s]));
const norm = (t) => String(t).replace(/&amp;/g, '&').replace(/[\s\u00b7\u2022:：?？,，.。&"'\u201c\u201d\u300a\u300b\u300c\u300d]/g, '').toLowerCase();

let checked = 0;
const stale = [];
for (const [slug, rel] of dirBySlug) {
  let names = [];
  try { names = fs.readdirSync(path.join(root, rel)); } catch (e) { continue; }
  for (const name of names) {
    if (!/^content\.(zh|en)\.md$/.test(name)) continue;
    const lang = name.includes('.en.') ? 'en' : 'zh';
    let s = '';
    try { s = fs.readFileSync(path.join(root, rel, name), 'utf8'); } catch (e) { continue; }
    for (const m of s.matchAll(/<a href="([^"]*)"[^>]*>([^<]{1,120})<\/a>/g)) {
      const [, href, text] = m;
      if (!/\u00b7|\u2022/.test(text)) continue;
      const targetDir = href.replace(/#.*/, '').replace(/\/$/, '');
      const targetSlug = targetDir ? bySlug.get(path.basename(targetDir)) : slug;
      if (!targetSlug || targetSlug === slug) continue;
      const title = ((reg[targetSlug] || {}).title || {})[lang];
      if (!title) continue;
      checked++;
      if (norm(title).includes(norm(text)) || norm(text).includes(norm(title))) continue;
      stale.push(`${slug}/${name}: "${text}" names ${targetSlug}, whose title is now "${title}"`);
    }
  }
}

assert.deepEqual(stale.slice(0, 20), [], `links that name a page by a title it no longer has (${stale.length} in all)`);
assert.ok(checked > 50, 'the scan found links that name a page');
console.log(`PASS link titles: ${checked} link(s) name another page by a title that page still has`);
