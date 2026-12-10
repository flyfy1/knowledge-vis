#!/usr/bin/env node
/* Publication step (specs/family-bar.md): the Integ Life family bar (@integ-life/ui 0.8.2) at the top of every
   published page. Runs on the disposable publication package, never on source pages, after inject-site-meta.cjs
   and before inject-offline.cjs in deploy-pi.py and the Pages workflow (so the offline loader sees its files).
   Each top-level page gets
     <head> … <!-- family-bar --> stylesheet links + module <!-- /family-bar --> </head>
     <body><!-- family-bar-el --><integ-family-bar product="knowledge" …></integ-family-bar><!-- /family-bar-el -->
   The full-screen flight demo (demos/fable-flight/) gets variant="floating".
   Skipped: figure fragments (figures/…, shown in iframes), layout.html / {{title}} templates, redirect pages and
   files without <head> or <body>. family-bar.js also removes the bar when a page is shown inside an iframe. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const OMIT = new Set(['.git', '.github', '.agent', '.runs', '.claude', 'node_modules', 'specs', 'docs', 'worklog', 'tests', 'evidence', 'provenance', 'authorship', 'templates', 'scripts', 'deploy', 'platform-shots', 'platform-review-shots', 'vendor']);
const UI = '/vendor/integ-ui-0.8.2/';
// Bump when family-bar.js or family-bar.css change (Cloudflare caches JS/CSS for 4 h, HTML not at all).
const VERSION = 'fb-20261210a';
const HEAD_START = '<!-- family-bar -->', HEAD_END = '<!-- /family-bar -->';
const BODY_START = '<!-- family-bar-el -->', BODY_END = '<!-- /family-bar-el -->';
const HEAD = HEAD_START + '\n<link rel="stylesheet" href="' + UI + 'styles.css">\n<link rel="stylesheet" href="/family-bar.css?v=' + VERSION + '">\n' +
  '<link rel="modulepreload" href="' + UI + 'static.js">\n<script type="module" src="/family-bar.js?v=' + VERSION + '"></script>\n' + HEAD_END + '\n';
// Routes (without the /en prefix) whose page is a full-screen canvas: two floating pills instead of the bar.
// (The atlas, the galaxy and the investment atlas scroll like any page: they get the normal bar.)
const FLOATING = new Set(['/demos/fable-flight/']);

function stripBlock(html, start, end) {
  const i = html.indexOf(start); if (i < 0) return html;
  const j = html.indexOf(end, i); if (j < 0) throw new Error('Unterminated ' + start);
  return html.slice(0, i) + html.slice(j + end.length).replace(/^\n/, '');
}
function element(route) {
  const en = route.startsWith('/en/');
  const site = en ? route.slice(3) : route;
  const lang = en ? 'en' : 'zh';
  return BODY_START + '<integ-family-bar product="knowledge" name="' + (en ? 'Knowledge Graph' : '知识图谱') + '" home-href="' + (en ? '/en/' : '/') +
    '" locale="' + lang + '" appearance="none"' + (FLOATING.has(site) ? ' variant="floating"' : '') + '></integ-family-bar>' + BODY_END;
}
function eligible(relative, html) {
  if (/(^|\/)figures\//.test(relative) || /(^|\/)layout\.html$/.test(relative) || html.includes('{{title}}')) return false;
  if (!/<head\b/i.test(html) || !/<body\b[^>]*>/i.test(html)) return false;
  return !/<meta\b[^>]*http-equiv=["']refresh["']/i.test(html);
}
function transform(html, relative) {
  html = stripBlock(stripBlock(html, HEAD_START, HEAD_END), BODY_START, BODY_END);
  if (!eligible(relative, html)) return null;
  const route = '/' + relative.replace(/index\.html$/, '');
  html = html.replace(/<\/head\s*>/i, () => HEAD + '</head>');
  html = html.replace(/<body\b[^>]*>/i, tag => tag + element(route));
  if (!html.includes(HEAD_START) || !html.includes(BODY_START)) throw new Error('Could not place the family bar: ' + relative);
  return html;
}
function inject(root) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  for (const f of ['family-bar.js', 'family-bar.css', UI.slice(1) + 'static.js', UI.slice(1) + 'styles.css']) {
    if (!fs.existsSync(path.join(root, f))) throw new Error('Missing ' + f);
  }
  const stats = {pages: 0, floating: 0};
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (entry.name.startsWith('.') || OMIT.has(entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(file); continue; }
      // Real files only: /en/ holds generated HTML plus symlinks into the root tree, which are done once there.
      if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
      const relative = path.relative(root, file).split(path.sep).join('/');
      const out = transform(fs.readFileSync(file, 'utf8'), relative);
      if (out == null) continue;
      fs.writeFileSync(file, out);
      stats.pages++;
      if (out.includes('variant="floating"')) stats.floating++;
    }
  })(root);
  return stats;
}
module.exports = {inject, transform, eligible, FLOATING, VERSION, UI};
if (require.main === module) {
  if (process.argv.length !== 3) throw new Error('Usage: node scripts/inject-family-bar.cjs <exported-site-directory>');
  console.log(JSON.stringify(inject(process.argv[2])));
}
