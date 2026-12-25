'use strict';
// Browser test for "How Do Children Learn to Read?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/learning/how-children-learn-to-read/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19104) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/childhood/learning/how-children-learn-to-read/';
const PORT = Number(process.env.ESSAY_PORT || 19104), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, SWEEP || SHOTS ? 1500000 : 400000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise((r, no) => { srv.on('error', no); srv.listen(port, '127.0.0.1', () => r(srv)); }); // EADDRINUSE stops the test
}
const get = u => new Promise((r, no) => http.get(u, s => { let b = ''; s.setEncoding('utf8'); s.on('data', d => { b += d; }); s.on('end', () => r(b)); }).on('error', no));

async function open(browser, base, width, lang, reduced) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), errors = [];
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
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(i => document.getElementById(i).click(), id);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  const settle = async id => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); await page.waitForTimeout(150); };
  const snap = async (lab, what) => { if (SHOTS && !/reduced/.test(tag)) { const e = await page.$('#' + lab); await e.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); await e.screenshot({ path: `${SHOTS}/${tag.replace('@', '-')}-${lab}-${what}.png` }); } };
  const zh = tag.startsWith('zh');

  await settle('c2Cv'); await is('c2N', '3', 'ch2 start'); await click('c2All'); await is('c2N', '24', 'ch2 all letters'); await is('c2B', '0', 'ch2 no misreading');
  await pick('c2m', 'exc'); await is('c2N', '18', 'ch2 exceptions'); await is('c2B', '6', 'ch2 six odd words'); await snap('lab2', 'exc'); await pick('c2m', 'cmp'); await is('c2N', '8', 'ch2 parts'); await is('c2B', '16', 'ch2 parts misread'); await snap('lab2', 'cmp');
  await click('c2None'); await is('c2K', '0', 'ch2 none'); await is('c2N', '0', 'ch2 nothing'); await pick('c2m', 'reg'); await page.evaluate(() => document.querySelector('#c2Signs button[data-k="0"]').click()); await is('c2K', '1', 'ch2 one sign'); ok(await page.evaluate(() => document.querySelector('#c2Signs button').getAttribute('aria-pressed')) === 'true', `${tag}: ch2 pressed state`);

  await settle('c4Cv'); await is('c4V', '98', 'ch4 Finnish'); await is('c4R', '0.64', 'ch4 link'); const says = new Set();
  for (let g = 0; g < 17; g++) { await set('c4G', g); says.add(await text('c4Say')); if (g === 13) await snap('lab4', 'da'); } ok(says.size === 17, `${tag}: ch4 ${says.size} sentences`);
  await set('c4G', 15); await is('c4V', '34', 'ch4 Scottish'); await is('c4A', '\u2014', 'ch4 the youngest group'); await set('c4G', 13); await is('c4A', '2.1', 'ch4 Danish group older'); ok(!/[5-8]\.\d/.test(await page.evaluate(() => document.querySelector('#lab4').innerText)), `${tag}: ch4 shows an age`); await set('c4G', 15); await click('c4D'); await is('c4R', '0.06', 'ch4 link without'); await snap('lab4', 'drop'); await pick('c4w', 'non'); await is('c4V', '29', 'ch4 nonwords'); await is('c4R', '−0.04', 'ch4 nonword link'); await set('c4G', 8); await snap('lab4', 'non');

  await settle('c5Cv'); await is('c5W', '62', 'ch5 start'); await is('c5T', '72', 'ch5 share'); const mid = await text('c5Say'); await set('c5P', 0); await is('c5W', '0', 'ch5 never right'); ok(await text('c5Say') !== mid, `${tag}: ch5 zero sentence`); await snap('lab5', 'zero'); await set('c5P', 100); await snap('lab5', 'full'); await set('c5N', 0); await is('c5W', '0', 'ch5 no reading'); await set('c5P', 40); await set('c5N', 2000); await is('c5W', '62', 'ch5 half the chance, twice the reading'); await set('c5K', 8); await snap('lab5', 'eight');

  await settle('c6L'); await is('c6N', '8', 'ch6 no clue');
  await click('c6So'); await is('c6N', '4', 'ch6 sound'); await click('c6Se'); await is('c6N', '1', 'ch6 two clues'); await snap('lab6', 'bear'); await pick('c6i', 'e'); await is('c6N', '1', 'ch6 one'); await is('c6Say', 'an', 'ch6 the wrong word'); await snap('lab6', 'one');
  await pick('c6i', 'f'); await is('c6N', '1', 'ch6 river'); await is('c6Say', zh ? '\u6876' : 'bucket', 'ch6 the wrong word'); await click('c6Pa'); await is('c6N', '0', 'ch6 clash'); await snap('lab6', 'clash'); await pick('c6i', 'd'); await is('c6N', '1', 'ch6 lake'); await pick('c6i', 'a'); ok(await page.evaluate(() => document.getElementById('c6Pa').disabled), `${tag}: ch6 no meaning part in English`);

  await settle('c8Cv'); await is('c8A', '48', 'ch8 start'); await is('c8Gw', '8.0', 'ch8 words'); await is('c8Gl', '6.0', 'ch8 speech'); const s1 = await text('c8Say'); await click('c8Swap'); await is('c8A', '48', 'ch8 swapped'); ok(await text('c8Say') !== s1, `${tag}: ch8 the other side`); await set('c8W', 0); await is('c8A', '0', 'ch8 zero'); await snap('lab8', 'zero'); await set('c8W', 100); await set('c8L', 100); await is('c8A', '100', 'ch8 full'); await is('c8Gw', '0.0', 'ch8 nothing to add'); await snap('lab8', 'full'); await set('c8W', 30); await set('c8L', 90); await snap('lab8', 'narrow');

  await settle('c9Cv'); await is('c9Ro', zh ? '2' : '8', 'ch9 start'); const total = Number(await text('c9N')); ok(total === (zh ? 43 : 32), `${tag}: ch9 looks ${total}`);
  for (let k = 1; k < total; k++) { await click('c9Next'); if (k === 4) await snap('lab9', 'fifth'); } await is('c9I', String(total), 'ch9 end'); ok(await page.evaluate(() => document.getElementById('c9Next').disabled), `${tag}: ch9 stops at the end`); await snap('lab9', 'end'); await set('c9R', 16); await is('c9I', '1', 'ch9 back to the start'); await snap('lab9', 'wide');
  for (const id of ['c2Cv', 'c4Cv', 'c5Cv', 'c8Cv', 'c9Cv']) { // each canvas must have drawn something once on screen
    await settle(id); let drawn = false;
    for (let k = 0; k < 50 && !drawn; k++) { await page.waitForTimeout(100); drawn = await page.evaluate(i => { const c = document.getElementById(i), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let p = 3; p < d.length; p += 4) if (d[p]) return true; return false; }, id); }
    ok(drawn, `${tag}: ${id} never drew`);
  }
}

