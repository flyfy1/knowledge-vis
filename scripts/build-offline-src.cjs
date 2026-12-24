#!/usr/bin/env node
'use strict';
/* What a device needs to make the pages itself (specs/page-renderer.md, specs/offline.md), written into the publication package:
     offline-src/renderer.js            the page renderer (scripts/build-renderer.cjs), a classic script that sets KGRender
     offline-src/site.json              its siteData (scripts/lib/render-data.cjs)
     offline-src/<zh|en>/<page>.json.gz one page's sources for that language alone, {name: text}
   In deploy-pi.py after inject-offline.cjs: siteData needs the finished English pages. tests/render-pages.cjs then renders from these
   very files.
     node scripts/build-offline-src.cjs PACKAGE_DIR [--dates FILE] */
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { bundle } = require('./build-renderer.cjs');
const { build } = require('./lib/render.cjs');
const D = require('./lib/render-data.cjs');

const ROOT = path.resolve(__dirname, '..');
function write(pack, dates) {
  const out = path.join(pack, 'offline-src'), data = D.renderData(ROOT, { package: pack, dates });
  const pages = Object.keys(data.pages), sources = new Map(pages.map(p => [p, D.sourcesOf(ROOT, p)])), broken = [];
  // One JSON copy: siteData is only ever read, and render.cjs keeps what it made of it by object.
  const first = JSON.parse(JSON.stringify(data));
  D.addStrings(ROOT, data, p => { try { return build(p, sources.get(p), first).copy; } catch (e) { broken.push(p + ': ' + e.message); return { zh: {}, en: {} }; } });
  if (broken.length) throw new Error('pages that can\'t be rendered:\n' + broken.slice(0, 20).join('\n'));
  let bytes = 0;
  const put = (f, body) => { const at = path.join(out, f); fs.mkdirSync(path.dirname(at), { recursive: true }); fs.writeFileSync(at, body); };
  put('renderer.js', bundle().script);
  put('site.json', JSON.stringify(data));
  for (const [p, s] of sources) for (const lang of data.pages[p].single ? ['zh'] : ['zh', 'en']) {
    const one = { ...s }; delete one[`content.${lang === 'zh' ? 'en' : 'zh'}.md`];
    const z = zlib.gzipSync(JSON.stringify(one), { level: 9 });
    put(`${lang}/${p.replace(/\/$/, '')}.json.gz`, z); bytes += z.length;
  }
  return { pages: pages.length, megabytes: +(bytes / 1048576).toFixed(1) };
}
module.exports = { write };
if (require.main === module) {
  const args = process.argv.slice(2), i = args.indexOf('--dates'), dates = i < 0 ? {} : JSON.parse(fs.readFileSync(args.splice(i, 2)[1], 'utf8'));
  if (args.length !== 1) { console.error('usage: build-offline-src.cjs PACKAGE_DIR [--dates FILE]'); process.exit(2); }
  console.log('Offline sources: ' + JSON.stringify(write(path.resolve(args[0]), dates)));
}
