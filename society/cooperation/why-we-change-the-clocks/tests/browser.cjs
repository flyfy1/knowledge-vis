'use strict';
// Browser smoke test for "Why Do We Change the Clocks?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node society/cooperation/why-we-change-the-clocks/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19113) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/society/cooperation/why-we-change-the-clocks/';
const PORT = Number(process.env.ESSAY_PORT || 19113);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 240000);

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
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: width === 390 && lang === 'en' ? 'no-preference' : 'reduce' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(() => { window.__geo = 0; for (const f of ['getCurrentPosition', 'watchPosition']) Geolocation.prototype[f] = () => { window.__geo++; }; });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  ok(await page.evaluate(() => window.__geo === 0), `${lang}@${width}: never asks for a location`);
  page.__errors = errors; page.__ctx = ctx;
  return page;
}

// scroll to an element, then poll (up to 5 s) until it is in view and every canvas in it has drawn something
async function show(page, id) {
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
  await page.waitForFunction(id => { const g = document.getElementById(id), b = g.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return false; const p = window.__lastTop; window.__lastTop = b.top; return p === b.top; }, id, { timeout: 5000, polling: 120 });
  const n = await page.evaluate(id => document.querySelectorAll('#' + id + ' canvas').length, id);
  for (let k = 0; k < n; k++) {
    await page.evaluate(([id, k]) => document.querySelectorAll('#' + id + ' canvas')[k].scrollIntoView({ block: 'center' }), [id, k]);
    await page.waitForFunction(([id, k]) => { const c = document.querySelectorAll('#' + id + ' canvas')[k], b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || c.width < 50) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, [id, k], { timeout: 5000, polling: 100 });
  }
}
async function scrollAll(page, tag) {
  for (const id of await page.$$eval('figure.lab, figure.dia', es => es.map(e => e.id))) { let good = true; try { await show(page, id); } catch (e) { good = false; } ok(good, `${tag}: ${id} in view and drawn`); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const is = async (id, v, m) => { const x = await text(id); ok(x.startsWith(v), `${tag}: ${m}: ${x}`); };
  const has = async (id, re, m) => { const x = await text(id); ok(re.test(x), `${tag}: ${m}: ${x}`); };
  ok(await page.evaluate(() => document.querySelectorAll('main input:not([type=range]):not([type=radio]), textarea, select, [contenteditable], figure.lab input:not([type=range]):not([type=radio])').length === 0), tag + ': no free typing and no name picker');
  // ch1
  const L0 = await text('c1A'); await has('c1C', /^4 (h 24 min|小时 24 分)/, 'ch1 start'); await pick('c1k', '0'); ok((await text('c1A')) === L0, tag + ': ch1 the day keeps its length'); await has('c1Say', /睡过去|sleep through/, 'ch1 zero'); await pick('c1k', '120'); await set('c1U', 10); await has('c1Say', /离日出还有|before sunrise/, 'ch1 dark'); await set('c1D', 354); await set('c1U', 14); await pick('c1k', '60'); await has('c1Say', /没有多出阳光|Nothing is gained/, 'ch1 winter'); await set('c1L', 0);
  // ch4, one home
  await has('c4A', /^−0\.40/, 'ch4 lamps save'); await has('c4B', /^0\.00/, 'ch4 no cooling yet'); await has('c4Say', /省|saves/, 'ch4 save'); await set('c4L', 60); await set('c4C', 100); await has('c4Say', /多用|costs/, 'ch4 cost'); await pick('c4s', 'dec'); await set('c4L', 600); await set('c4T', 10); await has('c4Say', /早晨更黑|darker morning/, 'ch4 morning'); await set('c4L', 0); await has('c4Say', /一样|no difference/, 'ch4 even'); await set('c4L', 600); await set('c4C', 200); await set('c4T', 34); await pick('c4s', 'jun');
  // ch4, the estimates
  await has('e4A', /^−0\.33%/, 'ch4 plain mean'); await pick('e4b', 'study'); await has('e4A', /^−0\.34%/, 'ch4 mean by study'); await has('e4C', /^132 \/ 8 \/ 22/, 'ch4 counts'); await has('e4D', /^−0\.01%/, 'ch4 best'); await pick('e4m', '2'); await pick('e4p', 'low'); await has('e4Say', /多|more/, 'ch4 more'); await pick('e4m', '0');
  // ch6
  await has('c6C', /^\+202/, 'ch6 seven'); await set('c6U', 10); await has('c6D', /^80 → 152/, 'ch6 dark mornings'); await pick('c6b', 'sun'); await has('c6C', /^0/, 'ch6 by the sun'); await has('c6Say', /早了一小时|an hour earlier/, 'ch6 sun'); await pick('c6b', 'clock'); await set('c6L', 0); await has('c6Say', /抵消|cancel/, 'ch6 swap'); await set('c6L', 60); await set('c6U', 20);
  // ch8
  await has('c8A', /^8:06/, 'ch8 London'); await pick('c8h', 'sum'); await has('c8A', /^9:06/, 'ch8 London all summer'); await has('c8C', /^110/, 'ch8 dark mornings'); await pick('c8c', 'newyork'); await has('c8A', /^8:20/, 'ch8 New York'); await pick('c8h', 'std'); await pick('c8c', 'stockholm'); await set('c8U', 82); await pick('c8c', 'urumqi'); await pick('c8h', 'chg'); await has('c8A', /^9:44/, 'ch8 Urumqi');
  // ch11
  await has('c11B', /^10:00 \/ 11:00/, 'ch11 New York'); await is('c11C', '4', 'ch11 jumps'); await pick('c11p', 'e'); await has('c11B', /^15:00 \/ 16:00/, 'ch11 Vancouver'); await pick('c11p', 'd'); await set('c11H', 18); await has('c11B', /次日|next day/, 'ch11 next day'); await pick('c11p', 'c'); await pick('c11p', 'b'); await is('c11C', '2', 'ch11 Beijing');
}

async function shoot(page, name) {
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  await page.evaluate(() => document.querySelectorAll('body *').forEach(e => { if (getComputedStyle(e).position === 'fixed') e.style.visibility = 'hidden'; }));
  await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${name}-top.png` });
  for (const h of await page.$$('figure.lab, figure.dia')) { const id = await h.getAttribute('id'); await show(page, id); await h.screenshot({ path: `${name}-${id}.png` }); }
}

async function sweep(page, tag, lang) {
  await scrollAll(page, tag);
  const r = await page.evaluate(() => {
    const out = { textHit: [], tiny: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.lab').forEach(g => { const R = g.getBoundingClientRect(); g.querySelectorAll('*').forEach(e => { if (e.tagName === 'INPUT' && e.type === 'radio') return; const b = e.getBoundingClientRect(); if (b.width && (b.right > R.right + 1 || b.left < R.left - 1)) out.svgOut.push(g.id + ' ' + (e.id || e.className || e.tagName) + ':' + Math.round(b.right - R.right)); }); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    document.querySelectorAll('figure.dia').forEach(g => { const vb = g.querySelector('svg').getBoundingClientRect(), T = [...g.querySelectorAll('svg text')].map(e => ({ s: e.textContent, b: e.getBoundingClientRect(), f: parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 }));
      T.forEach((a, i) => { if (a.f < 11) out.tiny.push(a.s + ':' + a.f.toFixed(1)); if (a.b.left < vb.left - 1 || a.b.right > vb.right + 1) out.svgOut.push(g.id + ':' + a.s); T.slice(i + 1).forEach(c => { if (Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left) > 1 && Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top) > 3) out.textHit.push(g.id + ':' + a.s + '/' + c.s); }); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.textHit.length === 0, `${tag}: diagram labels collide ${r.textHit.join(' ; ')}`);
  ok(r.tiny.length === 0, `${tag}: diagram text under 11px ${r.tiny.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  { const own = await (await fetch(base + REL + 'models.js')).text(); if (own !== fs.readFileSync(path.join(__dirname, '..', 'models.js'), 'utf8')) throw new Error('port ' + PORT + ' serves other files'); }
  const browser = await chromium.launch();
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en']]) {
      const tag = `${lang}@${w}`;
      const page = await open(browser, base, w, lang);
      await sweep(page, tag, lang);
      if (process.env.SHOTS) await shoot(page, `${process.env.SHOTS}/${lang}-${w}-start`);
      await drive(page, tag);
      await sweep(page, tag + ' switched', lang);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (process.env.SHOTS) await shoot(page, `${process.env.SHOTS}/${lang}-${w}`);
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
