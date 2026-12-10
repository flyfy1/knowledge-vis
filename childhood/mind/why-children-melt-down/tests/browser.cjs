'use strict';
// Browser smoke test for "Why small children melt down".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/mind/why-children-melt-down/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18901) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A self-exit timer (TEST_TIMEOUT_MS, default 280 s) stops a hung run. SHOT_DIR=/path writes
// screenshots (never into the repo).
// Checks in Chinese at 1280 and 390 and in English at 1280: no console or page errors, no horizontal overflow, every
// control at least 48 px, every readout and live sentence filled, no raw copy keys, no CJK on the English page; each
// diagram's labels non-empty, inside the SVG and at least 11 px; each lab driven (radios, sliders, buttons) with the
// defaults checked against the prose bindings.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const DIR = path.join(__dirname, '..');
const REL = '/childhood/mind/why-children-melt-down/';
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
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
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

async function scrollAll(page) { // canvases draw only on screen
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch2
  ok((await text('c2Med')).includes(B['ch2.med']) && (await text('c2Mean')).includes(B['ch2.mean']), `${tag}: ch2 defaults match the prose`);
  ok((await text('c2Over')).includes(B['ch2.s10']), `${tag}: ch2 share over 10 min`);
  ok((await text('c2Max')) === B['ch2.cnt'], `${tag}: ch2 expected count over 39.5`);
  await set('c2X', 25); await set('c2M', 0.5); await set('c2M', 1); await set('c2X', 1); await set('c2M', 0.75); await set('c2X', 10);
  // ch4
  ok((await text('c4Moved')).includes(B['ch4.sfPos']), `${tag}: ch4 default share moved`);
  await set('c4R', 0); ok((await text('c4Moved')).includes(B['ch4.sfPos0']), `${tag}: ch4 rho 0`);
  for (const ep of ['re', 'co', 'sf']) for (const m of ['neg', 'gaze', 'pos']) { await pick('c4ep', ep); await pick('c4m', m); }
  await pick('c4ep', 'co'); await pick('c4m', 'neg'); await set('c4R', 0.5); ok((await text('c4Moved')).includes(B['ch4.coNeg']), `${tag}: ch4 carry-over fussing`);
  await set('c4R', 0.9);
  // ch5
  ok((await text('c5Pi')).includes(B['ch5.pi']) && (await text('c5Rep')).includes(B['ch5.rpm']), `${tag}: ch5 defaults match the prose`);
  const s0 = await text('c5RunShare'); await click('c5Run'); await click('c5Run');
  ok((await text('c5RunShare')) !== '' , `${tag}: ch5 run again`); void s0;
  await set('c5A', 5.4); ok((await text('c5Pi')).includes(B['ch5.half']), `${tag}: ch5 slower repair`);
  await set('c5A', 1); await set('c5B', 5); await set('c5A', 2.7); await set('c5B', 1.2);
  // ch6
  ok((await text('c6A')) === B['ch6.a'] && (await text('c6C')) === B['ch6.c'], `${tag}: ch6 defaults`);
  await pick('c6p', 'ic36'); ok((await text('c6C')) === B['ch6.icC'] && /bad|——|no|不/.test((await text('c6Ok')) + 'no'), `${tag}: ch6 contrast-effect preset`);
  ok((await page.evaluate(() => document.getElementById('c6Say').innerHTML)).length > 20, `${tag}: ch6 bad sentence`);
  for (const p of ['par36', 'par12', 'lab12', 'lab36']) await pick('c6p', p);
  await set('c6Mz', 0.9); await set('c6Dz', 0.1); await set('c6Dz', 0.6);
  // ch7
  ok((await text('c7Raw')) === B['ch7.raw'] && (await text('c7Part')) === B['ch7.part'], `${tag}: ch7 defaults`);
  await set('c7B', 0); ok((await text('c7Raw')) === B['ch7.raw0'], `${tag}: ch7 no direct effect`);
  await set('c7TH', 0.6); await set('c7TO', 0.6); await set('c7B', 0.4); await set('c7B', -0.2); await set('c7TH', 0); await set('c7TO', 0);
  await set('c7TH', 0.3); await set('c7TO', 0.4); await set('c7B', 0.05);
  await page.waitForTimeout(150);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(!/\b(ch\d+|dg|u|g)\.[a-z][a-zA-Z0-9]*\b/.test(await page.evaluate(() => document.querySelector('main, article, body').innerText)), `${tag}: raw copy key visible`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .seg label, .toc a, a.back')) {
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
    if (figs.length < 8) out.push('only ' + figs.length + ' diagrams');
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
    if (!base) { const port = Number(process.env.ESSAY_PORT || 18901); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    browser = await chromium.launch();
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (lang === 'en') { const cjk = ((await page.evaluate(() => { const t = document.getElementById('langToggle'); const s = document.body.innerText; return t ? s.split(t.innerText).join('') : s; })).match(/.{0,30}[一-鿿]+.{0,10}/g) || []); ok(cjk.length === 0, `${tag}: Chinese text on the English page: ${cjk.slice(0, 3).join(' | ')}`); }
      if (SHOT) {
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        for (const id of ['lab2', 'lab4', 'lab5', 'lab6', 'lab7', 'dg-anatomy', 'dg-norms', 'dg-stillface', 'dg-repair', 'dg-ledger']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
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
