'use strict';
// Browser smoke test for "How to Read Financial Statements".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node investment/basics/how-to-read-financial-statements/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18945) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/investment/basics/how-to-read-financial-statements/';
const PORT = Number(process.env.ESSAY_PORT || 18945);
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

async function open(browser, base, width, lang, reducedMotion) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reducedMotion || 'no-preference' });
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

  const passes = async where => { const bad = await page.evaluate(() => [...document.querySelectorAll('.chk')].filter(e => !/\d/.test(e.textContent)).map(e => e.id)); ok(bad.length === 0, `${tag}: ${where}: failed check line ${bad.join()}`); };
  ok((await text('c1Say')).includes('−51.0'), `${tag}: ch1 operating cash −51.0`);
  await set('c1Credit', 80); ok((await text('c1Say')).includes('−40.0'), `${tag}: ch1 80% credit low point`); await passes('ch1');
  await set('c1Credit', 60); await set('c1Step', 5); await click('c1Next'); ok((await text('c1Stepo')).startsWith('6'), `${tag}: ch1 next button`);
  ok(await page.evaluate(() => document.querySelectorAll('.stm .hit').length >= 3), `${tag}: ch1 changed lines light up`); await set('c1Step', 10);
  ok((await text('c5Ni')) === '−30.0', `${tag}: ch5 default`); await pick('c5rec', 'up'); await set('c5Life', 10);
  ok((await text('c5Ni')) === '58.0' && (await text('c5Cash')) === '−50.0' && (await text('c5Tot')) === '120.0', `${tag}: ch5 profit moves, cash does not`); await passes('ch5'); await pick('c5rec', 'spread'); await set('c5Life', 3);
  ok((await text('c6Star')) === '16.7%', `${tag}: ch6 limit`); await click('c6Super'); ok((await text('c6Ccc')).startsWith('−35'), `${tag}: ch6 supermarket`); await passes('ch6'); await click('c6Whole');
  for (const [b, v] of [['c7Shop', '6.7%'], ['c7Brand', '10.5%'], ['c7Grid', '−1.0%']]) { await set('c7Hit', 5); await click(b); ok((await text('c7Roe')) === v, `${tag}: ch7 ${b} bad year ${await text('c7Roe')}`); }
  await passes('ch7'); await set('c7Hit', 0);
  ok((await text('c8Eps')) === '1.723', `${tag}: ch8 default`); await set('c8Spend', 40); await set('c8Sbc', 40); ok((await text('c8Sh')) === '100.00', `${tag}: ch8 count flat`); await passes('ch8'); await set('c8Sbc', 0);
  // small buybacks just off the assumed value of 25 must still be told apart
  const say = {}; await set('c8Spend', 10); for (const p of [24, 25, 26]) { await set('c8Price', p); say[p] = await text('c8Say'); }
  ok(/[+]0\.0[1-9]%/.test(say[24]) && /−0\.0[1-9]%/.test(say[26]) && new Set(Object.values(say).map(s => s.replace(/[\d.+−%]/g, ''))).size === 3, `${tag}: ch8 small buybacks ${JSON.stringify(say)}`);
  await set('c8Price', 40); await set('c8Spend', 100);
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
    out.tiny = []; out.hitText = []; out.spill = [];
    document.querySelectorAll('figure.dia svg').forEach(svg => {
      const vb = svg.viewBox.baseVal, ts = [...svg.querySelectorAll('text')].map(e => [e, e.getBBox()]);
      ts.forEach(([e, b], i) => {
        if (b.x < 0 || b.y < 0 || b.x + b.width > vb.width || b.y + b.height > vb.height) out.spill.push(e.textContent);
        if (parseFloat(e.getAttribute('font-size')) * 288 / 360 < 11) out.tiny.push(e.textContent);
        ts.slice(i + 1).forEach(([f, c]) => { if (Math.min(b.x + b.width, c.x + c.width) - Math.max(b.x, c.x) > 1 && Math.min(b.y + b.height, c.y + c.height) - Math.max(b.y, c.y) > 4) out.hitText.push(e.textContent + '|' + f.textContent); });
      });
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
  ok(r.spill.length === 0, `${tag}: label outside its diagram ${r.spill.join(' ; ')}`);
  ok(r.tiny.length === 0, `${tag}: small label ${r.tiny.join()}`);
  ok(r.hitText.length === 0, `${tag}: labels overlap ${r.hitText.join(' ; ')}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'reduce']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      if (motion) ok(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches && getComputedStyle(document.documentElement).scrollBehavior === 'auto' && document.getAnimations().length === 0), `${tag}: something still moves`);
      await sweep(page, tag, lang);
      await drive(page, tag);
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (process.env.SHOT_DIR) for (const [i, f] of (await page.$$('figure.lab, figure.dia')).entries()) { await f.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await f.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}${motion || ''}-${String(i).padStart(2, '0')}.png`) }); }
      if (process.env.SHOT_DIR) { await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}${motion || ''}-top.png`) }); }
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
