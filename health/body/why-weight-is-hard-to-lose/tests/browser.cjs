'use strict';
// Browser smoke test for "Why Weight Is Hard to Lose".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/body/why-weight-is-hard-to-lose/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18937) and closes it at the end; a hard timer ends the
// process if anything hangs. Requests to any other host are aborted. SHOT_DIR=/path writes screenshots (never into repo).
// Checks zh at 1280 and 390 and en at 1280: no console or page errors, no horizontal overflow, controls at least 44 px,
// every readout and live sentence filled, no raw copy keys, no Chinese left in English; each lab driven once.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/body/why-weight-is-hard-to-lose/';
const PORT = Number(process.env.ESSAY_PORT || 18937);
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

  // ch2
  const y1 = await text('c2Y1'), ln = await text('c2Line');
  ok(y1.length > 0 && ln.length > 0 && y1 !== ln, `${tag}: ch2 model differs from straight line`);
  await set('c2Cut', 0); ok((await text('c2Y1')) !== y1, `${tag}: ch2 zero cut updates readout`);
  await set('c2Cut', -500); await set('c2Bw', 120); await set('c2Bw', 90);

  // ch3
  const ad0 = await text('c3Adapt');
  await set('c3Bat', 0); ok((await text('c3Adapt')).startsWith('0'), `${tag}: ch3 bAT=0 gives 0 adaptive drop`);
  await set('c3Bat', 0.14);
  ok((await text('c3Adapt')) === ad0, `${tag}: ch3 bAT=0.14 restores adaptive drop`);
  await pick('c3after', 'new'); await pick('c3after', 'old');
  await set('c3Cut', 1000); await set('c3Cut', 800);

  // ch4
  const end0 = await text('c4End'), can0 = await text('c4Cancel');
  ok(end0.length > 0 && can0.length > 0, `${tag}: ch4 readouts populated`);
  await pick('c4mode', 'none'); ok((await text('c4Cancel')).startsWith('0'), `${tag}: ch4 mode=none gives 0% cancel`);
  await pick('c4mode', 'asym'); await pick('c4mode', 'sym');
  await set('c4Eff', 300); await set('c4Eff', -800);

  // ch6
  const tr0 = await text('c6Truth'), cp0 = await text('c6Comp');
  ok(tr0 !== cp0, `${tag}: ch6 truth differs from completers`);
  await click('c6Run'); ok((await text('c6Truth')) !== tr0, `${tag}: ch6 rerun changes sample`);
  await set('c6Diff', 3); await set('c6Diff', 0);
  await set('c6Bias', 0); await set('c6Bias', 0.6);

  // ch8
  const offSema = await text('c8Off');
  await pick('c8drug', 'tirz'); ok((await text('c8Stopo')).includes('36'), `${tag}: ch8 tirz updates default stop week to 36`);
  await set('c8Keep', 400); ok((await text('c8Off')) !== offSema, `${tag}: ch8 lasting habit changes off-drug weight`);
  await pick('c8drug', 'sema'); await set('c8Keep', 0);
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
        for (const id of ['dg-loop', 'lab2', 'lab4', 'lab8']) {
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
