'use strict';
// Browser test for "The Marshmallow Test and Self-Control".
// Usage: NODE_PATH=<a node_modules with playwright> node childhood/mind/can-children-wait/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18986; fails if the port is taken) and closes it at the
// end, unless ESSAY_BASE_URL points at a running one; either way the page served must be this checkout's file. SHOT_DIR
// writes screenshots (never into the repo).
// Checks in both languages at 1280, 390 and 320 px, plus one pass with reduced motion: no errors, no horizontal overflow,
// targets at least 48 px, readouts filled, no raw keys, no CJK in English, diagram labels inside the drawing and at least
// 11 px, every canvas drawn once in view, every lab driven, defaults equal to the prose numbers.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const DIR = path.join(__dirname, '..');
const REL = '/childhood/mind/can-children-wait/';
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const killer = setTimeout(() => { console.error('FAIL: timed out'); process.exit(2); }, Number(process.env.TEST_TIMEOUT_MS || 280000));

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise((r, no) => { srv.once('error', no); srv.listen(port, '127.0.0.1', () => r(srv)); });
}

async function open(browser, base, width, lang, motion) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: motion || 'no-preference' });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance|googletagmanager|google-analytics/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.route(u => !/^https?:\/\/(127\.0\.0\.1|localhost)/.test(String(u)), r => r.abort()); // no third-party fetches in tests
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true);
  page.__errors = errors;
  return page;
}

async function drawn(page, id) { // canvases draw only on screen: bring one into view and poll until it has pixels
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
  return page.waitForFunction(id => {
    const c = document.getElementById(id), b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || !c.width) return false;
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) k++; return k > 300;
  }, id, { timeout: 5000 }).then(() => true, () => false);
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const is = async (id, part, m) => { const s = await text(id); ok(s.includes(part), `${tag}: ${m}: "${s}" lacks "${part}"`); };
  for (const id of ['c2Cv', 'c3Cv', 'c4Cv', 'c6Cv', 'c8Cv']) ok(await drawn(page, id), `${tag}: ${id} not drawn`);
  await is('c2Range', B['ch2.lo'], 'ch2 low'); await is('c2Range', B['ch2.hi'], 'ch2 high'); await is('c2P42', B['ch2.p42'] + '%', 'ch2 p42');
  await set('c2N', 550); await is('c2Range', B['ch2.bLo'], 'ch2 at 550'); await set('c2R', 0.6); await set('c2N', 20); await set('c2R', 0);
  await is('c3Raw', B['ch3.mRaw'], 'ch3 raw'); await is('c3Share', B['ch3.mShare'], 'ch3 share'); await is('c3Train', B['ch3.mAdj'], 'ch3 training, background first');
  await pick('c3w', 'path'); await is('c3Raw', B['ch3.mRaw'], 'ch3 raw after turning the arrow'); await is('c3Train', B['ch3.mRaw'], 'ch3 training, waiting first');
  await pick('c3w', 'back'); await set('c3A', 0); ok(await text('c3Raw') === await text('c3Adj'), `${tag}: ch3 lines meet at a = 0`);
  await set('c3A', 0.6); await set('c3G', 0.8); await set('c3B', 0.5); await is('c3Raw', '—', 'ch3 impossible setting');
  await is('c4Lim', B['ch4.lim'], 'ch4 limit'); await is('c4Quit', B['ch4.quit'], 'ch4 quit'); await is('c4Five', B['ch4.r5'], 'ch4 after five');
  await set('c4K', 0.4); await is('c4Quit', B['ch4.quitk'], 'ch4 k .4'); await set('c4K', 0.81); await set('c4M', 2); await is('c4Quit', B['ch4.quit2'], 'ch4 m 2');
  await pick('c4b', 'bell'); ok(!/\d/.test(await text('c4Quit')), `${tag}: ch4 roughly known never quits`); await set('c4C', 10); await set('c4M', 1.1); ok(!/\d/.test(await text('c4Quit')), `${tag}: ch4 does not start`); await pick('c4b', 'long');
  await is('c6P', B['ch6.p48'] + '%', 'ch6 at four'); await is('c6O', B['ch6.l48'] + '%', 'ch6 other wording'); await set('c6A', 36); await is('c6P', M.fmt(M.passSort(36) * 100, 0) + '%', 'ch6 at three'); await click('c6Lab'); await set('c6A', 48); await is('c6P', B['ch6.l48'] + '%', 'ch6 label');
  await click('c6L'); await click('c6Go'); // a bin before the start does nothing; then play a perfect game, then a sloppy one
  for (let i = 0; i < 16; i++) { const red = await page.evaluate(() => document.getElementById('c6Bs').style.display === 'none'); await click(i < 8 ? (red ? 'c6Rb' : 'c6L') : (red ? 'c6L' : 'c6Rb')); }
  ok(/(错了 0|Mistakes: 0)/.test(await text('c6Res')), `${tag}: ch6 perfect game: ${await text('c6Res')}`); await click('c6L');
  await click('c6Go'); for (let i = 0; i < 16; i++) { const red = await page.evaluate(() => document.getElementById('c6Bs').style.display === 'none'); await click(red ? 'c6Rb' : 'c6L'); }
  ok(/(错了 8|Mistakes: 8)/.test(await text('c6Res')), `${tag}: ch6 old rule kept: ${await text('c6Res')}`);
  await is('c8F', '0.11', 'ch8 far'); await is('c8P', B['ch8.psFar'], 'ch8 chance'); await is('c8Nn', B['ch8.nNear'], 'ch8 n'); await is('c8Nf', '1,298', 'ch8 far n'); await set('c8S', 0); await is('c8Nf', '—', 'ch8 nothing shared'); await set('c8D', 1); await set('c8S', 100);
  for (const id of ['c2Cv', 'c3Cv', 'c4Cv', 'c6Cv', 'c8Cv']) ok(await drawn(page, id), `${tag}: ${id} not drawn after driving`);
  const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => e.id)); ok(!empty.length, `${tag}: empty ${empty.join()}`);
  ok(!/\b(ch\d+|dg|u|g)\.[a-z][a-zA-Z0-9]*\b/.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .seg label, .chk, .toc a, a.back')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output, span')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 12))); } }
    return out;
  });
  r.forEach(m => fails.push(`${tag}@${width}: ${m}`)); checks++;
}

