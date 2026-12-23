'use strict';
// Browser smoke test for "How the Immune System Works".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/body/how-the-immune-system-decides/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18943) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/body/how-the-immune-system-decides/';
const PORT = Number(process.env.ESSAY_PORT || 18943);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 540000);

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
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block' });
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
  const has = async (id, want, m) => { const v = await page.evaluate(id => document.getElementById(id).textContent, id); ok(v.includes(want), `${tag}: ${m} (${id} = ${v}, expected ${want})`); };

  await has('c2Fits', '10', 'ch2 default'); await set('c2N', 5); await has('c2Miss', '37%', 'ch2 N = 100,000'); await set('c2N', 6);
  await has('c3Pr', '1,656,000', 'ch3 default'); await set('c3N', 8); await has('c3T', '10¹¹', 'ch3 eight letters'); await set('c3N', 6);
  await has('c4Pass', '41%', 'ch4 default'); await set('c4P', -4); await has('c4Left', '123', 'ch4 sticky'); await set('c4P', -5);
  await has('c5Clr', '7.3', 'ch5 default'); await set('c5N', 100); await has('c5Clr', '8.6', 'ch5 100 receptors'); await click('c5Next'); await set('c5N', 400);
  await has('c6Fo', '93', 'ch6 default'); await set('c6M', 0); await has('c6Fo', '3.7', 'ch6 no mutation'); await set('c6M', 0.3); await set('c6K', 1); await has('c6Fo', '1/', 'ch6 no selection'); await set('c6K', 0.2);
  await has('c7Sv', '96%', 'ch7 default'); await set('c7T', 2); await has('c7Sv', '2.7%', 'ch7 a day later'); await set('c7T', 1);
}

// every slider at both ends, on every lab: canvases stay painted, readouts stay finite
async function canvasSweep(page, tag) {
  const ids = await page.$$eval('figure.lab input[type=range]', es => es.map(e => e.id));
  for (const id of ids) {
    await page.evaluate(id => document.getElementById(id).closest('figure').scrollIntoView({ block: 'center' }), id);
    for (const end of ['min', 'max']) {
      const r = await page.evaluate(async ([id, end]) => {
        const e = document.getElementById(id), was = e.value, fig = e.closest('figure'), frames = () => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(f))));
        e.value = e[end]; e.dispatchEvent(new Event('input', { bubbles: true })); await frames();
        const blank = [...fig.querySelectorAll('canvas')].filter(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n < 200; }).map(c => c.id);
        const bad = [...fig.querySelectorAll('.read b, .say, output')].filter(b => !b.textContent.trim() || /NaN|Infinity|undefined|\{\w+\}/.test(b.textContent)).map(b => b.id);
        e.value = was; e.dispatchEvent(new Event('input', { bubbles: true })); await frames();
        return { blank, bad };
      }, [id, end]);
      ok(!r.blank.length && !r.bad.length, `${tag}: ${id} at ${end}: blank ${r.blank.join()} bad ${r.bad.join()}`);
    }
  }
}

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
    // SVG labels must stay inside their drawing and off each other
    document.querySelectorAll('figure.dia svg').forEach(v => { const B = v.getBoundingClientRect(), L = [...v.querySelectorAll('text')].map(t => [t.dataset.i18n, t.getBoundingClientRect()]);
      L.forEach(([k, b], i) => { if (b.left < B.left - 1 || b.right > B.right + 1) out.svgOut.push(k); L.slice(i + 1).forEach(([k2, d]) => { if (Math.min(b.right, d.right) - Math.max(b.left, d.left) > 1 && Math.min(b.bottom, d.bottom) - Math.max(b.top, d.top) > 4) out.svgOut.push(k + ' x ' + k2); }); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG label problem ${r.svgOut.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en']]) {
      const tag = `${lang}@${w}`;
      const page = await open(browser, base, w, lang);
      await sweep(page, tag, lang);
      if (process.env.SHOTS) { // figures one by one, for a look by eye
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${tag}-hero.png` });
        for (const f of await page.$$('figure.dia, figure.lab')) { const id = await f.getAttribute('id'); await f.scrollIntoViewIfNeeded(); await page.waitForTimeout(120); await f.screenshot({ path: `${process.env.SHOTS}/${tag}-${id}.png` }); }
      }
      await drive(page, tag);
      await canvasSweep(page, tag);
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
