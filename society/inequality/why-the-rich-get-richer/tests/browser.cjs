'use strict';
// Browser smoke test for "Wealth Inequality and the Gini Coefficient".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node society/inequality/why-the-rich-get-richer/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18969) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/society/inequality/why-the-rich-get-richer/';
const PORT = Number(process.env.ESSAY_PORT || 18969);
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

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  // expected values are pinned in tests/models.cjs or worked by hand
  const has = async (id, v, m) => { const got = await text(id); ok(got.includes(v), `${tag}: ${m}: ${id} = "${got}", expected ${v}`); };
  const choose = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  await has('c2G', '0.480', 'ch2 street'); await click('c2X2'); await has('c2G', '0.480', 'ch2 doubled'); await click('c2Ex'); await click('c2Add'); await has('c2G', '0.240', 'ch2 plus 10'); await click('c2Eq'); await has('c2G', '0.000', 'ch2 equal'); await click('c2One'); await has('c2G', '0.800', 'ch2 one'); await has('c2T', '100%', 'ch2 share');
  for (const i of [1, 2, 3, 4, 5]) await set('c2V' + i, ''); await has('c2G', '–', 'ch2 empty'); await set('c2V1', 1); await set('c2V2', 3); await set('c2V3', -4); await has('c2G', '0.700', 'ch2 typed 1, 3 and a negative'); await click('c2Ex');
  await has('c3G', '41.8 / 29.3', 'ch3 default'); await has('c3M', '40.8', 'ch3 own'); await choose('c3B', 'IND'); await has('c3G', '41.8 / 23.0', 'ch3 India'); await has('c3Say', lang(tag) === 'zh' ? '口径不同' : 'definitions differ', 'ch3 warning'); await choose('c3B', 'USA'); await has('c3T', '31%', 'ch3 one country'); await choose('c3B', 'SWE');
  await has('c5G', '0.83', 'ch5 default'); await has('c5Bel', '78', 'ch5 below'); await click('c5New'); await has('c5G', '0.84', 'ch5 new luck'); await set('c5T', 0); await has('c5G', '0.00', 'ch5 start'); await set('c5T', 300); await set('c5C', 0.05); await has('c5G', '0.25', 'ch5 levy'); await set('c5C', 0);
  await has('c6Top', '27%', 'ch6 default'); await has('c6H', '69', 'ch6 half'); await set('c6R', 0.055); await has('c6Top', '45%', 'ch6 near the edge'); await set('c6R', 0.05); await set('c6S', 0.1); await has('c6Top', '7%', 'ch6 less luck'); await set('c6S', 0.2); await set('c6R', 0.06); await has('c6K', '0.0%', 'ch6 no pull'); await set('c6R', 0.08);
  await has('c7G', '0.260', 'ch7 random'); await set('c7S', 1); await has('c7G', '0.352', 'ch7 alike'); await has('c7X', '+35%', 'ch7 against random'); await set('c7S', -1); await has('c7G', '0.111', 'ch7 opposites'); await set('c7S', 0.5); await has('c7G', '0.309', 'ch7 half');
  await has('c8T', '7.5%', 'ch8 bottom to top'); await has('c8F', '4', 'ch8 fade'); await pick('c8from', 4); await has('c8T', '36.5%', 'ch8 top to top'); await has('c8B', '10.9%', 'ch8 top to bottom'); await set('c8N', 5); await set('c8K', 0); await has('c8T', '20.0%', 'ch8 lottery'); await set('c8K', 1.9); await set('c8N', 1); await has('c8T', '93.7%', 'ch8 sticky');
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
    out.wrap = [...document.querySelectorAll('#gtab li > span')].filter(e => e.getClientRects().length > 1 || e.getBoundingClientRect().height > 36).map(e => e.textContent);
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
  ok(r.wrap.length === 0, `${tag}: country names broken over lines ${r.wrap.join()}`);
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
      if (process.env.SHOTS) for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.dia, figure.lab, #gtab')].map(e => e.id))) await page.locator('#' + id).screenshot({ path: path.join(process.env.SHOTS, `${tag.replace(/\W+/g, '-')}-${id}.png`) });
      await drive(page, tag);
      await scrollAll(page);
      ok(await page.evaluate(() => [...document.querySelectorAll('canvas.cv')].every(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; })), `${tag}: a canvas is blank`);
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
