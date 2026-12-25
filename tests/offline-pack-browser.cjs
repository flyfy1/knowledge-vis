'use strict';
/* "Save everything" in a real browser with a phone's shape (specs/offline.md "The pack"). Serves a built package itself,
   so that an outage touches nothing but this server: it can be down, hang, answer with a Wi-Fi login page, or publish a
   new version half way.
     PACK_DIR=<package> node tests/offline-pack-browser.cjs
   Port 18951, because the local reader API (18990, KAPI_NOTES=own or shared) and login (18991) know the site there. */
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), crypto = require('node:crypto');
const {chromium} = require('playwright');
const {SITE, assert, prepare, login, until, open, sync} = require('./reader-lib.cjs');
const DIR = process.env.PACK_DIR, SHOTS = process.env.READER_SHOTS, PROFILE = process.env.PACK_PROFILE;
if (!DIR || !PROFILE) throw new Error('PACK_DIR and PACK_PROFILE (an empty directory) are needed');
const TYPES = {html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webmanifest: 'application/manifest+json'};
const listA = JSON.parse(fs.readFileSync(path.join(DIR, 'offline-pack.json'), 'utf8'));
const hash = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 16);

/* ---------- the server ---------- */
const workers = [], hung = [];
let mode = 'up', asked = [], over = new Map(), gone = new Set(), slow = 0;
const sockets = new Set();
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, SITE), p = url.pathname;
  if (mode === 'down') return req.socket.destroy();
  if (mode === 'hang') { hung.push(p); return; }
  if (url.searchParams.has('kgpack')) asked.push(p);
  if (mode === 'portal') { res.writeHead(200, {'Content-Type': 'text/html'}); return res.end('<html><head><title>Wi-Fi</title></head><body>Please log in</body></html>'); }
  if (p === '/sw.mjs') workers.push((String(over.get(p) || '').match(/release-\w/) || ['a'])[0]);
  if (slow) await new Promise(r => setTimeout(r, slow));
  const file = path.join(DIR, decodeURIComponent(p), p.endsWith('/') ? 'index.html' : '');
  if (gone.has(p) || !(over.has(p) || (file.startsWith(DIR) && fs.existsSync(file) && fs.statSync(file).isFile()))) { res.writeHead(404); return res.end('no'); }
  res.writeHead(200, {'Content-Type': TYPES[(p.endsWith('/') ? 'html' : p.split('.').pop())] || 'application/octet-stream'});
  res.end(over.get(p) || fs.readFileSync(file));
});
server.on('connection', s => { sockets.add(s); s.on('close', () => sockets.delete(s)); });
const turn = m => { mode = m; if (m !== 'up') for (const s of sockets) s.destroy(); };
function publish(release, changed) {
  const files = listA.files.map(f => f.slice());
  for (const [p, body] of Object.entries(changed)) over.set(p, Buffer.from(body));
  for (const f of files) if (over.has(f[0])) { f[1] = over.get(f[0]).length; f[2] = hash(over.get(f[0])); }
  over.set('/offline-pack.json', Buffer.from(JSON.stringify({...listA, release, files})));
  over.set('/sw.mjs', Buffer.from(fs.readFileSync(path.join(DIR, 'sw.mjs'), 'utf8').replace(JSON.stringify(listA.release), JSON.stringify(release))));
}

/* ---------- the browser ---------- */
let ctx, page, failed = [];
async function launch(offline) {
  ctx = await chromium.launchPersistentContext(PROFILE, {...(process.env.PACK_CHANNEL ? {channel: process.env.PACK_CHANNEL} : {}), viewport: {width: 390, height: 800}, isMobile: true, hasTouch: true, locale: 'zh-CN'});
  await prepare(ctx);
  // The installed app: what the pages can see of it.
  await ctx.addInitScript(() => { const real = matchMedia.bind(window); window.matchMedia = q => /display-mode:\s*standalone/.test(q) ? {matches: !!localStorage.getItem('test-installed'), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}} : real(q); });
  failed = [];
  // The worker itself fetches a fresh updater in the background (sw.mjs); the page gets the saved one, checked below.
  ctx.on('requestfailed', r => { if (r.url().startsWith(SITE) && !(r.serviceWorker() && r.url() === SITE + '/offline-pack.mjs') && !/google-analytics|integ-gtm|sw\.mjs/.test(r.url()) && !/ERR_ABORTED/.test((r.failure() || {}).errorText || '')) failed.push(r.url()); });
  if (offline) await ctx.setOffline(true);
  page = ctx.pages()[0] || await ctx.newPage();
}
const phase = () => page.evaluate(() => window.KGPack && window.KGPack.state().phase);
const pack = () => page.evaluate(() => window.KGPack.state());
const at = (p, ms = 180000) => until('phase ' + p, async () => (await phase()) === p, ms);
const shot = async name => { if (SHOTS) await page.screenshot({path: SHOTS + '/' + name + '.png'}); };

