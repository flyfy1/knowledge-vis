'use strict';
// Browser smoke test for "How Did the Solar System Form?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/astronomy/how-the-solar-system-formed/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19017) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/astronomy/how-the-solar-system-formed/';
const PORT = Number(process.env.ESSAY_PORT || 19017);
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

  ok(await has('c2E', /1,200/), `${tag}: ch2 edge ${await text('c2E')}`); await set('c2S', 1); ok(await has('c2Say', /Flat|压扁了/), `${tag}: ch2 flat`); await set('c2B', 0); ok(await has('c2Say', /No disc|没有盘/), `${tag}: ch2 no spin`); await set('c2B', 0.04);
  ok(await has('c3T', /^27[89] K/), `${tag}: ch3 1 au ${await text('c3T')}`); ok(await has('c3S', /^2\.7/), `${tag}: ch3 snow line ${await text('c3S')}`); await set('c3R', 1); ok(await has('c3Say', /big cores|大的核心/), `${tag}: ch3 ice`); await set('c3R', -1.2); await set('c3M', -7); ok(await has('c3Say', /even rock|连岩石/), `${tag}: ch3 rock vapour`); await set('c3L', 2.3); await set('c3M', -9); ok(await has('c3S', /^38/), `${tag}: ch3 bright star ${await text('c3S')}`); await set('c3L', 0); await set('c3R', 0);
  ok(await has('c4T', /^150/), `${tag}: ch4 40 cm ${await text('c4T')}`); ok(await has('c4Say', /Danger|危险/), `${tag}: ch4 danger`); await set('c4S', 4); ok(await has('c4Say', /safe|安全/), `${tag}: ch4 mountain`); await set('c4S', -6); ok(await has('c4Say', /Too small|太小/), `${tag}: ch4 dust`); await set('c4S', -0.4); const alone = await text('c4T'); await set('c4E', 10); ok((await text('c4T')) !== alone, `${tag}: ch4 crowd`);
  ok(await has('c5N', /^3\.[2-6]$/), `${tag}: ch5 ${await text('c5N')} planets`); const before = await text('c5M1'), n0 = await text('c5N'); await click('c5Again'); ok(await has('c5N', /^3\./), `${tag}: ch5 next batch ${n0} ${before}`); for (const s of [0.3, 3]) { await set('c5S', s); ok(await has('c5Say', /luck fills|细节靠运气/), `${tag}: ch5 material ${s} is not explained by the orbits`); } await set('c5S', 1); await set('c5E', 0.4); ok(await has('c5Say', /few large|少而大/), `${tag}: ch5 few`); await set('c5E', 0.1); ok(await has('c5Say', /many small|多而小/), `${tag}: ch5 many`);
  ok(await has('c6Say', /Not stretched|不够扁/), `${tag}: ch6 default low`); await set('c6A', 25.2); ok(await has('c6Say', /A match|对上了/), `${tag}: ch6 match`); await set('c6A', 21); ok(await has('c6Say', /Too stretched|太扁/), `${tag}: ch6 high`); await set('c6S', 0.5); ok(await has('c6Say', /on the way|还在路上/), `${tag}: ch6 on the way`);
  ok(await has('c8Say', /too flat|太平/), `${tag}: ch8 default`); await set('c8T', 4.52); ok(await has('c8Say', /every point|所有的点/), `${tag}: ch8 fit`); await pick('c8h', 'old'); await set('c8T', 4.58); ok(await has('c8Say', /every point|所有的点/), `${tag}: ch8 1956`); await set('c8T', 5.5); ok(await has('c8Say', /too steep|太陡/), `${tag}: ch8 old`);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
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
