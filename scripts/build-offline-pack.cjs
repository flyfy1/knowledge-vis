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
const zlib = require('node:zlib');

// Everything, minus files that only tools and crawlers read and scripts that are never cached.
const web = f => !/\.(md|jsx|patch|xml|txt|map)$/.test(f) && !/(^|\/)(page\.json|layout\.html)$|^(analytics-release\.json|offline-pack(\.(zh|en))?\.json|site-registry\.json|og-image[^/]*\.png|google-analytics\.js|integ-gtm\.js|sw\.mjs)$|^offline-src\/|^pagefind\/pagefind-(ui|modular-ui|component-ui)\./.test(f);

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
  const out = {files: files.length, megabytes: +(bytes / 1048576).toFixed(1)};
  if (fs.existsSync(path.join(root, 'offline-src'))) for (const lang of ['zh', 'en']) out[lang] = sources(root, lang, stamp('release'), files);
  return out;
}

/* The source pack of one language (specs/offline.md "The source pack"): instead of finished pages, what the worker makes them
   from. offline-pack.<lang>.json: {schema: 2, release, lang, bytes, stored, alias, files: [[path, size, hash, stored size]]}. */
const TEXT = /\.(html|js|mjs|css|json|svg|txt|webmanifest)$|\/$/;
function sources(root, lang, release, all) {
  const site = JSON.parse(fs.readFileSync(path.join(root, 'offline-src/site.json'), 'utf8')), other = lang === 'zh' ? 'en' : 'zh', files = [], seen = new Map();
  const add = (p, f) => {
    const body = fs.readFileSync(path.join(root, f)), h = crypto.createHash('sha256').update(body).digest('hex').slice(0, 16);
    if (!seen.has(h)) seen.set(h, TEXT.test(p) ? Math.min(body.length, zlib.gzipSync(body).length) : body.length);
    files.push([p, body.length, h, seen.get(h)]);
  };
  // The worker makes these from the sources, for either language.
  const made = new Set();
  for (const p of Object.keys(site.pages)) for (const f of ['', 'copy.zh.js', 'copy.en.js', 'i18n.js', 'i18n.shell.js', 'refs.json', 'page.css']) made.add('/' + p + f);
  const inPage = p => { const m = p.match(/^\/(.+\/)figures\/[^/]+\.html$/); return !!m && !!site.pages[m[1]]; };
  const skip = p => {
    if (/^\/pagefind\/|^\/thumbs\/[^/]+\.json$|\.(py|sql|ts)$|^\/offline-pages\.json$/.test(p) || p.startsWith(`/thumbs/${other}/`)) return true;
    const root = p.replace(/^\/en\//, '/'), html = /(\/|\.html)$/.test(p);
    if (made.has(root) || inPage(root) || new RegExp(`/copy\\.${other}\\.js$`).test(p)) return true;
    if (!html) return false;
    // Of a page that is stored finished, one language: the English file, or the only one there is.
    return lang === 'zh' && p.startsWith('/en/'); // for English, a page without an English file stays (below)
  };
  const enOf = p => path.join(root, 'en', decodeURIComponent(p).slice(1), p.endsWith('/') ? 'index.html' : '');
  const own = p => { try { return !fs.lstatSync(enOf(p)).isSymbolicLink() && fs.realpathSync(enOf(p)).startsWith(fs.realpathSync(path.join(root, 'en')) + path.sep); } catch (e) { return false; } };
  // What is needed to open any page first, then the text, then the labs in the order of the full list.
  const fileOf = p => decodeURIComponent(p).slice(1) + (p.endsWith('/') ? 'index.html' : '');
  const rest = all.map(f => f[0]).filter(p => !skip(p) && !(lang === 'en' && /(\/|\.html)$/.test(p) && !p.startsWith('/en/') && own(p)));
  const early = p => /^\/(?:en\/)?(?:offline\/|my-reading\/|reader-privacy\/)?$|^\/[^/]+$|^\/(?:reader|vendor|search|icons)\//.test(p);
  rest.filter(early).forEach(p => add(p, fileOf(p)));
  add('/offline-pages.json', 'offline-pages.json');
  add('/offline-src/renderer.js', 'offline-src/renderer.js'); add('/offline-src/site.json', 'offline-src/site.json');
  for (const p of Object.keys(site.pages)) {
    const l = fs.existsSync(path.join(root, 'offline-src', lang, p.replace(/\/$/, '') + '.json.gz')) ? lang : 'zh', f = `offline-src/${l}/${p.replace(/\/$/, '')}.json.gz`;
    add('/' + f.split('/').map(encodeURIComponent).join('/'), f);
  }
  rest.filter(p => !early(p)).forEach(p => add(p, fileOf(p)));
  const bytes = files.reduce((a, f) => a + f[1], 0), stored = [...seen.values()].reduce((a, b) => a + b, 0);
  fs.writeFileSync(path.join(root, `offline-pack.${lang}.json`), JSON.stringify({schema: 2, release, lang, bytes, stored, alias: {'/pagefind/pagefind.js': '/search/offline-search.mjs'}, files}));
  return {files: files.length, megabytes: +(bytes / 1048576).toFixed(1), stored: +(stored / 1048576).toFixed(1)};
}
module.exports = {build};
if (require.main === module) {
  if (process.argv.length !== 3) { console.error('usage: build-offline-pack.cjs PACKAGE_DIR'); process.exit(2); }
  console.log('Offline pack: ' + JSON.stringify(build(path.resolve(process.argv[2]))));
}
