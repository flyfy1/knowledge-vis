'use strict';
// Browser smoke test for "Stages of Sleep".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/body/what-sleep-does/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18974) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/body/what-sleep-does/';
const PORT = Number(process.env.ESSAY_PORT || 18974);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 480000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, calm) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: calm ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  page.__errors = errors; page.__ctx = ctx;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m} (${id} = ${v}, expected ${s})`); };
  await has('c1D', '149', 'ch1 deep sleep of the default night'); await set('c1E', 120); const less = Number((await text('c1D')).match(/\d+/)[0]); ok(less > 100 && less < 149, tag + ': ch1 early alarm keeps most deep sleep'); await set('c1N', 39); await set('c1N', 2); await set('c1E', 0);
  await pick('c4st', 'c'); await has('c4Score', '1', 'ch4 one answer counted'); await click('c4Next'); await click('c4Prev');
  ok(await page.evaluate(() => document.querySelector('input[name="c4st"][value="c"]').checked), tag + ': ch4 remembers an answer');
  for (let k = 0; k < 12; k++) { await pick('c4st', 'b'); await click('c4Next'); } await has('c4Say', '25%', 'ch4 all answered N2: 3 of 12');
  await has('w4A', '54', 'ch4 Apple default'); await pick('w4dev', 'oura'); await has('w4A', '98', 'ch4 Oura'); await pick('w4dev', 'apple');
  await has('c7L14', '10.1', 'ch7 default'); await set('c7B', 4); await has('c7L14', '16.0', 'ch7 four hours'); await set('c7B', 6);
  await has('c9R9', '1.27', 'ch9 default'); await set('c9S', 100); await has('c9R9', '1.00', 'ch9 all illness recorded'); await set('c9S', 0); await set('c9B', 5); await has('c9T5', '1.10', 'ch9 real effect'); await set('c9B', 0);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg').forEach(g => {
      const bx = [...g.querySelectorAll('text')].map(e => [e.textContent, e.getBBox()]);
      for (const [t, b] of bx) if (b.x < -1 || b.x + b.width > 361) out.svgOut.push(g.parentNode.id + ' label too wide: ' + t);
      bx.forEach(([t, a], i) => bx.slice(i + 1).forEach(([q, b]) => { const w = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), h = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y); if (w > 1 && h > 5) out.svgOut.push(g.parentNode.id + ' labels overlap: ' + t + ' / ' + q); }));
    });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      if (e.tagName === 'text' && !e.textContent.trim()) out.svgOut.push('empty label');
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, calm] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', true], [390, 'en', true]]) {
      const tag = `${lang}@${w}${calm ? '-calm' : ''}`;
      const page = await open(browser, base, w, lang, calm);
      if (calm) ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto'), `${tag}: smooth scrolling is off`);
      await sweep(page, tag, lang);
      await drive(page, tag);
      await scrollAll(page);
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${tag}.png`, fullPage: true });
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.__ctx.close();
    }
  } finally {
    await browser.close();
    srv.close();
    clearTimeout(guard);
  }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
