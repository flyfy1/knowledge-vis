'use strict';
/* The ways to /offline/ and its one button (specs/offline.md "UI"), at 390 and 320 px, zh and en, without and with a login.
   Then a reader who saved everything with an earlier version meets this one: nothing is lost and nothing is asked.
     PACK_DIR=<package> [PACK_OLD=<package of the live version>] node tests/offline-entry-browser.cjs
   Serves the site itself on 18951; needs the local reader API (18990) and login (18991), see reader-lib.cjs. */
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const {SITE, assert, open, login, until, overflow} = require('./reader-lib.cjs');
const NEW = process.env.PACK_DIR, OLD = process.env.PACK_OLD, SHOTS = process.env.READER_SHOTS;
const TYPES = {html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webmanifest: 'application/manifest+json'};
let dir = NEW, asked = [];
const server = http.createServer((req, res) => {
  const url = new URL(req.url, SITE), p = decodeURIComponent(url.pathname), file = path.join(dir, p, p.endsWith('/') ? 'index.html' : '');
  if (url.searchParams.has('kgpack')) asked.push(p);
  if (!file.startsWith(dir) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end('no'); }
  res.writeHead(200, {'Content-Type': TYPES[p.endsWith('/') ? 'html' : p.split('.').pop()] || 'application/octet-stream'});
  res.end(fs.readFileSync(file));
});
const PAGES = ['/physics/circuits/ohms-law/', '/computing/ml/what-a-frontier-model-takes/', '/leetcode/4/', '/atlas/', '/my-reading/'];
const WORDS = {zh: ['存到本机，没网也能看', '离线阅读', '已全部存好 ✓', /不用登录，也不用安装/], en: ['Save for offline', 'Offline reading', 'Everything is saved ✓', /No login and no app needed/]};

