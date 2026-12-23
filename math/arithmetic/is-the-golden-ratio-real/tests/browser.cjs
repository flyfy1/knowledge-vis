'use strict';
// Browser test for "Golden Ratio and Fibonacci Sequence in Nature".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node math/arithmetic/is-the-golden-ratio-real/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18984) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/math/arithmetic/is-the-golden-ratio-real/';
const PORT = Number(process.env.ESSAY_PORT || 18984), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  page.__none = lang === 'zh' ? '没有' : 'none'; page.__errors = errors; page.__ctx = ctx;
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
  for (const id of ['c3Cv', 'c5Cv', 'c6Cv1', 'c6Cv2', 'c7Cv', 'c8Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  await is('c3R', '1.617647', 'ch3 default 55/34'); await click('c3Odd'); await is('c3Seq', '29', 'ch3 29 and 4'); await set('c3N', 16); await is('c3Say', '1.618', 'ch3 other start'); await click('c3Luc'); await is('c3Seq', '1  3  4  7  11', 'ch3 Lucas'); await click('c3Fib');
  await is('c5To', '137.508', 'ch5 default'); await is('c5F', '55', 'ch5 family'); await is('c5Frac', page.__none, 'ch5 no fraction'); await click('c5Third'); await is('c5Frac', '1/3', 'ch5 third'); await is('c5Say', '3', 'ch5 spokes'); ok((await text('c5F')).trim() === '3', `${tag}: ch5 three lines, not 3 and 6`); await click('c5Near'); await is('c5To', '137.0', 'ch5 137'); await click('c5Luc'); await set('c5N', 500); await is('c5F', '47', 'ch5 Lucas'); await click('c5G'); await is('c5Gap', '1.67', 'ch5 gap');
  await is('c6A', '137', 'ch6 default'); await set('c6G', 0); await is('c6A', '180', 'ch6 flat'); await set('c6G', 20); await is('c6A', '137.5', 'ch6 slow'); await is('c6F', '21', 'ch6 13 and 21'); await pick('c6start', 'sudden'); await is('c6D', '—', 'ch6 sudden'); await pick('c6start', 'other'); await is('c6A', '99.5', 'ch6 Lucas branch'); await pick('c6start', 'slow');
  await page.evaluate(() => document.getElementById('c6Cv1').scrollIntoView({ block: 'center', behavior: 'instant' }));
  await click('c6Play');
  if (reduced) { await page.waitForTimeout(400); await is('c6N', '120 / 120', 'ch6 no animation'); }
  else { const n0 = Number((await text('c6N')).split(' ')[0]); const moved = await page.waitForFunction(v => { const k = Number(document.getElementById('c6N').textContent.split(' ')[0]); return k > v && k < 120; }, n0, { timeout: 5000 }).then(() => true, () => false); ok(moved, `${tag}: ch6 should animate`); await click('c6Play'); await is('c6N', '120 / 120', 'ch6 skip to the end'); }
  await click('c6Step'); await click('c6Step'); await is('c6N', '3 / 120', 'ch6 one bud at a time'); await set('c6G', 14);
  await is('c7Tn', '2.94', 'ch7 default'); await click('c7Gold'); await is('c7Tn', '6.85', 'ch7 golden'); await is('c7Er', '0', 'ch7 no error'); await click('c7Half'); await is('c7Hf', '1.62', 'ch7 half turn'); await click('c7Shell');
  await is('c8All', '270', 'ch8 boxes'); const k0 = Number(await text('c8K')); ok(k0 > 0, `${tag}: ch8 the first temple should have a fit`); await click('c8Find'); { const s = await page.evaluate(() => [parseFloat(document.getElementById('c8R').textContent), parseFloat(document.getElementById('c8S').textContent.replace('±', ''))]); ok(Math.abs(s[0] - 1.618) <= s[1] + 0.001, `${tag}: ch8 found box ${s}`); }
  await set('c8L', 2); ok(Number(await text('c8K')) > k0, `${tag}: ch8 thicker lines, more fits`); await set('c8L', 0.5); await set('c8B', 3); await set('c8A', 3); await is('c8R', '—', 'ch8 same line'); await pick('c8t', 'two'); await click('c8New'); await click('c8Find'); await pick('c8t', 'gold'); await click('c8Find');
  for (let i = 0; i < 4; i++) await page.evaluate(() => document.querySelectorAll('.rectb')[2].click()); await is('c9H', '/ 4', 'ch9 four rounds'); ok((await text('c9P')).trim().split(/\s+/).length === 4, `${tag}: ch9 picks`); await click('c9Again'); await is('c9H', '—', 'ch9 again');
  { const b = await page.evaluate(() => [...document.querySelectorAll('.rectb')].map(e => { const r = e.getBoundingClientRect(), i = e.firstChild.getBoundingClientRect(); return [r.width, r.height, i.width * i.height, i.width <= r.width - 4]; })); ok(b.length === 8 && b.every(v => v[0] >= 48 && v[1] >= 48 && Math.abs(v[2] - 2116) < 40 && v[3]), `${tag}: ch9 rectangles ${JSON.stringify(b)}`); }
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
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 12, `${tag}: ${r.dia} diagrams`);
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
