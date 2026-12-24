#!/usr/bin/env node
/* Publication step (specs/site-meta.md "One URL per language"): give every page one URL per language.
   Runs on the disposable publication package, never on source pages, after inject-google-analytics.cjs and
   before inject-seo.cjs in deploy-pi.py and the Pages workflow.

   Before this step a page is one URL whose own script rewrites it into Chinese or English from
   localStorage['knowledge-lang'] or navigator.language. After it, for every page whose dictionary can be read:
     /<path>      Chinese  (<html lang="zh-CN" data-lang-url="zh">)
     /en/<path>   English  (<html lang="en" data-lang-url="en">)
   Each file has the static text (data-i18n, data-i18n-html, aria-labels, <title>, description) of its language,
   written from the page's own dictionary. Nothing in a page directory is edited.
   - The language is pinned by the URL: the first script in <head> writes knowledge-lang, so the page's own script
     renders this URL's language whatever the reader stored earlier or the browser prefers.
   - The 中 | EN buttons go to the other URL; a plain link to it is in the markup for readers without JS.
   - A reader whose browser prefers the other language sees one dismissible link to it. Never a redirect.
   - /en/ holds only the generated HTML; every other file is a relative symlink into the root tree, so relative
     URLs keep working and stay inside /en/.
   A page stays as it was (one URL, both languages at runtime, no hreflang) when its dictionary cannot be read or
   either output fails the language check. Those pages are listed in the result; nothing half-translated ships.
   Optional --report <file>: write the full result as JSON. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ORIGIN = 'https://knowledge.integ.life';
const {omitted} = require('./lib/publish-omit.cjs');
const P = require('./lib/publish-page.cjs');
const {EN_DIR, isText, flat, shape, flatten, routeOf, enRoute, languagePages, localize, languageCheck, finish} = P;
const {LANG_HREF: HREFLANG, HTML_LANG, LANG_HEAD_START: HEAD_START, LANG_HEAD_END: HEAD_END, LINK_START, LINK_END} = P;
/* ---------- dictionaries ---------- */

