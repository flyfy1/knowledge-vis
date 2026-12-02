'use strict';
// Smoke test: serves the repo root from an in-process static server (closed at the end), loads the page in zh at
// 1280 and 390 wide, fails on console/page errors, unfilled {templates} or horizontal overflow, drives each model
// once, checks that readouts and live sentences fill, and writes screenshots to SHOT_DIR
// (default .agent/econ-graph-r2/fin-stablecoin/shots, gitignored).
// Run: NODE_PATH=~/fast/integ-life/integ-games/node_modules node economics/money/what-makes-a-stablecoin-stable/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../../../..'), rel = 'economics/money/what-makes-a-stablecoin-stable/';
const shots = process.env.SHOT_DIR || path.join(root, '.agent/econ-graph-r2/fin-stablecoin/shots');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
});
let fails = 0; const fail = m => { fails++; console.error('FAIL ' + m); };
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
      await page.waitForFunction(() => window.__essayReady === true);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) fail(`${width}: horizontal overflow ${ov}px`);
      const raw = await page.evaluate(() => [...document.querySelectorAll('main *')].filter(e => e.children.length === 0 && /\{[a-zA-Z]\w*\}|\[\[|undefined|NaN/.test(e.textContent)).map(e => e.textContent.slice(0, 60)));
      if (raw.length) fail(`${width}: unfilled text ${JSON.stringify(raw.slice(0, 4))}`);
      const setRange = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }, [id, v]);
      const text = id => page.$eval('#' + id, e => e.textContent.trim());
      for (const id of ['c3Say', 'c4Say', 'c5Say', 'c6Say', 'c7Say', 'c8Say', 'c3Per', 'c4Min', 'c5V0', 'c6Thr', 'c7Best', 'c8Share', 'c6How', 'c5How'])
        if (!(await text(id))) fail(`${width}: #${id} empty`);
      if (!/105/.test(await text('c3Say'))) fail('ch3 default should say 105 repricings');
      if (!/98\.0/.test(await text('c4Say'))) fail('ch4 default low should be 98.0 cents');
      await page.click('#c4C'); if (!/门关上/.test(await text('c4Say'))) fail('ch4 closed door sentence'); await page.click('#c4C');
      if (!/一分也拿不到/.test(await text('c5Say'))) fail('ch5 default (8% hole) should default');
      await page.click('#lab5 [data-pre="genius"]'); if (!/没有人有理由跟着跑/.test(await text('c5Say'))) fail('ch5 GENIUS preset should be calm');
      if (!/螺旋/.test(await text('c6Say'))) fail('ch6 default should spiral');
      await setRange('c6C', 5); if (!/冲击被吸收/.test(await text('c6Say'))) fail('ch6 cover 5 > threshold 4 should be safe'); await setRange('c6C', 1.6);
      if (!/5\.0%/.test(await text('c7Best'))) fail('ch7 best rate should be 5.0%');
      await page.click('input[name=c8K][value=bank]'); if (!/商业银行自己的负债/.test(await text('c8Say'))) fail('ch8 bank-liability sentence');
      for (const id of ['lab3', 'lab4', 'lab5', 'lab6', 'lab7', 'lab8', 'dg-coin', 'dg-rules']) {
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(200);
        await page.screenshot({ path: path.join(shots, `t-${id}-${width}.png`) });
      }
      if (errs.length) fail(`${width}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); }
  console.log(fails ? `${fails} failure(s)` : 'browser smoke OK');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
