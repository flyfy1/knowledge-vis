'use strict';
// Browser smoke test for "How Were the Pyramids Built?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node history/technology/how-the-pyramids-were-built/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19059) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/history/technology/how-the-pyramids-were-built/';
const PORT = Number(process.env.ESSAY_PORT || 19059);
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
  for (const k of [5, 6, 7, 8, 10]) ok(await drawn(page, 'c' + k + 'Cv'), `${tag}: canvas ${k} is drawn`);
  const val = async id => parseFloat((await text(id)).replace(/[−,]/g, m => (m === ',' ? '' : '-')).replace(/^[^\d-]*/, ''));
  const dry = await val('c5N'); await expect('c5Say', /Dry sand is|干沙最费力/, 'ch5 dry'); await click('c5Y'); const best = await val('c5N'); ok(best < dry * 0.62, `${tag}: ch5 water helps ${dry} ${best}`); await set('c5W', 15); await expect('c5Say', /never tested|没有量到/, 'ch5 past the data'); await pick('c5s', 'nem'); await set('c5W', 13); await expect('c5Say', /Too much|太多/, 'ch5 too wet'); await set('c5A', 6); await expect('c5Say', /climbing|爬坡/, 'ch5 slope'); await pick('c5s', 'iso'); await click('c5Z'); const st = await val('c5N'); ok(st > 170 && st < 300, `${tag}: ch5 colossus ${st}`);
  const v0 = await val('c6V'); await set('c6H', 30); const v1 = await val('c6V'); ok(v1 < v0 / 10, `${tag}: ch6 low ramp is cheap ${v0} ${v1}`); await expect('c6R', /^5\d%$/, 'ch6 stone left at 30 m'); await pick('c6d', 'inside'); await expect('c6Say', /43/, 'ch6 inside low'); await set('c6H', 140); await expect('c6Say', /corners|次弯/, 'ch6 inside'); await pick('c6d', 'wrapped'); ok(await val('c6T') > 8, `${tag}: ch6 corners`); await pick('c6d', 'edge'); await expect('c6V', /^0%$/, 'ch6 edge adds nothing'); await pick('c6l', '1'); await pick('c6d', 'straight'); ok(await val('c6V') > v0 * 3, `${tag}: ch6 walls save material`);
  await expect('c7E', /^1\.9 /, 'ch7 default'); await expect('c7Say', /\d%/, 'ch7 easy or tight'); await set('c7D', 250); await expect('c7Say', /cannot keep up|过不完/, 'ch7 too slow'); await pick('c7l', '4'); await expect('c7Say', /only|只有/, 'ch7 four ramps'); await set('c7D', 60); await expect('c7E', /s$|秒$/, 'ch7 seconds'); await click('c7New');
  await expect('c8Say', /built-in|自带|own/, 'ch8 default'); await set('c8N', 50); await expect('c8Say', /own|自带/, 'ch8 bias stays'); await click('c8Z'); await expect('c8Say', /Random error|随机误差/, 'ch8 random'); await click('c8Y'); ok(await val('c8A') > 3, `${tag}: ch8 spring`); await click('c8New'); await set('c8S', 2); await click('c8X');
  const r0 = await text('c10R'); await expect('c10R', /^1\d,\d00–3\d,\d00$/, 'ch10 default'); await pick('c10s', 'dry'); ok(await text('c10R') !== r0, `${tag}: ch10 dry sand`); await click('c10Z'); const site = await val('c10S'); ok(site > 4300 && site < 5200, `${tag}: ch10 near Lehner ${site}`); await set('c10U', 0); await expect('c10Say', /one number|一个数/, 'ch10 point'); await set('c10U', 10); await expect('c10Say', /narrow|范围窄/, 'ch10 narrow'); await click('c10X'); ok(await text('c10R') === r0, `${tag}: ch10 reset`);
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
