#!/usr/bin/env node
/* Publication step (specs/offline.md): offline reading / PWA. Runs on the disposable publication package,
   never on source pages, after inject-site-meta.cjs and build-sitemap.cjs in deploy-pi.py and the Pages workflow.
   1. Every HTML page with a <head> gets <!-- offline --> … <!-- /offline -->: the manifest link, theme-color and
      a tiny loader that registers /sw.mjs and reports the page's resources to it (so a first visit is kept).
   2. sw.mjs gets the release (revision) and the app-shell list stamped in, so every deploy installs a new worker.
   3. offline-pages.json lists every page with its files and sizes, for the explicit "save all" on /offline/. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const OMIT = new Set(['.git', '.github', '.agent', '.runs', '.claude', 'node_modules', 'specs', 'docs', 'worklog', 'tests', 'evidence', 'provenance', 'authorship', 'templates', 'scripts', 'deploy', 'platform-shots', 'platform-review-shots']);
const START = '<!-- offline -->', END = '<!-- /offline -->';
const MAX_FILE = 5 * 1024 * 1024; // save-all skips any single file above this (none on 2026-12-08)
const SKIP_FILE = /\.(md|py|cjs|sh|orig|bak)$|(^|\/)(page\.json|REGISTRY\.json|layout\.html)$/i;
const SHELL_FIXED = ['/', '/offline/', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/favicon.svg', '/favicon.ico', '/apple-touch-icon.png'];
const SHARED = ['/site-nav.js', '/site-nav.css', '/site-nav-data.js', '/page-provenance.css', '/lesson-shell.js', '/lesson-shell.css', '/canvas-label-guard.js', '/edition-compare.css'];
// Registers the worker on top-level https (or localhost) pages only; posts this page's URL and resources
// so the worker can keep them even though this first load was not yet controlled by it.
const LOADER = "<script>(function(){var n=navigator,l=location;if(!('serviceWorker' in n)||window.top!==window.self)return;" +
  "if(l.protocol!=='https:'&&l.hostname!=='localhost'&&l.hostname!=='127.0.0.1')return;" +
  "window.addEventListener('load',function(){n.serviceWorker.register('/sw.mjs',{scope:'/'}).then(function(){return n.serviceWorker.ready})" +
  ".then(function(r){var u=[l.href.split('#')[0]];(performance.getEntriesByType?performance.getEntriesByType('resource'):[]).forEach(function(e){u.push(e.name)});" +
  "var w=n.serviceWorker.controller||r.active;if(w)w.postMessage({type:'cache-urls',urls:u})})['catch'](function(){})})})();</script>";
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

function inject(root, release) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  if (!release || !/^[a-zA-Z0-9._-]+$/.test(release)) throw new Error('Release id required');
  for (const f of ['sw.mjs', 'manifest.webmanifest', 'offline/index.html', 'icons/icon-192.png', 'icons/icon-512.png']) {
    if (!fs.existsSync(path.join(root, f))) throw new Error('Missing ' + f);
  }
  const htmlFiles = [], allFiles = [];
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (entry.name.startsWith('.') || OMIT.has(entry.name)) continue;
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
    fs.writeFileSync(file, html);
    stats.pages++;
    const template = /(^|\/)(layout|404)\.html$/.test(relative) || html.includes('{{title}}');
    const noindex = /<meta\b[^>]*name=["']robots["'][^>]*noindex/i.test(html);
    if (!isIndex || template || noindex) continue;
    // English URLs (build-lang-pages.cjs: /en/<path>, generated HTML plus symlinks to the same files) get the
    // loader, so a visited page is kept, but are not in the save-all list: it would download every file twice.
    if (relative.startsWith('en/')) continue;
    routes.set(route, {title, refs: references(html, route)});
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
  fs.writeFileSync(path.join(root, 'offline-pages.json'), JSON.stringify({release, maxFileBytes: MAX_FILE, skipped: stats.skipped, pages}));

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
  return stats;
}
module.exports = {inject, references, BLOCK};
if (require.main === module) {
  if (process.argv.length !== 4) throw new Error('Usage: node scripts/inject-offline.cjs <exported-site-directory> <release-id>');
  const s = inject(process.argv[2], process.argv[3]);
  console.log(JSON.stringify({pages: s.pages, routes: s.routes, files: s.files, megabytes: +(s.bytes / 1048576).toFixed(1), shell: s.shell, skipped: s.skipped.length}));
}
