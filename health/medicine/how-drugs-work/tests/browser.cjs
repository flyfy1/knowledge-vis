'use strict';
// Browser smoke test for "How Drugs Work".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/medicine/how-drugs-work/tests/browser.cjs
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/medicine/how-drugs-work/';
const PORT = Number(process.env.ESSAY_PORT || 18942);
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

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const check = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.checked = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  ok((await text('c1Um')).includes('0.79'), `${tag}: ch1 default 0.79 uM`);
  await set('c1Mg', 20); ok((await text('c1Um')).includes('1.6'), `${tag}: ch1 20mg -> 1.6 uM`);
  await set('c1Mg', 10);

  ok((await text('c2Occ')).includes('75'), `${tag}: ch2 default 75%`);
  await set('c2B', 9); ok((await text('c2Occ')).includes('23'), `${tag}: ch2 antagonist drops occ to 23%`);
  await set('c2B', 0);

  ok((await text('c3Bmax')).includes('50'), `${tag}: ch3 partial agonist 50%`);
  await check('c3Mix', true); ok((await text('c3With')).includes('53'), `${tag}: ch3 mixed drops to 53%`);
  await check('c3Mix', false);

  ok((await text('c4Ben')).includes('88'), `${tag}: ch4 default 88% benefit`);
  await set('c4Sd', 1.1); ok(!(await text('c4Width')).includes('4.5'), `${tag}: ch4 window closes at high spread`);
  await set('c4Sd', 0.6);

  ok((await text('c5F')).includes('45'), `${tag}: ch5 default F 45%`);
  await check('c5Miss', true); await check('c5Dbl', true);
  await check('c5Dbl', false); await check('c5Miss', false);

  ok((await text('c6Auc')).includes('2.27'), `${tag}: ch6 grapefruit AUC 2.27x`);
  await click('c6Hepatic'); ok((await text('c6Auc')).includes('5.26'), `${tag}: ch6 hepatic preset 5.26x`);
  await click('c6Grapefruit');

  ok((await text('c8Rtm')).includes('8.4'), `${tag}: ch8 RTM drop 8.4`);
  await set('c8Rho', 0.8); ok((await text('c8Rtm')).includes('3.3'), `${tag}: ch8 higher rho drops RTM`);
  await set('c8Rho', 0.5);

  ok((await text('c9Loa')).includes('9.6'), `${tag}: ch9 LOA 9.6%`);
  await set('c9P2', 0.5); ok((await text('c9Loa')).includes('15.7'), `${tag}: ch9 P2=0.5 -> 15.7%`);
  await set('c9P2', 0.307);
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
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.__ctx.close();
    }
  } finally {
    await browser.close();
    srv.close();
    clearTimeout(guard);
  }
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
})();
