'use strict';
/* Browser check for offline reading (specs/offline.md). Needs a built publication package (the worker and the
   head block exist only there) served at OFFLINE_BASE_URL, e.g. https://knowledge.integ.life/ after a deploy, or
   a local package: python3 -m http.server 18871 --bind 127.0.0.1 --directory <package>.
   With OFFLINE_PKG_DIR=<that package> it also rewrites the release in sw.mjs and checks that the new worker
   takes over on the next navigation (the update flow); against production it only reports the live release.
   Run with NODE_PATH pointing at a Playwright install. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const BASE = (process.env.OFFLINE_BASE_URL || 'http://127.0.0.1:18871/').replace(/\/?$/, '/');
const PKG = process.env.OFFLINE_PKG_DIR;
const ESSAYS = (process.env.OFFLINE_PAGES || 'computing/systems/how-pcie-works/,physics/electromagnetism/what-travels-through-empty-space/').split(',');
const UNVISITED = process.env.OFFLINE_UNVISITED || 'economics/';

async function release(page) {
  return page.evaluate(() => navigator.serviceWorker.ready.then(reg => new Promise(resolve => {
    const ch = new MessageChannel();
    ch.port1.onmessage = e => resolve(e.data.release);
    (navigator.serviceWorker.controller || reg.active).postMessage({type: 'version'}, [ch.port2]);
  })));
}
// page.waitForFunction does not await an async predicate, so poll explicitly.
async function poll(page, fn, arg, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (await page.evaluate(fn, arg).catch(() => false)) return;
    await page.waitForTimeout(250);
  }
  throw new Error('Timed out: ' + fn.toString().slice(0, 80));
}
async function cachedPaths(page) {
  return page.evaluate(async () => {
    const out = [];
    for (const name of await caches.keys()) for (const r of await (await caches.open(name)).keys()) out.push(name + ' ' + new URL(r.url).pathname);
    return out;
  });
}

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  // Keep analytics out of the check entirely (fulfilled, never aborted).
  await context.route(/google-analytics\.com|googletagmanager\.com|cloudflareinsights\.com/, r => r.fulfill({status: 204, body: ''}));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    // 1. Online: first visit (uncontrolled) registers the worker; the loader reports the page so it is kept.
    await page.goto(BASE, {waitUntil: 'load'});
    const first = await release(page);
    console.log('worker active, release', first);
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, {timeout: 15000});
    await poll(page, async () => !!(await caches.match(new URL('/', location.href).href)));
    const titles = {};
    for (const essay of ESSAYS) {
      await page.goto(BASE + essay, {waitUntil: 'networkidle'});
      titles[essay] = await page.title();
    }
    await page.waitForTimeout(1500); // let the worker finish its cache writes
    const cached = await cachedPaths(page);
    for (const essay of ESSAYS) assert.ok(cached.some(c => c.endsWith('/' + essay)), 'cached ' + essay);

    // 2. Offline: visited pages render with their content, and none of their own-site requests fails
    //    (only the GA loader and Cloudflare's beacon are expected to); an unvisited page shows the fallback.
    await context.setOffline(true);
    const failed = [];
    page.on('requestfailed', r => failed.push(r.url()));
    for (const url of [BASE, ...ESSAYS.map(e => BASE + e)]) {
      failed.length = 0; errors.length = 0;
      await page.goto(url, {waitUntil: 'load'});
      await page.waitForTimeout(800);
      const text = (await page.locator('body').innerText()).trim();
      assert.ok(text.length > 400, 'offline content for ' + url + ' (' + text.length + ' chars)');
      assert.ok(!(await page.locator('#missing').count()), 'not the fallback: ' + url);
      if (titles[url.slice(BASE.length)]) assert.equal(await page.title(), titles[url.slice(BASE.length)]);
      const own = failed.filter(u => u.startsWith(new URL(BASE).origin) && !/\/google-analytics\.js|\/cdn-cgi\//.test(u));
      assert.deepEqual(own, [], 'own-site requests failed offline on ' + url);
      assert.deepEqual(errors, [], 'script errors offline on ' + url);
      const hasCanvasOrSvg = await page.locator('canvas, svg').count();
      console.log('offline OK', url, '| title:', await page.title(), '| text chars:', text.length, '| canvas/svg:', hasCanvasOrSvg, '| failed requests:', failed.length, '(GA/beacon only)');
    }
    await page.goto(BASE + UNVISITED, {waitUntil: 'load'});
    await page.waitForSelector('#missing:not([hidden])', {timeout: 5000});
    const saved = await page.locator('#saved li').count();
    console.log('offline fallback OK for unvisited', BASE + UNVISITED, '| saved pages listed:', saved);
    assert.ok(saved >= ESSAYS.length + 1);
    await context.setOffline(false);

    // 3. Update flow: a new deploy stamps a new release into sw.mjs; the next navigation installs it,
    //    skipWaiting + clients.claim hand over at once, the old shell cache is deleted, visited pages stay.
    if (PKG) {
      const file = path.join(PKG, 'sw.mjs');
      const next = first + '-next';
      fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/\/\*release\*\/[^\n]*?\/\*\/release\*\//, '/*release*/' + JSON.stringify(next) + '/*/release*/'));
      await page.goto(BASE, {waitUntil: 'load'});
      await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()));
      // 'activated', not just reg.active: the old shell is deleted during 'activating'.
      await poll(page, async n => {
        const reg = await navigator.serviceWorker.getRegistration();
        return !!(reg.active && reg.active.state === 'activated' && !reg.installing && !reg.waiting && (await caches.keys()).includes('visual-shell-' + n));
      }, next);
      await page.reload({waitUntil: 'load'});
      assert.equal(await release(page), next);
      const names = await page.evaluate(() => caches.keys());
      assert.ok(!names.includes('visual-shell-' + first), 'old shell cache removed: ' + names.join(', '));
      assert.ok((await cachedPaths(page)).some(c => c.endsWith('/' + ESSAYS[0])), 'visited pages kept across deploys');
      console.log('update OK:', first, '->', next, '| caches:', names.join(', '));
    } else {
      console.log('update flow: live release', first, '(rewrite check needs OFFLINE_PKG_DIR)');
    }
    assert.deepEqual(errors.filter(e => /serviceWorker|sw\.mjs|offline/i.test(e)), []);
    console.log('Offline browser check passed.');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exit(1); });
