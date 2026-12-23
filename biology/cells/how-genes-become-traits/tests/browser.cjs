'use strict';
// Browser smoke test for "How Genes Become Traits".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node biology/cells/how-genes-become-traits/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19002) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/biology/cells/how-genes-become-traits/';
const PORT = Number(process.env.ESSAY_PORT || 19002);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 560000);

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

  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}"`); };
  const check = (id, on) => page.evaluate(([id, on]) => { const e = document.getElementById(id); e.checked = on; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, on]);

  const zh = tag.startsWith('zh'), W = (z, e) => (zh ? z : e);
  await has('c1C', 'GAG → GUG', 'ch1 opens on the sickle letter'); await has('c1Say', W('镰状', 'sickle'), 'ch1 names it');
  await click('c1R'); await has('c1Say', 'Met Val His Leu Thr Pro Glu Glu Lys', 'ch1 undo');
  await set('c1P', 21); await pick('c1x', 'A'); await has('c1C', 'GAG → GAA', 'ch1 silent'); await has('c1N', '17', 'ch1 silent count');
  await set('c1P', 19); await pick('c1x', 'T'); await has('c1C', 'GAG → UAG', 'ch1 stop'); await has('c1N', '3', 'ch1 stop count');
  await set('c1P', 2); await pick('c1x', 'C'); await has('c1N', '9', 'ch1 start count'); await click('c1S'); await has('c1A', 'Glu → Val', 'ch1 button');

  await has('c3Need', '2.0', 'ch3 threshold'); await has('c3Say', W('还留着', 'still there'), 'ch3 remembers');
  await set('c3L', 0.5); await has('c3Say', W('太短', 'too short'), 'ch3 short'); await set('c3L', 3);
  await set('c3A', 1.5); await has('c3Say', '2.0', 'ch3 weak'); await set('c3A', 4); await set('c3N', 1); await has('c3Say', W('没有记忆', 'no memory'), 'ch3 no teamwork'); await set('c3N', 2);

  await has('c5K', '3', 'ch5 one gene, three values'); await set('c5E', 0); await has('c5Say', W('尖', 'spikes'), 'ch5 no environment');
  await set('c5E', 0.2); await set('c5N', 7); await has('c5K', '601', 'ch5 300 genes'); await click('c5F'); await has('c5R', '–', 'ch5 family'); await click('c5F'); await click('c5O'); await has('c5R', '—', 'ch5 population only');

  await has('c6Po', '0.000005', 'ch6 default bar'); await has('c6No', '10,000', 'ch6 default people'); const tight = parseInt(await text('c6F'), 10); ok(tight <= 3, `${tag}: ch6 default false hits ${tight}`);
  await set('c6P', 0); const loose = parseInt(await text('c6F'), 10); ok(loose > 400 && loose < 560, `${tag}: ch6 loose bar ${loose}`);
  await set('c6P', 4); await set('c6N', 4); const h = parseInt(await text('c6H'), 10); ok(h > 295 && h < 345, `${tag}: ch6 hits at 100,000: ${h}`);
  await set('c6P', 5); await set('c6N', 0); await has('c6H', '0 / 400', 'ch6 too few people'); await click('c6B'); await set('c6P', 4); await set('c6N', 2);

  await has('c7H', '80%', 'ch7 default'); await has('c7Est', '80%', 'ch7 method agrees'); await set('c7E', 6); await has('c7H', '47%', 'ch7 more environment'); await set('c7E', 2.5);
  await check('c7L', true); await has('c7H', '80%', 'ch7 taller'); await has('c7Mean', '180', 'ch7 mean'); await check('c7L', false); await check('c7X', true); await has('c7Est', '90%', 'ch7 bias'); await check('c7X', false); await set('c7A', 0); await has('c7H', '0%', 'ch7 no genetic differences'); await set('c7A', 5.8);

  await has('c9Risk', '%', 'ch9 default'); await has('c9T', '24%', 'ch9 top tenth'); await set('c9R', 0.015); await has('c9Say', W('说不了多少', 'says very little'), 'ch9 weak score'); await set('c9R', 0.07); await has('c9Say', '3.2', 'ch9 default score'); await set('c9R', 0.07); await set('c9P', 1); await has('c9Say', W('不是零', 'not zero'), 'ch9 low'); await set('c9P', 50);
  await set('c9P', 99);
}

async function drawn(page, tag) {
  for (const id of ['c1Cv', 'c3Cv', 'c5Cv', 'c6Cv', 'c7Cv', 'c9Cv']) {
    await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const good = await page.waitForFunction(id => { const c = document.getElementById(id), b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) k++; return k > 400; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(good, `${tag}: ${id} in view and drawn`);
  }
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
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c6Cv')), `${tag}: serves this page`);
      await sweep(page, tag, lang); await drawn(page, tag);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, #hand')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(350); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
      await drive(page, tag);
      if (process.env.SHOT_DIR && w === 320) { await page.evaluate(() => { const e = document.getElementById('c9R'); e.value = '0.015'; e.dispatchEvent(new Event('input', { bubbles: true })); }); const f = await page.$('figure.lab:has(#c9Cv)'); await f.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await f.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-weak.png`) }); }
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
