'use strict';
// Browser smoke test for "Why Performance Reviews Go Wrong".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node society/work/why-performance-ratings-go-wrong/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18998) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/society/work/why-performance-ratings-go-wrong/';
const PORT = Number(process.env.ESSAY_PORT || 18998);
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

// smooth scrolling takes up to a second and a canvas draws only on screen: wait until it stands still, is in view and has ink
async function inView(page, sel) {
  await page.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel);
  await page.waitForFunction(s => { const c = document.querySelector(s), b = c.getBoundingClientRect(), still = Math.abs(b.top - (c.__top == null ? 1e9 : c.__top)) < 0.5; c.__top = b.top; if (!still || b.bottom < 0 || b.top > innerHeight) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, sel, { timeout: 5000, polling: 120 });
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

  // expected values are pinned in tests/models.cjs or worked by hand
  const has = async (id, v, m) => { const got = await text(id); ok(got.includes(v), `${tag}: ${m}: ${id} = "${got}", expected ${v}`); };
  await has('c1Gap', '0.9', 'ch1 default'); await has('c1Raw', '75%', 'ch1 raw'); await has('c1Cen', '76%', 'ch1 levelled'); await set('c1L', 1.2); await has('c1Raw', '70%', 'ch1 strict and lenient'); await set('c1L', 0.8); await set('c1T', 1); await has('c1Raw', '79%', 'ch1 real gaps'); await has('c1Cen', '68%', 'ch1 real gaps levelled'); await pick('c1V', 'cen'); await click('c1New'); await set('c1T', 0.3);
  await has('c3Agree', '0.52', 'ch3 default'); await has('c3Right', '76%', 'ch3 one rater'); await set('c3K', 3); await has('c3Rel', '0.76', 'ch3 three raters'); await has('c3Right', '84%', 'ch3 three raters'); await set('c3K', 1); await click('c3E'); await has('c3Right', '80%', 'ch3 0.65'); await click('c3A'); await has('c3Right', '65%', 'ch3 0.21'); await click('c3D'); await click('c3C'); await has('c3Agree', '0.65', 'ch3 levelled raters'); await click('c3C'); await click('c3New');
  await has('c5Top5', '20%', 'ch5 default'); await set('c5K', 12); await has('c5Top5', '8%', 'ch5 monthly'); await pick('c5S', 'jackpot'); await has('c5Top5', '13%', 'ch5 jackpots monthly'); await set('c5K', 1); await has('c5Top5', '26%', 'ch5 one jackpot'); await pick('c5S', 'steady'); await has('c5Top5', '7%', 'ch5 steady'); await pick('c5S', 'wins');
  await has('c6Hit', '47%', 'ch6 default'); await has('c6None', '35%', 'ch6 empty teams'); await set('c6N', 50); await has('c6Hit', '55%', 'ch6 large teams'); await set('c6N', 10); await set('c6T', 0.4); await has('c6Hit', '32%', 'ch6 unequal teams'); await has('c6Above', '17%', 'ch6 above average'); await set('c6T', 0); await click('c6New');
  await has('c7One', '+0.13', 'ch7 default'); await has('c7Five', '+0.36', 'ch7 five years'); await has('c7Last', '+0.54', 'ch7 twenty years'); await has('c7Wrong', '43%', 'ch7 mistakes'); await has('c7Net', '+0.49', 'ch7 net'); await set('c7M', -0.3); await has('c7Net', '+0.19', 'ch7 less effort'); await has('c7Say', '5', 'ch7 break-even'); await set('c7M', -0.6); await has('c7Net', '\u22120.11', 'ch7 much less effort'); await set('c7M', 0); await set('c7F', 0); await has('c7Last', '0.00', 'ch7 nobody'); await set('c7F', 0.1);
  await has('c9Best', '\u22128.5', 'ch9 default'); await has('c9Worst', '+13.7', 'ch9 worst'); await set('c9C', 0.7); await has('c9Best', '+1.6', 'ch9 mostly carried'); await set('c9C', 1); await has('c9Best', '+10.7', 'ch9 carried'); await has('c9Worst', '\u22125.1', 'ch9 carried, worst'); await set('c9C', 0);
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
      if (process.env.SHOTS) for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.dia, figure.lab')].map(e => e.id))) { if (id.startsWith('lab')) { await inView(page, `#${id} canvas`); } await page.locator('#' + id).screenshot({ path: path.join(process.env.SHOTS, `${tag.replace(/\W+/g, '-')}-${id}.png`) }); }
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
