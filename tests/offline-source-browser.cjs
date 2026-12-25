'use strict';
/* The source pack in Chromium with a phone's shape (specs/offline.md "The source pack"). Serves a built package itself, compressed
   like the edge does; an outage touches only this server and the test browser.
     PACK_DIR=<package> PACK_PROFILE=<empty directory> [PACK_LANG=en] [PACK_FROM=old] [PACK_MBIT=10] node tests/offline-source-browser.cjs
   PACK_FROM=old: the pack of finished files is saved first, then the switch is turned on. PACK_MBIT: a slow connection. */
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), zlib = require('node:zlib');
const assert = require('node:assert/strict'), {chromium} = require('playwright');
const DIR = process.env.PACK_DIR, PROFILE = process.env.PACK_PROFILE, LANG = process.env.PACK_LANG || 'zh', OLD = process.env.PACK_FROM === 'old', MBIT = +process.env.PACK_MBIT || 0;
if (!DIR || !PROFILE) throw new Error('PACK_DIR and PACK_PROFILE are needed');
const SITE = 'http://localhost:18951', other = LANG === 'zh' ? 'en' : 'zh', tree = l => l === 'en' ? '/en' : '';
const TYPES = {html: 'text/html; charset=utf-8', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webmanifest: 'application/manifest+json', txt: 'text/plain'};
let up = true, sent = 0, asked = new Set(); const sockets = new Set(), zipped = new Map();
const server = http.createServer((req, res) => {
  const url = new URL(req.url, SITE), p = url.pathname, file = path.join(DIR, decodeURIComponent(p), p.endsWith('/') ? 'index.html' : '');
  if (!file.startsWith(DIR) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end('no'); }
  const type = TYPES[p.endsWith('/') ? 'html' : p.split('.').pop()] || 'application/octet-stream', text = !/octet|png|jpeg/.test(type);
  if (text && !zipped.has(file)) zipped.set(file, zlib.gzipSync(fs.readFileSync(file)));
  const body = text ? zipped.get(file) : fs.readFileSync(file);
  if (url.searchParams.has('kgpack')) { sent += body.length; asked.add(p); }
  res.writeHead(200, {'Content-Type': type, ...(text ? {'Content-Encoding': 'gzip'} : {})}); res.end(body);
});
server.on('connection', s => { sockets.add(s); s.on('close', () => sockets.delete(s)); if (!up) s.destroy(); });
const cut = () => { up = false; for (const s of sockets) s.destroy(); };

