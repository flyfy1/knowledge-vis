'use strict';
// Home page redesign (specs/home.md): the acceptance numbers of §7.1, the scale test, fallbacks, list views,
// in-place domain links and the no-JS hero. Run against a local server of the source tree (serially):
//   NODE_PATH=~/fast/integ-life/integ-games/node_modules HOME_TEST_URL=http://127.0.0.1:18871/ node tests/home-redesign.cjs
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const base = (process.env.HOME_TEST_URL || 'http://127.0.0.1:18871/').replace(/\/?$/, '/');
const CONFIG = fs.readFileSync(path.join(root, 'pages.config.js'), 'utf8');
const box = { window: {} };
vm.runInNewContext(CONFIG, box);
const cfg = JSON.parse(JSON.stringify(box.window));
const bySlug = new Map(cfg.KNOWLEDGE_PAGES.map(p => [p.slug, p]));
let checks = 0;
const ok = (v, m) => { assert.ok(v, m); checks++; };
const eq = (a, b, m) => { assert.deepEqual(a, b, m); checks++; };

// The metrics of the spec's measure.cjs (same definitions), on the current page.
const measure = page => page.evaluate(() => {
  const VW = innerWidth, VH = innerHeight;
  const rect = e => e.getBoundingClientRect();
  const shown = e => { const r = rect(e); if (!r.width || !r.height) return false; const cs = getComputedStyle(e); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0; };
  const inFold = r => r.bottom > 0 && r.top < VH && r.right > 0 && r.left < VW;
  let text = ''; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!e || !n.textContent.trim() || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName) || !shown(e)) continue; const rg = document.createRange(); rg.selectNodeContents(n); if (inFold(rg.getBoundingClientRect())) text += n.textContent.trim() + ' '; }
  const han = (text.match(/[㐀-鿿]/g) || []).length, latin = (text.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;
  const pics = [...document.querySelectorAll('img,canvas,svg,picture,video')].filter(e => shown(e) && rect(e).width >= 80 && rect(e).height >= 50);
  let area = 0; for (const e of pics) { const r = rect(e); area += Math.max(0, Math.min(r.right, VW) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, VH) - Math.max(r.top, 0)); }
  const styles = new Set(); document.querySelectorAll('body *').forEach(e => { if (shown(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) { const cs = getComputedStyle(e); styles.add(cs.fontSize + '/' + cs.fontWeight); } });
  return {
    viewports: document.documentElement.scrollHeight / VH, docH: document.documentElement.scrollHeight,
    foldUnits: han + latin, foldPics: pics.filter(e => inFold(rect(e))).length, picArea: 100 * area / (VW * VH),
    firstPicTop: pics.length ? Math.min(...pics.map(e => rect(e).top + scrollY)) : null,
    foldInteractive: [...document.querySelectorAll('a,button,input,select,summary')].filter(e => shown(e) && inFold(rect(e))).length,
    cards: [...document.querySelectorAll('a.card')].filter(shown).length, linkP: [...document.querySelectorAll('a p')].filter(shown).length,
    picLinks: [...document.querySelectorAll('a')].filter(a => shown(a) && a.querySelector('img,.pic')).length,
    tiles: document.querySelectorAll('a.domain-tile').length, latest: document.querySelectorAll('a.latest-item').length,
    pills: [...document.querySelectorAll('.cat-badge,.stage-badge,.date-badge')].filter(shown).length,
    links: [...document.querySelectorAll('a')].filter(shown).length, typeStyles: styles.size,
    moreDomains: document.querySelectorAll('p.more-domains a').length,
    // A phone browser zooms out to fit content wider than the screen: then innerWidth grows instead of overflowing.
    overflow: Math.max(document.documentElement.scrollWidth - document.documentElement.clientWidth, innerWidth - screen.width),
  };
});

