'use strict';
/* Floating controls on phones (specs/site-navigation.md "Floating chapter rail"): at 320, 360 and 390 px, zh and en,
   the contents button, the search button and the offline message never cover each other, never stay on top of a lab's
   controls, and keep a 48 px target. Needs a built package: FLOAT_SITE (default http://127.0.0.1:18951).
   FLOAT_LOGIN=1 looks again with a reader logged in, whose notes button floats too (local servers of reader-lib.cjs). */
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const SITE = (process.env.FLOAT_SITE || 'http://127.0.0.1:18951').replace(/\/$/, '');
const PAGES = (process.env.FLOAT_PAGES || '/computing/systems/how-a-computer-is-wired/,/physics/circuits/ohms-law/,/biology/cells/enzymes/,/chemistry/reactions/combustion-triangle/,/arts/visual/how-perspective-works/,/arts/music/why-notes-sound-good-together/,/biology/body/action-potential/,/leetcode/').split(',');

// Runs in the page. Looks at every chapter (the label changes with it) and at the very end of the page.
async function look() {
  const wait = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, document.querySelector('kg-reader') ? 260 : 30))));
  const FLOAT = '.site-chapter-fab,.site-search-fab,.kg-offline-pill,[data-offline-pill]';
  const shown = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const name = el => el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : el.tagName.toLowerCase() + (el.id ? '#' + el.id : '');
  const meet = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5;
  const notes = document.querySelector('kg-reader');
  const floats = () => [...document.querySelectorAll(FLOAT), ...(notes ? notes.shadowRoot.querySelectorAll('.open') : [])].filter(shown);
  const controls = [...document.querySelectorAll('button,input,select,textarea,[role=slider],[role=button]')].filter(el => !el.closest('integ-family-bar,.site-chapter-rail,.site-search-modal') && !el.matches(FLOAT));
  const bad = new Set(), sizes = {};
  const pairs = () => {
    const f = floats();
    f.forEach((a, i) => {
      const ra = a.getBoundingClientRect();
      sizes[name(a)] = Math.max(sizes[name(a)] || 0, Math.round(ra.width));
      if (ra.width < 47.5 || ra.height < 47.5) bad.add(name(a) + ' smaller than 48 px');
      if (ra.left < 0 || ra.right > innerWidth) bad.add(name(a) + ' leaves the screen');
      f.slice(i + 1).forEach(b => { const rb = b.getBoundingClientRect(); if (meet(ra, rb)) bad.add(name(a) + ' and ' + name(b) + ' overlap: ' + Math.round(ra.right) + ' > ' + Math.round(rb.left)); });
    });
    // Controls that stay on screen themselves (fixed or sticky) are covered for good, not in passing.
    for (const el of controls) {
      let p = el, stays = false;
      for (; p && p !== document.body; p = p.parentElement) if (/fixed|sticky/.test(getComputedStyle(p).position)) { stays = true; break; }
      if (!stays || !shown(el)) continue;
      const r = el.getBoundingClientRect();
      for (const a of f) if (r.top > innerHeight / 2 && meet(a.getBoundingClientRect(), r)) bad.add(name(a) + ' covers the fixed control ' + name(el));
    }
  };
  const stops = [...document.querySelectorAll('nav.toc a[href^="#"], nav.step-nav a[href^="#"]')].map(a => document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))).filter(Boolean);
  pairs();
  for (const el of stops) { el.scrollIntoView({behavior: 'instant'}); await wait(); pairs(); }
  // At the end of the page nothing can be scrolled clear any more.
  scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'}); await wait(); pairs();
  for (const el of [...controls, ...document.querySelectorAll('main a[href], footer a[href]')].filter(shown)) {
    const r = el.getBoundingClientRect();
    for (const a of floats()) if (r.bottom > 0 && r.top < innerHeight && meet(a.getBoundingClientRect(), r)) bad.add(name(a) + ' covers ' + name(el) + ' "' + el.textContent.trim().slice(0, 24) + '" at the end of the page');
  }
  return {bad: [...bad], sizes, controls: controls.length, chapters: stops.length};
}

(async () => {
  // With a visible scrollbar, as on a small desktop window: 100vw is then wider than the room there is.
  const browser = await chromium.launch({ignoreDefaultArgs: ['--hide-scrollbars']});
  let failed = 0, checked = 0, storageState;
  if (process.env.FLOAT_LOGIN) {
    const lib = require('./reader-lib.cjs'), one = await browser.newContext(), page = await one.newPage();
    await page.goto(SITE + '/', {waitUntil: 'load'}); await lib.login(page, 'floats' + Date.now() + '@example.test');
    storageState = await one.storageState(); await one.close();
  }
  try {
    for (const [width, mode] of [320, 360, 390].flatMap(w => [[w, 'phone'], [w, 'scrollbar'], [w, 'large text']])) {
      const ctx = await browser.newContext({viewport: {width, height: 700}, hasTouch: true, isMobile: mode !== 'scrollbar', serviceWorkers: 'block', storageState});
      await ctx.route(/google|cloudflareinsights/, r => r.abort());
      const page = await ctx.newPage();
      for (const lang of ['', '/en']) for (const p of PAGES) {
        await page.goto(SITE + lang + p, {waitUntil: 'load'});
        if (mode === 'large text') await page.addStyleTag({content: '.site-chapter-fab,.site-search-fab{font-size:20px!important}'});
        if (process.env.FLOAT_LOGIN) { await page.waitForFunction(() => window.KGReader && window.KGReader.notes); await page.evaluate(() => { for (const t of document.querySelector('kg-reader').shadowRoot.querySelectorAll('.toast')) t.remove(); }); }
        await page.waitForTimeout(process.env.FLOAT_LOGIN ? 900 : 300);
        const out = await page.evaluate(look);
        checked++;
        if (out.bad.length) { failed++; console.log(width + ' ' + mode + ' ' + lang + p + ' ' + JSON.stringify(out.sizes) + '\n  ' + out.bad.join('\n  ')); }
      }
      await ctx.close();
    }
    assert.equal(failed, 0, failed + ' of ' + checked + ' page views have a covered control');
    console.log('Floating controls: ' + checked + ' page views at 320, 360 and 390 px, zh and en, on a phone, with a scrollbar and with large text, passed.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message); process.exit(1); });
