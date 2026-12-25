'use strict';
// Browser test for "Does Praise Help Children?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/parenting/does-praise-help-children/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19135) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/childhood/parenting/does-praise-help-children/';
const PORT = Number(process.env.ESSAY_PORT || 19135), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  await is('c2P', '28', 'ch2 default'); await is('c2T', '44', 'ch2 one of three'); await is('c2W', '8', 'ch2 wrong way'); const small = await text('c2Say'); await set('c2D', 0); await is('c2P', '5%', 'ch2 no difference'); ok(await text('c2Say') !== small, `${tag}: ch2 sentence changes`); await set('c2D', 1); await is('c2P', '>99', 'ch2 large'); await set('c2N', 600); await click('c2New'); await set('c2N', 30); await set('c2D', 0.5); await set('c2N', 95); await is('c2P', '93', 'ch2 half an SD'); await set('c2D', 0.2);
  await is('c3H', '2 / 20', 'ch3 default'); await is('c3N', '5.0', 'ch3 belief needed'); await set('c3A', 4); await is('c3H', '20 / 20', 'ch3 practice works'); await set('c3B', 4); await is('c3H', '0 / 20', 'ch3 never starts'); await set('c3C', 0.5); await is('c3H', '20 / 20', 'ch3 failure hurts less'); await set('c3C', 2); await is('c3N', '7.5', 'ch3 hurts more'); await set('c3B', 6); await set('c3A', 2); await set('c3C', 1);
  await is('c5P', '78', 'ch5 default'); await is('c5G', '1,300', 'ch5 per group'); await set('c5D', 0); await is('c5P', '50', 'ch5 nothing works'); await click('c5New'); await set('c5D', 0.6); await is('c5P', '>99', 'ch5 large'); await set('c5N', 30); await set('c5D', 0.11); await set('c5N', 100);
  await is('c6M', '0.055', 'ch6 average'); await is('c6P', '71', 'ch6 default'); await set('c6N', 2); await is('c6P', '11', 'ch6 a thousand pupils'); await is('c6L', '0.10', 'ch6 luck'); const weak = await text('c6Say'); await click('c6Same'); ok(await text('c6Say') !== weak, `${tag}: ch6 same`); await click('c6New'); await set('c6N', 0); await click('c6Same'); await set('c6B', 0.1); const flat = await text('c6P'); await click('c6Same'); ok(await text('c6P') === flat, `${tag}: ch6 nothing to see`); await click('c6Same'); await set('c6B', 0.01); await set('c6N', 5);
  await is('c8S', '38', 'ch8 default'); await is('c8P', '76', 'ch8 positive'); await is('c8R', '0.19', 'ch8 range'); await pick('c8x', 'bu'); await is('c8R', '0.35', 'ch8 second preset'); await pick('c8x', 'ti'); await is('c8R', '0.40', 'ch8 third preset'); await set('c8T', 0); await is('c8S', '0%', 'ch8 no real spread'); ok(await page.evaluate(() => !document.querySelector('input[name="c8x"]:checked')), `${tag}: ch8 own settings clear the preset`); await set('c8M', -0.1); await set('c8T', 0.3); await click('c8New'); await set('c8N', 100); await set('c8N', 500); await pick('c8x', 'mb');
  for (const id of ['c2Cv', 'c3Cv', 'c5Cv', 'c6Cv', 'c8Cv']) { // each canvas must have drawn something once on screen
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
        if (w === 320) for (const [lab, sets] of [['lab2', [['c2D', 1], ['c2N', 30]]], ['lab3', [['c3B', 10], ['c3A', 0], ['c3C', 2]]], ['lab5', [['c5D', 0], ['c5N', 30]]], ['lab6', [['c6N', 0], ['c6S', 90]]], ['lab8', [['c8M', 0.4], ['c8T', 0.3]]]]) {
          for (const [id, v] of sets) await page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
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
