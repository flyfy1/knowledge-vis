'use strict';
// Browser smoke test for "What Is Dark Matter?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/astronomy/what-dark-matter-is/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19038) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/astronomy/what-dark-matter-is/';
const PORT = Number(process.env.ESSAY_PORT || 19038);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 360000);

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
  const ctx = await browser.newContext({ reducedMotion: still ? 'reduce' : 'no-preference', viewport: { width, height: 900 }, serviceWorkers: 'block' });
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

// scroll to a figure, then poll (up to 5 s) until it has stopped moving, is in view and its canvas has drawn something
async function show(page, id) {
  await page.evaluate(id => { const g = document.getElementById(id); window.__lastTop = null; (g.querySelector('canvas') || g).scrollIntoView({ block: 'center' }); }, id);
  await page.waitForFunction(id => { const g = document.getElementById(id), c = g.querySelector('canvas'), b = (c || g).getBoundingClientRect(), p = window.__lastTop; window.__lastTop = b.top; if (p !== b.top || b.bottom < 0 || b.top > innerHeight) return false; if (!c) return true; if (c.width < 50) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, id, { timeout: 5000, polling: 100 });
}
async function scrollAll(page, tag) {
  for (const id of await page.$$eval('figure.lab, figure.dia', es => es.map(e => e.id))) { let good = true; try { await show(page, id); } catch (e) { good = false; } ok(good, `${tag}: ${id} in view and drawn`); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  const has = async (id, re) => re.test(await text(id));

  const near = async (id, v, d) => Math.abs(parseFloat((await text(id)).replace(/,/g, '')) - v) <= d;

  ok(await has('c2K', /^6\.8/), `${tag}: ch2 ratio ${await text('c2K')}`); ok(await has('c2Say', /visible matter alone|只有看得见的/), `${tag}: ch2 bare`); await click('c2Fit'); ok(await has('c2Say', /That fits|对上了/), `${tag}: ch2 fit ${await text('c2Say')}`); ok(await near('c2P', 150, 3), `${tag}: ch2 edge ${await text('c2P')}`);
  for (const g of ['ngc6503', 'ddo154']) { await pick('c2g', g); await click('c2Fit'); ok(await has('c2Say', /That fits|对上了/), `${tag}: ch2 ${g}`); } await pick('c2g', 'ngc3198'); await set('c2V', 60); ok(await has('c2Say', /Not there|还没对上/), `${tag}: ch2 poor ${await text('c2Say')}`);
  ok(await has('c3Say', /scattered|散了/), `${tag}: ch3 fly`); await set('c3F', 70); ok(await has('c3Say', /swells|先胀大/), `${tag}: ch3 swell`); await set('c3F', 55); ok(await has('c3Say', /on the edge|悬在边界/), `${tag}: ch3 edge`); await set('c3F', 100); ok(await has('c3Say', /It holds|稳住了/), `${tag}: ch3 hold`); ok(await near('c3X', 1, 0.15), `${tag}: ch3 size ${await text('c3X')}`); await set('c3T', 0); ok(await has('c3Say', /Just started|刚开始/), `${tag}: ch3 zero`);
  ok(await has('c5Say', /2006/), `${tag}: ch5 gal`); ok(await near('c5A', 20, 8), `${tag}: ch5 weighed ${await text('c5A')}`); await pick('c5w', 'gas'); ok(await near('c5B', 25, 8), `${tag}: ch5 gas ${await text('c5B')}`); await pick('c5w', 'none'); ok(await has('c5Say', /hardly shows|几乎看不出/), `${tag}: ch5 none`); await set('c5N', 200); ok(await has('c5Say', /Too few|太少/), `${tag}: ch5 noisy`); const before = await text('c5A'); await click('c5New'); ok(before !== await text('c5A'), `${tag}: ch5 new sky`);
  ok(await has('c7T', /^0\.8[67]|^8\.[67]/), `${tag}: ch7 ${await text('c7T')}`); await set('c7C', 25); ok(await has('c7Say', /too late|太晚/), `${tag}: ch7 late`); await set('c7C', 0); await set('c7K', 5); ok(await has('c7Say', /drag a slider|拖滑块/), `${tag}: ch7 never`); ok(await near('c7G', 156, 1), `${tag}: ch7 growth ${await text('c7G')}`);
  ok(await near('c9N', 4.7, 0.2), `${tag}: ch9 default ${await text('c9N')}`); ok(await has('c9Say', /On the edge|边缘/), `${tag}: ch9 edge`); await set('c9S', -46); ok(await has('c9Say', /this particle is out|出局/), `${tag}: ch9 seen`); await set('c9M', 0.9); ok(await has('c9Say', /does not show|说明不了/), `${tag}: ch9 miss`);
  ok(await has('c10Say', /No halo|没有晕/), `${tag}: ch10 good ${await text('c10Say')}`); ok(await near('c10F', 152, 1), `${tag}: ch10 flat`); await set('c10A', 0); ok(await has('c10Say', /plain Newton|就是牛顿/), `${tag}: ch10 newton`); await set('c10A', 3); ok(await has('c10Say', /not good|不算好/), `${tag}: ch10 poor`);
}

async function sweep(page, tag, lang) {
  await scrollAll(page, tag);
  const r = await page.evaluate(() => {
    const out = { textHit: [], tiny: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    document.querySelectorAll('figure.dia').forEach(g => { const vb = g.querySelector('svg').getBoundingClientRect(), T = [...g.querySelectorAll('svg text')].map(e => ({ s: e.textContent, b: e.getBoundingClientRect(), f: parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 }));
      T.forEach((a, i) => { if (a.f < 10.5) out.tiny.push(g.id + ':' + a.s + ':' + a.f.toFixed(1)); if (a.b.left < vb.left - 1 || a.b.right > vb.right + 1) out.svgOut.push(g.id + ':' + a.s); T.slice(i + 1).forEach(c => { if (Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left) > 1 && Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top) > 3) out.textHit.push(g.id + ':' + a.s + '/' + c.s); }); }); });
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
  ok(r.tiny.length === 0, `${tag}: diagram text too small ${r.tiny.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const mine = await (await fetch(base + REL + 'models.js')).text(); if (mine !== fs.readFileSync(path.join(__dirname, '..', 'models.js'), 'utf8')) throw new Error('port serves other files');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, still] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'still'], [390, 'zh', 'still']]) {
      const tag = `${lang}@${w}${still ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, still);
      await sweep(page, tag, lang);
      if (process.env.SHOTS && !still) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await show(page, await h.getAttribute('id')); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      await drive(page, tag);
      await scrollAll(page, tag);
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
