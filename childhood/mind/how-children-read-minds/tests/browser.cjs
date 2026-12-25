'use strict';
// Browser test for "Theory of Mind (how-children-read-minds)".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/mind/how-children-read-minds/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19128) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/childhood/mind/how-children-read-minds/';
const PORT = Number(process.env.ESSAY_PORT || 19128), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  const settle = id => page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
  const L = tag.startsWith('zh') ? { bas: '篮子', box: '盒子' } : { bas: 'basket', box: 'box' }, four = async (a, m) => { for (const [i, id] of ['c1M', 'c1B', 'c1Bm', 'c1Mb'].entries()) await is(id, a[i], 'ch1 ' + m + ' ' + id); };
  await four([L.bas, L.box, L.bas, L.bas], 'classic'); const first = await text('c1Say'); await click('c1Zero'); await four([L.bas, L.bas, L.bas, L.bas], 'start'); await pick('c1m', 'window'); await click('c1Move'); await four([L.box, L.box, L.bas, L.box], 'peeking'); ok(await text('c1Say') !== first, `${tag}: ch1 sentence changes`);
  await click('c1Hide'); await is('c1M', '?', 'ch1 hidden'); await click('c1Hide'); await pick('c1b', 'out'); await click('c1Move'); await four([L.bas, L.box, L.bas, L.box], 'Bo away'); await click('c1Classic');
  await is('c2R', '41', 'ch2 default'); await set('c2A', 44); await is('c2R', '50', 'ch2 at 44'); await is('c2H', '44', 'ch2 half'); await pick('c2x', 'trick'); await is('c2R', '66', 'ch2 trick'); await pick('c2x', 'jp'); await is('c2R', '40', 'ch2 Japan'); await pick('c2x', 'plain'); await click('c2All'); await is('c2H', '39', 'ch2 all data'); await pick('c2x', 'jp'); await is('c2H', '48', 'ch2 no stacking'); ok(await page.evaluate(() => { const e = document.getElementById('c2All'); return e.disabled && !e.checked; }), `${tag}: ch2 all data is off for other settings`); await pick('c2x', 'plain'); await set('c2A', 72); await set('c2A', 30); await is('c2W', '78', 'ch2 at 30'); await set('c2A', 40);
  await is('c3F', '83', 'ch3 default'); await is('c3G', '19', 'ch3 guess'); await set('c3S', 0); await set('c3O', 0); await is('c3F', '100', 'ch3 tidy'); await is('c3Q', '83', 'ch3 wrong ruler'); await pick('c3x', 'china'); await is('c3F', '83', 'ch3 other order'); await click('c3New'); await set('c3S', 30); await set('c3S', 4); await set('c3O', 30); await pick('c3x', 'west');
  await is('c5C', '6', 'ch5 takes the lead'); const copy = await text('c5B'); await set('c5N', 7); ok(await text('c5B') !== copy, `${tag}: ch5 the lead changes`); await set('c5L', 3); await is('c5C', '2', 'ch5 fewer lucky'); await set('c5W', 0); await set('c5N', 40); ok(await text('c5B') === copy, `${tag}: ch5 no mistakes, no change`); await set('c5N', 0); await set('c5L', 6); await set('c5W', 1); await set('c5N', 4);
  await is('c7P', '58', 'ch7 default'); await is('c7V', '2.9', 'ch7 explained'); await click('c7L'); await is('c7Y', '/ 1', 'ch7 one guess'); ok(await page.evaluate(() => document.getElementById('c7Rt').disabled), `${tag}: ch7 one guess per pair`); await click('c7Next'); await click('c7Rt'); await is('c7Y', '/ 2', 'ch7 two guesses'); await click('c7Run'); await is('c7Q', '/ 200', 'ch7 run'); await set('c7R', 0); await is('c7P', '50', 'ch7 no link'); await set('c7R', 0.17); await click('c7L');
  for (const id of ['c1Cv', 'c2Cv', 'c3Cv', 'c5Cv', 'c7Cv']) { // each canvas must have drawn something once on screen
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
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 13, `${tag}: ${r.dia} diagrams`);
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
