'use strict';
// Minimal browser check for "Why browned food tastes better".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node food/cooking/why-browning-tastes-good/tests/browser.cjs
// Starts its own static server on 127.0.0.1:18940 (ESSAY_PORT) and stops it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/food/cooking/why-browning-tastes-good/';
const SHOT = process.env.SHOT_DIR || '';
const PORT = Number(process.env.ESSAY_PORT || 18940);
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

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  for (const id of ['c3Dry', 'c3Wet', 'c3Damp', 'c5Lem', 'c5Egg', 'c5Soda', 'c7Oven', 'c7Fridge']) await click(id);
  for (const [id, v] of [['c3Pan', 240], ['c3Pan', 200], ['c4T', 180], ['c4Ea', 60], ['c4T', 150], ['c4Ea', 109],
    ['c5Ph', 10.5], ['c5Ph', 8.3], ['c6T', 200], ['c6Ea2', 180], ['c6T', 160], ['c6Ea2', 160],
    ['c7Pan', 230], ['c7Pan', 200], ['c9T', 200], ['c9Tm', 5], ['c9T', 180], ['c9Tm', 3]]) await set(id, v);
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
  if (tag.startsWith('en')) {
    ok(!/[\u4e00-\u9fff]/.test(await page.evaluate(() => document.querySelector('main').innerText)), `${tag}: CJK visible in EN mode`);
  }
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
        for (const id of ['lab3', 'lab6']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(300); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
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
  if (fails.length) { console.error('FAIL:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})();
