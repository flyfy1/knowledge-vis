'use strict';
// Minimal browser check for "How long food takes to cook".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node food/cooking/why-cooking-times-vary/tests/browser.cjs
// Starts its own static server on 127.0.0.1:18931 (ESSAY_PORT) and stops it at the end; a hard timeout exits after
// 150 s. Runs zh at 1280 and 390 px and en at 1280 px: no console or page errors, no horizontal overflow, every
// control at least 48 px, every readout and live sentence filled, no raw copy keys; each lab driven once.
// Third-party requests are answered with an empty 200 (never aborted, which would log a console error).
// SHOT_DIR=/tmp/... writes a desktop and a phone screenshot (never into the repo).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/food/cooking/why-cooking-times-vary/';
const SHOT = process.env.SHOT_DIR || '';
const PORT = Number(process.env.ESSAY_PORT || 18931);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
const killer = setTimeout(() => { console.error('FAIL hard timeout'); process.exit(2); }, 150000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block' });
  await ctx.route(u => !u.href.startsWith(base), route => route.fulfill({ status: 200, body: '', contentType: 'text/plain' }));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base) && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 20000 });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  page.__errors = errors; page.__ctx = ctx;
  return page;
}

async function scrollAll(page) { // canvases draw only on screen
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  for (const id of ['c1Pan', 'c1Bath', 'c1Well', 'c1Low', 'c1Water', 'c1Mr', 'c2Sph', 'c2Oven', 'c2Slab', 'c2Water', 'c3Ha', 'c3Ja', 'c3So', 'c6Low', 'c6Fan', 'c6Pan']) await click(id);
  for (const [id, v] of [['c1L', 8], ['c1L', 1], ['c1T0', 20], ['c1L', 3], ['c2L', 5], ['c2L', 1], ['c3M', 75], ['c3A', 5000], ['c3A', 0], ['c3T0', 20],
    ['c4T', 55], ['c4T', 122], ['c4T', 95], ['c6L', 12], ['c6P', 65], ['c6L', 3], ['c6P', 52], ['c9T', 52], ['c9T', 75], ['c9L', 6], ['c9L', 3], ['c9T', 60]]) await set(id, v);
  await scrollAll(page);
  await page.waitForTimeout(200);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(!/\b(ch\d+|dg|ui|u)\.[a-z]+\.[a-z]/.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
  ok(!/NaN|undefined|Infinity|\{/.test(await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].map(e => e.textContent).join('|'))), `${tag}: NaN/undefined/placeholder in readouts`);
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('main button, main input[type=range], .toc a')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  let browser = null;
  try {
    browser = await chromium.launch({ channel: 'chrome' });
    for (const [lang, w] of [['zh', 1280], ['zh', 390], ['en', 1280]]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag);
      if (SHOT && lang === 'zh') {
        for (const id of ['lab1', 'lab3']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(300); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving');
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.__ctx.close();
    }
  } finally {
    if (browser) await browser.close();
    srv.close();
    clearTimeout(killer);
  }
  console.log(`${checks - fails.length}/${checks} checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})();
