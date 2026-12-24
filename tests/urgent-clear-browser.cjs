'use strict';
/* No floating button may cover a word of an urgent sign (specs/site-navigation.md "Urgent signs"). Every page of a built
   package that has the marker data-urgent, zh and en, signed out and signed in, on three phone screens and at 1180 px: each sign is
   scrolled through the whole screen, and what stands fixed over the page is compared with the words of the sign.
     PACK_DIR=<package> node tests/urgent-clear-browser.cjs [part of a path]
   URGENT_OFF=1 leaves urgent-clear.js out: then it lists what would be covered. The reader is invented and lives in the
   test browser only: a hint, and a store that says notes are on. No server is asked; port 18951.
   URGENT_SITE=https://knowledge.integ.life looks at the live pages instead (signed out only, never logs in).
   Also checked: the buttons come back, the keyboard still reaches the notes button beside a sign, a note can be made on
   the words of a sign, and the buttons do not flicker while scrolling. First of all, without a browser: every block with
   an emergency number is marked. */
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {unmarked} = require('./urgent-signs.cjs');
const DIR = process.env.PACK_DIR && path.resolve(process.env.PACK_DIR), OFF = !!process.env.URGENT_OFF, ONLY = process.argv[2] || '';
if (!DIR) throw new Error('PACK_DIR is needed');
const LIVE = process.env.URGENT_SITE, SITE = LIVE || 'http://127.0.0.1:18951', SCREENS = process.env.URGENT_SCREENS ? JSON.parse(process.env.URGENT_SCREENS) : [[390, 844], [320, 640], [320, 568], [1180, 800]];

const TYPES = {html: 'text/html; charset=utf-8', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg'};
const server = http.createServer((q, s) => {
  let p = decodeURIComponent(new URL(q.url, SITE).pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(DIR, p);
  if (!f.startsWith(DIR) || !fs.existsSync(f) || !fs.statSync(f).isFile() || (OFF && p === '/urgent-clear.js')) { s.writeHead(404); return s.end(); }
  s.writeHead(200, {'Content-Type': TYPES[p.split('.').pop()] || 'application/octet-stream'}); s.end(fs.readFileSync(f));
});
const pages = [];
(function walk(dir) { // zh pages; the English one is at /en/…
  for (const e of fs.readdirSync(path.join(DIR, dir), {withFileTypes: true})) {
    if (e.isDirectory() && !(dir === '' && e.name === 'en')) walk(path.join(dir, e.name));
    else if (e.name === 'index.html' && /<[a-z][^<>]*\sdata-urgent[\s>]/.test(fs.readFileSync(path.join(DIR, dir, e.name), 'utf8'))) pages.push('/' + dir + '/');
  }
})('');

/* ---------- in the page ---------- */
function helpers() {
  const frames = n => new Promise(r => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); });
  const everything = function* (root) { for (const e of root.querySelectorAll('*')) { yield e; if (e.shadowRoot) yield* everything(e.shadowRoot); } };
  const visible = e => { for (let x = e; x; x = x.parentElement || (x.getRootNode().host || null)) { const s = getComputedStyle(x); if (s.opacity < 0.02 || s.display === 'none') return false; } return getComputedStyle(e).visibility !== 'hidden'; };
  const floats = () => [...everything(document)].filter(e => getComputedStyle(e).position === 'fixed' && visible(e)).map(e => ({e, r: e.getBoundingClientRect()})).filter(({r}) => r.width && r.height);
  const name = e => (e.id ? '#' + e.id : '.' + String(e.getAttribute('class')).split(' ')[0]);
  const words = el => { const out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) for (const m of n.data.matchAll(/[\w.,;:'’-]+|[^\s\w]/g)) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); out.push([m[0], [...r.getClientRects()]]); } return out; };
  window.T = {frames, floats, name, words,
    async covered() {
      const out = {};
      document.documentElement.style.scrollBehavior = 'auto';
      for (const el of document.querySelectorAll('[data-urgent]')) {
        const key = el.dataset.i18nHtml || el.dataset.i18n;
        if (!el.offsetHeight) { out[key + ' is not shown'] = ''; continue; }
        const top = el.getBoundingClientRect().top + scrollY, last = -1;
        for (let y = top < innerHeight ? 0 : top - innerHeight + 24; y < top + el.offsetHeight; y += 44) {
          scrollTo(0, y); await frames(3);
          const f = floats(); if (!f.length) continue;
          for (const [word, rects] of words(el)) for (const r of rects) for (const x of f) if (r.left < x.r.right - 1 && r.right > x.r.left + 1 && r.top < x.r.bottom - 1 && r.bottom > x.r.top + 1) (out[key + ' ' + name(x.e) + (scrollY === 0 ? ', as the page opens' : '')] ||= new Set()).add(word);
          if (scrollY < y - 1) break; // the end of the page
        }
      }
      return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v && [...v].slice(0, 8).join(' ')]));
    }};
}
async function open(browser, [width, height], lang, signedIn) {
  const ctx = await browser.newContext({viewport: {width, height}, isMobile: true, hasTouch: true, locale: lang === 'zh' ? 'zh-CN' : 'en-GB', serviceWorkers: 'block'});
  await ctx.route(u => u.origin !== SITE, r => r.abort());
  await ctx.addInitScript(helpers);
  if (signedIn) await ctx.addInitScript(() => localStorage.setItem('kg-reader', JSON.stringify({id: 'invented-reader', name: 'Test'})));
  const page = await ctx.newPage(); page.errors = []; page.on('pageerror', e => page.errors.push(e.message));
  if (signedIn) { // the store on this device says that notes are on, as after one sync
    await page.goto(SITE + '/reader-privacy/', {waitUntil: 'load'});
    await page.waitForFunction(() => window.KGReader && window.KGReader.store);
    await page.evaluate(() => window.KGReader.store.setKv('mode', 'shared'));
    await page.evaluate(() => window.KGReader.store.setKv('profile', {name: 'Test'}));
  }
  return page;
}
async function go(page, p, lang, signedIn) {
  await page.goto(SITE + (lang === 'en' ? '/en' : '') + p, {waitUntil: 'load'});
  await page.waitForSelector('.site-search-fab', {state: 'attached'});
  if (signedIn) await page.waitForFunction(() => { const k = document.querySelector('kg-reader'); return k && k.shadowRoot.querySelector('.open') && !k.shadowRoot.querySelector('.open').hidden; }, null, {timeout: 15000});
  await page.waitForTimeout(500);
}

