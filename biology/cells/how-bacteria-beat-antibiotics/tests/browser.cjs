'use strict';
// Browser smoke test for "How Antibiotic Resistance Works".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node biology/cells/how-bacteria-beat-antibiotics/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19019) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/biology/cells/how-bacteria-beat-antibiotics/';
const PORT = Number(process.env.ESSAY_PORT || 19019);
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
  /* only this machine */ await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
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

  await pick('c3h', 'real'); await has('c3M', '11.35', 'ch3 real average'); await has('c3Z', '11 / 20', 'ch3 real empty dishes');
  await pick('c3h', 'after'); ok(parseFloat((await text('c3R')).slice(2)) < 3, `${tag}: ch3 contact: spread near the average`); await pick('c3h', 'before'); await set('c3A', 15); await click('c3Run');

  await has('c5Ha', '72', 'ch5 first species'); await has('c5Hb', '102', 'ch5 second species'); await check('c5D', true); await has('c5Ha', '22', 'ch5 with the drug'); await check('c5D', false); await set('c5B', 0); await set('c5C', 0.2); await check('c5D', true); ok(/Even with|就算一直/.test(await text('c5Say')), `${tag}: ch5 drug on and still held`); await check('c5D', false); await set('c5C', 0.05); await set('c5B', 0.04); ok(!/\d/.test(await text('c5Ha')), `${tag}: ch5 fades`);

  await has('c6P', '66%', 'ch6 share at the change'); await has('c6B', '23.8', 'ch6 way back'); await set('c6C', 0); ok(!/\d/.test(await text('c6B')), `${tag}: ch6 no way back`); ok(/never comes back|永远退不回/.test(await text('c6Say')), `${tag}: ch6 sentence without a cost`); await set('c6V', 0); await set('c6C', 0.25); await set('c6V', 60);

  await has('c7G', '6.3%', 'ch7 bystanders'); await set('c7N', 1); ok(/a few more ticks|再加几格/.test(await text('c7Say')), `${tag}: ch7 very short`); await set('c7N', 5); ok(/does not shorten|不会变短/.test(await text('c7Say')), `${tag}: ch7 default sentence`); await set('c7N', 12); await has('c7G', '47%', 'ch7 longer'); await pick('c7w', 'slow'); await set('c7N', 8); ok(/\d/.test(await text('c7R')), `${tag}: ch7 relapse`); await set('c7N', 20); ok(/\d/.test(await text('c7L')), `${tag}: ch7 cleared`); await check('c7F', true); ok(/\d/.test(await text('c7R')), `${tag}: ch7 resistant relapse`); await set('c7N', 12); const mixed = await text('c7Say'); await set('c7N', 0); await pick('c7w', 'quick'); const none = await text('c7Say'); ok(mixed !== none && /both kinds|都有/.test(mixed) && /No drug at all|一点药也没用/.test(none), `${tag}: ch7 sentences`); await set('c7D', 0.25);

  await has('c8R', '1.60', 'ch8 passed on'); await set('c8H', 0.5); await has('c8R', '0.80', 'ch8 half prevented'); await has('c8E', '13%', 'ch8 level'); await click('c8Run');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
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
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  for (const id of ['c3Cv', 'c5Cv', 'c6Cv', 'c7Cv', 'c7H', 'c8Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drawn = await page.waitForFunction(i => { const c = document.getElementById(i), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 3; k < d.length; k += 16) if (d[k]) n++; return n > 200; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: canvas ${id} is empty`);
  }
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
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c7H')), `${tag}: serves this page`);
      await sweep(page, tag, lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, #ch7, #ch11')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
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
