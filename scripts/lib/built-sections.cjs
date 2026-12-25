'use strict';
/* What a reader actually finds at a #stepN anchor, read from the built page.
 *
 *   builtSectionsOf(dir, lang) -> Map('step3' -> { num, kicker, h2, nav })
 *
 * This is on purpose a second, independent reader. scripts/lib/sections.cjs works from a page's Markdown
 * sources and has to guess which string key belongs to which section; when that guess was wrong (it paired
 * menu entries with sections in page order, while the build pairs them with the number in the anchor), the
 * generator and the test that checked it were wrong in the same way and agreed with each other. This module
 * takes the built index.html, finds the element carrying the id a link points at, and resolves the
 * data-i18n keys that are written in that element through the page's own i18n.js table, once per language.
 * Nothing here comes from the sources, so a label or a lock file built from sources can be checked against it.
 *
 * num is the step number the page prints in that section's kicker, or null; kicker, h2 and nav are the
 * kicker line, the heading and the menu entry as a reader sees them.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');

const noop = () => {};
const strCache = new Map();
// i18n.js is either a CommonJS table or a browser shell that touches document on load: run it in a sandbox.
function tables(dir) {
  if (strCache.has(dir)) return strCache.get(dir);
  let out = null, src = null;
  try { src = fs.readFileSync(path.join(dir, 'i18n.js'), 'utf8'); } catch (e) { src = null; }
  if (src) {
    const sandbox = { module: { exports: {} }, exports: {}, console: { log: noop, warn: noop, error: noop },
      document: { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], title: '',
        documentElement: { lang: 'zh', setAttribute: noop, getAttribute: () => 'zh', classList: { add: noop, remove: noop, toggle: noop } },
        body: { classList: { add: noop, remove: noop, toggle: noop } }, getElementById: () => null, createElement: () => ({ style: {}, setAttribute: noop, appendChild: noop }) },
      window: { addEventListener: noop, location: { pathname: '/', hash: '', search: '' }, matchMedia: () => ({ matches: false, addEventListener: noop }) },
      localStorage: { getItem: () => null, setItem: noop }, navigator: { language: 'zh' }, setTimeout: noop, requestAnimationFrame: noop };
    sandbox.globalThis = sandbox;
    vm.createContext(sandbox);
    try {
      // pages name their table STR, STRINGS or I18N; a few export it instead
      vm.runInContext(src + '\n;globalThis.__OUT = (typeof STR !== "undefined" && STR) || (typeof STRINGS !== "undefined" && STRINGS) || (typeof I18N !== "undefined" && I18N) || null;', sandbox, { timeout: 10000 });
      out = sandbox.__OUT || sandbox.module.exports.STR || sandbox.module.exports.STRINGS || null;
    } catch (e) { out = null; }
    if (out && !out.zh) out = null;
    // some pages wrap their table in an IIFE, where the sandbox cannot reach it: read the literal instead
    if (!out) out = literalTable(src);
  }
  strCache.set(dir, out);
  return out;
}
// the first `{ zh: { … }, en: { … } }` in the file, evaluated on its own
function literalTable(src) {
  const open = src.search(/\{\s*\n?\s*zh\s*:\s*\{/);
  if (open < 0) return null;
  let depth = 0, end = -1, inStr = null;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (inStr) { if (c === '\\') i++; else if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === '\'' || c === '`') { inStr = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (!depth) { end = i + 1; break; } }
  }
  if (end < 0) return null;
  try {
    const t = vm.runInNewContext('(' + src.slice(open, end) + ')', {}, { timeout: 5000 });
    return t && t.zh ? t : null;
  } catch (e) { return null; }
}
const text = s => String(s == null ? '' : s).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
// "第 2 步", "第2步", "第 2 / 6", "STEP 2", "step 2", "2 / 6"
// "第 2 步", "第2步", "第 2 / 6", "STEP 2", "step 2", "2 / 6", and a bare counter: "01", "3."
const NUM = [/第\s*(\d+)\s*步/, /第\s*(\d+)\s*\/\s*\d+/, /\bstep\s*(\d+)\b/i, /^\s*(\d+)\s*\/\s*\d+/, /^\s*0*(\d+)\s*[.、]?\s*$/];
function printedNumber(s) { for (const re of NUM) { const m = String(s || '').match(re); if (m) return Number(m[1]); } return null; }

const cache = new Map();
function builtSectionsOf(dir, lang) {
  const key = dir + '\u0000' + lang;
  if (cache.has(key)) return cache.get(key);
  const out = new Map();
  let html = '';
  try { html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8'); } catch (e) { cache.set(key, out); return out; }
  const S = tables(dir), T = S ? S[lang] || {} : {};
  const look = k => {                                  // "hero.note" and "note" both occur
    if (k == null) return '';
    if (T[k] != null) return String(T[k]);
    const tail = String(k).split('.').pop();
    return T[tail] != null ? String(T[tail]) : '';
  };
  // the menu: <nav class="step-nav"> … <a href="#step3" data-i18n="nav3">
  const navText = new Map();
  const nav = html.match(/<nav class="step-nav"[\s\S]*?<\/nav>/);
  if (nav) for (const m of nav[0].matchAll(/href="#(step\d+)"[^>]*?data-i18n="([^"]+)"/g)) navText.set(m[1], text(look(m[2])));
  // every element that carries a step id, with what stands inside it until the next one
  const marks = [...html.matchAll(/<(section|div|article)\b[^>]*\bid="(step\d+)"/g)];
  for (let i = 0; i < marks.length; i++) {
    const start = marks[i].index, end = i + 1 < marks.length ? marks[i + 1].index : html.length;
    const part = html.slice(start, end);
    const id = marks[i][2];
    const kickM = part.match(/class="[^"]*step-kicker[^"]*"([^>]*)>([^<]*)/);
    let kicker = '', num = null;
    if (kickM) {
      const tkey = (kickM[1].match(/data-i18n(?:-html)?="([^"]+)"/) || [])[1];
      const dp = kickM[1].match(/data-p='([^']*)'/);
      let tmpl = tkey ? look(tkey) : '';
      if (tmpl && dp) {                                // "第 {n} 步 · {name}" with its values beside it
        try { const p = JSON.parse(dp[1]); tmpl = tmpl.replace(/\{(\w+)\}/g, (_, k2) => (p[k2] != null ? p[k2] : '')); } catch (e) { /* leave the template */ }
      }
      kicker = text(tmpl || kickM[2]);
      num = printedNumber(kicker);
    }
    const h2M = part.match(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/);
    let h2 = '';
    if (h2M) {
      const tkey = (h2M[1].match(/data-i18n(?:-html)?="([^"]+)"/) || [])[1];
      h2 = text(tkey ? look(tkey) || h2M[2] : h2M[2]);
    }
    // the kicker may be filled at runtime from a string of this section ("s0step: 第 0 步 · ")
    if (num === null) {
      for (const m of part.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)) {
        const key = m[1].split('.').pop();
        if (!/^(s\d+(k|step)|k\d+|kicker|stepWord)$/.test(key)) continue;   // not a caption that merely mentions a step
        const v = look(m[1]);
        const n = printedNumber(v);
        if (n !== null && String(v).length < 40) { num = n; if (!kicker) kicker = text(v); break; }
      }
    }
    out.set(id, { num, kicker, h2, nav: navText.get(id) || '' });
  }
  cache.set(key, out);
  return out;
}
module.exports = { builtSectionsOf, printedNumber };
