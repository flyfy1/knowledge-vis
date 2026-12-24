'use strict';
// Browser test for "Why Does Concrete Harden, and Why Does It Crack?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node engineering/materials/why-concrete-hardens/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19066) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/engineering/materials/why-concrete-hardens/';
const PORT = Number(process.env.ESSAY_PORT || 19066), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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

async function drive(page, tag, lang) {
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(i => document.getElementById(i).click(), id);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  const see = async n => { const h = await page.$('#lab' + n); await h.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); ok(await settled(page, h), `${tag}: lab ${n} not drawn in 5 s`); };
  const redraw = async (n, id, act, min, m) => { const a = await pixels(page, id); await act(); await page.waitForTimeout(120); await see(n); const d = apart(a, await pixels(page, id)); ok(d > min, `${tag}: ${m}: picture changed by ${d.toFixed(2)}`); };
  await see(4); await is('c4Ca', '15', 'ch4 pores'); await is('c4S', '62', 'ch4 strength'); await redraw(4, 'c4Cv1', () => set('c4W', 0.75), 0.3, 'ch4 more water'); await is('c4S', '28', 'ch4 0.75'); await set('c4W', 0.3); await is('c4Ce', '11', 'ch4 leftover'); await set('c4M', 0); await is('c4S', '0', 'ch4 start');
  await see(5); await is('c5A', '101', 'ch5 seven days'); await redraw(5, 'c5Cv2', () => set('c5W', 0), 0.2, 'ch5 never wet'); await is('c5A', '51', 'ch5 never wet'); await set('c5W', 6); await is('c5A', '100', 'ch5 standard'); await redraw(5, 'c5Cv1', () => set('c5T', 35), 0.2, 'ch5 hot'); await is('c5H', '417', 'ch5 hot heat');
  await see(6); await is('c6F', '2.4', 'ch6 limit'); await is('c6S', '71%', 'ch6 steel'); await redraw(6, 'c6Cv', () => pick('c6s', 'none'), 0.3, 'ch6 no steel'); await is('c6F', '1.0', 'ch6 no steel'); await pick('c6s', 'three16'); await set('c6P', 7); await is('c6F', '6.3', 'ch6 three bars'); ok(!/kN|MPa|兆帕/.test(await page.evaluate(() => document.getElementById('lab6').innerText)), `${tag}: lab 6 shows no real load or strength`);
  await see(7); await is('c7W', '4', 'ch7 default'); await is('c7N', '8', 'ch7 pieces'); await redraw(7, 'c7Cv', () => set('c7E', 200), 0.3, 'ch7 less shrinkage'); await is('c7N', '4', 'ch7 less shrinkage'); await set('c7E', 480); await set('c7C', 7); await is('c7W', '0', 'ch7 seven cuts'); await set('c7E', 0); await is('c7M', '0.0', 'ch7 no shrinkage');
  await see(8); await is('c8D', '20', 'ch8 default'); await is('c8Q', '23', 'ch8 share'); await redraw(8, 'c8Cv', () => pick('c8p', 'rain'), 0.2, 'ch8 rain'); await is('c8D', '16', 'ch8 rain'); await is('c8Say', lang === 'zh' ? '推算' : 'extrapolation', 'ch8 says it is extrapolated'); await set('c8Y', 5); ok(!/推算|extrapolation/.test(await text('c8Say')), `${tag}: ch8 within the tests`); await set('c8Y', 0); await is('c8Q', '0', 'ch8 start');
  await see(10); await is('c10O', '737', 'ch10 start'); await redraw(10, 'c10Cv', () => pick('c10f', 'none'), 0.3, 'ch10 no fuel'); await is('c10O', '459', 'ch10 no fuel'); await set('c10C', 50); await is('c10O', '230', 'ch10 capture'); void click;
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
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [1280, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced);
      await check(page, tag, lang);
      await drive(page, tag, lang);
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && !reduced) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` });
        await page.evaluate(() => { document.querySelectorAll('input[type=range]').forEach(e => { e.value = e.defaultValue; e.dispatchEvent(new Event('input', { bubbles: true })); }); document.querySelectorAll('input[type=radio]').forEach(e => { if (e.defaultChecked) { e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); } }); });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await settled(page, h); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      if (SHOTS && w === 320) for (const [n, act] of [[4, ['c4W', 0.3]], [5, ['c5W', 0]], [6, ['c6s', 'none']], [7, ['c7C', 7]], [8, ['c8p', 'rain']], [10, ['c10C', 50]]]) {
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
