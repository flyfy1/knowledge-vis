'use strict';
// Browser smoke test for "What Keeps Us Going".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/motivation/what-keeps-us-going/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18988) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/psychology/motivation/what-keeps-us-going/';
const PORT = Number(process.env.ESSAY_PORT || 18988);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 480000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, still) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: still ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  ok((await page.title()).length > 10 && (await page.locator('#dg-spectrum').count()) === 1, `${lang}@${width}: serves this page`);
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

  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m} (${id} = ${v}, expected ${s})`); };
  await has('c2T', '6.3', 'ch2 best time'); await set('c2Rate', 1); await has('c2T', '3.2', 'ch2 richer surroundings'); await set('c2Rate', 0.25);
  await has('c3Fin', '64%', 'ch3 one deadline'); await set('c3Parts', 3); await has('c3Fin', '100%', 'ch3 three parts'); await set('c3Real', 0); await has('c3Fin', '64%', 'ch3 unfelt');
  await set('c3Real', 0.3); await pick('c3rule', 'strict'); await has('c3Fin', '44%', 'ch3 half-felt and strict'); await pick('c3rule', 'soft'); await set('c3Real', 1); await set('c3Parts', 1);
  await has('c4Time', '156', 'ch4 no split'); await set('c4K', 3); await has('c4Time', '105', 'ch4 four stretches'); await set('c4K', 7); await has('c4Time', '110', 'ch4 sixteen'); await set('c4K', 0);
  await has('c6Later', '0.03', 'ch6 default'); await has('c6Fit', '1 / 3', 'ch6 three days is too fast'); await has('c6Least', '58', 'ch6 shortest half-life'); await set('c6Half', 7); await has('c6Fit', '3 / 3', 'ch6 slow recovery fits'); await set('c6Drop', 0.6); await has('c6Least', '—', 'ch6 start outside'); await set('c6Drop', 0.4); await set('c6Half', 2);
  await has('c7Lift', '6.4', 'ch7 default gain'); await set('c7Goal', 20); await has('c7Drop', '85%', 'ch7 too high'); await set('c7Goal', 11);
  // every chart must actually draw: scroll to it and poll for up to 5 s
  for (const id of ['c2Cv', 'c3Cv', 'c4Cv', 'c6Cv', 'c7Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drew = await page.waitForFunction(i => { const c = document.getElementById(i), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let p = 3; p < d.length; p += 4) if (d[p]) k++; return k > 500; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drew, `${tag}: ${id} drew`);
    if (process.env.SHOTS) await page.locator('#lab' + id[1]).screenshot({ path: `${process.env.SHOTS}/${tag}-lab${id[1]}.png` });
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
      if (e.tagName === 'text' && !e.textContent.trim()) out.svgOut.push('empty label');
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    document.querySelectorAll('figure.dia svg').forEach(s => {
      const f = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].map(e => [e, e.getBoundingClientRect(), Number(e.getAttribute('font-size')) * f.width / s.viewBox.baseVal.width]);
      T.forEach(([e, b, px], i) => {
        if (b.left < f.left - 1 || b.right > f.right + 1) out.svgOut.push('leaves svg: ' + e.textContent);
        if (px < 11) out.svgOut.push('small label ' + px.toFixed(1) + ': ' + e.textContent);
        T.slice(i + 1).forEach(([g, c]) => { if (Math.min(b.right, c.right) - Math.max(b.left, c.left) > 1 && Math.min(b.bottom, c.bottom) - Math.max(b.top, c.top) > 3) out.svgOut.push('overlap: ' + e.textContent + ' / ' + g.textContent); });
      });
    });
    document.querySelectorAll('.ctl label').forEach(l => { const r = l.getBoundingClientRect(); [...l.children].forEach(k => { const b = k.getBoundingClientRect(); if (b.width > 1 && (b.right > r.right + 2 || b.left < r.left - 2)) out.svgOut.push('control spills: ' + l.textContent.slice(0, 20)); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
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
    for (const [w, lang, still] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', true], [390, 'en', true]]) {
      const tag = `${lang}@${w}${still ? '-still' : ''}`;
      const page = await open(browser, base, w, lang, still);
      await sweep(page, tag, lang);
      await drive(page, tag);
      await scrollAll(page);
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${tag}.png`, fullPage: true });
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
