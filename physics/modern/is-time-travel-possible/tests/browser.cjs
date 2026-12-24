'use strict';
// Browser smoke test for "Is Time Travel Possible?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node physics/modern/is-time-travel-possible/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19076) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/physics/modern/is-time-travel-possible/';
const PORT = Number(process.env.ESSAY_PORT || 19076);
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
  const check = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.checked = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const has = async (id, re, m) => { const x = await text(id); ok(re.test(x), `${tag}: ${m}: ${x}`); };
  await has('c3Lap', /^−2\.17$/, 'ch3 default lap'); await has('c3Say', /出发以前|before you set out/, 'ch3 to the past'); await page.click('#c3Many'); await page.click('#c3One'); await set('c3R', 0.88); await has('c3Say', /每一个方向都朝上|every direction in the cone/, 'ch3 small circle'); await set('c3R', 0.95); await set('c3W', 20); await has('c3Say', /往下走|head down/, 'ch3 turn'); await set('c3W', 0); await is('c3Lap', '—', 'ch3 standing still'); await set('c3W', 101); await has('c3Say', /比光还快|faster than light/, 'ch3 refused'); ok(await page.evaluate(() => document.getElementById('c3One').disabled), tag + ': ch3 no step'); await set('c3W', -90); await set('c3R', 1.6); await page.click('#c3Clr'); await is('c3At', '0.00', 'ch3 cleared'); await set('c3W', 95); await set('c3R', 1.2);
  await has('c4Lag', /^4\.0/, 'ch4 lag'); await has('c4Gain', /^2\.0/, 'ch4 gain'); await has('c4First', /5\.0/, 'ch4 first'); for (let i = 0; i < 6; i++) await page.click('#c4Lap'); await has('c4Say', /以前|will take you before/, 'ch4 limit'); await set('c4D', 4); await has('c4Say', /分界|boundary/, 'ch4 equal'); await set('c4D', 6); await has('c4Say', /不是时间机器|Not a time machine/, 'ch4 too far'); await page.click('#c4Lap'); await is('c4First', '—', 'ch4 none'); await set('c4D', 2); await page.click('#c4Lap'); await page.click('#c4Lap'); await page.click('#c4Lap');
  await is('c7N', '1', 'ch7 negative'); await has('c7Say', /对不上|don’t match/, 'ch7 off'); for (let i = 0; i < 9; i++) await page.click('#c7Half'); await has('c7Say', /一样|matches/, 'ch7 found'); await pick('c7r', 'copy'); await set('c7C', 50); await is('c7N', '3', 'ch7 copy'); await set('c7K', 3); await is('c7N', '1', 'ch7 low contrast'); await set('c7K', 10); await pick('c7r', 'snap'); await is('c7N', '0', 'ch7 snap'); await has('c7Say', /跳了一下|jump/, 'ch7 none'); await pick('c7r', 'copy');
  await is('c7bN', '3', 'ch7b default'); await has('c7bSay', /说不通|doesn’t work/, 'ch7b clash'); await set('c7bY', 0); await is('c7bN', '1', 'ch7b one'); await set('c7bY', -2); await is('c7bN', '3', 'ch7b three'); await page.click('#c7bNext'); await is('c7bI', '2 / 3', 'ch7b second'); await set('c7bY', 5); await has('c7bSay', /没碰到|never touch/, 'ch7b pass'); await set('c7bY', -6); await set('c7bB', 5); await page.click('#c7bNext'); await set('c7bB', 6); await set('c7bY', -2); await page.click('#c7bNext');
  await has('c8Say', /一条也说不通|none of the three/, 'ch8 one world'); await set('c8Q', 60); await has('c8Say', /一条|one/, 'ch8 miss possible'); await pick('c8r', 'worlds'); await set('c8Q', 100); await has('c8Say', /对不上|don’t match/, 'ch8 off'); await page.click('#c8Bal'); await is('c8A', '50%', 'ch8 half'); await is('c8D', '50%', 'ch8 half out'); await has('c8Say', /一样多|match/, 'ch8 same'); await set('c8Q', 0); await page.click('#c8Bal'); await is('c8K', '0%', 'ch8 no kill'); await pick('c8r', 'sieve'); await is('c8S', '200 / 200', 'ch8 all kept'); await set('c8Q', 100); await is('c8S', '0 / 200', 'ch8 none kept'); await set('c8Q', 70);
}

async function sweep(page, tag, lang) {
  await scrollAll(page, tag);
  const r = await page.evaluate(() => {
    const out = { textHit: [], tiny: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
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
      await scrollAll(page, tag);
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
