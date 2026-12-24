#!/usr/bin/env node
'use strict';
/* The page renderer against the published files (specs/page-renderer.md). Runs in every deploy, on the finished package:
     node tests/render-pages.cjs PACKAGE_DIR [--dates FILE] [--page PATH] [--data FILE]
   For every registered page, zh and en, the renderer must return exactly the bytes of the package: the page, its string
   tables and its refs.json. Three times: in a fresh renderer, in another fresh one in reverse order, and once more in that one.
   Then each language from its own content file alone (oneLanguage): the same page, and a string table that is the published one
   with the other language emptied.
   The renderer runs from its browser file (scripts/build-renderer.cjs) in a sandbox that has the language and nothing else:
   no require, process, fetch or console, and Date, Math.random, Intl and locale functions throw.
   Pages it can't make are named with a reason in tests/render-exceptions.json. That list may only shrink: a page on it that
   renders, a page missing from it, and a page that came to the site after the list was made all fail.
   --data FILE (or RENDER_DATA=FILE) keeps the siteData, for measuring and for tests/render-worker.cjs. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');
const { bundle } = require('../scripts/build-renderer.cjs');
const D = require('../scripts/lib/render-data.cjs');

const ROOT = path.resolve(__dirname, '..'), args = process.argv.slice(2);
const option = name => { const i = args.indexOf(name); return i < 0 ? null : args.splice(i, 2)[1]; };
const only = option('--page'), datesFile = option('--dates'), dataFile = option('--data') || process.env.RENDER_DATA, PACK = args[0] && path.resolve(args[0]);
if (!PACK) { console.error('usage: node tests/render-pages.cjs PACKAGE_DIR [--dates FILE] [--page PATH] [--data FILE]'); process.exit(2); }

const BARE = `
for (const k of ['Date', 'Intl', 'WeakRef', 'FinalizationRegistry']) Object.defineProperty(globalThis, k, { get() { throw new Error('the page renderer used ' + k); } });
Math.random = () => { throw new Error('the page renderer used Math.random'); };
for (const [o, l] of [[String.prototype, ['localeCompare', 'toLocaleLowerCase', 'toLocaleUpperCase']], [Number.prototype, ['toLocaleString']], [Array.prototype, ['toLocaleString']], [Object.prototype, ['toLocaleString']]])
  for (const k of l) Object.defineProperty(o, k, { value() { throw new Error('the page renderer used ' + k); } });
delete globalThis.console;`;
function renderer(data) {
  const box = vm.createContext(Object.create(null));
  vm.runInContext(BARE, box);
  vm.runInContext(bundle().script, box, { filename: 'page-renderer.js' });
  box.DATA = data;
  vm.runInContext('DATA = JSON.parse(DATA);', box);
  const call = fn => { const f = vm.runInContext(fn, box); return (...a) => JSON.parse(f(...a)); };
  return {
    render: call('(path, lang, sources, one) => JSON.stringify(KGRender.render(path, lang, JSON.parse(sources), DATA, {oneLanguage: !!one}))'),
    copy: call('(path, sources) => JSON.stringify(KGRender.build(path, JSON.parse(sources), DATA).copy)'),
  };
}
function difference(a, b) {
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const cut = s => JSON.stringify(s.slice(Math.max(0, i - 60), i + 80));
  return `character ${i} (${a.length} published, ${b.length} rendered)\n      published ${cut(a)}\n      rendered  ${cut(b)}`;
}
// i18n.js with one language: the published file with the other language's table emptied. Outside the two tables every byte is
// the same; the remaining table holds the same strings, perhaps in another order (the published English table follows the
// order of the Chinese file).
function oneTable(published, text, lang, other) {
  const table = l => new RegExp(`^  ${l}: \\{\\n[\\s\\S]*?^  \\}(?=,?$)`, 'm'), a = published.match(table(lang)), b = text.match(table(lang));
  if (!a || !b || !table(other).test(published)) return 'a string table is missing';
  const want = published.replace(table(other), () => `  ${other}: {}`), frame = s => s.replace(table(lang), '');
  if (frame(want) !== frame(text)) return difference(want, text);
  const strings = m => JSON.stringify(Object.entries(vm.runInNewContext('({' + m[0] + '})')[lang]).sort((x, y) => (x[0] < y[0] ? -1 : 1)));
  return strings(a) === strings(b) ? null : `the ${lang} table holds other strings`;
}
const read = f => { try { return fs.readFileSync(path.join(PACK, f), 'utf8'); } catch (e) { return null; } };

const started = Date.now(), fails = [], times = [];
const dates = datesFile ? JSON.parse(fs.readFileSync(datesFile, 'utf8')) : {};
const siteData = D.renderData(ROOT, { package: PACK, dates });
const pages = Object.keys(siteData.pages).filter(p => !only || p === only), sources = {};
for (const p of pages) sources[p] = JSON.stringify(D.sourcesOf(ROOT, p));
{
  const first = renderer(JSON.stringify(siteData)), broken = new Set();
  D.addStrings(ROOT, { pages: Object.fromEntries(pages.map(p => [p, siteData.pages[p]])) }, p => {
    try { return first.copy(p, sources[p]); } catch (e) { broken.add(p); return { zh: {}, en: {} }; }
  });
  for (const p of broken) delete siteData.pages[p].strings;
}
const json = JSON.stringify(siteData);
if (dataFile) fs.writeFileSync(dataFile, json);
const prepared = Date.now();

const bad = new Map();
let files = 0;
let R;
for (const [order, fresh] of [[pages, true], [[...pages].reverse(), true], [pages, false]]) {
  if (fresh) R = renderer(json);
  for (const p of order) for (const lang of ['zh', 'en']) {
    if (bad.has(p)) continue;
    const t = process.hrtime.bigint();
    let out;
    try { out = R.render(p, lang, sources[p]); } catch (e) { bad.set(p, lang + ': ' + e.message); continue; }
    times.push(Number(process.hrtime.bigint() - t) / 1e6);
    if (!out) continue; // no English address: siteData says so because the package has none
    for (const [name, text] of Object.entries(out.files)) {
      if (lang === 'en' && name !== 'index.html') continue; // one file for both languages, compared with zh
      const published = read((lang === 'en' ? 'en/' : '') + p + name);
      files++;
      if (published == null) bad.set(p, `${lang} ${name}: not in the package`);
      else if (published !== text) bad.set(p, `${lang} ${name}: ${difference(published, text)}`);
    }
  }
}

// One language, from that language's content file alone.
let single = 0;
for (const p of pages) for (const lang of ['zh', 'en']) {
  if (bad.has(p)) continue;
  const other = lang === 'zh' ? 'en' : 'zh', s = JSON.parse(sources[p]);
  delete s[`content.${other}.md`];
  let out;
  try { out = R.render(p, lang, JSON.stringify(s), true); } catch (e) { bad.set(p, `${lang} alone: ${e.message}`); continue; }
  if (!out) continue;
  for (const [name, text] of Object.entries(out.files)) {
    const published = read((lang === 'en' && name === 'index.html' ? 'en/' : '') + p + name);
    const why = published == null ? 'not in the package' : name === 'i18n.js' ? oneTable(published, text, lang, other) : published === text ? null : difference(published, text);
    if (why) bad.set(p, `${lang} alone, ${name}: ${why}`);
  }
  single++;
}

if (!only) {
  const at = path.join(ROOT, 'variants', 'claude-code');
  for (const e of fs.existsSync(at) ? fs.readdirSync(at) : []) if (fs.existsSync(path.join(at, e, 'content.zh.md')) && !siteData.pages[`variants/claude-code/${e}/`]) fails.push(`variants/claude-code/${e}/ has Markdown sources, but no registered page names it as an edition`);
  const listed = JSON.parse(fs.readFileSync(path.join(__dirname, 'render-exceptions.json'), 'utf8')), names = new Set(Object.keys(listed.pages));
  const registry = Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')).pages);
  const created = new Map(registry.filter(p => p.path).map(p => [p.path.replace(/\/?$/, '/'), p.created || '']));
  for (const p of D.problems(ROOT)) if (!names.has(p)) fails.push(`${p} has no Markdown sources ("layout" in page.json), so the renderer can't make it. New pages must have them (specs/page-renderer.md)`);
  for (const p of names) {
    if (!created.has(p)) fails.push(`tests/render-exceptions.json names ${p}, which is not a registered page: remove it`);
    else if (created.get(p) > listed.closed) fails.push(`tests/render-exceptions.json names ${p}, which is newer than the list (${listed.closed}): no page may join it`);
    else if (siteData.pages[p] && !bad.has(p)) fails.push(`${p} renders now: remove it from tests/render-exceptions.json`);
    else bad.delete(p);
  }
}
for (const [p, why] of bad) fails.push(`${p} ${why}`);
times.sort((a, b) => a - b);
if (fails.length) { console.error(fails.slice(0, 25).join('\n')); if (fails.length > 25) console.error(`and ${fails.length - 25} more`); }
console.log(`${fails.length ? 'FAIL' : 'PASS'} page renderer: ${pages.length - bad.size} of ${pages.length} pages, ${files} files identical to the package in three runs, ${single} from one language alone; ` +
  `${((Date.now() - started) / 1000).toFixed(1)} s (${((prepared - started) / 1000).toFixed(1)} s to collect siteData, ${(json.length / 1e6).toFixed(2)} MB, ${(zlib.gzipSync(json).length / 1e6).toFixed(2)} MB compressed); ` +
  (times.length ? `one page ${times[times.length >> 1].toFixed(1)} ms median, ${times[times.length - 1].toFixed(0)} ms at most` : ''));
process.exit(fails.length ? 1 : 0);
