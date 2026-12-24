#!/usr/bin/env node
'use strict';
/* offline-pack.json: every file of the publication package with its size and hash, for "save everything"
   (offline-pack.mjs; specs/offline.md "The pack"). The very last step of build_package in scripts/deploy-pi.py: a file
   changed or removed after this would never match its hash.
     node scripts/build-offline-pack.cjs PACKAGE_DIR
   Paths are keys as in sw.mjs: no query, files under /en/ as their root original. The order is the download order: an
   interrupted download is then most useful. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

// Everything, minus files that only tools and crawlers read and scripts that are never cached.
const web = f => !/\.(md|jsx|patch|xml|txt|map)$/.test(f) && !/(^|\/)(page\.json|layout\.html)$|^(analytics-release\.json|offline-pack\.json|site-registry\.json|og-image[^/]*\.png|google-analytics\.js|integ-gtm\.js|sw\.mjs)$|^pagefind\/pagefind-(ui|modular-ui|component-ui)\./.test(f);

function build(root) {
  const read = f => fs.readFileSync(path.join(root, f), 'utf8');
  const m = JSON.parse(read('offline-pages.json')), worker = read('sw.mjs');
  const stamp = name => JSON.parse(worker.match(new RegExp('/\\*' + name + '\\*/([^\\n]*?)/\\*/' + name + '\\*/'))[1]);
  const all = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(path.join(root, dir), {withFileTypes: true}).sort((a, b) => a.name < b.name ? -1 : 1)) {
      const f = dir ? dir + '/' + e.name : e.name;
      if (e.isDirectory()) walk(f); else if (e.isFile() && web(f)) all.push(f); // links under en/ point to originals
    }
  })('');
  const there = new Set(all), pack = new Map();
  // A text file that a page lists itself (a licence notice that must travel with its data) belongs to the copy too.
  for (const pg of m.pages) for (const [u] of pg.f) {
    const f = decodeURIComponent(new URL(u, 'https://x' + pg.p).pathname).slice(1);
    if (f.endsWith('.txt') && fs.existsSync(path.join(root, f))) there.add(f);
  }
  const put = url => {
    let p = new URL(url, 'https://x/').pathname;
    if (!/(\/|\.html)$/.test(p)) p = p.replace(/^\/en\//, '/');
    p = p.replace(/\/index\.html$/, '/');
    const f = decodeURIComponent(p).slice(1) + (p.endsWith('/') ? 'index.html' : '');
    if (pack.has(p) || !there.has(f)) return;
    const body = fs.readFileSync(path.join(root, f));
    pack.set(p, [p, body.length, crypto.createHash('sha256').update(body).digest('hex').slice(0, 16)]);
  };
  const file = f => put('/' + f.split('/').map(encodeURIComponent).join('/'));
  // The home, the reader's own pages and what every page shares; pictures, atlas and search data (loaded by scripts).
  stamp('shell').forEach(put);
  ['/', '/en/', '/offline/', '/my-reading/', '/en/my-reading/', '/reader-privacy/', '/en/reader-privacy/'].forEach(put);
  all.filter(f => /^((en\/)?atlas|reader|vendor|search|thumbs)\//.test(f)).forEach(file);
  // Essays with their files and English page; full-text search; other editions and exercises after them; then whatever is left.
  const late = p => /^\/(variants|leetcode)\//.test(p);
  const putPage = pg => { put(pg.p); for (const [u] of pg.f) put(u.startsWith('/') ? u : pg.p + u); put('/en' + pg.p); };
  m.pages.filter(pg => !late(pg.p)).forEach(putPage);
  all.filter(f => f.startsWith('pagefind/')).forEach(file);
  m.pages.filter(pg => late(pg.p)).forEach(putPage);
  all.forEach(file);
  const files = [...pack.values()], bytes = files.reduce((a, f) => a + f[1], 0);
  fs.writeFileSync(path.join(root, 'offline-pack.json'), JSON.stringify({schema: 1, release: stamp('release'), bytes, files}));
  return {files: files.length, megabytes: +(bytes / 1048576).toFixed(1)};
}
module.exports = {build};
if (require.main === module) {
  if (process.argv.length !== 3) { console.error('usage: build-offline-pack.cjs PACKAGE_DIR'); process.exit(2); }
  console.log('Offline pack: ' + JSON.stringify(build(path.resolve(process.argv[2]))));
}
