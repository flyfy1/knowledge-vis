'use strict';
// Browser smoke test for "What Causes Ocean Currents".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/climate/how-ocean-currents-work/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18981) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/climate/how-ocean-currents-work/';
const PORT = Number(process.env.ESSAY_PORT || 18981);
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

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  const has = async (id, re) => re.test(await text(id)), show = id => page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
  ok(await has('c1An', /^45°$/) && await has('c1T', /^1184/), `${tag}: ch1 ${await text('c1An')} ${await text('c1T')}`); await set('c1A', 0.08); ok(await has('c1T', /^1184/), `${tag}: ch1 mixing leaves the total`); await set('c1L', -35); ok(await has('c1Say', /left|左边/), `${tag}: ch1 south`); await set('c1L', 0); ok(!(await has('c1T', /Infinity|NaN/)), `${tag}: ch1 equator skipped`); await set('c1L', 35); await set('c1A', 0.02);
  ok(await has('c3Wv', /1\.04/), `${tag}: ch3 west ${await text('c3Wv')}`); await set('c3B', 0); ok(await has('c3Say', /symmetrical|左右对称/) && await has('c3D', /3,?000/), `${tag}: ch3 symmetric`); await set('c3B', 100);
  const pix = () => page.evaluate(() => { const c = document.getElementById('c3Cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i]) | 0; return h; });
  await show('c3Cv'); await page.waitForTimeout(300); const p0 = await pix(); await click('c3Play'); await page.waitForTimeout(500); const p1 = await pix(); ok(p1 !== p0, `${tag}: ch3 bottles move`); if (/reduced/.test(tag)) { await page.waitForTimeout(500); ok(await pix() === p1, `${tag}: ch3 one step only, no animation`); } else await click('c3Play');
  ok(await has('c6R', /rises|上升/), `${tag}: ch6 Peru`); await pick('c6p', 'cal'); ok(await has('c6R', /sinks|下沉/), `${tag}: ch6 California, wind to the north`); await set('c6W', -8); ok(await has('c6R', /rises|上升/), `${tag}: ch6 California, wind to the south`); await pick('c6p', 'hai'); ok(await has('c6R', /sinks|下沉/), `${tag}: ch6 Hainan, winter wind`); await set('c6W', 0); ok(await has('c6Say', /Without wind|没有沿岸的风/), `${tag}: ch6 calm`); await pick('c6p', 'peru'); await set('c6W', 6);
  ok(await has('c8P', /3\.4/) && await has('c8L', /^4/) && await has('c8S', /keeps|不停/), `${tag}: ch8 ${await text('c8P')} ${await text('c8L')}`); await set('c8M', 100); ok(await has('c8S', /edge|分界/), `${tag}: ch8 edge`); await set('c8M', 85); ok(await has('c8Say', /stops by itself|自己停下来/), `${tag}: ch8 dies`); await click('c8Seed'); ok(await has('c8Say', /irregular|都乱了/), `${tag}: ch8 random wind`); await set('c8M', 105); await set('c8N', 0);
  for (const F of [0.1, 0.2, 0.25]) await set('c9F', F); ok(await has('c9S', /^(strong|强)$/), `${tag}: ch9 still strong`); await set('c9F', 0.3); ok(await has('c9Say', /no longer exists|不存在了/), `${tag}: ch9 falls`); await set('c9F', 0.15); ok(await has('c9Say', /has not returned|没有回来/), `${tag}: ch9 stuck`); await set('c9F', 0); ok(await has('c9Say', /has not returned|没有回来/), `${tag}: ch9 zero is not enough`); await set('c9F', -0.02); ok(await has('c9S', /^(strong|强)$/), `${tag}: ch9 recovers below zero`); await click('c9Reset'); ok(await has('c9Q', /^100%$/), `${tag}: ch9 reset`); await set('c9F', 0.15); await click('c9Push'); ok(await has('c9Say', /has not returned|没有回来/), `${tag}: ch9 bucket`); await click('c9Reset');
  ok(await has('c11V', /neither|都不算/) && await has('c11Wn', /^28/), `${tag}: ch11 2019 ${await text('c11V')}`); await pick('c11r', 'oni'); ok(await has('c11V', /El Ni|厄尔尼诺/) && await has('c11Wn', /^27/), `${tag}: ch11 traditional`); await pick('c11r', 'rel'); ok(await has('c11Wn', /^17/), `${tag}: ch11 higher bar`); await pick('c11r', 'roni'); await set('c11Y', 1950); await set('c11Y', 2025); await set('c11Y', 2019);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.lab.length === 0, `${tag}: diagram labels ${r.lab.join('; ')}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);                                          // fails if another process holds the port
  const base = `http://127.0.0.1:${PORT}`;
  const got = await new Promise((r, j) => http.get(base + REL + 'models.js', x => { let d = ''; x.on('data', c => { d += c; }).on('end', () => r(d)); }).on('error', j));
  if (got !== fs.readFileSync(path.join(ROOT, REL, 'models.js'), 'utf8')) throw new Error('port serves other files');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, still] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'still'], [390, 'zh', 'still']]) {
      const tag = `${lang}@${w}${still ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, still);
      await sweep(page, tag, lang);
      if (process.env.SHOTS && !still) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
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
