'use strict';
/* One reader's device through every change of the offline copy (specs/offline.md "The source pack"), in Chromium:
   old site with everything saved -> update with the switch off -> ?pack=2 -> ?pack=1 -> ?pack=2 -> the old site again (a rollback).
   The reader has notes and progress that were never sent; they must survive every step and reach the server at the end.
   Every download is cut off halfway once: until the new copy is complete, the last one must go on answering.
     OLD_DIR=<package of main> PACK_DIR=<package of the branch> PACK_PROFILE=<empty directory> node tests/offline-switch-browser.cjs
   Needs the API (KAPI_NOTES=shared) on 18990 and integ-auth in demo mode on 18991, as in specs/reader-accounts.md. Invented reader
   only; an outage touches only this file's own server and the test browser. */
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), crypto = require('node:crypto'), zlib = require('node:zlib');
const {SITE, API, assert, chromium, open, prepare, login, ready, sent} = require('./reader-lib.cjs');
const OLD = process.env.OLD_DIR, NEW = process.env.PACK_DIR, PROFILE = process.env.PACK_PROFILE;
if (!OLD || !NEW || !PROFILE) throw new Error('OLD_DIR, PACK_DIR and PACK_PROFILE are needed');
const TYPES = {html: 'text/html; charset=utf-8', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webmanifest: 'application/manifest+json', txt: 'text/plain'};
// "TOUCHED" is a release that changes every page: the same package with a comment added to each HTML file.
const TOUCH = '<!-- another release -->', touchedLists = new Map();
let dir = OLD, touched = false, up = true, badList = false, files = 0, bytes = 0, cutAfter = 0, held = false; const sockets = new Set(), zipped = new Map();
const cut = () => { up = false; for (const s of sockets) s.destroy(); };
const sha = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 16);
function contents(file, t = touched) {
  const b = fs.readFileSync(file);
  if (!t) return b;
  if (file.endsWith('.html')) return Buffer.concat([b, Buffer.from(TOUCH)]);
  if (path.basename(file) === 'sw.mjs') return Buffer.from(b.toString().replaceAll(releaseOf(dir), releaseOf(dir) + '-t'));
  if (path.basename(file) !== 'offline-pack.json') return b;
  if (!touchedLists.has(file)) {
    const l = JSON.parse(b), at = p => path.join(path.dirname(file), decodeURIComponent(p), p.endsWith('/') ? 'index.html' : '');
    l.release += '-t'; l.files = l.files.map(f => { if (!at(f[0]).endsWith('.html')) return f; const c = contents(at(f[0]), true); return [f[0], c.length, sha(c)]; });
    touchedLists.set(file, Buffer.from(JSON.stringify(l)));
  }
  return touchedLists.get(file);
}
const server = http.createServer((req, res) => {
  const url = new URL(req.url, SITE), p = url.pathname, file = path.join(dir, decodeURIComponent(p), p.endsWith('/') ? 'index.html' : '');
  if (!file.startsWith(dir) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end('no'); }
  if (badList && /^\/offline-pack.*json$/.test(p)) { res.writeHead(200, {'Content-Type': 'text/html'}); return res.end('<h1>Wi-Fi login</h1>'); }
  const type = TYPES[p.endsWith('/') ? 'html' : p.split('.').pop()] || 'application/octet-stream', text = !/octet|png|jpeg/.test(type);
  const key = file + touched;
  if (text && !zipped.has(key)) zipped.set(key, zlib.gzipSync(contents(file), {level: 1}));
  const body = text ? zipped.get(key) : fs.readFileSync(file);
  if (url.searchParams.has('kgpack') && !/offline-pack/.test(p)) { files++; bytes += body.length; if (cutAfter && files >= cutAfter) { cutAfter = 0; return cut(); } }
  res.writeHead(200, {'Content-Type': type, 'Cache-Control': 'no-cache', ...(text ? {'Content-Encoding': 'gzip'} : {})}); res.end(body);
});
server.on('connection', s => { sockets.add(s); s.on('close', () => sockets.delete(s)); if (!up) s.destroy(); });

