'use strict';
// Smoke test: serves the repo root from an in-process static server (closed at the end), loads the page in zh at
// 1280 and 390 wide, fails on console/page errors, horizontal overflow, empty live sentences or blank canvases,
// and writes screenshots of every lab and diagram to SHOT_DIR (default .agent/econ-graph-r2/fin-recessions/shots).
// Run: NODE_PATH=~/fast/integ-life/integ-games/node_modules node economics/macro/why-recessions-happen/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../../../..'), rel = 'economics/macro/why-recessions-happen/';
const shots = process.env.SHOT_DIR || path.join(root, '.agent/econ-graph-r2/fin-recessions/shots');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
});
let fails = 0; const fail = m => { fails++; console.error('FAIL ' + m); };
const labs = ['ch1-model', 'ch2-model', 'ch3-model', 'ch4-model', 'ch6-model', 'ch7-model', 'ch8-model', 'ch9-data'];
const canvases = ['c1Cv', 'c2Cv', 'c3Cv', 'c3Pl', 'c4Cv', 'c6Cv', 'c7Cv', 'c8Cv', 'c9Cv'];
const says = ['c1Say', 'c2Say', 'c3Say', 'c4Say', 'c6Say', 'c7Say', 'c8Say'];
const dgs = ['flow', 'acc', 'plane', 'chain', 'shocks', 'bs', 'lags', 'conf'];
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
      await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 10000 }).catch(() => fail(`${width}: __essayReady never set`));
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) fail(`${width}: horizontal overflow ${ov}px`);
      for (const id of labs) {
        if (!(await page.$('#lab-' + id))) { fail(`${width}: #lab-${id} missing`); continue; }
        await page.evaluate(id => document.getElementById('lab-' + id).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(shots, `${id}-${width}.png`) });
      }
      for (const id of says) {
        const s = await page.$eval('#' + id, e => e.textContent.trim()).catch(() => '');
        if (!s) fail(`${width}: #${id} empty`); else if (/\{\w+\}/.test(s)) fail(`${width}: #${id} unfilled placeholder: ${s}`);
      }
      for (const id of canvases) {
        const inked = await page.evaluate(id => {
          const c = document.getElementById(id); if (!c || !c.width || !c.height) return false;
          const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
          for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false;
        }, id);
        if (!inked) fail(`${width}: canvas #${id} blank`);
      }
      for (const dg of dgs) {
        const el = await page.$('#dg-' + dg);
        if (!el) { fail(`${width}: #dg-${dg} missing`); continue; }
        await page.evaluate(id => document.getElementById('dg-' + id).scrollIntoView({ block: 'center' }), dg);
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(shots, `dg-${dg}-${width}.png`) });
      }
      if (errs.length) fail(`${width}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); }
  console.log(fails ? `${fails} failure(s)` : 'browser smoke OK');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
