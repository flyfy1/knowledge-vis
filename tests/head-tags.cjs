'use strict';
/* Every registered lesson and essay is served with a title and a meta description, in Chinese at /<path> and in English
 * at /en/<path>: present, in that language, not a placeholder, and not shared with another page. Checked on what readers
 * and crawlers get, so the two publication steps that write head tags run first, on a temporary copy of those pages.
 *   node tests/head-tags.cjs              build the temporary copy from this checkout
 *   node tests/head-tags.cjs PACKAGE_DIR  check an existing publication package (deploy-pi.py --package) */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')).pages;
const pages = Object.values(registry).filter(p => p.status === 'live' && (p.kind === 'lesson' || p.kind === 'essay'));

function temporaryPackage() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-head-tags-'));
  const copy = f => fs.cpSync(path.join(ROOT, f), path.join(dir, f), {recursive: true});
  for (const f of fs.readdirSync(ROOT)) if (/\.(js|css|svg|ico|png)$/.test(f) || f === 'site-registry.json') copy(f);
  for (const p of pages) copy(p.path);
  require('../scripts/build-lang-pages.cjs').build(dir);
  require('../scripts/inject-site-meta.cjs').inject(dir);
  return dir;
}

const unescape = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const han = s => (s.match(/[\u4e00-\u9fff]/g) || []).length;
function headTags(file) {
  const html = fs.readFileSync(file, 'utf8');
  const head = html.slice(0, html.search(/<\/head\s*>/i));
  const title = (head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const meta = (head.match(/<meta\b[^>]*\bname=["']description["'][^>]*>/i) || [''])[0];
  const desc = (meta.match(/\bcontent=(["'])([\s\S]*?)\1/i) || [])[2] || '';
  return {title: unescape(title).trim(), description: unescape(desc).trim()};
}

const given = process.argv[2];
const dir = given ? path.resolve(given) : temporaryPackage();
const failures = [];
try {
  for (const [lang, prefix] of [['zh', ''], ['en', 'en']]) {
    const seen = {title: new Map(), description: new Map()};
    for (const p of pages) {
      const tags = headTags(path.join(dir, prefix, p.path, 'index.html'));
      const fail = why => failures.push(`${lang} ${p.path}: ${why}`);
      for (const [name, value] of Object.entries(tags)) {
        if (!value) { fail('no ' + name); continue; }
        if (/\{\{|\}\}|\[object Object\]|^(undefined|null|title|description)$|\bTODO\b|lorem ipsum/i.test(value)) fail(`placeholder ${name}: ${value}`);
        if (/^(知识图谱|Knowledge Graph|Knowledge Visual|知识索引)$/.test(value)) fail(`${name} is only the site name`);
        // Chinese pages may name a term in English, never the whole line; English pages may quote a few characters.
        if (lang === 'zh' ? !han(value) : han(value) > 4) fail(`${name} is not in ${lang}: ${value}`);
        if (seen[name].has(value)) fail(`same ${name} as ${seen[name].get(value)}`);
        else seen[name].set(value, p.path);
      }
      if (tags.description && tags.description.length < (lang === 'zh' ? 16 : 40)) fail('description too short: ' + tags.description);
    }
  }
} finally {
  if (!given) fs.rmSync(dir, {recursive: true, force: true});
}
if (failures.length) {
  console.error('FAIL: ' + failures.length + ' problem(s)\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`PASS: ${pages.length} lessons and essays have a title and description in zh and en`);
