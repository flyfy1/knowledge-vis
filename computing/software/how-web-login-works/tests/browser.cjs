'use strict';
// Minimal browser test for "What Happens When You Click Sign In".
// Starts its own static server on port 18908 (closed at the end; a hard timer ends the run after 120 s).
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/software/how-web-login-works/tests/browser.cjs
//        SHOT_DIR=/tmp/somewhere to save one desktop and one phone screenshot.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const PORT = +(process.env.PORT || 18908);
const SHOT = process.env.SHOT_DIR || '';
const URL0 = `http://127.0.0.1:${PORT}/computing/software/how-web-login-works/`;
const hard = setTimeout(() => { console.error('FAIL: timed out'); process.exit(2); }, 120000);

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const fails = []; let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) fails.push(msg); };

async function open(browser, width, lang) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(`http://127.0.0.1:${PORT}`)) errors.push(r.status() + ' ' + r.url()); });
  // the analytics loader is not part of this test
  await page.route(/googletagmanager|google-analytics\.com/, r => r.abort());
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(URL0);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 20000 });
  page.__errors = () => errors.filter(e => !/Failed to load resource|ERR_FAILED|net::/.test(e));
  return page;
}
const text = (page, sel) => page.$eval(sel, e => e.textContent.trim());
const click = (page, sel) => page.$eval(sel, e => e.click());

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
  try {
    for (const [lang, width] of [['zh', 1280], ['zh', 390], ['en', 1280]]) {
      const tag = `${lang} ${width}`;
      const page = await open(browser, width, lang);
      ok(await page.evaluate(() => document.documentElement.lang) === (lang === 'zh' ? 'zh-CN' : 'en'), `${tag}: html lang`);
      ok(await page.$$eval('figure.lab', f => f.length) === 6, `${tag}: six labs`);
      ok(await page.$$eval('figure.dia', f => f.length) === 9, `${tag}: nine diagrams`);
      ok(await page.$$eval('[data-i18n],[data-i18n-html]', es => es.every(e => e.textContent.trim().length > 0 || e.tagName === 'TBODY')), `${tag}: every keyed element has text`);
      // labs respond
      ok(/3 \/ 10/.test(await text(page, '#c2Sent')), `${tag}: cookie default 3/10`);
      await click(page, 'input[name=c2Dom][value=parent]'); await click(page, 'input[name=c2SS][value=None]'); await click(page, '#c2Http');
      ok(/8 \/ 10/.test(await text(page, '#c2Sent')), `${tag}: cookie wide 8/10`);
      await click(page, 'input[name=c3Store][value=fast]');
      ok((await text(page, '#c3One')).length > 0, `${tag}: crack time shown`);
      await click(page, '#c4Js'); await click(page, 'input[name=c4Render][value=client]');
      ok(await page.$$eval('#c4List li', l => l.length) === 0, `${tag}: client-rendered page blank without JS`);
      await click(page, 'input[name=c5Atk][value=stolen]');
      ok(await page.$$eval('#c5Steps li.blocked', l => l.length) === 1, `${tag}: stolen code blocked once`);
      await click(page, '#c5Pkce');
      ok(await page.$$eval('#c5Steps li.bad', l => l.length) === 1, `${tag}: stolen code succeeds without PKCE`);
      await click(page, 'input[name=c6Kind][value=editSub]');
      await page.waitForFunction(() => /✗/.test(document.querySelector('#c6Checks').textContent));
      ok(/^✗/.test(await text(page, '#c6Checks li')), `${tag}: edited JWT fails signature`);
      await click(page, 'input[name=c8Scene][value=phish]');
      await page.waitForFunction(() => document.querySelector('#c8Checks').children.length === 0);
      await click(page, 'input[name=c8Scene][value=normal]');
      await page.waitForFunction(() => document.querySelectorAll('#c8Checks li.yes').length === 6);
      ok(true, `${tag}: passkey normal accepted`);
      // layout: no horizontal overflow, no control spilling
      const over = await page.evaluate(() => {
        const W = document.documentElement.clientWidth, out = [];
        if (document.documentElement.scrollWidth > W + 1) out.push('page scrollWidth ' + document.documentElement.scrollWidth);
        for (const e of document.querySelectorAll('figure.lab, figure.dia, .ch p, .ch li')) { const r = e.getBoundingClientRect(); if (r.right > W + 1) out.push((e.id || e.tagName) + ' right ' + Math.round(r.right)); }
        return out.slice(0, 5);
      });
      ok(over.length === 0, `${tag}: overflow ${over.join('; ')}`);
      if (lang === 'en') {
        const cjk = await page.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const out = []; let n; while ((n = w.nextNode())) { if (/[㐀-鿿]/.test(n.textContent) && !n.parentElement.closest('#langToggle')) out.push(n.textContent.trim().slice(0, 30)); } return out.slice(0, 5); });
        ok(cjk.length === 0, `${tag}: CJK visible in English: ${cjk.join(' | ')}`);
      }
      if (SHOT && lang === 'zh') {
        await page.reload(); await page.waitForFunction(() => window.__essayReady === true);
        await page.screenshot({ path: path.join(SHOT, `zh-${width}.png`) });
        for (const id of ['ch2', 'ch4', 'ch5', 'ch6', 'ch8']) await page.locator(`#lab-${id}-model`).screenshot({ path: path.join(SHOT, `zh-${width}-${id}.png`) });
        await page.locator('#dg-oauth').screenshot({ path: path.join(SHOT, `zh-${width}-dg-oauth.png`) });
      }
      const errs = page.__errors();
      ok(errs.length === 0, `${tag}: console errors: ${errs.join(' | ')}`);
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
    clearTimeout(hard);
  }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.error(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed (zh 1280, zh 390, en 1280)`);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