// A copy of pages.config.js with two new categories (4 and 5 pages) and 100 fake essays without thumbnails (§7.2).
const fakeConfig = (opts = {}) => {
  const add = [];
  if (opts.cats !== false) add.push('window.KNOWLEDGE_CATEGORIES.push({id:"fakefour",name:{zh:"假分类四",en:"Fake Four"}},{id:"fakefive",name:{zh:"假分类五",en:"Fake Five"}});');
  const row = (slug, cat, created) => 'window.KNOWLEDGE_PAGES.push(' + JSON.stringify({ slug, title: { zh: '测试页 ' + slug, en: 'Test page ' + slug }, desc: { zh: '测试', en: 'Test' },
    category: cat, subtopic: 'x', stage: 'university', status: 'live', path: 'fake/' + slug + '/', created }) + ');';
  for (let i = 0; i < (opts.cats === false ? 0 : 4); i++) add.push(row('fake4-' + i, 'fakefour', '2026-01-0' + (i + 1)));
  for (let i = 0; i < (opts.cats === false ? 0 : 5); i++) add.push(row('fake5-' + i, 'fakefive', '2026-01-0' + (i + 1)));
  for (let i = opts.essays === false ? 100 : 100 - (opts.essays || 100); i < 100; i++) add.push(row('fake-essay-' + i, 'economics', '2099-12-31'));
  // Threshold check: only tech's and the smaller real domains' pages are taken out, so that the ten largest are left and the top 12 has room for a
  // 5-page domain however many real domains have reached 5 pages (language did in December 2026).
  if (opts.shrink) add.push('(function(){ var n = {}, P = window.KNOWLEDGE_PAGES.filter(function(p){ return !/^fake/.test(p.category); });'
    + ' P.forEach(function(p){ if (p.status === "live" && p.category !== "tech") n[p.category] = (n[p.category] || 0) + 1; });'
    + ' var keep = Object.keys(n).sort(function(a, b){ return n[b] - n[a]; }).slice(0, 10);'
    + ' P.forEach(function(p){ if (keep.indexOf(p.category) < 0) p.status = "planned"; }); })();');
  return CONFIG + '\n' + add.join('\n') + '\n';
};

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const open = async (vp, lang, opts = {}) => {
    const ctx = await browser.newContext({ viewport: vp, isMobile: vp.width < 600, hasTouch: vp.width < 600, javaScriptEnabled: opts.js !== false });
    await ctx.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
    if (opts.config) await ctx.route(/\/pages\.config\.js(\?|$)/, r => r.fulfill({ status: 200, contentType: 'text/javascript', body: opts.config }));
    if (opts.noThumbs) await ctx.route(/\/home-data\.js(\?|$)/, async r => {
      const res = await r.fetch(); const body = (await res.text()).replace(/"zh":\[[^\]]*\],"en":\[[^\]]*\]/, '"zh":[],"en":[]').replace(/"covers":\{[^}]*\}/, '"covers":{}');
      r.fulfill({ status: 200, contentType: 'text/javascript', body });
    });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(`${lang}/${vp.width}: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(`${lang}/${vp.width}: ${m.text()}`); });
    return { ctx, page };
  };
  const PHONE = { width: 390, height: 844 }, DESKTOP = { width: 1440, height: 900 };
  try {
    // 1. Acceptance numbers (§7.1), all four combinations.
    const baseline = {};
    for (const [vn, vp] of [['phone', PHONE], ['desktop', DESKTOP]]) for (const lang of ['zh', 'en']) {
      const { ctx, page } = await open(vp, lang);
      await page.goto(base, { waitUntil: 'networkidle' });
      const m = await measure(page);
      const tag = `${vn}-${lang}`;
      baseline[tag] = m;
      eq(m.overflow, 0, `${tag} A12 no horizontal overflow (layout width)`);
      const phone = vn === 'phone';
      ok(m.foldPics >= (phone ? 3 : 5), `${tag} A1 pictures above the fold: ${m.foldPics}`);
      ok(m.picArea >= (phone ? 35 : 28), `${tag} A2 picture area ${m.picArea.toFixed(1)}%`);
      ok(m.firstPicTop !== null && m.firstPicTop <= (phone ? (lang === 'en' ? 160 : 130) : 100), `${tag} A3 first picture top ${m.firstPicTop}`);
      ok(m.foldUnits <= { 'phone-zh': 90, 'phone-en': 55, 'desktop-zh': 160, 'desktop-en': 100 }[tag], `${tag} A4 fold text ${m.foldUnits}`);
      ok(m.picLinks <= 17 && m.cards === 0 && m.tiles <= 12 && m.latest <= 4, `${tag} A5 picture links ${m.picLinks}, cards ${m.cards}`);
      eq(m.linkP, 0, `${tag} A6 no paragraphs inside links`);
      eq(m.pills, 0, `${tag} A7 no badge pills`);
      ok(m.links <= 38 + m.moreDomains, `${tag} A8 visible links ${m.links} (more-domains ${m.moreDomains})`);
      ok(m.viewports <= (phone ? 3.5 : 2.5), `${tag} A9 height ${m.viewports.toFixed(2)} viewports`);
      ok(m.typeStyles <= 9, `${tag} A10 type styles ${m.typeStyles}`);
      ok(m.foldInteractive <= (phone ? 12 : 28), `${tag} A11 fold controls ${m.foldInteractive}`);
      // Tiles: one shape, a name and a number; pictures all the same size.
      const tiles = await page.$$eval('a.domain-tile', els => els.map(a => ({ pic: !!a.querySelector('.pic'), w: Math.round(a.querySelector('.pic').getBoundingClientRect().width), h: Math.round(a.querySelector('.pic').getBoundingClientRect().height), words: a.textContent.trim() })));
      ok(tiles.every(t => t.pic && t.w === tiles[0].w && t.h === tiles[0].h), `${tag} tile pictures share one size`);
      // Map labels only on desktop, never inside the atlas link.
      const labels = await page.$$eval('a.map-label', els => els.filter(e => e.getBoundingClientRect().width > 0).length);
      ok(phone ? labels === 0 : labels > 0 && labels <= 12, `${tag} map labels ${labels}`);
      eq(await page.evaluate(() => document.querySelectorAll('a a').length), 0, `${tag} no nested links`);
      // Stats line equals the atlas header numbers (B12): both come from the merged graph.
      const stats = await page.$eval('#mapStats', e => e.textContent);
      const atlas = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, 'atlas/data.js'), 'utf8'), atlas);
      ok(stats.includes(atlas.window.ATLAS.nodes.length.toLocaleString('en-US')) && stats.includes(atlas.window.ATLAS.edges.length.toLocaleString('en-US')), `${tag} B12 stats line ${stats}`);
      // B7: entrances.
      for (const sel of ['a.hero-map[href="atlas/"]', 'nav.home-links a[href*="category=leetcode"]', 'nav.home-links a[href*="category=demos"]', 'nav.home-links a[href="variants/claude-code/"]', 'nav.home-links a[href="offline/"]', 'nav.home-links a[href*="view=featured"]', '.latest-band a[href*="view=essays"]']) {
        eq(await page.locator(sel).count(), 1, `${tag} B7 ${sel}`);
      }
      await ctx.close();
    }
    // A12: no horizontal overflow at 320, 390, 768, 1440.
    for (const width of [320, 390, 768, 1440]) for (const lang of ['zh', 'en']) {
      const { ctx, page } = await open({ width, height: 900 }, lang);
      await page.goto(base, { waitUntil: 'networkidle' });
      eq((await measure(page)).overflow, 0, `A12 ${lang}/${width} no horizontal overflow`);
      await ctx.close();
    }

    // 2. Scale (§7.2): 100 more essays and two new categories; the page does not grow.
    for (const [vn, vp] of [['phone', PHONE], ['desktop', DESKTOP]]) {
      const { ctx, page } = await open(vp, 'en', { config: fakeConfig() });
      await page.goto(base, { waitUntil: 'networkidle' });
      const m = await measure(page);
      const tag = `scale ${vn}`;
      ok(m.cards === 0 && m.tiles <= 12 && m.latest === 4 && m.linkP === 0 && m.pills === 0, `${tag} A5–A7 hold`);
      ok(m.links <= 38 + m.moreDomains, `${tag} A8 links ${m.links}`);
      ok(m.viewports <= (vn === 'phone' ? 3.5 : 2.5), `${tag} A9 ${m.viewports.toFixed(2)}`);
      // Compare with 4 fake essays and no new category, so that Latest shows the same four rows (essays 96 to 99) on both sides. Against the real
      // home page this depended on whether the newest pages' meta lines wrap, not on the page count (17, 45, then 61 px in December 2026).
      const small = await open(vp, 'en', { config: fakeConfig({ essays: 4, cats: false }) });
      await small.page.goto(base, { waitUntil: 'networkidle' });
      const before = (await measure(small.page)).docH;
      await small.ctx.close();
      ok(Math.abs(m.docH - before) <= 44, `${tag} height ${before} → ${m.docH}`);
      ok(await page.locator('p.more-domains a[data-cat="fakefour"]').count() === 1 && await page.locator('p.more-domains a[data-cat="fakefive"]').count() === 1, `${tag} both new small domains are in the "Also" line (the top 12 are full)`);
      eq(await page.$$eval('a.latest-item', els => els.map(a => !!a.querySelector('.pic-fallback'))), [true, true, true, true], `${tag} fake essays show the fallback picture in Latest`);
      await ctx.close();
    }
    // Threshold: 5 live pages make a tile (when it ranks in the top 12), 4 do not.
    {
      const { ctx, page } = await open(DESKTOP, 'zh', { config: fakeConfig({ essays: false, shrink: true }) });
      await page.goto(base, { waitUntil: 'networkidle' });
      ok(await page.locator('a.domain-tile[data-cat="fakefive"]').count() === 1, 'a domain with 5 pages becomes a tile');
      ok(await page.locator('a.domain-tile[data-cat="fakefive"] .pic-fallback').count() === 1, 'the new domain shows the fallback panel');
      ok(await page.locator('p.more-domains a[data-cat="fakefour"]').count() === 1 && await page.locator('a.domain-tile[data-cat="fakefour"]').count() === 0, 'a domain with 4 pages stays in the "Also" line');
      ok(await page.locator('a.domain-tile[data-cat="tech"]').count() === 0, 'planned pages do not count');
      await ctx.close();
    }

    // 3. No thumbnails at all: every tile and Latest item falls back, same size, page intact.
    {
      const { ctx, page } = await open(DESKTOP, 'zh', { noThumbs: true });
      await page.goto(base, { waitUntil: 'networkidle' });
      const t = await page.$$eval('a.domain-tile .pic, a.latest-item .pic', els => els.map(e => [e.classList.contains('pic-fallback'), Math.round(e.getBoundingClientRect().height)]));
      ok(t.length && t.every(x => x[0]), 'missing thumbnails: every picture is the fallback panel');
      eq((await measure(page)).docH, baseline['desktop-zh'].docH, 'missing thumbnails: page height unchanged');
      await ctx.close();
    }

    // 4. List views (B6) and unknown view values.
    {
      const { ctx, page } = await open(DESKTOP, 'zh');
      await page.goto(base + '?view=featured', { waitUntil: 'networkidle' });
      const want = cfg.KNOWLEDGE_FEATURED.filter(s => bySlug.has(s)).map(s => bySlug.get(s).title.zh);
      eq(await page.locator('#grid > a.card h2').allInnerTexts(), want, '?view=featured lists KNOWLEDGE_FEATURED in order');
      ok(await page.locator('#filters').isVisible() && !(await page.locator('.hero-pic').isVisible()), 'list view: chips shown, hero picture hidden');
      await page.goto(base + '?view=essays', { waitUntil: 'networkidle' });
      const essays = cfg.KNOWLEDGE_ESSAYS.filter(s => bySlug.has(s)).map(s => bySlug.get(s).title.zh);
      eq(await page.locator('.essay-grid > a.card h2').allInnerTexts(), essays, '?view=essays lists KNOWLEDGE_ESSAYS in order');
      ok(await page.locator('.essay-grid > a.card .pic img').count() > 0, 'rows carry thumbnails');
      await page.goto(base + '?view=nonsense', { waitUntil: 'networkidle' });
      ok(await page.locator('a.domain-tile').count() > 0, 'unknown view falls back to home');
      // B5: a tile opens its domain in place; Back returns home with the tile on screen.
      await page.goto(base, { waitUntil: 'networkidle' });
      const tile = page.locator('a.domain-tile[data-cat="economics"]');
      await tile.scrollIntoViewIfNeeded();
      await tile.click();
      eq(new URL(page.url()).search, '?category=economics', 'tile opens the domain view in place');
      ok(await page.locator('#catChips .chip[data-cat="economics"]').evaluate(e => e === document.activeElement), 'focus moves to the pressed chip');
      await page.goBack();
      await page.waitForTimeout(300);
      const r = await tile.evaluate(e => { const b = e.getBoundingClientRect(); return [b.top, b.bottom, innerHeight]; });
      ok(r[1] > 0 && r[0] < r[2], 'Back returns home with the tile on screen ' + JSON.stringify(r));
      // A list-view link opens in place too.
      await page.locator('nav.home-links a[href*="view=featured"]').click();
      eq(new URL(page.url()).search, '?view=featured', 'link row opens the featured view in place');
      await ctx.close();
    }

    // 5. No JavaScript (B8): header, map picture and tagline are there.
    {
      const { ctx, page } = await open(PHONE, 'zh', { js: false });
      await page.goto(base);
      ok(await page.locator('a.hero-map img').isVisible() && await page.locator('.tagline').isVisible() && await page.locator('h1').isVisible(), 'no JS: header, map and tagline visible');
      await ctx.close();
    }
    eq(errors, [], 'no console errors');
    console.log(JSON.stringify({ pass: true, checks, base }));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
