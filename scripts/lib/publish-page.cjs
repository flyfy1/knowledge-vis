'use strict';
/* What publication does to one page, as functions from text to text: no files, clock, random numbers, locale or network.
   The scripts in scripts/ (publish-site-name, inject-google-analytics, build-lang-pages, inject-seo, inject-site-meta,
   inject-family-bar, inject-offline) walk the package, look things up and call these; the page renderer
   (scripts/lib/render.cjs) calls the same functions in the same order. Anything a page needs from another file comes in
   as an argument. */
const ORIGIN = 'https://knowledge.integ.life';

/* ───────── shared ───────── */
const EN_DIR = 'en';
const LANG_HEAD_START = '<!-- lang-url -->', LANG_HEAD_END = '<!-- /lang-url -->';
const LINK_START = '<!-- lang-link -->', LINK_END = '<!-- /lang-link -->';
const HTML_LANG = {zh: 'zh-CN', en: 'en'};
const LANG_HREF = {zh: 'zh-Hans', en: 'en'};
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
function escAttr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function unesc(s) { return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'); }
function stripBlock(html, start, end) {
  const i = html.indexOf(start); if (i < 0) return html;
  const j = html.indexOf(end, i); if (j < 0) throw new Error('Unterminated ' + start);
  return html.slice(0, i) + html.slice(j + end.length).replace(/^\n/, '');
}
const two = v => (v && typeof v === 'object') ? {zh: v.zh || v.en || '', en: v.en || v.zh || ''} : {zh: String(v || ''), en: String(v || '')};
// 'zh' / 'en' on a page that build-lang-pages.cjs gave one URL per language, '' on a page that still switches at runtime.
const urlLang = html => (html.match(/<html\b[^>]*\bdata-lang-url="(zh|en)"/i) || [])[1] || '';

/* ───────── 1 site name (publish-site-name.cjs) ───────── */
const RULES = [
  [/(?<!LeetCode )知识索引/g, '知识图谱'],
  [/(?<!LeetCode )Knowledge [Ii]ndex/g, 'Knowledge Graph'],
];

function rename(text) {
  let out = text;
  for (const [re, to] of RULES) out = out.replace(re, to);
  return out;
}

/* ───────── 2 analytics (inject-google-analytics.cjs) ───────── */
const TAG = /<script\b[^>]*\bsrc=["'][^"']*\/google-analytics\.js(?:\?[^"']*)?["'][^>]*>\s*<\/script>\s*/gi;
// The tag of one page; null for a page that gets none.
function analytics(html, relative, version) {
  // Redirect-only documents do not represent an additional page view.
  if (!/<head\b/i.test(html) || /<meta\b[^>]*http-equiv=["']refresh["']/i.test(html)) return null;
  if (!/^[a-zA-Z0-9/_\.\-]+$/.test(relative)) throw new Error('Unsupported public path: ' + relative);
  const route = '/' + relative.replace(/index\.html$/, '');
  const tag = '<script defer src="/google-analytics.js?v=' + version + '" data-page="' + route + '"></script>\n';
  html = html.replace(TAG, '').replace(/<\/head\s*>/i, tag + '</head>');
  if (!html.includes(tag)) throw new Error('Missing head end: ' + relative);
  return html;
}

/* ───────── 3 one URL per language (build-lang-pages.cjs) ───────── */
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
    // a label with a live number is left to the page's script, unless the file already holds it, in the default language
    if (!isText(value) || (HAS_RUNTIME.test(value) && !/\baria-label="[^"]*\{/.test(all))) return all;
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
  let block = LANG_HEAD_START + '\n' + clientScript(lang, alt) + '\n';
  // hreflang only on pages that are their own canonical (alternate editions point at the original lesson).
  if (canonicalPair) {
    block += '<link rel="alternate" hreflang="' + LANG_HREF.zh + '" href="' + ORIGIN + route + '">\n' +
      '<link rel="alternate" hreflang="' + LANG_HREF.en + '" href="' + ORIGIN + enRoute(route) + '">\n' +
      '<link rel="alternate" hreflang="x-default" href="' + ORIGIN + enRoute(route) + '">\n';
  }
  return block + LANG_HEAD_END + '\n';
}
// The language switch as a plain link, for readers without JS and for crawlers.
function linkBlock(lang, route) {
  const to = lang === 'zh' ? 'en' : 'zh';
  const href = to === 'en' ? enRoute(route) : route;
  const text = to === 'en' ? 'English version of this page' : '本页的中文版';
  return LINK_START + '\n<p class="lang-link" style="box-sizing:border-box;max-width:960px;margin:32px auto 0;padding:0 16px;text-align:center;font:14px/1.5 -apple-system,BlinkMacSystemFont,&quot;Segoe UI&quot;,&quot;PingFang SC&quot;,sans-serif">' +
    '<a href="' + href + '" hreflang="' + LANG_HREF[to] + '" lang="' + HTML_LANG[to] + '" style="display:inline-flex;align-items:center;min-height:44px;color:inherit;text-underline-offset:3px">' + text + '</a></p>\n' + LINK_END + '\n';
}
function finish(html, lang, route, canonicalPair) {
  html = stripBlock(stripBlock(html, LANG_HEAD_START, LANG_HEAD_END), LINK_START, LINK_END);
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
// One page in both languages from its dictionary {zh, en}: {made: {zh, en}, reason, residual}. A reason means the page keeps
// one URL. pg: its registry row, canonicalPair: whether it is its own canonical. langs: only these languages are made.
function languagePages(html, dict, {route, canonicalPair, pg}, langs = ['zh', 'en']) {
  const total = (html.match(/\bdata-i18n(?:-html)?="/g) || []).length;
  if (!total) return {made: {}, reason: 'no data-i18n elements', residual: 0};
  const made = {};
  let reason = '', residual = 0;
  for (const lang of langs) {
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
    made[lang] = finish(text, lang, route, canonicalPair);
  }
  return {made, reason, residual};
}

/* ───────── 4 search engines (inject-seo.cjs) ───────── */
const SITE = 'Knowledge Graph', SITE_ZH = '知识图谱';
const LD_START = '<!-- seo-ld -->', LD_END = '<!-- /seo-ld -->';
const LD_LANG = {zh: 'zh-CN', en: 'en'};
const jsonLd = obj => '<script type="application/ld+json">' + JSON.stringify(obj).replace(/</g, '\\u003c') + '</script>';
function setTitleOrAdd(html, text) {
  if (!/<title\b[^>]*>[\s\S]*?<\/title>/i.test(html)) return html.replace(/<\/head\s*>/i, () => '<title>' + escAttr(text) + '</title>\n</head>');
  return html.replace(/(<title\b[^>]*>)[\s\S]*?(<\/title>)/i, (m, a, b) => a + escAttr(text) + b);
}
// Replacements below use functions: registry text may contain $1, $& etc.
// Fill the first <h1> only when it is literally empty; one with child markup is left alone and reported.
function fillH1(html, text, stats, route) {
  const m = html.match(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/i);
  if (!m) { stats.noH1.push(route); return html; }
  if (m[2].trim()) {
    if (!m[2].replace(/<[^>]*>/g, '').trim()) stats.h1Markup.push(route);
    return html;
  }
  stats.h1Filled++;
  return html.replace(m[0], () => '<h1' + m[1] + '>' + escAttr(text) + '</h1>');
}
function addLd(html, objs) {
  html = stripBlock(html, LD_START, LD_END);
  if (!objs.length) return html;
  return html.replace(/<\/head\s*>/i, () => LD_START + '\n' + objs.map(jsonLd).join('\n') + '\n' + LD_END + '\n</head>');
}
const crumbs = items => ({'@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({'@type': 'ListItem', position: i + 1, name, item}))});
// A registered page at its canonical path: <h1>, Article and BreadcrumbList. tree: '' or 'en/'; home: the URL of that tree's home;
// modified: date of the latest commit in its folder.
function searchData(html, {tree, path: p, pg, cat, modified, home}, stats = {noH1: [], h1Markup: [], h1Filled: 0}) {
  const lang = langOf(html), title = two(pg.title), desc = two(pg.desc);
  html = fillH1(html, title[lang], stats, '/' + tree + p);
  if (pg.kind === 'essay' || pg.kind === 'lesson') {
    const url = ORIGIN + '/' + tree + p;
    const article = {'@context': 'https://schema.org', '@type': pg.kind === 'essay' ? 'Article' : ['Article', 'LearningResource'], headline: title[lang].slice(0, 110),
      description: desc[lang] || undefined, inLanguage: lang === 'zh' ? 'zh-CN' : 'en', url, mainEntityOfPage: url,
      image: ORIGIN + '/og-image.png?v=kg-261210', datePublished: pg.created || undefined,
      dateModified: modified && (!pg.created || modified >= pg.created) ? modified : undefined,
      author: {'@type': 'Organization', name: SITE, url: ORIGIN + '/'},
      publisher: {'@type': 'Organization', name: 'Integ Life', url: 'https://integ.life/'},
      isPartOf: {'@type': 'WebSite', name: SITE, url: home}};
    if (pg.kind === 'lesson') { article.learningResourceType = 'Interactive lesson'; article.isAccessibleForFree = true; }
    html = addLd(html, [article, crumbs([[SITE, home],
      ...(cat ? [[cat.name[lang], home + '?category=' + encodeURIComponent(cat.id)]] : []), [title[lang], url]])]);
  }
  return html;
}

/* ───────── 5 head tags and footer (inject-site-meta.cjs) ───────── */
// ?v= busts Cloudflare's 4 h cache of the card and social scrapers' caches; bump it whenever og-image.png changes.
const OG_IMAGE = {url: ORIGIN + '/og-image.png?v=kg-261210', width: 1200, height: 630};
const META_START = '<!-- site-meta -->', META_END = '<!-- /site-meta -->';
const FOOT_START = '<!-- site-sisters -->', FOOT_END = '<!-- /site-sisters -->';
const ICONS = '<link rel="icon" href="/favicon.ico" sizes="32x32">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n';
// Cross-site footer on explainer pages. Only the lab link carries ?from=visual (common brief).
// Both languages are in the markup; CSS shows the one matching <html lang>, which the pages' own toggles update.
const SISTERS = [
  {url: 'https://lab.integ.life/?from=visual', en: 'Lab: new experiments', zh: '实验室：新玩意儿'},
  {url: 'https://elements.integ.life/', en: 'Elements: hear the periodic table', zh: '元素周期表：点一下听读音'},
  {url: 'https://tools.integ.life/', en: 'Tools: quick browser utilities', zh: '在线小工具'},
  {url: 'https://games.integ.life/', en: 'Games & tiny toys', zh: '小游戏和解压玩具'},
];
const FOOTER = FOOT_START + '\n<footer class="integ-sisters" aria-label="Integ Life">' +
  '<style>.integ-sisters{box-sizing:border-box;max-width:960px;margin:48px auto 0;padding:14px 16px calc(84px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(128,128,128,.3);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;text-align:center;opacity:.85;clear:both}' +
  '.integ-sisters p{margin:0 0 4px;font-size:13px;opacity:.8}.integ-sisters ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:0 8px}' +
  '.integ-sisters a{display:inline-flex;align-items:center;min-height:44px;padding:0 8px;color:inherit;text-decoration:underline;text-underline-offset:3px}' +
  'html[lang^="zh"] .integ-sisters [lang="en"],html:not([lang^="zh"]) .integ-sisters [lang="zh-CN"]{display:none}</style>' +
  '<p><span lang="en">More from Integ Life</span><span lang="zh-CN">Integ Life 的其他作品</span></p><ul>' +
  SISTERS.map(s => '<li><a href="' + s.url + '"><span lang="en">' + s.en + '</span><span lang="zh-CN">' + s.zh + '</span></a></li>').join('') +
  '</ul></footer>\n' + FOOT_END + '\n';
// A page with one URL per language (build-lang-pages.cjs, <html data-lang-url>) gets the footer in its language only.
const footerFor = only => !only ? FOOTER : FOOTER
  .replace(only === 'en' ? /<span lang="zh-CN">[^<]*<\/span>/g : /<span lang="en">[^<]*<\/span>/g, '')
  .replace(/html\[lang\^="zh"\] \.integ-sisters \[lang="en"\],html:not\(\[lang\^="zh"\]\) \.integ-sisters \[lang="zh-CN"\]\{display:none\}/, '');
// Icons, canonical, description, Open Graph and the footer. reg: {canonical, desc, footer} of a registered page;
// hasEnglish(route): whether /en<route> is a page of its own.
function siteMeta(html, {relative, reg, leetcode, hasEnglish}, stats = {meta: 0, described: 0, undescribed: [], footers: 0}) {
  const route = '/' + relative.replace(/index\.html$/, '');
  html = stripBlock(stripBlock(html, META_START, META_END), FOOT_START, FOOT_END);
  // Placeholder icons (href="data:...") only silenced the /favicon.ico request; replace them.
  html = html.replace(/<link\b[^>]*\brel=["'](?:shortcut )?icon["'][^>]*\bhref=["']data:[^"']*["'][^>]*>\s*/gi, '');
  const hasIcon = /<link\b[^>]*\brel=["'](?:shortcut )?icon["']/i.test(html);
  let head = hasIcon ? '' : ICONS;
  const template = /(^|\/)(layout|404)\.html$/.test(relative) || html.includes('{{title}}');
  const noindex = /<meta\b[^>]*name=["']robots["'][^>]*noindex/i.test(html);
  // English tree (build-lang-pages.cjs): /en/<path> is registered as <path>; its canonical stays inside /en/
  // when the canonical page has an English version of its own.
  const inEn = route.startsWith('/en/'), site = inEn ? route.slice(3) : route;
  const only = (html.match(/<html\b[^>]*\bdata-lang-url="(zh|en)"/i) || [])[1] || '';
  if (!template && !noindex) {
    const lang = ((html.match(/<html\b[^>]*\blang=["']([^"']+)/i) || [])[1] || 'en');
    const title = unesc(((html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || '').trim()) || (/^zh/i.test(lang) ? '知识图谱' : 'Knowledge Graph');
    const descTag = html.match(/<meta\b[^>]*\bname=["']description["'][^>]*>/i);
    let desc = descTag ? unesc(((descTag[0].match(/\bcontent=["']([^"']*)["']/i) || [])[1] || '').trim()) : '';
    const source = reg ? reg.desc : leetcode;
    if (!desc && source) {
      desc = (/^zh/i.test(lang) ? source.zh || source.en : source.en || source.zh) || '';
      if (desc && descTag) html = html.replace(descTag[0], descTag[0].replace(/\bcontent=["'][^"']*["']/i, 'content="' + escAttr(desc) + '"'));
      else if (desc) head += '<meta name="description" content="' + escAttr(desc) + '">\n';
    }
    if (desc) stats.described++; else stats.undescribed.push(route);
    const target = reg ? reg.canonical : site;
    const url = ORIGIN + (inEn && hasEnglish(target) ? '/en' + target : target);
    if (!/<link\b[^>]*\brel=["']canonical["']/i.test(html)) head += '<link rel="canonical" href="' + escAttr(url) + '">\n';
    if (!/<meta\b[^>]*property=["']og:/i.test(html)) {
      const tags = [['og:type', reg ? 'article' : 'website'], ['og:site_name', /^zh/i.test(lang) ? '知识图谱 · Knowledge Graph' : 'Knowledge Graph'], ['og:title', title], ['og:url', url]];
      if (desc) tags.push(['og:description', desc]);
      tags.push(['og:image', OG_IMAGE.url], ['og:image:width', OG_IMAGE.width], ['og:image:height', OG_IMAGE.height]);
      head += tags.map(([k, v]) => '<meta property="' + k + '" content="' + escAttr(v) + '">\n').join('');
      const tw = [['twitter:card', 'summary_large_image'], ['twitter:title', title]];
      if (desc) tw.push(['twitter:description', desc]);
      tw.push(['twitter:image', OG_IMAGE.url]);
      head += tw.map(([k, v]) => '<meta name="' + k + '" content="' + escAttr(v) + '">\n').join('');
    }
    stats.meta++;
  }
  if (head) {
    html = html.replace(/<\/head\s*>/i, META_START + '\n' + head + META_END + '\n</head>');
    if (!html.includes(META_START)) throw new Error('Missing head end: ' + relative);
  }
  if (reg && reg.footer && !template && !noindex && /<\/body\s*>/i.test(html)) {
    const at = html.search(/<\/body\s*>(?![\s\S]*<\/body\s*>)/i);
    html = html.slice(0, at) + footerFor(only) + html.slice(at);
    stats.footers++;
  }
  return html;
}

/* ───────── 6 family bar (inject-family-bar.cjs) ───────── */
const UI = '/vendor/integ-ui-0.8.2/';
// Bump when family-bar.js or family-bar.css change (Cloudflare caches JS/CSS for 4 h, HTML not at all).
const FAMILY_BAR_VERSION = 'fb-ae80713c18';
const BAR_HEAD_START = '<!-- family-bar -->', BAR_HEAD_END = '<!-- /family-bar -->';
const BODY_START = '<!-- family-bar-el -->', BODY_END = '<!-- /family-bar-el -->';
const BAR_HEAD = BAR_HEAD_START + '\n<link rel="stylesheet" href="' + UI + 'styles.css">\n<link rel="stylesheet" href="/family-bar.css?v=' + FAMILY_BAR_VERSION + '">\n' +
  '<link rel="modulepreload" href="' + UI + 'static.js">\n<script type="module" src="/family-bar.js?v=' + FAMILY_BAR_VERSION + '"></script>\n' + BAR_HEAD_END + '\n';
// Routes (without the /en prefix) whose page is a full-screen canvas: two floating pills instead of the bar.
// (The atlas, the galaxy and the investment atlas scroll like any page: they get the normal bar.)
const FLOATING = new Set(['/demos/fable-flight/']);
function barElement(route) {
  const en = route.startsWith('/en/');
  const site = en ? route.slice(3) : route;
  const lang = en ? 'en' : 'zh';
  return BODY_START + '<integ-family-bar product="knowledge" name="' + (en ? 'Knowledge Graph' : '知识图谱') + '" home-href="' + (en ? '/en/' : '/') +
    '" locale="' + lang + '" appearance="none"' + (FLOATING.has(site) ? ' variant="floating"' : '') + '></integ-family-bar>' + BODY_END;
}
function familyBarEligible(relative, html) {
  if (/(^|\/)figures\//.test(relative) || /(^|\/)layout\.html$/.test(relative) || html.includes('{{title}}')) return false;
  if (!/<head\b/i.test(html) || !/<body\b[^>]*>/i.test(html)) return false;
  return !/<meta\b[^>]*http-equiv=["']refresh["']/i.test(html);
}
function familyBar(html, relative) {
  html = stripBlock(stripBlock(html, BAR_HEAD_START, BAR_HEAD_END), BODY_START, BODY_END);
  if (!familyBarEligible(relative, html)) return null;
  const route = '/' + relative.replace(/index\.html$/, '');
  html = html.replace(/<\/head\s*>/i, () => BAR_HEAD + '</head>');
  html = html.replace(/<body\b[^>]*>/i, tag => tag + barElement(route));
  if (!html.includes(BAR_HEAD_START) || !html.includes(BODY_START)) throw new Error('Could not place the family bar: ' + relative);
  return html;
}

/* ───────── 7 offline block (inject-offline.cjs) ───────── */
const OFFLINE_START = '<!-- offline -->', OFFLINE_END = '<!-- /offline -->';
// Registers the worker on top-level https (or localhost) pages only; posts this page's URL and resources
// so the worker can keep them even though this first load was not yet controlled by it.
const LOADER = "<script>(function(){var n=navigator,l=location;if(!('serviceWorker' in n)||window.top!==window.self)return;" +
  "if(l.protocol!=='https:'&&l.hostname!=='localhost'&&l.hostname!=='127.0.0.1')return;" +
  "window.addEventListener('load',function(){n.serviceWorker.register('/sw.mjs',{scope:'/'}).then(function(){return n.serviceWorker.ready})" +
  ".then(function(r){var u=[l.href.split('#')[0]];(performance.getEntriesByType?performance.getEntriesByType('resource'):[]).forEach(function(e){u.push(e.name)});" +
  "var w=n.serviceWorker.controller||r.active;if(w)w.postMessage({type:'cache-urls',urls:u});" +
  "if(!window.KGOffline){var s=document.createElement('script');s.src='/offline-sync.mjs';s.async=true;document.head.appendChild(s)}})['catch'](function(){})})})();</script>";
// Cloudflare rewrites what looks like an e-mail address in the text of a page: react@19.3.1 became "[email protected]",
// and the page no longer matched its hash in offline-pack.json. (Its email_off comments are no way out: it removes them,
// which changes the page too.) Written as &#64; the text reads the same and is left alone. Scripts, styles, attributes and
// comments stay as they are.
function keepAt(html) {
  const from = html.search(/<body\b/i);
  if (from < 0) return html;
  return html.slice(0, from) + html.slice(from).replace(/<!--[\s\S]*?-->|<(script|style|textarea)\b[\s\S]*?<\/\1\s*>|<[a-z\/!](?:"[^"]*"|'[^']*'|[^'">])*>|@/gi, m => m === '@' ? '&#64;' : m);
}
const OFFLINE_BLOCK = OFFLINE_START + '\n<link rel="manifest" href="/manifest.webmanifest">\n<meta name="theme-color" content="#0a0e14">\n' + LOADER + '\n' + OFFLINE_END + '\n';
function offlineBlock(html, relative) {
  html = stripBlock(html, OFFLINE_START, OFFLINE_END).replace(/<\/head\s*>/i, OFFLINE_BLOCK + '</head>');
  if (!html.includes(OFFLINE_BLOCK)) throw new Error('Missing head end: ' + relative);
  return keepAt(html);
}

module.exports = {
  rename, analytics, EN_DIR, isText, flat, shape, flatten, routeOf, enRoute, languagePages, localize, languageCheck, finish,
  LANG_HREF, HTML_LANG, LANG_HEAD_START, LANG_HEAD_END, LINK_START, LINK_END,
  SITE, SITE_ZH, LD_LANG, two, langOf, urlLang, setTitleOrAdd, fillH1, addLd, crumbs, searchData, escAttr, unesc, stripBlock,
  siteMeta, FOOTER, familyBar, familyBarEligible, FLOATING, FAMILY_BAR_VERSION, UI, keepAt, offlineBlock, OFFLINE_BLOCK,
};
