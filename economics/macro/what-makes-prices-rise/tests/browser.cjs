'use strict';
// Smoke test: serves the repo root from an in-process static server (closed at the end), loads the page in zh at
// 1280 and 390 wide, fails on console/page errors or horizontal overflow, checks that every canvas has drawn,
// every readout and live sentence is filled, drives one control per model, and writes screenshots of each lab and
// diagram to SHOT_DIR (default .agent/econ-graph-r2/fin-prices/shots).
// Run: NODE_PATH=~/fast/integ-life/integ-games/node_modules node economics/macro/what-makes-prices-rise/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../../../..'), rel = 'economics/macro/what-makes-prices-rise/';
const shots = process.env.SHOT_DIR || path.join(root, '.agent/econ-graph-r2/fin-prices/shots');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
});
let fails = 0; const fail = m => { fails++; console.error('FAIL ' + m); };
const LABS = ['ch1-model', 'ch2-model', 'ch3-data', 'ch3-model', 'ch4-data', 'ch5-model', 'ch6-model', 'ch7-model', 'ch8-data'];
const DGS = ['mv', 'adas', 'pc', 'sp', 'fi', 'cn', 'hy'];
const SAYS = ['ch1Say', 'ch2Say', 'ch3dSay', 'ch3Say', 'ch4dSay', 'ch5Say', 'ch6Say', 'ch7Say', 'ch8dSay'];
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const width of [1280, 390]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, locale: 'zh-CN', reducedMotion: 'reduce' });
      const page = await ctx.newPage(); const errs = [];
      page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
      page.on('pageerror', e => errs.push(String(e)));
      await page.addInitScript(() => { try { localStorage.setItem('knowledge-lang', 'zh'); } catch (e) {} });
      await page.goto(base + rel, { waitUntil: 'load' });
      await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 10000 });
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) fail(`${width}: horizontal overflow ${ov}px`);
      // labs: scroll each into view (drawing is gated on screen), check canvases drew, screenshot
      for (const lab of LABS) {
        const sel = `#lab-${lab}`;
        if (!(await page.$(sel))) { fail(`${width}: ${sel} missing`); continue; }
        await page.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel);
        await page.waitForTimeout(400);
        const blank = await page.evaluate(s => [...document.querySelectorAll(s + ' canvas')].filter(c => {
          if (!c.width || !c.height) return true;
          const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; const set = new Set();
          for (let i = 0; i < d.length && set.size < 3; i += 4 * 97) set.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]);
          return set.size < 3;
        }).map(c => c.id), sel);
        if (blank.length) fail(`${width}: blank canvas ${blank.join(',')}`);
        await page.screenshot({ path: path.join(shots, `${lab}-${width}.png`) });
      }
      for (const id of SAYS) { const s = await page.$eval('#' + id, e => e.textContent.trim()).catch(() => ''); if (!s) fail(`${width}: #${id} empty`); }
      const emptyReads = await page.evaluate(() => [...document.querySelectorAll('.lab .read b, .lab output')].filter(e => !e.textContent.trim()).map(e => e.id));
      if (emptyReads.length) fail(`${width}: empty readouts ${emptyReads.join(',')}`);
      const rawKeys = await page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].filter(e => { const k = e.dataset.i18n || e.dataset.i18nHtml; return e.textContent.trim() === k || !e.textContent.trim(); }).map(e => e.dataset.i18n || e.dataset.i18nHtml).slice(0, 8));
      if (rawKeys.length) fail(`${width}: unfilled i18n ${rawKeys.join(',')}`);
      // drive one control per model and check its sentence changes
      const setRange = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }, [id, v]);
      const text = id => page.$eval('#' + id, e => e.textContent.trim());
      for (const [say, act] of [['ch2Say', () => page.check('input[name=aK][value=demand]')], ['ch3Say', () => setRange('pT', 0.9)],
        ['ch5Say', () => setRange('wA', 1)], ['ch6Say', () => setRange('sD', 0.5)], ['ch7Say', () => setRange('fP', -3)]]) {
        const before = await text(say); await act(); await page.waitForTimeout(150);
        if (await text(say) === before) fail(`${width}: #${say} did not change after input`);
      }
      for (const dg of DGS) {
        await page.evaluate(id => document.getElementById('dg-' + id).scrollIntoView({ block: 'center' }), dg);
        await page.screenshot({ path: path.join(shots, `dg-${dg}-${width}.png`) });
      }
      if (errs.length) fail(`${width}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); }
  console.log(fails ? `${fails} failure(s)` : 'browser smoke OK');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
