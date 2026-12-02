'use strict';
// Smoke test: serves the repo root from an in-process static server (closed at the end), loads the page in zh at
// 1280 (motion allowed) and 390 (reduced motion), fails on console/page errors, horizontal overflow, empty readouts or
// live sentences, blank canvases, or a live sentence that does not switch branch when a control crosses its threshold.
// Writes one screenshot per lab to SHOT_DIR (default .agent/graph-r3/which-way/shots under the repo root).
// Run: NODE_PATH=~/fast/integ-life/integ-games/node_modules node chemistry/reactions/which-way-reactions-go/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../../../..'), rel = 'chemistry/reactions/which-way-reactions-go/';
const shots = process.env.SHOT_DIR || path.join(root, '.agent/graph-r3/which-way/shots');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
});
let fails = 0; const fail = m => { fails++; console.error('FAIL ' + m); };
const LABS = ['lab1', 'lab2', 'lab3', 'lab3b', 'lab4', 'lab5', 'lab6', 'lab7', 'lab8', 'lab9', 'lab10', 'lab11'];
const SAYS = ['c1Say', 'c2Say', 'c3Say', 'c3pSay', 'c4Say', 'c5Say', 'c6Say', 'c7Say', 'c8Say', 'c9Say', 'c10Say', 'c11SayE', 'c11SayD'];
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const [width, motion] of [[1280, 'no-preference'], [390, 'reduce']]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, locale: 'zh-CN', reducedMotion: motion });
      const page = await ctx.newPage(); const errs = [];
      page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
      page.on('pageerror', e => errs.push(String(e)));
      await page.addInitScript(() => { try { localStorage.setItem('knowledge-lang', 'zh'); } catch (e) {} });
      await page.goto(base + rel, { waitUntil: 'load' });
      await page.waitForFunction(() => window.__essayReady === true);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) fail(`${width}: horizontal overflow ${ov}px`);
      const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }, [id, v]);
      const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change')); }, [name, v]);
      const text = id => page.$eval('#' + id, e => e.textContent.trim());
      const expect = async (id, re, what) => { const s = await text(id); if (!re.test(s)) fail(`${width} ${what}: #${id} = ${s.slice(0, 90)}`); };
      // every readout and live sentence fills
      const empty = await page.evaluate(() => [...document.querySelectorAll('.lab .read b, .lab .say, .lab output')].filter(e => !e.textContent.trim()).map(e => e.id));
      if (empty.length) fail(`${width}: empty readouts ${empty.join(', ')}`);
      const raw = await page.evaluate(() => [...document.querySelectorAll('.lab')].map(e => e.textContent).join(' ').match(/\{\w+\}|<\/?(sup|sub|em)>|undefined|NaN/g));
      if (raw) fail(`${width}: unfilled text ${raw.slice(0, 5).join(' ')}`);
      // default states (the prose describes these)
      await expect('c1Say', /是正的/, 'ch1 default ice at +10 °C melts');
      await expect('c3pSay', /冻住/, 'ch3b default 0.5 eV at 300 K is frozen');
      await expect('c4Say', /不会发生/, 'ch4 default lime at 300 K');
      await expect('c5Say', /向左退/, 'ch5 default ξ = 0.6 is past the minimum');
      await expect('c6Say', /放热/, 'ch6 default ammonia');
      await expect('c7H', /9\.\d 秒/, 'ch7 default half-life about 9 s');
      await expect('c8Say', /碳抢得到氧/, 'ch8 default iron at 1500 K');
      await expect('c9Bt', /455 °C/, 'ch9 default best temperature');
      await expect('c9Say', /离峰不远/, 'ch9 default near the peak');
      await expect('c10B', /14% \/ 86%/, 'ch10 default coexisting phases');
      await expect('c11SayE', /废热/, 'ch11 default 1.9 V above thermoneutral');
      await expect('c11W', /19\.2/, 'ch11 default 425 ppm minimum work');
      // branches
      await set('c1T', 263.15); await expect('c1Say', /是负的/, 'ch1 ice at −10 °C'); await expect('c1Ro', /−0\.8/, 'ch1 total at −10 °C');
      await set('c1T', 273.15); await expect('c1Say', /打平/, 'ch1 ice at 0 °C');
      await pick('c1P', 'lime'); await expect('c1Say', /是正的/, 'ch1 lime at 1000 °C default');
      await set('c1T', 773.15); await expect('c1Say', /是负的/, 'ch1 lime at 500 °C');
      await set('c3N', 0); await expect('c3Say', /太小/, 'ch3 tiny bath'); await set('c3N', 100); await expect('c3Say', /分不出来/, 'ch3 large bath');
      await set('c3E', -2); await set('c3T', 3000); await expect('c3pSay', /各占一半/, 'ch3b hot');
      await pick('c4R', 'ozone'); await expect('c4Say', /两笔账都是亏的/, 'ch4 ozone');
      await pick('c4R', 'nh3'); await set('c4T', 300); await expect('c4Say', /会发生/, 'ch4 ammonia cold');
      await set('c5X', 0.05); await expect('c5Say', /反应向右/, 'ch5 left of minimum');
      await pick('c6R', 'lime'); await expect('c6Say', /吸热/, 'ch6 lime');
      await set('c7B', 100); await expect('c7Say', /不放行/, 'ch7 high barrier'); await expect('c7H', /小时/, 'ch7 100 kJ/mol in hours');
      await set('c7B', 80); await set('c7C', 10); await expect('c7Sp', /57/, 'ch7 catalyst 10 kJ/mol speeds 57×');
      await pick('c8M', 'oxAl'); await expect('c8Say', /抢不动/, 'ch8 aluminium');
      await set('c9T', 320); await expect('c9Say', /速率说了算/, 'ch9 cold bed'); await set('c9T', 620); await expect('c9Say', /平衡说了算/, 'ch9 hot bed');
      await set('c10T', 1.2); await expect('c10Say', /一相/, 'ch10 above Tc');
      await set('c11V', 1.4); await expect('c11SayE', /吸热/, 'ch11 below thermoneutral');
      // the two animated labs reach equilibrium (reduced motion jumps there)
      await page.evaluate(() => document.getElementById('lab2').scrollIntoView({ block: 'center', behavior: 'instant' }));
      await page.waitForTimeout(motion === 'reduce' ? 300 : 3500);
      await expect('c2Say', /温度相等/, 'ch2 reaches the most likely split');
      // canvases are drawn (some non-background pixel) once scrolled into view
      for (const id of LABS) {
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
        await page.waitForTimeout(250);
        const blank = await page.evaluate(id => [...document.querySelectorAll(`#${id} canvas`)].filter(cv => {
          const c = cv.getContext('2d'), d = c.getImageData(0, 0, cv.width, cv.height).data;
          for (let i = 3; i < d.length; i += 4 * 37) if (d[i] > 0) return false; return true;
        }).map(cv => cv.id), id);
        if (blank.length) fail(`${width}: blank canvas ${blank.join(', ')}`);
        await page.screenshot({ path: path.join(shots, `${id}-${width}.png`) });
      }
      for (const id of SAYS) if (!(await text(id))) fail(`${width}: #${id} empty after driving`);
      // small targets among the lab controls
      const small = await page.evaluate(() => [...document.querySelectorAll('.lab input, .lab button, #langToggle button')].map(e => { const r = (e.closest('label') || e).getBoundingClientRect(); return [e.id || e.name || e.tagName, Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w > 0 && h < 44));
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
