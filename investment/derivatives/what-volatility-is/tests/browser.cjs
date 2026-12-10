'use strict';
// Browser smoke test. Serves the repo root itself on 127.0.0.1:18929 (PORT to change), blocks every request that is not
// to that server, and stops the server when done; a hard timeout ends the run after 120 s. Loads the page in zh at 1280
// and 390 and in en at 1280 under reduced motion; fails on console/page errors, horizontal overflow, empty readouts or
// live sentences, untouched labs that disagree with the prose, CJK in English mode, small targets, and diagram labels
// that leave their SVG or overlap. Drives a few controls and writes screenshots to SHOT_DIR
// (default /tmp/agent-tasks/vol-essay/shots).
// Run: NODE_PATH=/Users/songyy/fast/integ-life/integ-games/node_modules node investment/derivatives/what-volatility-is/tests/browser.cjs
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), rel = 'investment/derivatives/what-volatility-is/';
const PORT = +(process.env.PORT || 18929), BASE = `http://127.0.0.1:${PORT}/`;
const shots = process.env.SHOT_DIR || '/tmp/agent-tasks/vol-essay/shots';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, buf) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(buf); });
});
let fails = 0; const fail = m => { fails++; console.error('FAIL ' + m); };
let browser = null;
const timer = setTimeout(async () => { console.error('FAIL timeout'); try { if (browser) await browser.close(); } catch (e) { /* ignore */ } server.close(); process.exit(1); }, 120000);
(async () => {
  fs.mkdirSync(shots, { recursive: true });
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [lang, width] of [['zh', 1280], ['zh', 390], ['en', 1280]]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, locale: lang === 'zh' ? 'zh-CN' : 'en-US', reducedMotion: 'reduce' });
      await ctx.route('**/*', r => (r.request().url().startsWith(BASE) ? r.continue() : r.abort()));
      const page = await ctx.newPage(); const errs = [];
      page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource|ERR_FAILED/.test(m.text())) errs.push(m.text()); });
      page.on('pageerror', e => errs.push(String(e)));
      await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
      await page.goto(BASE + rel, { waitUntil: 'load' });
      await page.waitForFunction(() => window.__essayReady === true);
      const tag = `${lang}-${width}`;
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) fail(`${tag}: horizontal overflow ${ov}px`);
      const text = id => page.$eval('#' + id, e => e.textContent.trim());
      for (const id of ['v1Cc', 'v1Say', 'v3Kt', 'v3Say', 'v4Ix', 'v4Say', 'v5Avg', 'v5Say', 'v6Vix', 'v6Say', 'v8Fg', 'v8Say']) if (!(await text(id))) fail(`${tag}: #${id} empty`);
      // untouched labs agree with the prose
      const want = { v1Cc: '19.1', v1PkS: '5.5', v3Kt: '5.1', v3Ks: '5.0', v4Ix: '20.9', v4Ps: '67', v5Avg: '0.58', v5Win: '70', v5Worst: '19.95', v6Vix: '13.9', v6F1: '15.3', v6Fm: '80', v8Fg: '10.1', v8Cg: '6.7' };
      for (const [id, v] of Object.entries(want)) { const got = await text(id); if (!got.includes(v)) fail(`${tag}: #${id} should show ${v}, got ${got}`); }
      if (lang === 'en') { const cjk = await page.evaluate(() => { const o = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (/[一-鿿]/.test(n.textContent) && n.parentElement.offsetParent !== null && !n.parentElement.closest('#langToggle')) o.push(n.textContent.slice(0, 40)); return o; }); if (cjk.length) fail(`${tag}: CJK visible in English: ${cjk.slice(0, 3).join(' | ')}`); }
      const set = async (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input')); }, [id, v]);
      if (width === 1280) {
        await set('v6Sh', 4); if (!(await text('v6Inv')).includes('100')) fail(`${tag}: ch6 shock 4 should wipe out, got ${await text('v6Inv')}`);
        await set('v6Sh', 2.5); await set('v6V0', 40); if ((await text('v6RollY')) !== '—') fail(`${tag}: ch6 backwardation should hide the yearly roll`);
        await set('v6V0', 13);
        await set('v3A', 0); if (!(await text('v3Say'))) fail(`${tag}: ch3 calm`); await set('v3A', 0.09);
        await page.click('#v5New'); if ((await text('v5Avg')).includes('0.58')) fail(`${tag}: ch5 new path should change the numbers`);
        await page.click('input[name=v8Cl][value=const]', { force: true }); if (!(await text('v8Say'))) fail(`${tag}: ch8 constant`);
      }
      for (const id of ['ch1', 'ch3', 'ch4', 'ch5', 'ch6', 'ch8']) {
        await page.evaluate(id => document.querySelector(`#lab-${id}-model`).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(150);
        await page.screenshot({ path: path.join(shots, `${id}-${tag}.png`) });
      }
      const dgs = await page.$$eval('figure.dia', fs => fs.map(f => f.id));
      if (dgs.length < 8) fail(`${tag}: only ${dgs.length} diagrams`);
      for (const dg of dgs) {
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), dg);
        if (width === 390) await page.screenshot({ path: path.join(shots, `${dg}-${tag}.png`) });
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
      const small = await page.evaluate(() => [...document.querySelectorAll('.lab input, .lab button, #langToggle button')].map(e => { const r = (e.closest('label') || e).getBoundingClientRect(); return [e.id || e.value || e.tagName, Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w > 0 && (h < 44 || w < 44)));
      if (small.length) fail(`${tag}: small targets ${JSON.stringify(small.slice(0, 6))}`);
      const spill = await page.evaluate(() => [...document.querySelectorAll('.ctl label.rng, .read > div, .seg label')].filter(l => { const r = l.getBoundingClientRect(); return [...l.children].some(ch => { const c = ch.getBoundingClientRect(); return c.width && (c.right > r.right + 1 || c.left < r.left - 1); }); }).map(l => l.textContent.slice(0, 20)));
      if (spill.length) fail(`${tag}: control children overflow ${JSON.stringify(spill.slice(0, 5))}`);
      if (errs.length) fail(`${tag}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); clearTimeout(timer); }
  console.log(fails ? `${fails} failure(s)` : 'browser smoke OK');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