let ctx, page, errors = [], failed = [];
async function launch(offline) {
  ctx = await chromium.launchPersistentContext(PROFILE, {viewport: {width: 390, height: 800}, isMobile: true, hasTouch: true, locale: LANG === 'zh' ? 'zh-CN' : 'en-US'});
  await ctx.route(u => u.origin !== SITE, r => r.abort());
  if (offline) await ctx.setOffline(true);
  page = ctx.pages()[0] || await ctx.newPage();
  page.on('pageerror', e => errors.push(new URL(page.url()).pathname + ': ' + e.message));
  ctx.on('requestfailed', r => { const u = new URL(r.url()); if (!r.serviceWorker() && u.origin === SITE && !/google-analytics|integ-gtm|sw\.mjs|offline-pack/.test(u.pathname) && !/ABORTED/.test((r.failure() || {}).errorText || '')) failed.push(new URL(page.url()).pathname + ' -> ' + u.pathname); });
}
const state = () => page.evaluate(() => window.KGPack && window.KGPack.state());
async function done(ms) {
  for (const end = Date.now() + ms; ;) {
    const s = await state();
    if (s && s.phase === 'done' && !s.newer) return s;
    if (s && /missing|space|old/.test(s.phase)) throw new Error('stopped: ' + JSON.stringify({...s, missing: s.missing.slice(0, 5)}));
    if (Date.now() > end) throw new Error('not done: ' + JSON.stringify(s));
    await page.waitForTimeout(250);
  }
}
// An invented reader who is signed in on this device only: notes and progress are written through the page's own code.
const ESSAY = tree(LANG) + '/physics/circuits/ohms-law/', FRAMED = tree(LANG) + '/math/calculus/what-is-eulers-number/';
const kept = () => page.evaluate(async () => { const s = window.KGReader.store, sort = l => l.sort((a, b) => (a.id || a.page) < (b.id || b.page) ? -1 : 1);
  const all = n => new Promise((ok, no) => { const r = s.db.transaction([n]).objectStore(n).getAll(); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  return JSON.stringify([sort(await all('notes')), sort((await all('progress')).map(({page, read, all: a, dirty}) => ({page, read, all: a, dirty})))]); });
const reading = async p => { await page.goto(SITE + p, {waitUntil: 'load'}); await page.waitForFunction(() => window.KGReader && window.KGReader.notes, null, {timeout: 15000}); await page.waitForTimeout(700); };
async function write() {
  await page.goto(SITE + ESSAY, {waitUntil: 'load'});
  await page.evaluate(async () => {
    localStorage.setItem('kg-reader', JSON.stringify({id: 'test-reader', name: 'Pilot'}));
    const db = await new Promise((ok, no) => { const r = indexedDB.open('kg-reader-test-reader', 1); r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('progress', {keyPath: 'page'}); r.result.createObjectStore('notes', {keyPath: 'id'}).createIndex('page', 'page'); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
    await new Promise(ok => { const t = db.transaction(['kv'], 'readwrite'); t.objectStore('kv').put('shared', 'mode'); t.objectStore('kv').put({id: 'test-reader', name: 'Pilot'}, 'reader'); t.oncomplete = ok; }); db.close();
  });
  for (const [p, text] of [[ESSAY, 'kept over the move'], [FRAMED, 'also kept']]) {
    await reading(p);
    for (const [i, button] of [[0, 0], [1, 1]]) {
      await page.evaluate(k => { const n = [...document.querySelectorAll('main p, .step p, article p')].filter(e => e.getClientRects().length && !e.closest('output,[aria-live]')).map(e => [...e.childNodes].find(c => c.nodeType === 3 && c.data.trim().length > 20)).filter(Boolean)[k]; n.parentElement.scrollIntoView({block: 'center', behavior: 'instant'}); const r = document.createRange(), a = n.data.search(/\S/); r.setStart(n, a); r.setEnd(n, a + 14); getSelection().removeAllRanges(); getSelection().addRange(r); }, i);
      await page.locator('kg-reader .tools').waitFor(); await page.locator('kg-reader .tools button').nth(button).tap();
      if (button) { await page.locator('kg-reader textarea').fill(text); await page.locator('kg-reader form button[type=submit]').tap(); }
      await page.waitForTimeout(500);
    }
    await page.evaluate(() => { const t = window.KGReader.tracker, all = t.sections.map(x => x.id); return window.KGReader.store.addProgress({page: t.page, all, read: all.slice(0, 2), pos: {section: all[1], frac: 0, lang: 'zh', at: Date.now()}}); });
  }
  const now = await kept(); assert.equal(JSON.parse(now)[0].length, 4, 'four notes written'); return now;
}
const usage = () => page.evaluate(async () => +((await navigator.storage.estimate()).usage / 1e6).toFixed(1));
async function save(query) {
  await page.goto(SITE + tree(LANG) + '/', {waitUntil: 'load'});
  await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(1000);
  await page.evaluate(l => localStorage.setItem('knowledge-lang', l), LANG);
  await page.goto(SITE + '/offline/' + query, {waitUntil: 'load'}); await page.waitForFunction(() => window.KGPack); await page.evaluate(() => window.KGPack.ready);
  if (query) await page.evaluate(l => { localStorage.setItem('kg-pack', JSON.stringify({...JSON.parse(localStorage.getItem('kg-pack') || '{}'), langs: [l]})); }, LANG);
  let cdp;
  if (MBIT) { cdp = await ctx.newCDPSession(page); await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', {offline: false, latency: 60, downloadThroughput: MBIT * 125000, uploadThroughput: 250000}); }
  sent = 0; asked = new Set(); const t = Date.now();
  await page.evaluate(() => { window.KGPack.start(); });
  await page.waitForFunction(() => /^(load|check)$/.test(window.KGPack.state().phase), null, {timeout: 60000}).catch(() => {});
  const s = await done(1800000); await page.waitForTimeout(1500);
  if (cdp) await cdp.detach();
  return {seconds: +((Date.now() - t) / 1000 - 1.5).toFixed(1), sentMB: +(sent / 1e6).toFixed(1), files: asked.size, storedMB: await usage(), listed: s.active.count};
}

(async () => {
  await new Promise((ok, no) => server.listen(18951, '127.0.0.1', ok).on('error', no));
  try {
    await launch();
    let before = null;
    if (OLD) { console.log('old pack', JSON.stringify(await save(''))); before = await write(); }
    console.log('source pack', JSON.stringify(await save('?pack=2')));
    const lists = await page.evaluate(async () => { const c = await caches.open('visual-pack-v1'), z = await caches.open('visual-pack-gz-v1'), a = await (await c.match('/__pack/active')).json(); let plain = 0; for (const k of await c.keys()) { const r = await c.match(k); if (!/(active|updater)$/.test(k.url) && !r.headers.get('X-Gz') && /^text|json|svg/.test(r.headers.get('Content-Type') || '')) plain++; } return {hashes: new Set(Object.values(a.files)).size, entries: (await c.keys()).filter(k => !/updater$/.test(k.url)).length + (await z.keys()).length, langs: a.langs, plain}; });
    assert.equal(lists.entries, lists.hashes + 1, 'nothing of the old pack is left'); assert.deepEqual(lists.langs, [LANG]);
    console.log('text entries that did not get smaller:', lists.plain);

    await ctx.close(); cut(); await launch(true);
    const site = JSON.parse(fs.readFileSync(path.join(DIR, 'offline-src/site.json'), 'utf8')), pages = Object.keys(site.pages);
    await page.goto(SITE + tree(LANG) + '/', {waitUntil: 'load'});
    if (before) {
      await reading(ESSAY); assert.equal(await kept(), before, 'notes and progress are the same records after the move');
      for (const p of [ESSAY, FRAMED]) { await reading(p); assert.equal(await page.evaluate(() => window.KGReader.notes.placed().size), 2, 'both notes stand on their words: ' + p); }
      console.log('notes and progress kept, notes on their words');
    }
    // Every essay: the same bytes as published.
    const wrong = [];
    for (const p of pages) {
      const got = await page.evaluate(async u => { const r = await fetch(u).catch(() => null); return r && r.text(); }, tree(LANG) + '/' + p);
      if (got !== fs.readFileSync(path.join(DIR, tree(LANG), p, 'index.html'), 'utf8')) wrong.push(p);
    }
    assert.ok(!wrong.length, wrong.length + ' pages with other bytes: ' + wrong.slice(0, 5)); console.log('pages identical offline:', pages.length);
    // Opened for real: no script error, no missing file, text there. All of them with PACK_ALL=1.
    const kinds = {}; for (const p of pages) { const k = JSON.parse(fs.readFileSync(path.join(__dirname, '..', p, 'page.json'), 'utf8')).layout; (kinds[k] = kinds[k] || []).push(p); }
    const open = process.env.PACK_ALL ? pages : Object.values(kinds).flatMap(l => l.filter((x, i) => i % Math.ceil(l.length / 9) === 0));
    const times = []; errors = []; failed = [];
    for (const p of [...open, 'atlas/', 'leetcode/', 'my-reading/']) {
      const t = Date.now(); await page.goto(SITE + tree(LANG) + '/' + p, {waitUntil: 'load', timeout: 20000}); times.push(Date.now() - t); await page.waitForTimeout(250);
      assert.equal(await page.locator('#not-saved').count(), 0, p); assert.ok((await page.locator('body').innerText()).length > 60, p + ' has text');
    }
    times.sort((a, b) => a - b);
    console.log('opened offline:', times.length, 'pages, median', times[times.length >> 1], 'ms, at most', times[times.length - 1], 'ms');
    console.log('script errors:', JSON.stringify([...new Set(errors)].slice(0, 12)), '\nfailed requests:', JSON.stringify([...new Set(failed)].slice(0, 12)));
    // The other language says so.
    await page.goto(SITE + tree(other) + '/' + pages[3], {waitUntil: 'load'}); assert.equal(await page.locator('#not-saved h1').count(), 1, 'says plainly that it is not saved');
    await page.locator('#not-saved a').first().click(); await page.waitForLoadState('load'); assert.equal(new URL(page.url()).pathname, tree(LANG) + '/' + pages[3]);
    // Search as the pages call it.
    const t = await page.evaluate(async () => { const a = performance.now(), pf = await import('/pagefind/pagefind.js'); await pf.options({}); await pf.init(); const b = performance.now(), r = await pf.search(document.documentElement.lang.startsWith('en') ? 'carnot cycle' : '标准差'), c = performance.now(); return {ready: Math.round(b - a), search: Math.round(c - b), first: (await r.results[0].data()).url, n: r.results.length}; });
    console.log('search', JSON.stringify(t)); assert.ok(t.n > 0);
    assert.deepEqual([[...new Set(errors)], [...new Set(failed)]], [[], []], 'no script error and no missing file');
    // The other language: from the network when there is one; saved as well after one press on /offline/.
    up = true; await ctx.setOffline(false); errors = [];
    const same = async (p, l) => assert.equal(await page.evaluate(async u => (await fetch(u)).text(), tree(l) + '/' + p), fs.readFileSync(path.join(DIR, tree(l), p, 'index.html'), 'utf8'), tree(l) + '/' + p);
    const lesson = 'physics/circuits/ohms-law/', essay = 'computing/systems/how-pcie-works/', shown = async p => { await page.goto(SITE + p, {waitUntil: 'load'}); await page.waitForTimeout(300); assert.equal(await page.locator('#not-saved').count(), 0, p); };
    for (const p of [lesson, essay]) { await shown(tree(other) + '/' + p); await same(p, other); }
    await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await done(60000); await page.locator('#packLang').click();
    await page.waitForFunction(() => window.KGPack.state().phase !== 'done', null, {timeout: 20000}); const both = await done(300000);
    assert.deepEqual([...both.active.langs].sort(), ['en', 'zh']); console.log('both languages stored:', await usage(), 'MB');
    cut(); await ctx.setOffline(true); failed = [];
    for (const l of ['zh', 'en']) for (const p of [lesson, essay, 'atlas/', '']) { await shown(tree(l) + '/' + p); if (p === lesson || p === essay) await same(p, l); }
    assert.equal(await page.evaluate(async u => (await fetch(u)).text(), '/' + lesson + 'i18n.js'), fs.readFileSync(path.join(DIR, lesson, 'i18n.js'), 'utf8'), 'with both languages the string table is the published one');
    assert.deepEqual([[...new Set(errors)], [...new Set(failed)]], [[], []], 'both languages offline');
    console.log('PASS source pack, ' + LANG);
  } finally { if (ctx) await ctx.close().catch(() => {}); server.close(); }
})().catch(e => { console.error('FAIL', e.message || e); process.exit(1); });
