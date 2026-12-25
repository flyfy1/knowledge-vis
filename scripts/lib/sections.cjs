'use strict';
/* What a lesson prints beside each of its sections, read from the page's own sources.
 *
 * Generated link labels ("该课第 6 步", "its step 6") name a step number, and a reader who follows one has to
 * find that number on the page. Many lessons print no numbers at all: their sections carry a heading and a menu
 * entry ("两波相加", "Adding two waves") and nothing else, and then a numbered label names something that is not
 * there. This module tells the label builders which it is.
 *
 *   sectionsOf(dir, lang) -> Map('step3' -> { num: 3 | null, nav: '两波相加' })
 *
 * num is the number the page prints in that section's kicker line - "第 2 步 · 电容", "第 2 / 6 · 电容",
 * "STEP 2 · 电容", "Step 2 · Capacitors" all count - and null when the section prints none.
 * nav is the section's own menu entry, verbatim, which is what a label falls back to.
 *
 * Pages written in Markdown are read from content.<lang>.md, never from their built index.html: a label on page A
 * names a section of page B, and reading B's built output would make the result depend on the order in which a
 * `build-pages --all` run happens to rebuild them. Pages not yet converted keep hand-written HTML, which the build
 * never rewrites, so for those the built page plus its i18n.js table is the source.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');

// "第 2 步", "第2步", "第 2 / 6", "STEP 2", "step 2", "2 / 6"
const NUM_PATTERNS = [/第\s*(\d+)\s*步/, /第\s*(\d+)\s*\/\s*\d+/, /\bstep\s*(\d+)\b/i, /^\s*(\d+)\s*\/\s*\d+/];
function printedNumber(text) {
  const s = String(text == null ? '' : text);
  for (const re of NUM_PATTERNS) { const m = s.match(re); if (m) return Number(m[1]); }
  return null;
}

const unquote = s => { const t = String(s == null ? '' : s).trim(); return (t.length > 1 && (t[0] === '"' || t[0] === "'") && t[t.length - 1] === t[0]) ? t.slice(1, -1) : t; };
const clean = s => String(s == null ? '' : s)
  .replace(/<[^>]*>/g, '')           // a menu entry may carry markup
  .replace(/\\([*_`[\]\\])/g, '$1')   // a Markdown escape ("A\*") is not part of what the page prints
  .replace(/\s+/g, ' ')
  .trim();

const noop = () => {};
const strCache = new Map();
// i18n.js is either a CommonJS table or a browser shell that touches document on load: run it in a sandbox.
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

// ---- Markdown sources -------------------------------------------------------------------------
// "## 两波相加 {#step6 h2=s6t}" opens a section; inside it "第 2 步 · 电容 {#s2k .step-kicker i18n=text}" is the
// printed kicker and a "::: strings" block holds "nav6: 两波相加".
function fromMarkdown(dir, lang) {
  let src = '';
  try { src = fs.readFileSync(path.join(dir, 'content.' + lang + '.md'), 'utf8'); } catch (e) { return null; }
  const out = new Map();
  const str = new Map();                 // every string the page defines, wherever its block sits
  let cur = null, inStrings = false;
  for (const raw of src.split('\n')) {
    const line = raw.replace(/\r$/, '');
    const head = line.match(/^#{2,3}\s+(.*?)\s*\{#([\w-]+)([^}]*)\}\s*$/);
    if (head) {
      inStrings = false;
      if (/^step\d+$/.test(head[2])) {
        // the menu key is the one the heading names, else "nav" plus the number inside the anchor
        // (scripts/lib/lesson.cjs: st.nav || 'nav' + st.n, where st.n is that number). Merged lessons keep
        // their old anchors, so the sections need not stand in anchor order: reading the keys in page order
        // instead paired every shuffled page's anchors with the wrong menu entries (2026-12-24).
        cur = { num: null, head: clean(head[1]), h2Key: (head[3].match(/\bh2=([\w-]+)/) || [])[1] || null,
                navKey: (head[3].match(/\bnav=([\w-]+)/) || [])[1] || 'nav' + head[2].replace('step', '') };
        out.set(head[2], cur);
      } else cur = null;
      continue;
    }
    // "::: strings" holds the section's own strings; "::: html stepN-x" holds the strings of a figure, and a
    // lesson may print its kicker from there ("s5k: 第 5 步 · 小结"), which this once overlooked entirely.
    if (/^:::\s*strings\s*$/.test(line)) { inStrings = 'strings'; continue; }
    if (/^:::\s*html\b/.test(line)) { inStrings = 'html'; continue; }
    if (/^:::/.test(line)) { inStrings = false; continue; }
    if (inStrings) {
      const kv = line.match(/^\s*([\w-]+)\s*:\s*(.*)$/);
      if (kv) {
        const value = clean(unquote(kv[2]));
        str.set(kv[1], value);
        // a kicker string of this section ("s5k: 第 5 步 · 小结") is the kicker a reader sees
        // the section's own strings may hold its kicker ("s0step: 第 0 步 · "); inside a figure block only a
        // key named like a kicker counts, since a figure's caption may mention another step in passing
        if (cur && !cur.own && value.length < 40 && /^(s\d+(k|step)|k\d+|kicker)$/.test(kv[1])) {
          const n = printedNumber(value);                 // "k5: 小结" is a figure's heading, not a kicker
          if (n !== null) { cur.own = true; cur.num = n; }
        }
      }
      continue;
    }
    if (cur && !cur.own) {
      const kick = line.match(/^(.*?)\s*\{#[\w-]+([^}]*\.step-kicker[^}]*)\}\s*$/);
      if (kick) { cur.own = true; cur.num = printedNumber(kick[1]); }
    }
  }
  // a lesson whose shell defines "stepWord" ("第 {n} 步", "Step {n}") gets that kicker on every section, with
  // n from the anchor unless page.json renumbers it. Without this the page reads as printing no number at all.
  const word = shellStepWord(dir);
  if (word) {
    let renum = {};
    try { renum = (JSON.parse(fs.readFileSync(path.join(dir, 'page.json'), 'utf8')).stepNumbers) || {}; } catch (e) { renum = {}; }
    for (const [id, s] of out) {
      if (s.own || s.num !== null) continue;   // a section with its own kicker line prints that, not the step word
      const n = id.replace('step', '');
      s.num = Number(renum[n] != null ? renum[n] : n);
    }
  }
  for (const [id, s] of out) {                 // a per-section kicker string in the shell
    if (s.own || s.num !== null) continue;
    s.num = shellKicker(dir, id.replace('step', ''));
  }
  for (const s of out.values()) {
    s.nav = str.get(s.navKey) || '';
    if (!s.nav && s.h2Key) s.nav = str.get(s.h2Key) || '';
    if (!s.nav) s.nav = s.head;          // the heading as written above the section
    delete s.navKey; delete s.h2Key; delete s.head; delete s.own;
  }
  return out;
}

// a page's shell may give each section its own kicker string ("s0step: 第 0 步 · ", "s5k: 第 5 步 · 小结")
function shellKicker(dir, n) {
  for (const f of ['i18n.shell.js', 'i18n.js', 'layout.html']) {
    let src = '';
    try { src = fs.readFileSync(path.join(dir, f), 'utf8'); } catch (e) { continue; }
    for (const key of [`s${n}step`, `s${n}k`, `k${n}`, `step${n}k`]) {
      const m = src.match(new RegExp(`\\b${key}\\s*:\\s*(['"])([\\s\\S]{0,60}?)\\1`));
      if (m) { const num = printedNumber(m[2]); if (num !== null) return num; }
    }
  }
  return null;
}

// the shell's own strings (i18n.shell.js): a "stepWord" with {n} means every section prints its number
function shellStepWord(dir) {
  for (const f of ['i18n.shell.js', 'layout.html']) {
    let src = '';
    try { src = fs.readFileSync(path.join(dir, f), 'utf8'); } catch (e) { continue; }
    const m = src.match(/stepWord\s*:\s*(['"])([\s\S]*?)\1/);
    if (m && /\{\s*n\s*\}/.test(m[2])) return m[2];
  }
  return null;
}

// ---- hand-written pages -----------------------------------------------------------------------
function fromHtml(dir, lang) {
  const out = new Map();
  let html = '';
  try { html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8'); } catch (e) { return out; }
  const S = strings(dir), T = S ? S[lang] || {} : {};
  const navText = new Map();
  const nav = html.match(/<nav class="step-nav"[\s\S]*?<\/nav>/);
  if (nav) for (const m of nav[0].matchAll(/href="#(step\d+)"[^>]*data-i18n="([^"]+)"/g)) navText.set(m[1], clean(T[m[2]]));
  for (const part of html.split(/<section\b/).slice(1)) {
    const id = (part.match(/^[^>]*id="(step\d+)"/) || [])[1];
    if (!id) continue;
    const k = part.match(/class="step-kicker"([^>]*)>([^<]*)/);
    let num = null;
    if (k) {
      const dp = k[1].match(/data-p='([^']*)'/), tkey = (k[1].match(/data-i18n="([^"]+)"/) || [])[1];
      // a kicker whose text is a template ("第 {n} 步") carries its number in data-p
      if (dp && tkey && /\{\s*n\s*\}/.test(String(T[tkey] || ''))) { try { num = Number(JSON.parse(dp[1]).n); } catch (e) { num = null; } }
      if (num === null && tkey) num = printedNumber(T[tkey]);
      if (num === null) num = printedNumber(k[2]);
    }
    out.set(id, { num: Number.isFinite(num) ? num : null, nav: navText.get(id) || '' });
  }
  return out;
}

const cache = new Map();
function sectionsOf(dir, lang) {
  const key = dir + '\u0000' + lang;
  if (cache.has(key)) return cache.get(key);
  const md = fromMarkdown(dir, lang);
  const out = md && md.size ? md : fromHtml(dir, lang);
  cache.set(key, out);
  return out;
}

module.exports = { sectionsOf, printedNumber, clean };
