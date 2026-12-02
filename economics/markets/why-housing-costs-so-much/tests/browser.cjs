'use strict';
// Smoke test: serves the repo root from an in-process static server on PORT (default 19019; closed at the end), loads
// the page in zh at 1280 and 390 wide, fails on console/page errors or horizontal overflow, drives every model once,
// checks that readouts and live sentences fill, and writes a few screenshots to SHOT_DIR.
// Run: NODE_PATH=/Users/songyy/fast/integ-life/integ-games/node_modules node economics/markets/why-housing-costs-so-much/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../../../..'), rel = 'economics/markets/why-housing-costs-so-much/';
const shots = process.env.SHOT_DIR || path.join(root, '.agent/graph-r3/c9-housing/shots');
const PORT = Number(process.env.PORT || 19019);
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
      for (const id of ['c1Say', 'c1Pc', 'c1Rc', 'c2Say', 'c2Tp', 'c3Say', 'c3Pr', 'c3Need', 'c4Say', 'c4Max', 'c4Bind', 'c5Say', 'c5R20', 'c6Say', 'c6Peak', 'c6Keep']) {
        const s = await text(id); if (!s) fail(`${width}: #${id} empty`); else if (/[{}]|NaN|undefined/.test(s)) fail(`${width}: #${id} has a raw placeholder: ${s}`);
      }
      if (!/158/.test(await text('c1Pc'))) fail('ch1 default centre price should be 158');
      if (!/26\.9/.test(await text('c2Tp'))) fail('ch2 default tight price rise should be 26.9%');
      if (!/16\.7/.test(await text('c3Pr'))) fail('ch3 default P/R should be 16.7');
      if (!/6\.67/.test(await text('c4Max'))) fail('ch4 default max should be 6.67');
      if (!/64/.test(await text('c5R20'))) fail('ch5 default r20 should be 64%');
      if (!/21\.5/.test(await text('c6Peak'))) fail('ch6 default peak should be 21.5%');
      await setRange('c2S', -20); if (!/跌/.test(await text('c2Say'))) fail('ch2 −20% should be the down sentence'); await setRange('c2S', 30);
      await setRange('c3G', 6); await setRange('c3R', 1); await setRange('c3Risk', 0); await setRange('c3Tax', 0); await setRange('c3Keep', 1);
      if (!/任何倍数/.test(await text('c3Say'))) fail('ch3 u ≤ 0 should give the infinite sentence');
      await setRange('c3G', 2); await setRange('c3R', 4); await setRange('c3Risk', 1.5); await setRange('c3Tax', 0.5); await setRange('c3Keep', 2);
      await setRange('c4R', 7); if (!/月供/.test(await text('c4Bind'))) fail('ch4 7% should bind on the payment'); await setRange('c4R', 4);
      await setRange('c6Ltv', 90); if (!/倒欠/.test(await text('c6Say'))) fail('ch6 LTV 90% should be underwater'); await setRange('c6Ltv', 70);
      for (const id of ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6']) {
        await page.evaluate(id => document.querySelector(`#lab-${id}-model`).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(shots, `${id}-${width}.png`) });
      }
      for (const dg of ['city', 'kink', 'usercost', 'afford', 'flow', 'loop']) {
        await page.evaluate(id => document.getElementById('dg-' + id).scrollIntoView({ block: 'center' }), dg);
        await page.screenshot({ path: path.join(shots, `dg-${dg}-${width}.png`) });
      }
      const small = await page.evaluate(() => [...document.querySelectorAll('.lab input, #langToggle button')].map(e => { const r = (e.closest('label') || e).getBoundingClientRect(); return [e.id || e.value || e.tagName, Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w > 0 && h < 44));
      if (small.length) fail(`${width}: small targets ${JSON.stringify(small.slice(0, 6))}`);
      const ov2 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov2 > 1) fail(`${width}: horizontal overflow after driving ${ov2}px`);
      if (errs.length) fail(`${width}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); }
  console.log(fails ? `${fails} failure(s)` : 'browser smoke OK');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
