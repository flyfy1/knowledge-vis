'use strict';
// Browser smoke test for "How Does a Young Brain Grow?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/mind/how-a-young-brain-grows/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19141) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/childhood/mind/how-a-young-brain-grows/';
const PORT = Number(process.env.ESSAY_PORT || 19141);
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

  const tick = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));   /* the labs recompute on the next frame */
  const nums = v => (v.replace(/−/g, '-').match(/-?\d+(\.\d+)?/g) || []).map(Number);
  /* ch2 */
  await has('c2P', zh ? '8 个月' : '8 months', 'ch2 visual peak'); await has('c2T', '167', 'ch2 visual height'); const top = await text('c2T'), made = nums(await text('c2M'))[0]; await set('c2H', 100); await tick(); ok(await text('c2T') === top, `${tag}: ch2 hidden turnover leaves the count`); ok(nums(await text('c2M'))[0] === made + 1600, `${tag}: ch2 turnover is counted`); await has('c2Say', '1600', 'ch2 turnover named'); await shot('lab2', 'x2hid'); await set('c2H', 0);
  await pick('c2r', 'fro'); await tick(); await has('c2P', zh ? '18 个月' : '18 months', 'ch2 frontal peak'); await set('c2K', 0); await tick(); await has('c2P', zh ? '一直没降' : 'never falls', 'ch2 no removal'); await shot('lab2', 'x2stay'); await set('c2K', 100); await set('c2A', 0); await tick(); await has('c2P', zh ? '没有高峰' : 'no peak', 'ch2 no burst'); await shot('lab2', 'x2flat'); await set('c2A', 200); await set('c2K', 200); await tick(); await shot('lab2', 'x2max');
  /* ch3 */
  ok(nums(await text('c3O'))[0] > 80, `${tag}: ch3 order mostly right`); await pick('c3t', 'one'); await tick(); const half = nums(await text('c3O'))[0]; ok(half > 42 && half < 58, `${tag}: ch3 one timetable is a coin toss (${half})`); await shot('lab3', 'x3one'); for (let i = 0; i < 4; i++) { await click('c3Go'); await tick(); const a = await text('c3A'), f = await text('c3F'), say = await text('c3Say'); ok(say.includes(a) && say.includes(f), `${tag}: ch3 sentence matches the readouts`); } await pick('c3t', 'two'); await set('c3N', 60); await set('c3E', 40); await tick(); await shot('lab3', 'x3max');
  /* ch5 */
  ok(nums(await text('c5F'))[0] < 15, `${tag}: ch5 two weeks last`); await set('c5S', 14); await tick(); await has('c5Say', zh ? '没有变化' : 'changes nothing', 'ch5 after the window'); await shot('lab5', 'x5late'); await set('c5W', 30); await tick(); ok(nums(await text('c5A'))[0] < 20, `${tag}: ch5 longer window`); await shot('lab5', 'x5long'); await set('c5D', 0); await tick(); await has('c5Say', zh ? '没有遮' : 'no covering', 'ch5 nothing covered'); await shot('lab5', 'x5none');
  /* ch6 */
  for (let i = 0; i < 5; i++) { const [b, lo, hi] = nums(await text('c6L')), say = await text('c6Say'); ok(lo < b && b < hi, `${tag}: ch6 range holds the slope`); if (Math.abs(lo) > 0.02 && Math.abs(hi) > 0.02) ok((lo < 0 && hi > 0) === say.includes(zh ? '还包含零' : 'still includes zero'), `${tag}: ch6 sentence fits the range ${lo} ${hi}`); await click('c6Go'); await tick(); } await set('c6N', 400); await tick(); ok(nums(await text('c6P'))[0] > 95, `${tag}: ch6 400 people show it`); await shot('lab6', 'x6many'); await set('c6B', 0); await tick(); await has('c6W', '50', 'ch6 no slope is a coin toss'); await shot('lab6', 'x6zero');
  /* ch7 */
  await has('c7A', '0.10', 'ch7 average after a year'); await pick('c7p', 'perry'); await tick(); await has('c7B', '0.07', 'ch7 Perry after three years'); await shot('lab7', 'x7perry'); await set('c7Q', 20); await tick(); await has('c7D', '0.20', 'ch7 kept'); await has('c7Say', '0.20', 'ch7 kept, named'); await pick('c7p', 'avg'); await set('c7Q', 40); await tick(); await has('c7Say', zh ? '不缩反涨' : 'grows instead', 'ch7 grows'); await shot('lab7', 'x7grow'); await set('c7Q', 0); await set('c7G', 5); await tick(); await has('c7C', '13.9', 'ch7 slow catching up'); await shot('lab7', 'x7slow');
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
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c7Cv')), `${tag}: serves this page`);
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
