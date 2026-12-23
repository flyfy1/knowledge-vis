'use strict';
// Browser smoke test for "The Rock Cycle".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/geo/how-rocks-form/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19018) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/geo/how-rocks-form/';
const PORT = Number(process.env.ESSAY_PORT || 19018);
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

  const has = async (id, re) => re.test(await text(id)), expect = async (id, re, m) => ok(await has(id, re), `${tag}: ${m}: ${await text(id)}`);
  for (const k of [2, 3, 5, 6, 7, 8]) ok(await drawn(page, 'c' + k + 'Cv'), `${tag}: canvas ${k} is drawn`);
  await click('c2A'); await expect('c2S', /^15 (months|个月)$/, 'ch2 Alae'); await click('c2K'); await expect('c2S', /^80 (years|年)$/, 'ch2 Iki'); await set('c2T', 0); await expect('c2C', /^0/, 'ch2 start'); await set('c2T', 120); await expect('c2Say', /Fully solid after|完全凝固用了/, 'ch2 done');
  await set('c3L', -1); await expect('c3E', /^(glass|玻璃)$/, 'ch3 10 cm'); await set('c3L', 3); await expect('c3E', /coarse|粗/, 'ch3 1 km'); const s0 = await text('c3D'); await click('c3New'); ok(await text('c3D') !== s0, `${tag}: ch3 new seeds`); await set('c3P', 0); await expect('c3S', /^0%$/, 'ch3 nothing yet'); await set('c3P', 100); await set('c3L', 1);
  { const mm = async () => { const m = (await text('c3D')).match(/([\d.]+) (mm|μm)/); return Number(m[1]) / (m[2] === 'mm' ? 1 : 1000); }; await set('c3N', 2); const a = await mm(); await expect('c3No', /^×100$/, 'ch3 seeds control'); await set('c3N', -2); const b = await mm(); ok(b > 3 * a, `${tag}: ch3 more seeds, smaller crystals: ${a} ${b}`); await set('c3N', 0); }
  await expect('c5N', /schist|片岩/, 'ch5 deepest'); await set('c5P', 100); await expect('c5N', /schist|片岩/, 'ch5 back up'); await expect('c5T', /^15 °C$/, 'ch5 cold'); await set('c5P', 0); await expect('c5N', /^(mud|泥)$/, 'ch5 start'); await set('c5P', 50); await pick('c5m', 'lime'); await expect('c5N', /marble|大理岩/, 'ch5 lime'); await pick('c5m', 'mud');
  await click('c6S'); await expect('c6T', /^(10 |1,000 万)/, 'ch6 step'); await click('c6R'); await expect('c6T', /^(510 |5\.1 亿)/, 'ch6 run'); await expect('c6L', /^[1-9]/, 'ch6 melted again'); await set('c6X', 0); await click('c6R'); await click('c6R'); await expect('c6B', /^100%$/, 'ch6 no short cuts: circle only'); await set('c6X', 1); await expect('c6U', /^100/, 'ch6 reset by the control'); await click('c6Z'); await expect('c6U', /^100/, 'ch6 reset');
  const ev = k => page.evaluate(k => document.querySelector('#c7Ev [data-ev="' + k + '"]').click(), k); await ev('gravel'); await expect('c7Say', /before|之前/, 'ch7 wrong'); for (const k of ['sand', 'mud', 'lime', 'tilt', 'erode', 'gravel']) await ev(k); await expect('c7Say', /only order|只有这一种/, 'ch7 first cliff'); await pick('c7s', 'hard'); await expect('c7O', /^6$/, 'ch7 six orders'); for (const k of ['sand', 'mud', 'dykeB', 'lime', 'dykeA', 'fault', 'erode', 'ash']) await ev(k); await expect('c7Say', /blue dyke|蓝色岩脉/, 'ch7 second cliff'); await click('c7Z'); await pick('c7s', 'easy');
  await expect('c8P', /^(3\.00|30\.0) /, 'ch8 age'); await page.evaluate(() => document.getElementById('c8M').click()); await expect('c8Say', /scatter|散乱/, 'ch8 messy'); await page.evaluate(() => document.getElementById('c8M').click()); await set('c8F', 0); await expect('c8Say', /same reading|读数相同/, 'ch8 no loss'); await set('c8F', 60); await set('c8T', 0.5); ok(Number(await page.evaluate(() => document.getElementById('c8U').value)) < 0.5, `${tag}: ch8 leak after birth`); await set('c8T', 3); await set('c8U', 1);
}

// scrolls to a canvas and polls, for up to 5 s, until it is on screen and more than one colour has been painted
async function drawn(page, id) {
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
  return page.waitForFunction(id => { const e = document.getElementById(id), b = e.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || b.top !== e.__top) { e.__top = b.top; return false; } const d = e.getContext('2d').getImageData(0, 0, e.width, e.height).data; const seen = new Set(); for (let i = 0; i < d.length && seen.size < 3; i += 412) seen.add(d[i] << 16 | d[i + 1] << 8 | d[i + 2]); return seen.size >= 3; }, id, { timeout: 5000, polling: 100 }).then(() => true, () => false);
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
        for (const h of await page.$$('figure.lab, figure.dia')) { const cv = await h.$('canvas'); if (cv) await drawn(page, await cv.getAttribute('id')); else await h.scrollIntoViewIfNeeded(); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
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
