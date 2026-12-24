'use strict';
// Browser smoke test for "Why Does Popcorn Pop?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node food/cooking/why-popcorn-pops/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19077) and closes it at the end. If the port is taken,
// it uses no port at all: the browser's requests are answered from this clone's files.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/food/cooking/why-popcorn-pops/';
const PORT = Number(process.env.ESSAY_PORT || 19077);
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
  for (const id of ['c2Cv', 'c3Cv', 'c4Cv', 'c5Cv', 'c6Cv']) await drawn(id);

  await has('c2B', '175', 'ch2 default burst'); await set('c2T', 176); ok(/gave way|撑破了/.test(await text('c2Say')), tag + ': ch2 burst sentence'); await set('c2T', 40); await has('c2X', '0', 'ch2 nothing strains a cool hull'); await set('c2H', 8.6); await set('c2W', 13); await has('c2B', '184', 'ch2 limit 8.6 meets the measured row');

  await has('c3N', '35 / 100', 'ch3 hot air at 180'); await pick('c3s', 'oven'); await has('c3N', '97 / 100', 'ch3 oven at 180'); await set('c3T', 150); await has('c3N', '0 / 100', 'ch3 none at 150'); await set('c3T', 210); await has('c3N', '100 / 100', 'ch3 all at 210');

  await has('c4M', '22', 'ch4 measured'); await set('c4K', 9); await has('c4V', '23', 'ch4 nine percent is enough'); ok(/close to|差不多/.test(await text('c4Say')), tag + ': ch4 near sentence'); await pick('c4r', '4'); await set('c4K', 3); await has('c4V', '11', 'ch4 wettest'); await set('c4K', 0); await has('c4V', '1.0', 'ch4 nothing kept');

  await has('c5H', '107', 'ch5 first sound at 30 cm'); await set('c5T', 21); ok(/jumped|跳起来/.test(await text('c5Say')), tag + ': ch5 jump sentence'); await set('c5T', 95); ok(/landed|落地/.test(await text('c5Say')), tag + ': ch5 landing sentence'); await set('c5T', 120); ok(/still on the plate|还没有离开底面/.test(await text('c5Say')), tag + ': ch5 the recorded kernel pops before any jump'); await set('c5D', 34.4); await has('c5P', '100', 'ch5 34 m cost 100 ms'); await set('c5D', 0.3); await set('c5T', 0);
  await click('c5Play'); await page.waitForTimeout(tag.includes('reduced') ? 1500 : 900); ok((await text('c5N')) !== (await page.evaluate(() => window.ESSAY_COPY[document.documentElement.lang === 'en' ? 'en' : 'zh']['u.ms'].replace('{v}', '0.0'))), tag + ': ch5 plays'); await click('c5Play'); const n5 = await text('c5N'); await page.waitForTimeout(400); ok(n5 === await text('c5N'), tag + ': ch5 stops');

  await set('c6D', 0); await has('c6L', '83', 'ch6 whole kernel keeps 83 %'); await set('c6D', 20); ok(/never|没到/.test(await text('c6T')), tag + ': ch6 20 µm never pops'); await set('c6D', 14); const cold = await text('c6O'); await set('c6A', 230); ok(cold !== await text('c6O'), tag + ': ch6 faster heating saves a 14 µm hole');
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
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c6Cv')), `${tag}: serves this page`);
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
