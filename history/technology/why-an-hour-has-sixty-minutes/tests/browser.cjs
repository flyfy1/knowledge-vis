'use strict';
// Browser smoke test for "Why Are There 60 Minutes in an Hour?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node history/technology/why-an-hour-has-sixty-minutes/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19090) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/history/technology/why-an-hour-has-sixty-minutes/';
const PORT = Number(process.env.ESSAY_PORT || 19090);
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

  const is = async (id, want, m) => ok((await text(id)) === want, `${tag}: ${m}: ${await text(id)}`), expect = async (id, re, m) => ok(re.test(await text(id)), `${tag}: ${m}: ${await text(id)}`);
  for (const k of [2, 3, 5, 8, 11]) ok(await drawn(page, 'c' + k + 'Cv'), `${tag}: canvas ${k} is drawn`);
  await is('c2E', '20', 'ch2 default'); await is('c2D', '12', 'ch2 divisors of 60'); await expect('c2Say', /fewer divisors|都没有它多/, 'ch2 60 is a record'); await click('c2bb'); await expect('c2Say', /1 left over|还剩 1 格/, 'ch2 100 by 3'); await expect('c2Say', /at least as many|不比它少/, 'ch2 100 is not'); await click('c2bd'); await is('c2R', '4', 'ch2 100 ke by 12'); await set('c2N', 97); await expect('c2C', /none|没有/, 'ch2 prime'); await set('c2N', 120); await is('c2D', '16', 'ch2 120'); await click('c2bc'); await is('c2D', '6', 'ch2 12');
  await click('c3bb'); await is('c3K', '3', 'ch3 3,601 spaced'); await is('c3L', '61 / 3,601 / 3,660', 'ch3 list'); await pick('c3h', 'crammed'); await is('c3K', '6', 'ch3 crammed'); await pick('c3h', 'late'); await expect('c3Say', /only one reading|只有一种/, 'ch3 later sign'); for (const v of ['late', 'spaced', 'crammed']) { await pick('c3h', v); await click('c3ba'); await is('c3L', '1 / 60 / 3,600', 'ch3 one, ' + v); } await set('c3C', 0); await expect('c3Say', /blank|什么也没有/, 'ch3 nothing'); await click('c3bd'); await is('c3K', '1', 'ch3 three full digits'); await click('c3bc'); await expect('c3Say', /\d+ (readings|种)/, 'ch3 many');
  await expect('c5A', /^69\.6|^69\.7/, 'ch5 midsummer'); await expect('c5Say', /longer.*noon|长.*正午/, 'ch5 default'); await expect('c5T', /–12:00$/, 'ch5 sixth hour'); await click('c5bb'); await expect('c5Say', /shorter|短/, 'ch5 midwinter'); await expect('c5T', /–12:00$/, 'ch5 sixth hour in winter'); await click('c5bc'); await expect('c5Say', /same length|一样长/, 'ch5 equinox'); await set('c5N', 1); await expect('c5Say', /^(?!.*(noon|正午))/, 'ch5 first hour'); await click('c5ba'); await set('c5L', 60); await expect('c5A', /^9\d/, 'ch5 60 north');
  await expect('c8D', /^5 : 00 : 00$/, 'ch8 noon'); await expect('c8L', /^62\.5/, 'ch8 film'); await click('c8bc'); await expect('c8Say', /0\.75000/, 'ch8 six in the evening'); await click('c8bb'); await expect('c8D', /^3 : 33 : 33$/, 'ch8 eight'); await set('c8T', 1439); await expect('c8D', /^9 : 99 : 30$/, 'ch8 last minute');
  await expect('c11W', /20/, 'ch11 ours'); await expect('c11Say', /multiplication|乘法/, 'ch11 ours converts'); await click('c11bb'); await expect('c11Say', /decimal point|小数点/, 'ch11 France'); await expect('c11C', /^0\.864/, 'ch11 decimal second'); await click('c11bc'); await expect('c11B', /^900/, 'ch11 ke'); await click('c11bd'); await expect('c11A', /^24 /, 'ch11 sixty');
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
