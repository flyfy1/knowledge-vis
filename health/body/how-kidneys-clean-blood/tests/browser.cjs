'use strict';
// Browser smoke test for "How Do Kidneys Work?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/body/how-kidneys-clean-blood/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19064) and closes it at the end. SHOT_DIR writes pictures.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/body/how-kidneys-clean-blood/';
const PORT = Number(process.env.ESSAY_PORT || 19064), SHOT = process.env.SHOT_DIR;
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 500000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise((r, j) => { srv.on('error', j); srv.listen(port, '127.0.0.1', () => r(srv)); });
}

async function open(browser, base, width, lang, motion) {
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: 'block', reducedMotion: motion || 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), errors = [];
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
  const h = await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; return document.body.scrollHeight; });
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}
/* wait until a canvas is on screen and has drawn something */
async function drawn(page, id) {
  await page.evaluate(i => { document.documentElement.style.scrollBehavior = 'auto'; document.getElementById(i).scrollIntoView({ block: 'center' }); }, id);
  await page.waitForFunction(i => { const c = document.getElementById(i), d = c.width > 1 && c.getContext('2d').getImageData(0, 0, c.width, c.height).data; if (!d) return false; let n = 0; for (let k = 3; k < d.length; k += 16) if (d[k]) n++; return n > 200; }, id, { timeout: 5000 });
  await page.waitForTimeout(120);
}

