'use strict';
// Browser smoke test for "Why Does Soda Fizz?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node food/drinks/why-soda-fizzes/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19117) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/food/drinks/why-soda-fizzes/';
const PORT = Number(process.env.ESSAY_PORT || 19117);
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

  await has('c2Rp', '2.4', 'ch2 opens cold'); await said('c2Say', '2.4 倍', '2.4 times', 'ch2 push'); await set('c2t', 20); await has('c2Rp', '3.8', 'ch2 warm'); await set('c2v', 0.5); await said('c2Say', '没有外面的空气压力大', 'less than the pressure of the air', 'ch2 quiet'); await set('c2v', 0); await said('c2Say', '没有加气', 'No gas was added', 'ch2 none'); await set('c2v', 4.5); await set('c2t', 30);

  await said('c4Say', '活不下来', 'It dies', 'ch4 opens with a bubble too small'); await set('c4t', 25); await said('c4Say', '会长大', 'It grows', 'ch4 warm'); await set('c4r', 0.3); await said('c4Say', '会长大', 'It grows', 'ch4 pit'); await set('c4t', 20); await set('c4c', 3); await said('c4Say', '生死线', 'Right on the line', 'ch4 edge'); await set('c4c', 1.5); await said('c4Say', '这杯没气了', 'this glass is flat', 'ch4 flat'); await said('c4Rrc', '多大都不行', 'no size', 'ch4 no radius'); await set('c4r', -1); await set('c4c', 8);

  await has('c5Rd', '0.70', 'ch5 opening'); await said('c5Say', '走了 10 厘米', 'After 10 cm', 'ch5 grow'); await set('c5h', 0); await said('c5Say', '刚离开纤维', 'just left the fibre', 'ch5 start'); await set('c5c', 2); await said('c5Say', '不会长', "doesn't grow", 'ch5 none'); await set('c5c', 8); await set('c5t', 30); await set('c5h', 30);

  await said('c6Say', '溢出来了', 'It spills over', 'ch6 spill'); await has('c6Rp', '3.8', 'ch6 pressure'); await set('c6n', 2); await said('c6Say', '慢慢冒', 'a gentle fizz', 'ch6 calm'); await has('c6Rp', '3.8', 'ch6 same pressure'); await set('c6n', 5); await set('c6w', 1); await said('c6Say', '还装得下', 'still fits', 'ch6 rise'); await said('c6Say', '只是模型里的结果', 'exists only in the model', 'ch6 says beside the lab that the trial saw no gain from waiting'); await set('c6n', 7); await set('c6w', 0);

  await has('c11Rk', '57%', 'ch11 opening'); await said('c11Say', '没那么冲了', 'weaker', 'ch11 weak'); await set('c11n', 0); await said('c11Say', '气还足', 'still lively', 'ch11 lively'); await set('c11n', 5); await said('c11Say', '一个泡也冒不出来', 'not one more bubble', 'ch11 flat'); await set('c11l', 80); await set('c11n', 6);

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
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c11Cv')), `${tag}: serves this page`);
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
