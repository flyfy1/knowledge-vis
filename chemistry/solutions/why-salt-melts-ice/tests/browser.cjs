'use strict';
// Browser smoke test for "Why Does Salt Melt Ice?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node chemistry/solutions/why-salt-melts-ice/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19088) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/chemistry/solutions/why-salt-melts-ice/';
const PORT = Number(process.env.ESSAY_PORT || 19088);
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

  const zh = tag.startsWith('zh'), said = async (id, a, b, m) => has(id, zh ? a : b, m);

  await has('c3T', '−5.9', 'ch3 opens at 10 g of salt'); await has('c3L', '−6.4', 'ch3 simple rule'); await said('c3Say', '食盐比氯化钙降得多', 'table salt goes lower', 'ch3 weak'); await set('c3g', 17); await said('c3Say', '几乎一样', 'almost the same', 'ch3 tie'); await set('c3g', 30); await pick('c3s', 'cacl2'); await has('c3T', '−24.', 'ch3 strong calcium chloride'); await said('c3Say', '反超', 'moved ahead', 'ch3 strong'); await set('c3g', 0); await said('c3Say', '什么都没加', 'Nothing added', 'ch3 none'); await set('c3g', 25);

  await has('c4I', '39%', 'ch4 opens at 10 g and −10 °C'); await said('c4Say', '其余是 14.1%', 'brine of 14.1%', 'ch4 both'); await set('c4x', -21); await said('c4Say', '盐水', 'brine', 'ch4 just above the floor'); await set('c4x', -21.5); await said('c4Say', '全是固体', 'everything is solid', 'ch4 below the floor'); await set('c4x', -4); await said('c4Say', '冰全化了', 'has melted', 'ch4 all brine'); await set('c4g', 0); await said('c4Say', '全是冰', 'all ice', 'ch4 pure ice'); await set('c4x', 0); await said('c4Say', '打平', 'tie', 'ch4 pure at zero'); await set('c4x', 2); await said('c4Say', '全是水', 'all water', 'ch4 water'); await set('c4g', 24); await set('c4x', -18);

  await has('c5T', '−21.1', 'ch5 opens at the floor'); await said('c5Say', '降到底了', 'As low as it goes', 'ch5 floor'); await set('c5s', 0); await said('c5Say', '什么都不发生', 'nothing happens', 'ch5 no salt'); await set('c5h', 100); await has('c5M', '299', 'ch5 plain ice melts'); await said('c5Say', '停在 0', 'stays at 0', 'ch5 plain'); await set('c5s', 30); await said('c5Say', '盐水不够浓', 'too weak', 'ch5 low'); await set('c5s', 300); await has('c5T', '−21.1', 'ch5 heat does not warm it'); await set('c5h', 300); await said('c5Say', '冰化光了', 'has all melted', 'ch5 gone'); await set('c5h', 200);

  await has('c7F', '45%', 'ch7 opening'); await said('c7Say', '不到一半', 'less than half', 'ch7 some'); await set('c7x', -1); await said('c7Say', '一点冰都没有', 'no ice at all', 'ch7 liquid'); await set('c7x', -15); await said('c7Say', '仍是液体', 'still liquid', 'ch7 most'); await set('c7s', 22);

  await has('c11M', '11.7', 'ch11 opening at −5 °C'); await said('c11Say', '实用范围里', 'practical range', 'ch11 works'); await set('c11x', -15); await said('c11Say', '等不起', 'too slow', 'ch11 slow'); await set('c11x', -25); await said('c11Say', '化不动冰', 'cannot melt', 'ch11 never'); await pick('c11k', 'cacl2'); await said('c11Say', '实用范围里', 'practical range', 'ch11 calcium at −25 °C'); await set('c11x', 1); await said('c11Say', '自己就会化', 'by itself', 'ch11 warm'); await pick('c11k', 'sand'); await set('c11x', -8); await said('c11Say', '一点冰也不化', 'melts no ice', 'ch11 sand'); await pick('c11k', 'cacl2'); await set('c11x', -20);

  // every lab: scroll to it (smooth scrolling is on) and poll until its canvas is in view and has been drawn
  for (const id of await page.$$eval('canvas.cv', e => e.map(x => x.id))) {
    await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
    const drawn = await page.waitForFunction(id => { const c = document.getElementById(id), b = c.getBoundingClientRect(); if (b.top > innerHeight || b.bottom < 0 || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, tag + ': ' + id + ' is drawn when scrolled to');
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
  const browser = await chromium.launch();
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c11Cv')), `${tag}: serves this page`);
      await sweep(page, tag, lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, #ch1, #ch11')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
      await drive(page, tag);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(80); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-switched-${i}.png`) }); }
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
