#!/usr/bin/env node
/* Publication step (specs/site-meta.md "Crawlable content"): make the package readable without JavaScript.
   Runs on the disposable publication package, never on source pages, after inject-google-analytics.cjs and
   before inject-site-meta.cjs (which copies <title> into og:title) in deploy-pi.py and the Pages workflow.
   1. Home: a collapsed "all pages" list of every live pages.config.js entry as real <a> links (the runtime cards
      are unchanged; the list stays collapsed, so nothing is shown twice). LeetCode hub: its problem list as links
      inside #problemList, which collection.js replaces with the cards.
   2. LeetCode lessons: <title> with the problem number and both names; empty <h1> filled; every empty
      data-i18n element filled from the lesson's copy.js in the static <html lang> (the runtime writes the same
      text, so nothing moves when it mounts); LearningResource + BreadcrumbList JSON-LD.
   3. Registered pages (site-registry.json): an empty <h1> (filled at runtime by i18n) gets the registry title;
      essays get Article JSON-LD, lessons Article + LearningResource, both a BreadcrumbList; the home WebSite.
   4. llms.txt from the registry, and the IndexNow key file.
   Optional --dates <file>: JSON {repo path: ISO commit date} (deploy-pi.py) for Article dateModified. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ORIGIN = 'https://knowledge.integ.life';
const SITE = 'Knowledge Graph', SITE_ZH = '知识图谱';
const KEY_FILE = path.join(__dirname, 'indexnow.key');
const LD_START = '<!-- seo-ld -->', LD_END = '<!-- /seo-ld -->';
const LIST_START = '<!-- static-index -->', LIST_END = '<!-- /static-index -->';

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function stripBlock(html, start, end) {
  const i = html.indexOf(start); if (i < 0) return html;
  const j = html.indexOf(end, i); if (j < 0) throw new Error('Unterminated ' + start);
  return html.slice(0, i) + html.slice(j + end.length).replace(/^\n/, '');
}
const two = v => (v && typeof v === 'object') ? {zh: v.zh || v.en || '', en: v.en || v.zh || ''} : {zh: String(v || ''), en: String(v || '')};
const langOf = html => /^zh/i.test((html.match(/<html\b[^>]*\blang=["']([^"']+)/i) || [])[1] || 'en') ? 'zh' : 'en';
// 'zh' / 'en' on a page that build-lang-pages.cjs gave one URL per language, '' on a page that still switches at runtime.
const urlLang = html => (html.match(/<html\b[^>]*\bdata-lang-url="(zh|en)"/i) || [])[1] || '';
const TREES = ['', 'en/'];
const LD_LANG = {zh: 'zh-CN', en: 'en'};
const jsonLd = obj => '<script type="application/ld+json">' + JSON.stringify(obj).replace(/</g, '\\u003c') + '</script>';

function runConfig(file, names) {
  const sandbox = {window: {}};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, {filename: file});
  return names.map(n => sandbox.window[n]);
}
// Latest commit date of any file directly in the page directory (not its subdirectories).
const DIR_DATES = new WeakMap();
function dirDate(dates, dir) {
  if (!dates) return '';
  let byDir = DIR_DATES.get(dates);
  if (!byDir) {
    byDir = new Map();
    for (const [file, date] of Object.entries(dates)) {
      const at = file.lastIndexOf('/'), d = at < 0 ? '' : file.slice(0, at + 1);
      if (date > (byDir.get(d) || '')) byDir.set(d, date);
    }
    DIR_DATES.set(dates, byDir);
  }
  return byDir.get(dir) || '';
}
function setTitle(html, text) {
  if (!/<title\b[^>]*>[\s\S]*?<\/title>/i.test(html)) return html.replace(/<\/head\s*>/i, () => '<title>' + esc(text) + '</title>\n</head>');
  return html.replace(/(<title\b[^>]*>)[\s\S]*?(<\/title>)/i, (m, a, b) => a + esc(text) + b);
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
  return html.replace(m[0], () => '<h1' + m[1] + '>' + esc(text) + '</h1>');
}
function addLd(html, objs) {
  html = stripBlock(html, LD_START, LD_END);
  if (!objs.length) return html;
  return html.replace(/<\/head\s*>/i, () => LD_START + '\n' + objs.map(jsonLd).join('\n') + '\n' + LD_END + '\n</head>');
}

// A lesson's copy.js as {zh: {key: text}, en: {key: text}}. Three shapes exist: window.X = {key: [zh, en]},
// a top-level const X = {key: [zh, en]}, and window.X = {zh: {...}, en: {...}}. Unknown shapes give null.
function loadCopy(file) {
  if (!fs.existsSync(file)) return null;
  const source = fs.readFileSync(file, 'utf8');
  const names = [...source.matchAll(/^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/gm)].map(m => m[1]);
  const win = {};
  const sandbox = {window: win, self: win, __out: {}};
  try {
    vm.runInNewContext(source + '\n;' + names.map(n => 'try{__out[' + JSON.stringify(n) + ']=' + n + '}catch(_){}').join(';'), sandbox, {filename: file});
  } catch (_) { return null; }
  const isText = v => typeof v === 'string';
  const flat = o => o && typeof o === 'object' && !Array.isArray(o);
  for (const o of [...Object.values(win), ...Object.values(sandbox.__out)]) {
    if (!flat(o)) continue;
    const values = Object.values(o);
    if (values.length > 3 && values.every(v => Array.isArray(v) && v.length === 2 && v.every(isText))) {
      const out = {zh: {}, en: {}};
      for (const [k, v] of Object.entries(o)) { out.zh[k] = v[0]; out.en[k] = v[1]; }
      return out;
    }
    if (flat(o.zh) && flat(o.en)) {
      const pick = side => Object.fromEntries(Object.entries(side).filter(([, v]) => isText(v)));
      return {zh: pick(o.zh), en: pick(o.en)};
    }
  }
  return null;
}
// Fill elements that are literally empty and carry data-i18n (text) or data-i18n-html (markup) with the copy the
// runtime would write. Texts with {placeholders} belong to live readouts and are left to the runtime.
function prerenderCopy(html, strings) {
  let filled = 0;
  html = html.replace(/<([a-z][a-z0-9]*)\b([^<>]*?\bdata-i18n(-html)?="([^"<>]+)"[^<>]*)>\s*<\/\1>/gi, (m, tag, attrs, asHtml, key) => {
    const text = strings[key];
    if (typeof text !== 'string' || !text.trim() || /\{\w+\}/.test(text)) return m;
    filled++;
    return '<' + tag + attrs + '>' + (asHtml ? text : esc(text)) + '</' + tag + '>';
  });
  return {html, filled};
}
const crumbs = items => ({'@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({'@type': 'ListItem', position: i + 1, name, item}))});

function inject(root, opts = {}) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  const dates = opts.dates || {};
  const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
  const write = (rel, text) => fs.writeFileSync(path.join(root, rel), text);
  const stats = {home: 0, leetcodeHub: 0, leetcodeTitles: 0, leetcodeCopy: 0, leetcodeNoCopy: [], h1Filled: 0, articles: 0, lessons: 0, noH1: [], h1Markup: [], llms: 0};
  // The root tree and, after build-lang-pages.cjs, the English tree. Only real files are pages: everything else
  // under en/ is a symlink into the root tree.
  const realRoot = fs.realpathSync(root);
  const isPage = rel => { try { return fs.realpathSync(path.join(realRoot, rel)) === path.join(realRoot, rel); } catch (_) { return false; } };
  // Site path -> href / URL inside `tree` when that page exists there, else in the root tree.
  const hrefIn = (tree, p) => '/' + (tree && isPage(tree + p + 'index.html') ? tree : '') + p;
  const urlIn = (tree, p) => ORIGIN + hrefIn(tree, p);

  const [categories, pages] = runConfig(path.join(root, 'pages.config.js'), ['KNOWLEDGE_CATEGORIES', 'KNOWLEDGE_PAGES']);
  const live = (pages || []).filter(p => p && p.status === 'live' && p.path);
  const registry = JSON.parse(read('site-registry.json')).pages || {};
  const byPath = new Map(Object.values(registry).filter(p => p.status === 'live' && p.path).map(p => [p.path, p]));
  const problemsFile = path.join(root, 'leetcode', 'problems.config.js');
  const [problems] = fs.existsSync(problemsFile) ? runConfig(problemsFile, ['LEETCODE_PROBLEMS']) : [[]];

  // 1a. Home: all live entries, grouped by category in registry order.
  const cats = (categories || []).map(c => ({id: c.id, name: two(c.name), items: []}));
  const other = {id: '', name: {zh: '其他', en: 'Other'}, items: []};
  for (const p of live) (cats.find(c => c.id === p.category) || other).items.push(p);
  cats.push(other);
  // One-URL-per-language pages (build-lang-pages.cjs) carry data-lang-url: their list is in that language only and
  // links stay in that language's tree. A home page that still switches at runtime keeps both languages.
  for (const tree of TREES) {
  if (!isPage(tree + 'index.html')) continue;
  const only = urlLang(read(tree + 'index.html'));
  const name = n => only ? esc(n[only]) : esc(n.zh) + (n.en !== n.zh ? ' <span lang="en">· ' + esc(n.en) + '</span>' : '');
  const groups = cats.filter(c => c.items.length).map(c =>
    '<h2>' + name(c.name) + '</h2>\n<ul>\n' +
    c.items.map(p => { const t = two(p.title); return '<li><a href="' + esc(hrefIn(tree, p.path)) + '">' + esc(t[only || 'zh']) + '</a>' + (!only && t.en !== t.zh ? ' <span lang="en">· ' + esc(t.en) + '</span>' : '') + '</li>'; }).join('\n') +
    '\n</ul>').join('\n');
  const summary = only === 'en' ? 'All pages' : only === 'zh' ? '全部页面' : '全部页面 · All pages';
  const list = LIST_START + '\n<details class="static-index"><summary>' + summary + ' (' + live.length + ')</summary>\n' +
    '<style>.static-index{margin:36px 0 0;border-top:1px solid var(--line,#1f2c42);padding-top:6px;color:var(--dim,#93a5bd);font-size:14.5px}' +
    '.static-index summary{display:list-item;padding:12px 0;min-height:48px;box-sizing:border-box;cursor:pointer;color:var(--text,#e6edf6);font-weight:700}' +
    '.static-index h2{font-size:16px;line-height:1.4;margin:18px 0 6px;color:var(--text,#e6edf6)}' +
    '.static-index ul{margin:0;padding:0 0 0 18px;columns:2 300px;column-gap:28px}.static-index li{break-inside:avoid;margin:3px 0}' +
    '.static-index a{color:var(--cyan,#67d7f9);text-underline-offset:3px}</style>\n' + groups + '\n</details>\n' + LIST_END + '\n';
  let home = stripBlock(read(tree + 'index.html'), LIST_START, LIST_END);
  if (!/<footer id="footer">/.test(home)) throw new Error(tree + 'index.html: <footer id="footer"> not found');
  home = home.replace(/(\s*)<footer id="footer">/, (m, space) => '\n' + list + space + '<footer id="footer">');
  home = addLd(home, [{'@context': 'https://schema.org', '@type': 'WebSite', name: SITE, alternateName: only === 'en' ? undefined : SITE_ZH, url: ORIGIN + '/' + tree,
    inLanguage: only ? LD_LANG[only] : ['zh-CN', 'en'], publisher: {'@type': 'Organization', name: 'Integ Life', url: 'https://integ.life/'}}]);
  write(tree + 'index.html', home);
  stats.home = live.length;
  }

  // 1b + 2. LeetCode hub and lessons.
  if ((problems || []).length) {
    for (const tree of TREES) {
      if (!isPage(tree + 'leetcode/index.html')) continue;
      let hub = read(tree + 'leetcode/index.html');
      const hubLang = langOf(hub);
      const open = '<div class="problem-list" id="problemList">';
      const at = hub.indexOf(open);
      if (at < 0) throw new Error('leetcode/index.html: #problemList not found');
      const close = hub.indexOf('</div>', at);
      const items = problems.map(p => { const t = two(p.title); return '<li><a href="' + esc(p.path) + '">#' + p.id + ' · ' + esc(t[hubLang]) + '</a></li>'; }).join('\n');
      hub = hub.slice(0, at + open.length) + '\n<ul class="static-problems">\n' + items + '\n</ul>\n' + hub.slice(close);
      write(tree + 'leetcode/index.html', hub);
      stats.leetcodeHub = problems.length;
    }
    for (const tree of TREES) for (const p of problems) {
      const site = 'leetcode/' + p.path.replace(/^\/+/, ''), rel = tree + site + 'index.html';
      if (!isPage(rel)) continue;
      let html = read(rel);
      // `only`: this URL is one language, so the title, name and JSON-LD carry that language alone.
      const lang = langOf(html), only = urlLang(html), t = two(p.title), alt = lang === 'zh' ? 'en' : 'zh';
      html = setTitle(html, 'LeetCode ' + p.id + ' · ' + t[lang] + (!only && t[alt] !== t[lang] ? ' · ' + t[alt] : ''));
      html = fillH1(html, '#' + p.id + ' · ' + t[lang], stats, '/' + rel.replace(/index\.html$/, ''));
      const copy = loadCopy(path.join(root, site, 'copy.js'));
      if (copy) { const done = prerenderCopy(html, copy[lang]); html = done.html; if (done.filled && !tree) stats.leetcodeCopy++; }
      else if (!tree) stats.leetcodeNoCopy.push(p.id);
      const url = ORIGIN + '/' + rel.replace(/index\.html$/, ''), d = two(p.desc);
      const modified = dirDate(dates, site).slice(0, 10);
      html = addLd(html, [{'@context': 'https://schema.org', '@type': ['LearningResource', 'TechArticle'],
        headline: ('LeetCode ' + p.id + ' · ' + t[lang]).slice(0, 110), name: 'LeetCode ' + p.id + ' · ' + t[lang],
        alternateName: !only && t[alt] !== t[lang] ? t[alt] : undefined, description: d[lang] || undefined,
        inLanguage: only ? LD_LANG[only] : ['en', 'zh-CN'], url, mainEntityOfPage: url, image: ORIGIN + '/og-image.png?v=kg-261210',
        learningResourceType: 'Interactive lesson', isAccessibleForFree: true, dateModified: modified || undefined,
        about: (p.topics || []).map(x => two(x)[lang]).filter(Boolean),
        isBasedOn: p.leetcodeUrl || undefined, programmingLanguage: p.language || undefined,
        author: {'@type': 'Organization', name: SITE, url: ORIGIN + '/'},
        publisher: {'@type': 'Organization', name: 'Integ Life', url: 'https://integ.life/'},
        isPartOf: {'@type': 'WebSite', name: SITE, url: urlIn(tree, '')}},
        crumbs([[SITE, urlIn(tree, '')], ['LeetCode', urlIn(tree, 'leetcode/')], ['#' + p.id + ' · ' + t[lang], url]])]);
      write(rel, html);
      if (!tree) stats.leetcodeTitles++;
    }
  }

  // 3. Registered pages at their canonical path (alternate editions point their canonical here).
  for (const tree of TREES) for (const [p0, pg] of byPath) {
    const p = p0.replace(/^\/+/, ''), rel = tree + p + 'index.html';
    if (!isPage(rel)) continue;
    let html = read(rel);
    const lang = langOf(html), title = two(pg.title), desc = two(pg.desc);
    html = fillH1(html, title[lang], stats, '/' + tree + p);
    if (pg.kind === 'essay' || pg.kind === 'lesson') {
      const url = ORIGIN + '/' + tree + p;
      const cat = cats.find(c => c.id === pg.category);
      const modified = dirDate(dates, p).slice(0, 10);
      const article = {'@context': 'https://schema.org', '@type': pg.kind === 'essay' ? 'Article' : ['Article', 'LearningResource'], headline: title[lang].slice(0, 110),
        description: desc[lang] || undefined, inLanguage: lang === 'zh' ? 'zh-CN' : 'en', url, mainEntityOfPage: url,
        image: ORIGIN + '/og-image.png?v=kg-261210', datePublished: pg.created || undefined,
        dateModified: modified && (!pg.created || modified >= pg.created) ? modified : undefined,
        author: {'@type': 'Organization', name: SITE, url: ORIGIN + '/'},
        publisher: {'@type': 'Organization', name: 'Integ Life', url: 'https://integ.life/'},
        isPartOf: {'@type': 'WebSite', name: SITE, url: urlIn(tree, '')}};
      if (pg.kind === 'lesson') { article.learningResourceType = 'Interactive lesson'; article.isAccessibleForFree = true; }
      html = addLd(html, [article, crumbs([[SITE, urlIn(tree, '')],
        ...(cat ? [[cat.name[lang], urlIn(tree, '') + '?category=' + encodeURIComponent(cat.id)]] : []), [title[lang], url]])]);
      if (tree) { /* counted once, in the root tree */ } else if (pg.kind === 'essay') stats.articles++; else stats.lessons++;
    }
    write(rel, html);
  }

  // 4. llms.txt: only what the registry says.
  const kinds = {essay: [], lesson: [], other: []};
  for (const p of live) {
    const pg = byPath.get(p.path) || {};
    (kinds[pg.kind] || kinds.other).push(p);
  }
  // llms.txt is written in English, so it links the English URL of a page where there is one.
  const paired = isPage('en/index.html');
  const line = p => { const t = two(p.title), d = two(p.desc); return '- [' + t.en + (t.zh !== t.en ? ' / ' + t.zh : '') + '](' + urlIn('en/', p.path) + ')' + (d.en ? ': ' + d.en : ''); };
  const lessonsByCat = cats.filter(c => c.items.some(p => kinds.lesson.includes(p)))
    .map(c => '### ' + c.name.en + ' / ' + c.name.zh + '\n\n' + c.items.filter(p => kinds.lesson.includes(p)).map(line).join('\n')).join('\n\n');
  const llms = '# Knowledge Graph · 知识图谱 (knowledge.integ.life)\n\n' +
    '> Turn hard ideas into interactive pages you can try for yourself. One topic per page, one interaction per step. ' +
    (paired ? 'Static pages in Chinese and English, one URL per language: /<path> is Chinese, /en/<path> is English; ' : 'Static pages with a Chinese / English toggle; ') +
    live.length + ' registered pages plus ' + (problems || []).length + ' LeetCode lessons.\n\n' +
    'Home: ' + urlIn('en/', '') + ' · Knowledge map: ' + urlIn('en/', 'atlas/') + ' · LeetCode: ' + urlIn('en/', 'leetcode/') + ' · Sitemap: ' + ORIGIN + '/sitemap.xml\n\n' +
    '## Long reads (essays)\n\n' + kinds.essay.map(line).join('\n') + '\n\n' +
    '## Interactive lessons\n\n' + lessonsByCat + '\n\n' +
    (kinds.other.length ? '## Tools and demos\n\n' + kinds.other.map(line).join('\n') + '\n\n' : '') +
    '## LeetCode lessons\n\n' + (problems || []).map(p => { const t = two(p.title); return '- [LeetCode ' + p.id + ' · ' + t.en + ' / ' + t.zh + '](' + urlIn('en/', 'leetcode/' + p.path.replace(/^\/+/, '')) + ')'; }).join('\n') + '\n';
  write('llms.txt', llms);
  stats.llms = llms.length;

  // IndexNow key file (public by design; scripts/indexnow.key is the source).
  if (fs.existsSync(KEY_FILE)) {
    const key = fs.readFileSync(KEY_FILE, 'utf8').trim();
    if (!/^[a-f0-9]{32}$/.test(key)) throw new Error('scripts/indexnow.key must be 32 hex characters');
    write(key + '.txt', key);
  }
  return stats;
}
module.exports = {inject, dirDate};
if (require.main === module) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--dates');
  const dates = i >= 0 ? JSON.parse(fs.readFileSync(args.splice(i, 2)[1], 'utf8')) : {};
  if (args.length !== 1) throw new Error('Usage: node scripts/inject-seo.cjs <exported-site-directory> [--dates <file.json>]');
  const s = inject(args[0], {dates});
  console.log(JSON.stringify({home: s.home, leetcodeHub: s.leetcodeHub, leetcodeTitles: s.leetcodeTitles, leetcodeCopy: s.leetcodeCopy, leetcodeNoCopy: s.leetcodeNoCopy, lessons: s.lessons, h1Filled: s.h1Filled, articles: s.articles, noH1: s.noH1, h1Markup: s.h1Markup, llmsBytes: s.llms}));
}
