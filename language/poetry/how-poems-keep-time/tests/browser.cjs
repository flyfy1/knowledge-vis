'use strict';
// Browser test for "How Poems Keep Time".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node language/poetry/how-poems-keep-time/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19050) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/language/poetry/how-poems-keep-time/';
const PORT = Number(process.env.ESSAY_PORT || 19050), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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

async function drive(page, tag, reduced) {
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(i => document.getElementById(i).click(), id);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  // every canvas really paints once it is on screen (polled for up to 5 s: smooth scrolling and on-screen drawing take time)
  for (const id of ['c8Cv1', 'c8Cv2', 'c9Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  const choose = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const tap = sel => page.evaluate(s => document.querySelector(s).click(), sel);
  const zh = tag.startsWith('zh'), html = id => page.evaluate(i => document.getElementById(i).innerHTML, id), aud = () => page.evaluate(() => window.__poemAudio());
  ok(!(await aud()).ctx, `${tag}: no sound before a press`);
  await is('c3U', '64', 'ch3 readings'); await is('c3U', '12', 'ch3 usual readings'); await click('c3Strict'); await is('c3B', '5', 'ch3 strict'); await is('c3C', '0', 'ch3 strict fits the dictionary'); await tap('#c3S [data-y="2"]'); await is('c3C', '1', 'ch3 against the dictionary'); ok(/<em>1<\/em>|: 1/.test(await html('c3Say')) || zh, `${tag}: ch3 conflict said`); await choose('c3L', 'batter'); { const seen = new Set(); for (let k = 0; k < 8; k++) { await click('c3Next'); seen.add(await page.evaluate(() => [...document.querySelectorAll('#c3S .sy')].map(e => e.getAttribute('aria-pressed')).join())); await is('c3C', '0', 'ch3 usual reading keeps the dictionary'); } ok(seen.size === 8, `${tag}: ch3 eight different readings, got ${seen.size}`); } await choose('c3L', 'minds'); await click('c3Guess');
  await is('c4Left', '4', 'ch4 four forms'); await is('c4All', '65,536', 'ch4 all'); await tap('#c4P [data-k="A"]'); await is('c4Left', '1', 'ch4 one way on'); await tap('#c4P [data-k="A"]'); await is('c4Left', '0', 'ch4 broken'); await click('c4Undo'); await click('c4Auto'); await is('c4K', '8', 'ch4 finished'); await pick('c4n', '7'); await pick('c4l', '4'); await is('c4K', '4', 'ch4 quatrain'); await is('c4All', '256', 'ch4 quatrain all'); await is('c4Left', '1', 'ch4 quatrain legal'); await click('c4Clear'); await tap('#c4P [data-k="B"]'); await tap('#c4P [data-k="a"]');
  for (const [id, off, r] of [['guanque', '0', ''], ['jiande', '0', ''], ['baidi', '0', ''], ['chunwang', '0', ''], ['yueye', '0', ''], ['wusong', '0', ''], ['caoyuan', '0', ''], ['denggao', '0', ''], ['saishang', '0', ''], ['huanghe', '4', '']]) { await pick('c6h', 'then'); await choose('c6P', id); await is('c6Off', off, `ch6 ${id}`); await pick('c6h', 'now'); ok(!/ch6\./.test(await text('c6Say')) && !/[{}]/.test(await text('c6Say')), `${tag}: ch6 sentence ${id}`); }
  await choose('c6P', 'chunwang'); await pick('c6h', 'now'); await is('c6Off', '2', 'ch6 Mandarin'); await tap('#c6Poem [data-c="0-0"]'); await is('c6Info', 'guó', 'ch6 note'); await choose('c6P', 'huanghe'); await tap('#c6Poem [data-c="0-0"]'); await is('c6Info', 'xī', 'ch6 entering tone');
  await is('c8A', '11%', 'ch8 one line'); await set('c8N', 14); await is('c8B', zh ? '万亿' : 'trillion', 'ch8 fourteen lines'); await pick('c8h', 'strict'); await set('c8N', 1); await is('c8A', '1,300', 'ch8 strict'); await is('c8D', '0.6%', 'ch8 counted'); await pick('c8l', 'zh'); await is('c8A', '13%', 'ch8 Chinese strict'); await pick('c8h', 'usual'); await set('c8N', 8); await is('c8B', zh ? '2,500 万' : '25 million', 'ch8 eight lines');
  await is('c9R', '300', 'ch9 as spoken'); await is('c9Say', '3.1', 'ch9 ratio'); await set('c9E', 100); await is('c9R', '620', 'ch9 evened out'); await set('c9P', 400); await is('c9Say', '700', 'ch9 over the line end'); await pick('c9l', 'even'); await is('c9C', '0%', 'ch9 even line'); await pick('c9l', 'clash'); await set('c9E', 50);
  for (const id of ['c3Play', 'c6Play', 'c9Play']) { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); await page.click('#' + id); await page.waitForTimeout(900); const a = await aud(); ok(a.playing === id, `${tag}: ${id} plays`); ok(await page.evaluate(i => document.getElementById(i).getAttribute('aria-pressed') === 'true', id), `${tag}: ${id} pressed`); if (id !== 'c9Play') ok(await page.evaluate(() => document.querySelectorAll('.at').length) === 1, `${tag}: ${id} marker`); }
  await page.click('#c9Play'); ok((await aud()).playing === null, `${tag}: stop`); await page.click('#c3Play'); await page.waitForTimeout(4300); ok((await aud()).playing === null && await page.evaluate(() => document.querySelectorAll('.at').length) === 0, `${tag}: a line ends by itself`);
}

async function check(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], svg: [], ctl: [] }, W = window.innerWidth;
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 47.5) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('.ctl label, .seg, .read div, .syls, .ft, .rows li, .poem .ln, .btns, .sel').forEach(e => { const p = e.getBoundingClientRect(); [...e.children].forEach(k => { const b = k.getBoundingClientRect(); if (b.width && (b.left < p.left - 1.5 || b.right > p.right + 1.5) && getComputedStyle(k).opacity !== '0') out.ctl.push(k.textContent.slice(0, 24)); }); });
    document.querySelectorAll('figure.dia svg').forEach(s => {
      const o = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].map(t => [t.textContent, t.getBoundingClientRect()]), id = s.closest('figure').id;
      T.forEach(([x, b], i) => {
        if (!x.trim()) out.svg.push(id + ' empty label'); if (b.left < o.left - 0.5 || b.right > o.right + 0.5 || b.top < o.top - 1 || b.bottom > o.bottom + 1) out.svg.push(`${id} "${x}" outside`);
        const px = 14 * o.width / 360; if (px < 11) out.svg.push(`${id} label ${px.toFixed(1)} px`);
        T.slice(i + 1).forEach(([y, c]) => { if (b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 3 && c.top < b.bottom - 3) out.svg.push(`${id} "${x}" × "${y}"`); });
      });
      if (o.left < -1 || o.right > W + 1) out.svg.push(id + ' outside the page');
    });
    const txt = document.body.innerText;
    out.dia = document.querySelectorAll('figure.dia').length; out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b|\{\w+\}/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中' && s.length > 7).concat(txt.match(/[\u3000-\u303f\uff00-\uffef]/g) || []).slice(0, 5);
    if (/&#x|&amp;/.test(txt)) out.raw.push('raw entity'); return out;
  });
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 8, `${tag}: ${r.dia} diagrams`);
  for (const k of ['empty', 'small', 'svg', 'ctl', 'raw']) ok(r[k].length === 0, `${tag}: ${k}: ${r[k].join(' | ')}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  let sweepCode = 0;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const f of ['index.html', 'app.js', 'models.js', 'data.js']) ok(await get(base + REL + f) === fs.readFileSync(path.join(DIR, f), 'utf8'), `port ${PORT} serves another ${f}`);
    if (fails.length) throw new Error(fails.join());
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [1280, 'en', true], [320, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced);
      await check(page, tag, lang);
      await drive(page, tag, reduced);
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && !reduced) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` });
        await page.evaluate(() => document.querySelectorAll('body *').forEach(x => { if (getComputedStyle(x).position === 'fixed') x.style.setProperty('visibility', 'hidden', 'important'); }));
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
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
