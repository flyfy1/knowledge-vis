'use strict';
// Browser smoke test for "How much happiness money buys".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/emotion/what-makes-people-happy/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18922) and closes it at the end; a hard timeout stops
// everything after 150 s. Third-party requests are blocked. SHOT_DIR=/path writes a desktop and a phone screenshot
// (never into the repo). Checks zh at 1280 and 390 and en at 1280: no console or page errors, no horizontal overflow,
// controls at least 48 px, readouts and live sentences filled, no raw copy keys, each lab driven once, diagram labels
// non-empty and at least 11 px, no CJK left in English.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/psychology/emotion/what-makes-people-happy/';
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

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
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  await ctx.route('**/*', r => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 20000 });
  page.__errors = errors; page.__ctx = ctx;
  return page;
}

async function scrollAll(page) { // canvases draw only on screen
  const h = await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; return document.body.scrollHeight; });
  for (let y = 0; y < h; y += 800) await page.evaluate(v => new Promise(r => { window.scrollTo(0, v); requestAnimationFrame(() => requestAnimationFrame(r)); }), y);
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  ok((await text('c2G')).includes('0.29'), `${tag}: ch2 default gain 0.29`);
  ok((await text('c2Eq')).includes('50,000'), `${tag}: ch2 default equal raise 50,000`);
  await pick('c2ax', 'log'); await set('c2Y', 5.5); await set('c2D', 100000); await pick('c2ax', 'lin');
  ok((await text('c3B100')).includes('10') && (await text('c3B400')).includes('10') && (await text('c3Mean')).includes('0.40'), `${tag}: ch3 defaults (10%, 10%, 0.40)`);
  await set('c3Q', 0); ok(!(await text('c3B400')).startsWith('10'), `${tag}: ch3 qU = 0 lets bad days keep falling`); await set('c3S', 0.5); await set('c3Q', 0.4);
  ok((await text('c4Period')).includes('0.50'), `${tag}: ch4 default period gain 0.50`);
  await set('c4G', 1); ok((await text('c4Period')).includes('0.00'), `${tag}: ch4 g = 1 flat`); await pick('c4ref', 'world'); await set('c4G', 0);
  ok((await text('c5Y2')).includes('0.39'), `${tag}: ch5 two-year value 0.39`);
  for (const p of ['down', 'raises', 'up']) await pick('c5pat', p);
  await set('c5Rho', 0); await set('c5Tau', 36); await set('c5Lam', 3); await pick('c5pat', 'down');
  ok((await text('c6AvgI')).includes('0.24'), `${tag}: ch6 default intermittent average −0.24`);
  await set('c6Lam', 1); await set('c6D', 0.9); await set('c6Rho', 0); await set('c6Tau', 120);
  ok((await text('c8Area')).trim() === '45', `${tag}: ch8 default area 45`);
  await set('c8T', 3); ok((await text('c8Area')).includes('58.5') && (await text('c8PE')).includes('5.0'), `${tag}: ch8 tail of 3 min: 58.5 and 5.0`);
  await set('c8M', 7); await set('c8W', 0);
  await page.waitForTimeout(150);
  await scrollAll(page);
  const r = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => 'empty #' + e.id));
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(!/\b(ch\d+|dg|u)\.[a-z]+\.?[a-z]*\b/.test(await page.evaluate(() => [...document.querySelectorAll('main, article, .ch, .hero')].map(e => e.innerText).join('\n'))), `${tag}: raw copy key visible`);
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('figure.lab button, figure.lab input[type=range], .seg label, #langToggle button')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output, span')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 14))); } }
    for (const fig of document.querySelectorAll('figure.dia')) {
      const svg = fig.querySelector('svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width, vb = svg.viewBox.baseVal;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s) { out.push(fig.id + ': empty label'); continue; }
        if (parseFloat(t.getAttribute('font-size')) * k < 11) out.push(`${fig.id}: "${s}" too small`);
        const bb = t.getBBox(); if (bb.x < -0.5 || bb.x + bb.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

const killer = setTimeout(() => { console.error('FAIL timeout after 150 s'); process.exit(2); }, 150000);
(async () => {
  const port = Number(process.env.ESSAY_PORT || 18922), srv = await serve(port), base = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      const step = s => { if (process.env.DEBUG) console.error(tag, s); };
      step('open'); await scrollAll(page); step('scrolled');
      await layout(page, tag); step('layout');
      // the language toggle's 中 button is the only Chinese allowed on the English page
      if (lang === 'en') ok(!/[一-鿿]/.test(await page.evaluate(() => [...document.querySelectorAll('.hero, .toc, .ch, footer')].map(e => e.innerText).join('\n'))), `${tag}: Chinese text in the English page`);
      if (SHOT && lang === 'zh') {
        const id = w === 1280 ? 'lab2' : 'lab4';
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) });
      }
      await drive(page, tag); step('driven');
      await layout(page, tag + ' after driving');
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.__ctx.close(); step('closed');
    }
  } finally {
    clearTimeout(killer); setTimeout(() => process.exit(3), 15000).unref();
    await browser.close(); srv.close(); if (srv.closeAllConnections) srv.closeAllConnections();
  }
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})();
