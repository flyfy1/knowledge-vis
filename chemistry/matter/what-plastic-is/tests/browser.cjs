'use strict';
// Browser smoke test for "What Is Plastic Made Of".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node chemistry/matter/what-plastic-is/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19026) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/chemistry/matter/what-plastic-is/';
const PORT = Number(process.env.ESSAY_PORT || 19026);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 560000);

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
  /* only this machine */ await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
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

  /* every sentence of every lab, reached through the controls */
  const zh = tag.startsWith('zh'), says = async (id, zhRe, enRe, m) => { const v = await text(id); ok((zh ? zhRe : enRe).test(v) && !/[{}]|NaN|undefined|千克 千克|kg kg/.test(v), `${tag}: ${m}: "${v}"`); };
  await has('c2No', '1,000', 'ch2 length'); await has('c2S', '39%', 'ch2 short chains'); await has('c2W', '74%', 'ch2 weight'); await set('c2N', 1); await has('c2No', '10', 'ch2 shortest'); await click('c2Run'); await set('c2N', 3.7); await says('c2Say', /一半/, /half the average/, 'ch2 sentence');

  await has('c3No', '10,000', 'ch3 opens on bottle polyethylene'); await set('c3N', 1.5); await says('c3Say', /蜡烛/, /candle/, 'ch3 wax'); await set('c3N', 3); await has('c3M', '138', 'ch3 melting point at 1,000'); await says('c3Say', /开始打结/, /Tangling has begun/, 'ch3 middle'); await set('c3N', 4); await has('c3K', '112', 'ch3 tangles'); await says('c3Say', /牢牢缠住/, /held fast/, 'ch3 long'); await set('c3N', 5.3); await click('c3Run'); await set('c3N', 1.5);

  await says('c4Say', /冻住/, /frozen/, 'ch4 glass'); await set('c4T', 115); await says('c4Say', /正在变软/, /softening stretch/, 'ch4 edge'); await set('c4T', 130); await says('c4Say', /所以软/, /so it is soft/, 'ch4 rubber'); await check('c4X', true); await says('c4Say', /拴住/, /bridges hold/, 'ch4 net below melt'); await set('c4T', 260); await says('c4Say', /拴住/, /bridges hold/, 'ch4 net'); await check('c4X', false); await says('c4Say', /倒进模具/, /poured into a mould/, 'ch4 melt');
  await pick('c4m', 'hdpe'); await set('c4T', -125); await says('c4Say', /晶体还撑着/, /crystals still hold/, 'ch4 crystalline edge'); await set('c4T', 20); await says('c4Say', /韧而不脆/, /tough and not brittle/, 'ch4 tough'); await has('c4E', '1.4 GPa', 'ch4 HDPE'); await pick('c4m', 'pvc'); await set('c4O', 0.33); ok(/−(9|10)\b/.test(await text('c4G')), `${tag}: ch4 softened PVC ${await text('c4G')}`); await pick('c4m', 'ps'); await set('c4T', 20);

  await has('c7Hf', '58', 'ch7 bottle'); await says('c7Say', /没有着落/, /no upper limit/, 'ch7 wide'); await pick('c7k', 'hdpeLand'); await has('c7Hf', '250', 'ch7 buried'); await says('c7Say', /最快和最慢/, /fastest and slowest/, 'ch7 band'); await pick('c7k', 'petSun'); await has('c7Hf', '2.3', 'ch7 PET'); await says('c7Say', /别太当真/, /do not lean/, 'ch7 single'); await pick('c7k', 'petLand'); await says('c7Say', /没有量到变化/, /No change was measured/, 'ch7 none'); await pick('c7k', 'hdpeSea'); await pick('c7s', 'ball'); await set('c7H', 4); await pick('c7s', 'sheet'); await set('c7H', 2.7);

  await has('c10R', '9.0%', 'ch10 world'); await says('c10Say', /和不回收差不多/, /hardly better/, 'ch10 low'); await set('c10C', 0.6); await set('c10Y', 0.7); await says('c10Say', /相乘/, /multiply/, 'ch10 mid'); await set('c10C', 0.9); await set('c10Y', 0.9); await has('c10S', '4.29', 'ch10 90 % twice, as in the text'); await says('c10Say', /上限/, /limit on rounds/, 'ch10 cap'); await set('c10C', 0.85); await set('c10Y', 0.85); await set('c10N', 1); await set('c10C', 0.8); await says('c10Say', /上限/, /limit on rounds/, 'ch10 limit at middling shares'); await set('c10C', 0.85); await set('c10N', 20); await says('c10Say', /涨得很快/, /adds uses fast/, 'ch10 high'); await set('c10C', 0.15); await set('c10Y', 0.6); await set('c10N', 7);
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
  for (const id of ['c2Cv', 'c3Cv', 'c3T', 'c4Cv', 'c7Cv', 'c10Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drawn = await page.waitForFunction(i => { const c = document.getElementById(i), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 3; k < d.length; k += 16) if (d[k]) n++; return n > 200; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: canvas ${id} is empty`);
  }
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
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [390, 'zh', 'reduce'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c10Cv')), `${tag}: serves this page`);
      await sweep(page, tag, lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, #ch9, #ch12')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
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
