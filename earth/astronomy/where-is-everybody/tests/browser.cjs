'use strict';
// Browser smoke test for "The Fermi Paradox Explained".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/astronomy/where-is-everybody/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19048) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/astronomy/where-is-everybody/';
const PORT = Number(process.env.ESSAY_PORT || 19048);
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

  ok(await near('c2N', 0.6, 0.05), `${tag}: ch2 default ${await text('c2N')}`); await click('c2A'); ok(await has('c2N', /^10,000|^1 万/), `${tag}: ch2 1961 ${await text('c2N')}`); ok(await has('c2Say', /real question|成了一个问题/), `${tag}: ch2 many`); await set('c2F', -3); ok(await has('c2Say', /scattered|散在/), `${tag}: ch2 few`); await set('c2F', -12); ok(await has('c2Say', /no paradox|不需要什么悖论/), `${tag}: ch2 none ${await text('c2N')}`); await click('c2B'); ok(await near('c2N', 0.6, 0.05), `${tag}: ch2 back`);
  ok(await near('c4P', 20, 1), `${tag}: ch4 default ${await text('c4P')}`); ok(await has('c4Say', /far from a contradiction|说不上矛盾/), `${tag}: ch4 some`); await set('c4L0', -7); ok(await near('c4P', 50, 1), `${tag}: ch4 half`); await set('c4L0', -30); ok(await near('c4P', 88, 1), `${tag}: ch4 empty ${await text('c4P')}`); ok(await has('c4Say', /likeliest outcome, and|最该料到/), `${tag}: ch4 empty say`); await set('c4L0', 0); await set('c4I0', -1); ok(await has('c4Say', /only|只有/), `${tag}: ch4 full ${await text('c4P')}`); await set('c4L1', -10); ok(await text('c4L0o') === await text('c4L1o'), `${tag}: ch4 lower end follows`); await set('c4I0', -3); await pick('c4k', 'paper'); ok(await near('c4P', 52, 1), `${tag}: ch4 paper ${await text('c4P')}`); ok(await near('c4D', 0.32, 0.01), `${tag}: ch4 median`); ok(await page.evaluate(() => document.getElementById('c4L0').disabled), `${tag}: ch4 locked`); await show(page, 'lab2');
  ok(await has('c5X', /^20 |^2,000/), `${tag}: ch5 default ${await text('c5X')}`); ok(await has('c5Say', /Hart/i) || await has('c5Say', /哈特/), `${tag}: ch5 quick`); await set('c5V', -4); ok(await has('c5Say', /comparable|差不多/), `${tag}: ch5 slow ${await text('c5X')}`); await set('c5W', 8); ok(await has('c5Say', /Longer than|还长/), `${tag}: ch5 never`); await click('c5M'); ok(await has('c5X', /^300 |^3 /), `${tag}: ch5 carried ${await text('c5X')}`); ok(await has('c5Say', /themselves now lead|自己在带路/), `${tag}: ch5 carry`); await set('c5T', 10); ok(await has('c5S', /^100/), `${tag}: ch5 all reached ${await text('c5S')}`);
  ok(await near('c6N', 100, 1), `${tag}: ch6 now ${await text('c6N')}`); ok(await near('c6U', 4, 0.1), `${tag}: ch6 passing`); ok(await has('c6Say', /not noticed|没查到/), `${tag}: ch6 missed`); await set('c6P', 0); ok(await has('c6Say', /count as evidence|算得上证据/), `${tag}: ch6 loud`); await set('c6P', -0.7); ok(await has('c6Say', /little surprising|有些意外/), `${tag}: ch6 some ${await text('c6Q')}`); await set('c6L', 3); ok(await has('c6Say', /no signal reaches|没有信号到得了/), `${tag}: ch6 apart`);
  ok(await near('c8L', 15, 0.1), `${tag}: ch8 weight ${await text('c8L')}`); ok(await has('c8Say', /firm doubter|坚决不信/), `${tag}: ch8 mid`); await set('c8P', 1); ok(await near('c8Q1', 13, 0.5), `${tag}: ch8 post ${await text('c8Q1')}`); await set('c8A', -2); ok(await has('c8Say', /hangs on the date|那个日期/), `${tag}: ch8 strong`); await set('c8A', 0.3); await set('c8B', 0.1); ok(await has('c8Say', /almost nothing|几乎没有分量/), `${tag}: ch8 weak ${await text('c8L')}`); await pick('c8m', 'exist'); ok(await has('c8Say', /disputed|有争议/), `${tag}: ch8 exist`); await pick('c8m', 'second'); ok(await has('c8Say', /separate start|独立出现过/), `${tag}: ch8 second`);
  await pick('c4k', 'own'); await set('c4L1', 0); await set('c4L0', -4.5); ok(await has('c4L0o', /^3 × 10⁻⁵$/), `${tag}: ch4 half step ${await text('c4L0o')}`); await set('c2F', -5.3); ok(await has('c2Fo', /^5 × 10⁻⁶$/), `${tag}: ch2 half step ${await text('c2Fo')}`); if (/1280/.test(tag)) await pick('c4k', 'paper');
  if (process.env.SHOTS) for (const k of [1, 2, 3, 4, 5]) { await show(page, 'lab' + k); await (await page.$('#lab' + k)).screenshot({ path: `${process.env.SHOTS}/${tag.replace(/[^a-z0-9]/gi, '-')}-lab${k}-b.png` }); }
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
