'use strict';
// Browser test for "How Do Children Learn to Count?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/learning/how-children-learn-to-count/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19100) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/childhood/learning/how-children-learn-to-count/';
const PORT = Number(process.env.ESSAY_PORT || 19100), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  const press = (box, n) => page.evaluate(([b, x]) => document.querySelector(`#${b} button[data-n="${x}"]`).click(), [box, n]);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  const settle = async id => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); await page.waitForTimeout(150); };
  const snap = async (lab, what) => { if (SHOTS && !/reduced/.test(tag)) { const e = await page.$('#' + lab); await page.waitForTimeout(200); await e.screenshot({ path: `${SHOTS}/${tag.replace('@', '-')}-${lab}-${what}.png` }); } };
  const until = async (id, re) => { for (let k = 0; k < 80; k++) { if (re.test(await text(id))) return true; await page.waitForTimeout(100); } return false; };

  await settle('c1Cv'); const last = [6, 6, 5, 7, 7, 7, 7, 8], real = [6, 7, 5, 7, 6, 7, 6, 8], says = new Set();
  for (let k = 0; k < 8; k++) { ok(await until('c1L', /\d/), `${tag}: ch1 puppet ${k} finishes`); await is('c1L', String(last[k]), `ch1 last word ${k}`); await pick('c1g', 'each'); await is('c1N', String(real[k]), `ch1 true number ${k}`); says.add(await text('c1Say')); if (k === 1) await snap('lab1', 'answered'); if (k < 7) await click('c1New'); }
  ok(says.size === 8, `${tag}: ch1 ${says.size} different explanations`);

  await settle('c2Cv');
  for (const mode of ['s', 'g']) { await pick('c2m', mode); for (let k = 0; k < 2; k++) { await click('c2Go'); ok(await page.evaluate(() => document.getElementById('c2Go').disabled), `${tag}: ch2 button waits`); await page.waitForTimeout(420); await press('c2Ans', 5); ok(/\d/.test(await text('c2N')) && (await text('c2A')) === '5', `${tag}: ch2 answer shown`); await page.waitForTimeout(500); } await snap('lab2', mode); }

  await is('c3P', '93', 'ch3 default'); await pick('c3p', 'b'); await is('c3P', '93', 'ch3 same ratio'); await settle('c3Cv'); await pick('c3s', 'area'); await is('c3A', '1.00', 'ch3 equal area'); await snap('lab3', 'area'); await pick('c3s', 'same'); await pick('c3p', 'e'); await is('c3P', '70', 'ch3 8 and 10'); await is('c3X', '30', 'ch3 wrong'); await set('c3W', 0.05); await is('c3P', '100', 'ch3 sharp'); await set('c3W', 0.6); await is('c3P', '60', 'ch3 blurred'); await click('c3New'); await snap('lab3', 'blur'); await pick('c3p', 'a'); await set('c3W', 0.3);

  await settle('c4Cv'); const start = await text('c4Say'); await click('c4Show'); ok(await text('c4Say') !== start, `${tag}: ch4 asks for a request first`);
  for (const q of [1, 2, 3, 4, 5, 6, 3, 4]) await press('c4Ask', q); await is('c4N', '8', 'ch4 requests'); await snap('lab4', 'asked'); await pick('c4g', '3'); await click('c4Show'); ok(/44.*2.*9.*4.*5/.test(await text('c4Say')), `${tag}: ch4 ages after the reveal: ${await text('c4Say')}`); ok((await text('c4B')).length > 1 || /[\u4e00-\u9fff]/.test(await text('c4B')), `${tag}: ch4 best match`); await snap('lab4', 'shown'); await click('c4New'); await is('c4N', '0', 'ch4 new child');

  await set('c6N', 99); await is('c6E', '27', 'ch6 English'); await is('c6Z', '10', 'ch6 Chinese'); await pick('c6r', 'p'); await is('c6E', '17', 'ch6 pieces'); await set('c6N', 13); await is('c6Ew', 'thirteen', 'ch6 name'); await settle('c6Cv'); await snap('lab6', 'pieces'); await set('c6N', 100); await is('c6Z', '11', 'ch6 hundred'); await set('c6N', 4); await is('c6E', '4', 'ch6 small'); await pick('c6r', 'w'); await set('c6N', 23);

  await is('c8X', '61', 'ch8 all'); await is('c8N', '86', 'ch8 on'); await click('c8Swap'); await is('c8N', '91', 'ch8 swapped'); await set('c8S', 0); await is('c8X', '100', 'ch8 no slips'); await set('c8A', 9); await set('c8B', 9); await set('c8S', 20); await settle('c8Cv'); await snap('lab8', 'long'); await set('c8A', 3); await set('c8B', 5); await set('c8S', 3);
  for (const id of ['c1Cv', 'c2Cv', 'c3Cv', 'c4Cv', 'c6Cv', 'c8Cv']) { // each canvas must have drawn something once on screen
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
