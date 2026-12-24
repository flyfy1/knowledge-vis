#!/usr/bin/env node
'use strict';
/* A concept's anchor has to land on a section about that concept.
 *
 *   node tests/concept-anchors.cjs            check
 *   node tests/concept-anchors.cjs --update   re-record the fingerprints, after checking the anchors by hand
 *
 * atlas/graph/lessons/<slug>.json decides where [[concept:…]], the atlas nodes, the edges and the atlas
 * questions send a reader: each one names a page and a #stepN. Nothing in the build notices when that page is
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
 *   3. the heading and menu entry of each anchored section still match the fingerprint recorded in
 *      atlas/graph/anchors.lock.json, in both languages, and the page still has the same sections.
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
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const { builtSectionsOf } = require('../scripts/lib/built-sections.cjs');
const LESSONS = path.join(root, 'atlas/graph/lessons');
const reg = JSON.parse(fs.readFileSync(path.join(root, 'site-registry.json'), 'utf8')).pages;
// not inside atlas/graph/lessons: scripts/build-atlas-data.cjs reads every .json in there as a lesson fragment
const LOCK = path.join(root, 'atlas/graph/anchors.lock.json');
const update = process.argv.includes('--update');

// "../probability/inference/statistical-inference/#step4" -> { dir, anchor }
function resolve(href) {
  const m = String(href || '').match(/^\.\.\/(.*?)\/#(step\d+)$/);
  if (!m) return null;
  return { rel: m[1] + '/', dir: path.join(root, m[1]), anchor: m[2] };
}
function fingerprint(dir) {
  const out = {};
  for (const lang of ['zh', 'en']) {
    const secs = builtSectionsOf(dir, lang);
    out[lang] = {};
    // the menu entry and the heading together: a section keeps its anchor and changes its subject otherwise
    for (const [id, info] of secs) out[lang][id] = crypto.createHash('sha1').update(String(info.nav || '') + '\u0000' + String(info.h2 || '')).digest('hex').slice(0, 8);
  }
  return out;
}

const lock = fs.existsSync(LOCK) ? JSON.parse(fs.readFileSync(LOCK, 'utf8')) : { note: 'Written by tests/concept-anchors.cjs --update. Each entry is the page a lesson file points into, with a short hash of every section\'s menu entry, zh and en. A mismatch means the page moved its sections and every concept anchor into it has to be looked at again.', pages: {} };
const problems = [], checked = [];
const pages = new Map();                                   // rel -> {dir, anchors:Set}

for (const file of fs.readdirSync(LESSONS).filter(f => f.endsWith('.json'))) {
  const j = JSON.parse(fs.readFileSync(path.join(LESSONS, file), 'utf8'));
  const here = [];
  const take = (href, what) => { const r = resolve(href); if (r) here.push([r, what]); };
  for (const n of j.nodes || []) {
    take(n.source, `node ${n.id} source`);
    const r = resolve(n.source);
    for (const l of n.lessons || []) {
      if (r && l.slug === j.slug && Number(r.anchor.replace('step', '')) !== Number(l.step)) {
        problems.push(`${file}: node ${n.id} points at ${r.anchor} but its lessons[] entry says step ${l.step}`);
      }
    }
  }
  // "attach" hangs this lesson's step on a concept defined elsewhere; its step is the one in the anchor
  for (const a of j.attach || []) {
    const own = (j.nodes || []).find(n => n.id === a.node);
    const r = own ? resolve(own.source) : null;
    if (a.step != null && r && Number(r.anchor.replace('step', '')) !== Number(a.step)) {
      problems.push(`${file}: attach ${a.node} says step ${a.step} but that node points at ${r.anchor}`);
    }
    if (a.step != null && !own) {
      // the node lives in another lesson file; the step is this page's, so the page must have that section
      const secs = builtSectionsOf(path.join(root, (reg[j.slug] || {}).path || ''), 'zh');
      if (secs.size && !secs.has('step' + a.step)) problems.push(`${file}: attach ${a.node} says step ${a.step}, which ${j.slug} does not have`);
    }
  }
  for (const e of j.edges || []) take(e.source, `edge ${e.from}→${e.to}`);
  for (const q of j.questions || []) { take(q.source, `question ${q.id} source`); take(q.target && q.target.href, `question ${q.id} target`); }
  for (const [r, what] of here) {
    if (!pages.has(r.rel)) pages.set(r.rel, { dir: r.dir, anchors: new Set() });
    pages.get(r.rel).anchors.add(r.anchor);
    const secs = builtSectionsOf(r.dir, 'zh');
    if (secs.size && !secs.has(r.anchor)) problems.push(`${file}: ${what} points at ${r.rel}#${r.anchor}, which that page does not have`);
    checked.push(what);
  }
}

let changed = 0;
for (const [rel, { dir }] of [...pages].sort()) {
  const now = fingerprint(dir);
  if (!Object.keys(now.zh).length) continue;              // a page whose built sections cannot be read
  const was = lock.pages[rel];
  if (!was) { lock.pages[rel] = now; changed++; continue; }
  if (JSON.stringify(was) !== JSON.stringify(now)) {
    changed++;
    if (!update) {
      const moved = Object.keys(now.zh).filter(k => !was.zh[k] || was.zh[k] !== now.zh[k]);
      const gone = Object.keys(was.zh).filter(k => !now.zh[k]);
      problems.push(`${rel}: its sections changed (${moved.join(', ') || 'none renamed'}${gone.length ? '; gone: ' + gone.join(', ') : ''}). Check that every concept still points at the section about it, then run tests/concept-anchors.cjs --update`);
    } else lock.pages[rel] = now;
  }
}

if (update) {
  fs.writeFileSync(LOCK, JSON.stringify(lock, null, 1) + '\n');
  console.log(`WROTE ${path.relative(root, LOCK)}: ${Object.keys(lock.pages).length} page(s), ${changed} added or changed`);
  process.exit(0);
}
assert.deepEqual(problems.slice(0, 10), [], `concept anchors that no longer fit their section (${problems.length} in all)`);
console.log(`PASS concept anchors: ${checked.length} anchors in ${fs.readdirSync(LESSONS).filter(f => f.endsWith('.json')).length} lesson file(s) exist and sit on the sections recorded for ${Object.keys(lock.pages).length} page(s)`);
