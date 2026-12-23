'use strict';
// Browser smoke test for "Can Arguments Predict Divorce?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/social/what-couples-arguments-predict/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18996) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/psychology/social/what-couples-arguments-predict/';
const PORT = Number(process.env.ESSAY_PORT || 18996);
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
  // expected values are pinned in tests/models.cjs or worked by hand
  const has = async (id, v, m) => { const got = await text(id); ok(got.includes(v), `${tag}: ${m}: ${id} = "${got}", expected ${v}`); };
  await has('c3Old', '78%', 'ch3 default'); await has('c3New', '53%', 'ch3 new couples'); await has('c3None', '70%', 'ch3 all stay'); await has('c3Pnew', '30%', 'ch3 base rate'); await set('c3P', 40); await settle(); await has('c3Old', '94%', 'ch3 forty'); await has('c3New', '53%', 'ch3 forty, new'); await set('c3P', 90); await settle(); await has('c3Po', '45', 'ch3 cap'); await click('c3Size'); await has('c3Old', '90%', 'ch3 2001'); await has('c3New', '66%', 'ch3 2001 new'); await has('c3Pnew', '26%', 'ch3 2001 flagged'); await click('c3Zero'); await has('c3Old', '78%', 'ch3 back'); const strip = () => page.evaluate(() => document.getElementById('c3Cv').toDataURL()); await page.evaluate(() => document.getElementById('c3Cv').scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(800); const was = await strip(); await click('c3Draw'); ok(await page.waitForFunction(o => document.getElementById('c3Cv').toDataURL() !== o, was, { timeout: 5000 }).then(() => true, () => false), tag + ': ch3 another set of couples redraws the strips'); await has('c3Old', '78%', 'ch3 averages do not move with the draw');
  await has('c4Ppv', '63%', 'ch4 default'); await has('c4None', '84%', 'ch4 all stay'); await click('c4Eight'); await has('c4Ppv', '43%', 'ch4 Slate'); await page.evaluate(() => document.querySelector('#lab4 .btns button:last-child').click()); await has('c4Ppv', '21%', 'ch4 2001'); await click('c4Nine'); await set('c4B', 0.02); await has('c4Ppv', '16%', 'ch4 rare'); await set('c4B', 0.16);
  await has('c6Corr', '\u22120.25', 'ch6 one visit'); for (const [m, w] of [['hToS', 'hToS'], ['sToH', 'sToH'], ['third', 'third'], ['both', 'both']]) { await pick('c6M', m); await has('c6Corr', '\u22120.25', 'ch6 ' + w); } await has('c6Hs', '53%', 'ch6 both'); await set('c6N', 100); await settle(); await has('c6Hs', '18%', 'ch6 small study'); await set('c6N', 430); await settle();
  await has('c7All', '70%', 'ch7 default'); await has('c7B', '38%', 'ch7 B topics'); await pick('c7S', 'a'); await has('c7All', '48%', 'ch7 other direction'); await has('c7B', '16%', 'ch7 other direction, B'); await pick('c7S', 'both'); await has('c7All', '55%', 'ch7 both directions'); await pick('c7S', 'b'); await set('c7Q', 0.5); await set('c7V', 0); await has('c7All', '50%', 'ch7 fair'); await has('c7B', '16%', 'ch7 fair B'); await set('c7L', 1); await has('c7B', '50%', 'ch7 lean'); await set('c7L', 0); await set('c7Q', 0.7); await set('c7V', 0.33);
  await has('c9Beats', '54%', 'ch9 default'); await has('c9After', '42', 'ch9 after'); await pick('c9T', 'our'); await has('c9Beats', '69%', 'ch9 online'); await set('c9D', 0); await has('c9Beats', '50%', 'ch9 nothing'); ok(await page.evaluate(() => document.querySelector('input[name=c9T]:checked').value === 'own'), tag + ': ch9 slider selects "own"'); await pick('c9T', 'shm'); await has('c9Beats', '54%', 'ch9 back');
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
