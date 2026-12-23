'use strict';
// Browser smoke test for "How Accurate Are Smartwatches?".
// Usage: node tech/devices/what-a-smartwatch-can-measure/tests/browser.cjs (NODE_PATH must contain playwright)
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18992) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/tech/devices/what-a-smartwatch-can-measure/';
const PORT = Number(process.env.ESSAY_PORT || 18992);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 480000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, calm) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: calm ? 'reduce' : 'no-preference' });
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

  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m} (${id} = ${v}, expected ${s})`); };
  const check = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); if (e.checked !== v) e.click(); }, [id, v]);
  await has('c3E', '75', 'ch3 default is right'); await set('c3Sw', 2); await has('c3E', '110', 'ch3 locks on to the arm'); await check('c3Sub', true); await has('c3E', '75', 'ch3 subtraction rescues it'); await check('c3Sub', false); await set('c3Sw', 0.5);
  await has('r3E', '63', 'ch3 sitting'); await pick('r3ex', 'lock'); await has('r3E', '132', 'ch3 stairs locks on'); await pick('r3ex', 'walk'); await has('r3E', '83', 'ch3 walking'); await pick('r3ex', 'fail'); await check('r3Sub', true); await has('r3E', '68', 'ch3 subtraction fails'); await check('r3Sub', false); await pick('r3ex', 'lock');
  await has('c4S', '46', 'ch4 default'); await set('c4M', 1); await has('c4S', '98', 'ch4 one beat missed'); await check('c4F', true); await has('c4S', '46', 'ch4 filter'); await pick('c4n', '10'); await set('c4M', 3); await has('c4S', '\u2014', 'ch4 too few left'); await check('c4F', false); await pick('c4n', '60'); await set('c4M', 1);
  await has('c6W', '603', 'ch6 default'); await has('c6E', '11', 'ch6 median error'); await set('c6V', 0); await set('c6H', 0); await has('c6E', '0%', 'ch6 nobody differs'); await set('c6V', 16); await set('c6H', 10); await check('c6K', true); await has('c6E', '5%', 'ch6 watch knows VO2max'); await check('c6K', false);
  await has('c8S', '134', 'ch8 default'); await set('c8K', 0); await set('c8E', 2); await has('c8SD', '7.3', 'ch8 measures nothing and passes'); await set('c8D', 12); await has('c8SD', '12.2', 'ch8 loophole closes'); await set('c8K', 66); await set('c8E', 5); await set('c8D', 7);
  await has('c9Say', '47%', 'ch9 default'); await pick('c9pre', 'af60'); await has('c9Say', '31%', 'ch9 AFib under 60'); await pick('c9pre', 'af65'); await has('c9Say', '65%', 'ch9 AFib 65 and over'); await set('c9P', 0); await has('c9Po', '0.1', 'ch9 rare'); ok(await page.evaluate(() => !document.querySelector('input[name="c9pre"]:checked')), tag + ': ch9 own setting clears the example'); await pick('c9pre', 'bp30');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg').forEach(g => {
      const bx = [...g.querySelectorAll('text')].map(e => [e.textContent, e.getBBox()]);
      for (const [t, b] of bx) if (b.x < -1 || b.x + b.width > 361) out.svgOut.push(g.parentNode.id + ' label too wide: ' + t);
      bx.forEach(([t, a], i) => bx.slice(i + 1).forEach(([q, b]) => { const w = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), h = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y); if (w > 1 && h > 5) out.svgOut.push(g.parentNode.id + ' labels overlap: ' + t + ' / ' + q); }));
    });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      if (e.tagName === 'text' && !e.textContent.trim()) out.svgOut.push('empty label');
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
    for (const [w, lang, calm] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', true], [390, 'en', true]]) {
      const tag = `${lang}@${w}${calm ? '-calm' : ''}`;
      const page = await open(browser, base, w, lang, calm);
      if (calm) ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto'), `${tag}: smooth scrolling is off`);
      await sweep(page, tag, lang);
      await drive(page, tag);
      await scrollAll(page);
      for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.lab')].map(e => e.id))) {
        await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
        const drawn = await page.waitForFunction(i => { const c = document.querySelector('#' + i + ' canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
        ok(drawn, `${tag}: ${id} canvas is drawn`);
        if (process.env.SHOTS && !calm && w !== 390) await page.locator('#' + id).screenshot({ path: `${process.env.SHOTS}/${tag}-${id}.png` });
      }
      if (process.env.SHOTS && !calm && w === 320) for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.dia')].map(e => e.id))) await page.locator('#' + id).screenshot({ path: `${process.env.SHOTS}/${tag}-${id}.png` });
      if (process.env.SHOTS && !calm && w !== 320) { await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await page.screenshot({ path: `${process.env.SHOTS}/${tag}-top.png` }); }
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
