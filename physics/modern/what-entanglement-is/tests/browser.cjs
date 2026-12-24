'use strict';
// Browser smoke test for "Quantum Entanglement Explained".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node physics/modern/what-entanglement-is/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19061) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/physics/modern/what-entanglement-is/';
const PORT = Number(process.env.ESSAY_PORT || 19061);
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
  await page.addInitScript(() => { window.__geo = 0; for (const f of ['getCurrentPosition', 'watchPosition']) Geolocation.prototype[f] = () => { window.__geo++; }; });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  ok(await page.evaluate(() => window.__geo === 0), `${lang}@${width}: never asks for a location`);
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
  const check = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.checked = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const has = async (id, re, m) => { const x = await text(id); ok(re.test(x), `${tag}: ${m}: ${x}`); };
  const plan = async p => { for (const [i, k] of ['c1a0', 'c1a1', 'c1b0', 'c1b1'].entries()) await pick(k, String(p[i])); };
  await is('c1N', '1 / 4', 'ch1 default plan'); let three = 0; for (let i = 0; i < 16; i++) { await plan([i & 1, (i >> 1) & 1, (i >> 2) & 1, (i >> 3) & 1]); const x = await text('c1N'); ok(x === '3 / 4' || x === '1 / 4', `${tag}: ch1 plan ${i}: ${x}`); if (x === '3 / 4') three++; } ok(three === 8, `${tag}: ch1 eight good plans: ${three}`); await is('c1T', '16 / 16', 'ch1 tried');
  await plan([1, 1, 1, 1]); await has('c1Say', /阿丽丝拿红牌、鲍勃拿红牌|Alice has a red card and Bob has a red card/, 'ch1 always yes'); await page.click('#c1Many'); await has('c1W', /^\d+ \/ 40$/, 'ch1 forty'); await page.click('#c1One'); await has('c1W', /\/ 41$/, 'ch1 one more');
  await is('c2N', '20', 'ch2 start'); await has('c2Say', /分不出来|can’t tell/, 'ch2 can’t tell yet'); await page.click('#lab2 [data-k="500"]'); await page.click('#lab2 [data-k="500"]'); await is('c2N', '1,020', 'ch2 rounds'); await has('c2Say', /说不通|won’t do/, 'ch2 clear'); for (let i = 0; i < 8; i++) await page.click('#lab2 [data-k="500"]:not([disabled])').catch(() => {}); await is('c2N', '5,000', 'ch2 limit'); await has('c2A', /^8[3-7]/, 'ch2 pair'); await has('c2B', /^7[3-7]/, 'ch2 plan'); await page.click('#c2New'); await is('c2N', '0', 'ch2 new'); await is('c2A', '—', 'ch2 empty'); await page.click('#lab2 [data-k="1"]'); await is('c2N', '1', 'ch2 one'); await page.click('#lab2 [data-k="20"]');
  await is('c5Q', '85.4%', 'ch5 22.5°'); await is('c5K', '75.0%', 'ch5 note'); await page.click('#c5Go'); await has('c5M', /\/ 200$/, 'ch5 data'); await set('c5A', 45); await has('c5Say', /同一个数|same number/, 'ch5 meet'); await set('c5A', 67.5); await is('c5Q', '14.6%', 'ch5 67.5°'); await has('c5Say', /更不一致|less often/, 'ch5 less'); await page.click('#c5Go'); await set('c5V', 70); await is('c5M', '—', 'ch5 cleared'); await has('c5Say', /什么也证明不了|proves nothing/, 'ch5 too noisy'); await set('c5V', 71); await has('c5Say', /超过约定|more than the 75%/, 'ch5 just enough'); await set('c5V', 100); await set('c5A', 22.5); await page.click('#c5Clr'); for (const a of [10, 22.5, 45, 67.5, 80]) { await set('c5A', a); await page.click('#c5Go'); } await set('c5A', 22.5);
  await is('c7W', '75.0%', 'ch7 none'); await set('c7T', 58); await has('c7Say', /挑过了|picking the rounds/, 'ch7 58'); await set('c7T', 59); await has('c7Say', /不比纠缠差|no worse/, 'ch7 59'); await is('c7E', '82.7%', 'ch7 partner'); await set('c7T', 100); await is('c7W', '100.0%', 'ch7 all'); await pick('c7m', 'yes'); await is('c7W', '75.0%', 'ch7 counted'); await pick('c7m', 'drop'); await page.click('#c7New'); await set('c7T', 60);
  await has('c8A', /^\d+ \/ 81$/, 'ch8 alone'); await is('c8B', '—', 'ch8 no call'); for (const p of ['arrow', 'cross', 'heart']) { await pick('c8p', p); await set('c8N', 20); await check('c8C', true); await has('c8B', /^8[01] \/ 81$/, 'ch8 call ' + p); } await set('c8N', 1); await has('c8Say', /碰巧|happened to agree/, 'ch8 one pair'); await set('c8N', 8); await page.click('#c8New');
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
      await scrollAll(page, tag);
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
