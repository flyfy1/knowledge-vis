'use strict';
// Smoke test: serves the repo root from an in-process static server on PORT (default 18941; closed at the end), loads
// the page in zh at 1280 and 390 wide, fails on console/page errors or horizontal overflow, drives every model once,
// checks that readouts and live sentences fill, and writes a few screenshots to SHOT_DIR.
// Run: NODE_PATH=/Users/songyy/fast/integ-life/integ-games/node_modules node investment/basics/why-markets-go-mad/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../../../..'), rel = 'investment/basics/why-markets-go-mad/';
const shots = process.env.SHOT_DIR || path.join(root, '.agent/econ-graph-r2/w-n7/shots');
const PORT = Number(process.env.PORT || 18941);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
});
let fails = 0; const fail = m => { fails++; console.error('FAIL ' + m); };
(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const base = `http://127.0.0.1:${PORT}/`;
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
      const setRange = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }, [id, v]);
      const text = id => page.$eval('#' + id, e => e.textContent.trim());
      for (const id of ['hkSay', 'arSay', 'sqSay', 'csSay', 'ptSay', 'dpSay', 'swSay', 'isSay', 'hkP0', 'arOut', 'sqR', 'csSim', 'ptStar', 'dpCut', 'swRad', 'isF2']) if (!(await text(id))) fail(`${width}: #${id} empty`);
      if (!/1\.85/.test(await text('hkP0'))) fail('ch2 default market price should be 1.85');
      if (!/50/.test(await text('arOut'))) fail('ch3 default ruin should be 50%');
      if (!/25/.test(await text('sqR'))) fail('ch4 default rise should be 25%');
      if (!/274/.test(await text('ptStar'))) fail('ch6 default G* should be 274');
      if (!/88\.3/.test(await text('dpCut'))) fail('ch7 cut should be 88.3');
      if (!/133\.3/.test(await text('isF2'))) fail('ch9 default should be 133.3');
      await setRange('hkD', 0); if (!/泡沫是零/.test(await text('hkSay'))) fail('ch2 delta 0 should hit the none branch'); await setRange('hkD', 1);
      await setRange('sqS', 60); if (!/所有空头/.test(await text('sqSay'))) fail('ch4 S=60 should hit the all branch'); await setRange('sqS', 30);
      await setRange('ptG', 300); if (!/愿意赌/.test(await text('ptSay'))) fail('ch6 G=300 should accept'); await setRange('ptG', 150);
      await setRange('dpP', 80); if (!/她留着/.test(await text('dpSay'))) fail('ch7 P=80 should keep'); await setRange('dpP', 120);
      const before = await text('csSim'); await page.click('#csRun'); const after = await text('csSim');
      if (!after) fail('ch5 rerun empty'); void before;
      for (const id of ['ch2', 'ch3', 'ch5', 'ch8']) {
        await page.evaluate(id => document.querySelector(`#lab-${id}-model`).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(shots, `${id}-${width}.png`) });
      }
      for (const dg of ['gap', 'resale', 'ruin', 'short', 'cascade', 'value', 'odean', 'ssw', 'loop']) {
        await page.evaluate(id => document.getElementById('dg-' + id).scrollIntoView({ block: 'center' }), dg);
        if (width === 390) await page.screenshot({ path: path.join(shots, `dg-${dg}-${width}.png`) });
      }
      const small = await page.evaluate(() => [...document.querySelectorAll('.lab input, .lab button, #langToggle button')].map(e => { const r = (e.closest('label') || e).getBoundingClientRect(); return [e.id || e.value || e.tagName, Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w > 0 && h < 44));
      if (small.length) fail(`${width}: small targets ${JSON.stringify(small.slice(0, 6))}`);
      if (errs.length) fail(`${width}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); }
  console.log(fails ? `${fails} failure(s)` : 'browser smoke OK');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
