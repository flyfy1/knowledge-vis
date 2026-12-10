'use strict';
// Minimal browser check for "How Kafka Turns a Stream into a Log": zh at 1280 and 390, en at 1280.
// Starts its own static server on 127.0.0.1:18910 (closed at the end, hard exit after 120 s), blocks every
// request that is not to that server, and fails on console errors, empty readouts, blank canvases, horizontal
// overflow or Chinese left in English mode. Screenshots go to SHOT_DIR when it is set.
// Run: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/software/how-kafka-stores-a-stream/tests/browser.cjs
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const PORT = 18910, URL = `http://127.0.0.1:${PORT}/computing/software/how-kafka-stores-a-stream/`;
const SHOT = process.env.SHOT_DIR || '';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const hard = setTimeout(() => { console.error('FAIL timeout'); process.exit(2); }, 120000);

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [lang, width] of [['zh', 1280], ['zh', 390], ['en', 1280]]) {
      const tag = `${lang} ${width}`;
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      await page.route('**/*', r => (r.request().url().startsWith(`http://127.0.0.1:${PORT}/`) ? r.continue() : r.abort()));
      page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
      page.on('pageerror', e => errors.push('page error: ' + e.message));
      page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(`http://127.0.0.1:${PORT}/`)) errors.push(r.status() + ' ' + r.url()); });
      await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) { /* ignore */ } }, lang);
      await page.goto(URL);
      await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 15000 });
      for (const fig of await page.$$('figure')) { await fig.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(80); }
      ok(await page.$$eval('figure.lab', s => s.length) === 6, `${tag}: 6 labs`);
      ok(await page.$$eval('figure.dia', s => s.length) === 8, `${tag}: 8 diagrams`);
      const emptyRead = await page.$$eval('.read b', bs => bs.filter(b => !b.textContent.trim()).map(b => b.id));
      ok(!emptyRead.length, `${tag}: empty readouts ${emptyRead.join(',')}`);
      const emptySay = await page.$$eval('.say', s => s.filter(e => e.textContent.trim().length < 10).map(e => e.id));
      ok(!emptySay.length, `${tag}: empty live sentences ${emptySay.join(',')}`);
      const raw = await page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].filter(e => /^(ch\d+|u|dg|toc)\.[\w.]+$/.test(e.textContent.trim())).map(e => e.textContent.trim()).slice(0, 5));
      ok(!raw.length, `${tag}: raw keys shown ${raw.join(',')}`);
      const blank = await page.evaluate(() => [...document.querySelectorAll('figure.lab canvas')].filter(c => {
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
        for (let i = 3; i < d.length; i += 4 * 61) if (d[i]) return false;
        return true;
      }).map(c => c.id));
      ok(!blank.length, `${tag}: blank canvases ${blank.join(',')}`);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok(over <= 0, `${tag}: horizontal overflow ${over}px`);
      if (lang === 'en') {
        const cjk = await page.evaluate(() => {
          const rx = /[　-〿㐀-鿿＀-￯]/, out = [];
          const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          for (let nd; (nd = w.nextNode());) if (rx.test(nd.textContent) && !nd.parentElement.closest('#langToggle')) {
            const pz = nd.parentElement.closest('.provenance-zh'); if (pz && getComputedStyle(pz).display === 'none') continue;
            out.push(nd.textContent.trim().slice(0, 30));
          }
          return out.slice(0, 5);
        });
        ok(!cjk.length, `${tag}: CJK in English ${cjk.join(' | ')}`);
      }
      // drive the central lab through its three outcomes
      if (lang === 'zh' && width === 1280) {
        const say = () => page.$eval('#c6Say', e => e.textContent);
        ok(/丢|没了/.test(await say()), `${tag}: ch6 default should lose a record`);
        await page.click('input[name=c6Acks][value=all]', { force: true });
        ok(/一条没丢/.test(await say()), `${tag}: ch6 acks=all should be safe`);
        await page.click('input[name=c6Min][value="1"]', { force: true });
        await page.click('input[name=c6Lag][value="2"]', { force: true });
        ok(/下线/.test(await say()), `${tag}: ch6 both stalled should go offline`);
      }
      ok(!errors.length, `${tag}: console errors ${errors.join(' | ')}`);
      if (SHOT) await page.screenshot({ path: path.join(SHOT, `kafka-${lang}-${width}.png`), fullPage: false });
      if (SHOT && lang === 'zh') {
        for (const id of ['lab-ch2-model', 'lab-ch3-model', 'lab-ch4-model', 'lab-ch6-model', 'lab-ch8-model', 'lab-ch9-model', 'dg-seg', 'dg-batch', 'dg-copy', 'dg-log', 'dg-isr', 'dg-group']) {
          const el = await page.$('#' + id); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(150);
          await el.screenshot({ path: path.join(SHOT, `kafka-${lang}-${width}-${id}.png`) });
        }
      }
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
    clearTimeout(hard);
  }
  if (fails.length) { fails.forEach(f => console.error('FAIL ' + f)); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