(async () => {
  const missing = unmarked(); assert.deepEqual(missing, [], 'blocks with an emergency number that page.json does not list under "urgent"');
  const chosen = pages.filter(p => p.includes(ONLY)); assert.ok(chosen.length, 'no page with the marker');
  if (!LIVE) await new Promise((ok, no) => server.listen(18951, '127.0.0.1', ok).on('error', no));
  const browser = await chromium.launch(), found = {}, jobs = []; let runs = 0, failed = 0;
  for (const screen of SCREENS) for (const lang of ['zh', 'en']) for (const signedIn of LIVE ? [false] : [true, false]) jobs.push([screen, lang, signedIn]);
  const lane = async () => {
    for (let job; (job = jobs.shift());) {
      const [screen, lang, signedIn] = job, page = await open(browser, screen, lang, signedIn);
      for (const p of chosen) {
        await go(page, p, lang, signedIn); runs++;
        for (const [what, w] of Object.entries(await page.evaluate(() => window.T.covered()))) ((found[p] ||= {})[what] ||= []).push(`${screen.join('x')} ${lang} ${signedIn ? 'in' : 'out'}: ${w}`);
        if (!OFF) {
          const back = await page.evaluate(async () => { const ch = [...document.querySelectorAll('section[id^=ch],section[id^=step]')].find(s => !s.querySelector('[data-urgent]') && s.offsetHeight > innerHeight + 100); if (!ch) return null; scrollTo(0, ch.getBoundingClientRect().top + scrollY + 40); await new Promise(r => setTimeout(r, 600)); return window.T.floats().map(x => window.T.name(x.e)); });
          if (back && !(back.includes('.site-search-fab') && (!signedIn || back.includes('.open')))) ((found[p] ||= {})['buttons do not come back'] ||= []).push(screen + ' ' + lang + ' ' + back);
        }
        if (page.errors.length) { ((found[p] ||= {})['script errors'] ||= []).push(page.errors.splice(0).join(' | ')); }
      }
      await page.context().close();
    }
  };
  try {
    await Promise.all([lane(), lane(), lane()]);
    for (const [p, l] of Object.entries(found)) { failed++; console.log(p); for (const [what, where] of Object.entries(l)) console.log('   ' + what + '\n      ' + where.join('\n      ')); }
    console.log(`${chosen.length} pages with urgent signs, ${runs} runs, ${failed} pages with a problem`);
    if (!OFF && !failed && !LIVE) {
      const page = await open(browser, [320, 640], 'zh', true), p = chosen[0]; await go(page, p, 'zh', true);
      const sign = page.locator('[data-urgent]').last(), notes = page.locator('kg-reader .open');
      await sign.evaluate(e => e.scrollIntoView({block: 'center', behavior: 'instant'})); await page.waitForTimeout(500);
      assert.equal(await notes.evaluate(e => getComputedStyle(e).opacity), '0'); assert.equal(await notes.evaluate(e => getComputedStyle(e).pointerEvents), 'none');
      // The keyboard: Tab goes through the page to the button, which shows itself, and Enter opens the panel.
      await page.evaluate(() => { const k = document.querySelector('kg-reader'), a = document.createElement('button'); a.id = 'before'; k.before(a); a.focus({preventScroll: true}); });
      for (let i = 0; i < 4 && !(await notes.evaluate(e => e.matches(':focus'))); i++) await page.keyboard.press('Tab');
      assert.ok(await notes.evaluate(e => e.matches(':focus-visible')), 'Tab reaches the notes button'); assert.equal(await notes.evaluate(e => getComputedStyle(e).opacity), '1');
      await page.keyboard.press('Enter'); await page.locator('kg-reader .panel').waitFor(); await page.locator('kg-reader [data-key=close]').click(); await page.evaluate(() => document.getElementById('before').remove());
      // A note on the words of the sign.
      await sign.evaluate(e => { e.scrollIntoView({block: 'center', behavior: 'instant'}); const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n; do n = w.nextNode(); while (n.data.trim().length < 8); const r = document.createRange(); r.setStart(n, 0); r.setEnd(n, 8); getSelection().removeAllRanges(); getSelection().addRange(r); });
      await page.locator('kg-reader .tools').waitFor(); await page.locator('kg-reader .tools button').first().tap();
      await page.waitForFunction(() => window.KGReader.store.notes().then(l => l.length === 1));
      // No flicker: past the sign in small steps, and to and fro at its edge.
      const flips = await page.evaluate(async () => {
        const e = [...document.querySelectorAll('[data-urgent]')].pop(), at = e.getBoundingClientRect().top + scrollY, count = async f => { let n = 0; let was = document.body.classList.contains('urgent-in-view'); const t = () => { const is = document.body.classList.contains('urgent-in-view'); if (is !== was) { n++; was = is; } }; await f(t); return n; };
        scrollTo(0, at - innerHeight - 400); await new Promise(r => setTimeout(r, 700));
        const through = await count(async t => { for (let y = at - innerHeight - 400; y < at - innerHeight + 300; y += 12) { scrollTo(0, y); await window.T.frames(1); t(); } });
        scrollTo(0, at - innerHeight - 400); await new Promise(r => setTimeout(r, 700));
        const edge = await count(async t => { for (let i = 0; i < 40; i++) { scrollTo(0, at - innerHeight - 32 + (i % 2 ? 14 : -14)); await window.T.frames(2); t(); } });
        return {through, edge};
      });
      assert.ok(flips.through <= 1 && flips.edge <= 1, 'flicker: ' + JSON.stringify(flips));
      assert.deepEqual(page.errors, []); await page.context().close();
      console.log('Keyboard, a note on a sign and steady scrolling: passed.');
    }
  } finally { await browser.close(); server.close(); server.closeAllConnections(); }
  if (failed) process.exitCode = 1;
})().catch(e => { console.error(e); process.exit(1); });
