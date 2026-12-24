'use strict';
// Browser smoke test for "How Is Cheese Made, and Why Does It Melt?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node food/cooking/how-cheese-is-made/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19080) and closes it at the end. If the port is taken,
// it uses no port at all: the browser's requests are answered from this clone's files.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/food/cooking/how-cheese-is-made/';
const PORT = Number(process.env.ESSAY_PORT || 19080);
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
  return new Promise(r => { srv.once('error', () => r(null)); srv.listen(port, '127.0.0.1', () => r(srv)); });
}

async function open(browser, base, width, lang, motion) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: motion || 'no-preference' });
  await ctx.route('**/*', r => {
    const at = new URL(r.request().url()); if (at.origin !== base) return r.abort(); if (!base.endsWith('.test')) return r.continue();
    let p = decodeURIComponent(at.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, path.normalize(p));
    return f.startsWith(ROOT) && fs.existsSync(f) && !fs.statSync(f).isDirectory() ? r.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' });
  });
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

  const drawn = async id => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); const f = () => page.evaluate(i => { const c = document.getElementById(i), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 3; k < d.length; k += 97) if (d[k]) n++; return n; }, id); let n = 0; for (let k = 0; k < 50 && !(n = await f()); k++) await page.waitForTimeout(100); ok(n > 0, tag + ': ' + id + ' draws'); };
  for (const id of ['c2Cv', 'c4Cv', 'c5Cv', 'c7Cv']) await drawn(id);

  await has('c2S', '87', 'ch2 share at 20 min'); ok(/looks like liquid|看上去还是液体/.test(await text('c2Say')), tag + ': ch2 default is the hidden stage'); await set('c2E', 2); await has('c2N', '9', 'ch2 double dose'); await has('c2C', '21', 'ch2 clot at 21'); await set('c2T', 21); ok(/has set|凝住了/.test(await text('c2Say')), tag + ': ch2 set sentence'); await set('c2T', 5); ok(/still drift|各漂各的/.test(await text('c2Say')), tag + ': ch2 cutting sentence');
  await pick('c2r', 'a'); ok(await page.evaluate(() => !document.getElementById('c2T').offsetParent && !!document.getElementById('c2P').offsetParent), tag + ': ch2 shows the acidity slider only'); await set('c2P', 5.6); ok(/not yet|还没到/.test(await text('c2Say')), tag + ': ch2 on the way'); await set('c2P', 4.7); ok(/has set|凝住了/.test(await text('c2Say')), tag + ': ch2 acid sets');

  await has('c4Y', '1.07', 'ch4 default'); await set('c4M', 48); ok(/more than at|多了/.test(await text('c4Say')), tag + ': ch4 wetter'); await set('c4M', 40); await set('c4F', 3.3); await set('c4P', 3.2); await has('c4Y', '0.99', 'ch4 textbook milk'); await has('c4B', '31', 'ch4 textbook fat'); await set('c4M', 32); ok(/less than at|少了/.test(await text('c4Say')), tag + ': ch4 drier');

  await has('c5C', '680', 'ch5 calcium at 6.53'); await has('c5H', '87', 'ch5 height at 6.53'); await set('c5P', 5.33); await has('c5H', '55', 'ch5 height at 5.33'); await set('c5P', 5.4); ok(/inside|范围里/.test(await text('c5Say')), tag + ': ch5 5.4 inside, slow souring'); await set('c5P', 5.1); ok(/inside|范围里/.test(await text('c5Say')), tag + ': ch5 inside'); ok(/not measured|没有测量/.test(await text('c5C')), tag + ': ch5 gap'); await pick('c5w', 'direct'); ok(/too acid|酸过头/.test(await text('c5Say')), tag + ': ch5 direct acid moves the range'); await set('c5P', 5.9); ok(/not measured|没有测量/.test(await text('c5C')), tag + ': ch5 no calcium for direct acid'); await set('c5P', 5.6); ok(/inside|范围里/.test(await text('c5Say')), tag + ': ch5 direct inside');

  await has('c7D', '3.3', 'ch7 eight holes'); await set('c7N', 7); await has('c7D', '1.6', 'ch7 sixty-four holes'); await set('c7N', 6); ok(/right in|正好在/.test(await text('c7Say')), tag + ': ch7 textbook size'); await set('c7N', 0); ok(/nowhere to start|没有起点/.test(await text('c7Say')), tag + ': ch7 blind'); await set('c7G', 0); ok(/No gas|没有气/.test(await text('c7Say')), tag + ': ch7 no gas'); await set('c7G', 200); await set('c7N', 9);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (e.offsetParent && b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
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
  const base = srv ? `http://127.0.0.1:${PORT}` : 'http://essay.test'; console.log('files from ' + (srv ? base : 'disk, port ' + PORT + ' is taken'));
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c7Cv')), `${tag}: serves this page`);
      await sweep(page, tag, lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, #ch1, #ch11')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
      await drive(page, tag);
      await sweep(page, tag + ' switched', lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-switched-${i}.png`) }); }
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.__ctx.close();
    }
  } finally {
    await browser.close();
    if (srv) srv.close();
    clearTimeout(guard);
  }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
