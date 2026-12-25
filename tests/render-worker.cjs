#!/usr/bin/env node
'use strict';
/* The page renderer in Chrome's service worker against the published files (specs/page-renderer.md, "In a browser"):
     python3 scripts/deploy-pi.py --package PACKAGE_DIR
     node tests/render-worker.cjs PACKAGE_DIR [--slow N]
   The worker gets the siteData and the sources of a page, renders it, and the page's bytes must equal the package's, for every
   page in zh and en. --slow N also times the 12 longest pages with the processor N times slower. Needs playwright; port 18951. */
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const { chromium } = require('playwright');
const { bundle } = require('../scripts/build-renderer.cjs');
const D = require('../scripts/lib/render-data.cjs');
const ROOT = path.resolve(__dirname, '..'), args = process.argv.slice(2), i = args.indexOf('--slow'), slow = i < 0 ? 0 : +args.splice(i, 2)[1];
const PACK = path.resolve(args[0]), json = fs.readFileSync(path.join(PACK, 'offline-src/site.json')), pages = Object.keys(JSON.parse(json).pages);
const WORKER = `import {render} from '/renderer.mjs';
let data;
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (!u.pathname.startsWith('/rendered/')) return;
  e.respondWith((async () => { try {
    data = data || await (await fetch('/data')).json();
    const [lang, ...rest] = u.pathname.slice(10).split('/'), page = rest.join('/'), sources = await (await fetch('/sources/' + page)).json(), t = performance.now(), r = render(page, lang, sources, data);
    return new Response(r ? r.files["index.html"] : null, {status: r ? 200 : 205, headers: {'X-Ms': String(performance.now() - t)}});
  } catch (err) { return new Response(String(err), {status: 500}); } })()); });`;
const server = http.createServer((q, s) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const send = (type, body) => { s.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }); s.end(body); };
  if (p === '/') return send('text/html', '<!doctype html><title>renderer</title>');
  if (p === '/worker.mjs') return send('text/javascript', WORKER);
  if (p === '/renderer.mjs') return send('text/javascript', bundle().module);
  if (p === '/data') return send('application/json', json);
  if (p.startsWith('/sources/') && pages.includes(p.slice(9))) return send('application/json', JSON.stringify(D.sourcesOf(ROOT, p.slice(9))));
  s.writeHead(404); s.end(); // /rendered/ must never reach the server
});
(async () => {
  await new Promise((r, j) => { server.on('error', j); server.listen(18951, '127.0.0.1', r); });
  const browser = await chromium.launch(), bad = [], ms = [];
  let same = 0;
  try {
    const page = await browser.newPage(); await page.goto('http://127.0.0.1:18951/');
    await page.evaluate(async () => { const ready = new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true })); await navigator.serviceWorker.register('/worker.mjs', { type: 'module' }); await ready; });
    const get = (lang, p) => page.evaluate(async u => { const r = await fetch(u), b = new Uint8Array(await r.arrayBuffer()); let s = ''; for (let k = 0; k < b.length; k += 32768) s += String.fromCharCode(...b.subarray(k, k + 32768)); return { status: r.status, ms: +r.headers.get('X-Ms'), body: btoa(s) }; }, `/rendered/${lang}/${p}`);
    for (const lang of ['zh', 'en']) for (const p of pages) {
      const got = await get(lang, p), file = path.join(PACK, lang === 'en' ? 'en' : '', p, 'index.html'), body = Buffer.from(got.body, 'base64');
      if (got.status === 205) continue;
      if (got.status !== 200) bad.push(`${lang} ${p}: ${body}`.slice(0, 300));
      else if (!body.equals(fs.readFileSync(file))) bad.push(`${lang} ${p}: ${body.length} bytes differ from the published ${fs.statSync(file).size}`);
      else same++;
      ms.push([got.ms, p]);
    }
    ms.sort((a, b) => a[0] - b[0]);
    console.log(`${bad.length ? 'FAIL' : 'PASS'} page renderer in a service worker: ${same} of ${ms.length} pages identical; ${ms[ms.length >> 1][0].toFixed(1)} ms median, ${ms[ms.length - 1][0].toFixed(0)} ms at most`);
    if (bad.length) console.log(bad.slice(0, 20).join('\n'));
    if (slow) { // a worker can't be slowed down from here, a page can: the same module, imported by the page
      const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: slow });
      const longest = [...new Set(ms.slice(-24).map(x => x[1]))].slice(-12);
      const t = await page.evaluate(async list => { const t0 = performance.now(), { render } = await import('/renderer.mjs'), t1 = performance.now(), text = await (await fetch('/data')).text(), t2 = performance.now(), data = JSON.parse(text), t3 = performance.now(), out = [];
        for (const p of list) { const s = await (await fetch('/sources/' + p)).json(), a = performance.now(); render(p, 'zh', s, data); out.push(performance.now() - a); }
        return { load: t1 - t0, parse: t3 - t2, first: out[0], rest: out.slice(1).sort((a, b) => a - b) }; }, longest);
      console.log(`processor ${slow} times slower: load the renderer ${t.load.toFixed(0)} ms, parse siteData ${t.parse.toFixed(0)} ms, first page ${t.first.toFixed(0)} ms, the other long pages ${t.rest[t.rest.length >> 1].toFixed(0)} ms median, ${t.rest[t.rest.length - 1].toFixed(0)} ms at most`);
    }
  } finally { await browser.close(); server.closeAllConnections(); server.close(); }
  process.exitCode = bad.length ? 1 : 0;
})().catch(e => { console.error(e); process.exit(1); });
