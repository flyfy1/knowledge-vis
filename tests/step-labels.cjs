#!/usr/bin/env node
'use strict';
/* Generated link labels name a step number ("该课第 6 步", "this page step 6"). A lesson may print its sections
 * in another order than its anchors run — the pendulum's #step6 is printed as step 7 — and then the label has to
 * follow what the reader sees, not the anchor. page.json declares the mapping ("stepNumbers": {"6": 7, "7": 6});
 * scripts/lib/lesson.cjs and scripts/lib/template.cjs build the labels from it. This test reads the numbers back
 * out of the built pages (their kicker lines), so a wrong or missing declaration is caught, in both languages.
 *
 *   node tests/step-labels.cjs
 *
 * Pages that print no step numbers at all are counted and reported, not failed: their generated labels still say
 * "第 N 步" after a rebuild into question headings. That is a separate, older fault, tracked in BRIEF notes.
 */
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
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

const NUM = { zh: /第\s*(\d+)\s*步/, en: /\bstep\s*(\d+)\b/i };
const numberIn = (text, lang) => { const m = String(text).match(NUM[lang]); return m ? Number(m[1]) : null; };

// anchor -> the number the built page prints beside that section (null: it prints none)
const navCache = new Map();
function shownNumbers(dir, lang) {
  const key = dir + lang;
  if (navCache.has(key)) return navCache.get(key);
  const out = new Map();
  let html = '';
  try { html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8'); } catch (e) { /* no built page */ }
  const S = strings(dir), T = S ? S[lang] || {} : {};
  for (const part of html.split(/<section\b/).slice(1)) {
    const id = (part.match(/^[^>]*id="(step\d+)"/) || [])[1];
    if (!id) continue;
    const k = part.match(/class="step-kicker"([^>]*)>([^<]*)/);
    if (!k) { out.set(id, null); continue; }
    const dp = k[1].match(/data-p='([^']*)'/), tkey = (k[1].match(/data-i18n="([^"]+)"/) || [])[1];
    let n = null;
    if (dp && tkey && /\{\s*n\s*\}/.test(String(T[tkey] || ''))) { try { n = Number(JSON.parse(dp[1]).n); } catch (e) { n = null; } }
    if (n === null && tkey) n = numberIn(T[tkey] || '', lang);
    if (n === null) n = numberIn(k[2], lang);
    out.set(id, Number.isFinite(n) ? n : null);
  }
  navCache.set(key, out);
  return out;
}

const pages = JSON.parse(fs.readFileSync(path.join(root, 'site-registry.json'), 'utf8')).pages;
const LABEL = { zh: /第 (\d+) 步/, en: /\bstep (\d+)\b/i };
let checked = 0, unnumbered = 0, declared = 0;
const bad = [], wrongDecl = [];

for (const [slug, p] of Object.entries(pages)) {
  const dir = path.join(root, p.path);
  // a declared map must match what the page prints, in both languages
  if (p.stepNumbers) {
    declared++;
    for (const lang of ['zh', 'en']) {
      const shown = shownNumbers(dir, lang);
      for (const [anchor, want] of Object.entries(p.stepNumbers)) {
        const got = shown.get('step' + anchor);
        if (got !== want) wrongDecl.push(`${slug} ${lang}: page.json says #step${anchor} is shown as ${want}, the page prints ${got === null ? 'no number' : got}`);
      }
    }
  }
  const S = strings(dir);
  if (!S) continue;
  for (const lang of ['zh', 'en']) {
    for (const [k, v] of Object.entries(S[lang] || {})) {
      if (!/^site\.(bl|rel)\./.test(k) || typeof v !== 'string') continue;
      for (const m of v.matchAll(/<a href="([^"]*)#(step\d+)">([^<]*)<\/a>/g)) {
        const num = (m[3].match(LABEL[lang]) || [])[1];
        if (num === undefined) continue;
        checked++;
        const tgt = m[1] ? path.resolve(dir, m[1]) : dir;
        const want = shownNumbers(tgt, lang).get(m[2]);
        if (want === undefined) continue;          // the target has no such section built
        if (want === null) { unnumbered++; continue; }
        if (want !== Number(num)) bad.push(`${slug} ${lang} ${k}: "${m[3]}" → ${path.relative(root, tgt)}#${m[2]}, which the page prints as step ${want}`);
      }
    }
  }
}

assert.deepEqual(wrongDecl, [], 'page.json stepNumbers that the built page does not print');
assert.deepEqual(bad, [], 'generated labels that name a step number the target page prints differently');
assert.ok(checked > 100, 'the scan found generated step labels to check');
console.log(`PASS step labels: ${checked} generated labels name the number their target prints (${declared} page(s) declare stepNumbers; ${unnumbered} labels point at sections that print no number)`);
