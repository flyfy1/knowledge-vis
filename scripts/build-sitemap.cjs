#!/usr/bin/env node
/* Write sitemap.xml into a disposable publication package (run by deploy-pi.py after GA injection).
   Lists the public pages the GA injector tags, minus redirects, noindex pages, page templates
   (layout.html) and the variants/ alternate editions (duplicates of the canonical lessons). */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const ORIGIN = 'https://visual.integ.life';
const OMIT = new Set(['.git', '.github', '.agent', '.runs', '.claude', 'node_modules', 'specs', 'docs', 'worklog', 'tests', 'evidence', 'provenance', 'authorship', 'templates', 'scripts', 'deploy', 'platform-shots', 'platform-review-shots', 'pagefind', 'variants']);
function build(root) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  const routes = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (entry.name.startsWith('.') || OMIT.has(entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(file); continue; }
      if (!entry.isFile() || !entry.name.endsWith('.html') || entry.name === '404.html' || entry.name === 'layout.html') continue;
      const html = fs.readFileSync(file, 'utf8');
      if (html.includes('{{title}}')) continue; // page templates, not pages
      if (!/<head\b/i.test(html) || /<meta\b[^>]*http-equiv=["']refresh["']/i.test(html)) continue;
      if (/<meta\b[^>]*name=["']robots["'][^>]*noindex/i.test(html)) continue;
      const relative = path.relative(root, file).split(path.sep).join('/');
      if (!/^[a-zA-Z0-9/_\.\-]+$/.test(relative)) throw new Error('Unsupported public path: ' + relative);
      routes.push('/' + relative.replace(/index\.html$/, ''));
    }
  }
  walk(root);
  routes.sort();
  const body = routes.map(route => '  <url><loc>' + ORIGIN + route + '</loc></url>').join('\n');
  fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + '\n</urlset>\n');
  return {count: routes.length};
}
module.exports = {build};
if (require.main === module) {
  if (process.argv.length !== 3) throw new Error('Usage: node scripts/build-sitemap.cjs <exported-site-directory>');
  console.log(JSON.stringify(build(process.argv[2])));
}