(async () => {
  await new Promise((ok, no) => server.listen(18951, '127.0.0.1', ok).on('error', no));
  let ctx;
  try {
    for (const width of [390, 320]) for (const lang of ['zh', 'en']) for (const known of [false, true]) {
      const pre = lang === 'en' ? '/en' : '', w = WORDS[lang], name = [width, lang, known ? 'in' : 'out'].join('-');
      ctx = await open({viewport: {width, height: 780}, isMobile: true, hasTouch: true, locale: lang === 'zh' ? 'zh-CN' : 'en-GB'});
      const page = await ctx.newPage(), shot = n => SHOTS && page.screenshot({path: path.join(SHOTS, n + '-' + name + '.png')});
      await page.addInitScript(() => { window.shifts = []; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.shifts.push([e.value, ...e.sources.map(s => s.node && (s.node.id || s.node.className || s.node.nodeName))]); }).observe({type: 'layout-shift', buffered: true}); });
      await page.goto(SITE + pre + '/', {waitUntil: 'load'});
      if (known) { await login(page, 'entry' + Date.now() + '@example.test'); await page.goto(SITE + pre + '/', {waitUntil: 'load'}); }
      const entry = page.locator('#offlineEntry');
      assert.equal((await entry.innerText()).trim(), w[0]);
      const box = await entry.boundingBox(), search = await page.locator('#siteSearch').boundingBox(), fields = await page.locator('ul.domain-tiles').boundingBox();
      assert.ok(box.height >= 44 && box.y >= search.y + search.height && box.y + box.height <= fields.y, 'under the search box, before the fields');
      await page.waitForTimeout(1200);
      assert.equal((await entry.boundingBox()).y, box.y, 'stays where it is');
      const moved = (await page.evaluate(() => window.shifts)).filter(s => s.includes('offlineEntry'));
      assert.deepEqual(moved, []); assert.ok(await overflow(page) <= 0, 'home fits');
      assert.equal(await page.evaluate(() => !!window.KGPack), false, 'nothing extra is loaded');
      await shot('home');
      await entry.tap(); await page.waitForURL(SITE + pre + '/offline/');
      assert.equal(await page.locator('#missing:visible').count(), 0); assert.match(await page.locator('body').innerText(), w[3]);
      await until('one button', async () => (await page.locator('.wrap button:visible:not([data-lang])').count()) === 2); // save everything, clear
      assert.equal(await page.locator('.wrap select, .wrap table').count(), 0);
      await until('storage figure', async () => /MB/.test(await page.locator('#storage').innerText()));
      assert.ok(await overflow(page) <= 0, 'offline page fits'); await shot('offline');
      for (const p of PAGES) {
        await page.goto(SITE + pre + p, {waitUntil: 'load'});
        await page.locator('[data-il-switch]').tap();
        const link = page.locator('.kg-offline-link'); await link.waitFor();
        assert.equal(await link.innerText(), w[0]); assert.equal(await link.count(), 1);
        const b = await link.boundingBox(); assert.ok(b.height >= 36 && b.x >= 0 && b.x + b.width <= width, p + JSON.stringify(b));
        if (p === PAGES[0]) await shot('menu');
        await link.tap(); await page.waitForURL(SITE + pre + '/offline/');
      }
      if (known) {
        await page.goto(SITE + pre + PAGES[0], {waitUntil: 'load'}); await page.waitForFunction(() => window.KGReader);
        await page.locator('[data-il-menu-trigger]').tap();
        const item = page.locator('.il-menu-item', {hasText: w[1]}); await item.waitFor(); await shot('account');
        await item.tap(); await page.waitForURL(SITE + pre + '/offline/');
      }
      if (lang === 'en') { // the language button on the page itself
        await page.goto(SITE + '/offline/', {waitUntil: 'load'}); assert.match(await page.locator('body').innerText(), w[3]);
      }
      assert.deepEqual(ctx.errors.filter(e => !/AbortError|Failed to fetch|Load failed/.test(e)), []);
      await ctx.browser().close(); ctx = null;
      console.log('entry OK', name);
    }

    if (OLD) {
      /* Everything saved with the live version, a private note made; then this version is published. */
      dir = OLD;
      ctx = await open({viewport: {width: 390, height: 780}, isMobile: true, hasTouch: true});
      const page = await ctx.newPage(), active = () => page.evaluate(async () => { const r = await caches.match(location.origin + '/__pack/active', {cacheName: 'visual-pack-v1'}); if (!r) return null; const a = await r.json(); return {release: a.release, files: Object.keys(a.files).length}; });
      await page.goto(SITE + '/', {waitUntil: 'load'}); await login(page, 'saved' + Date.now() + '@example.test');
      await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await page.locator('#packGo').tap();
      await until('all saved', active, 240000); const before = await active();
      await page.evaluate(() => window.KGReader.store.addProgress({page: '/physics/circuits/ohms-law/', all: ['a', 'b'], read: ['a'], pos: {section: 'a', frac: 0, lang: 'zh', at: Date.now()}}));
      dir = NEW; asked = [];
      await page.goto(SITE + '/', {waitUntil: 'load'}); await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()));
      await until('updated', async () => { await page.waitForTimeout(500); const a = await active(); assert.ok(a, 'never without a complete copy'); return a.release !== before.release; }, 240000);
      const fetched = new Set(asked).size, total = (await active()).files;
      await page.goto(SITE + '/', {waitUntil: 'load'});
      await until('says so', async () => (await page.locator('#offlineEntry').innerText()).trim() === WORDS.zh[2]);
      if (SHOTS) await page.screenshot({path: path.join(SHOTS, 'home-saved.png')});
      const h = (await page.locator('#offlineEntry').boundingBox()).height; assert.equal(h, 44);
      assert.equal((await page.evaluate(() => window.KGReader.store.progress('/physics/circuits/ohms-law/'))).pct, 50, 'progress kept');
      await ctx.setOffline(true);
      for (const p of ['/', '/en/', '/offline/', '/en/offline/', '/en/physics/circuits/ohms-law/', '/leetcode/4/']) { await page.goto(SITE + p, {waitUntil: 'load'}); assert.ok(!(await page.locator('#missing:visible').count()), p); }
      await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await until('green line', async () => /全部存好了，可以离线使用/.test(await page.locator('#packTitle').innerText()));
      if (SHOTS) await page.screenshot({path: path.join(SHOTS, 'offline-saved.png')});
      console.log(JSON.stringify({before, fetchedForUpdate: fetched, total}));
    }
    console.log('Ways to the offline page: passed.');
  } catch (e) { if (ctx && SHOTS) await ctx.pages()[0].screenshot({path: path.join(SHOTS, 'failed.png')}).catch(() => {}); throw e; }
  finally { if (ctx) await ctx.browser().close(); server.close(); server.closeAllConnections(); }
})().then(() => process.exit(0), e => { console.error(e); process.exit(1); });
