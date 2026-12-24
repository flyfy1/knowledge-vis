'use strict';
// Browser smoke test for "What Caused the French Revolution?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node history/states/what-caused-the-french-revolution/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19039) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/history/states/what-caused-the-french-revolution/';
const PORT = Number(process.env.ESSAY_PORT || 19039);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 540000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, reduced) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reduced ? 'reduce' : 'no-preference' });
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

  // expected values come from the closed forms and hand-typed figures in tests/models.cjs
  const has = async (id, v, m) => { const got = await text(id); ok(got.includes(v), `${tag}: ${m}: ${id} = "${got}", expected ${v}`); };
  const zh = tag.startsWith('zh'), shot = async (id, name) => { if (process.env.SHOTS && /@320$/.test(tag)) await page.locator('#' + id).screenshot({ path: path.join(process.env.SHOTS, `${tag.replace(/\W+/g, '-')}-${id}-${name}.png`) }); };
  await has('c2D', zh ? '38.8' : '3.9 billion', 'ch2 default'); await has('c2S', '49%', 'ch2 share'); await has('c2N', zh ? '0.6' : '64 million', 'ch2 need'); await set('c2W', 0); await has('c2D', zh ? '24.0' : '2.4 billion', 'ch2 no war'); await has('c2N', '0', 'ch2 no war holds'); await set('c2I', 0.1); await set('c2W', 2000); await has('c2Say', zh ? '不够付' : 'would not cover', 'ch2 interest above taxes'); await shot('lab2', 'over'); await set('c2I', 0.05); await set('c2W', 1000); await set('c2X', 50); await has('c2Say', zh ? '变少' : 'shrinking', 'ch2 early tax');
  await has('c4S', '86%', 'ch4 default'); await has('c4C', '12.9', 'ch4 cost'); await set('c4P', 9); await has('c4S', '54%', 'ch4 nine sous'); await set('c4P', 14.5); await set('c4O', 5); await has('c4S', '65%', 'ch4 second earner'); await set('c4O', 0); await set('c4W', 10); await has('c4Say', zh ? '还差' : 'more than there is', 'ch4 short'); await shot('lab4', 'short'); await set('c4W', 100); await has('c4S', '22%', 'ch4 goldsmith');
  await has('c6O', zh ? '不通过' : 'fails, 1 to 2', 'ch6 by order'); await has('c6H', '798/1,200', 'ch6 by head'); await pick('c6Z', '300'); await has('c6H', '498/900', 'ch6 not doubled'); await has('c6O', zh ? '1 比 2' : '1 to 2', 'ch6 order unchanged'); await pick('c6Z', '600'); await page.evaluate(() => document.querySelector('input[name="c6P"][value="june"]').click()); await has('c6O', zh ? '2 比 1' : '2 to 1', 'ch6 June'); await shot('lab6', 'june'); await set('c6C', 0); await set('c6N', 0); await has('c6S', '1', 'ch6 one short'); await has('c6Say', '600', 'ch6 fails both ways'); await set('c6C', 60); await set('c6N', 60); await set('c6T', 50); await has('c6Say', zh ? '两种数法都' : 'either way', 'ch6 both');
  await has('c7R', '208', 'ch7 28 July'); await has('c7E', '5.3', 'ch7 error'); await has('c7G', '2.4', 'ch7 guess'); await set('c7D', 37); await has('c7R', '502', 'ch7 all'); await pick('c7W', 'model'); await has('c7Say', zh ? '还不如' : 'worse', 'ch7 45 km'); await set('c7V', 125); await has('c7Say', '1.4', 'ch7 125 km'); await set('c7D', 28); await shot('lab7', 'model');
  await has('c8N', '12', 'ch8 A'); await pick('c8T', 'b'); await has('c8N', zh ? '1 / 12' : '1 of 12', 'ch8 B'); await shot('lab8', 'b'); await set('c8S', 1); await has('c8N', zh ? '12 / 12' : '12 of 12', 'ch8 B bolder'); await set('c8S', -1); await has('c8N', '0', 'ch8 nobody'); await pick('c8T', 'c'); await set('c8S', 0); await has('c8N', '4', 'ch8 C');
  await has('c10R', '+0.33', 'ch10 level'); await has('c10P', '7%', 'ch10 luck'); await pick('c10B', 'rise'); await has('c10R', '−0.02', 'ch10 rise'); await shot('lab10', 'rise'); await click('c10X'); await has('c10N', '29', 'ch10 without Brittany');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    // drawn labels: at least 11 px on screen, inside their figure, and not on top of one another
    out.tiny = []; out.hit = [];
    document.querySelectorAll('figure.dia svg').forEach(svg => {
      const box = svg.getBoundingClientRect(), k = box.width / svg.viewBox.baseVal.width, T = [...svg.querySelectorAll('text')].map(e => ({ id: e.dataset.i18n || e.textContent, b: e.getBoundingClientRect(), px: parseFloat(getComputedStyle(e).fontSize) * k }));
      T.forEach((a, i) => { if (a.px < 11) out.tiny.push(a.id + ':' + a.px.toFixed(1)); if (a.b.left < box.left - 1 || a.b.right > box.right + 1 || a.b.top < box.top - 1 || a.b.bottom > box.bottom + 1) out.svgOut.push('label ' + a.id);
        T.slice(i + 1).forEach(c => { const x = Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left), y = Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top); if (x > 1 && y > 3) out.hit.push(a.id + '/' + c.id); }); });
    });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.tiny.length === 0, `${tag}: labels under 11 px ${r.tiny.join()}`);
  ok(r.hit.length === 0, `${tag}: labels overlap ${r.hit.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const own = await (await fetch(base + REL + 'content.en.md')).text().catch(() => '');
    if (own !== fs.readFileSync(path.join(__dirname, '..', 'content.en.md'), 'utf8')) throw new Error(`port ${PORT} is not serving this essay`);
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', true], [1280, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, reduced);
      await sweep(page, tag, lang);
      if (process.env.SHOTS && /@320$/.test(tag)) for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.dia, figure.lab')].map(e => e.id))) await page.locator('#' + id).screenshot({ path: path.join(process.env.SHOTS, `${tag.replace(/\W+/g, '-')}-${id}.png`) });
      await drive(page, tag);
      await scrollAll(page);
      ok(await page.evaluate(() => [...document.querySelectorAll('canvas.cv')].every(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; })), `${tag}: a canvas is blank`);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (process.env.TIMING) console.error(tag, Math.round(process.uptime()) + " s");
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