async function drive(page, tag, still) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}"`); };
  const shot = async (n, k) => { await drawn(page, `c${n}Cv`); ok(await page.evaluate(i => !/\{\w+\}|undefined|NaN/.test(document.getElementById(i).innerText), 'lab' + n), `${tag}: lab ${n} ${k}: unfilled text`); if (SHOT) await (await page.$('#lab' + n)).screenshot({ path: path.join(SHOT, `${tag.replace(/\W+/g, '-')}-lab${n}-${k}.png`) }); };

  await has('c1e', '1,200', 'ch1 pick'); await shot(1, 'pick'); await pick('c1d', 'dump'); await has('c1e', '23', 'ch1 dump'); await has('c1b', '179', 'ch1 water back'); await shot(1, 'dump'); await set('c1F', 60); await has('c1e', '70', 'ch1 small'); await shot(1, 'small');

  await has('c4c', '158.4', 'ch4 tracer'); await shot(4, 'tracer'); await pick('c4p', 'water'); await has('c4c', '1.6', 'ch4 water'); await shot(4, 'water'); await pick('c4p', 'drug'); await has('c4f', '19', 'ch4 drug'); await shot(4, 'drug'); await set('c4B', 100); await shot(4, 'both'); await pick('c4p', 'glucose'); await has('c4c', '0', 'ch4 glucose'); await shot(4, 'glucose');

  await has('c5t', '300', 'ch5 start'); await shot(5, 'start'); await click('c5Step'); await has('c5t', '400', 'ch5 first step'); await shot(5, 'one'); for (let i = 0; i < 6; i++) await click('c5Run'); await has('c5l', '1,100', 'ch5 limit'); await shot(5, 'many'); await set('c5N', 6); await shot(5, 'long'); await set('c5D', 0); await has('c5t', '300', 'ch5 no pump'); await shot(5, 'zero'); await click('c5Reset');

  await has('c6u', '100%', 'ch6 none'); await shot(6, 'none'); await set('c6H', 25); await shot(6, 'part'); await set('c6H', 100); await has('c6u', '4%', 'ch6 full'); ok(!/mOsm|\d L\b|升/.test(await text('lab6')), `${tag}: lab 6 gives no litres and no clinical unit`); await shot(6, 'full'); await set('c6T', 300); await shot(6, 'flat');

  await shot(9, 'all'); await set('c9S', 10); await has('c9e', '+40%', 'ch9 half'); ok(!/70/.test(await text('lab9')), `${tag}: lab 9 gives no share of filtration`); await shot(9, 'half'); await set('c9S', 3); await shot(9, 'late'); await set('c9S', 1); await click('c9H'); await has('c9e', '+0%', 'ch9 end'); await shot(9, 'last');

  await has('c10a', '1.2', 'ch10 tissue against blood'); await has('c10b', '7%', 'ch10 rebound'); ok(!/\b(26|32|100)\b/.test(await text('lab10')), `${tag}: lab 10 gives no percent of the start`); await shot(10, 'one'); await pick('c10w', 'slow'); await shot(10, 'slow'); await pick('c10v', 'week'); await has('c10a', '12', 'ch10 week'); await shot(10, 'weekslow'); await pick('c10w', 'small'); await set('c10K', 2); await shot(10, 'week');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button:not([hidden]), .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => { const b = e.getBoundingClientRect(); if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right)); });
    document.querySelectorAll('figure.dia svg').forEach(svg => { const T = [...svg.querySelectorAll('text')].filter(e => e.textContent.trim()), v = svg.getBoundingClientRect(), id = svg.parentElement.id;
      T.forEach((e, i) => { const a = e.getBoundingClientRect(); if (a.left < v.left - 1 || a.right > v.right + 1) out.clash.push(id + ' out of drawing: ' + e.textContent);
        T.slice(i + 1).forEach(o => { const b = o.getBoundingClientRect(); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4) out.clash.push(id + ' ' + e.textContent + ' × ' + o.textContent); }); }); });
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
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch();
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c10Cv')), `${tag}: serves this page`);
      const top = await page.evaluate(() => { const q = [...document.querySelectorAll('.hero .note')], f = re => { const e = q.find(x => re.test(x.textContent)); return e ? Math.round(e.getBoundingClientRect().bottom) : 9999; }; return { nodoc: f(/没有医生审阅过|no doctor has checked/) }; });
      console.log(`${tag}: no-doctor line ends at ${top.nodoc}`);
      ok(top.nodoc <= 844, `${tag}: the no-doctor line is on the first screen (${top.nodoc})`);
      if (SHOT) await page.screenshot({ path: path.join(SHOT, `${lang}-${w}-top.png`) });
      /* every line of every urgent sign can be read at every scroll position: nothing visible floats over it, on small screens too */
      if (w < 640) for (const h of [844, 568, 460]) {
        await page.setViewportSize({ width: w, height: h });
        const hid = await page.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; const wait = () => new Promise(r => setTimeout(r, 260)), out = [];
          const signs = [...document.querySelectorAll('[data-i18n-html^="ch11.em"]')], floats = () => [...document.querySelectorAll('.site-chapter-fab, .site-search-fab')].filter(e => getComputedStyle(e).opacity !== '0' && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none').map(e => e.getBoundingClientRect());
          if (!document.querySelector('.site-chapter-fab')) out.push('no chapter button to test');
          for (const s of signs) for (let y = 0; y < s.offsetHeight + 1; y += Math.round(innerHeight / 3)) { window.scrollTo(0, s.getBoundingClientRect().top + scrollY - innerHeight * 0.7 + y); await wait(); const b = s.getBoundingClientRect(); for (const f of floats()) if (f.top < b.bottom && f.bottom > b.top) out.push(s.dataset.i18nHtml); }
          document.getElementById('ch3').scrollIntoView(); await wait(); await wait(); /* they come back after 0.35 s, urgent-clear.js */ if (floats().length < 2) out.push('buttons do not come back'); window.scrollTo(0, 0); await wait(); return out; });
        ok(hid.length === 0, `${tag}: at height ${h} a button covers ${hid.join()}`);
      }
      await page.setViewportSize({ width: w, height: 844 });
      await sweep(page, tag, lang);
      if (SHOT) for (const el of await page.$$('figure.dia')) { const id = await el.getAttribute('id'); await el.scrollIntoViewIfNeeded(); await el.screenshot({ path: path.join(SHOT, `${lang}-${w}-${id}.png`) }); }
      await drive(page, tag, !!motion);
      await sweep(page, tag + ' after driving', lang);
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
