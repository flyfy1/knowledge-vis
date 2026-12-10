'use strict';
// Minimal browser check for "How we see inside the body".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node tech/medical/how-we-see-inside-the-body/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18938) and closes it at the end or after a hard
// timeout. Third-party requests are answered with an empty 204 (not aborted, which would log a console error).
// Checks zh at 1280 and 390 and en at 1280: no console or page errors, no horizontal overflow, controls ≥ 48 px,
// readouts and live sentences filled, no raw copy keys, no CJK visible in English; each lab driven once.
// SHOT_DIR=/tmp/... writes a desktop and a phone screenshot of a few labs (never into the repo).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/tech/medical/how-we-see-inside-the-body/';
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
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  await page.route('**/*', route => { const u = route.request().url(); if (u.startsWith(base)) route.continue(); else route.fulfill({ status: 204, body: '' }); });
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base) && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 15000 });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  page.__errors = errors;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  for (const [id, v] of [['c1E', 25], ['c1E', 140], ['c1D', 4], ['c1B', 4], ['c1E', 60], ['c1D', 20], ['c2K', 0], ['c2K', 13], ['c2K', 5],
    ['c3F', 4], ['c3D', 14], ['c3Q', 12], ['c3Q', 3.5], ['c5TR', 4000], ['c5TE', 100], ['c5TR', 3000], ['c5TE', 15], ['c6K', 4], ['c6K', 128], ['c6K', 32],
    ['c9G', 10], ['c9H', 600], ['c9G', 2.4]]) await set(id, v);
  for (const id of ['c2Bp', 'c2Fbp', 'c3Om', 'c3Ba', 'c3Bc', 'c3Bb', 'c3Ol', 'c5Bl', 'c5B3', 'c5B15', 'c6Me', 'c6Ms', 'c6Mc', 'c9Xpet', 'c9XabdCT', 'c9Xmri', 'c9Clr', 'c9XchestCT']) await click(id);
  await scrollAll(page);
  await page.waitForTimeout(300);
  const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => '#' + e.id));
  ok(empty.length === 0, `${tag}: empty readouts ${empty.join(' ')}`);
  ok(/^(?!.*\b(ch\d+|dg|ui|u)\.[a-z]).*$/s.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
  ok(!/NaN|undefined|Infinity|\{/.test(await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].map(e => e.textContent).join('|'))), `${tag}: NaN/undefined/placeholder in readouts`);
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('figure button, input[type=range], .toc a')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const l of document.querySelectorAll('.ctl label')) { const b = l.getBoundingClientRect(); for (const ch of l.children) { const c = ch.getBoundingClientRect(); if (c.width && (c.right > b.right + 1 || c.left < b.left - 1)) out.push('control child outside ' + (ch.id || ch.tagName)); } }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

async function main() {
  let srv = null, base = process.env.ESSAY_BASE_URL;
  if (!base) { const port = Number(process.env.ESSAY_PORT || 18938); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  const browser = await chromium.launch({ channel: 'chrome' });
  const hard = setTimeout(() => { console.error('FAIL hard timeout'); try { browser.close(); } catch (e) {} if (srv) srv.close(); process.exit(1); }, 240000);
  try {
    for (const [lang, w] of [['zh', 1280], ['zh', 390], ['en', 1280]]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag);
      if (SHOT && lang === 'zh') {
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
        for (const id of ['dg-shadow', 'dg-spin', 'cmp']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(150); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      if (lang === 'en') {
        const cjk = await page.evaluate(() => { const s = document.body.innerText.replace(/^中$/m, '') + [...document.querySelectorAll('[aria-label],[title]')].map(e => (e.getAttribute('aria-label') || '') + (e.getAttribute('title') || '')).join(' '); return (s.match(/[㐀-鿿]/g) || []).length; });
        ok(cjk === 0,`${tag}: ${cjk} CJK characters visible in English`);
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving');
      if (SHOT && lang === 'en') { await page.evaluate(() => document.getElementById('lab2').scrollIntoView({ block: 'center' })); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-lab2.png`) }); }
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    clearTimeout(hard);
    await browser.close();
    if (srv) srv.close();
  }
  console.log(`${checks - fails.length}/${checks} checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
}
main().catch(e => { console.error('FAIL ' + e.message); process.exit(1); });
