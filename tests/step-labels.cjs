#!/usr/bin/env node
'use strict';
/* Generated link labels have to name something the reader finds on the page they point into.
 *
 *   node tests/step-labels.cjs
 *
 * A lesson section is named one of two ways (scripts/lib/template.cjs, scripts/lib/sections.cjs):
 *   - the page prints a number beside it ("第 6 步 · 小结", "第 2 / 6 · 电容", "Step 2 · Capacitors"), and the
 *     label names that number - "该课第 6 步", "its step 6". A lesson may print its sections in another order
 *     than its anchors run (the pendulum's #step6 is printed as step 7) and then declares the printed numbers
 *     in page.json ("stepNumbers": {"6": 7, "7": 6}).
 *   - the page prints no number there, only a heading and a menu entry, and the label quotes that entry:
 *     "该课「两波相加」", "its “Adding two waves”". A number would name something that is not on the page.
 *
 * This test reads the labels and their targets out of the built pages and fails on a label that names a number
 * its target does not print, in either language. Run it after a rebuild.
 */
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
// Not scripts/lib/sections.cjs, which the generator reads: this test has to see what a reader sees. When both
// sides shared that module, two defects in it went unnoticed because the test agreed with the generator
// (2026-12-24). scripts/lib/built-sections.cjs opens the built page instead, so run this after a rebuild.
const { builtSectionsOf } = require('../scripts/lib/built-sections.cjs');
const T_TEXT = require('../scripts/lib/template.cjs').CHROME_TEXT;
const shortName = require('../scripts/lib/template.cjs').shortName;
const noop = () => {};

// i18n.js comes either as a CommonJS table or as a browser shell that touches document on load: run it in a sandbox.
const strCache = new Map();
function strings(dir) {
  if (strCache.has(dir)) return strCache.get(dir);
  let out = null, src = null;
  try { src = fs.readFileSync(path.join(dir, 'i18n.js'), 'utf8'); } catch (e) { src = null; }
  if (src) {
    const sandbox = { module: { exports: {} }, exports: {}, console: { log: noop, warn: noop, error: noop },
      document: { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], documentElement: { lang: 'zh', setAttribute: noop }, title: '' },
      window: { addEventListener: noop, location: { pathname: '/', hash: '', search: '' }, matchMedia: () => ({ matches: false, addEventListener: noop }) },
      localStorage: { getItem: () => null, setItem: noop }, navigator: { language: 'zh' }, setTimeout: noop, requestAnimationFrame: noop };
    sandbox.globalThis = sandbox;
    vm.createContext(sandbox);
    try {
      vm.runInContext(src + '\n;globalThis.__STR_OUT = typeof STR !== "undefined" ? STR : null;', sandbox, { timeout: 10000 });
      out = sandbox.__STR_OUT || sandbox.module.exports.STR || null;
    } catch (e) { out = null; }
    if (out && !out.zh) out = null;
  }
  strCache.set(dir, out);
  return out;
}

const pages = JSON.parse(fs.readFileSync(path.join(root, 'site-registry.json'), 'utf8')).pages;
const LABEL = { zh: /第 (\d+) 步/, en: /\bstep (\d+)\b/i };
const NAMED = { zh: /「([^」]+)」/, en: /[“"]([^”"]+)[”"]/ };
let checked = 0, named = 0, declared = 0;
const bad = [], wrongDecl = [], wrongName = [];

for (const [slug, p] of Object.entries(pages)) {
  const dir = path.join(root, p.path);
  // a declared map must match what the page prints, in both languages
  if (p.stepNumbers) {
    declared++;
    for (const lang of ['zh', 'en']) {
      const shown = builtSectionsOf(dir, lang);
      for (const [anchor, want] of Object.entries(p.stepNumbers)) {
        const got = shown.get('step' + anchor);
        const num = got ? got.num : undefined;
        if (num !== want) wrongDecl.push(`${slug} ${lang}: page.json says #step${anchor} is shown as ${want}, the page prints ${num == null ? 'no number' : num}`);
      }
    }
  }
  const S = strings(dir);
  if (!S) continue;
  for (const lang of ['zh', 'en']) {
    for (const [k, v] of Object.entries(S[lang] || {})) {
      if (!/^site\.(bl|rel)\./.test(k) || typeof v !== 'string') continue;
      for (const m of v.matchAll(/<a href="([^"]*)#(step\d+)">([^<]*)<\/a>/g)) {
        const tgt = m[1] ? path.resolve(dir, m[1]) : dir;
        const info = builtSectionsOf(tgt, lang).get(m[2]);
        if (!info) continue;                               // the target has no such section on its built page
        const num = (m[3].match(LABEL[lang]) || [])[1];
        if (num !== undefined) {
          checked++;
          if (info.num === null) bad.push(`${slug} ${lang} ${k}: "${m[3]}" → ${path.relative(root, tgt)}#${m[2]}, where the page prints no step number`);
          else if (info.num !== Number(num)) bad.push(`${slug} ${lang} ${k}: "${m[3]}" → ${path.relative(root, tgt)}#${m[2]}, which the page prints as step ${info.num}`);
          continue;
        }
        // the other form: the label quotes the section's own menu entry
        const q = (m[3].match(NAMED[lang]) || [])[1];
        if (q === undefined) continue;
        named++;
        const want = shortName(info.nav, T_TEXT[lang]);
        const heading = String(info.h2 || '').replace(/\s+/g, ' ').trim();
        if (q !== want && !heading.includes(q)) wrongName.push(`${slug} ${lang} ${k}: "${m[3]}" → ${path.relative(root, tgt)}#${m[2]}, whose menu says "${want}"`);
      }
    }
  }
}

assert.deepEqual(wrongDecl, [], 'page.json stepNumbers that the built page does not print');
assert.deepEqual(bad.slice(0, 20), [], `generated labels that name a step number their target does not print (${bad.length} in all)`);
assert.deepEqual(wrongName.slice(0, 20), [], `generated labels that quote a section name the target does not use (${wrongName.length} in all)`);
assert.ok(checked + named > 100, 'the scan found generated step labels to check');
console.log(`PASS step labels: ${checked} name the number their target prints, ${named} quote the target section's own menu entry (${declared} page(s) declare stepNumbers)`);
