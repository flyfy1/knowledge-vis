'use strict';
// Browser smoke test for "Why Are People Taller Than in the Past?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/evidence/why-people-are-taller-than-before/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19118) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/evidence/why-people-are-taller-than-before/';
const PORT = Number(process.env.ESSAY_PORT || 19118);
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

  await set('c1y', 1996); await pick('c1c', 'kor'); await pick('c1s', 'w'); await has('c1M', '162.3', 'ch1 South Korean women'); await has('c1G', '20.2', 'ch1 gain'); await said('c1Say', '涨得慢了', 'rising slowly', 'ch1 slow'); await set('c1y', 1896); await said('c1Say', '起点', 'starting point', 'ch1 start'); await set('c1y', 1936); await said('c1Say', '在往上涨', 'on the rise', 'ch1 fast'); await pick('c1c', 'fin'); await pick('c1s', 'm'); await set('c1y', 1996); await has('c1M', '179.6', 'ch1 Finnish men'); await said('c1Say', '几乎没变', 'much the same', 'ch1 flat'); await pick('c1c', 'jpn'); await said('c1Say', '略低', 'slightly less', 'ch1 dip'); await pick('c1c', 'uga'); await said('c1Say', '往下走', 'falling', 'ch1 down');

  await has('c2A', '80%', 'ch2 opens'); await said('c2Say', '全部来自环境', 'from surroundings', 'ch2 env'); await set('c2g', 10); await has('c2A', '80%', 'ch2 unchanged'); await has('c2B', '80%', 'ch2 unchanged'); await said('c2Say', '全部来自基因', 'from genes', 'ch2 genes'); await set('c2g', 4); await said('c2Say', '看不出你把滑块', 'nobody can tell', 'ch2 mix'); await set('c2g', 14); await said('c2Say', '拉低了 4', 'pull down by 4', 'ch2 over'); await set('c2g', -4); await said('c2Say', '补回 14', 'push up by 14', 'ch2 against'); await pick('c2w', '1'); await has('c2B', '94%', 'ch2 more alike');

  await set('c3u', 8.3); await has('c3M', '179.3', 'ch3 average'); await has('c3H', '20.8', 'ch3 tail'); await said('c3Say', '9.1 倍', '9.1 times', 'ch3 times'); await set('c3u', 0); await said('c3Say', '谁也没变', 'Nothing has changed', 'ch3 same'); await set('c3u', 12); await pick('c3s', '6');

  await has('c5S', '4.1', 'ch5 opens'); await has('c5X', '36%', 'ch5 share'); await said('c5Say', '代代如此', 'generation after generation', 'ch5 large'); await set('c5g', 1); await said('c5Say', '弱得多', 'far weaker', 'ch5 mild'); await set('c5g', 20); await said('c5Say', '说不通', 'beyond belief', 'ch5 huge'); await set('c5n', 2);

  await has('c7A', '168.4 ± 6.8', 'ch7 opens'); await said('c7Say', '只有一具', 'One skeleton', 'ch7 one'); await set('c7n', 3); await said('c7Say', '还重叠', 'still overlap', 'ch7 some'); await set('c7n', 7); await said('c7Say', '已经分开', 'have come apart', 'ch7 many'); await has('c7D', '1.7', 'ch7 offset');

  await has('c8R', '167.0', 'ch8 opens'); await said('c8Say', '真实平均', 'the true average', 'ch8 all'); await pick('c8l', '160'); await has('c8R', '168.9', 'ch8 cut'); await said('c8Say', '矮的人不在册上', 'short men are not', 'ch8 over'); await set('c8p', 5); await said('c8Say', '碰巧', 'by luck', 'ch8 luck'); await set('c8p', 9); await said('c8Say', '高的人没有来', 'tall men did not', 'ch8 under');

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
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c8Cv')), `${tag}: serves this page`);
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
