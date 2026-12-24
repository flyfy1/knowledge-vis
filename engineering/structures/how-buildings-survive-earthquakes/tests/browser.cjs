'use strict';
// Browser test for "How Do Buildings Withstand Earthquakes?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node engineering/structures/how-buildings-survive-earthquakes/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19057) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/engineering/structures/how-buildings-survive-earthquakes/';
const PORT = Number(process.env.ESSAY_PORT || 19057), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  await see(2); await is('c2A1', '8', 'ch2 rock'); await is('c2A2', '53', 'ch2 mud'); await redraw(2, 'c2Cv1', () => set('c2T', 0.2), 0.3, 'ch2 short building'); await is('c2A1', '87', 'ch2 rock, short'); await is('c2A2', '31', 'ch2 mud, short');
  { const v0 = await page.evaluate(() => Number(document.getElementById('c2X').value)); await click('c2Play'); await page.waitForTimeout(900); const v1 = await page.evaluate(() => Number(document.getElementById('c2X').value)); ok(Math.abs(v1 - v0) > 0.3, `${tag}: ch2 play did not move (${v0} to ${v1})`);
    if (!reduced) { await click('c2Play'); await page.waitForTimeout(150); const a = await page.evaluate(() => document.getElementById('c2X').value); await page.waitForTimeout(400); ok(a === await page.evaluate(() => document.getElementById('c2X').value), `${tag}: ch2 stop`); } else { await page.waitForTimeout(300); ok(v1 === await page.evaluate(() => Number(document.getElementById('c2X').value)), `${tag}: ch2 moves under reduced motion`); } }
  await see(3); await is('c3A2', '53', 'ch3 default'); await redraw(3, 'c3Cv', () => pick('c3view', 'D'), 0.3, 'ch3 sway'); await set('c3T', 0); await is('c3A1', '87', 'ch3 shortest');
  await see(4); await is('c4M', '2.1', 'ch4 default'); await is('c4L', '23', 'ch4 lean'); await redraw(4, 'c4Cv1', () => set('c4T', 0.5), 0.3, 'ch4 short'); await set('c4Q', 35); await is('c4M', '12', 'ch4 short and weak'); await set('c4Q', 100); await is('c4L', '0.0', 'ch4 elastic');
  await see(5); await is('c5S', '92', 'ch5 default'); await redraw(5, 'c5Cv', () => set('c5W', 100), 0.3, 'ch5 sound'); await is('c5S', '52', 'ch5 sound'); await pick('c5site', 'ktp'); await is('c5S', '44', 'ch5 rock');
  await see(8); await is('c8R', '28', 'ch8 rock'); await is('c8D', '15', 'ch8 rock slide'); await redraw(8, 'c8Cv1', () => pick('c8site', 'tvu'), 0.3, 'ch8 mud'); await is('c8R', '70', 'ch8 mud'); await is('c8D', '72', 'ch8 mud slide');
  await see(9); await is('c9P', '50', 'ch9 wind'); await redraw(9, 'c9Cv', () => pick('c9kind', 'ktp'), 0.3, 'ch9 quake'); await is('c9P', '4', 'ch9 rock'); await set('c9T', 2.5); await is('c9P', '0', 'ch9 no help'); await pick('c9kind', 'tvu'); await set('c9T', 5); await is('c9P', '7', 'ch9 mud');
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
    for (const f of ['index.html', 'app.js', 'models.js', 'records.js']) ok(await get(base + REL + f) === fs.readFileSync(path.join(DIR, f), 'utf8'), `port ${PORT} serves another ${f}`);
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
      if (SHOTS && w === 320) for (const [n, act] of [[2, ['c2T', 0.3]], [3, ['c3view', 'D']], [4, ['c4Q', 15]], [5, ['c5W', 30]], [8, ['c8site', 'tvu']], [9, ['c9kind', 'tvu']]]) {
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