const ESSAY = '/physics/circuits/ohms-law/', FRAMED = '/math/calculus/what-is-eulers-number/', ALSO = '/computing/systems/how-pcie-works/';
const releaseOf = d => JSON.parse(fs.readFileSync(path.join(d, 'offline-pack.json'), 'utf8')).release;
let ctx, page;
async function launch() {
  ctx = await chromium.launchPersistentContext(PROFILE, {viewport: {width: 1280, height: 800}, locale: 'zh-CN'});
  await prepare(ctx);
  await ctx.route(API + '/**', r => held ? r.abort() : r.continue());
  page = ctx.pages()[0] || await ctx.newPage(); ctx.log = []; page.on('console', m => { if (/offline pack/.test(m.text())) console.log('   page says:', m.text().slice(0, 200)); }); page.setDefaultTimeout(90000);
  page.on('pageerror', e => ctx.errors.push(page.url() + ' ' + e.message)); // the first tab was open before prepare()
  page.on('requestfailed', r => ctx.log.push(r.url().slice(0, 120) + ' ' + (r.failure() || {}).errorText)); page.on('crash', () => ctx.log.push('page crashed')); page.on('console', m => { if (/error|warning/.test(m.type()) && !/Failed to load/.test(m.text())) ctx.log.push(m.text().slice(0, 160)); });
}
async function restart() { await ctx.close(); await launch(); }
const state = () => page.evaluate(() => window.KGPack ? window.KGPack.state() : null).catch(() => null); // null while the page reloads
// The notes and progress as the device holds them, with the mark of what was not sent yet.
const kept = () => page.evaluate(async () => {
  const s = window.KGReader.store, all = n => new Promise((ok, no) => { const r = s.db.transaction([n]).objectStore(n).getAll(); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const notes = (await all('notes')).map(n => ({id: n.id, page: n.page, body: n.body, sel: n.sel, waits: !!n.dirty})).sort((a, b) => a.id < b.id ? -1 : 1);
  const read = (await all('progress')).filter(p => p.read && p.read.length).map(p => ({page: p.page, read: [...p.read].sort(), waits: !!p.dirty})).sort((a, b) => a.page < b.page ? -1 : 1);
  const rated = Object.entries(await s.ratings()).map(([page, r]) => ({page, value: r.value, text: r.text, waits: !!r.dirty}));
  return {notes, read, rated};
});
const reading = async p => { await page.goto(SITE + p, {waitUntil: 'load'}); await page.waitForFunction(() => window.KGReader && window.KGReader.notes && window.KGReader.store, null, {timeout: 60000}); await page.waitForTimeout(800); };
async function note(p, k, text) {
  await reading(p);
  await page.evaluate(k => { const n = [...document.querySelectorAll('main p, .step p, article p')].filter(e => e.getClientRects().length && !e.closest('output,[aria-live]')).map(e => [...e.childNodes].find(c => c.nodeType === 3 && c.data.trim().length > 20)).filter(Boolean)[k]; n.parentElement.scrollIntoView({block: 'center', behavior: 'instant'}); const r = document.createRange(), a = n.data.search(/\S/); r.setStart(n, a); r.setEnd(n, a + 14); getSelection().removeAllRanges(); getSelection().addRange(r); }, k);
  await page.locator('kg-reader .tools').waitFor(); await page.locator('kg-reader .tools button').nth(1).click();
  await page.locator('kg-reader form input[name=kg-see][value=private]').evaluate(i => i.closest('label').click()); // a public one would first ask for a name
  const n = (await kept()).notes.length; await page.locator('kg-reader textarea').fill(text); await page.locator('kg-reader form button[type=submit]').click(); await page.waitForTimeout(600);
  assert.equal((await kept()).notes.length, n + 1, 'saved: ' + text);
  await page.evaluate(() => { const t = window.KGReader.tracker, all = t.sections.map(x => x.id); return window.KGReader.store.addProgress({page: t.page, all, read: all.slice(0, 2), pos: {section: all[1], frac: 0, lang: 'zh', at: Date.now()}}); });
}
// The page as fetched is the published one of that version.
async function answers(d, what, t = false) {
  for (const p of ['/', ESSAY, FRAMED, ALSO]) {
    const got = await page.evaluate(async u => { const r = await fetch(u).catch(() => null); return r && r.text(); }, p);
    assert.ok(got === contents(path.join(d, p, 'index.html'), t).toString(), what + ': ' + p);
  }
}
async function until(release, langs, ms = 720000) {
  let seen = Date.now(), idle = Date.now(), timed = false, noted = false;
  for (const end = Date.now() + ms; ;) {
    const s = await state(), a = s && s.active;
    if (a && s.phase === 'done' && !s.newer && a.release === release && String(a.langs || '') === langs) return s;
    if (!up) return s;
    if (s) seen = Date.now();
    if (Date.now() > end || Date.now() - seen > 90000) throw new Error('not there: ' + JSON.stringify({at: page.url(), page: await page.evaluate(() => [document.title, document.readyState, typeof KGPack, !!window.isSecureContext, localStorage.getItem('kg-pack')]).catch(e => String(e).slice(0, 200)), script: await page.evaluate(() => fetch('/offline-pack.mjs').then(async r => [r.status, r.type, r.headers.get('Content-Type'), (await r.text()).slice(0, 60)])).catch(e => String(e).slice(0, 200)), errors: ctx.errors, log: ctx.log.slice(-12), ...s, missing: s && s.missing && s.missing.slice(0, 4)}));
    if (s && s.phase === 'idle' && a && Date.now() - idle > 5000 && !timed) {
      timed = true; console.log('   still looking at what is stored after 5 s; on this copy:', JSON.stringify(await page.evaluate(async () => {
        const c = await caches.open('visual-pack-v1'), a = await (await c.match('/__pack/active')).json(), out = {}; let t = performance.now();
        await c.keys().then(k => { out.listed = k.length; }, e => { out.listed = e.message; }); out.listMs = Math.round(performance.now() - t); t = performance.now();
        const todo = [...new Set(Object.values(a.files))].slice(0, 3000); let hit = 0; await Promise.all(Array.from({length: 32}, async () => { while (todo.length) if (await c.match(location.origin + '/__pack/' + todo.pop())) hit++; }));
        out.lookups = hit; out.lookupMs = Math.round(performance.now() - t); return out; }).catch(e => String(e))));
    }
    if (!s || s.phase !== 'idle') idle = Date.now();
    if (s && (/done|missing/.test(s.phase) || Date.now() - idle > 60000) && a && a.release !== release) {
      await page.waitForTimeout(3000);
      const now = await state(); // an update that has begun by itself is left alone: closing the page while it clears away leaves files until the next one
      if (now && (/list|load|check|wait/.test(now.phase) || (now.phase === 'done' && now.newer)) && Date.now() - idle < 120000) { if (!noted) { noted = true; console.log('   an update runs by itself:', now.phase); } continue; }
      idle = Date.now(); await page.goto(SITE + '/offline/', {waitUntil: 'load'}).catch(() => {}); } // the new worker took over
    await page.waitForTimeout(300);
  }
}
// "All saved" may be said only when the copy is the current one, whole, and alone.
const honest = async what => {
  const r = await page.evaluate(async () => {
    const s = window.KGPack && window.KGPack.state(); if (!s || s.phase !== 'done' || s.newer) return null;
    const a = await (await caches.match('/__pack/active', {cacheName: 'visual-pack-v1'})).json(), need = new Set(Object.values(a.files)), have = new Set();
    for (const n of ['visual-pack-v1', 'visual-pack-gz-v1']) if (await caches.has(n)) for (const k of await (await caches.open(n)).keys()) have.add(k.url.split('/__pack/')[1]);
    const draft = have.has('draft'); for (const n of ['active', 'draft', 'updater']) have.delete(n);
    return {draft, missing: [...need].filter(h => !have.has(h)).length, left: [...have].filter(h => !need.has(h)).length};
  }).catch(e => /too large/.test(e.message) ? {left: 'more than can be listed'} : null);
  if (r) assert.deepEqual(r, {draft: false, missing: 0, left: 0}, what + ': says all saved, but');
  return !!r;
};
// The reader reopens the page twice: while files are loading (first the home page, which must not say that all is saved),
// and at the moment the new list is in place and the old files are being cleared away.
async function meddle(name, release) {
  const end = Date.now() + 600000, inList = which => page.evaluate(async w => { const r = await caches.match('/__pack/' + w, {cacheName: 'visual-pack-v1'}); return r ? (await r.json()).release : null; }, which).catch(() => null);
  let loading = false, clearing = false, line = '';
  for (let opened = Date.now(); Date.now() < end && !clearing;) {
    const s = await state();
    if (await inList('active') === release) { await page.goto(SITE + '/offline/', {waitUntil: 'commit'}); clearing = true; break; }
    if (!loading && s && s.active && s.phase === 'load') {
      await page.goto(SITE + '/', {waitUntil: 'load'}); loading = true;
      for (let i = 0; i < 20; i++) { line = await page.locator('#offlineEntry span').innerText(); if (await inList('active') !== release) assert.ok(!/全部存好/.test(line), name + ': the home page says ' + line); await page.waitForTimeout(100); }
      await page.goto(SITE + '/offline/', {waitUntil: 'load'}); opened = Date.now();
    } else if (s && s.active && s.phase === 'done' && !s.newer && Date.now() - opened > 8000) { await page.goto(SITE + '/offline/', {waitUntil: 'load'}); opened = Date.now(); }
    await page.waitForTimeout(20);
  }
  assert.ok(clearing, name + ': the new list came');
  for (const stop = Date.now() + 180000; !(await honest(name)) && Date.now() < stop;) await page.waitForTimeout(50);
  console.log('  ', name + ': reopened', loading ? 'while loading (home said "' + line + '") and' : '(loading was too quick to meet)', 'while clearing away');
}
// One change: cut off after some files; the copy of `was` answers; then to the end, then offline with everything in place.
async function change(name, {query = '', serve, was, langs, after = 25, touch = false, wasTouched = false, reopen = false}) {
  const before = await kept(); dir = serve; touched = touch; files = bytes = 0; cutAfter = after;
  const release = releaseOf(serve) + (touch ? '-t' : '');
  await page.goto(SITE + '/offline/' + query, {waitUntil: 'load'});
  if (reopen) await meddle(name, release);
  await until(release, langs);
  let halfway = 'not cut, fewer files needed';
  if (!up) {
    await ctx.setOffline(true); await page.goto(SITE + ESSAY, {waitUntil: 'load'}); await answers(was, name + ', halfway', wasTouched); halfway = 'last copy answered';
    await ctx.setOffline(false); up = true; await page.goto(SITE + '/offline/', {waitUntil: 'load'});
  }
  cutAfter = 0; const s = await until(release, langs); await honest(name); await page.waitForTimeout(2500);
  cut(); await ctx.setOffline(true); await restart(); await ctx.setOffline(true);
  await reading(ESSAY); await answers(serve, name, touch);
  assert.deepEqual(await kept(), before, name + ': notes, progress and what waits are the same');
  const placed = {}; for (const p of [ESSAY, FRAMED]) { await reading(p); placed[p] = await page.evaluate(() => window.KGReader.notes.placed().size); }
  for (const p of [ESSAY, FRAMED]) assert.equal(placed[p], before.notes.filter(n => ('/' + n.page + '/').replace(/\/+/g, '/') === p).length, name + ': notes stand on their words ' + p);
  const raw = await page.evaluate(async () => { const n = async c => (await caches.has(c)) ? (await (await caches.open(c)).keys()).filter(k => !/updater$/.test(k.url)).length : 0; const a = await (await caches.match('/__pack/active', {cacheName: 'visual-pack-v1'})).json(), entries = await n('visual-pack-v1'), gz = await n('visual-pack-gz-v1'); return {entries, gz, left: entries + gz - 1 - new Set(Object.values(a.files)).size}; }).catch(e => ({left: e.message}));
  assert.equal(raw.left, 0, name + ': nothing of another version is left');
  await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await page.waitForFunction(() => window.KGPack && window.KGPack.state().active, null, {timeout: 60000});
  assert.deepEqual(ctx.errors, [], name + ': script errors'); await reading(ESSAY);
  console.log(name + ':', JSON.stringify({files, MB: +(bytes / 1e6).toFixed(1), halfway, listed: s.active.count, ...raw, notes: before.notes.length, waiting: before.notes.filter(n => n.waits).length + before.read.filter(n => n.waits).length + before.rated.filter(n => n.waits).length}));
}
const names = () => page.evaluate(async () => { const out = []; for (const n of ['visual-pack-v1', 'visual-pack-gz-v1']) if (await caches.has(n)) for (const k of await (await caches.open(n)).keys()) if (!/(active|draft|updater)$/.test(k.url)) out.push(n + k.url); return out.sort(); });
const start = async () => { await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await page.waitForFunction(() => window.KGPack && window.KGReader && window.KGReader.store); await page.waitForTimeout(6000); };
// A new version is out, but its list never arrives (a Wi-Fi login page answers): the old copy stays whole.
async function noNewList() {
  const before = await kept(), had = await names(); dir = NEW; touched = false; badList = true;
  for (let i = 0; i < 3; i++) await start(); // old updater, new worker, new updater
  assert.ok((await state()).phase !== 'done' || (await state()).newer, 'does not say that all is saved'); assert.deepEqual(await names(), had, 'nothing deleted, nothing added');
  cut(); await ctx.setOffline(true); await restart(); await ctx.setOffline(true); await reading(ESSAY);
  const all = JSON.parse(fs.readFileSync(path.join(OLD, 'offline-pack.json'), 'utf8')).files, wrong = [];
  const pages = all.filter(f => f[0].endsWith('/'));
  for (let i = 0; i < pages.length; i += 200) {
    const got = await page.evaluate(async l => Promise.all(l.map(async u => { const r = await fetch(u).catch(() => null); return r && r.ok ? [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer()))].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('') : null; })), pages.slice(i, i + 200).map(f => f[0]));
    got.forEach((h, k) => { if (h !== pages[i + k][2]) wrong.push(pages[i + k][0]); });
  }
  assert.deepEqual(wrong.slice(0, 5), [], wrong.length + ' pages of the old copy do not open'); assert.deepEqual(await names(), had); assert.deepEqual(await kept(), before);
  badList = false; await ctx.setOffline(false); up = true; console.log('new version, its list unreadable: all', pages.length, 'pages of the old copy open offline, nothing deleted, what waits is the same');
}
// The stored list of the finished copy is gone or damaged, and no new one can be had: nothing is deleted. Then one comes.
async function damaged() {
  const before = await kept(), had = await names();
  for (const [what, body] of [['missing', null], ['not JSON', '<h1>?'], ['empty', '{}'], ['without files', '{"release":"x","files":{}}']]) {
    badList = true;
    await page.evaluate(async b => { const c = await caches.open('visual-pack-v1'), at = location.origin + '/__pack/active'; if (b === null) await c.delete(at); else await c.put(at, new Response(b, {headers: {'Content-Type': 'application/json'}})); }, body);
    await start(); await start();
    assert.ok((await state()).phase !== 'done', what); assert.deepEqual(await names(), had, 'list ' + what + ': nothing deleted'); assert.deepEqual(await kept(), before, 'list ' + what);
  }
  // Only the draft is damaged: the finished copy goes on answering.
  badList = false; files = 0; await start(); await until(releaseOf(NEW), ''); assert.deepEqual(await names(), had); const again = files;
  await page.evaluate(async () => (await caches.open('visual-pack-v1')).put(location.origin + '/__pack/draft', new Response('{"release":')));
  cut(); await ctx.setOffline(true); await restart(); await ctx.setOffline(true); await reading(ESSAY); await answers(NEW, 'damaged draft'); assert.deepEqual(await kept(), before);
  await online(); console.log('list missing, not JSON, empty, without files: nothing deleted, what waits is the same; whole again with', again, 'files fetched');
}
const online = async () => { await ctx.setOffline(false); up = true; };

