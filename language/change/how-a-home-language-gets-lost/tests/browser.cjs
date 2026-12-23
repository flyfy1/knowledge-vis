'use strict';
// Browser smoke test for "Can You Forget Your Native Language?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node language/change/how-a-home-language-gets-lost/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19001) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/language/change/how-a-home-language-gets-lost/';
const PORT = Number(process.env.ESSAY_PORT || 19001);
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

async function open(browser, base, width, lang, reduced) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reduced ? 'reduce' : 'no-preference' });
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

async function drawn(page) {
  for (const id of await page.evaluate(() => [...document.querySelectorAll('canvas.cv')].map(c => c.id))) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center' }), id);
    const seen = await page.waitForFunction(i => { const c = document.getElementById(i), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).catch(() => null);
    if (!seen) return false;
  }
  return true;
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  const settle = () => page.waitForTimeout(200);
  // expected values are worked by hand or pinned in tests/models.cjs
  const has = async (id, v, m) => { const got = await text(id); ok(got.includes(v), `${tag}: ${m}: ${id} = "${got}", expected ${v}`); };
  await has('c3After', '64%', 'ch3 default'); await has('c3Sch', '28%', 'ch3 school'); await set('c3P', 0.5); await has('c3After', '32%', 'ch3 half'); await set('c3O', 3); await has('c3After', '24%', 'ch3 low'); await set('c3S', 6); await has('c3So', '6', 'ch3 age'); await set('c3P', 1);
  const strip = () => page.evaluate(() => document.getElementById('c5Cv').toDataURL()); await page.evaluate(() => document.getElementById('c5Cv').scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(800); const was = await strip(); await has('c5Range', '11% \u2013 43%', 'ch5 default'); await click('c5Draw'); ok(await page.waitForFunction(o => document.getElementById('c5Cv').toDataURL() !== o, was, { timeout: 5000 }).then(() => true, () => false), tag + ': ch5 another group redraws'); await has('c5Range', '11% \u2013 43%', 'ch5 the band does not move with the draw'); await set('c5W', 0.01); await settle(); await has('c5Range', '26% \u2013 34%', 'ch5 cliff'); await set('c5W', 0.15); await settle(); await pick('c5Q', 'match'); await has('c5Range', '41% \u2013 73%', 'ch5 other question'); await pick('c5Q', 'use');
  await has('c6Pair', '49%', 'ch6 pair'); await has('c6Group', '24%', 'ch6 four'); await has('c6Relaxed', '66%', 'ch6 understanding'); await set('c6H', 0); await has('c6Relaxed', '24%', 'ch6 nobody only understands'); await set('c6C', 0.5); await has('c6Group', '47%', 'ch6 together'); await set('c6H', 0.9); await has('c6Ho', '30%', 'ch6 shares cannot pass 100%');
  await has('c7Grand', '62%', 'ch7 default'); await has('c7Great', '49%', 'ch7 great-grandchildren'); await click('c7Half'); await has('c7Grand', '33%', 'ch7 half outside'); await click('c7W4'); await has('c7Child', '85%', 'ch7 age 4'); await click('c7Full'); await has('c7Ao', '100%', 'ch7 always passed on'); await click('c7W3'); await has('c7Child', '79%', 'ch7 back');
  await has('c9Now', '6%', 'ch9 forecast'); await has('c9Real', '17.8%', 'ch9 census'); ok(await page.evaluate(() => document.getElementById('c9K').disabled), tag + ': ch9 similarity is off for one language'); await set('c9S', 0.55); await settle(); await has('c9Now', '79%', 'ch9 high status'); await set('c9S', 0.43); await settle(); const e1 = await text('c9End'); await pick('c9M', 'three'); await has('c9Now', '43%', 'ch9 both'); ok(await text('c9End') === e1, tag + ': ch9 still lost at 0.6'); await set('c9K', 0.8); await settle(); await has('c9Now', '71%', 'ch9 alike'); ok(await text('c9End') !== e1, tag + ': ch9 both remain at 0.8'); await pick('c9M', 'two'); await set('c9K', 0.6); await settle(); await has('c9Now', '6%', 'ch9 back');
}
const lang = tag => tag.slice(0, 2);

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    // drawn labels: at least 11 px on screen, inside their figure, and not on top of one another
    out.tiny = []; out.hit = [];
    document.querySelectorAll('figure.dia svg').forEach(svg => {
      const box = svg.getBoundingClientRect(), k = box.width / svg.viewBox.baseVal.width, T = [...svg.querySelectorAll('text')].map(e => ({ id: e.dataset.i18n || e.textContent, b: e.getBoundingClientRect(), px: parseFloat(getComputedStyle(e).fontSize) * k }));
      T.forEach((a, i) => { if (a.px < 11) out.tiny.push(a.id + ':' + a.px.toFixed(1)); if (a.b.left < box.left - 1 || a.b.right > box.right + 1 || a.b.top < box.top - 1 || a.b.bottom > box.bottom + 1) out.svgOut.push('label ' + a.id);
        T.slice(i + 1).forEach(c => { const x = Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left), y = Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top); if (x > 1 && y > 3) out.hit.push(a.id + '/' + c.id); }); });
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
  ok(r.tiny.length === 0, `${tag}: labels under 11 px ${r.tiny.join()}`);
  ok(r.hit.length === 0, `${tag}: labels overlap ${r.hit.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const own = await (await fetch(base + REL + 'content.en.md')).text().catch(() => '');
    if (own !== fs.readFileSync(path.join(__dirname, '..', 'content.en.md'), 'utf8')) throw new Error(`port ${PORT} is not serving this essay`);
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', true], [1280, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, reduced);
      await sweep(page, tag, lang);
      if (process.env.SHOTS) for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.dia, figure.lab')].map(e => e.id))) { if (id.startsWith('lab')) { await page.locator('#' + id).scrollIntoViewIfNeeded(); await page.waitForTimeout(700); } await page.locator('#' + id).screenshot({ path: path.join(process.env.SHOTS, `${tag.replace(/\W+/g, '-')}-${id}.png`) }); }
      await drive(page, tag);
      await scrollAll(page);
      ok(await drawn(page), `${tag}: a canvas is blank`);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (process.env.TIMING) console.error(tag, Math.round(process.uptime()) + " s");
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
