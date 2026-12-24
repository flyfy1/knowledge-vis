'use strict';
// Browser smoke test for "How Do Hurricanes Form?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/climate/how-hurricanes-form/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19043) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/climate/how-hurricanes-form/';
const PORT = Number(process.env.ESSAY_PORT || 19043);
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

  ok(await near('c4V', 40, 1), `${tag}: ch4 default ${await text('c4V')}`); ok(await has('c4Say', /took 46%|拿走了 46%/), `${tag}: ch4 friction ${await text('c4Say')}`); await pick('c4m', 'free'); ok(await near('c4V', 75, 1), `${tag}: ch4 free`); ok(await has('c4M', /^100%/), `${tag}: ch4 all spin kept`); await set('c4L', 0); ok(await has('c4Say', /At the equator|在赤道上/), `${tag}: ch4 equator`); ok(await has('c4V', /^0 /), `${tag}: ch4 no wind`); await pick('c4m', 'drag'); ok(await has('c4Say', /At the equator|在赤道上/), `${tag}: ch4 equator with friction`);
  await pick('c4m', 'free'); await set('c4L', 35); ok(await has('c4Say', /No storm has winds|没有哪场风暴/), `${tag}: ch4 extreme`);
  ok(await has('c6Say', /room to strengthen|余力/), `${tag}: ch6 up`); ok(await near('c6V', 73, 0.6), `${tag}: ch6 limit ${await text('c6V')}`); await set('c6W', 73); ok(await has('c6Say', /just about match|差不多相抵/), `${tag}: ch6 even`); await set('c6W', 100); ok(await has('c6Say', /cannot be kept up|撑不住/), `${tag}: ch6 down`); await set('c6S', 20); ok(await has('c6So', /^27/), `${tag}: ch6 sea stops at 27 ${await text('c6So')}`); await set('c6S', 30); ok(await near('c6V', 78, 0.6), `${tag}: ch6 warm ${await text('c6V')}`);
  ok(await has('c7Say', /Cold water has come up|凉水翻了上来/), `${tag}: ch7 cold`); await set('c7L', 100); ok(await has('c7Say', /not much|不算多/), `${tag}: ch7 mild`); await pick('c7m', 'shelf'); ok(await has('c7Say', /Even stirred|搅到底/), `${tag}: ch7 shelf`); ok(await has('c7M', /^0 /), `${tag}: ch7 nothing to stir ${await text('c7M')}`);
  ok(await near('c8R', 176, 1), `${tag}: ch8 radius ${await text('c8R')}`); const r0 = await text('c8R'), x0 = await text('c8X'); await set('c8W', 500); ok((await text('c8R')) === r0 && (await text('c8X')) !== x0, `${tag}: ch8 wind reach does not change the cone`); await click('c8Again'); ok(await has('c8A', /\d/), `${tag}: ch8 again`); await set('c8W', 50); await set('c8H', 7); ok(await has('c8Say', /only because the circle happens to be larger|圆碰巧比它大/), `${tag}: ch8 small storm`); await pick('c8m', 'b'); ok(await has('c8Say', /hold 90%|装九成/), `${tag}: ch8 ninety`); ok(await near('c8R', 536, 1), `${tag}: ch8 enlarged ${await text('c8R')}`);
  ok(await near('c9A', 1.3, 0.01), `${tag}: ch9 default ${await text('c9A')}`); ok(await has('c9Say', /wind does more|风推起的水更多/), `${tag}: ch9 push`); await set('c9D', 100); ok(await has('c9Say', /Low pressure adds more|反而更多/), `${tag}: ch9 lift`); await set('c9P', 30); ok(await has('c9Say', /about the same|差不多/), `${tag}: ch9 even ${await text('c9Say')}`); await set('c9D', 5); await set('c9W', 70); await set('c9L', 300); ok(await has('c9Say', /higher than Katrina|卡特里娜/), `${tag}: ch9 extreme`);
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
