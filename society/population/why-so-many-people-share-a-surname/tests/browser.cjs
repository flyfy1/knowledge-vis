'use strict';
// Browser smoke test for "Why Do So Many People Share a Surname?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node society/population/why-so-many-people-share-a-surname/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19105) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/society/population/why-so-many-people-share-a-surname/';
const PORT = Number(process.env.ESSAY_PORT || 19105);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 240000);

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
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: width === 390 && lang === 'en' ? 'no-preference' : 'reduce' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(() => { window.__geo = 0; for (const f of ['getCurrentPosition', 'watchPosition']) Geolocation.prototype[f] = () => { window.__geo++; }; });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  ok(await page.evaluate(() => window.__geo === 0), `${lang}@${width}: never asks for a location`);
  page.__errors = errors; page.__ctx = ctx;
  return page;
}

// scroll to an element, then poll (up to 5 s) until it is in view and every canvas in it has drawn something
async function show(page, id) {
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
  await page.waitForFunction(id => { const g = document.getElementById(id), b = g.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return false; const p = window.__lastTop; window.__lastTop = b.top; return p === b.top; }, id, { timeout: 5000, polling: 120 });
  const n = await page.evaluate(id => document.querySelectorAll('#' + id + ' canvas').length, id);
  for (let k = 0; k < n; k++) {
    await page.evaluate(([id, k]) => document.querySelectorAll('#' + id + ' canvas')[k].scrollIntoView({ block: 'center' }), [id, k]);
    await page.waitForFunction(([id, k]) => { const c = document.querySelectorAll('#' + id + ' canvas')[k], b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || c.width < 50) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, [id, k], { timeout: 5000, polling: 100 });
  }
}
async function scrollAll(page, tag) {
  for (const id of await page.$$eval('figure.lab, figure.dia', es => es.map(e => e.id))) { let good = true; try { await show(page, id); } catch (e) { good = false; } ok(good, `${tag}: ${id} in view and drawn`); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const is = async (id, v, m) => { const x = await text(id); ok(x.startsWith(v), `${tag}: ${m}: ${x}`); };
  const has = async (id, re, m) => { const x = await text(id); ok(re.test(x), `${tag}: ${m}: ${x}`); };
  ok(await page.evaluate(() => document.querySelectorAll('main input:not([type=range]):not([type=radio]), textarea, select, [contenteditable], figure.lab input:not([type=range]):not([type=radio])').length === 0), tag + ': no free typing and no name picker');
  // ch1
  await has('c1A', /^53%/, 'ch1 Taiwan top ten'); await has('c1B', /^4\.7%/, 'ch1 US top ten'); await set('c1P', 25); await is('c1C', '3', 'ch1 Taiwan quarter'); await is('c1D', '258', 'ch1 US quarter'); await set('c1K', 0); await has('c1B', /^0\.79%/, 'ch1 Smith'); await has('c1Say', /只数第一名|top name alone/, 'ch1 one'); await set('c1K', 19); await has('c1B', /^40%/, 'ch1 thousand'); await set('c1P', 85); await has('c1D', /^97,304/, 'ch1 85%');
  // ch3
  await has('c3Say', /断了|have ended/, 'ch3 default'); await set('c3G', 0); await has('c3I', /一样大|all equal/, 'ch3 tie'); await has('c3L', /^100 \/ 100/, 'ch3 start'); await set('c3G', 1); await set('c3N', 3); await has('c3Say', /都还在|still here/, 'ch3 all'); await set('c3G', 200); await set('c3N', 0); { const w = new Set(); for (let i = 0; i < 40; i++) { await page.click('#c3New'); w.add(await text('c3I')); if (/全村只剩|whole village is/.test(await text('c3Say'))) break; } ok(w.size > 1, tag + ': ch3 different winners'); await has('c3Say', /全村只剩|whole village is/, 'ch3 one name left'); }
  // ch5
  await has('c5Say', /两条线|Both lines/, 'ch5 default'); await set('c5U', 0); await is('c5B', '1', 'ch5 stays one'); await has('c5Say', /只会往下走|only goes down/, 'ch5 off'); await set('c5U', 6); await has('c5C', /^≈ 131/, 'ch5 settled'); await page.click('#c5New'); await set('c5U', 1);
  // ch7
  await has('c7A', /^3\.9%/, 'ch7 Taiwan'); await has('c7B', /26/, 'ch7 one in 26'); await has('c7D', /^60%/, 'ch7 top three'); await set('c7S', 0); await has('c7Say', /往右拖|Drag to the right/, 'ch7 none'); await pick('c7w', 'us'); await has('c7A', /^0\.052%/, 'ch7 US'); await has('c7B', /1,911/, 'ch7 one in 1,911'); { let z = 0, h = 0; for (let i = 0; i < 25; i++) { await page.click('#c7New'); /一对也没有|No match/.test(await text('c7Say')) ? z++ : h++; } ok(z > 0 && h > 0, tag + ': ch7 US gives both none and some ' + z + '/' + h); } await set('c7S', 10);
  // ch8
  await has('c8L', /^\d\.\d/, 'ch8 father'); await pick('c8r', 'coin'); await has('c8Say', /抛硬币|With a coin/, 'ch8 coin'); await pick('c8r', 'both'); await has('c8Say', /名字里看得到|You can see/, 'ch8 both'); await set('c8G', 0); await has('c8Say', /没有差别|no different/, 'ch8 start'); await set('c8G', 12); await pick('c8r', 'early'); await has('c8Say', /100%/, 'ch8 alphabet'); await set('c8G', 40);
}

async function sweep(page, tag, lang) {
  await scrollAll(page, tag);
  const r = await page.evaluate(() => {
    const out = { textHit: [], tiny: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.lab').forEach(g => { const R = g.getBoundingClientRect(); g.querySelectorAll('*').forEach(e => { if (e.tagName === 'INPUT' && e.type === 'radio') return; const b = e.getBoundingClientRect(); if (b.width && (b.right > R.right + 1 || b.left < R.left - 1)) out.svgOut.push(g.id + ' ' + (e.id || e.className || e.tagName) + ':' + Math.round(b.right - R.right)); }); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    document.querySelectorAll('figure.dia').forEach(g => { const vb = g.querySelector('svg').getBoundingClientRect(), T = [...g.querySelectorAll('svg text')].map(e => ({ s: e.textContent, b: e.getBoundingClientRect(), f: parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 }));
      T.forEach((a, i) => { if (a.f < 11) out.tiny.push(a.s + ':' + a.f.toFixed(1)); if (a.b.left < vb.left - 1 || a.b.right > vb.right + 1) out.svgOut.push(g.id + ':' + a.s); T.slice(i + 1).forEach(c => { if (Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left) > 1 && Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top) > 3) out.textHit.push(g.id + ':' + a.s + '/' + c.s); }); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.textHit.length === 0, `${tag}: diagram labels collide ${r.textHit.join(' ; ')}`);
  ok(r.tiny.length === 0, `${tag}: diagram text under 11px ${r.tiny.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  { const own = await (await fetch(base + REL + 'models.js')).text(); if (own !== fs.readFileSync(path.join(__dirname, '..', 'models.js'), 'utf8')) throw new Error('port ' + PORT + ' serves other files'); }
  const browser = await chromium.launch();
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en']]) {
      const tag = `${lang}@${w}`;
      const page = await open(browser, base, w, lang);
      await sweep(page, tag, lang);
      await drive(page, tag);
      await sweep(page, tag + ' switched', lang);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (process.env.SHOTS) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await show(page, await h.getAttribute('id')); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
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
