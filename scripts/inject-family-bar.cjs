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
const {omitted} = require('./lib/publish-omit.cjs');
const {familyBar: transform, familyBarEligible: eligible, FLOATING, FAMILY_BAR_VERSION: VERSION, UI} = require('./lib/publish-page.cjs');
function inject(root) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  for (const f of ['family-bar.js', 'family-bar.css', UI.slice(1) + 'static.js', UI.slice(1) + 'styles.css']) {
    if (!fs.existsSync(path.join(root, f))) throw new Error('Missing ' + f);
  }
  const stats = {pages: 0, floating: 0};
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (omitted(root, dir, entry.name, ['vendor'])) continue;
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
