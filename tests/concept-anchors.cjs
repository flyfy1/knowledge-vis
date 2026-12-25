#!/usr/bin/env node
'use strict';
/* A concept's anchor has to land on a section about that concept.
 *
 *   node tests/concept-anchors.cjs            check
 *   node tests/concept-anchors.cjs --add      record anchors that are not in the lock yet (new pages); part of a
 *                                             registration. A recorded section that changed is left alone and fails.
 *   node tests/concept-anchors.cjs --update [page/ …]   re-record what changed, on the named pages or on all,
 *                                             after checking by hand where the anchors now land
 *
 * atlas/graph/lessons/<slug>.json decides where [[concept:…]], the atlas nodes, the edges and the atlas
 * questions send a reader: each one names a page and a #stepN of a lesson or a #chN of an essay. Nothing in the build notices when that page is
 * rewritten and its sections move, which is exactly what happened when statistical-inference was merged with
 * its parallel edition: the confidence interval became #step4 while the concept still pointed at #step1, and
 * three essays plus an atlas question landed on the sampling distribution instead (2026-12-24).
 *
 * A machine cannot tell whether a section is "about" a concept. What it can do is notice when the thing being
 * pointed at has changed, and make a human look again. So this test checks:
 *
 *   1. every anchor in a lesson file exists on the page it names;
 *   2. a node's `source` anchor agrees with its `lessons[].step`, and an `attach` entry's step with the
 *      anchor the attached node points at;
 *   3. the heading (and, in a lesson, the menu entry) of each section still matches the fingerprint recorded
 *      in atlas/graph/anchors.lock.json, in both languages, and no recorded section is gone. The lock holds
 *      every step or chapter of a page that anything points into, and any other anchor that is used.
 *   4. every page and anchor in use is in the lock. An anchor that nobody recorded is not watched.
 *
 * What the page says is read from the **built** page through scripts/lib/built-sections.cjs, not from its
 * Markdown sources: scripts/lib/sections.cjs, which the label generator uses, once paired menu entries with
 * the wrong sections, and the test that checked it shared that reader and agreed with it. A check has to read
 * the thing a reader sees.
 *
 * The lock file records what the sections were when it was last written; it is not itself a verification. When
 * a section is rewritten or renumbered, this test fails, and whoever changed it re-checks that each concept
 * still points at the section about it before running --update.
 */
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), crypto = require('crypto'), vm = require('vm');
const root = path.join(__dirname, '..');
const { builtSectionsOf } = require('../scripts/lib/built-sections.cjs');
const LESSONS = path.join(root, 'atlas/graph/lessons');
const reg = JSON.parse(fs.readFileSync(path.join(root, 'site-registry.json'), 'utf8')).pages;
// not inside atlas/graph/lessons: scripts/build-atlas-data.cjs reads every .json in there as a lesson fragment
const LOCK = path.join(root, 'atlas/graph/anchors.lock.json');
const update = process.argv.includes('--update'), add = process.argv.includes('--add');
const only = process.argv.slice(2).filter(a => !a.startsWith('--')).map(a => a.replace(/^\/|\/$/g, '') + '/');

