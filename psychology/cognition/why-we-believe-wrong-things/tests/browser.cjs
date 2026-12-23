'use strict';
// Browser smoke test for "Why Smart People Believe Wrong Things".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/cognition/why-we-believe-wrong-things/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18977) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/psychology/cognition/why-we-believe-wrong-things/';
const PORT = Number(process.env.ESSAY_PORT || 18977);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 360000);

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

  const has = async (id, re) => re.test(await text(id)), is = async (id, re, what) => ok(await has(id, re), `${tag}: ${what}: ${await text(id)}`), number = async id => parseFloat(await text(id));
  const snap = async (lab, name) => { if (!process.env.SHOTS || /reduced/.test(tag)) return; const h = await page.$('#' + lab); await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(150); await h.screenshot({ path: `${process.env.SHOTS}/${tag.replace('@', '-')}-${name}.png` }); };
  const chip = i => page.evaluate(i => document.querySelectorAll('#c1Chips button')[i].click(), i), card = i => page.evaluate(i => document.querySelectorAll('#c2Cards button')[i].click(), i), count = q => page.evaluate(q => document.querySelectorAll(q).length, q);
  const guess = v => page.evaluate(v => { const e = document.getElementById('c1G'); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
  // ch1: cosy tests leave eight rules; a wrong announcement; the telling tests; the right one
  await is('c1Left', /^10 \/ 10$/, 'ch1 start'); await chip(0); await chip(1); await is('c1Left', /^8 \/ 10$/, 'ch1 cosy tests'); await is('c1Fit', /^2 \/ 2$/, 'ch1 fitting tests');
  const cosy = await text('c1Say'); await click('c1Say1'); ok(await text('c1Say') !== cosy, tag + ': ch1 wrong announcement'); await chip(2); await is('c1Left', /^[1-7] \/ 10$/, 'ch1 1-2-3'); await click('c1Say1'); await snap('lab1', 'dead');
  await chip(3); await chip(4); await chip(6); await is('c1Left', /^1 \/ 10$/, 'ch1 singled out'); await guess('up'); await click('c1Say1'); ok(await page.evaluate(() => document.getElementById('c1Test').disabled), tag + ': ch1 finished'); await snap('lab1', 'right');
  await click('c1New'); await is('c1N', /^0$/, 'ch1 new rule'); await page.evaluate(() => { document.getElementById('c1A').value = ''; }); await click('c1Test'); await is('c1N', /^0$/, 'ch1 refuses a blank'); await page.evaluate(() => { document.getElementById('c1A').value = '7'; }); await click('c1Test'); await is('c1N', /^1$/, 'ch1 own numbers');
  // ch2: the usual mistake, then the right pair, in both versions
  for (const v of ['letters', 'bar']) { await pick('c2v', v); await card(0); await card(2); await click('c2Check'); ok(await count('#c2Cards .must') === 2, tag + ': ch2 two cards marked'); const wrong = await text('c2Say'); if (v === 'bar') await snap('lab2', 'wrong'); await click('c2Clear'); await card(0); await card(3); await click('c2Check'); ok(await text('c2Say') !== wrong, tag + ': ch2 right pair'); }
  // ch3
  await is('c3A', /^80%/, 'ch3 fair'); await is('c3B', /^20%/, 'ch3 fair'); await click('c3Half'); await is('c3A', /^97%/, 'ch3 half'); await is('c3B', /^3%/, 'ch3 half'); await is('c3Need', /67%/, 'ch3 needed'); await snap('lab3', 'half'); await set('c3S', 60); await is('c3B', /^10%/, 'ch3 12 of 20'); await click('c3Mix'); await is('c3A', /^99%/, 'ch3 most'); await is('c3B', /^86%/, 'ch3 most'); await set('c3W', 0); await set('c3S', 100); await is('c3B', /^20%/, 'ch3 deaf'); await click('c3Fair');
  // ch8
  await is('c8Bg', /^57$/, 'ch8 default'); await is('c8Tg', /^75$/, 'ch8 default'); await is('c8Sb', /^±17$/, 'ch8 spread'); await page.click('#c8W'); await is('c8Bg', /^57$/, 'ch8 blind spot leaves the average'); await is('c8Sb', /^±25$/, 'ch8 blind spot'); await is('c8St', /^±10$/, 'ch8 blind spot'); await pick('c8by', 'guess'); await page.click('#c8W'); await is('c8Tg', /^89$/, 'ch8 by guess'); await is('c8Ts', /^65$/, 'ch8 by guess'); await snap('lab4', 'guess'); await click('c8No'); await is('c8Bg', /^41$/, 'ch8 no lift'); await click('c8Know'); await is('c8Bg', /^1[23]$/, 'ch8 everyone knows'); await snap('lab4', 'know'); await set('c8L', 30); await set('c8N', 25); await click('c8Pub');
  // ch10
  await is('c10C', /^69%/, 'ch10 start'); await click('c10Sus'); await is('c10W', /^58%/, 'ch10 suspicion'); await is('c10R', /^65%/, 'ch10 suspicion'); await snap('lab5', 'suspicion'); await click('c10Eye'); await is('c10C', /^79%/, 'ch10 eye'); await set('c10E', 0); await is('c10R', /^50%/, 'ch10 blind'); await set('c10D', -1.5); await set('c10E', 3); await click('c10Base');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, figure.lab input[type=number], figure.lab label.chk').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
    out.clip = [...document.querySelectorAll('.btn, .fcard, .fcard > *, .log b, .log span, .log small, .read b, .seg label, .ctl .rng > span, .pick > *')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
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
  ok(r.clip.length === 0, `${tag}: clipped ${[...new Set(r.clip)].join('; ')}`);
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
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(120); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id') || 'lab-list'}.png` }); }
      }
      await drive(page, tag);
      await sweep(page, tag + ' after use', lang);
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
