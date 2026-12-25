'use strict';
// Browser smoke test for "Why Does Jam Set?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node food/cooking/why-jam-sets/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19119) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/food/cooking/why-jam-sets/';
const PORT = Number(process.env.ESSAY_PORT || 19119);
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

  await has('c1T', zh ? '没有' : 'no', 'ch1 opens loose'); await said('c1Say', '还没有一片', 'nothing yet reaches', 'ch1 loose'); await set('c1p', 60); await said('c1Say', '连成一片', 'joins top and bottom', 'ch1 joined'); await set('c1p', 0); await said('c1Say', '一处也没连', 'No links', 'ch1 none'); await set('c1p', 55); await click('c1new'); await click('c1new'); await set('c1p', 52);

  await said('c4Say', '普通果酱', 'ordinary jam', 'ch4 opens in the window'); await pick('c4s', '30'); await said('c4Say', '不凝', 'does not set', 'ch4 no sugar'); await pick('c4h', '2.8'); await said('c4Say', '不凝', 'does not set', 'ch4 acid does not rescue'); await pick('c4s', '64'); await pick('c4h', '3.2'); await said('c4Say', '软', 'soft', 'ch4 weak'); await pick('c4s', '58'); await said('c4Say', '说法不一', 'sources differ', 'ch4 disputed'); await pick('c4s', '72'); await said('c4Say', '偏硬', 'hard', 'ch4 hard'); await pick('c4k', 'lmno'); await said('c4Say', '没有钙', 'without calcium', 'ch4 low, no calcium'); await pick('c4k', 'lmca'); await said('c4Say', '都能凝', 'sets at every', 'ch4 low with calcium'); await pick('c4h', '2.8'); await said('c4Say', '说法不一', 'sources differ', 'ch4 low, very sour');

  await has('c5S', '50%', 'ch5 opens at 50 %'); await has('c5T', '101.9', 'ch5 temperature'); await said('c5Say', '还是糖水', 'Still syrup', 'ch5 thin'); await set('c5w', 70); await said('c5Say', '接近了', 'Getting close', 'ch5 near'); await set('c5w', 52); await said('c5Say', '最好的那一段', 'sets best', 'ch5 jam'); await has('c5U', '104.4', 'ch5 rule'); await set('c5w', 42); await said('c5Say', '过了最好', 'past the best', 'ch5 over'); await set('c5a', 3600); await has('c5R', '88.', 'ch5 water at 3,600 m'); await set('c5w', 52);

  await said('c7Say', '三杯都是汤', 'all three are liquid', 'ch7 opens hot'); await click('c7a'); await said('c7Say', '三杯都凝住了', 'all three have set', 'ch7 cold'); await click('c7b'); await said('c7Say', '琼脂还立着', 'agar still stands', 'ch7 mouth'); await click('c7c'); await has('c7G', zh ? '冻' : 'gel', 'ch7 agar at 60 °C from the cold'); await click('c7d'); await click('c7c'); await has('c7G', zh ? '汤' : 'liquid', 'ch7 agar at 60 °C from the boil'); await click('c7a'); await click('c7b');

  await said('c8Say', '成了汤', 'soup', 'ch8 opens fallen'); await set('c8h', 0); await said('c8Say', '还没开始剪', 'nothing cut yet', 'ch8 start'); await set('c8h', 2); await said('c8Say', '网还立着', 'still stands', 'ch8 holds'); await set('c8T', 80); await set('c8m', 8); await set('c8h', 24); await said('c8Say', '罐头菠萝一样', 'like canned pineapple', 'ch8 heated'); await set('c8m', 0); await pick('c8g', 'plant'); await said('c8Say', '剪不动', "can't be cut", 'ch8 agar'); await pick('c8g', 'gelatine'); await set('c8h', 5);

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
