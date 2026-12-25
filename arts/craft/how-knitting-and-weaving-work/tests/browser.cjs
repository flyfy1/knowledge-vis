'use strict';
// Browser smoke test for "Knitting vs Weaving".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/craft/how-knitting-and-weaving-work/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19127) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/arts/craft/how-knitting-and-weaving-work/';
const PORT = Number(process.env.ESSAY_PORT || 19127);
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

  const press = w => page.evaluate(w => document.querySelector(`#lab3 .btn[data-w="${w}"]`).click(), w);
  await has('c3K', zh ? '斜纹' : 'twill', 'ch3 starts as denim'); await has('c3F', '3', 'ch3 float'); await press('4,1,2'); await has('c3K', zh ? '缎纹' : 'satin', 'ch3 satin'); await has('c3H', '5', 'ch3 shafts'); await shot('lab3', 'satin'); await press('1,1,1'); await has('c3K', zh ? '平纹' : 'plain', 'ch3 plain'); await press('3,1,1'); await set('c3S', 0); await has('c3T', zh ? '不能' : 'no', 'ch3 falls apart'); await shot('lab3', 'loose'); await set('c3O', 5); await set('c3U', 4); await set('c3S', 2); await shot('lab3', 'nine');

  await has('c4L', '25.4', 'ch4 start'); await has('c4W', '34.7', 'ch4 width'); await set('c4A', 0); await has('c4Say', '90°', 'ch4 rest'); await set('c4Q', 0); await set('c4A', 50); await has('c4L', '+0.0', 'ch4 straight'); await shot('lab4', 'straight'); await set('c4Q', 20); await has('c4Say', '20°', 'ch4 between'); await shot('lab4', 'between'); await set('c4Q', 45); await shot('lab4', 'most');

  await has('c6E', '44', 'ch6 start'); await has('c6L', '100.0', 'ch6 yarn'); await set('c6F', 0); await has('c6E', '+0%', 'ch6 rest'); await shot('lab6', 'rest'); await set('c6F', 5); await has('c6E', '48', 'ch6 at 5 N'); await set('c6F', 10); await has('c6L', '100.0', 'ch6 yarn at 10 N'); await shot('lab6', 'x'); await pick('c6d', 'y'); await has('c6E', '19', 'ch6 lengthways'); await shot('lab6', 'y'); await set('c6F', 1); await has('c6Say', zh ? '只是在变形' : 'only changing shape', 'ch6 soft');

  await has('c7H', '2', 'ch7 two loops'); await set('c7N', 0); await has('c7Say', zh ? '下面' : 'below', 'ch7 cut'); await shot('lab7', 'cut'); await set('c7N', 3); await has('c7H', '3', 'ch7 three'); await shot('lab7', 'one'); await pick('c7w', '2'); await has('c7H', '6', 'ch7 six heads'); await has('c7A', '3', 'ch7 three arcs'); await shot('lab7', 'both'); await pick('c7k', 'woven'); await has('c7T', '0', 'ch7 woven holds'); await shot('lab7', 'woven');

  await has('c9H', '7 / 8', 'ch9 third card'); await set('c9R', 1); await has('c9H', '2 / 8', 'ch9 first card'); await click('c9Clear'); await has('c9F', '1', 'ch9 plain weave'); await shot('lab9', 'plain'); await page.evaluate(() => document.querySelectorAll('#c9Holes button')[1].click()); await has('c9H', '5 / 8', 'ch9 a hole punched'); await click('c9Reset'); await has('c9H', '2 / 8', 'ch9 boat again');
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