(async () => {
  await new Promise((ok, no) => server.listen(+new URL(SITE).port, '127.0.0.1', ok).on('error', no));
  const who = 'pilot' + Date.now() + '@example.test', out = {};
  try {
    /* 1. One download, interrupted in every way. */
    await launch();
    await page.goto(SITE + '/', {waitUntil: 'load'});
    await login(page, who);
    assert.equal(await page.evaluate(() => !!window.KGPack), false, 'not loaded for a reader who did not ask');
    await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await page.waitForFunction(() => window.KGPack);
    await page.evaluate(() => window.KGPack.ready); await page.waitForTimeout(800);
    await shot('o-idle-390');
    slow = 4;
    await page.locator('#packGo').click();
    await at('load');
    await until('a fifth', async () => (await pack()).files > listA.files.length / 5, 120000);
    await shot('o-load-390');
    turn('down'); await at('wait', 40000); await shot('o-wait-390');
    turn('portal'); await page.waitForTimeout(9500); assert.equal(await phase(), 'wait', 'a login page counts as no network');
    // The app is closed half way; the next start asks only for the rest. What is there can be read meanwhile.
    const before = (await pack()).files;
    await ctx.close(); turn('down'); await launch(true);
    const early = listA.files.map(f => f[0]).filter(p => /^\/[^/]+\/[^/]+\/[^/]+\/$/.test(p))[3];
    await page.goto(SITE + early, {waitUntil: 'load'}); assert.ok(!(await page.title()).includes('离线阅读'), 'half a download already opens ' + early);
    await ctx.setOffline(false); turn('up'); asked = [];
    await page.goto(SITE + '/offline/', {waitUntil: 'load'});
    await at('load');
    // A new version is published in the middle; one file is not there at all.
    await until('half', async () => (await pack()).files > listA.files.length / 2, 120000);
    const last = listA.files[listA.files.length - 1][0], essay = '/physics/circuits/ohms-law/';
    gone.add(last);
    publish('release-b', {[essay]: fs.readFileSync(path.join(DIR, essay, 'index.html'), 'utf8').replace('</title>', ' (B)</title>')});
    await at('missing');
    await shot('o-missing-390');
    assert.deepEqual((await pack()).missing, [last]); assert.match(await page.locator('#packMissing').innerText(), new RegExp(last.split('/').pop() || last.split('/').at(-2)));
    assert.ok(new Set(asked).size <= listA.files.length - before + 12, 'only what was missing: ' + new Set(asked).size + ' after ' + before);
    gone.delete(last); asked = []; slow = 0;
    await page.locator('#packGo').click(); await at('done');
    out.fetchedForMissing = asked.filter(p => p !== '/offline-pack.json').length;
    await page.waitForTimeout(500); await shot('o-done-390');
    assert.match(await page.locator('#packTitle').innerText(), /全部存好了，可以离线使用/); assert.match(await page.locator('#packText').innerText(), /上次核对/);
    const total = new Set(listA.files.map(f => f[2])).size;
    assert.equal(await page.evaluate(async () => (await (await caches.open('visual-pack-v1')).keys()).length), total + 1, 'every file, one list, nothing else');
    // The compact copy (?pack=2) is off unless a reader switches it on.
    assert.deepEqual(await page.evaluate(async () => {
      const active = await (await caches.match('/__pack/active', {cacheName: 'visual-pack-v1'})).json();
      return {form: JSON.parse(localStorage.getItem('kg-pack')).form || 0, compressed: await caches.has('visual-pack-gz-v1'), languages: active.langs || 0, sources: Object.keys(active.files).filter(p => p.startsWith('/offline-src/')).length};
    }), {form: 0, compressed: false, languages: 0, sources: 0}, 'without ?pack=2 the copy is the complete one');

    /* 2. An update fetches only what changed, and the old version answers until then. */
    publish('release-c', {[essay]: fs.readFileSync(path.join(DIR, essay, 'index.html'), 'utf8').replace('</title>', ' (C)</title>'), '/site-nav.css': '/* c */' + fs.readFileSync(path.join(DIR, 'site-nav.css'), 'utf8')});
    const served = () => page.evaluate(async p => ((await (await fetch(p)).text()).match(/<title>[^<]*<\/title>/) || [''])[0], essay);
    asked = []; slow = 300; assert.match(await served(), /\(B\)/, 'the saved version, although the server has another');
    await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())); await page.waitForTimeout(2500);
    await page.goto(SITE + essay, {waitUntil: 'load'});
    await until('version c', async () => { await page.waitForTimeout(500); return page.evaluate(async () => { const a = window.KGOffline && await window.KGOffline.packActive(); return !!a && a.release === 'release-c'; }); }, 60000);
    await page.reload({waitUntil: 'load'}); assert.match(await served(), /\(C\)/);
    out.fetchedForUpdate = new Set(asked.filter(p => p !== '/offline-pack.json')).size; assert.equal(out.fetchedForUpdate, 2);
    slow = 0;

    /* 3. No network, browser restarted: everything opens, although nothing of it was ever visited. */
    await ctx.close(); turn('down'); await launch(true);
    const all = listA.files.map(f => f[0]), essays = all.filter(p => /^\/(en\/)?(?!variants|leetcode)[^/]+\/[^/]+\/[^/]+\/$/.test(p));
    const sample = ['/', '/en/', '/atlas/', '/en/atlas/', '/my-reading/', '/en/my-reading/', '/leetcode/', '/computing/ml/what-a-frontier-model-takes/', '/en/economics/money/what-sets-an-exchange-rate/', '/variants/claude-code/ohms-law/', ...essays.filter((_, i) => i % Math.ceil(essays.length / 40) === 0)];
    let slowest = 0;
    for (const p of sample) {
      const t0 = Date.now();
      await page.goto(SITE + p, {waitUntil: 'load', timeout: 20000}); slowest = Math.max(slowest, Date.now() - t0);
      await page.waitForTimeout(350);
      assert.equal(new URL(page.url()).pathname, p, 'no detour'); assert.ok(!/离线阅读|Offline reading/.test(await page.title()), p + ' opens');
      await until(p + ' has its text', async () => (await page.locator('body').innerText()).length > (/my-reading/.test(p) ? 60 : 150), 5000);
    }
    out.pagesOffline = sample.length; out.slowestMs = slowest;
    assert.deepEqual([...new Set(failed)], [], 'no file missing offline');
    assert.equal(await page.evaluate(() => typeof window.KGPack), 'object', 'the saved updater runs offline');
    // A lab reacts, the atlas opens a node's details, search finds and opens.
    await page.goto(SITE + '/computing/ml/what-a-frontier-model-takes/', {waitUntil: 'load'});
    const slider = page.locator('input[type=range]:visible').first(); await slider.scrollIntoViewIfNeeded(); await slider.focus();
    const v0 = await slider.inputValue(); await page.keyboard.press('ArrowRight'); assert.notEqual(await slider.inputValue(), v0);
    for (const [home, word] of [['/', '电阻'], ['/en/', 'resistance']]) {
      await page.goto(SITE + home, {waitUntil: 'load'});
      const hits = await page.evaluate(async w => { const pf = await import('/pagefind/pagefind.js'); await pf.init(); const r = await pf.search(w); return Promise.all(r.results.slice(0, 5).map(async x => (await x.data()).url)); }, word);
      assert.ok(hits.length >= 3, 'search: ' + word + ' ' + hits.length);
      await page.goto(SITE + hits[0], {waitUntil: 'load'}); assert.ok(!/离线阅读|Offline reading/.test(await page.title()));
    }
    await page.goto(SITE + '/atlas/', {waitUntil: 'load'}); await page.waitForTimeout(1500); await shot('o-atlas-390');
    const details = await page.evaluate(async files => (await Promise.all(files.map(f => fetch(f).then(r => r.ok, () => false)))).filter(Boolean).length, all.filter(p => p.startsWith('/atlas/')));
    assert.equal(details, all.filter(p => p.startsWith('/atlas/')).length, 'every part of the atlas');
    assert.deepEqual([...new Set(failed)], []);
    // The app says so by itself, also offline.
    await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await at('done', 15000); await shot('o-offline-done-390');
    const t1 = Date.now(); await page.locator('#packCheck').click(); await until('checked', async () => (await phase()) === 'check', 5000).catch(() => {}); await at('done'); out.recheckMs = Date.now() - t1;

    /* 4. Notes and progress without a network, over a restart; the login has ended meanwhile. */
    await page.goto(SITE + essay, {waitUntil: 'load'}); await page.waitForFunction(() => window.KGReader && window.KGReader.notes); await page.waitForTimeout(900);
    const pick = async i => {
      await page.evaluate(k => { const n = [...document.querySelectorAll('main p, .step p')].filter(e => e.getClientRects().length && !e.closest('output,[aria-live]')).map(e => [...e.childNodes].find(c => c.nodeType === 3 && c.data.trim().length > 20)).filter(Boolean)[k]; n.parentElement.scrollIntoView({block: 'center', behavior: 'instant'}); const r = document.createRange(), s = n.data.search(/\S/); r.setStart(n, s); r.setEnd(n, s + 14); getSelection().removeAllRanges(); getSelection().addRange(r); }, i);
      await page.locator('kg-reader .tools').waitFor();
    };
    const notes = () => page.evaluate(() => window.KGReader.store.notes().then(l => l.filter(n => n.dirty !== 'del' && n.mine)));
    await page.evaluate(() => window.KGReader.store.profile({name: 'Pilot'})); // with shared notes a name is asked for once
    await pick(0); await page.locator('kg-reader .tools button').first().tap();
    await pick(1); await page.locator('kg-reader .tools button').nth(1).tap(); await page.locator('kg-reader textarea').fill('written on the plane'); await page.locator('kg-reader form button[type=submit]').tap();
    await until('two notes', async () => (await notes()).length === 2);
    await page.locator('kg-reader .note', {hasText: 'written on the plane'}).locator('[data-key^=edit]').tap(); await page.locator('kg-reader textarea').fill('edited on the plane'); await page.locator('kg-reader form button[type=submit]').tap();
    await until('edited', async () => (await notes()).some(n => n.body === 'edited on the plane'));
    await page.locator('kg-reader [data-key=close]').tap();
    await pick(2); await page.locator('kg-reader .tools button').first().tap(); await until('three', async () => (await notes()).length === 3);
    await page.locator('kg-reader .open').tap(); await page.locator('kg-reader .note').last().locator('[data-key^=del]').tap(); await page.locator('kg-reader dialog button.hot').tap();
    await until('deleted', async () => (await notes()).length === 2);
    await page.evaluate(() => { const t = window.KGReader.tracker, all = t.sections.map(s => s.id); return window.KGReader.store.addProgress({page: t.page, all, read: all, pos: {section: all[0], frac: 0, lang: 'zh', at: Date.now()}}); });
    await ctx.close(); await launch(true);
    await page.goto(SITE + essay, {waitUntil: 'load'}); await page.waitForFunction(() => window.KGReader && window.KGReader.notes);
    assert.deepEqual((await notes()).map(n => n.body).sort(), ['', 'edited on the plane'], 'kept over a restart');
    assert.equal((await notes()).filter((ids => n => ids.includes(n.id))(await page.evaluate(() => [...window.KGReader.notes.placed().keys()]))).length, 2, 'and on their words');
    assert.equal(await page.locator('integ-family-bar [data-il-signin]').count(), 0, 'still recognised');
    await page.goto(SITE + '/?category=physics&subtopic=circuits', {waitUntil: 'load'}); await until('read mark', async () => /已读/.test(await page.locator('#grid a.card[href*="ohms-law"] .kg-mark').first().innerText().catch(() => '')));
    await page.goto(SITE + '/my-reading/', {waitUntil: 'load'}); await page.locator('.mynote', {hasText: 'edited on the plane'}).waitFor(); assert.match(await page.locator('#content').innerText(), /读完了/);

    /* 5. A Wi-Fi that takes requests and never answers: pages still open at once. */
    await ctx.setOffline(false); turn('hang');
    const t2 = Date.now(); await page.goto(SITE + essays[11], {waitUntil: 'load', timeout: 15000}); out.hangingWifiMs = Date.now() - t2; out.askedInVain = [...new Set(hung)]; assert.ok(out.hangingWifiMs < 5000, 'opened in ' + out.hangingWifiMs + ' ms');
    turn('portal'); await page.goto(SITE + essays[17], {waitUntil: 'load'}); assert.ok(!/Wi-Fi/.test(await page.title()));

    /* 6. Home again with an ended login: nothing is lost, one login sends everything once. */
    await ctx.clearCookies({name: 'kg_session'}); turn('up');
    await page.goto(SITE + essay, {waitUntil: 'load'}); await page.waitForFunction(() => window.KGReader);
    assert.equal((await sync(page))[0], 'expired'); assert.equal((await notes()).length, 2);
    await page.locator('integ-family-bar [data-il-menu-trigger]').click(); await page.getByText('登录已过期').click();
    await page.waitForURL('http://127.0.0.1:18991/**'); await page.locator('form[action="/confirm"] button[type=submit]').click(); await page.waitForURL(SITE + '/**');
    await page.waitForFunction(() => window.KGReader); await until('sent', async () => { const w = await page.evaluate(() => window.KGReader.store.waiting()); return !w.notes && !w.progress; }, 15000);
    const other = await open({}), p2 = await other.newPage();
    await p2.goto(SITE + '/', {waitUntil: 'load'}); await login(p2, who);
    const there = (await p2.evaluate(() => window.KGReader.store.notes())).filter(n => n.mine);
    assert.deepEqual(there.map(n => n.body || '').sort(), ['', 'edited on the plane'], 'once on the second device');
    assert.equal((await p2.evaluate(k => window.KGReader.store.progress(k), essay)).pct, 100);
    await other.browser().close();

    /* 6b. The essay changes after the notes were made: a note finds its words, or is listed as unattached; none is lost. */
    const marked = await notes();
    const lost = await page.evaluate(() => { const n = [...document.querySelectorAll('main p, .step p')].filter(e => e.getClientRects().length && !e.closest('output,[aria-live]')).map(e => [...e.childNodes].find(c => c.nodeType === 3 && c.data.trim().length > 20)).filter(Boolean)[0]; return n.data.trim().slice(0, 14); });
    // The page's script writes its text from i18n.js, so the words change there and in the HTML.
    const change = {};
    for (const p of [essay, essay + 'i18n.js']) { const src = (over.get(p) || fs.readFileSync(path.join(DIR, p, p.endsWith('/') ? 'index.html' : ''))).toString('utf8'); assert.ok(src.includes(lost), 'the marked words are in ' + p); change[p] = src.split(lost).join('Zq'); }
    publish('release-d', change);
    await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())); await page.waitForTimeout(2500);
    await page.goto(SITE + '/offline/', {waitUntil: 'load'});
    await until('version d', () => page.evaluate(async () => { const a = window.KGOffline && await window.KGOffline.packActive(); return !!a && a.release === 'release-d'; }), 60000);
    await page.goto(SITE + essay, {waitUntil: 'load'}); await page.waitForFunction(() => window.KGReader && window.KGReader.notes); await page.waitForTimeout(1200);
    assert.equal((await notes()).length, marked.length, 'no note lost by the update');
    assert.equal((await notes()).filter((ids => n => ids.includes(n.id))(await page.evaluate(() => [...window.KGReader.notes.placed().keys()]))).length, 1, 'one on its words, one unattached');
    await page.locator('kg-reader .open').click(); assert.equal(await page.locator('kg-reader .note:has([data-key^=edit])').count(), 2, 'both listed'); await shot('o-unattached-390');

    /* 7. The installed app saves everything without being asked. */
    await page.evaluate(async () => { localStorage.setItem('test-installed', '1'); await window.KGOffline.clear(); localStorage.removeItem('kg-pack'); });
    await page.goto(SITE + '/', {waitUntil: 'load'});
    await until('starts by itself', async () => (await phase()) === 'load', 30000); await page.waitForTimeout(400); await shot('o-home-390');
    assert.match(await page.locator('#offlineEntry').innerText(), /正在存到本机：\d+%/);
    await at('done'); await shot('o-home-done-390'); assert.match(await page.locator('#offlineEntry').innerText(), /已全部存好 ✓/);
    out.storage = await page.evaluate(() => navigator.storage.estimate()); out.files = listA.files.length; out.megabytes = +(listA.bytes / 1048576).toFixed(1);
    assert.deepEqual(ctx.errors.filter(e => !/AbortError|Failed to fetch|NetworkError|Load failed/.test(e)), []);
    console.log(JSON.stringify(out)); console.log('Save everything: passed.');
  } catch (e) { await shot('o-failed').catch(() => {}); const worker = await page.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(), ask = w => w && Promise.race([new Promise(ok => setTimeout(() => ok('silent'), 3000)), new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = e => ok(e.data); w.postMessage({type: 'version'}, [c.port2]); })]); return {controller: await ask(navigator.serviceWorker.controller), active: await ask(r.active), waiting: !!r.waiting, installing: r.installing && r.installing.state, caches: await caches.keys()}; }).catch(String);
    const reader = await page.evaluate(async () => { const s = window.KGReader && window.KGReader.store; return s && {state: s.state, online: navigator.onLine, lastSync: s.lastSync, now: Date.now(), waiting: await s.waiting(), notes: (await s.notes()).map(n => [n.dirty, n.stuck, n.base, n.sent])}; }).catch(String);
    console.error(JSON.stringify({mode, reader, worker, served: workers, hung: [...new Set(hung)], state: await pack().then(s => ({...s, missing: s.missing.slice(0, 5)})).catch(() => null)})); throw e; } finally { await ctx.close().catch(() => {}); server.close(); for (const s of sockets) s.destroy(); }
})().then(() => process.exit(0), e => { console.error(e); process.exit(1); });
