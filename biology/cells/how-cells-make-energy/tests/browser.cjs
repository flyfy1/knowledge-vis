'use strict';
// Browser smoke test for "Cellular Respiration Explained".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node biology/cells/how-cells-make-energy/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19063) and closes it at the end. SHOT_DIR writes pictures.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/biology/cells/how-cells-make-energy/';
const PORT = Number(process.env.ESSAY_PORT || 19063), SHOT = process.env.SHOT_DIR;
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 500000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise((r, j) => { srv.on('error', j); srv.listen(port, '127.0.0.1', () => r(srv)); });
}

async function open(browser, base, width, lang, motion) {
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: 'block', reducedMotion: motion || 'no-preference' });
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
  const h = await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; return document.body.scrollHeight; });
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}
/* wait until a canvas is on screen and has drawn something */
async function drawn(page, id) {
  await page.evaluate(i => { document.documentElement.style.scrollBehavior = 'auto'; document.getElementById(i).scrollIntoView({ block: 'center' }); }, id);
  await page.waitForFunction(i => { const c = document.getElementById(i), d = c.width > 1 && c.getContext('2d').getImageData(0, 0, c.width, c.height).data; if (!d) return false; let n = 0; for (let k = 3; k < d.length; k += 16) if (d[k]) n++; return n > 200; }, id, { timeout: 5000 });
  await page.waitForTimeout(120);
}

async function drive(page, tag, still) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}"`); };
  const shot = async (n, k) => { await drawn(page, `c${n}Cv`); ok(await page.evaluate(i => !/\{\w+\}|undefined|NaN/.test(document.getElementById(i).innerText), 'lab' + n), `${tag}: lab ${n} ${k}: unfilled text`); if (SHOT) await (await page.$('#lab' + n)).screenshot({ path: path.join(SHOT, `${tag.replace(/\W+/g, '-')}-lab${n}-${k}.png`) }); };

  await has('c5P', '172', 'ch5 default'); await shot(5, 'a'); await set('c5V', 100); await has('c5P', '112', 'ch5 low'); await shot(5, 'low'); await pick('c5m', 'chloro'); await set('c5V', 0); await set('c5H', 4); await has('c5P', '246', 'ch5 acid bath'); await shot(5, 'bath'); await pick('c5m', 'mito'); await set('c5V', 200); await shot(5, 'high');

  await shot(6, 'zero'); await click('c6Step'); await page.waitForFunction(() => document.getElementById('c6A').textContent === '1', null, { timeout: 9000 }); await has('c6P', '2', 'ch6 protons after a third'); await shot(6, 'third');
  if (still) ok(await page.evaluate(() => document.getElementById('c6Run').hidden), tag + ': no free running under reduced motion');
  else { await click('c6Run'); const a = await text('c6T'); await page.waitForTimeout(1500); ok((await text('c6T')) !== a, tag + ': ch6 runs'); await shot(6, 'run'); await click('c6Run'); }
  await pick('c6r', '14'); await pick('c6d', '-1'); for (let i = 1; i <= 3; i++) { await click('c6Step'); await page.waitForFunction(k => document.getElementById('c6A').textContent === String(k), i, { timeout: 9000 }); } await has('c6P', '14', 'ch6 ring of 14'); await shot(6, 'back');

  await has('c7T', '32', 'ch7 default'); await shot(7, 'book'); await pick('c7s', 'cheap'); await has('c7T', '30', 'ch7 cheaper route'); await pick('c7r', 'old'); await has('c7T', '36', 'ch7 old, cheaper'); await pick('c7s', 'full'); await has('c7T', '38', 'ch7 old'); await shot(7, 'old'); await pick('c7r', 'ring8'); await has('c7T', '33.45', 'ch7 ring of 8'); await set('c7L', 20); await has('c7T', '27.45', 'ch7 leak'); await shot(7, 'ring8');

  await has('c8P', '2.0', 'ch8 fermentation'); await shot(8, 'ferm'); await pick('c8f', 'none'); await has('c8A', '0%', 'ch8 stuck'); await shot(8, 'stuck'); await pick('c8f', 'alc'); await set('c8O', 70); await shot(8, 'mixed'); await set('c8O', 100); await has('c8A', '100%', 'ch8 full'); await shot(8, 'full');

  await has('c9E', '24', 'ch9 glucose'); await shot(9, 'sugar'); await click('c9f'); await has('c9E', '92', 'ch9 fat'); await shot(9, 'fat'); await set('c9C', 1); await set('c9H', 0); await set('c9O', 2); await has('c9E', '0', 'ch9 carbon dioxide'); await shot(9, 'co2'); await set('c9O', 12); await shot(9, 'none');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button:not([hidden]), .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => { const b = e.getBoundingClientRect(); if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right)); });
    document.querySelectorAll('figure.dia svg').forEach(svg => { const T = [...svg.querySelectorAll('text')].filter(e => e.textContent.trim()), v = svg.getBoundingClientRect(), id = svg.parentElement.id;
      T.forEach((e, i) => { const a = e.getBoundingClientRect(); if (a.left < v.left - 1 || a.right > v.right + 1) out.clash.push(id + ' out of drawing: ' + e.textContent);
        T.slice(i + 1).forEach(o => { const b = o.getBoundingClientRect(); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4) out.clash.push(id + ' ' + e.textContent + ' × ' + o.textContent); }); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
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
  const browser = await chromium.launch();
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c9Cv')), `${tag}: serves this page`);
      ok(await page.evaluate(() => { const e = document.querySelector('.hero .note'); return !!e && /没有医生审阅过|no doctor has checked it/.test(e.textContent) && e.getBoundingClientRect().bottom <= 844; }), `${tag}: the no-doctor line is on the first screen`);
      if (SHOT) await page.screenshot({ path: path.join(SHOT, `${lang}-${w}-top.png`) });
      await sweep(page, tag, lang);
      if (SHOT) for (const el of await page.$$('figure.dia')) { const id = await el.getAttribute('id'); await el.scrollIntoViewIfNeeded(); await el.screenshot({ path: path.join(SHOT, `${lang}-${w}-${id}.png`) }); }
      await drive(page, tag, !!motion);
      await sweep(page, tag + ' after driving', lang);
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
