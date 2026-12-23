'use strict';
// Browser smoke test for "How religions spread".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node society/religion/how-religions-spread/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19015) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/society/religion/how-religions-spread/';
const PORT = Number(process.env.ESSAY_PORT || 19015);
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
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(60); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  // expected values come from the second routes in tests/models.cjs
  const zh = tag.startsWith('zh'), has = async (id, v, m) => { const got = await text(id); ok(got.includes(v), `${tag}: ${m}: ${id} = "${got}", expected ${v}`); };
  const never = zh ? '到不了' : 'never';
  await has('c3A', zh ? '630 万' : '6.3 million', 'ch3 Stark 300'); await has('c3B', zh ? '3,388 万' : '34 million', 'ch3 Stark 350'); await has('c3F', '367', 'ch3 passes the empire'); await pick('c3mode', 'slow'); await has('c3F', never, 'ch3 slowed'); await has('c3A', zh ? '570 万' : '5.7 million', 'ch3 slowed 300'); await pick('c3mode', 'flat'); await set('c3G', 80); await set('c3G', 10); await has('c3A', zh ? '1.2 万' : '11,918', 'ch3 slow growth'); await set('c3N', 6); await set('c3N', 0); await set('c3N', 3); await set('c3G', 40);
  await has('c4E', '597', 'ch4 open'); await set('c4K', 0); await has('c4E', '157', 'ch4 closed'); await set('c4S', 0); await has('c4E', '20', 'ch4 stuck'); await set('c4Y', 40); await set('c4Y', 0); await has('c4N', '5', 'ch4 start'); await set('c4K', 1); await set('c4S', 1); await set('c4Y', 15);
  await has('c5F', '362', 'ch5 both'); await pick('c5use', 'land'); await has('c5F', '3,273', 'ch5 land'); await pick('c5use', 'road'); await set('c5Y', 1500); await has('c5T', '8', 'ch5 all towns'); await pick('c5use', 'both'); await set('c5L', 5); await set('c5L', 1); await set('c5Y', 300);
  await has('c7H', '333', 'ch7 steady'); await has('c7M', '1,118', 'ch7 steady nine tenths'); await pick('c7mode', 'snow'); await has('c7H', '422', 'ch7 snowball'); await set('c7R', 0); await has('c7H', never, 'ch7 nothing'); await set('c7K', 1.2); await has('c7H', '630', 'ch7 births only'); await set('c7K', 1); await pick('c7mode', 'steady');
  for (const k of ['christian', 'none', 'hindu', 'buddhist', 'other', 'jewish', 'muslim']) await pick('c9who', k); await has('c9P', zh ? '36.39 亿' : '3.64 billion', 'ch9 Pew'); await has('c9M', zh ? '38.45 亿' : '3.85 billion', 'ch9 model'); await set('c9A', 37); await has('c9M', zh ? '27' : '2.7', 'ch9 older'); await click('c9S'); await pick('c9who', 'christian'); await pick('c9who', 'muslim');
  await has('c10M', '101', 'ch10 staying'); await pick('c10pre', 'join'); await has('c10M', '57', 'ch10 joining'); await pick('c10pre', 'nokids'); await has('c10M', '0', 'ch10 no children'); await set('c10B', 4); await set('c10J', 0.1); await pick('c10pre', 'stay');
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
    out.md = (txt.match(/.{0,20}\]\(.{0,20}/g) || []).slice(0, 3);
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中' && s !== '中文').slice(0, 5);
    return out;
  });
  { const T = await page.evaluate(() => { const e = document.querySelector('table.fam'), b = e.getBoundingClientRect(), h = e.querySelectorAll('th'); return { fits: b.right <= window.innerWidth && e.scrollWidth <= e.clientWidth + 1, heads: [...h].every(x => x.getBoundingClientRect().height > 10) }; }); ok(T.fits && T.heads, `${tag}: the table does not fit or lost its headings`); }
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.tiny.length === 0, `${tag}: labels under 11 px ${r.tiny.join()}`);
  ok(r.hit.length === 0, `${tag}: labels overlap ${r.hit.join()}`);
  ok(r.md.length === 0, `${tag}: Markdown shown as text ${r.md.join()}`);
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
      if (process.env.SHOTS) for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.dia, figure.lab, table.fam')].map((e, i) => { if (!e.id) e.id = 'table' + i; return e; }).map(e => e.id))) await page.locator('#' + id).screenshot({ path: path.join(process.env.SHOTS, `${tag.replace(/\W+/g, '-')}-${id}.png`) });
      await drive(page, tag);
      await scrollAll(page);
      for (const id of await page.evaluate(() => [...document.querySelectorAll('canvas.cv')].map(c => c.id))) { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); await page.waitForFunction(i => { const c = document.getElementById(i), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).catch(() => {}); }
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
