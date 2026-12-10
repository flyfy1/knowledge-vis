'use strict';
// Browser smoke test for "How Chinese characters work" (light acceptance).
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node language/writing/how-chinese-characters-work/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18925) and closes it at the end; every request that is
// not to that server is aborted; a hard timer ends the run after 150 s. Runs zh at 1280 and 390 and en at 1280: no console
// or page errors, no horizontal overflow, controls at least 48 px, every readout filled, no raw copy keys or NaN, each lab
// driven once. SHOT_DIR=/tmp/... writes a desktop and a phone screenshot (never into the repo).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/language/writing/how-chinese-characters-work/';
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const hard = setTimeout(() => { console.error('FAIL timeout'); process.exit(2); }, 150000);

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
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  await page.route('**/*', r => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 20000 });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  page.__errors = errors;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 800) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, String(v)]);
  const click = sel => page.evaluate(sel => document.querySelector(sel).click(), sel);
  for (const s of ['#c3Btns button:nth-child(11)', '#c3Btns button:nth-child(4)', '#c4Btns button:nth-child(2)', '#c6Btns button:nth-child(4)', '#c6Phr', '#c6Char', '#c7L1', '#c7L2', '#c7Rank']) await click(s);
  for (const [id, v] of [['c4S', 8], ['c7N', 1.5], ['c7N', 3.37], ['c8L', 0.5], ['c8L', 0], ['c9Sel', 9], ['c9L', 0], ['c9L', 0.5]]) await set(id, v);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output, .txt, .tiles, .conv .rt, .lattice')) if (!e.textContent.trim() && !e.closest('[hidden]')) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  const body = await page.evaluate(() => document.body.innerText);
  ok(!/\b(ch\d+|dg|ui|u)\.[a-z]+\.[a-z]/.test(body), `${tag}: raw copy key visible`);
  ok(!/&#x[0-9a-f]+;/i.test(body), `${tag}: raw character entity visible`);
  ok(!/NaN|undefined|Infinity/.test(await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output, .txt, .lattice')].map(e => e.textContent).join('|'))), `${tag}: NaN/undefined in readouts`);
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], select, .toc a')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}x${b.height.toFixed(0)}`);
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  const port = Number(process.env.ESSAY_PORT || 18925), srv = await serve(port), base = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag);
      await drive(page, tag);
      await layout(page, tag + ' after driving');
      if (SHOT && lang === 'zh') {
        for (const id of ['lab3', 'lab7', 'lab9']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      if (SHOT && lang === 'en') { await page.evaluate(() => document.getElementById('ch3').scrollIntoView({ block: 'start' })); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-ch3.png`) }); }
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    await browser.close();
    srv.close();
    clearTimeout(hard);
  }
  console.log(`${checks - fails.length}/${checks} checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})();
