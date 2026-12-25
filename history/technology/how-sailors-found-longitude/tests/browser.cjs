'use strict';
// Browser smoke test for "How Did Sailors Find Longitude?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node history/technology/how-sailors-found-longitude/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19115) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/history/technology/how-sailors-found-longitude/';
const PORT = Number(process.env.ESSAY_PORT || 19115);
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
  for (const k of [2, 3, 5, 7, 8]) ok(await drawn(page, 'c' + k + 'Cv'), `${tag}: canvas ${k} is drawn`);
  const vis = id => page.evaluate(id => !document.getElementById(id).hidden, id);
  await expect('c2Say', /do not match|没有对上/, 'ch2 default is not noon'); await is('c2A', '–', 'ch2 no latitude yet'); await set('c2T', 109); await is('c2N', '14:19', 'ch2 watch at noon'); await expect('c2Say', /The two halves match|两半对上了/, 'ch2 folded'); await expect('c2Say', /west|西边/, 'ch2 west'); await expect('c2L', /38\.8/, 'ch2 longitude'); await expect('c2A', /32\.0/, 'ch2 latitude'); await click('c2show'); await expect('c2Say', /38\.5/, 'ch2 truth'); ok(await vis('c2hide') && !(await vis('c2show')), `${tag}: ch2 hide button`); await pick('c2cor', 'n'); await expect('c2Say', /16\.4/, 'ch2 season'); await is('c2E', '–', 'ch2 no correction'); await pick('c2cor', 'y');
  await pick('c2ship', '1'); ok(await vis('c2show'), `${tag}: ch2 a new ship is covered`); await set('c2T', 86); await expect('c2Say', /east|东边/, 'ch2 east'); await expect('c2L', /72\.1/, 'ch2 east longitude'); await pick('c2ship', '2'); await set('c2T', 60); await expect('c2Say', /Greenwich meridian|格林尼治这条经线/, 'ch2 zero'); await set('c2T', 142); await expect('c2L', /20\.4/, 'ch2 third ship');
  await expect('c3E', /^419/, 'ch3 east-west'); await expect('c3N', /^20/, 'ch3 north-south'); await expect('c3Say', /east–west error is|东西误差是/, 'ch3 band'); await pick('c3noon', 'n'); await expect('c3Say', /both directions|两个方向都/, 'ch3 no Sun'); await set('c3S', 0); await expect('c3Say', /north–south error is the larger|南北误差反而更大/, 'ch3 course only'); await set('c3C', 0); await expect('c3Say', /same size|差不多大/, 'ch3 no error'); await is('c3E', (await text('c3N')), 'ch3 both zero');
  await expect('c5P', /10,000/, 'ch5 default 210 s'); await click('c5bb'); await expect('c5P', /20,000/, 'ch5 2.8 s a day'); await expect('c5Say', /day 43|第 43 天/, 'ch5 last day'); await click('c5ba'); await expect('c5Say', /misses all three|都够不上/, 'ch5 pocket watch'); await expect('c5O', /2,520/, 'ch5 pocket watch seconds'); await expect('c5Say', /day 3\b|第 3 天/, 'ch5 pocket watch day'); await click('c5bc'); await expect('c5Say', /more than a year|一年以上/, 'ch5 house clock'); await set('c5L', 60); await click('c5bb'); await expect('c5K', /^27/, 'ch5 km at 60 N');
  await expect('c7Say', /subtract|减掉/i, 'ch7 known'); await pick('c7know', 'n'); await is('c7B', '–', 'ch7 nothing subtracted'); await expect('c7Say', /more than half a degree|超过半度/, 'ch7 unknown rate'); await pick('c7know', 'y'); await click('c7bb'); await expect('c7Say', /still within|还在半度以内/, 'ch7 far off but steady'); await set('c7W', 0); await expect('c7Say', /does not wobble|没有乱跳/, 'ch7 no wobble'); await is('c7G', '0.00°', 'ch7 nothing left'); await click('c7bc'); await expect('c7Say', /more than half|超过半度/, 'ch7 unsteady fails'); const before = await text('c7A'); await click('c7ba'); ok((await text('c7A')) !== before, `${tag}: ch7 another voyage`);
  await expect('c8Say', /west|西经|° W/, 'ch8 west'); await expect('c8S', /0\.4\d°/, 'ch8 one arcminute'); await set('c8E', 0); await expect('c8Say', /perfectly|一点不差/, 'ch8 no error'); await pick('c8par', 'n'); await expect('c8Say', /1[6-9]\.\d°/, 'ch8 forgotten'); await pick('c8par', 'y'); await set('c8L', 1430); await expect('c8N', /./, 'ch8 late evening'); await set('c8E', 5); await expect('c8S', /2\.\d/, 'ch8 five arcminutes');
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
