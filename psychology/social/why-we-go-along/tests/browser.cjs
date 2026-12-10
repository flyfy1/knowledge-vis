'use strict';
// Minimal browser smoke test for "Why we go along with others".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/social/why-we-go-along/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18937) and closes it at the end; blocks every
// request that does not go to that server; gives up after 120 s. SHOT_DIR=/path writes a desktop and a phone
// screenshot (never into the repo).
// Checks zh at 1280 and 390 and en at 1280: no console or page errors, no horizontal overflow, readouts filled, no
// raw copy keys, no CJK in English mode, each lab driven once.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/psychology/social/why-we-go-along/';
const SHOT = process.env.SHOT_DIR || '';
const PORT = Number(process.env.ESSAY_PORT || 18937);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };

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
  await page.route('**/*', route => (route.request().url().startsWith(base) ? route.continue() : route.abort()));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance|sw\.mjs/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 15000 });
  page.__errors = errors;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(20); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch1: defaults, then take the 12 trials always following the majority
  ok((await text('c1Never')).includes('25') && (await text('c1Atl1')).includes('75'), `${tag}: ch1 defaults 25 and 75`);
  await click('c1Start');
  const deck = await page.evaluate(() => window.GoAlongModels.DECK.map(d => d.maj));
  for (const m of deck) await click(['c1A', 'c1B', 'c1C'][m]);
  ok((await text('c1Mine')).includes('12'), `${tag}: ch1 following every time scores 12`);
  await pick('c1cond', 'ally'); ok((await text('c1Atl1')).includes('17'), `${tag}: ch1 ally 17`);
  await pick('c1cond', 'one'); await pick('c1cond', 'seven');
  // ch2
  ok((await text('c2Now')).includes('98') && (await text('c2One')).includes('21') && (await text('c2Flip')).includes('3'), `${tag}: ch2 defaults 98, 21, 3`);
  await set('c2K', 1); ok((await text('c2Now')).includes('21'), `${tag}: ch2 k = 1`);
  await set('c2N', 2); await set('c2Qy', 0.99); await set('c2Qo', 0.99); await set('c2N', 15); await set('c2K', 15);
  // ch5
  ok((await text('c5Each')).includes('32') && (await text('c5Some')).includes('85') && (await text('c5Fit')).includes('1.00'), `${tag}: ch5 defaults 32, 85, 1.00`);
  await set('c5A', 0.5); ok((await text('c5Some')).includes('99'), `${tag}: ch5 a = 0.5 gives 99`);
  await set('c5A', 1.5); await set('c5N', 1); await set('c5N', 20);
  // ch6
  ok((await text('c6Seen')).includes('99.9') && (await text('c6Tip')).includes('14'), `${tag}: ch6 defaults 99.9 and 14`);
  await click('c6Poll'); ok((await text('c6V')).includes('70'), `${tag}: ch6 poll gives 70`);
  await set('c6D', 0.5); ok(parseFloat(await text('c6V')) < 5, `${tag}: ch6 poll at 50% falls back to silence`);
  await click('c6Quiet'); await set('c6B', 0.3); await set('c6Mu', 0.05);
  // ch7
  ok((await text('c7Before')) === '1.8' && (await text('c7After')) === '5.0', `${tag}: ch7 defaults 1.8 and 5.0`);
  await set('c7Con', 12); await click('c7Run'); await set('c7Pro', 0); await set('c7G', 12); await set('c7S', 0.8);
  await page.waitForTimeout(150);
  await scrollAll(page);
  const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => e.id));
  ok(empty.length === 0, `${tag}: empty readouts ${empty.join(',')}`);
  ok(!/\b(ch\d+|dg|u)\.[a-z]+\.?[a-z]*\b/.test(await page.evaluate(() => document.querySelector('main, body').innerText)), `${tag}: raw copy key visible`);
}

(async () => {
  const timer = setTimeout(() => { console.error('timeout'); process.exit(2); }, 120000);
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      ok(!over, `${tag}: horizontal overflow`);
      if (SHOT && lang === 'zh') {
        for (const id of ['lab1', 'lab6']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      if (lang === 'en') {
        const cjk = await page.evaluate(() => {
          const lt = document.getElementById('langToggle');
          const text = document.body.innerText.replace(lt ? lt.innerText : '', '');
          return (text.match(/[㐀-鿿]+/g) || []).slice(0, 5);
        });
        ok(cjk.length === 0, `${tag}: CJK visible in English: ${cjk.join(' ')}`);
      }
      await drive(page, tag);
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    await browser.close();
    srv.close();
    clearTimeout(timer);
  }
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  if (fails.length) { fails.forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})();
