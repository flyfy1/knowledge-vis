'use strict';
// Browser smoke test for "What Colors Make Brown or Purple?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/colour/how-paint-colours-mix/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19078) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/arts/colour/how-paint-colours-mix/';
const PORT = Number(process.env.ESSAY_PORT || 19078);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 400000);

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
  const check = (id, on) => page.evaluate(([id, on]) => { const e = document.getElementById(id); e.checked = on; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, on]);

  const zh = tag.startsWith('zh'), choose = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const shot = async (id, name) => { if (!process.env.SHOT_DIR) return; const el = await page.$('#' + id); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(120); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${tag.replace(/[^a-z0-9]/gi, '-')}-${name}.png`) }); };

  await has('c1M', zh ? '绿' : 'green', 'ch1 lemon and Prussian blue'); await has('c1D', zh ? '黄' : 'yellow', 'ch1 dots stay yellow'); await has('c1K', zh ? '预测' : 'prediction', 'ch1 marks a prediction');
  await choose('c1B', 'ZincWhite'); await has('c1K', zh ? '实测' : 'measured', 'ch1 colour with white'); await set('c1S', 0); await has('c1Say', zh ? '没有区别' : 'same', 'ch1 one paint'); await choose('c1B', 'UltramarineBlue'); await choose('c1A', 'Vermillion'); await has('c1Say', zh ? '弱点' : 'weak spot', 'ch1 warns about ultramarine'); await set('c1S', 76); await set('c1T', 80); await shot('lab1', 'x1');

  await has('c3Say', zh ? '调不出' : "isn't the target", 'ch3 two paints fail for purple'); await set('c3N', 3); await has('c3E', '0.0', 'ch3 three paints reach purple'); await check('c3R', true); await has('c3E', '18.3', 'ch3 no purple without reds'); await shot('lab3', 'x3'); await check('c3R', false); await pick('c3t', 'brown'); await set('c3N', 2); await has('c3E', '4.6', 'ch3 brown from two'); await set('c3N', 1); await pick('c3t', 'pink');

  await has('c4W', zh ? '棕' : 'brown', 'ch4 bright surroundings'); await set('c4G', 30); await has('c4W', zh ? '橙' : 'orange', 'ch4 darker surroundings'); await shot('lab4', 'x4'); await set('c4G', 5); await has('c4W', zh ? '发光' : 'glowing', 'ch4 dark surroundings');

  await has('c6Q', '0.4', 'ch6 Prussian blue to 70'); await has('c6C', zh ? '蓝' : 'blue', 'ch6 one part'); for (const p of ['ChromeYellowOtero', 'UltramarineBlue', 'Vermillion']) await choose('c6P', p); await set('c6X', -1.3); await set('c6X', 1.7); await shot('lab6', 'x6'); await choose('c6P', 'ChromeYellowOtero'); await has('c6Q', zh ? '达不到' : 'never', 'ch6 lemon stays light');

  await has('c8A', '126', 'ch8 default area'); await pick('c8y', 'ChromeYellowOtero'); await pick('c8r', 'Vermillion'); await pick('c8b', 'UltramarineBlue'); await has('c8Say', zh ? '弱点' : 'weak spot', 'ch8 warns about ultramarine'); await has('c8G', '41', 'ch8 lemon lifts green'); await check('c8w', false); await shot('lab8', 'x8'); await pick('c8y', 'ChromeYellow'); await has('c8Say', zh ? '就是' : 'is', 'ch8 the comparison set'); await has('c8A', '100', 'ch8 same set'); await pick('c8r', 'Cochineal'); await has('c8A', '87', 'ch8 smaller area');

  for (const v of await page.evaluate(() => [...document.getElementById('c9P').options].map(o => o.value))) { await choose('c9P', v); await page.waitForTimeout(40); ok(Number(await text('c9M')) >= 0 && page.__errors.length === 0, `${tag}: ch9 ${v} has a measured film`); } await choose('c9P', 'EmeraldGreen'); await set('c9X', 0.6); await shot('lab9', 'x9'); await set('c9X', 2.0); await choose('c9P', 'UltramarineBlue'); await has('c9M', '33.7', 'ch9 measured difference'); await has('c9Say', zh ? '模型错了' : 'model is wrong', 'ch9 warns about ultramarine'); await choose('c9P', 'ZincWhite'); await has('c9H', '199', 'ch9 zinc white'); await choose('c9P', 'PrussianBlue'); await has('c9Say', zh ? '盖住了' : 'hides', 'ch9 Prussian blue hides');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab select, figure.lab label.chk, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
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
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中' && s !== '中文').slice(0, 5);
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
  const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c9Cv')), `${tag}: serves this page`);
      await sweep(page, tag, lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, .mixes')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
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