async function check(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], svg: [], ctl: [] }, W = window.innerWidth;
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 47.5) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('.ctl label, .seg, .read div').forEach(e => { const p = e.getBoundingClientRect(); [...e.children].forEach(k => { const b = k.getBoundingClientRect(); if (b.width && (b.left < p.left - 1.5 || b.right > p.right + 1.5) && getComputedStyle(k).opacity !== '0') out.ctl.push(k.textContent.slice(0, 24)); }); });
    document.querySelectorAll('figure.dia svg').forEach(s => {
      const o = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].map(t => [t.textContent, t.getBoundingClientRect()]), id = s.closest('figure').id, sizes = [...s.querySelectorAll('text')].map(t => parseFloat(t.getAttribute('font-size')));
      T.forEach(([x, b], i) => {
        if (!x.trim()) out.svg.push(id + ' empty label'); if (b.left < o.left - 0.5 || b.right > o.right + 0.5 || b.top < o.top - 1 || b.bottom > o.bottom + 1) out.svg.push(`${id} "${x}" outside`);
        const px = sizes[i] * o.width / 360; if (px < 11) out.svg.push(`${id} label ${px.toFixed(1)} px`);
        T.slice(i + 1).forEach(([y, c]) => { if (b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 3 && c.top < b.bottom - 3) out.svg.push(`${id} "${x}" × "${y}"`); });
      });
      if (o.left < -1 || o.right > W + 1) out.svg.push(id + ' outside the page');
    });
    const txt = document.body.innerText;
    out.dia = document.querySelectorAll('figure.dia').length; out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b|\{\w+\}/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中' && !/^[\u6674\u6e56\u6c5f\u5c71\u65e5\u9752\u5c0f\u8239\u6162\u5730\u5f00\u51fa\u4e86\u6e2f\u53e3\u5916\u9762\u5927]$/.test(s)).slice(0, 5); // single characters shown as examples
    return out;
  });
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 9, `${tag}: ${r.dia} diagrams`);
  for (const k of ['empty', 'small', 'svg', 'ctl', 'raw']) ok(r[k].length === 0, `${tag}: ${k}: ${r[k].join(' | ')}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  let sweepCode = 0;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const f of ['index.html', 'app.js', 'models.js']) ok(await get(base + REL + f) === fs.readFileSync(path.join(DIR, f), 'utf8'), `port ${PORT} serves another ${f}`);
    if (fails.length) throw new Error(fails.join());
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [1280, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced);
      await check(page, tag, lang);
      await drive(page, tag);
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && !reduced) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(150); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      await page.__ctx.close();
    }
    await browser.close();
    if (SWEEP) sweepCode = await new Promise(r => spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('close', r));
  } finally {
    await browser.close().catch(() => {});
    srv.close();
    clearTimeout(guard);
  }
  if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  if (SWEEP) console.log(`canvas sweep exit code ${sweepCode}`);
  process.exit(fails.length || sweepCode ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
