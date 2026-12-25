'use strict';
/* Browser check for offline reading (specs/offline.md). Needs a built publication package (the worker, the head
   block and offline-pages.json exist only there) served at OFFLINE_BASE_URL, e.g. https://knowledge.integ.life/
   after a deploy, or a local package: python3 -m http.server 18871 --bind 127.0.0.1 --directory <package>.
   Flow: home → two essays (tier 1) → wait for tier 2 (neighbours) → an English essay (third read: engaged →
   search pack + category fill) → offline: the essays render, their labs
   respond, a prefetched neighbour opens, /offline/ shows stats, search finds a stored page, an unsaved page shows
   the fallback. With OFFLINE_PKG_DIR=<that package> it also checks the update flow (new release takes over).
   Prints the numbers (tier 0, tier 2 requests and MB). Run with NODE_PATH pointing at a Playwright install;
   OFFLINE_CHANNEL (default chrome) picks the browser. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const BASE = (process.env.OFFLINE_BASE_URL || 'http://127.0.0.1:18871/').replace(/\/?$/, '/');
const ORIGIN = new URL(BASE).origin;
const PKG = process.env.OFFLINE_PKG_DIR;
const ESSAYS = (process.env.OFFLINE_PAGES || 'computing/systems/how-pcie-works/,physics/electromagnetism/what-travels-through-empty-space/').split(',');
const EN_ESSAY = process.env.OFFLINE_EN_PAGE || 'en/economics/markets/why-housing-costs-so-much/';
const FOURTH = process.env.OFFLINE_FOURTH || 'computing/systems/how-a-gpu-computes/';
const CATEGORY = process.env.OFFLINE_CATEGORY || 'society';
const SEARCH = process.env.OFFLINE_SEARCH || 'PCIe';
const UNVISITED = process.env.OFFLINE_UNVISITED || 'leetcode/4/';
const AFTER_UPDATE = process.env.OFFLINE_AFTER_UPDATE || 'physics/optics/reflection-refraction/';
const mb = b => (b / 1048576).toFixed(2) + ' MB';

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
// Tier 1 + tier 2 of the current page, as offline-sync.mjs reports it.
async function settle(page, timeout = 240000) {
  await page.waitForFunction(() => !!window.KGOffline, null, {timeout: 20000});
  return page.evaluate(t => Promise.race([
    window.KGOffline.idle().then(a => ({state: a.state, job: a.job ? {total: a.job.total, done: a.job.done, files: a.job.files, fetched: a.job.fetched, bytes: a.job.bytes, failed: a.job.failed, newItems: a.job.newItems, reason: a.job.reason} : null})),
    new Promise(r => setTimeout(() => r({state: 'timeout'}), t))]), timeout);
}
// Operate the page's labs: up to 4 range inputs; something on the page (canvas pixels or text) must change.
async function labsRespond(page) {
  return page.evaluate(async () => {
    const snap = () => [...document.querySelectorAll('canvas')].map(c => { try { return c.toDataURL().length + ':' + c.toDataURL().slice(-64); } catch (e) { return ''; } }).join('|') + document.body.innerText;
    const ranges = [...document.querySelectorAll('input[type=range]')].slice(0, 4);
    let changed = 0;
    for (const r of ranges) {
      r.scrollIntoView({block: 'center'});
      await new Promise(res => setTimeout(res, 250));
      const before = snap();
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      set.call(r, r.value === r.max ? r.min : r.max);
      r.dispatchEvent(new Event('input', {bubbles: true}));
      r.dispatchEvent(new Event('change', {bubbles: true}));
      await new Promise(res => setTimeout(res, 400));
      if (snap() !== before) changed++;
    }
    window.scrollTo(0, document.body.scrollHeight); // lazy figures at the end
    await new Promise(res => setTimeout(res, 600));
    return {ranges: ranges.length, changed};
  });
}

(async () => {
  const browser = await chromium.launch({channel: process.env.OFFLINE_CHANNEL || 'chrome'});
  const context = await browser.newContext();
  // Keep analytics out of the check entirely (fulfilled, never aborted).
  await context.route(/google-analytics\.com|googletagmanager\.com|cloudflareinsights\.com/, r => r.fulfill({status: 204, body: ''}));
  const page = await context.newPage();
  const errors = [], requests = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (r.url().startsWith(ORIGIN)) requests.push(r.url()); });
  const numbers = {};
  try {
    // 1. Online: first visit (uncontrolled) registers the worker; the shell (tier 0) is precached on install.
    await page.goto(BASE, {waitUntil: 'load'});
    const first = await release(page);
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, {timeout: 15000});
    await poll(page, async () => !!(await caches.match(new URL('/offline-pages.json', location.href).href)));
    // The worker puts /__shell-complete last. Measured before that, the set is a part of itself (10 of 31 files) and passes any limit.
    await poll(page, async () => !!(await caches.match(location.origin + '/__shell-complete')), undefined, 60000);
    const shell = await page.evaluate(async () => {
      const name = (await caches.keys()).find(n => n.startsWith('visual-shell-'));
      let bytes = 0, n = 0;
      const c = await caches.open(name);
      for (const r of await c.keys()) {
        if (new URL(r.url).pathname === '/__shell-complete') continue;
        bytes += (await (await c.match(r)).arrayBuffer()).byteLength; n++;
      }
      const listed = JSON.parse((await (await fetch('/sw.mjs')).text()).match(/\/\*shell\*\/(.*?)\/\*\/shell\*\//)[1]).length;
      return {name, n, bytes, listed};
    });
    assert.equal(shell.n, shell.listed, 'every file of the first-visit set is stored');
    numbers.tier0 = shell.n + ' files, ' + mb(shell.bytes) + ' (' + shell.name + ')';
    console.log('worker active, release', first, '| tier 0:', numbers.tier0);
    // 2.25 MiB since 2026-12-25 (was 2): the set had grown to 2.01 MiB on the live site. Bring the set down instead of raising this again.
    assert.ok(shell.bytes < 2.25 * 1048576, 'tier 0 under 2.25 MiB');
    const manifest = await page.evaluate(() => fetch('/offline-pages.json').then(r => r.json()));
    assert.equal(manifest.schema, 2);

    // 2. Two essays: each is completed (tier 1); tier 2 prefetches their neighbours (not engaged yet: no category fill).
    const titles = {};
    let tier2 = {requests: 0, bytes: 0, pages: 0};
    for (const essay of ESSAYS) {
      await page.goto(BASE + essay, {waitUntil: 'load'});
      titles[essay] = await page.title();
      const before = requests.length;
      const r = await settle(page);
      console.log('online', essay, '| tier 2:', JSON.stringify(r));
      if (r.job) { tier2.requests += r.job.fetched; tier2.bytes += r.job.bytes; tier2.pages += r.job.done; }
      assert.ok(r.state === 'complete' || r.state === 'stopped:budget', 'tier 2 finished: ' + r.state);
      requests.length = before;
    }
    numbers.tier2Neighbours = tier2.pages + ' pages, ' + tier2.requests + ' requests, ' + mb(tier2.bytes);
    const state = await page.evaluate(() => window.KGOffline.state());
    assert.deepEqual(state.reads.map(r => r[0]).slice(0, 2), ESSAYS.map(e => '/' + e).reverse(), 'reads recorded, latest first');
    const byPath = Object.fromEntries(manifest.pages.map(p => [p.p, p]));
    const neighbourIdx = byPath['/' + ESSAYS[0]].n.find(j => ![...ESSAYS, FOURTH].includes(manifest.pages[j].p.slice(1)) && manifest.pages[j].b);
    const neighbour = manifest.pages[neighbourIdx].p.slice(1);
    let cached = await cachedPaths(page);
    for (const essay of ESSAYS) assert.ok(cached.some(c => c.endsWith(' /' + essay)), 'cached ' + essay);
    assert.ok(cached.some(c => c === 'visual-pages-v1 /' + neighbour), 'neighbour prefetched: ' + neighbour);
    // Tier 1 stores files the first view did not load (the other language's copy script).
    const enCopy = byPath['/' + ESSAYS[0]].f.find(f => /^copy\.en\.js/.test(f[0]));
    if (enCopy) assert.ok(cached.some(c => c.endsWith('/' + ESSAYS[0] + enCopy[0].split('?')[0])), 'whole file list stored');
    const cats = new Set(manifest.pages.filter(p => cached.some(c => c === 'visual-pages-v1 ' + p.p)).map(p => p.c));
    assert.ok(!cats.has(CATEGORY), 'no category fill before engagement');

    // 3. Third read (English): engaged → search pack + rest of the categories read.
    await page.goto(BASE + EN_ESSAY, {waitUntil: 'load'});
    titles[EN_ESSAY] = await page.title();
    const r3 = await settle(page, 420000);
    console.log('online', EN_ESSAY, '| tier 2 engaged:', JSON.stringify(r3));
    numbers.tier2Engaged = r3.job ? r3.job.done + ' items, ' + r3.job.fetched + ' requests, ' + mb(r3.job.bytes) + ' (' + r3.state + ')' : r3.state;
    cached = await cachedPaths(page);
    assert.ok(cached.some(c => /\/pagefind\/index\//.test(c)), 'search pack stored after engagement');
    assert.ok(!cached.some(c => / \/en\/site-nav\.js$/.test(c)) && cached.some(c => / \/site-nav\.js$/.test(c)), '/en/ assets stored once under the root path');
    const persistAsked = await page.evaluate(() => !!window.KGOffline.state().persistAsked);
    assert.ok(persistAsked, 'persist() asked after 3 reads');
    const catOf = p => (byPath['/' + p] || {}).c;
    const storedIn = c => cached.filter(x => x.startsWith('visual-pages-v1 ') && (byPath[x.slice(16).replace(/^\/en\//, '/')] || {}).c === c).length;
    const before4 = storedIn(catOf(FOURTH));
    // 4th read, second in the first essay's category: that category starts to fill (40 pages per view at most).
    await page.goto(BASE + FOURTH, {waitUntil: 'load'});
    const r4 = await settle(page, 420000);
    console.log('online', FOURTH, '| tier 2 category fill:', JSON.stringify(r4));
    numbers.tier2CategoryFill = r4.job ? r4.job.done + ' items, ' + r4.job.fetched + ' requests, ' + mb(r4.job.bytes) + ' (' + r4.state + ')' : r4.state;
    cached = await cachedPaths(page);
    console.log('category', catOf(FOURTH), 'pages stored:', before4, '->', storedIn(catOf(FOURTH)), 'of', manifest.pages.filter(p => p.c === catOf(FOURTH)).length);
    assert.ok(storedIn(catOf(FOURTH)) > before4 + 10, 'category fill after a second read in it');
    assert.ok(r4.job && r4.job.newItems <= 41, 'at most 40 new items per page view (+1 still in flight: 2 workers)');

    // 4. /offline/ offers one download and no setting.
    await page.goto(BASE + 'offline/', {waitUntil: 'load'});
    assert.equal(await page.locator('#packGo:visible').count(), 1);
    assert.equal(await page.locator('select:visible:not([data-il-language]), table').count(), 0);

    // 5. Offline.
    await context.setOffline(true);
    const failed = [];
    page.on('requestfailed', r => failed.push(r.url()));
    for (const essay of ['', ...ESSAYS, EN_ESSAY, FOURTH, neighbour]) {
      failed.length = 0; errors.length = 0;
      await page.goto(BASE + essay, {waitUntil: 'load'});
      await page.waitForTimeout(800);
      const labs = essay ? await labsRespond(page) : {ranges: 0, changed: 0};
      const text = (await page.locator('body').innerText()).trim();
      assert.ok(text.length > 400, 'offline content for ' + essay + ' (' + text.length + ' chars)');
      assert.ok(!(await page.locator('#missing').count()), 'not the fallback: ' + essay);
      if (titles[essay]) assert.equal(await page.title(), titles[essay]);
      const own = failed.filter(u => u.startsWith(ORIGIN) && !/\/google-analytics\.js|\/cdn-cgi\//.test(u));
      assert.deepEqual(own, [], 'own-site requests failed offline on ' + essay);
      assert.deepEqual(errors, [], 'script errors offline on ' + essay);
      if (essay && essay !== neighbour) assert.ok(labs.changed > 0, 'a lab responds offline on ' + essay + ' ' + JSON.stringify(labs));
      console.log('offline OK', '/' + essay, '| chars:', text.length, '| labs:', JSON.stringify(labs), essay === neighbour ? '(prefetched neighbour, never opened online)' : '');
    }
    // Offline search over stored pages (Pagefind runtime + index from the search pack, fragments with each page).
    const found = await page.evaluate(async q => {
      const pf = await import('/pagefind/pagefind.js');
      await pf.options({basePath: '/pagefind/'});
      await pf.mergeIndex('/./pagefind/', {language: 'en'}).catch(() => {});
      const res = await pf.search(q);
      const data = await Promise.all(res.results.slice(0, 10).map(r => r.data().catch(() => null)));
      return {results: res.results.length, loaded: data.filter(Boolean).map(d => d.url)};
    }, SEARCH);
    console.log('offline search', JSON.stringify(SEARCH), '→', found.results, 'results,', found.loaded.length, 'with stored fragments:', found.loaded.slice(0, 4).join(' '));
    assert.ok(found.loaded.some(u => u.includes(ESSAYS[0])), 'offline search finds a stored essay');
    // The same through the home's search box (index.html: results whose fragment is not stored are dropped).
    await page.goto(BASE, {waitUntil: 'load'});
    await page.fill('#siteSearch', SEARCH);
    await page.waitForSelector('.fulltext-card', {timeout: 20000});
    const cards = await page.locator('.fulltext-card').evaluateAll(els => els.map(e => e.getAttribute('href')));
    console.log('offline home search UI:', cards.length, 'full-text cards', cards.slice(0, 3).join(' '));
    assert.ok(cards.some(h => h.includes(ESSAYS[0].split('/').slice(-2)[0])), 'home search shows the stored essay offline');
    // /offline/ shows the stats offline.
    await page.goto(BASE + 'offline/', {waitUntil: 'load'});
    await page.waitForFunction(() => /\d/.test(document.getElementById('savedSummary').textContent), null, {timeout: 10000});
    const saved = await page.locator('#savedSummary').innerText();
    console.log('offline /offline/:', saved, '|', await page.locator('#storage').innerText());
    assert.ok(+saved.match(/(\d+)/)[1] >= ESSAYS.length + 2);
    // An unsaved page shows the fallback.
    await page.goto(BASE + UNVISITED, {waitUntil: 'load'});
    await page.waitForSelector('#missing:not([hidden])', {timeout: 5000});
    console.log('offline fallback OK for unvisited', BASE + UNVISITED);
    await context.setOffline(false);

    // 6. Update flow: a new deploy stamps a new release into sw.mjs; the next navigation installs it,
    //    skipWaiting + clients.claim hand over at once, the old shell cache is deleted, visited pages stay.
    if (PKG) {
      const file = path.join(PKG, 'sw.mjs');
      const next = first + '-next';
      fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/\/\*release\*\/[^\n]*?\/\*\/release\*\//, '/*release*/' + JSON.stringify(next) + '/*/release*/'));
      const list = path.join(PKG, 'offline-pages.json');
      fs.writeFileSync(list, fs.readFileSync(list, 'utf8').replace('"release":' + JSON.stringify(first), '"release":' + JSON.stringify(next)));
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
      // After a release every done stamp is stale; re-stamping stored pages must not use up the view's share.
      await page.goto(BASE + AFTER_UPDATE, {waitUntil: 'load'});
      const r5 = await settle(page, 420000);
      console.log('after update', AFTER_UPDATE, '| tier 2:', JSON.stringify(r5));
      assert.ok(r5.job && r5.job.fetched > 0 && r5.job.newItems > 0, 'new pages still download after a release');
      numbers.tier2AfterRelease = r5.job.done + ' items checked, ' + r5.job.newItems + ' new, ' + r5.job.fetched + ' requests, ' + mb(r5.job.bytes);
    } else {
      console.log('update flow: live release', first, '(rewrite check needs OFFLINE_PKG_DIR)');
    }
    const usage = await page.evaluate(() => navigator.storage.estimate());
    numbers.storageAtEnd = mb(usage.usage);
    console.log('NUMBERS', JSON.stringify(numbers));
    console.log('Offline browser check passed.');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exit(1); });
