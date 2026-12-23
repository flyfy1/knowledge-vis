#!/usr/bin/env node
/* Publication step (specs/offline.md): offline reading / PWA. Runs on the disposable publication package,
   never on source pages, after inject-site-meta.cjs and build-sitemap.cjs in deploy-pi.py and the Pages workflow.
   1. Every HTML page with a <head> gets <!-- offline --> … <!-- /offline -->: the manifest link, theme-color and
      a tiny loader that registers /sw.mjs and reports the page's resources to it (so a first visit is kept).
   2. sw.mjs gets the release (revision) and the app-shell list stamped in, so every deploy installs a new worker.
   3. offline-pages.json (schema 2) lists every page with its files and sizes, its category and its neighbours in the
      link graph, plus the Pagefind search pack; offline-sync.mjs uses it for tier 1/2 and the /offline/ buttons. */
'use strict';
const fs = require('node:fs');
const zlib = require('node:zlib');
const vm = require('node:vm');
const path = require('node:path');
const {omitted} = require('./lib/publish-omit.cjs');
const START = '<!-- offline -->', END = '<!-- /offline -->';
const MAX_FILE = 5 * 1024 * 1024; // save-all skips any single file above this (none on 2026-12-08)
const SKIP_FILE = /\.(md|py|cjs|sh|orig|bak)$|(^|\/)(page\.json|REGISTRY\.json|layout\.html)$|^atlas\/(data|questions)\.js$/i; // atlas/data.js + questions.js: for tools, no page loads them
const SCHEMA = 2;
const MAX_NEIGHBOURS = 12;
const AUTO_PAGE_MAX = 3 * 1024 * 1024; // pages above this (the atlas, 11 MB) are never prefetched automatically
const SHELL_FIXED = ['/', '/offline/', '/offline-pages.json', '/offline-sync.mjs', '/offline-pack.mjs', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/favicon.svg', '/favicon.ico', '/apple-touch-icon.png'];
const SHARED = ['/site-nav.js', '/site-nav.css', '/site-nav-data.js', '/page-provenance.css', '/lesson-shell.js', '/lesson-shell.css', '/canvas-label-guard.js', '/edition-compare.css',
  // Family bar (inject-family-bar.cjs, specs/family-bar.md): the modules static.js imports are not in any page's markup.
  '/family-bar.js', '/family-bar.css', '/vendor/integ-ui-0.8.2/static.js', '/vendor/integ-ui-0.8.2/labels.js',
  '/vendor/integ-ui-0.8.2/logos.js', '/vendor/integ-ui-0.8.2/icons.js', '/vendor/integ-ui-0.8.2/styles.css'];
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
const BLOCK = START + '\n<link rel="manifest" href="/manifest.webmanifest">\n<meta name="theme-color" content="#0a0e14">\n' + LOADER + '\n' + END + '\n';

function stripBlock(html) {
  const i = html.indexOf(START); if (i < 0) return html;
  const j = html.indexOf(END, i); if (j < 0) throw new Error('Unterminated ' + START);
  return html.slice(0, i) + html.slice(j + END.length).replace(/^\n/, '');
}
function unesc(s) { return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'); }
// Same-origin static references of a page (scripts, stylesheets, images, icons), resolved against its route.
function references(html, route) {
  const out = [];
  const re = /<(script|link|img|source|iframe)\b[^>]*?\b(src|href)\s*=\s*["']([^"'#]+)["'][^>]*>/gi;
  let m;
  while ((m = re.exec(html))) {
    const tag = m[1].toLowerCase(), raw = unesc(m[3]).trim();
    if (tag === 'link' && !/\brel\s*=\s*["'][^"']*\b(stylesheet|icon|apple-touch-icon|preload|modulepreload|manifest)\b/i.test(m[0])) continue;
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) continue; // external, data:, javascript:
    const url = new URL(raw, 'https://x' + route);
    if (url.pathname.endsWith('/')) continue;
    out.push(url.pathname + url.search);
  }
  return out;
}

// window.SITE_NAV_DATA from the package's site-nav-data.js: category labels and slug → category for variants.
function readNav(root) {
  const file = path.join(root, 'site-nav-data.js');
  const nav = {cats: {}, slugCat: new Map()};
  if (!fs.existsSync(file)) return nav;
  try {
    const sandbox = {window: {}};
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, {timeout: 2000});
    const d = sandbox.window.SITE_NAV_DATA || {};
    nav.cats = d.cats || {};
    for (const row of d.pages || []) {
      const slug = row[0] || String(row[1] || '').replace(/\/$/, '').split('/').pop();
      if (slug && row[4] && !nav.slugCat.has(slug)) nav.slugCat.set(slug, row[4]);
    }
  } catch (e) { /* labels fall back to folder names */ }
  return nav;
}
const CAT_FALLBACK = {variants: {zh: '其他版本', en: 'Other editions'}, atlas: {zh: '知识地图', en: 'Knowledge atlas'}};
function category(route, nav) {
  const parts = route.split('/').filter(Boolean);
  if (!parts.length) return '';
  if (parts[0] === 'variants' && parts.length >= 3 && nav.slugCat.has(parts[2])) return nav.slugCat.get(parts[2]);
  return parts[0];
}
function label(cat, nav) {
  const c = nav.cats[cat] || CAT_FALLBACK[cat];
  if (c && (c.zh || c.en)) return {zh: c.zh || c.en, en: c.en || c.zh};
  const name = cat.replace(/[-_]+/g, ' ').replace(/^./, ch => ch.toUpperCase());
  return {zh: name, en: name};
}

// Same-site page links of every page: <a href> in its HTML and in its own scripts (essay text lives in copy.*.js),
// then site-registry.json edges and backlinks. Returns, per page index, up to MAX_NEIGHBOURS page indexes.
const LINK = /href\s*=\s*\\?["']([^"'#?\\\s]+)/g;
function linkTargets(text, route, index) {
  const out = [];
  let m;
  LINK.lastIndex = 0;
  while ((m = LINK.exec(text))) {
    const raw = m[1];
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) continue;
    let p;
    try { p = new URL(raw, 'https://x' + route).pathname; } catch (e) { continue; }
    p = p.replace(/^\/en\//, '/').replace(/index\.html$/, '');
    if (!p.endsWith('/')) { if (/\.[a-z0-9]+$/i.test(p)) continue; p += '/'; }
    if (index.has(p)) out.push(index.get(p));
  }
  return out;
}
function neighbours(root, pages, routes, index) {
  const lists = pages.map(() => []);
  const redirect = new Set(pages.filter(pg => routes.get(pg.p) && routes.get(pg.p).redirect).map(pg => index.get(pg.p)));
  // Another edition of the same page (variants/<edition>/<slug>/ and its original share the last segment) is not a neighbour.
  const slug = p => p.split('/').filter(Boolean).pop();
  const add = (i, j) => {
    if (i === j || i === undefined || j === undefined || redirect.has(j) || pages[j].p === '/' || pages[i].p === '/') return;
    if (slug(pages[i].p) === slug(pages[j].p)) return;
    if (lists[i].length < MAX_NEIGHBOURS && !lists[i].includes(j)) lists[i].push(j);
  };
  for (const pg of pages) {
    const i = index.get(pg.p), info = routes.get(pg.p);
    if (!info || info.redirect || pg.p === '/') continue;
    let text = info.html || '';
    for (const [u] of pg.f) {
      if (u.startsWith('/') || !/\.js(\?|$)/.test(u)) continue;
      try { text += '\n' + fs.readFileSync(path.join(root, pg.p.slice(1), decodeURIComponent(u.split('?')[0])), 'utf8'); } catch (e) { /* gone */ }
    }
    for (const j of linkTargets(text, pg.p, index)) add(i, j);
  }
  let reg = null;
  try { reg = JSON.parse(fs.readFileSync(path.join(root, 'site-registry.json'), 'utf8')); } catch (e) { /* optional */ }
  if (reg && reg.pages) {
    const idx = id => {
      let page = reg.pages[id];
      if (!page && reg.concepts && reg.concepts[id]) page = reg.pages[reg.concepts[id].page];
      if (!page) return undefined;
      // The default edition (href) is the URL the home links to; fall back to the original path.
      for (const p of [page.href, page.path]) if (p && index.has('/' + p)) return index.get('/' + p);
      return undefined;
    };
    const pairs = [];
    for (const e of reg.edges || []) pairs.push([String(e.from).split('#')[0], String(e.to).split('#')[0]]);
    for (const [to, list] of Object.entries(reg.backlinks || {})) for (const b of list || []) pairs.push([b.from, to]);
    for (const [a, b] of pairs) { const i = idx(a), j = idx(b); add(i, j); add(j, i); }
  }
  return lists;
}

// Pagefind: route → [zh fragment, en fragment] by the url inside each gzip; the runtime and index shards.
function searchFragments(root) {
  const dir = path.join(root, 'pagefind', 'fragment');
  const map = new Map();
  if (!fs.existsSync(dir)) return map;
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.pf_fragment')) continue;
    try {
      const text = zlib.gunzipSync(fs.readFileSync(path.join(dir, name))).toString('utf8');
      const json = JSON.parse(text.slice(text.indexOf('{')));
      const url = String(json.url || '').split('#')[0];
      const en = url.startsWith('/en/');
      const route = (en ? url.slice(3) : url).replace(/index\.html$/, '');
      if (!map.has(route)) map.set(route, ['', '']);
      map.get(route)[en ? 1 : 0] = name;
    } catch (e) { /* not a fragment */ }
  }
  return map;
}
function searchPack(root) {
  const dir = path.join(root, 'pagefind');
  if (!fs.existsSync(path.join(dir, 'pagefind.js'))) return null;
  const core = [], index = [];
  const list = (sub, out, test) => {
    const d = path.join(dir, sub);
    if (!fs.existsSync(d)) return;
    for (const name of fs.readdirSync(d).sort()) {
      const file = path.join(d, name);
      if (!fs.statSync(file).isFile() || !test(name)) continue;
      out.push(['/pagefind/' + (sub ? sub + '/' : '') + name, fs.statSync(file).size]);
    }
  };
  // The runtime the home and the site-nav modal import (not the unused Pagefind UI bundle).
  list('', core, n => /^(pagefind\.js|pagefind-worker\.js|pagefind-entry\.json|.*\.pf_meta|wasm\..*\.pagefind)$/.test(n));
  list('filter', core, n => n.endsWith('.pf_filter'));
  list('index', index, n => n.endsWith('.pf_index'));
  return {core, index};
}

function inject(root, release) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  if (!release || !/^[a-zA-Z0-9._-]+$/.test(release)) throw new Error('Release id required');
  for (const f of ['sw.mjs', 'offline-sync.mjs', 'offline-pack.mjs', 'manifest.webmanifest', 'offline/index.html', 'icons/icon-192.png', 'icons/icon-512.png']) {
    if (!fs.existsSync(path.join(root, f))) throw new Error('Missing ' + f);
  }
  const htmlFiles = [], allFiles = [];
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (omitted(root, dir, entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(file); continue; }
      if (!entry.isFile()) continue;
      const relative = path.relative(root, file).split(path.sep).join('/');
      allFiles.push(relative);
      if (entry.name.endsWith('.html')) htmlFiles.push(relative);
    }
  })(root);

  // 1. Head block.
  const stats = {pages: 0, routes: 0, files: 0, bytes: 0, skipped: []};
  const routes = new Map(); // route -> {title, refs}
  for (const relative of htmlFiles) {
    const file = path.join(root, relative);
    let html = fs.readFileSync(file, 'utf8');
    if (!/<head\b/i.test(html)) continue;
    const isIndex = relative === 'index.html' || relative.endsWith('/index.html');
    const route = '/' + relative.replace(/index\.html$/, '');
    const title = unesc(((html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || '').trim()) || route;
    if (/<meta\b[^>]*http-equiv=["']refresh["']/i.test(html)) {
      // Redirect pages (e.g. /economics/ → /?category=economics) get no loader, but save-all keeps them
      // so that old links still lead to the cached index offline.
      if (isIndex) routes.set(route, {title, refs: [], redirect: true});
      continue;
    }
    html = stripBlock(html).replace(/<\/head\s*>/i, BLOCK + '</head>');
    if (!html.includes(BLOCK)) throw new Error('Missing head end: ' + relative);
    html = keepAt(html);
    fs.writeFileSync(file, html);
    stats.pages++;
    const template = /(^|\/)(layout|404)\.html$/.test(relative) || html.includes('{{title}}');
    const noindex = /<meta\b[^>]*name=["']robots["'][^>]*noindex/i.test(html);
    if (!isIndex || template || noindex) continue;
    // English URLs (build-lang-pages.cjs: /en/<path>, generated HTML plus symlinks to the same files) get the
    // loader, so a visited page is kept, but are not in the save-all list: it would download every file twice.
    if (relative.startsWith('en/')) continue;
    routes.set(route, {title, refs: references(html, route), html});
  }

  // 2. Files per page: its own static references plus every file under its directory that does not belong
  //    to a deeper page. The root page gets only its references (root-level folders are shared data).
  const size = rel => fs.statSync(path.join(root, rel)).size;
  const exists = p => { try { return fs.statSync(path.join(root, decodeURIComponent(p).replace(/^\//, ''))).isFile(); } catch (e) { return false; } };
  const owner = new Map();
  for (const rel of allFiles) {
    if ((rel === 'index.html' || rel.endsWith('/index.html')) && routes.has('/' + rel.replace(/index\.html$/, ''))) continue;
    if (SKIP_FILE.test(rel)) continue;
    let dir = path.posix.dirname(rel);
    const owns = d => routes.has('/' + d + '/') && !routes.get('/' + d + '/').redirect;
    while (dir !== '.' && !owns(dir)) dir = path.posix.dirname(dir);
    if (dir === '.') continue;
    const route = '/' + dir + '/';
    if (!owner.has(route)) owner.set(route, []);
    owner.get(route).push(rel);
  }
  const pages = [];
  for (const [route, info] of [...routes].sort((a, b) => a[0].localeCompare(b[0]))) {
    const files = new Map(); // url -> bytes
    const add = url => {
      const p = url.split('?')[0];
      if (!exists(p) || /^\/(google-analytics\.js|integ-gtm\.js|sw\.mjs)$/.test(p)) return;
      const bytes = size(decodeURIComponent(p).replace(/^\//, ''));
      if (bytes > MAX_FILE) { stats.skipped.push(url); return; }
      files.set(url, bytes);
    };
    info.refs.forEach(add);
    const versioned = new Set([...files.keys()].map(u => u.split('?')[0]));
    for (const rel of owner.get(route) || []) if (!versioned.has('/' + rel)) add('/' + rel);
    // A page inside this one without a route of its own (atlas/galaxy.html): what it references, plus what it loads
    // at run time from outside this directory, named in <meta name="offline-files" content="…">.
    for (const rel of owner.get(route) || []) if (rel.endsWith('.html')) {
      const html = fs.readFileSync(path.join(root, rel), 'utf8');
      const extra = ((html.match(/<meta name="offline-files" content="([^"]*)"/) || [])[1] || '').split(/\s+/).filter(Boolean).map(u => new URL(u, 'https://x/' + rel).pathname);
      for (const url of extra) if (!exists(url)) throw new Error(rel + ' offline-files: missing ' + url);
      for (const url of [...references(html, '/' + rel), ...extra]) if (![...files.keys()].some(u => u.split('?')[0] === url.split('?')[0])) add(url);
    }
    const self = size(route.slice(1) + 'index.html');
    pages.push({p: route, t: info.title, b: self,
      f: [...files].map(([u, b]) => [u.startsWith(route) ? u.slice(route.length) : u, b])});
    stats.routes++; stats.files += files.size;
  }
  const seen = new Set();
  for (const pg of pages) {
    stats.bytes += pg.b;
    for (const [u, b] of pg.f) { const abs = u.startsWith('/') ? u : pg.p + u; if (!seen.has(abs)) { seen.add(abs); stats.bytes += b; } }
  }
  // Category, neighbours and search fragments (schema 2, specs/offline.md).
  const nav = readNav(root);
  const index = new Map(pages.map((pg, i) => [pg.p, i]));
  const graph = neighbours(root, pages, routes, index);
  const fragments = searchFragments(root);
  const cats = {};
  for (const pg of pages) {
    const i = index.get(pg.p);
    pg.c = category(pg.p, nav);
    if (pg.c && !cats[pg.c]) cats[pg.c] = label(pg.c, nav);
    pg.n = graph[i];
    const frag = fragments.get(pg.p) || [];
    if (frag[0] || frag[1]) pg.s = [frag[0] || '', frag[1] || ''];
  }
  const search = searchPack(root);
  for (const pg of pages) delete pg.html;
  fs.writeFileSync(path.join(root, 'offline-pages.json'), JSON.stringify({schema: SCHEMA, release, maxFileBytes: MAX_FILE,
    autoPageMaxBytes: AUTO_PAGE_MAX, skipped: stats.skipped, cats, search, pages}));
  stats.searchBytes = search ? [...search.core, ...search.index].reduce((a, f) => a + f[1], 0) : 0;

  // 3. Stamp the worker: release id and the app shell (fixed files + what the index and offline pages load).
  const shell = new Set(SHELL_FIXED);
  // Shared runtime files every page uses, unversioned: offline, a page's ?v= request falls back to these
  // (ignoreSearch). site-nav-data.js is loaded lazily with an hourly ?v=, so no page lists it.
  for (const f of SHARED) if (exists(f)) shell.add(f);
  for (const route of ['/', '/offline/']) for (const ref of (routes.get(route) || {refs: []}).refs) {
    if (exists(ref.split('?')[0]) && !/^\/(google-analytics|integ-gtm)\.js/.test(ref)) shell.add(ref);
  }
  const swFile = path.join(root, 'sw.mjs');
  let sw = fs.readFileSync(swFile, 'utf8');
  const before = sw;
  sw = sw.replace(/\/\*release\*\/[^\n]*?\/\*\/release\*\//, '/*release*/' + JSON.stringify(release) + '/*/release*/')
    .replace(/\/\*shell\*\/[^\n]*?\/\*\/shell\*\//, '/*shell*/' + JSON.stringify([...shell]) + '/*/shell*/');
  if (sw === before || !sw.includes(JSON.stringify(release))) throw new Error('sw.mjs markers not found');
  fs.writeFileSync(swFile, sw);
  stats.shell = shell.size;
  stats.shellBytes = [...shell].reduce((a, u) => {
    const p = u.split('?')[0];
    const rel = p.endsWith('/') ? p.slice(1) + 'index.html' : decodeURIComponent(p.slice(1));
    try { return a + fs.statSync(path.join(root, rel)).size; } catch (e) { return a; }
  }, 0);
  return stats;
}
module.exports = {inject, references, BLOCK, keepAt};
if (require.main === module) {
  if (process.argv.length !== 4) throw new Error('Usage: node scripts/inject-offline.cjs <exported-site-directory> <release-id>');
  const s = inject(process.argv[2], process.argv[3]);
  console.log(JSON.stringify({pages: s.pages, routes: s.routes, files: s.files, megabytes: +(s.bytes / 1048576).toFixed(1), shell: s.shell,
    shellMegabytes: +(s.shellBytes / 1048576).toFixed(2), searchMegabytes: +(s.searchBytes / 1048576).toFixed(1), skipped: s.skipped.length}));
}
