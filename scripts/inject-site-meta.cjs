#!/usr/bin/env node
/* Publication step (specs/site-meta.md): add favicon links, canonical / description / Open Graph /
   Twitter tags and the cross-site footer to a disposable publication package, never to source pages.
   Run by deploy-pi.py and the Pages workflow after inject-google-analytics.cjs, before build-sitemap.cjs. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {omitted} = require('./lib/publish-omit.cjs');
const P = require('./lib/publish-page.cjs');
const {FOOTER} = P;
// Registered pages: dir route -> {canonical route, description}. Alternate editions point at the original
// path, as build-sitemap.cjs lists only originals.
function registryRoutes(root) {
  const file = path.join(root, 'site-registry.json');
  const routes = new Map();
  if (!fs.existsSync(file)) return routes;
  for (const pg of Object.values(JSON.parse(fs.readFileSync(file, 'utf8')).pages || {})) {
    if (pg.status !== 'live' || !pg.path) continue;
    const canonical = '/' + pg.path.replace(/^\/+/, '');
    // Footer only on scrolling explainers; demos and tools (atlas, leetcode index) are full-screen apps.
    const entry = {canonical, desc: pg.desc || {}, footer: pg.kind === 'lesson' || pg.kind === 'essay'};
    routes.set(canonical, entry);
    for (const rel of [pg.href, ...Object.values(pg.editions || {})]) if (rel && /\/$/.test(rel)) routes.set('/' + rel.replace(/^\/+/, ''), entry);
  }
  return routes;
}
// LeetCode lessons are registered in leetcode/problems.config.js; used only for missing descriptions.
function leetcodeDescriptions(root) {
  const file = path.join(root, 'leetcode', 'problems.config.js');
  const out = new Map();
  if (!fs.existsSync(file)) return out;
  const sandbox = {window: {}};
  require('node:vm').runInNewContext(fs.readFileSync(file, 'utf8'), sandbox);
  for (const p of sandbox.window.LEETCODE_PROBLEMS || []) {
    if (!p || !p.path || !p.title || !p.desc) continue;
    const one = l => (p.title[l] && p.desc[l]) ? 'LeetCode ' + p.id + ' ' + p.title[l] + (l === 'zh' ? '：' : ': ') + p.desc[l] : '';
    out.set('/leetcode/' + p.path.replace(/^\/+/, ''), {zh: one('zh'), en: one('en')});
  }
  return out;
}
function inject(root) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'og-image.png']) if (!fs.existsSync(path.join(root, f))) throw new Error('Missing ' + f);
  const registry = registryRoutes(root);
  const realRoot = fs.realpathSync(root);
  const leetcode = leetcodeDescriptions(root);
  const stats = {pages: 0, meta: 0, described: 0, undescribed: [], footers: 0};
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (omitted(root, dir, entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(file); continue; }
      if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
      let html = fs.readFileSync(file, 'utf8');
      if (!/<head\b/i.test(html) || /<meta\b[^>]*http-equiv=["']refresh["']/i.test(html)) continue;
      const relative = path.relative(root, file).split(path.sep).join('/');
      if (!/^[a-zA-Z0-9/_\.\-]+$/.test(relative)) throw new Error('Unsupported public path: ' + relative);
      const route = '/' + relative.replace(/index\.html$/, '');
      // English tree (build-lang-pages.cjs): /en/<path> is registered as <path>; its canonical stays inside /en/
      // when the canonical page has an English version of its own.
      const site = route.startsWith('/en/') ? route.slice(3) : route;
      const isPage = r => { try { const f = path.join(realRoot, r.slice(1) + (r.endsWith('/') ? 'index.html' : '')); return fs.realpathSync(f) === f; } catch (_) { return false; } };
      html = P.siteMeta(html, {relative, reg: registry.get(site), leetcode: leetcode.get(site), hasEnglish: target => isPage('/en' + target)}, stats);
      fs.writeFileSync(file, html);
      stats.pages++;
    }
  }
  walk(root);
  return stats;
}
module.exports = {inject, FOOTER};
if (require.main === module) {
  if (process.argv.length !== 3) throw new Error('Usage: node scripts/inject-site-meta.cjs <exported-site-directory>');
  const s = inject(process.argv[2]);
  console.log(JSON.stringify({pages: s.pages, meta: s.meta, described: s.described, undescribed: s.undescribed.length, footers: s.footers}));
}
