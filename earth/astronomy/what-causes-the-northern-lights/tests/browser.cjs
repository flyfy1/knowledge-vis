'use strict';
// Browser smoke test for "What Causes the Northern Lights?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/astronomy/what-causes-the-northern-lights/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19028) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/astronomy/what-causes-the-northern-lights/';
const PORT = Number(process.env.ESSAY_PORT || 19028);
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

  ok(await near('c2G', 115, 1), `${tag}: ch2 green ${await text('c2G')}`); ok(await has('c2Say', /common case|最常见/), `${tag}: ch2 mid`); await set('c2E', -1); ok(await has('c2Say', /Slow electrons|慢电子/), `${tag}: ch2 slow`); ok(await near('c2R', 307, 3), `${tag}: ch2 red`); await set('c2E', 1.48); ok(await has('c2Say', /purple hem|紫边/), `${tag}: ch2 fast`);
  ok(await has('c4Say', /turns back|往回走/), `${tag}: ch4 back`); ok(await has('c4C', /^0\.10%/), `${tag}: ch4 share ${await text('c4C')}`); await set('c4V', 5); ok(await has('c4Say', /With|Now it hits|撞进大气/), `${tag}: ch4 help`); ok(await has('c4C', /^0\.60%/), `${tag}: ch4 share with push`); await set('c4V', 0); await set('c4P', 0.2); ok(await has('c4Say', /mirror cannot|没来得及/), `${tag}: ch4 hit`);
  ok(await has('c5W', /^2\.7/), `${tag}: ch5 gap ${await text('c5W')}`); await set('c5S', 15); ok(await has('c5W', /^2\.7/), `${tag}: ch5 same gap`); await set('c5S', -5); ok(await has('c5Say', /points north|朝北/), `${tag}: ch5 north`); await set('c5S', 5); await pick('c5m', 'gusty'); ok(await has('c5Say', /uneven|就乱了/), `${tag}: ch5 gusty`); await click('c5Again'); ok(await has('c5N', /\d/), `${tag}: ch5 again`);
  const city = v => page.evaluate(v => { const e = document.getElementById('c6City'); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
  ok(await has('c6Say', /clears the horizon|露出来/), `${tag}: ch6 Mohe Kp 5 ${await text('c6Say')}`); await city('beijing'); await set('c6K', 9); ok(await has('c6Say', /Only the higher red|只剩更高的红光/), `${tag}: ch6 Beijing Kp 9`); await set('c6K', 3); ok(await has('c6Say', /nothing to see|什么也看不到/), `${tag}: ch6 none`); await city('shanghai'); ok(await has('c6N', /^— \/ —$/), `${tag}: ch6 never ${await text('c6N')}`); await city('tromso'); ok(await has('c6Say', /already covers|盖到/), `${tag}: ch6 over`);
  ok(await has('c7H', /^51|^52/), `${tag}: ch7 ${await text('c7H')}`); await set('c7V', 3000); ok(await has('c7H', /^22/), `${tag}: ch7 fast`); await pick('c7m', 'clear'); await set('c7W', 500); ok(await has('c7H', /^17/), `${tag}: ch7 cleared ${await text('c7H')}`); await set('c7V', 400); ok(await has('c7Say', /pushed along|推着加速/), `${tag}: ch7 slow`);
  ok(await has('c8Say', /14/), `${tag}: ch8 default ${await text('c8I')}`); await set('c8G', 4); ok(await has('c8Say', /Over 50 A|超过 50 安/), `${tag}: ch8 high`); await set('c8B', 1); await set('c8G', 1); ok(await has('c8Say', /hardly|不在乎/), `${tag}: ch8 low`);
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
