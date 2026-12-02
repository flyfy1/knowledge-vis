'use strict';
// Smoke test: serves the repo root from an in-process static server on PORT (default 18940; closed at the end), loads
// the page in zh at 1280 and 390 wide, fails on console/page errors or horizontal overflow, checks that every readout
// and live sentence fills and that the untouched labs show the prose's numbers, drives a few controls, and writes
// screenshots to SHOT_DIR.
// Run: NODE_PATH=/Users/songyy/fast/integ-life/integ-games/node_modules node investment/planning/how-long-will-the-money-last/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../../../..'), rel = 'investment/planning/how-long-will-the-money-last/';
const shots = process.env.SHOT_DIR || path.join(root, '.agent/econ-graph-r2/w-n6/shots');
const PORT = Number(process.env.PORT || 18940);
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
      const text = id => page.$eval('#' + id, e => e.textContent.trim());
      const setRange = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }, [id, v]);
      const ids = ['l1S', 'l1Say', 'l2N', 'l2Say', 'l3Pp', 'l3Say', 'l4P', 'l4Say', 'l5End', 'l5P', 'l5Say', 'l6Med', 'l6Say', 'l7Pr', 'l7Sh', 'l7Say', 'l8S', 'l8Say', 'l9Bs', 'l9Say', 'l10P', 'l10Say'];
      for (const id of ids) if (!(await text(id))) fail(`${width}: #${id} empty`);
      const want = { l1S: '27.0%', l2N: '46.9', l3Pp: '41.2', l4P: '21%', l5End: '24.1', l5P: '18%', l6Med: '85.7', l7Pr: '5.55%', l7Sh: '0%', l8S: '16.2%', l9P: '47%', l10P: '55%' };
      for (const [id, v] of Object.entries(want)) { const got = await text(id); if (!got.includes(v)) fail(`${width}: #${id} should show ${v}, got ${got}`); }
      if (!/名义收益正好被通胀抵掉/.test(await text('l3Say'))) fail('ch3 default (3%/3%) should use the zero branch: ' + await text('l3Say'));
      if (/超过了/.test(await text('l2Say'))) fail('ch2 default should use the ok branch: ' + await text('l2Say'));
      await page.click('input[name=l5O][value=worst]', { force: true }); await page.waitForTimeout(100);
      if (!/第 11 年/.test(await text('l5Say'))) fail('ch5 worst-first should run out in year 11: ' + await text('l5Say'));
      await setRange('l4S', 0); await page.waitForTimeout(100); if (!/波动为 0/.test(await text('l4Say'))) fail('ch4 calm branch');
      await setRange('l9K', 0.2); if (!/最低点在 0/.test(await text('l9Say'))) fail('ch9 none branch');
      for (const id of ['ch1', 'ch4', 'ch5', 'ch7', 'ch9', 'ch10']) {
        await page.evaluate(id => document.querySelector(`#lab-${id}-model`).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(shots, `${id}-${width}.png`) });
      }
      for (const dg of ['life', 'deplete', 'order', 'surv', 'pool', 'pillars', 'dca']) {
        await page.evaluate(id => document.getElementById('dg-' + id).scrollIntoView({ block: 'center' }), dg);
        await page.screenshot({ path: path.join(shots, `dg-${dg}-${width}.png`) });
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