// Run copy files (they only assign data) in an empty sandbox and collect every dictionary-shaped value.
function runFiles(files) {
  const win = {};
  const noop = () => {};
  const sandbox = {window: win, self: win, globalThis: win, __out: {}, module: {exports: {}},
    navigator: {language: 'en'}, localStorage: {getItem: () => null, setItem: noop},
    document: {documentElement: {}, querySelectorAll: () => [], querySelector: () => null, addEventListener: noop}};
  const found = [];
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    const names = [...source.matchAll(/^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/gm)].map(m => m[1]);
    try {
      vm.runInNewContext(source + '\n;' + names.map(n => 'try{__out[' + JSON.stringify(n) + ']=' + n + '}catch(_){}').join(';'), sandbox, {filename: file, timeout: 2000});
    } catch (_) { /* not a pure data file */ }
  }
  for (const o of [...Object.values(win), ...Object.values(sandbox.__out), ...Object.values(sandbox.module.exports || {})]) { const d = shape(o); if (d) found.push(d); }
  // Two globals, one per language, with nested groups: window.COPY_ZH / window.COPY_EN, keys read as "hero.title".
  for (const [name, zh] of Object.entries(win)) {
    const m = name.match(/^(.*?)zh$/i), en = m && Object.entries(win).find(([n]) => n.toLowerCase() === (m[1] + 'en').toLowerCase());
    if (!m || !en || !flat(zh) || !flat(en[1])) continue;
    const d = shape({zh: flatten(zh), en: flatten(en[1])});
    if (d) found.push(d);
  }
  return found;
}
// End index (exclusive) of the object literal that starts at source[start] === '{', or -1.
function literalEnd(source, start) {
  let depth = 0;
  for (let i = start; i < source.length; i++) {
    const c = source[i];
    if (c === '"' || c === "'" || c === '`') {
      for (i++; i < source.length && source[i] !== c; i++) if (source[i] === '\\') i++;
    } else if (c === '/' && source[i + 1] === '/') { i = source.indexOf('\n', i); if (i < 0) return -1; }
    else if (c === '/' && source[i + 1] === '*') { i = source.indexOf('*/', i); if (i < 0) return -1; i++; }
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i + 1;
  }
  return -1;
}
// Dictionaries written as a literal inside a larger script (inline <script>, app.js): `const STR = {…}` or
// `LeetCodeLocale({…})`. A literal that needs runtime values does not evaluate and is skipped.
function literalDicts(source) {
  const found = [];
  const re = /(?:(?:const|let|var)\s+[A-Za-z_$][\w$]*\s*=|[A-Za-z_$][\w$.]*\()\s*\{/g;
  let m;
  while ((m = re.exec(source))) {
    const start = m.index + m[0].length - 1, end = literalEnd(source, start);
    if (end < 0 || end - start < 200) continue;
    const text = source.slice(start, end);
    if (!/\bzh\b/.test(text) && !/\[\s*["'`]/.test(text)) continue;
    try { const d = shape(vm.runInNewContext('(' + text + ')', {}, {timeout: 1000})); if (d) found.push(d); } catch (_) { /* refers to runtime values */ }
    re.lastIndex = end;
  }
  return found;
}
function loadDict(dir, html, root) {
  const found = [];
  const has = name => fs.existsSync(path.join(dir, name));
  const files = ['copy.js', 'copy.zh.js', 'copy.en.js', 'i18n.js'].filter(has).map(name => path.join(dir, name));
  if (files.length) found.push(...runFiles(files));
  if (!found.length) {
    for (const m of html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) if (m[1].length > 400) found.push(...literalDicts(m[1]));
    for (const m of html.matchAll(/<script\b[^>]*\bsrc=["']([^"'?#]+)[^"']*["']/gi)) {
      // A page may keep its strings in a script of another folder: investment/atlas/ loads the main atlas's
      // app.js, whose STR table is its dictionary. Such a path is read as long as it stays inside the tree
      // (the same guard readsPin uses); before 2026-12-24 any "../" was skipped, which left that page without
      // an English URL.
      if (/^(?:[a-z]+:)?\/\//i.test(m[1])) continue;
      const file = m[1].startsWith('/') ? path.join(root, m[1]) : path.resolve(dir, m[1]);
      if (root && !file.startsWith(root + path.sep)) continue;
      if (fs.existsSync(file) && fs.statSync(file).size < 2e6) found.push(...literalDicts(fs.readFileSync(file, 'utf8')));
    }
  }
  if (!found.length) return null;
  const out = {zh: {}, en: {}};
  for (const d of found) for (const l of ['zh', 'en']) for (const [k, v] of Object.entries(d[l])) if (!(k in out[l])) out[l][k] = v;
  return out;
}

// True when the page (an inline script, or a script file it loads from this site) reads knowledge-lang.
const PIN_CACHE = new Map();
function readsPin(root, dir, html) {
  if (html.includes('knowledge-lang')) return true;
  for (const m of html.matchAll(/<script\b[^>]*\bsrc=["']([^"'?#]+)[^"']*["']/gi)) {
    if (/^(?:[a-z]+:)?\/\//i.test(m[1])) continue;
    const file = m[1].startsWith('/') ? path.join(root, m[1]) : path.resolve(dir, m[1]);
    if (!file.startsWith(root + path.sep)) continue;
    if (!PIN_CACHE.has(file)) PIN_CACHE.set(file, fs.existsSync(file) && fs.statSync(file).size < 4e6 && fs.readFileSync(file, 'utf8').includes('knowledge-lang'));
    if (PIN_CACHE.get(file)) return true;
  }
  return false;
}

/* ---------- the package ---------- */

function registry(root) {
  const file = path.join(root, 'site-registry.json');
  const byRoute = new Map(), canonical = new Map();
  if (!fs.existsSync(file)) return {byRoute, canonical};
  for (const pg of Object.values(JSON.parse(fs.readFileSync(file, 'utf8')).pages || {})) {
    if (pg.status !== 'live' || !pg.path) continue;
    const route = '/' + pg.path.replace(/^\/+/, '');
    byRoute.set(route, pg);
    canonical.set(route, route);
    for (const rel of [pg.href, ...Object.values(pg.editions || {})]) if (rel && /\/$/.test(rel)) canonical.set('/' + rel.replace(/^\/+/, ''), route);
  }
  return {byRoute, canonical};
}

function build(root) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  if (fs.existsSync(path.join(root, EN_DIR))) throw new Error('/' + EN_DIR + '/ already exists in the package; this step runs once on a fresh export.');
  const reg = registry(root);
  const result = {pages: 0, paired: [], single: [], residual: []};
  const outputs = []; // {rel, zh, en}
  const redirects = []; // meta-refresh pages: one file for both languages (their targets are relative)

  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (omitted(root, dir, entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(file); continue; }
      if (!entry.isFile() || !entry.name.endsWith('.html') || entry.name === 'layout.html' || entry.name === '404.html') continue;
      const html = fs.readFileSync(file, 'utf8');
      if (!/<head\b/i.test(html) || html.includes('{{title}}')) continue;
      const rel = path.relative(root, file).split(path.sep).join('/');
      if (/<meta\b[^>]*http-equiv=["']refresh["']/i.test(html)) { redirects.push(rel); continue; }
      if (/<meta\b[^>]*name=["']robots["'][^>]*noindex/i.test(html)) continue;
      if (!/^[a-zA-Z0-9/_\.\-]+$/.test(rel)) throw new Error('Unsupported public path: ' + rel);
      const route = routeOf(rel);
      result.pages++;
      const dict = loadDict(dir, html, root);
      if (!dict) { result.single.push({route, reason: 'no dictionary found'}); continue; }
      // The pin works through localStorage['knowledge-lang']; a page whose scripts never read it would keep
      // following the browser language on both URLs.
      if (!readsPin(root, dir, html)) { result.single.push({route, reason: 'its scripts do not read knowledge-lang'}); continue; }
      const canonical = reg.canonical.get(route) || route;
      const {made, reason, residual} = languagePages(html, dict, {route, canonicalPair: canonical === route, pg: reg.byRoute.get(canonical)});
      if (reason) { result.single.push({route, reason}); continue; }
      outputs.push({rel, zh: made.zh, en: made.en});
      result.paired.push(route);
      if (residual) result.residual.push({route: enRoute(route), han: residual});
    }
  })(root);

  // Write: Chinese in place, English under /en/.
  const realDirs = new Set(['']);
  for (const o of outputs) {
    fs.writeFileSync(path.join(root, o.rel), o.zh);
    const target = path.join(root, EN_DIR, o.rel);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, o.en);
    for (let d = path.posix.dirname(o.rel); d !== '.'; d = path.posix.dirname(d)) realDirs.add(d);
  }
  // A page that became a redirect keeps a real directory under /en/ holding a link to the redirect page: the live
  // server still has the old page's real directory there, and rsync without --delete cannot replace a directory
  // with a symlink.
  for (const rel of redirects) for (let d = path.posix.dirname(rel); d !== '.'; d = path.posix.dirname(d)) realDirs.add(d);
  // Everything else under /en/ is a relative symlink to the same path in the root tree.
  let links = 0;
  (function mirror(rel) {
    const from = path.join(root, rel), to = path.join(root, EN_DIR, rel);
    fs.mkdirSync(to, {recursive: true}); // a redirect page's directory holds no generated page
    for (const entry of fs.readdirSync(from, {withFileTypes: true})) {
      if ((rel === '' && entry.name === EN_DIR) || omitted(root, from, entry.name) || /\.(md|cjs|sh)$/.test(entry.name)) continue; // solution.py stays: lessons link to it
      const child = rel ? rel + '/' + entry.name : entry.name;
      const target = path.join(to, entry.name);
      if (entry.isDirectory() && realDirs.has(child)) { mirror(child); continue; }
      if (fs.existsSync(target)) continue; // a generated page
      fs.symlinkSync(path.relative(to, path.join(from, entry.name)), target);
      links++;
    }
  })('');
  result.symlinks = links;
  result.paired.sort();
  result.single.sort((a, b) => a.route < b.route ? -1 : 1);
  return result;
}

module.exports = {build, loadDict, localize, languageCheck, finish, EN_DIR, HREFLANG, HTML_LANG, HEAD_START, HEAD_END, LINK_START, LINK_END};
if (require.main === module) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--report');
  const report = i >= 0 ? args.splice(i, 2)[1] : '';
  if (args.length !== 1) throw new Error('Usage: node scripts/build-lang-pages.cjs <exported-site-directory> [--report <file.json>]');
  const r = build(args[0]);
  if (report) fs.writeFileSync(report, JSON.stringify(r, null, 1));
  const reasons = {};
  for (const s of r.single) { const k = s.reason.replace(/\d+/g, 'N').replace(/\(.*$/, '').trim(); reasons[k] = (reasons[k] || 0) + 1; }
  console.log(JSON.stringify({pages: r.pages, paired: r.paired.length, single: r.single.map(s => s.route), singleReasons: reasons, residual: r.residual, symlinks: r.symlinks}));
}
