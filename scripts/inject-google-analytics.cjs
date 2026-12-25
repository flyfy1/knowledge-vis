#!/usr/bin/env node
/* Inject the shared tag into a disposable publication package, never source pages. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {omitted} = require('./lib/publish-omit.cjs');
const P = require('./lib/publish-page.cjs');
function inject(root) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  const tracker = fs.readFileSync(path.join(root, 'google-analytics.js'));
  if (!/G-[A-Z0-9]{6,}/.test(tracker.toString())) throw new Error('GA measurement ID is not configured.');
  // google-analytics.js loads the family GTM loader /integ-gtm.js with the same ?v=, so both files feed the key.
  const loaderFile = path.join(root, 'integ-gtm.js');
  if (!fs.existsSync(loaderFile)) throw new Error('integ-gtm.js (family GTM loader) is missing.');
  const version = crypto.createHash('sha256').update(tracker).update(fs.readFileSync(loaderFile)).digest('hex').slice(0, 12);
  let count = 0;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (omitted(root, dir, entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(file); continue; }
      if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
      let html = fs.readFileSync(file, 'utf8');
      const relative = path.relative(root, file).split(path.sep).join('/');
      html = P.analytics(html, relative, version);
      if (html == null) continue;
      fs.writeFileSync(file, html);
      count++;
    }
  }
  walk(root);
  return {count, version};
}
module.exports = {inject};
if (require.main === module) {
  if (process.argv.length !== 3) throw new Error('Usage: node scripts/inject-google-analytics.cjs <exported-site-directory>');
  console.log(JSON.stringify(inject(process.argv[2])));
}
