'use strict';
// Browser smoke test for "What Computing Is, and What Can Never Be Computed".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/foundations/what-computers-cannot-compute/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18932) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A self-exit timer (TEST_TIMEOUT_MS, default 240 s) stops a hung run. Third-party requests
// are blocked. SHOT_DIR=/path writes screenshots (never into the repo). Uses the installed Chrome (channel 'chrome').
// Checks in Chinese at 1280 and 390 and in English at 1280: no console or page errors, no horizontal overflow, every
// control at least 48 px, readouts and live sentences filled, no raw copy keys, no CJK on the English page, diagram
// labels inside their SVGs and at least 11 px; each lab driven, with its defaults checked against the prose bindings.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const DIR = path.join(__dirname, '..');
const REL = '/computing/foundations/what-computers-cannot-compute/';
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const killer = setTimeout(() => { console.error('FAIL: timed out'); process.exit(2); }, Number(process.env.TEST_TIMEOUT_MS || 240000));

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
  await page.route(u => !/^https?:\/\/(127\.0\.0\.1|localhost)/.test(String(u)), r => r.abort());
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true);
  page.__errors = errors;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(20); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch2: the stepper
  await click('c2End');
  ok((await text('c2Steps')) === B['ch2.incSteps'] && (await text('c2Say')).includes(B['ch2.incOut']), `${tag}: ch2 add-one runs ${B['ch2.incSteps']} steps to ${B['ch2.incOut']}`);
  await click('c2Reset'); await click('c2Step'); await click('c2Step');
  ok((await text('c2Steps')) === '2', `${tag}: ch2 two single steps`);
  for (const [id, key] of [['paren', 'ch2.parenSteps'], ['bb2', 'ch2.bb2Steps'], ['bb3', 'ch2.bb3Steps'], ['bb3s', 'ch2.bb3sSteps'], ['bb4', 'ch2.bb4Steps']]) {
    await pick('c2p', id); await click('c2End');
    ok((await text('c2Steps')) === B[key], `${tag}: ch2 ${id} halts after ${B[key]} steps`);
  }
  await pick('c2p', 'bb4'); await click('c2End');
  ok((await text('c2Ones')) === B['ch2.bb4Ones'], `${tag}: ch2 bb4 ones`);
  await pick('c2p', 'loop'); await click('c2End');
  ok((await text('c2Steps')) === '2,000', `${tag}: ch2 loop stopped by the page at 2,000`);
  await pick('c2p', 'add'); await set('c2In', '11+111x'); await click('c2End');
  ok((await page.evaluate(() => document.getElementById('c2In').value)) === '11+111' && (await text('c2Say')).includes('11111'), `${tag}: ch2 input filtered and added`);
  await pick('c2p', 'inc'); await click('c2Run'); await page.waitForTimeout(400); await click('c2Run');
  // ch4: SUBLEQ
  await click('c4Run');
  ok((await text('c4Steps')) === B['ch4.mulSteps'] && (await text('c4Out')) === B['ch4.mulOut'], `${tag}: ch4 6 × 7 defaults`);
  await pick('c4p', 'add'); await set('c4A', 9); await set('c4B', 4); await click('c4Step'); await click('c4Run');
  ok((await text('c4Out')) === '13', `${tag}: ch4 add 9 + 4`);
  await pick('c4p', 'loop'); await click('c4Run');
  ok(!(await text('c4Ip')).match(/^[−-]/) && (await text('c4Say')).length > 10, `${tag}: ch4 loop`);
  await pick('c4p', 'mul'); await set('c4A', 6); await set('c4B', 7);
  // ch5: diagonal
  ok((await text('c5Match')) === '0' && (await text('c5All')) === B['ch5.all6'], `${tag}: ch5 defaults`);
  await page.evaluate(() => document.querySelector('#c5Grid button[data-i="2"][data-j="2"]').click());
  await click('c5Catch'); ok((await text('c5Match')) === '0', `${tag}: ch5 caught row still escapes`);
  await set('c5K', 8); ok((await text('c5All')) === B['ch5.all8'], `${tag}: ch5 k = 8`);
  await click('c5Shuffle'); ok((await text('c5Match')) === '0', `${tag}: ch5 shuffled`);
  await set('c5K', 6);
  // ch6: halting table
  ok((await text('c6Match')) === '0', `${tag}: ch6 D matches no row`);
  await page.evaluate(() => { const s = document.querySelector('#c6Body select[data-i="0"]'); s.value = 'bb2'; s.dispatchEvent(new Event('change', { bubbles: true })); });
  ok((await text('c6Match')) === '0', `${tag}: ch6 after changing row 1`);
  // ch8: detectors (census builds after load)
  await page.waitForFunction(() => document.getElementById('c8Total').textContent !== '…');
  await pick('c8n', '3'); await pick('c8s', 'count'); await set('c8N', 20);
  ok((await text('c8Wrong')) === B['ch8.wrong20'] && (await text('c8Total')) === B['ch8.total3'], `${tag}: ch8 count strategy at N = 20`);
  await set('c8N', Number(B['ch8.safe3'])); ok((await text('c8Wrong')) === '0', `${tag}: ch8 safe at BB(3)`);
  await pick('c8s', 'both'); await set('c8N', 60); ok((await text('c8Wrong')) === '0', `${tag}: ch8 both never wrong`);
  await pick('c8n', '2'); await pick('c8s', 'cycle'); await set('c8N', 5);
  ok((await text('c8Total')) === B['ch8.total2'], `${tag}: ch8 two-state total`);
  await pick('c8c', '5'); ok((await text('c8CS')).includes(B['ch8.s5']) && (await text('c8CO')) === B['ch8.o5'], `${tag}: ch8 BB(5) champion`);
  await pick('c8c', '4'); await pick('c8n', '3'); await pick('c8s', 'count'); await set('c8N', 12);
  // ch9: Collatz
  ok((await text('c9S')).includes(B['ch9.s27']) && (await text('c9P')) === B['ch9.p27'], `${tag}: ch9 defaults`);
  await click('c9Rec'); ok((await text('c9S')).includes(B['ch9.recS']), `${tag}: ch9 record`);
  await page.evaluate(() => { const e = document.getElementById('c9In'); e.value = '989345275647'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  ok((await text('c9Say')).includes('989,345,275,647'), `${tag}: ch9 big start`);
  await page.evaluate(() => { const e = document.getElementById('c9In'); e.value = '27'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(150);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(!/\b(ch\d+|dg|u|g)\.[a-z][a-zA-Z0-9]*\b/.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], input[type=text], select, .seg label, .toc a, a.back')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 12))); } }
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
      const svg = fig.querySelector('svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width, vb = svg.viewBox.baseVal;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s || /^dg\./.test(s)) { out.push(fig.id + ': empty label'); continue; }
        const fs = parseFloat(t.getAttribute('font-size')) * k; if (fs < 11) out.push(`${fig.id}: "${s}" ${fs.toFixed(1)}px`);
        const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside (${b.x.toFixed(0)}–${(b.x + b.width).toFixed(0)})`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, browser = null, base = process.env.ESSAY_BASE_URL;
  try {
    if (!base) { const port = Number(process.env.ESSAY_PORT || 18932); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    browser = await chromium.launch({ channel: 'chrome' });
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (lang === 'en') { const cjk = ((await page.evaluate(() => { const t = document.getElementById('langToggle'); const s = document.body.innerText; return t ? s.split(t.innerText).join('') : s; })).match(/.{0,30}[一-鿿]+.{0,10}/g) || []); ok(cjk.length === 0, `${tag}: Chinese text on the English page: ${cjk.slice(0, 3).join(' | ')}`); }
      if (SHOT) {
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        for (const id of ['lab2', 'lab4', 'lab5', 'lab6', 'lab8', 'lab9', 'dg-tm', 'dg-utm', 'dg-eq', 'dg-halt', 'dg-rice', 'dg-tri', 'dg-bb', 'dg-nest']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(150); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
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
