'use strict';
// Browser smoke test for "How Are Underwater Tunnels Built?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node engineering/tunnels/how-tunnels-are-built-underwater/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19087) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/engineering/tunnels/how-tunnels-are-built-underwater/';
const PORT = Number(process.env.ESSAY_PORT || 19087);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 240000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: width === 390 && lang === 'en' ? 'no-preference' : 'reduce' });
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

// scroll to an element, then poll (up to 5 s) until it is in view and every canvas in it has drawn something
async function show(page, id) {
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
  await page.waitForFunction(id => { const g = document.getElementById(id), b = g.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return false; const p = window.__lastTop; window.__lastTop = b.top; return p === b.top; }, id, { timeout: 5000, polling: 120 });
  const n = await page.evaluate(id => document.querySelectorAll('#' + id + ' canvas').length, id);
  for (let k = 0; k < n; k++) {
    await page.evaluate(([id, k]) => document.querySelectorAll('#' + id + ' canvas')[k].scrollIntoView({ block: 'center' }), [id, k]);
    await page.waitForFunction(([id, k]) => { const c = document.querySelectorAll('#' + id + ' canvas')[k], b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || c.width < 50) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, [id, k], { timeout: 5000, polling: 100 });
  }
}
async function scrollAll(page, tag) {
  for (const id of await page.$$eval('figure.lab, figure.dia', es => es.map(e => e.id))) { let good = true; try { await show(page, id); } catch (e) { good = false; } ok(good, `${tag}: ${id} in view and drawn`); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const is = async (id, v, m) => { const x = await text(id); ok(x.startsWith(v), `${tag}: ${m}: ${x}`); };
  const shot = async (lab, name) => { if (process.env.SHOTS && (tag === 'zh@320' || tag === 'en@390' || tag === 'en@320')) { await show(page, lab); await (await page.$('#' + lab)).screenshot({ path: `${process.env.SHOTS}/state-${tag.replace('@', '-')}-${lab}-${name}.png` }); } };
  await is('c4L', '521', 'ch4 default'); await is('c4U', '656', 'ch4 upper'); await set('c4P', 580); await shot('lab4', 'ok'); await set('c4P', 0); await shot('lab4', 'open'); await set('c4P', 1300); await set('c4H', 60); await set('c4C', 30); await set('c4D', 18); await shot('lab4', 'max'); await set('c4C', 3); await set('c4D', 6); await set('c4H', 5); await is('c4R', '27', 'ch4 thin cover'); await set('c4P', 120); await shot('lab4', 'thin');
  await is('c6O', '201', 'ch6 default'); await is('c6F', '0.0', 'ch6 no push yet'); await set('c6P', 50); await shot('lab6', 'half'); await set('c6P', 100); await is('c6F', '87', 'ch6 shut'); await shot('lab6', 'shut'); await pick('c6j', 'off'); await is('c6F', '0.0', 'ch6 gap'); await shot('lab6', 'leak'); await pick('c6j', 'on'); await pick('c6t', 's'); await set('c6D', 50); await shot('lab6', 'deep');
  await is('c7Q', '19', 'ch7 default'); await pick('c7g', 'yes'); await is('c7Q', '1.9', 'ch7 grouted'); await shot('lab7', 'grout'); await pick('c7g', 'no'); await set('c7K', 8); await set('c7H', 300); await set('c7Z', 100); await shot('lab7', 'flood'); await set('c7K', 0); await set('c7Z', 10); await set('c7H', 10); await shot('lab7', 'tight');
  await is('c8S', '20', 'ch8 default'); await set('c8X', 10); await is('c8T', tag.startsWith('zh') ? '1 : 822' : '1 in 822', 'ch8 steepest'); await shot('lab8', 'lean'); await set('c8D', 14); await set('c8V', 3); await set('c8Z', 15); await pick('c8s', 'sand'); await shot('lab8', 'max'); await set('c8Z', 50); await set('c8D', 4); await set('c8V', 0.2); await set('c8X', 60); await shot('lab8', 'min');
  await set('c9W', 3); await is('c9S', '6.9', 'ch9 narrow'); await is('c9R', '14.5', 'ch9 narrow blasted'); await shot('lab9', 'narrow'); await set('c9W', 30); await set('c9G', 8); await shot('lab9', 'wide'); await set('c9H', 150); await set('c9W', 1); await shot('lab9', 'deep');
}

async function sweep(page, tag, lang) {
  await scrollAll(page, tag);
  const r = await page.evaluate(() => {
    const out = { textHit: [], tiny: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    document.querySelectorAll('figure.dia').forEach(g => { const vb = g.querySelector('svg').getBoundingClientRect(), T = [...g.querySelectorAll('svg text')].map(e => ({ s: e.textContent, b: e.getBoundingClientRect(), f: parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 }));
      T.forEach((a, i) => { if (a.f < 11) out.tiny.push(a.s + ':' + a.f.toFixed(1)); if (a.b.left < vb.left - 1 || a.b.right > vb.right + 1) out.svgOut.push(g.id + ':' + a.s); T.slice(i + 1).forEach(c => { if (Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left) > 1 && Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top) > 3) out.textHit.push(g.id + ':' + a.s + '/' + c.s); }); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.textHit.length === 0, `${tag}: diagram labels collide ${r.textHit.join(' ; ')}`);
  ok(r.tiny.length === 0, `${tag}: diagram text under 11px ${r.tiny.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  { const own = await (await fetch(base + REL + 'models.js')).text(); if (own !== fs.readFileSync(path.join(__dirname, '..', 'models.js'), 'utf8')) throw new Error('port ' + PORT + ' serves other files'); }
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en']]) {
      const tag = `${lang}@${w}`;
      const page = await open(browser, base, w, lang);
      await sweep(page, tag, lang);
      await drive(page, tag);
      await sweep(page, tag + ' switched', lang);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (process.env.SHOTS) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await show(page, await h.getAttribute('id')); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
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
