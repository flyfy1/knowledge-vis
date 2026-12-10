'use strict';
// Browser smoke test for "What exercise changes in the body".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/body/what-exercise-changes/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18921) and closes it at the end; a hard timer ends the
// process if anything hangs. Requests to any other host are aborted. SHOT_DIR=/path writes a desktop and a phone
// screenshot (never into the repo).
// Checks zh at 1280 and 390 and en at 1280: no console or page errors, no horizontal overflow, controls at least 44 px,
// every readout and live sentence filled, no raw copy keys, no Chinese left in English; each lab driven once.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/body/what-exercise-changes/';
const PORT = Number(process.env.ESSAY_PORT || 18921);
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 240000);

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

async function scrollAll(page) { // canvases draw only on screen
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  ok((await text('c1Cs')).includes('6.21'), `${tag}: ch1 record CS 6.21`);
  ok((await text('c1My10')) === '51:26', `${tag}: ch1 default 10 km 51:26`);
  await set('c1T1', 600); await set('c1T2', 900); ok((await text('c1MyCs')) === '—', `${tag}: ch1 invalid pair shows a dash`);
  await set('c1T1', 390); await set('c1T2', 1500);
  ok((await text('c2Lim')).length > 0 && (await text('c2Vo2')).includes('3.10'), `${tag}: ch2 default VO2 3.10`);
  await set('c2Kg', 2.5); const lim1 = await text('c2Lim'); await set('c2Kg', 20); ok(lim1 !== (await text('c2Lim')), `${tag}: ch2 limit switches with muscle mass`);
  await click('c2Ath'); ok((await text('c2Rel')).includes('72.8'), `${tag}: ch2 athlete preset 72.8`); await click('c2Base');
  ok((await text('c3Best')).includes('90'), `${tag}: ch3 untapered best day 90`);
  ok((await text('c3Bt')).includes('4'), `${tag}: ch3 best taper 4 days`);
  await set('c3Taper', 4);
  ok((await text('c3Say')).includes(await page.evaluate(() => { const L = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'; return window.ESSAY_COPY[L]['ch3.hint.on']; })), `${tag}: ch3 hint says "on" at the best taper`);
  await set('c3Taper', 0);
  for (const m of ['one', 'stop', 'plan']) await pick('c3mode', m);
  await set('c3Taper', 10); await set('c3Per', 7); await set('c3Taper', 0); await set('c3Per', 4);
  ok((await text('c6Say')).includes('3'), `${tag}: ch6 default fails in bout 3`);
  await set('c6RestS', 300); ok((await text('c6Done')).startsWith('6'), `${tag}: ch6 longer rest completes 6`); await set('c6RestS', 120);
  await set('c6Work', 240); await set('c6Work', 300);
  ok((await text('c8Rr')) === '0.62', `${tag}: ch8 observed RR 0.62`);
  await pick('c8view', 'strat'); await set('c8H', 1); ok((await text('c8Rr')) === '0.78', `${tag}: ch8 null effect still 0.78`); await pick('c8view', 'raw'); await set('c8H', 0.8);
  ok((await text('c9Y1')).includes('4.7'), `${tag}: ch9 one-year loss 4.7`);
  await set('c9Km', 0); await set('c9Comp', 0.5); await set('c9Km', 15); await set('c9Comp', 0);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[一-鿿]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const tag = `${lang}@${w}`;
      const page = await open(browser, base, w, lang);
      await sweep(page, tag, lang);
      await drive(page, tag);
      await scrollAll(page);
      if (SHOT) {
        fs.mkdirSync(SHOT, { recursive: true });
        for (const id of ['dg-systems', 'lab1', 'lab3', 'lab8']) {
          await page.evaluate(id => { const e = document.getElementById(id); window.scrollTo({ top: e.getBoundingClientRect().top + window.scrollY - 20, behavior: 'instant' }); }, id);
          await page.waitForTimeout(250);
          await page.screenshot({ path: path.join(SHOT, `${lang}-${w}-${id}.png`) });
        }
      }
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
