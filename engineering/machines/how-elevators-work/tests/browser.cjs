'use strict';
// Browser test for "Can an Elevator Fall?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node engineering/machines/how-elevators-work/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19069) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/engineering/machines/how-elevators-work/';
const PORT = Number(process.env.ESSAY_PORT || 19069), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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

/* wait until every canvas inside el has been drawn and its draw counter has stopped rising (up to 5 s) */
async function settled(page, el) {
  let last = null;
  for (let i = 0; i < 50; i++) {
    const v = await el.evaluate(e => { const c = [...e.querySelectorAll('canvas')]; return c.every(k => k.__n > 0) ? c.map(k => k.__n).join() : null; });
    if (v !== null && v === last) return true; last = v; await page.waitForTimeout(100);
  }
  return false;
}
/* mean absolute difference between two readings of a canvas, 0…255 */
const pixels = (page, id) => page.evaluate(i => { const c = document.getElementById(i); return [...c.getContext('2d').getImageData(0, 0, c.width, c.height).data].filter((_, k) => k % 28 < 3); }, id);
const apart = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };

async function drive(page, tag, reduced) {
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(i => document.getElementById(i).click(), id);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  const see = async n => { const h = await page.$('#lab' + n); await h.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); ok(await settled(page, h), `${tag}: lab ${n} not drawn in 5 s`); };
  const redraw = async (n, id, act, min, m) => { const a = await pixels(page, id); await act(); await page.waitForTimeout(120); await see(n); const d = apart(a, await pixels(page, id)); ok(d > min, `${tag}: ${m}: picture changed by ${d.toFixed(2)}`); };
  await see(2); await is('c2I', '50', 'ch2 default'); await is('c2W', '550', 'ch2 worst'); await redraw(2, 'c2Cv1', () => set('c2Load', 0), 0.3, 'ch2 empty'); await is('c2I', '450', 'ch2 empty'); await set('c2Cw', 0); await is('c2W', '2,000', 'ch2 no counterweight');
  await see(3); await is('c3R', '1.45', 'ch3 default'); await is('c3L', '1.83', 'ch3 undercut'); await redraw(3, 'c3Cv2', () => pick('c3shape', 'flat'), 0.1, 'ch3 flat'); await is('c3L', '1.29', 'ch3 flat'); ok(await page.evaluate(() => document.getElementById('c3S').className) === 'r', tag + ': ch3 slips in red'); await pick('c3shape', 'cut'); await pick('c3move', 'stop'); await is('c3R', '1.78', 'ch3 stop'); ok(await page.evaluate(() => document.getElementById('c3S').className) === 'n', tag + ': ch3 holds in green');
  await see(5); await is('c5F', '10.3', 'ch5 whole'); await redraw(5, 'c5Cv1', () => set('c5Cut', 6), 0.3, 'ch5 all cut'); await is('c5V', '4.2', 'ch5 top speed'); await is('c5D', '2.0', 'ch5 distance'); await redraw(5, 'c5Cv2', () => pick('c5gear', 'off'), 0.1, 'ch5 gear off'); await is('c5V', '24.4', 'ch5 no gear'); await pick('c5n', '4'); await is('c5Co', '4', 'ch5 fewer ropes'); await pick('c5n', '10'); await pick('c5cls', 'slow'); await set('c5Cut', 9); await is('c5F', '0.9', 'ch5 one of ten'); await is('c5V', '24', 'ch5 one of ten falls'); await set('c5Cut', 5); await is('c5V', '—', 'ch5 five of ten hold');
  await see(6); await is('c6V', '24.3', 'ch6 default'); await redraw(6, 'c6Cv1', () => set('c6H', 3), 0.3, 'ch6 low'); await is('c6V', '7.7', 'ch6 low'); await set('c6H', 30); await set('c6T', 0); await is('c6L', '21.1', 'ch6 perfect jump'); await set('c6T', 30); await is('c6L', '24.5', 'ch6 too early'); await set('c6J', 0); await is('c6W', '—', 'ch6 no jump');
  await see(8); await is('c8N', '6', 'ch8 default'); await is('c8M', '1,725', 'ch8 mass'); await redraw(8, 'c8Cv2', () => set('c8H', 1000), 0.3, 'ch8 1000 m'); await is('c8N', '36', 'ch8 1000 m'); await set('c8H', 1500); await is('c8N', '—', 'ch8 beyond'); await pick('c8k', 'carbon'); await is('c8N', '4', 'ch8 carbon');
  await see(9); await is('c9W1', '28', 'ch9 default'); await is('c9W2', '48', 'ch9 grouped'); await redraw(9, 'c9Cv1', () => pick('c9rule', 'group'), 0.1, 'ch9 picture'); await redraw(9, 'c9Cv2', () => set('c9Q', 120), 0.3, 'ch9 120 people'); await is('c9W2', '72', 'ch9 120 people'); await set('c9L', 6); await is('c9C', '177', 'ch9 six cars');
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
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 11, `${tag}: ${r.dia} diagrams`);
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
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [1280, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced);
      await check(page, tag, lang);
      await drive(page, tag, reduced);
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && !reduced) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` });
        await page.evaluate(() => { document.querySelectorAll('input[type=range]').forEach(e => { e.value = e.defaultValue; e.dispatchEvent(new Event('input', { bubbles: true })); }); document.querySelectorAll('input[type=radio]').forEach(e => { if (e.defaultChecked) { e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); } }); });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await settled(page, h); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      if (SHOTS && w === 320) for (const [n, act] of [[2, ['c2Load', 0]], [3, ['c3shape', 'flat']], [5, ['c5Cut', 6]], [6, ['c6T', 30]], [8, ['c8H', 1000]], [9, ['c9Q', 150]]]) {
        await page.evaluate(([i, v]) => { const r = document.querySelector(`input[name="${i}"][value="${v}"]`), e = r || document.getElementById(i); if (r) r.checked = true; else e.value = v; e.dispatchEvent(new Event(r ? 'change' : 'input', { bubbles: true })); }, act);
        const h = await page.$('#lab' + n); await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await settled(page, h); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-lab${n}-b.png` });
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
