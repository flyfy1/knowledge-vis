'use strict';
// Browser test for "Is Play Really Learning?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/learning/why-play-is-learning/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19152) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/childhood/learning/why-play-is-learning/';
const PORT = Number(process.env.ESSAY_PORT || 19152), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  await is('c2N', '4', 'ch2 default'); const s0 = await text('c2Say'); await click('c2B'); await is('c2N', '4', 'ch2 both tells nothing'); ok(await text('c2Say') !== s0, `${tag}: ch2 sentence changes`); await click('c2L'); await is('c2N', '2', 'ch2 left alone'); await click('c2R'); await is('c2N', '1', 'ch2 settled'); await is('c2P', '44', 'ch2 random player after three'); for (let i = 0; i < 14; i++) await click('c2B'); await is('c2N', '1', 'ch2 stays settled'); for (let i = 0; i < 5; i++) { await click('c2New'); await click('c2R'); await click('c2L'); await is('c2N', '1', 'ch2 another box'); }
  await is('c3F', '0.55', 'ch3 default'); await pick('c3w', 'a'); await is('c3F', '1.64', 'ch3 by accident'); await set('c3S', 0); await is('c3A', '2.00', 'ch3 nothing shown'); await set('c3S', 4); await is('c3A', '4.00', 'ch3 all shown'); await pick('c3w', 't'); await set('c3S', 2); await is('c3K', '0.0', 'ch3 gives up at once'); await set('c3Q', 50); await set('c3T', 10); await set('c3S', 3); await set('c3S', 1); await set('c3Q', 10); await set('c3T', 6); await is('c3F', '0.55', 'ch3 back');
  await is('c4O', '38', 'ch4 default'); await is('c4Y', '2', 'ch4 rounds'); await is('c4N', '1', 'ch4 open player'); const late = await text('c4Say'); await pick('c4k', 'one'); ok(await text('c4Say') !== late, `${tag}: ch4 common rule`); await is('c4Y', '0', 'ch4 right from the start'); await set('c4P', 50); await set('c4E', 30); await pick('c4k', 'pair'); await set('c4P', 1); await is('c4Y', '5', 'ch4 slow'); await set('c4P', 5); await set('c4E', 10);
  await is('c5X', '11', 'ch5 default'); await set('c5N', 10); const none = await text('c5X'); await set('c5N', 60); await set('c5E', 0); ok(await text('c5X') === none, `${tag}: ch5 no crossing`); await set('c5E', 100); await set('c5C', 1); await click('c5New'); await set('c5C', 4); await set('c5N', 120); await set('c5E', 30); await is('c5X', '24', 'ch5 harsh'); await set('c5C', 2); await set('c5N', 60);
  await is('c7P0', '33', 'ch7 watching leaves a tie'); for (let i = 0; i < 3; i++) await click('c7A'); await is('c7P2', '33', 'ch7 still a tie'); await set('c7N', 200); for (let i = 0; i < 4; i++) await click('c7B'); ok(parseFloat((await text('c7P2')).replace(/[^\d.]/g, '')) > 90, `${tag}: ch7 third account wins`); await pick('c7w', 'many'); for (let i = 0; i < 4; i++) { await click('c7B'); await click('c7C'); } ok(parseFloat((await text('c7P1')).replace(/[^\d.]/g, '')) > 90, `${tag}: ch7 second account wins`); await click('c7X'); await is('c7P1', '33', 'ch7 cleared'); await click('c7B'); await is('c7P0', await text('c7P1'), 'ch7 lots against usual leave the first two level'); const tied = await text('c7Say'); await click('c7C'); ok(await text('c7Say') !== tied, `${tag}: ch7 the other comparison breaks the tie`); await pick('c7w', 'special'); await pick('c7w', 'along'); await set('c7N', 40);
  for (const id of ['c2Cv', 'c3Cv', 'c4Cv', 'c5Cv', 'c7Cv']) { // each canvas must have drawn something once on screen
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
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 11, `${tag}: ${r.dia} diagrams`);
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
        if (w === 320) for (const [lab, sets] of [['lab2', ['c2B', 'c2L', 'c2R']], ['lab3', [['c3S', 0], ['c3T', 10]]], ['lab4', [['c4P', 1], ['c4E', 30]]], ['lab5', [['c5C', 4], ['c5N', 10]]], ['lab7', ['c7B', 'c7C', 'c7C', 'c7B', 'c7A', 'c7C', 'c7C']]]) {
          for (const x of sets) await page.evaluate(v => { if (typeof v === 'string') document.getElementById(v).click(); else { const e = document.getElementById(v[0]); e.value = v[1]; e.dispatchEvent(new Event('input', { bubbles: true })); } }, x);
          const h = await page.$('#' + lab); await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(150); await h.screenshot({ path: `${SHOTS}/${lang}-320-${lab}-far.png` });
        }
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
