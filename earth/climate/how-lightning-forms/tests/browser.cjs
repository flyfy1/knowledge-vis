'use strict';
// Browser smoke test for "How Does Lightning Form?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/climate/how-lightning-forms/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19073) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/climate/how-lightning-forms/';
const PORT = Number(process.env.ESSAY_PORT || 19073);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 360000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, still) {
  const ctx = await browser.newContext({ reducedMotion: still ? 'reduce' : 'no-preference', viewport: { width, height: 900 }, serviceWorkers: 'block' });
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

  const has = async (id, re) => re.test(await text(id));

  const near = async (id, v, d) => Math.abs(parseFloat((await text(id)).replace(/,/g, '')) - v) <= d;

  // ch1: every setting of the probe has a sentence; the reversal, the patch at the base
  ok(await near('c1E', 2.8, 0.05), `${tag}: ch1 default ${await text('c1E')}`); ok(await has('c1Say', /minus charge wins|负电占上风/), `${tag}: ch1 pos`); await set('c1R', 8); ok(await has('c1Say', /nearly cancel|几乎抵消/), `${tag}: ch1 zero ${await text('c1Say')}`); await set('c1R', 15); ok(await has('c1Say', /top of the cloud|云顶/), `${tag}: ch1 far`); await set('c1L', 4); await set('c1R', 0); ok(await has('c1Say', /small plus patch|一小块正电/), `${tag}: ch1 low`);
  // ch2: three pulls, a new path, the drawn growth ends
  const w1 = parseFloat(await text('c2D')); await pick('c2m', '0'); const w0 = parseFloat(await text('c2D')); ok(w0 > 95 && await has('c2Say', /blob|一大团/), `${tag}: ch2 none ${w0}`); await pick('c2m', '3'); const w3 = parseFloat(await text('c2D')); ok(w3 < w1 && w1 < w0, `${tag}: ch2 order ${w0} ${w1} ${w3}`); const n3 = await text('c2N'); await click('c2B'); ok((await text('c2N')) !== n3, `${tag}: ch2 another path`);
  // ch5: length, and the warning at every shape and distance; sound only on a press
  ok(await near('c5L', 11, 0.6), `${tag}: ch5 default ${await text('c5L')}`); for (const m of ['up', 'away', 'cloud']) for (const d of [1, 8, 15]) { await pick('c5m', m); await set('c5D', d); if (!await has('c5Say', /within reach of lightning|可能打到的范围里/)) ok(false, `${tag}: ch5 warning ${m} ${d}`); } await pick('c5m', 'away'); ok(await near('c5L', 32, 2), `${tag}: ch5 away ${await text('c5L')}`);
  ok(await has('c5B', /Listen|轻声/), `${tag}: ch5 silent before a press`); await click('c5B'); ok(await has('c5B', /Stop|停/), `${tag}: ch5 playing`); await click('c5B'); ok(await has('c5B', /Listen|轻声/), `${tag}: ch5 stopped`);
  // ch6: the services' rule stays the same through a whole storm and at every distance
  const rule = await text('c6R'); ok(/30/.test(rule), `${tag}: ch6 rule`); ok(await has('c6Say', /first flash|第一道/), `${tag}: ch6 first`); let bad = 0, near6 = 0, far6 = 0; for (let i = 0; i < 39; i++) { await click('c6B'); const q = await text('c6Say'); if (/closer|近了/.test(q)) near6++; else if (/further|远了/.test(q)) far6++; else bad++; if ((await text('c6R')) !== rule) bad++; } ok(bad === 0 && near6 > 8 && far6 > 8, `${tag}: ch6 run ${near6} ${far6} ${bad}`); ok((await text('c6N')).includes(String(near6)), `${tag}: ch6 count ${await text('c6N')}`); ok(await has('c6B', /New storm|换一场/), `${tag}: ch6 end`); for (let c = 0; c <= 10; c += 2) { await set('c6C', c); if ((await text('c6R')) !== rule || /NaN/.test(await text('c6Say'))) ok(false, `${tag}: ch6 at ${c}`); } await click('c6B'); ok(await has('c6Say', /first flash|第一道/), `${tag}: ch6 new storm`);
  // ch7
  ok(await near('c7W', 79, 0.6), `${tag}: ch7 default ${await text('c7W')}`); ok(await near('c7K', 278, 0.6), `${tag}: ch7 kWh`); ok(await has('c7Say', /does better|比不上/), `${tag}: ch7 less`); await pick('c7m', 'mara'); ok(await has('c7Say', /as much as|相当于/), `${tag}: ch7 more`); await set('c7S', 1); ok(await has('c7Say', /does better|比不上/), `${tag}: ch7 one per cent`);
  // ch8
  ok(await near('c8R', 45, 0.6), `${tag}: ch8 default ${await text('c8R')}`); ok(await has('c8Say', /rests on the rod|架在杆子上/), `${tag}: ch8 hold`); await set('c8I', 1); ok(await has('c8Say', /might get past|绕过杆子/), `${tag}: ch8 gap`); await set('c8H', 6); ok(await has('c8Say', /./) && await has('c8D', /Touched|碰得到/), `${tag}: ch8 rod`); await set('c8H', 0); ok(await has('c8Say', /With no rod|没有杆子/), `${tag}: ch8 none`); ok(await has('c8Say', /cannot tell you where|不能用来判断/), `${tag}: ch8 tail`);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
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
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const mine = await (await fetch(base + REL + 'models.js')).text(); if (mine !== fs.readFileSync(path.join(__dirname, '..', 'models.js'), 'utf8')) throw new Error('port serves other files');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, still] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'still'], [390, 'zh', 'still']]) {
      const tag = `${lang}@${w}${still ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, still);
      await sweep(page, tag, lang);
      if (process.env.SHOTS && !still) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForFunction(e => { const r = e.getBoundingClientRect(), c = e.querySelector('canvas'); return r.bottom > 0 && r.top < innerHeight && (!c || c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v > 0)); }, h, { timeout: 5000 }); await page.waitForTimeout(80); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      await drive(page, tag);
      if (process.env.SHOTS && !still && w === 320) for (const id of ['lab1', 'lab2', 'lab5', 'lab6', 'lab7', 'lab8']) { const h = await page.$('#' + id); await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(2600); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${id}-moved.png` }); }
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
