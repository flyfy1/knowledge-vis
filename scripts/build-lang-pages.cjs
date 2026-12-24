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
const EN_DIR = 'en';
const {omitted} = require('./lib/publish-omit.cjs');
const HEAD_START = '<!-- lang-url -->', HEAD_END = '<!-- /lang-url -->';
const LINK_START = '<!-- lang-link -->', LINK_END = '<!-- /lang-link -->';
const HTML_LANG = {zh: 'zh-CN', en: 'en'};
const HREFLANG = {zh: 'zh-Hans', en: 'en'};
const HAS_RUNTIME = /\{[a-zA-Z_][\w]*\}/;
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
// Language check on the text a reader sees without JS. English output: at most EN_MAX_HAN Han characters, or at
// most EN_MAX_RATIO of Han + Latin letters (a lesson may quote a Chinese term). Chinese output: at least
// ZH_MIN_RATIO Han (lessons carry formulas, code and English terms; the lowest on 2026-12-09 was 0.55).
// English pages that pass with more than EN_NOTE_HAN Han characters are listed in the result as `residual`.
const EN_MAX_HAN = 40, EN_MAX_RATIO = 0.02, ZH_MIN_RATIO = 0.3, EN_NOTE_HAN = 40;
// A dictionary may lack a few keys in one language without the page being dropped.
const MAX_MISSING = 0.02;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const langOf = html => /^zh/i.test((html.match(/<html\b[^>]*\blang=["']([^"']+)/i) || [])[1] || 'en') ? 'zh' : 'en';
const plain = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const routeOf = rel => '/' + rel.replace(/index\.html$/, '');
const enRoute = route => '/' + EN_DIR + route;

/* ---------- dictionaries ---------- */

const isText = v => typeof v === 'string';
const flat = o => !!o && typeof o === 'object' && !Array.isArray(o);
// {zh: {key: text}, en: {key: text}} from any of the shapes in use, or null.
function shape(o) {
  if (!flat(o)) return null;
  if (flat(o.zh) && flat(o.en)) {
    const pick = side => Object.fromEntries(Object.entries(side).filter(([, v]) => isText(v)));
    const out = {zh: pick(o.zh), en: pick(o.en)};
    return Object.keys(out.zh).length && Object.keys(out.en).length ? out : null;
  }
  const entries = Object.entries(o);
  if (entries.length < 3) return null;
  const out = {zh: {}, en: {}};
  for (const [k, v] of entries) {
    if (Array.isArray(v) && v.length === 2 && v.every(isText)) { out.zh[k] = v[0]; out.en[k] = v[1]; }
    else if (flat(v) && isText(v.zh) && isText(v.en)) { out.zh[k] = v.zh; out.en[k] = v.en; }
  }
  return Object.keys(out.zh).length >= entries.length * 0.8 ? out : null;
}
function flatten(o, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(o)) { if (flat(v)) flatten(v, prefix + k + '.', out); else out[prefix + k] = v; }
  return out;
}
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

/* ---------- rewriting one page ---------- */

// Index just past the element whose open tag ends at `from`; -1 when the markup is not balanced.
function elementEnd(html, tag, from) {
  const re = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'gi');
  re.lastIndex = from;
  let depth = 1, m;
  while ((m = re.exec(html))) {
    if (m[1]) { if (--depth === 0) return m.index; }
    else if (!/\/>$/.test(m[0])) depth++;
  }
  return -1;
}
// Write `strings` into every data-i18n / data-i18n-html element and aria-label; report what could not be written.
function localize(html, strings) {
  const stats = {filled: 0, runtime: 0, missing: []};
  let out = '', last = 0, m;
  const re = /<([a-zA-Z][\w-]*)\b([^<>]*?\bdata-i18n(-html)?="([^"<>]+)"[^<>]*)>/g;
  while ((m = re.exec(html))) {
    const [open, tag, attrs, asHtml, key] = m;
    if (VOID.has(tag.toLowerCase()) || /\/$/.test(attrs)) continue;
    const start = m.index + open.length, end = elementEnd(html, tag, start);
    if (end < 0) continue;
    const value = strings[key];
    if (!isText(value)) { if (html.slice(start, end).trim()) stats.missing.push(key); re.lastIndex = end; continue; }
    if (HAS_RUNTIME.test(value)) { stats.runtime++; re.lastIndex = end; continue; } // live readout: the runtime fills it
    out += html.slice(last, start) + (asHtml ? value : esc(value));
    last = end;
    re.lastIndex = end;
    stats.filled++;
  }
  html = out + html.slice(last);
  html = html.replace(/<([a-zA-Z][\w-]*)\b([^<>]*?)\bdata-i18n-aria="([^"<>]+)"([^<>]*)>/g, (all, tag, a, key, b) => {
    const value = strings[key];
    if (!isText(value) || HAS_RUNTIME.test(value)) return all;
    const strip = s => s.replace(/\s*\baria-label="[^"]*"/, '');
    return '<' + tag + strip(a) + 'data-i18n-aria="' + key + '" aria-label="' + esc(value) + '"' + strip(b) + '>';
  });
  html = html.replace(/<([a-zA-Z][\w-]*)\b([^<>]*?)\bdata-i18n-attr="([a-z-]+):([^"<>]+)"([^<>]*)>/g, (all, tag, a, attr, key, b) => {
    const value = strings[key];
    if (!isText(value) || HAS_RUNTIME.test(value)) return all;
    const strip = s => s.replace(new RegExp('\\s*\\b' + attr + '="[^"]*"'), '');
    return '<' + tag + strip(a) + 'data-i18n-attr="' + attr + ':' + key + '" ' + attr + '="' + esc(value) + '"' + strip(b) + '>';
  });
  return {html, stats};
}
function setTitle(html, text) {
  return html.replace(/(<title\b[^>]*>)[\s\S]*?(<\/title>)/i, (m, a, b) => a + esc(text) + b);
}
// Replace the description with this language's text, or drop a description written in the other language
// (inject-site-meta.cjs then writes the registry description for this <html lang>).
function setDescription(html, text, lang) {
  const tag = html.match(/<meta\b[^>]*\bname=["']description["'][^>]*>\s*/i);
  if (!tag) return text ? html.replace(/(<title\b[^>]*>[\s\S]*?<\/title>)/i, (m, t) => t + '\n<meta name="description" content="' + esc(text) + '">') : html;
  const current = (tag[0].match(/\bcontent=(["'])([\s\S]*?)\1/i) || [])[2] || '';
  const han = (current.match(/[一-鿿]/g) || []).length;
  if (current.trim() && (lang === 'zh') === (han > 0)) return html; // already in this language: keep the page's own
  if (text) return html.replace(tag[0], () => tag[0].replace(/\bcontent=(["'])[\s\S]*?\1/i, () => 'content="' + esc(text) + '"'));
  return html.replace(tag[0], '');
}
// Text a reader sees without JS. Markup tagged with the other language on purpose (lang="…") is not counted.
function visibleText(html, lang) {
  const other = lang === 'zh' ? 'en' : 'zh(?:-[A-Za-z]+)?';
  return html.replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|template|pre|code)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(new RegExp('<([a-z][a-z0-9]*)\\b[^<>]*\\blang="' + other + '"[^<>]*>[^<]*</\\1>', 'gi'), ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
}
function languageCheck(html, lang) {
  const body = (html.match(/<body\b[\s\S]*$/i) || [html])[0];
  const text = visibleText(body, lang) + ' ' + ((html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const han = (text.match(/[一-鿿]/g) || []).length, latin = (text.match(/[A-Za-z]/g) || []).length;
  const ratio = han + latin ? han / (han + latin) : 0;
  const ok = lang === 'en' ? (han <= EN_MAX_HAN || ratio <= EN_MAX_RATIO) : ratio >= ZH_MIN_RATIO;
  return {ok, han, latin, ratio: Math.round(ratio * 1000) / 1000};
}

/* ---------- what every generated page carries ---------- */

// One inline script, first in <head>: pin the language for the page's own script, send the 中 | EN buttons to
// the other URL, and offer the other language once when the browser prefers it. `alt` is the other URL's path.
function clientScript(lang, alt) {
  const hint = lang === 'zh' ? 'This page is available in English' : '本页有中文版';
  const other = lang === 'zh' ? 'en' : 'zh';
  return "<script>(function(){var L='" + lang + "',A='" + alt + "',K='visual-lang-choice';" +
    "try{localStorage.setItem('knowledge-lang',L)}catch(e){}" +
    // A ?lang= parameter (the atlas reads one) would override the pin: drop it from the address, no reload.
    "try{var u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(history.state,'',u.pathname+u.search+u.hash)}}catch(e){}" +
    "function keep(v){try{localStorage.setItem(K,v)}catch(e){}}" +
    "function go(){location.href=A+location.search+location.hash}" +
    "document.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('[data-lang]'):null;if(!b)return;" +
    "var v=b.getAttribute('data-lang');if(v!=='zh'&&v!=='en')return;keep(v);if(v===L)return;e.preventDefault();e.stopImmediatePropagation();go()},true);" +
    "document.addEventListener('DOMContentLoaded',function(){var c=null;try{c=localStorage.getItem(K)}catch(e){return}" +
    "var z=/^zh/i.test(navigator.language||'');if(c||z===(L==='zh')||!document.body)return;" +
    "var p=document.createElement('p');p.className='lang-hint';p.lang='" + HTML_LANG[other] + "';" +
    // Fixed overlay above the floating step bar: showing or closing it moves nothing on the page (no layout shift).
    "p.style.cssText='position:fixed;z-index:2147483000;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));box-sizing:border-box;max-width:calc(100vw - 24px);margin:0;padding:2px 4px 2px 16px;display:flex;align-items:center;white-space:nowrap;border:1px solid #2b3a52;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.45);font:600 14px/1.5 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",sans-serif;background:#14202e;color:#e6edf6';" +
    "var a=document.createElement('a');a.href=A+location.search+location.hash;a.textContent='" + hint + " \\u2192';a.style.cssText='color:#67d7f9;text-underline-offset:3px';" +
    "a.addEventListener('click',function(){keep('" + other + "')});" +
    "var x=document.createElement('button');x.type='button';x.textContent='\\u00d7';x.setAttribute('aria-label','Close');" +
    "x.style.cssText='margin-left:4px;min-width:44px;min-height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer';" +
    "x.addEventListener('click',function(){keep(L);p.remove()});p.appendChild(a);p.appendChild(x);document.body.appendChild(p)})})();</script>";
}
function headBlock(lang, route, canonicalPair) {
  const alt = lang === 'zh' ? enRoute(route) : route;
  let block = HEAD_START + '\n' + clientScript(lang, alt) + '\n';
  // hreflang only on pages that are their own canonical (alternate editions point at the original lesson).
  if (canonicalPair) {
    block += '<link rel="alternate" hreflang="' + HREFLANG.zh + '" href="' + ORIGIN + route + '">\n' +
      '<link rel="alternate" hreflang="' + HREFLANG.en + '" href="' + ORIGIN + enRoute(route) + '">\n' +
      '<link rel="alternate" hreflang="x-default" href="' + ORIGIN + enRoute(route) + '">\n';
  }
  return block + HEAD_END + '\n';
}
// The language switch as a plain link, for readers without JS and for crawlers.
function linkBlock(lang, route) {
  const to = lang === 'zh' ? 'en' : 'zh';
  const href = to === 'en' ? enRoute(route) : route;
  const text = to === 'en' ? 'English version of this page' : '本页的中文版';
  return LINK_START + '\n<p class="lang-link" style="box-sizing:border-box;max-width:960px;margin:32px auto 0;padding:0 16px;text-align:center;font:14px/1.5 -apple-system,BlinkMacSystemFont,&quot;Segoe UI&quot;,&quot;PingFang SC&quot;,sans-serif">' +
    '<a href="' + href + '" hreflang="' + HREFLANG[to] + '" lang="' + HTML_LANG[to] + '" style="display:inline-flex;align-items:center;min-height:44px;color:inherit;text-underline-offset:3px">' + text + '</a></p>\n' + LINK_END + '\n';
}
function stripBlock(html, start, end) {
  const i = html.indexOf(start); if (i < 0) return html;
  const j = html.indexOf(end, i); if (j < 0) throw new Error('Unterminated ' + start);
  return html.slice(0, i) + html.slice(j + end.length).replace(/^\n/, '');
}
function finish(html, lang, route, canonicalPair) {
  html = stripBlock(stripBlock(html, HEAD_START, HEAD_END), LINK_START, LINK_END);
  html = html.replace(/<html\b[^>]*>/i, tag => {
    tag = tag.replace(/\s*\bdata-lang-url="[^"]*"/, '');
    tag = /\blang=/.test(tag) ? tag.replace(/\blang=(["'])[^"']*\1/, 'lang="' + HTML_LANG[lang] + '"') : tag.replace(/^<html/i, '<html lang="' + HTML_LANG[lang] + '"');
    return tag.replace(/>$/, ' data-lang-url="' + lang + '">');
  });
  // The GA tag was injected before this step with the page's root path: the English page reports its own URL.
  if (lang === 'en') html = html.replace(/(<script\b[^>]*\bsrc="\/google-analytics\.js[^"]*"[^>]*\bdata-page=")(\/[^"]*")/g, (m, a, b) => a + '/' + EN_DIR + b);
  // Root-absolute links to the home page ("back to the index" on some lessons) would drop an English reader on the
  // Chinese home. A link that names its language (hreflang) is a language switch and stays as it is.
  if (lang === 'en') html = html.replace(/<a\b[^>]*>/gi, tag => /\bhreflang=/i.test(tag) ? tag : tag.replace(/(\shref=(["']))\/(?=[#?"'])/i, '$1/' + EN_DIR + '/'));
  const head = html.match(/<head\b[^>]*>/i);
  if (!head) throw new Error('No <head>: ' + route);
  html = html.replace(head[0], () => head[0] + '\n' + headBlock(lang, route, canonicalPair));
  const at = html.search(/<\/body\s*>(?![\s\S]*<\/body\s*>)/i);
  if (at >= 0) html = html.slice(0, at) + linkBlock(lang, route) + html.slice(at);
  return html;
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
const two = v => (v && typeof v === 'object') ? {zh: v.zh || v.en || '', en: v.en || v.zh || ''} : {zh: String(v || ''), en: String(v || '')};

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
      const total = (html.match(/\bdata-i18n(?:-html)?="/g) || []).length;
      if (!total) { result.single.push({route, reason: 'no data-i18n elements'}); continue; }
      const canonical = reg.canonical.get(route) || route;
      const pg = reg.byRoute.get(canonical);
      const made = {};
      let reason = '', residual = 0;
      for (const lang of ['zh', 'en']) {
        const strings = dict[lang];
        let {html: text, stats} = localize(html, strings);
        if (stats.missing.length > Math.max(1, total * MAX_MISSING)) { reason = lang + ': ' + stats.missing.length + ' of ' + total + ' elements have no ' + lang + ' text (' + stats.missing.slice(0, 3).join(', ') + ')'; break; }
        // A page that borrows another page's dictionary says its own <title> in data-doc-title-zh/en on <html>
        // (investment/atlas/ loads the main atlas's app.js, whose docTitle is the main map's).
        const own = (html.match(new RegExp('<html\\b[^>]*\\bdata-doc-title-' + lang + '="([^"]*)"', 'i')) || [])[1];
        const title = own || strings.docTitle || strings['doc.title'] || (pg ? two(pg.title)[lang] : '');
        if (title) text = setTitle(text, title);
        // Description: the page's own, else the registry's. inject-site-meta.cjs fills LeetCode lessons from
        // problems.config.js. A page that none of these describe (the home page) uses its intro line.
        let desc = strings['doc.desc'] || strings['meta.desc'] || (pg ? two(pg.desc)[lang] : '') || '';
        if (!desc && !pg && !/^\/leetcode\/\d+\/$/.test(route)) desc = plain(strings.intro || strings.tagline || strings.lede || '');
        text = setDescription(text, desc, lang);
        const check = languageCheck(text, lang);
        if (!check.ok) { reason = lang + ': language check failed (Han ' + check.han + ', Latin ' + check.latin + ', ratio ' + check.ratio + ')'; break; }
        if (lang === 'en' && check.han > EN_NOTE_HAN) residual = check.han;
        made[lang] = finish(text, lang, route, canonical === route);
      }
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
