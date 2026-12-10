'use strict';
// Browser smoke test. Serves repo root on 127.0.0.1:18944 (PORT to change) and stops when done.
// Run: NODE_PATH=~/fast/integ-life/integ-games/node_modules node investment/derivatives/how-option-strategies-pay/tests/browser.cjs
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), rel = 'investment/derivatives/how-option-strategies-pay/';
const PORT = +(process.env.PORT || 18944), BASE = `http://127.0.0.1:${PORT}/`;
const shots = process.env.SHOT_DIR || '/tmp/agent-tasks/how-option-strategies-pay/shots';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, buf) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(buf); });
});
let fails = 0; const fail = m => { fails++; console.error('FAIL ' + m); };
const timer = setTimeout(() => { console.error('FAIL timeout'); process.exit(1); }, 120000);
(async () => {
  fs.mkdirSync(shots, { recursive: true });
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  try {
    for (const [lang, width] of [['zh', 1280], ['zh', 390], ['en', 1280]]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, locale: lang === 'zh' ? 'zh-CN' : 'en-US', reducedMotion: 'reduce' });
      const page = await ctx.newPage(); const errs = [];
      page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
      page.on('pageerror', e => errs.push(String(e)));
      await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
      await page.goto(BASE + rel, { waitUntil: 'load' });
      await page.waitForFunction(() => window.__essayReady === true);
      const tag = `${lang}-${width}`;
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) fail(`${tag}: horizontal overflow ${ov}px`);
      const text = id => page.$eval('#' + id, e => e.textContent.trim());
      for (const id of ['s1Cost', 's1Say', 's2Gap', 's2Say', 's4Cost', 's4Say', 's5Peak', 's5Say', 's6Ev', 's6Say', 's9Ex', 's9Say']) {
        if (!(await text(id))) fail(`${tag}: #${id} empty`);
      }
      const want = { s1Cost: '1,205', s2Gap: '0', s4Cost: '2,286', s5Peak: '671', s6Bpop: '59.5%', s6Ev: '69', s9Ex: '40.00', s9Crit: '517.25' };
      for (const [id, v] of Object.entries(want)) {
        const got = await text(id);
        if (!got.includes(v)) fail(`${tag}: #${id} should show ${v}, got ${got}`);
      }
      if (lang === 'en') {
        const cjk = await page.evaluate(() => {
          const o = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
          while ((n = w.nextNode())) if (/[\u4e00-\u9fff]/.test(n.textContent) && n.parentElement.offsetParent !== null && !n.parentElement.closest('#langToggle')) o.push(n.textContent.slice(0, 40));
          return o;
        });
        if (cjk.length) fail(`${tag}: CJK visible in English: ${cjk.slice(0, 3).join(' | ')}`);
      }
      const set = async (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }, [id, v]);
      if (width === 1280) {
        await page.click('input[name=s1Strat][value=bullcall]', { force: true });
        if (!(await text('s1Cost')).includes('744')) fail(`${tag}: ch1 bullcall cost should be 744, got ${await text('s1Cost')}`);
        await set('s6Mu', 3); await set('s6Vol', 20); await set('s6Fee', 0);
        if (!(await text('s6Ev')).includes('0')) fail(`${tag}: ch6 risk-neutral EV should be 0, got ${await text('s6Ev')}`);
        await set('s9S', 505);
        if (!(await text('s9Hold')).includes('8.46')) fail(`${tag}: ch9 hold at 505 should be 8.46, got ${await text('s9Hold')}`);
      }
      for (const id of ['ch1', 'ch2', 'ch4', 'ch5', 'ch6', 'ch9']) {
        await page.evaluate(id => document.querySelector(`#lab-${id}-model`).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(150);
        await page.screenshot({ path: path.join(shots, `${id}-${tag}.png`) });
      }
      const dgs = await page.$$eval('figure.dia', fs => fs.map(f => f.id));
      if (dgs.length < 8) fail(`${tag}: only ${dgs.length} diagrams`);
      for (const dg of dgs) {
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), dg);
        const bad = await page.evaluate(id => {
          const svg = document.querySelector('#' + id + ' svg'), sb = svg.getBoundingClientRect(), o = [];
          const ts = [...svg.querySelectorAll('text')].filter(t => !t.closest('defs'));
          const bs = ts.map(t => t.getBoundingClientRect());
          ts.forEach((t, i) => {
            if (!t.textContent.trim()) o.push('empty ' + (t.dataset.i18n || i));
            const b = bs[i]; if (b.left < sb.left - 1 || b.right > sb.right + 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1) o.push('outside ' + t.textContent);
            for (let j = 0; j < i; j++) { const c = bs[j]; if (b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 1 && c.top < b.bottom - 1) o.push('overlap ' + t.textContent + ' / ' + ts[j].textContent); }
          });
          return o;
        }, dg);
        if (bad.length) fail(`${tag}: ${dg}: ${bad.slice(0, 4).join(' | ')}`);
      }
      const small = await page.evaluate(() => [...document.querySelectorAll('.lab input, #langToggle button')].map(e => { const r = (e.closest('label') || e).getBoundingClientRect(); return [e.id || e.value || e.tagName, Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w > 0 && (h < 44 || w < 44)));
      if (small.length) fail(`${tag}: small targets ${JSON.stringify(small.slice(0, 6))}`);
      if (errs.length) fail(`${tag}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); clearTimeout(timer); }
  console.log(fails ? `${fails} failure(s)` : 'browser smoke OK');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
