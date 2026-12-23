'use strict';
// Browser smoke test for "What Is a Neural Network?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/ml/what-a-neural-network-is/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18941) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/computing/ml/what-a-neural-network-is/';
const PORT = Number(process.env.ESSAY_PORT || 18941);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 420000);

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
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  ok((await text('n2right')) === '15 / 20', `${tag}: neuron starts at 15`);
  await click('n2run'); ok((await text('n2right')) === '20 / 20', `${tag}: perceptron rule reaches 20`);
  await pick('n2set', 'xor'); await click('n2run'); ok(!(await text('n2right')).startsWith('4'), `${tag}: XOR not solved by one neuron`);
  ok((await text('x3right')) === '4 / 4', `${tag}: default XOR run solved`);
  await pick('x3gate', 'off'); ok((await text('x3loss')) === '0.693', `${tag}: no gate stops at ln 2`); await pick('x3gate', 'on');
  await page.evaluate(() => document.getElementById('f4cv').scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForFunction(() => document.getElementById('f4step').textContent === '6,000', null, { timeout: 30000 });
  ok(Number(await text('f4err')) < 0.05, `${tag}: 8 units fit the wave, ${await text('f4err')}`);
  ok((await text('s5p')).startsWith('75.6'), `${tag}: softmax default`);
  await pick('s5k', 3); const l0 = Number(await text('s5loss')); for (let i = 0; i < 12; i++) await click('s5step'); ok(Number(await text('s5loss')) < l0 / 3, `${tag}: pushes lower the loss`); await click('s5reset');
  ok((await text('d7top')) === '3', `${tag}: default digit read as 3`);
  await click('d7odd'); ok(/^\d$/.test(await text('d7top')), `${tag}: crossed box still gets a digit`);
  // write a 7 by hand on the pad
  await click('d7clear'); await page.evaluate(() => document.getElementById('d7pad').scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(600);
  const b = await page.locator('#d7pad').boundingBox(), s = Math.min(b.width, b.height), at = (x, y) => [b.x + x * s, b.y + y * s];
  await page.mouse.move(...at(.22, .2)); await page.mouse.down(); await page.mouse.move(...at(.75, .2), { steps: 6 }); await page.mouse.move(...at(.42, .85), { steps: 6 }); await page.mouse.up();
  ok((await text('d7top')) === '7', `${tag}: hand-drawn 7 read as ${await text('d7top')}`);
}

// Touch: a vertical swipe starting on either drawing surface must scroll the page and change nothing; drawing must still work.
async function touch(browser, base) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page);
  await page.addInitScript(() => { try { localStorage.setItem('knowledge-lang', 'en'); } catch (e) {} });
  await page.goto(base + REL); await page.waitForFunction(() => window.__essayReady === true);
  const stroke = async pts => { const P = ([x, y]) => [{ x, y }]; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: P(pts[0]) });
    for (let i = 1; i < pts.length; i++) for (let k = 1; k <= 8; k++) { const a = pts[i - 1], b = pts[i]; await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: P([a[0] + (b[0] - a[0]) * k / 8, a[1] + (b[1] - a[1]) * k / 8]) }); await page.waitForTimeout(12); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(400); };
  const show = async id => { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center', behavior: 'instant' }), id); await page.waitForTimeout(500); return page.locator('#' + id).boundingBox(); };
  const y = () => page.evaluate(() => window.scrollY), text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  let b = await show('f4cv'); await page.waitForFunction(() => document.getElementById('f4step').textContent === '6,000', null, { timeout: 30000 });
  let y0 = await y(); await stroke([[b.x + 150, b.y + 280], [b.x + 150, b.y + 60]]);
  ok(await y() > y0 + 60, 'touch: swipe on the curve plot scrolls'); ok((await text('f4step')) === '6,000', 'touch: that swipe leaves the curve alone');
  b = await show('f4cv'); y0 = await y(); await stroke([[b.x + 90, b.y + 200], [b.x + 250, b.y + 120]]);
  ok(Math.abs(await y() - y0) < 3, 'touch: sideways stroke does not scroll'); ok((await text('f4step')) !== '6,000', 'touch: sideways stroke draws and retrains');
  b = await show('d7pad'); y0 = await y(); const p0 = await text('d7p'); await stroke([[b.x + 130, b.y + 230], [b.x + 130, b.y + 30]]);
  ok(await y() > y0 + 60, 'touch: swipe on the pad scrolls'); ok((await text('d7p')) === p0, 'touch: that swipe writes nothing');
  b = await show('d7pad'); if (process.env.SHOTS) await page.locator('#lab7').screenshot({ path: `${process.env.SHOTS}/touch-lab7.png` });
  await page.touchscreen.tap(b.x + 130, b.y + 130); await page.waitForTimeout(100); y0 = await y();
  await stroke([[b.x + 57, b.y + 52], [b.x + 195, b.y + 52], [b.x + 109, b.y + 221]]);
  ok(Math.abs(await y() - y0) < 3 && (await text('d7top')) === '7', `touch: after a tap the pad takes a 7, read as ${await text('d7top')}`);
  await page.evaluate(() => window.scrollBy(0, 1500)); await page.waitForTimeout(600);
  b = await show('d7pad'); y0 = await y(); await stroke([[b.x + 130, b.y + 230], [b.x + 130, b.y + 30]]); ok(await y() > y0 + 60, 'touch: the pad scrolls again after leaving the screen');
  await ctx.close();
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(!(await page.evaluate(() => document.body.innerText)).includes('%%'), `${tag}: doubled percent sign`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    await touch(browser, base);
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en'], [320, 'en'], [320, 'zh']]) {
      const tag = `${lang}@${w}`;
      const page = await open(browser, base, w, lang);
      await sweep(page, tag, lang);
      if (w > 320) { await drive(page, tag); await scrollAll(page); } // 320 px: layout only
      if (process.env.SHOTS && w > 320) for (const id of (await page.evaluate(() => [...document.querySelectorAll('figure')].map(f => f.id)))) { const el = page.locator('#' + id); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(id === 'lab4' ? 3500 : 150); await el.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${id}.png` }); }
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
