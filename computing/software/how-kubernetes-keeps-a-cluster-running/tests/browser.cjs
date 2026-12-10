'use strict';
// Minimal browser test for "How Kubernetes Keeps a Cluster the Way You Declared It".
// Starts its own static server on port 18915 (closed at the end; a hard timer ends the run after 120 s) and
// blocks every request that does not go to that server.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/software/how-kubernetes-keeps-a-cluster-running/tests/browser.cjs
//        SHOT_DIR=/tmp/somewhere to save one desktop and one phone screenshot.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const PORT = +(process.env.PORT || 18915);
const SHOT = process.env.SHOT_DIR || '';
const ORIGIN = `http://127.0.0.1:${PORT}`;
const URL0 = `${ORIGIN}/computing/software/how-kubernetes-keeps-a-cluster-running/`;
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
  page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(ORIGIN)) errors.push(r.status() + ' ' + r.url()); });
  await page.route(u => !u.href.startsWith(ORIGIN), r => r.abort()); // no third-party requests
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(URL0);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 20000 });
  page.__errors = () => errors.filter(e => !/Failed to load resource|ERR_FAILED|net::/.test(e));
  return page;
}
const text = (page, sel) => page.$eval(sel, e => e.textContent.trim());
const click = (page, sel) => page.$eval(sel, e => e.click());
const setRange = (page, id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
  try {
    for (const [lang, width] of [['zh', 1280], ['zh', 390], ['en', 1280]]) {
      const tag = `${lang} ${width}`;
      const page = await open(browser, width, lang);
      ok(await page.evaluate(() => document.documentElement.lang) === (lang === 'zh' ? 'zh-CN' : 'en'), `${tag}: html lang`);
      ok(await page.$$eval('figure.lab', f => f.length) === 5, `${tag}: five labs`);
      ok(await page.$$eval('figure.dia', f => f.length) === 9, `${tag}: nine diagrams`);
      ok(await page.$$eval('[data-i18n],[data-i18n-html]', es => es.every(e => e.textContent.trim().length > 0 || e.tagName === 'TBODY')), `${tag}: every keyed element has text`);
      // scroll every figure into view so each canvas draws
      for (const fig of await page.$$('figure.lab')) { await fig.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(80); }
      const blank = await page.evaluate(() => [...document.querySelectorAll('figure.lab canvas')].filter(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4 * 97) if (d[i]) return false; return true; }).map(c => c.id));
      ok(!blank.length, `${tag}: blank canvases ${blank.join(',')}`);
      // L1: delete one Pod, recovery 7 s; node power cut, 347 s
      ok(/7/.test(await text(page, '#c3Conv')), `${tag}: L1 default recovery 7 s`);
      await click(page, 'input[name=c3Act][value=node]'); await setRange(page, 'c3T', 420);
      ok(/347/.test(await text(page, '#c3Conv')), `${tag}: L1 node recovery 347 s`);
      ok(/^3 \/ 3$/.test(await text(page, '#c3Ready')), `${tag}: L1 back to 3/3`);
      await setRange(page, 'c3T', 100);
      ok(/^2 \/ 3$/.test(await text(page, '#c3Ready')), `${tag}: L1 2/3 while the node is NotReady`);
      // L2: defaults 22 events, 6 syncs
      ok(await text(page, '#c4Ev') === '22' && await text(page, '#c4Rec') === '6', `${tag}: L2 22 events / 6 syncs`);
      // L3: default next pick, and pending with big Pods
      await setRange(page, 'c5Cpu', 1000); await setRange(page, 'c5Mem', 2048); await setRange(page, 'c5N', 8);
      ok(/^2/.test(await text(page, '#c5Pending')), `${tag}: L3 two Pods pending`);
      ok(await page.$$eval('#c5Tbl tr', r => r.length) === 4, `${tag}: L3 score table has four rows`);
      // L4: peak 13, min 8; broken image stalls
      ok(/13/.test(await text(page, '#c7Peak')) && /8/.test(await text(page, '#c7Min')), `${tag}: L4 13 / 8`);
      await click(page, '#c7Broken');
      ok((await text(page, '#c7Done')).length > 0 && !/\d/.test(await text(page, '#c7Done')), `${tag}: L4 stuck`);
      // L5: long connections give 50%
      await click(page, 'input[name=c8Conn][value=long]');
      ok(/50/.test(await text(page, '#c8Max')), `${tag}: L5 long connections 50%`);
      // layout: no horizontal overflow
      const over = await page.evaluate(() => {
        const W = document.documentElement.clientWidth, out = [];
        if (document.documentElement.scrollWidth > W + 1) out.push('page scrollWidth ' + document.documentElement.scrollWidth);
        for (const e of document.querySelectorAll('figure.lab, figure.dia, .ch p, .ch li, .ctl label')) { const r = e.getBoundingClientRect(); if (r.right > W + 1) out.push((e.id || e.tagName) + ' right ' + Math.round(r.right)); }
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
        for (const id of ['ch3', 'ch4', 'ch5', 'ch7', 'ch8']) { await page.locator(`#lab-${id}-model`).scrollIntoViewIfNeeded(); await page.waitForTimeout(150); await page.locator(`#lab-${id}-model`).screenshot({ path: path.join(SHOT, `zh-${width}-${id}.png`) }); }
        await page.locator('#dg-relay').screenshot({ path: path.join(SHOT, `zh-${width}-dg-relay.png`) });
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