async function diagrams(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    const figs = document.querySelectorAll('figure.dia');
    if (figs.length < 12) out.push('only ' + figs.length + ' diagrams');
    for (const fig of figs) {
      const svg = fig.querySelector('svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      const vb = svg.viewBox.baseVal;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s || /^dg\./.test(s)) { out.push(fig.id + ': empty label'); continue; }
        const fs = parseFloat(getComputedStyle(t).fontSize) * k; if (fs < 11) out.push(`${fig.id}: "${s}" ${fs.toFixed(1)}px`);
        const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, browser = null, base = process.env.ESSAY_BASE_URL;
  try {
    if (!base) { const port = Number(process.env.ESSAY_PORT || 18986); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    ok(await (await fetch(base + REL + 'app.js')).text() === fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), 'the server does not serve this checkout');
    browser = await chromium.launch();
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'reduce']]) {
      const page = await open(browser, base, w, lang, motion), tag = `${lang}@${w}${motion ? '-reduced' : ''}`;
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (lang === 'en') { const cjk = ((await page.evaluate(() => { const t = document.getElementById('langToggle'); const s = document.body.innerText; return t ? s.split(t.innerText).join('') : s; })).match(/.{0,30}[一-鿿]+.{0,10}/g) || []); ok(cjk.length === 0, `${tag}: Chinese text on the English page: ${cjk.slice(0, 3).join(' | ')}`); }
      if (SHOT && !motion) {
        await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        for (const n of [2, 3, 4, 6, 8]) { await drawn(page, `c${n}Cv`); await (await page.$('#lab' + n)).screenshot({ path: path.join(SHOT, `${tag}-lab${n}.png`) }); }
        for (const f of await page.$$('figure.dia')) await f.screenshot({ path: path.join(SHOT, `${tag}-${await f.getAttribute('id')}.png`) });
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving', w);
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    if (browser) await browser.close();
    if (srv) srv.close();
    clearTimeout(killer);
  }
  console.log(`${checks - fails.length}/${checks} checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})().catch(e => { console.error('FAIL ' + (e && e.stack || e)); process.exit(1); });
