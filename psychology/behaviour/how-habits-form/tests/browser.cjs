'use strict';
// Browser smoke test for "How habits form, and why they are hard to break".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/behaviour/how-habits-form/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18906) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A self-exit timer (TEST_TIMEOUT_MS, default 280 s) stops a hung run. SHOT_DIR=/path writes
// screenshots (never into the repo).
// Checks in Chinese at 1280 and 390 and in English at 1280: no console or page errors, no horizontal overflow, every
// control at least 48 px, every readout and live sentence filled, no raw copy keys, no CJK on the English page; each
// diagram's labels non-empty, inside the SVG and at least 11 px; each lab driven, with the defaults checked against the
// prose bindings.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const DIR = path.join(__dirname, '..');
const REL = '/psychology/behaviour/how-habits-form/';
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
  const tick = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.checked = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch1
  ok((await text('c1Ratio')).startsWith(B['ch1.rS']) && (await text('c1W')) === B['ch1.wS'], `${tag}: ch1 defaults match the prose`);
  // the slider moves in steps of 0.01 in log10, so "500" is 10^2.70 = 501 presses
  await set('c1N', 2.7); { const D = M.devalue(Math.round(Math.pow(10, 2.7))); ok((await text('c1Ratio')).startsWith(M.fmt(D.ratio * 100, 0)) && (await text('c1W')) === B['ch1.wL'], `${tag}: ch1 at about 500 presses`); }
  await set('c1N', 2.2); await set('c1N', 3.5); await set('c1N', 1);
  // ch2
  ok((await text('c2Rew')) === '1.00' && (await text('c2Cross')) === B['ch2.cross'], `${tag}: ch2 defaults`);
  await set('c2N', 60); await tick('c2Omit', true); ok((await text('c2Rew')) === B['ch2.omit'], `${tag}: ch2 omission at trial 60`);
  await tick('c2Omit', false); await set('c2N', 8); await set('c2A', 0.8); await set('c2A', 0.05); await set('c2A', 0.3);
  // ch3
  ok((await text('c3By21')).startsWith(B['ch3.by21']) && (await text('c3S21')).startsWith(B['ch3.s21']) && (await text('c3D90')).includes(B['ch3.d90']), `${tag}: ch3 defaults match the prose`);
  await tick('c3Myth', false); await set('c3Sig', 0.2); await set('c3Med', 21); await set('c3Med', 150); await tick('c3Myth', true); await set('c3Med', 66); await set('c3Sig', 0.68);
  // ch4
  ok((await text('c4Fr')).includes(B['ch4.fr']) && (await text('c4Vr')).includes(B['ch4.vr']), `${tag}: ch4 defaults match the prose`);
  await set('c4N', 1); ok((await text('c4Fr')).includes('1') && (await text('c4Vr')).includes('1'), `${tag}: ch4 n = 1`);
  await set('c4N', 2); ok((await text('c4Fr')).includes(B['ch4.fr2']) && (await text('c4Vr')).includes(B['ch4.vr2']), `${tag}: ch4 n = 2`);
  await set('c4N', 50); await set('c4A', 0.01); await set('c4A', 0.2); await set('c4N', 10); await set('c4A', 0.05);
  // ch5
  ok((await text('c5Old')).startsWith(B['ch5.old']) && (await text('c5Now')).startsWith(B['ch5.new']) && (await text('c5Share')).startsWith(B['ch5.sNew']), `${tag}: ch5 defaults match the prose`);
  await set('c5D', 30); ok((await text('c5Now')).startsWith(B['ch5.d30']), `${tag}: ch5 day 30`);
  await set('c5D', 180); await set('c5G', 0.9); await set('c5H', 0); await set('c5M', 1); await set('c5H', 0.8); await set('c5G', 0.1); await set('c5M', 0.2); await set('c5D', 0);
  // ch6
  ok((await text('c6Before')).startsWith(B['ch6.before']) && (await text('c6After')).startsWith(B['ch6.after']), `${tag}: ch6 defaults match the prose`);
  await set('c6H', 3); ok((await text('c6After')).startsWith(B['ch6.after3']), `${tag}: ch6 strong habit`);
  await set('c6FA', 2); ok((await text('c6After')).startsWith(B['ch6.back']), `${tag}: ch6 bigger friction`);
  await set('c6FB', 3); await set('c6H', 0); await set('c6FA', 0); await set('c6FB', 0); await set('c6H', 1); await set('c6FA', 0.5);
  await page.waitForTimeout(150);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(!/\b(ch\d+|dg|u)\.[a-z][a-zA-Z0-9]*\b/.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], label.chk, .toc a, a.back')) {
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
    if (!base) { const port = Number(process.env.ESSAY_PORT || 18906); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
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
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'dg-loop', 'dg-devalue', 'dg-striatum', 'dg-myth', 'dg-schedules', 'dg-transfer', 'dg-ifthen', 'dg-gap', 'dg-ledger']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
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