// "../probability/inference/statistical-inference/#step4" -> { rel, dir, anchor }; anchor null for a whole page
function resolve(href) {
  const m = String(href || '').match(/^\.\.\/(.*?)\/(?:#(.+))?$/);
  if (!m) return null;
  return { rel: m[1] + '/', dir: path.join(root, m[1]), anchor: m[2] || null };
}
const stepNo = a => (/^step\d+$/.test(a || '') ? Number(a.slice(4)) : null);
const read = p => { try { return fs.readFileSync(p, 'utf8'); } catch (e) { return ''; } };
const plain = t => String(t == null ? '' : t).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const hash = t => crypto.createHash('sha1').update(t).digest('hex').slice(0, 8);

// The essay's own strings: copy.<lang>.js puts a table on window, flat ("ch1.title") or nested (ch1: { title }).
// A page without one (mechanism-design) keeps its strings in i18n.js.
function strings(dir, lang) {
  const window = {}, src = read(path.join(dir, `copy.${lang}.js`));
  if (src) {
    vm.runInNewContext(src, { window }, { timeout: 5000 });
    const T = window['COPY_' + lang.toUpperCase()] || Object.values(window).map(v => v && v[lang]).find(v => v && typeof v === 'object') || {};
    return key => (T[key] != null ? T[key] : key.split('.').reduce((o, k) => (o == null ? o : o[k]), T));
  }
  const i18n = read(path.join(dir, 'i18n.js')), part = lang === 'en' ? i18n.slice(Math.max(0, i18n.search(/\ben"?\s*:\s*\{/))) : i18n;
  return key => { const m = part.match(new RegExp(`\\b${key.replace(/\W/g, '\\$&')}["']?\\s*:\\s*("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')`)); return m ? m[1].slice(1, -1) : null; };
}

// { zh: { step3: hash, ch2: hash }, en: { … } } of the built page: all its steps and chapters, and the other anchors in use
function fingerprint(dir, used) {
  const out = { zh: {}, en: {} }, html = read(path.join(dir, 'index.html'));
  const others = new Set([...html.matchAll(/\bid="(ch\d+)"/g)].map(m => m[1]).concat([...used].filter(a => stepNo(a) === null)));
  for (const lang of ['zh', 'en']) {
    // the menu entry and the heading together: a section keeps its anchor and changes its subject otherwise
    for (const [id, info] of builtSectionsOf(dir, lang)) out[lang][id] = hash(String(info.nav || '') + '\u0000' + String(info.h2 || ''));
    if (!others.size) continue;
    const look = strings(dir, lang);
    for (const id of others) {
      const at = html.search(new RegExp(`\\bid="${id}"`));
      if (at < 0) continue;
      const h = html.slice(at).match(/<h[1-4]\b([^>]*)>([\s\S]*?)<\/h[1-4]>/);
      if (!h) { out[lang][id] = hash(''); continue; }
      const key = (h[1].match(/data-i18n(?:-html)?="([^"]+)"/) || [])[1];
      const said = key ? look(key) : null;
      if (key && said == null) { problems.push(`${path.relative(root, dir)}/#${id}: no ${lang} heading found for ${key}`); continue; }
      out[lang][id] = hash(plain(said != null ? said : h[2]));
    }
  }
  return out;
}

const NOTE = 'Written by tests/concept-anchors.cjs --add and --update. Each entry is a page the atlas points into, with a short hash of the heading of each of its sections, zh and en (in a lesson, of the menu entry and the heading). A mismatch means a section was rewritten or moved, and every concept anchor into it has to be looked at again.';
const lock = fs.existsSync(LOCK) ? JSON.parse(fs.readFileSync(LOCK, 'utf8')) : { pages: {} };
const problems = [], checked = [];
const pages = new Map();                                   // rel -> { dir, anchors: Set }
const use = r => { if (!pages.has(r.rel)) pages.set(r.rel, { dir: r.dir, anchors: new Set() }); pages.get(r.rel).anchors.add(r.anchor); };
const has = (r, html = read(path.join(r.dir, 'index.html'))) => new RegExp(`\\bid="${r.anchor}"`).test(html);

const files = fs.readdirSync(LESSONS).filter(f => f.endsWith('.json'));
for (const file of files) {
  const j = JSON.parse(fs.readFileSync(path.join(LESSONS, file), 'utf8'));
  const take = (href, what) => {
    const r = resolve(href);
    if (!r || !r.anchor) return;
    if (!has(r)) { problems.push(`${file}: ${what} points at ${r.rel}#${r.anchor}, which that page does not have`); return; }
    use(r);
    checked.push(what);
  };
  for (const n of j.nodes || []) {
    take(n.source, `node ${n.id} source`);
    const r = resolve(n.source), at = r && stepNo(r.anchor);
    for (const l of n.lessons || []) {
      if (at !== null && l.step != null && l.slug === j.slug && at !== Number(l.step)) problems.push(`${file}: node ${n.id} points at ${r.anchor} but its lessons[] entry says step ${l.step}`);
    }
  }
  // "attach" hangs this lesson's step on a concept defined elsewhere; its step is the one in the anchor
  for (const a of j.attach || []) {
    if (a.step == null) continue;
    const own = (j.nodes || []).find(n => n.id === a.node), r = own && resolve(own.source);
    if (r && stepNo(r.anchor) !== null && stepNo(r.anchor) !== Number(a.step)) problems.push(`${file}: attach ${a.node} says step ${a.step} but that node points at ${r.anchor}`);
    if (!own && reg[j.slug]) take(`../${reg[j.slug].path.replace(/^\/|\/$/g, '')}/#step${a.step}`, `attach ${a.node}`);
  }
  for (const e of j.edges || []) take(e.source, `edge ${e.from}→${e.to}`);
  for (const q of j.questions || []) { take(q.source, `question ${q.id} source`); take(q.target && q.target.href, `question ${q.id} target`); }
}

let added = 0, changed = 0; const next = {};
for (const [rel, { dir, anchors }] of [...pages].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
  const now = fingerprint(dir, anchors), was = lock.pages[rel] || { zh: {}, en: {} }, keep = { zh: {}, en: {} };
  const moved = new Set(), fresh = new Set(), gone = new Set();
  for (const lang of ['zh', 'en']) {
    for (const [id, h] of Object.entries(now[lang])) {
      if (!was[lang][id]) fresh.add(id); else if (was[lang][id] !== h) moved.add(id);
      keep[lang][id] = was[lang][id] || h;
    }
    for (const id of Object.keys(was[lang])) if (!now[lang][id]) { gone.add(id); keep[lang][id] = was[lang][id]; }
  }
  const redo = update && (!only.length || only.includes(rel));
  next[rel] = redo ? now : add ? keep : was;
  if (redo && moved.size + gone.size) { changed++; console.log(`re-recorded ${rel}: ${[...moved, ...gone].join(', ')}`); }
  if ((add || redo) && fresh.size) added++;
  if (!redo && moved.size + gone.size) problems.push(`${rel}: sections changed (${[...moved].join(', ') || 'none renamed'}${gone.size ? '; gone: ' + [...gone].join(', ') : ''}). Check that every concept still points at the section about it, then run tests/concept-anchors.cjs --update ${rel}`);
  if (!redo && !add && fresh.size) problems.push(`${rel}: not recorded yet (${[...fresh].slice(0, 6).join(', ')}${fresh.size > 6 ? ', …' : ''}). Run tests/concept-anchors.cjs --add`);
}

if (update || add) {
  fs.writeFileSync(LOCK, JSON.stringify({ note: NOTE, pages: next }, null, 1) + '\n');
  console.log(`WROTE ${path.relative(root, LOCK)}: ${Object.keys(next).length} page(s), ${added} with new anchors, ${changed} re-recorded`);
}
assert.deepEqual(problems.slice(0, 10), [], `concept anchors that no longer fit their section (${problems.length} in all)`);
console.log(`PASS concept anchors: ${checked.length} anchors in ${files.length} lesson file(s) exist and sit on the sections recorded for ${Object.keys(next).length} page(s)`);
