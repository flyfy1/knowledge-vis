'use strict';
// Browser smoke test for "Why Do Onions Make You Cry and Apples Turn Brown?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node food/cooking/why-onions-make-you-cry/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19079) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/food/cooking/why-onions-make-you-cry/';
const PORT = Number(process.env.ESSAY_PORT || 19079);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 900000);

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

  const zh = tag.startsWith('zh'), said = async (id, a, b, m) => has(id, zh ? a : b, m);

  await has('c2O', '5.9%', 'ch2 opens on 5 mm dice'); await said('c2Say', '还关着', 'still shut', 'ch2 few'); await set('c2Size', 1); await has('c2O', '27%', 'ch2 1 mm mince'); await said('c2Say', '大半', 'More than half', 'ch2 some'); await set('c2Lay', 4); await said('c2Say', '超过一半', 'more than half', 'ch2 most'); await pick('c2w', '4'); await has('c2O', '100%', 'ch2 crushed'); await said('c2Say', '几乎全部', 'Nearly every', 'ch2 all'); await pick('c2w', '3'); await set('c2Size', 4); await set('c2Lay', 3);

  await has('c4H', '0.82', 'ch4 opens on 20 µm at 10 m/s'); await said('c4Say', '由空气决定', 'up to the air', 'ch4 float'); await set('c4Dia', 7); await said('c4Say', '掉头往下', 'drops back', 'ch4 fall'); await set('c4Dia', 9); await set('c4Vel', 40); await has('c4H', '73', 'ch4 200 µm at 40 m/s'); await said('c4Say', '够得着', 'eye level', 'ch4 eye'); await set('c4Vel', 5);

  await has('c6C', '100%', 'ch6 opens in still air'); await said('c6Say', '没有风，', 'No draught', 'ch6 still'); await set('c6Wind', 0.1); await said('c6Say', '几乎等于没开', 'next to nothing', 'ch6 straight at you'); await set('c6Ang', 90); await has('c6C', '1.8%', 'ch6 sideways'); await said('c6Say', '不到', 'Less than', 'ch6 off'); await set('c6Ang', 30); await said('c6Say', '还有一部分', 'some of the gas', 'ch6 part'); await set('c6Ang', 120); await pick('c6m', 'lively');

  await has('c7D', '1.0', 'ch7 opening depth'); await set('c7Use', 8); await has('c7D', '0.52', 'ch7 four times the use'); await set('c7Oxy', 5); await said('c7Say', '四分之一', 'a quarter', 'ch7 low'); await set('c7Oxy', 83.6); await has('c7D', '1.0', 'ch7 four times the oxygen'); await said('c7Say', '四倍', 'Four times', 'ch7 rich'); await set('c7Oxy', 20.9); await set('c7Use', 2); await set('c7Film', 5); await has('c7F', '10%', 'ch7 under water'); await said('c7Say', '静水', 'still water', 'ch7 film');

  await has('c8W', '20', 'ch8 opens with 2 doses'); await said('c8Say', '只推迟', 'delays', 'ch8 vitamin C only'); await set('c8Vit', 4); await has('c8W', '40', 'ch8 twice the dose, twice the wait'); await set('c8Vit', 0); await said('c8Say', '马上', 'at once', 'ch8 none'); await set('c8Enz', 30); await said('c8Say', '只是慢了', 'runs slower', 'ch8 slow enzyme'); await set('c8Vit', 3); await has('c8W', '100', 'ch8 both'); await said('c8Say', '撑得越久', 'lasts', 'ch8 both');

  // every lab: scroll to it (smooth scrolling is on) and poll until its canvas is in view and has been drawn
  for (const id of await page.$$eval('canvas.cv', e => e.map(x => x.id))) {
    await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
    const drawn = await page.waitForFunction(id => { const c = document.getElementById(id), b = c.getBoundingClientRect(); if (b.top > innerHeight || b.bottom < 0 || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, tag + ': ' + id + ' is drawn when scrolled to');
  }
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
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
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c8Cv')), `${tag}: serves this page`);
      await sweep(page, tag, lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, #ch1, #ch11')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
      await drive(page, tag);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-switched-${i}.png`) }); }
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