(async () => {
  await new Promise((ok, no) => server.listen(+new URL(SITE).port, '127.0.0.1', ok).on('error', no));
  try {
    await launch();
    await page.goto(SITE + ESSAY, {waitUntil: 'load'}); await login(page, 'pilot@example.test');
    await note(ESSAY, 0, 'sent before'); await page.evaluate(() => window.KGReader.store.sync()); await sent(page);
    await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await page.waitForFunction(() => window.KGPack); await page.evaluate(() => { window.KGPack.start(); });
    await until(releaseOf(OLD), ''); console.log('old copy saved');
    // From here the server of the notes can't be reached, also when the site can: nothing may be sent by accident.
    held = true; cut(); await ctx.setOffline(true);
    await note(ESSAY, 1, 'written offline, old copy'); await note(FRAMED, 0, 'written offline, second page');
    await page.evaluate(() => window.KGReader.store.rate(window.KGReader.tracker.page, {value: 1, text: 'rated offline'}));
    const first = await kept(); assert.deepEqual(first.rated.map(r => [r.value, r.waits]), [[1, true]]); assert.equal(first.notes.length, 3); assert.equal(first.notes.filter(n => n.waits).length, 2); assert.ok(first.read.some(p => p.waits));

    if (process.env.STUCK) { // OLD_DIR from before 2026-12-26: a release that changes every page leaves its updater unable to finish
      await online(); dir = OLD; touched = true; await page.goto(SITE + '/offline/', {waitUntil: 'load'});
      let s; for (const end = Date.now() + 300000; Date.now() < end; await page.waitForTimeout(500)) { s = await state(); if (s && (s.phase === 'missing' || (s.phase === 'done' && s.active.release.endsWith('-t')))) break; }
      console.log('the old code and a release that changes every page:', s.phase, '| still on the old copy:', !s.active.release.endsWith('-t'), '|', ctx.log.filter(l => /offline pack/.test(l))[0] || 'no error');
      touched = false;
    }
    await online(); await change('update, switch off', {serve: NEW, was: OLD, langs: '', after: 5});
    if (!process.env.QUICK) { // QUICK=1: only the switch, the way back and the rollbacks
    // A rollback of the site for a reader who never used the switch, and the update once more.
    await online(); await change('rollback, switch never used', {serve: OLD, was: NEW, langs: '', after: 2});
    await online(); await change('update again', {serve: NEW, was: OLD, langs: '', after: 5});
    await online(); await change('rollback once more', {serve: OLD, was: NEW, langs: '', after: 0});
    await online(); await noNewList();
    await change('update again, page reopened twice', {serve: NEW, was: OLD, langs: '', after: 0, reopen: true});
    // A release that changes every page: more entries than the browser lists, while old and new stand side by side.
    await online(); await change('every page changed', {serve: NEW, was: NEW, langs: '', after: 200, touch: true});
    await online(); await change('and back', {serve: NEW, was: NEW, langs: '', after: 200, wasTouched: true});
    await online(); await change('every page changed, page reopened twice', {serve: NEW, was: NEW, langs: '', after: 0, touch: true, reopen: true});
    await online(); await change('back again', {serve: NEW, was: NEW, langs: '', after: 0, wasTouched: true});
    await online(); await damaged();
    }
    await online(); await change('?pack=2', {query: '?pack=2', serve: NEW, was: NEW, langs: 'zh'});
    await note(FRAMED, 1, 'written offline, source pack');
    await online(); await change('?pack=1', {query: '?pack=1', serve: NEW, was: NEW, langs: ''});
    // Text that stayed compressed is lost to the old worker, so its copy has holes until it has fetched that again: not cut here.
    await online(); await change('rollback after ?pack=1', {serve: OLD, was: NEW, langs: '', after: 0});
    await online(); await change('update after it', {serve: NEW, was: OLD, langs: '', after: 5});
    await online(); await change('?pack=2 again', {query: '?pack=2', serve: NEW, was: NEW, langs: 'zh'});
    // A rollback: the old worker does not know the source pack and saves its own copy again.
    await online(); dir = OLD; const before = await kept();
    await page.goto(SITE + '/offline/', {waitUntil: 'load'}); await until(releaseOf(OLD), ''); await page.waitForTimeout(2500);
    cut(); await ctx.setOffline(true); await restart(); await ctx.setOffline(true); await reading(ESSAY); await answers(OLD, 'rollback');
    assert.deepEqual(await kept(), before, 'rollback: notes and progress'); console.log('rollback to the old site: its copy is complete again and opens offline');

    // Back online: what waited arrives, and another device of the same reader gets it.
    held = false; await online(); await reading(ESSAY); await page.evaluate(() => window.KGReader.store.sync()); await sent(page, 60000);
    const mine = await kept(); assert.equal(mine.notes.length, 4); assert.ok(mine.notes.every(n => !n.waits) && mine.read.every(n => !n.waits) && mine.rated.length === 1);
    for (const end = Date.now() + 20000; (await kept()).rated[0].waits;) { assert.ok(Date.now() < end, 'the rating arrives'); await page.waitForTimeout(300); }
    const b = await open(), second = await b.newPage(); await second.goto(SITE + ESSAY, {waitUntil: 'load'}); await login(second, 'pilot@example.test'); await ready(second);
    const there = page; page = second; const got = await kept(); page = there;
    assert.deepEqual(got.notes.map(n => [n.id, n.body]), mine.notes.map(n => [n.id, n.body])); assert.deepEqual(got.read.map(r => [r.page, r.read]), mine.read.map(r => [r.page, r.read]));
    await b.browser().close(); assert.deepEqual(ctx.errors, []);
    console.log('PASS every change of the offline copy; all notes arrived on a second device');
  } finally { if (ctx) await ctx.close().catch(() => {}); server.close(); for (const s of sockets) s.destroy(); }
})().catch(e => { console.error('FAIL', e.stack || e); process.exit(1); });
