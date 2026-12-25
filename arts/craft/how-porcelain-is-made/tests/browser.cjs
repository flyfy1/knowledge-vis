'use strict';
// Browser smoke test for "How Is Porcelain Made?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/craft/how-porcelain-is-made/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19098) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/arts/craft/how-porcelain-is-made/';
const PORT = Number(process.env.ESSAY_PORT || 19098);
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

  await has('c4W', '3.5 ', 'ch4 half way through'); await has('c4N', '96.5', 'ch4 what is left'); for (const [T, z, e] of [[100, '撑裂', 'burst'], [300, '化成泥', 'turn to mud'], [850, '粉笔', 'chalk'], [1100, '拉', 'pulls'], [1300, '针', 'needles'], [1440, '变形', 'sag']]) { await set('c4T', T); await has('c4Say', zh ? z : e, 'ch4 at ' + T); }
  await set('c4T', 1300); await set('c4K', 100); await has('c4N', '86.0', 'ch4 pure kaolinite'); await has('c4L', '85.0', 'ch4 length'); await shot('lab4', 'x4'); await set('c4K', 0); await has('c4N', '100.0', 'ch4 no kaolinite');

  await has('c6V', '32', 'ch6 12% of length'); await has('c6M', '28.4', 'ch6 size to make'); await pick('c6w', 'hard'); await has('c6V', '37', 'ch6 hard porcelain'); await has('c6T', '20.5', 'ch6 thickness'); await shot('lab6', 'x6'); for (const v of ['earthenware', 'hotel', 'bone']) await pick('c6w', v); await pick('c6w', 'equal'); await set('c6S', 0); await has('c6Say', zh ? '不缩' : 'No shrinkage', 'ch6 zero');

  await has('c7T', '18.9', 'ch7 body A at 1 mm'); await set('c7D', 2); await has('c7T', '7.3', 'ch7 body A at 2 mm'); await pick('c7b', 'c'); await has('c7T', '1.5', 'ch7 body C at 2 mm'); await shot('lab7', 'x7'); await pick('c7b', 'b'); await set('c7D', 0.7); await has('c7T', '32.9', 'ch7 body B thin');

  await has('c8R', zh ? '开片' : 'crazes', 'ch8 default'); await set('c8G', 7.4); await has('c8Say', zh ? '再裂' : 'still crack', 'ch8 pulled'); await set('c8G', 7); await has('c8R', zh ? '正好' : 'exact', 'ch8 same'); await set('c8G', 6); await has('c8R', zh ? '受压' : 'squeezed, fits', 'ch8 pressed'); await shot('lab8', 'x8'); await set('c8G', 3); await has('c8R', zh ? '太紧' : 'too hard', 'ch8 too tight'); await set('c8B', 3); await set('c8G', 10); await shot('lab8', 'y8');

  await has('c9C', zh ? '黄' : 'yellow', 'ch9 iron in air'); await has('c9F', zh ? '赤' : 'hematite', 'ch9 hematite'); await set('c9A', 7); await has('c9C', zh ? '青绿' : 'bluish', 'ch9 celadon'); await shot('lab9', 'x9'); await set('c9A', 3); await has('c9C', zh ? '两可' : 'either', 'ch9 between'); await pick('c9i', 'high'); await has('c9C', zh ? '黑' : 'black', 'ch9 much iron'); await pick('c9m', 'copper'); await set('c9A', 6); await has('c9C', zh ? '红' : 'red', 'ch9 copper red'); await has('c9F', zh ? '金属铜' : 'metal', 'ch9 copper metal'); await shot('lab9', 'y9'); await set('c9A', 0); await has('c9C', zh ? '绿' : 'green', 'ch9 copper green'); await pick('c9m', 'cobalt'); await set('c9A', 8); await has('c9C', zh ? '蓝' : 'blue', 'ch9 cobalt'); await shot('lab9', 'z9');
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
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, .tests')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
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
