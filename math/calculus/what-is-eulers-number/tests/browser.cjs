'use strict';
// Browser test for "What Is Euler's Number".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node math/calculus/what-is-eulers-number/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19032) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/math/calculus/what-is-eulers-number/';
const PORT = Number(process.env.ESSAY_PORT || 19032), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, SWEEP || SHOTS ? 1500000 : 400000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise((r, no) => { srv.on('error', no); srv.listen(port, '127.0.0.1', () => r(srv)); }); // EADDRINUSE stops the test
}
const get = u => new Promise((r, no) => http.get(u, s => { let b = ''; s.setEncoding('utf8'); s.on('data', d => { b += d; }); s.on('end', () => r(b)); }).on('error', no));

async function open(browser, base, width, lang, reduced) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), errors = [];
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
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(25); }
}

async function drive(page, tag, reduced) {
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(i => document.getElementById(i).click(), id);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  // every canvas really paints once it is on screen (polled for up to 5 s: smooth scrolling and on-screen drawing take time)
  for (const id of ['c2Cv1', 'c2Cv2', 'c3Cv', 'c6Cv', 'c6pCv', 'c7Cv', 'c8Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  await is('c2X', '2.4414063', 'ch2 default n=4'); await click('c2B12'); await is('c2X', '2.6130353', 'ch2 monthly'); await click('c2B365'); await is('c2G', '0.0037', 'ch2 gap'); await click('c2B15'); await is('c2D', '3.03', 'ch2 1e15'); await is('c2X', '2.7182818', 'ch2 exact'); await click('c2B16'); await is('c2D', '1.0000000', 'ch2 1e16'); await click('c2B8'); await is('c2D', '2.71828', 'ch2 1e8'); await pick('c2calc', '10'); await is('c2D', '2.7182818', 'ch2 1e8 on ten digits'); await click('c2B16'); await is('c2D', '1.0', 'ch2 ten digits'); await pick('c2calc', '0'); await set('c2N', 0); await is('c2X', '2.0000000', 'ch2 n=1');
  await is('c3R', '0.693', 'ch3 base 2'); await set('c3B', 2.72); await is('c3R', '1.001', 'ch3 near e'); await set('c3X', 1); await is('c3Y', '2.720', 'ch3 height'); await is('c3R', '1.001', 'ch3 same ratio elsewhere'); await pick('c3h', '0.5'); await is('c3R', '1.298', 'ch3 coarse step'); await pick('c3h', '0.001'); await set('c3B', 3.5); await is('c3R', '1.254', 'ch3 high');
  await is('c6R', '1,000', 'ch6 opens with 1,000 rounds'); await is('c6X', '36.67', 'ch6 five letters'); await click('c6Many'); await is('c6R', '2,000', 'ch6 more'); { const s = parseFloat(await text('c6S')); ok(Math.abs(s - 36.67) < 4, `${tag}: ch6 share ${s}`); } await set('c6N', 12); await is('c6R', '0', 'ch6 cleared by a new n'); await click('c6One'); await is('c6R', '1', 'ch6 one round'); await is('c6X', '36.79', 'ch6 twelve letters'); await click('c6Zero'); await is('c6S', '—', 'ch6 clear');
  await click('c6pGo'); { const s = parseFloat(await text('c6pS')), p = parseFloat(await text('c6pP')); ok(Math.abs(s - p) < 4, `${tag}: ch6 trials ${s} against ${p}`); } await click('c6pBest'); await is('c6pRo', '7', 'ch6 best of 20'); await is('c6pP', '38.4', 'ch6 chance'); await set('c6pN', 100); await click('c6pBest'); await is('c6pRo', '37', 'ch6 best of 100'); await set('c6pN', 3); { const r = Number(await text('c6pRo')); ok(r <= 2, `${tag}: ch6 r stays below n: ${r}`); } await set('c6pR', 0); await is('c6pP', '33.3', 'ch6 first one');
  await is('c7P', '11.8', 'ch7 prediction'); await is('c7R', '11.8', 'ch7 proportional'); await pick('c7p', '1.25'); await is('c7R', '16.9', 'ch7 still air'); await pick('c7p', '0'); await is('c7R', '0.0', 'ch7 fixed amount'); await set('c7Q', 50); await is('c7H', '1.00', 'ch7 half-life'); await pick('c7p', '1');
  await is('c8E', '−1.593 + 0.156i', 'ch8 ten steps'); await is('c8X', '−1.000 + 0.000i', 'ch8 exact'); await click('c8Half'); await is('c8E', '−1.051', 'ch8 hundred steps'); await click('c8Grow'); await is('c8E', '2.705', 'ch8 bank with 100 payments'); await click('c8In'); await is('c8X', '0.368', 'ch8 spiral'); await click('c8Full'); await is('c8X', '1.000', 'ch8 full turn');
}

async function check(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], svg: [], ctl: [] }, W = window.innerWidth;
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 47.5) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('.ctl label, .seg, .read div').forEach(e => { const p = e.getBoundingClientRect(); [...e.children].forEach(k => { const b = k.getBoundingClientRect(); if (b.width && (b.left < p.left - 1.5 || b.right > p.right + 1.5) && getComputedStyle(k).opacity !== '0') out.ctl.push(k.textContent.slice(0, 24)); }); });
    document.querySelectorAll('figure.dia svg').forEach(s => {
      const o = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].map(t => [t.textContent, t.getBoundingClientRect()]), id = s.closest('figure').id;
      T.forEach(([x, b], i) => {
        if (!x.trim()) out.svg.push(id + ' empty label'); if (b.left < o.left - 0.5 || b.right > o.right + 0.5 || b.top < o.top - 1 || b.bottom > o.bottom + 1) out.svg.push(`${id} "${x}" outside`);
        const px = 14 * o.width / 360; if (px < 11) out.svg.push(`${id} label ${px.toFixed(1)} px`);
        T.slice(i + 1).forEach(([y, c]) => { if (b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 3 && c.top < b.bottom - 3) out.svg.push(`${id} "${x}" × "${y}"`); });
      });
      if (o.left < -1 || o.right > W + 1) out.svg.push(id + ' outside the page');
    });
    const txt = document.body.innerText;
    out.dia = document.querySelectorAll('figure.dia').length; out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b|\{\w+\}/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 10, `${tag}: ${r.dia} diagrams`);
  for (const k of ['empty', 'small', 'svg', 'ctl', 'raw']) ok(r[k].length === 0, `${tag}: ${k}: ${r[k].join(' | ')}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  let sweepCode = 0;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const f of ['index.html', 'app.js', 'models.js']) ok(await get(base + REL + f) === fs.readFileSync(path.join(DIR, f), 'utf8'), `port ${PORT} serves another ${f}`);
    if (fails.length) throw new Error(fails.join());
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [1280, 'en', true], [320, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced);
      await check(page, tag, lang);
      await drive(page, tag, reduced);
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && !reduced) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` });
        await page.evaluate(() => document.querySelectorAll('body *').forEach(x => { if (getComputedStyle(x).position === 'fixed') x.style.setProperty('visibility', 'hidden', 'important'); }));
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      await page.__ctx.close();
    }
    await browser.close();
    if (SWEEP) sweepCode = await new Promise(r => spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('close', r));
  } finally {
    await browser.close().catch(() => {});
    srv.close();
    clearTimeout(guard);
  }
  if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  if (SWEEP) console.log(`canvas sweep exit code ${sweepCode}`);
  process.exit(fails.length || sweepCode ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
