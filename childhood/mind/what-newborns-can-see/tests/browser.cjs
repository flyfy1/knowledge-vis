'use strict';
// Browser smoke test for "What Can Newborns See?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/mind/what-newborns-can-see/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19122) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/childhood/mind/what-newborns-can-see/';
const PORT = Number(process.env.ESSAY_PORT || 19122);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 400000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, motion) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: motion || 'no-preference' });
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

  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}"`); };
  const check = (id, on) => page.evaluate(([id, on]) => { const e = document.getElementById(id); e.checked = on; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, on]);

  const zh = tag.startsWith('zh'), choose = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const shot = async (id, name) => { if (!process.env.SHOT_DIR) return; const el = await page.$('#' + id); await settle(page, el); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${tag.replace(/[^a-z0-9]/gi, '-')}-${name}.png`) }); };

  const tick = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));   /* lab 2 recomputes on the next frame */
  /* ch1 */
  await check('c1R', true); await has('c1L', '0.83', 'ch1 hidden limit shown'); await pick('c1n', 10); await has('c1Q', '9', 'ch1 needs 9 of 10'); await pick('c1n', 40); await pick('c1a', 40); await click('c1Run'); await shot('lab1', 'x1'); await click('c1New'); await has('c1L', '?', 'ch1 new baby hides the limit');

  /* ch2 */
  await has('c2F', '0.86', 'ch2 newborn limit'); await has('c2W', zh ? '3.0 毫米' : '3.0 mm', 'ch2 stripe width at 30 cm'); const near = parseFloat(await text('c2L')); await set('c2D', 2.48); await tick(); const far = parseFloat(await text('c2L')); ok(far < near, `${tag}: ch2 less gets through from far (${near} then ${far})`); await shot('lab2', 'x2far');
  await pick('c2g', 'm3'); await tick(); await has('c2H', zh ? '没有滤' : 'not filtered', 'ch2 no colour data at 3 months'); ok(parseFloat(await text('c2L')) > far, `${tag}: ch2 three months keeps more`); await pick('c2s', 'room'); await shot('lab2', 'x2room'); await pick('c2g', 'nb'); await pick('c2s', 'blocks'); await set('c2D', 1.48); await shot('lab2', 'x2blocks'); for (const id of ['c2B', 'c2C', 'c2K']) await check(id, false); await tick(); await has('c2L', '100', 'ch2 all off is the original'); await has('c2Say', zh ? '原画' : 'original', 'ch2 all off');

  /* ch3 */
  await set('c3W', 1); await set('c3D', 30); await set('c3K', 100); await has('c3V', zh ? '通过' : 'yes', 'ch3 broad and strong'); await set('c3K', 10); await has('c3V', zh ? '反差不够' : 'too faint', 'ch3 faint'); await set('c3W', 0); await has('c3V', zh ? '太细' : 'too fine', 'ch3 fine'); await has('c3Say', '3.0', 'ch3 names the width needed'); await shot('lab3', 'x3');

  /* ch4 */
  await set('c4S', 100); await has('c4P', '92', 'ch4 screen red purity'); await has('c4Say', '74', 'ch4 red passes'); await set('c4S', 20); await has('c4Say', zh ? '没有' : "didn't", 'ch4 pale red'); await pick('c4h', 'blue'); await set('c4S', 100); await has('c4N', zh ? '没有测过' : 'not tested', 'ch4 blue not tested'); await shot('lab4', 'x4');

  /* ch5 */
  for (const [e, f] of [['e1', zh ? '左边' : 'left'], ['e2', zh ? '左边' : 'left'], ['e3', zh ? '左边' : 'left'], ['e4', zh ? '差不多' : 'neither'], ['e5', zh ? '差不多' : 'neither']]) { await pick('c5e', e); await has('c5F', f, 'ch5 result ' + e); await has('c5r_both', '✓', 'ch5 last rule ' + e); await shot('lab5', 'x5' + e); } await has('c5s_top', '4', 'ch5 top-heavy score');

  /* ch9 */
  for (const k of ['card', 'look', 'wave']) await check('c9_' + k, true); await has('c9A', '0.50', 'ch9 lowest in the first month'); await has('c9Ar', '10', 'ch9 spread'); await check('c9_wave', false); await has('c9Say', zh ? '只看眼神' : 'looking alone', 'ch9 looking only'); await check('c9_card', false); await check('c9_look', false); await has('c9Say', zh ? '一种都没选' : 'No method', 'ch9 nothing on'); await check('c9_wave', true); await has('c9Say', zh ? '只看脑电' : 'brain waves alone', 'ch9 waves only'); await shot('lab9', 'x9');
}

/* wait until the figure is in view and its canvas is drawn, up to 5 s */
async function settle(page, el) {
  await el.scrollIntoViewIfNeeded();
  await page.waitForFunction(e => { const c = e.querySelector('canvas'); if (!c) return true; if (c.width < 50) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, el, { timeout: 5000, polling: 50 });
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab select, figure.lab label.chk, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    document.querySelectorAll('figure.dia svg').forEach(svg => { const T = [...svg.querySelectorAll('text')].filter(e => e.textContent.trim()), v = svg.getBoundingClientRect();
      T.forEach((e, i) => { const a = e.getBoundingClientRect(); if (a.left < v.left - 1 || a.right > v.right + 1) out.clash.push('out of drawing: ' + e.textContent);
        T.slice(i + 1).forEach(o => { const b = o.getBoundingClientRect(); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4) out.clash.push(e.textContent + ' × ' + o.textContent); }); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中' && s !== '中文').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.clash.length === 0, `${tag}: diagram labels ${r.clash.join(' | ')}`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c9Cv')), `${tag}: serves this page`);
      await sweep(page, tag, lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header')).entries()) { await settle(page, el); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
      await drive(page, tag);
      await scrollAll(page);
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
