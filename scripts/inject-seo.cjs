#!/usr/bin/env node
/* Publication step (specs/site-meta.md "Crawlable content"): make the package readable without JavaScript.
   Runs on the disposable publication package, never on source pages, after inject-google-analytics.cjs and
   before inject-site-meta.cjs (which copies <title> into og:title) in deploy-pi.py and the Pages workflow.
   1. Home: a collapsed "all pages" list of every live pages.config.js entry as real <a> links (the runtime cards
      are unchanged; the list stays collapsed, so nothing is shown twice). LeetCode hub: its problem list as links
      inside #problemList, which collection.js replaces with the cards.
   2. LeetCode lessons: <title> with the problem number and both names; empty <h1> filled.
   3. Registered pages (site-registry.json): an empty <h1> (filled at runtime by i18n) gets the registry title;
      essays get Article JSON-LD, the home WebSite JSON-LD.
   4. llms.txt from the registry, and the IndexNow key file.
   Optional --dates <file>: JSON {repo path: ISO commit date} (deploy-pi.py) for Article dateModified. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ORIGIN = 'https://visual.integ.life';
const SITE = 'Integ Visual';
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

function inject(root, opts = {}) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  const dates = opts.dates || {};
  const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
  const write = (rel, text) => fs.writeFileSync(path.join(root, rel), text);
  const stats = {home: 0, leetcodeHub: 0, leetcodeTitles: 0, h1Filled: 0, articles: 0, noH1: [], h1Markup: [], llms: 0};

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
  const groups = cats.filter(c => c.items.length).map(c =>
    '<h2>' + esc(c.name.zh) + ' <span lang="en">· ' + esc(c.name.en) + '</span></h2>\n<ul>\n' +
    c.items.map(p => { const t = two(p.title); return '<li><a href="/' + esc(p.path) + '">' + esc(t.zh) + '</a>' + (t.en !== t.zh ? ' <span lang="en">· ' + esc(t.en) + '</span>' : '') + '</li>'; }).join('\n') +
    '\n</ul>').join('\n');
  const list = LIST_START + '\n<details class="static-index"><summary>全部页面 · All pages (' + live.length + ')</summary>\n' +
    '<style>.static-index{margin:36px 0 0;border-top:1px solid var(--line,#1f2c42);padding-top:6px;color:var(--dim,#93a5bd);font-size:14.5px}' +
    '.static-index summary{display:list-item;padding:12px 0;min-height:48px;box-sizing:border-box;cursor:pointer;color:var(--text,#e6edf6);font-weight:700}' +
    '.static-index h2{font-size:16px;line-height:1.4;margin:18px 0 6px;color:var(--text,#e6edf6)}' +
    '.static-index ul{margin:0;padding:0 0 0 18px;columns:2 300px;column-gap:28px}.static-index li{break-inside:avoid;margin:3px 0}' +
    '.static-index a{color:var(--cyan,#67d7f9);text-underline-offset:3px}</style>\n' + groups + '\n</details>\n' + LIST_END + '\n';
  let home = stripBlock(read('index.html'), LIST_START, LIST_END);
  if (!/<footer id="footer">/.test(home)) throw new Error('index.html: <footer id="footer"> not found');
  home = home.replace(/(\s*)<footer id="footer">/, (m, space) => '\n' + list + space + '<footer id="footer">');
  home = addLd(home, [{'@context': 'https://schema.org', '@type': 'WebSite', name: SITE, alternateName: '知识索引', url: ORIGIN + '/',
    inLanguage: ['zh-CN', 'en'], publisher: {'@type': 'Organization', name: 'Integ Life', url: 'https://integ.life/'}}]);
  write('index.html', home);
  stats.home = live.length;

  // 1b + 2. LeetCode hub and lessons.
  if ((problems || []).length) {
    let hub = read('leetcode/index.html');
    const hubLang = langOf(hub);
    const open = '<div class="problem-list" id="problemList">';
    const at = hub.indexOf(open);
    if (at < 0) throw new Error('leetcode/index.html: #problemList not found');
    const close = hub.indexOf('</div>', at);
    const items = problems.map(p => { const t = two(p.title); return '<li><a href="' + esc(p.path) + '">#' + p.id + ' · ' + esc(t[hubLang]) + '</a></li>'; }).join('\n');
    hub = hub.slice(0, at + open.length) + '\n<ul class="static-problems">\n' + items + '\n</ul>\n' + hub.slice(close);
    write('leetcode/index.html', hub);
    stats.leetcodeHub = problems.length;
    for (const p of problems) {
      const rel = 'leetcode/' + p.path.replace(/^\/+/, '') + 'index.html';
      if (!fs.existsSync(path.join(root, rel))) continue;
      let html = read(rel);
      const lang = langOf(html), t = two(p.title), alt = lang === 'zh' ? 'en' : 'zh';
      html = setTitle(html, 'LeetCode ' + p.id + ' · ' + t[lang] + (t[alt] !== t[lang] ? ' · ' + t[alt] : ''));
      html = fillH1(html, '#' + p.id + ' · ' + t[lang], stats, '/' + rel.replace(/index\.html$/, ''));
      write(rel, html);
      stats.leetcodeTitles++;
    }
  }

  // 3. Registered pages at their canonical path (alternate editions point their canonical here).
  for (const [p, pg] of byPath) {
    const rel = p.replace(/^\/+/, '') + 'index.html';
    if (!fs.existsSync(path.join(root, rel))) continue;
    let html = read(rel);
    const lang = langOf(html), title = two(pg.title), desc = two(pg.desc);
    html = fillH1(html, title[lang], stats, '/' + p);
    if (pg.kind === 'essay') {
      const url = ORIGIN + '/' + p;
      const modified = dirDate(dates, p).slice(0, 10);
      const article = {'@context': 'https://schema.org', '@type': 'Article', headline: title[lang].slice(0, 110),
        description: desc[lang] || undefined, inLanguage: lang === 'zh' ? 'zh-CN' : 'en', url, mainEntityOfPage: url,
        image: ORIGIN + '/og-image.png', datePublished: pg.created || undefined,
        dateModified: modified && (!pg.created || modified >= pg.created) ? modified : undefined,
        author: {'@type': 'Organization', name: SITE, url: ORIGIN + '/'},
        publisher: {'@type': 'Organization', name: 'Integ Life', url: 'https://integ.life/'},
        isPartOf: {'@type': 'WebSite', name: SITE, url: ORIGIN + '/'}};
      html = addLd(html, [article]);
      stats.articles++;
    }
    write(rel, html);
  }

  // 4. llms.txt: only what the registry says.
  const kinds = {essay: [], lesson: [], other: []};
  for (const p of live) {
    const pg = byPath.get(p.path) || {};
    (kinds[pg.kind] || kinds.other).push(p);
  }
  const line = p => { const t = two(p.title), d = two(p.desc); return '- [' + t.en + (t.zh !== t.en ? ' / ' + t.zh : '') + '](' + ORIGIN + '/' + p.path + ')' + (d.en ? ': ' + d.en : ''); };
  const lessonsByCat = cats.filter(c => c.items.some(p => kinds.lesson.includes(p)))
    .map(c => '### ' + c.name.en + ' / ' + c.name.zh + '\n\n' + c.items.filter(p => kinds.lesson.includes(p)).map(line).join('\n')).join('\n\n');
  const llms = '# Integ Visual (visual.integ.life)\n\n' +
    '> Turn hard ideas into interactive pages you can try for yourself. One topic per page, one interaction per step. ' +
    'Static pages with a Chinese / English toggle; ' + live.length + ' registered pages plus ' + (problems || []).length + ' LeetCode lessons.\n\n' +
    'Home: ' + ORIGIN + '/ · Knowledge map: ' + ORIGIN + '/atlas/ · LeetCode: ' + ORIGIN + '/leetcode/ · Sitemap: ' + ORIGIN + '/sitemap.xml\n\n' +
    '## Long reads (essays)\n\n' + kinds.essay.map(line).join('\n') + '\n\n' +
    '## Interactive lessons\n\n' + lessonsByCat + '\n\n' +
    (kinds.other.length ? '## Tools and demos\n\n' + kinds.other.map(line).join('\n') + '\n\n' : '') +
    '## LeetCode lessons\n\n' + (problems || []).map(p => { const t = two(p.title); return '- [LeetCode ' + p.id + ' · ' + t.en + ' / ' + t.zh + '](' + ORIGIN + '/leetcode/' + p.path + ')'; }).join('\n') + '\n';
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
  console.log(JSON.stringify({home: s.home, leetcodeHub: s.leetcodeHub, leetcodeTitles: s.leetcodeTitles, h1Filled: s.h1Filled, articles: s.articles, noH1: s.noH1, h1Markup: s.h1Markup, llmsBytes: s.llms}));
}
