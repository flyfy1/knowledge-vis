'use strict';
// Browser smoke test for "Why Probability Fools Us".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node probability/basics/why-probability-fools-us/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18973) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/probability/basics/why-probability-fools-us/';
const PORT = Number(process.env.ESSAY_PORT || 18973);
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
  const door = i => page.evaluate(i => document.querySelectorAll('#c1Doors .door')[i].click(), i), count = q => page.evaluate(q => document.querySelectorAll(q).length, q);
  await is('c1Ew', /^2\/3 = 66\.7%/, 'ch1 exact');
  let won = 0; for (let k = 0; k < 40; k++) { await door(k % 3); if (k === 0) ok(await count('#c1Doors .open') === 1 && await count('#c1Doors .car') === 0, `${tag}: ch1 one goat door`); await click(k % 2 ? 'c1Stay' : 'c1Swap'); won += await count('#c1Doors .mine.car') ? (k % 2 ? 1 : 0) : (k % 2 ? 0 : 1); await click('c1New'); }
  { const [a, m] = (await text('c1Ms')).split(' / ').map(Number), [b, w] = (await text('c1Mw')).split(' / ').map(Number); ok(m === 20 && w === 20 && a + b === won, `${tag}: ch1 tally ${a}+${b} of ${won}`); }
  await click('c1Run'); ok(Math.abs(await number('c1Sw') - 66.7) < 6 && Math.abs(await number('c1Ss') - 33.3) < 6, `${tag}: ch1 1,000 rounds ${await text('c1Sw')}`);
  await pick('c1n', '20'); await door(4); await snap('lab1', 'twenty'); ok(await count('#c1Doors .open') === 18 && await has('c1Ew', /^19\/20 = 95/), `${tag}: ch1 twenty doors`); await pick('c1n', '3');
  await is('c2Swap', /^50\.0%/, 'ch2 default'); await is('c2Off', /^66\.7%/, 'ch2 offered'); await click('c2Run'); ok(Math.abs(await number('c2Sim') - 50) < 2, `${tag}: ch2 sim ${await text('c2Sim')}`);
  await pick('c2h', 'knows'); await is('c2Swap', /^66\.7%/, 'ch2 knows'); await click('c2D3'); await set('c2Q', 100); await is('c2Swap', /^50\.0%/, 'ch2 habit'); await snap('lab2', 'habit'); await click('c2Run'); ok(Math.abs(await number('c2Sim') - 50) < 2, `${tag}: ch2 habit sim ${await text('c2Sim')}`); await set('c2Q', 0); await is('c2Swap', /^100\.0%/, 'ch2 other habit');
  await pick('c2h', 'trap'); await is('c2Swap', /^—/, 'ch2 trap never opens 3'); await click('c2D3'); await is('c2Swap', /^0\.0%/, 'ch2 trap'); await pick('c2h', 'kind'); await is('c2Swap', /^100\.0%/, 'ch2 kind'); await set('c2Q', 50); await pick('c2h', 'forgets');
  await is('c5P', /^1\/3 = 33\.3%/, 'ch5 ask'); await click('c5Tue'); await is('c5P', /^13\/27 = 48\.1%/, 'ch5 Tuesday'); await snap('lab3', 'tuesday'); await click('c5Run'); ok(Math.abs(await number('c5Sim') - 48.1) < 1.5, `${tag}: ch5 sim ${await text('c5Sim')}`); await pick('c5w', 'meet'); await is('c5P', /^7\/14 = 50\.0%/, 'ch5 meet'); await pick('c5w', 'elder'); await is('c5P', /50\.0%/, 'ch5 elder'); await pick('c5w', 'ask'); await set('c5K', 1);
  await is('c6Same', /^50\.7%/, 'ch6 default'); await is('c6Mine', /^5\.9%/, 'ch6 mine'); await click('c6Run'); ok(Math.abs(await number('c6Sim') - 50.7) < 3, `${tag}: ch6 sim ${await text('c6Sim')}`); await pick('c6d', 'y2014'); await is('c6Same', /^52\.0%/, 'ch6 2014'); await pick('c6d', 'all'); await is('c6Same', /^50\.8%/, 'ch6 real'); await set('c6N', 80); await is('c6Same', /^>99\.95%/, 'ch6 never 100%'); await pick('c6d', 'equal'); await set('c6N', 23);
  await is('c8Any', /^63\.2%/, 'ch8 default'); ok(Math.abs(await number('c8Days') - 231) < 40, `${tag}: ch8 days ${await text('c8Days')}`); await set('c8N', 0); await is('c8Me', /^0\.036%/, 'ch8 one person'); await is('c8Days', /^0 \//, 'ch8 quiet year'); await set('c8N', 9); await is('c8Days', /^365 \//, 'ch8 crowded'); await set('c8N', 6);
  await is('c9Best', /^3$/, 'ch9 mine'); await is('c9Low', /^1\.9%/, 'ch9 odds'); await click('c9Flip'); await is('c9N', /^50 \//, 'ch9 flipped'); await click('c9H'); await is('c9N', /^1 \//, 'ch9 starts afresh'); for (let k = 0; k < 110; k++) await click(k % 2 ? 'c9H' : 'c9T'); await is('c9N', /^100 \//, 'ch9 full'); await is('c9Best', /^1$/, 'ch9 alternating'); await click('c9Clear'); await is('c9N', /^0 \//, 'ch9 cleared'); await click('c9Hand');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, figure.lab label.chk').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
    out.clip = [...document.querySelectorAll('.btn, .door, .case > *, .read b, .seg label, .ctl .rng > span')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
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
        for (const h of await page.$$('figure.lab, figure.dia, .fal')) { await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(120); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id') || 'lab-list'}.png` }); }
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
