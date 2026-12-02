'use strict';
// Smoke test: serves the repo root from an in-process static server on PORT (default 18942; closed at the end), loads
// the page in zh at 1280 and 390 wide, fails on console/page errors or horizontal overflow, drives every model once,
// checks that readouts and live sentences fill, and writes a few screenshots to SHOT_DIR.
// Run: NODE_PATH=/Users/songyy/fast/integ-life/integ-games/node_modules node economics/markets/how-electricity-is-priced/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../../../..'), rel = 'economics/markets/how-electricity-is-priced/';
const shots = process.env.SHOT_DIR || path.join(root, '.agent/econ-graph-r2/w-n8/shots');
const PORT = Number(process.env.PORT || 18942);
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
      for (const id of ['moSay', 'rnSay', 'scSay', 'dySay', 'ngSay', 'stSay', 'mmSay', 'nwSay', 'lcSay', 'moP', 'rnPab', 'scMult', 'dyNoon', 'ngHours', 'stPer', 'mmGap', 'nwRent', 'lcCap']) {
        const s = await text(id); if (!s) fail(`${width}: #${id} empty`); else if (/[{}]|NaN|undefined/.test(s)) fail(`${width}: #${id} has a raw placeholder: ${s}`);
      }
      if (!/556/.test(await text('moP'))) fail('ch2 default price should be 556');
      if (!/3,424/.test(await text('rnPab'))) fail('ch3 default pay-as-bid bill should be 3,424');
      await setRange('moD', 85); if (!/切/.test(await text('moSay'))) fail('ch2 D=85 should shed'); await setRange('moD', 65);
      await setRange('ngSub', 50); if (!/7 小时/.test(await text('ngHours'))) fail('ch6 subsidy 50 should give 7 negative hours, got ' + await text('ngHours')); await setRange('ngSub', 0);
      await setRange('stP', 30); if (!/压到/.test(await text('stSay'))) fail('ch7 30 GW should hit the zero branch'); await setRange('stP', 10);
      await setRange('nwT', 30); if (!/没有堵/.test(await text('nwSay'))) fail('ch9 T=30 should be unconstrained'); await setRange('nwT', 10);
      await setRange('lcSolar', 40); if (!/低于/.test(await text('lcSay'))) fail('ch10 40 GW should be below LCOE'); await setRange('lcSolar', 30);
      await setRange('mmCap', 20000); if (!/够付/.test(await text('mmSay'))) fail('ch8 cap 20000 should break even'); await setRange('mmCap', 1500);
      for (const id of ['ch2', 'ch3', 'ch5', 'ch7', 'ch9']) {
        await page.evaluate(id => document.querySelector(`#lab-${id}-model`).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(shots, `${id}-${width}.png`) });
      }
      for (const dg of ['balance', 'stack', 'neg', 'wires']) {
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
