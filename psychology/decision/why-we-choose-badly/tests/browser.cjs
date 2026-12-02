'use strict';
// Browser smoke test for "Why we choose badly, predictably".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/decision/why-we-choose-badly/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19016) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. SHOT_DIR=/path writes screenshots of each lab (never into the repo).
// Checks in Chinese at 1280 and 390: no console or page errors, no horizontal overflow, every control at least 48 px,
// every readout and live sentence filled, no raw copy keys; each diagram's labels non-empty, inside the SVG and at least
// 11 px; each model driven once (radios, sliders, buttons, number fields) without errors. English is a stub while the
// page is a draft, so the English CJK sweep is left to the translation pass.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/psychology/decision/why-we-choose-badly/';
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };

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
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true);
  page.__errors = errors;
  return page;
}

async function scrollAll(page) { // canvases draw only on screen
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch1: spin, answer, then the sliders
  ok((await text('c1Lo')).includes('25') && (await text('c1Hi')).includes('45'), `${tag}: ch1 default medians 25 and 45`);
  await click('c1Submit'); ok(/10|65/.test(await text('c1Me')), `${tag}: ch1 submitting before a spin shows the anchor first`);
  await click('c1Submit'); ok(/100/.test(await text('c1Me')), `${tag}: ch1 empty answer rejected`);
  await click('c1Spin'); await pick('c1hl', 'lower'); await set('c1Guess', 30); await click('c1Submit');
  ok(/30%/.test(await text('c1Me')), `${tag}: ch1 own answer echoed`);
  await set('c1W', 0.5); ok((await text('c1Lo')).includes('22') && (await text('c1Hi')).includes('49'), `${tag}: ch1 medians at w = 0.5`);
  await set('c1S', 1); await set('c1W', 0);
  // ch2
  ok((await text('c2Flip')).includes('50'), `${tag}: ch2 default flip day 50`);
  for (const k of ['exp', 'qh', 'hyp']) await pick('c2kind', k);
  await set('c2K', 0.01); await set('c2K', 0.2); await pick('c2kind', 'qh');
  await set('c2B', 0.95); ok((await text('c2Today')).includes('B') && (await text('c2Say')).includes('B'), `${tag}: ch2 β = 0.95 picks B today and says so`);
  await set('c2B', 1); await pick('c2kind', 'hyp');
  // ch3
  ok((await text('c3Rate')).includes('86') && (await text('c3Unw')).includes('21') && (await text('c3Miss')).includes('28'), `${tag}: ch3 defaults match the prose (86, 21, 28)`);
  for (const r of ['in', 'active', 'out']) await pick('c3reg', r);
  await set('c3Mu', -1); await set('c3C', 0); await set('c3Mu', 1.5); await set('c3C', 1.5);
  // ch4
  ok((await text('c4Cost')).includes('1,650'), `${tag}: ch4 default cost`);
  await set('c4S', 0); await set('c4S', 2000); await set('c4P', 0.5); await set('c4D', 0); await set('c4D', 20000); await set('c4R', 0.3);
  // ch5
  await click('c5Check'); await click('c5Demo'); ok((await text('c5Hits')).startsWith('5'), `${tag}: ch5 demo hits 5`);
  await set('c5L0', 1800); await set('c5H0', 1950); await click('c5Check'); await set('c5S', 1); await click('c5Clear');
  // ch6
  ok((await text('c6Exact')).includes('40.5'), `${tag}: ch6 exact 40.5% at n=4`);
  await set('c6N', 14); await set('c6K', 3); await click('c6Run'); await set('c6N', 3);
  // ch7
  ok((await text('c7Pub')) === '0.25', `${tag}: ch7 default published mean`);
  await set('c7D', 0); await set('c7Q', 1); await set('c7D', 0.5); await set('c7Q', 0); await click('c7Run');
  await page.waitForTimeout(200);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(/^(?!.*\b(ch\d+|dg|ui|u)\.[a-z]).*$/s.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], input[type=number], label.chk, .seg label, .toc a, a.back')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output, span')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 12))); } }
    for (const q of document.querySelectorAll('.quiz li')) { const qb = q.getBoundingClientRect(); for (const k of q.children) { const b = k.getBoundingClientRect(); if (b.right > qb.right + 1) out.push('quiz row spills ' + (k.id || k.textContent.slice(0, 12))); } }
    return out;
  });
  r.forEach(m => fails.push(`${tag}@${width}: ${m}`)); checks++;
}

async function diagrams(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    const figs = document.querySelectorAll('figure.dia');
    if (figs.length < 6) out.push('only ' + figs.length + ' diagrams');
    for (const fig of figs) {
      const svg = fig.querySelector('svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      const vb = svg.viewBox.baseVal;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s || /^dg\./.test(s)) { out.push(fig.id + ': empty label'); continue; }
        const fs = parseFloat(t.getAttribute('font-size')) * k; if (fs < 11) out.push(`${fig.id}: "${s}" ${fs.toFixed(1)}px`);
        const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, base = process.env.ESSAY_BASE_URL;
  if (!base) { const port = Number(process.env.ESSAY_PORT || 19016); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  const browser = await chromium.launch();
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (SHOT) {
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab7', 'dg-anchor', 'dg-curves', 'dg-default', 'dg-jars', 'dg-linda', 'dg-ledger', 'dg-funnel', 'dg-scale']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving', w);
      if (SHOT && w === 1280) for (const id of ['lab1', 'lab5', 'lab7']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}-driven.png`) }); }
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    await browser.close();
    if (srv) srv.close();
  }
  console.log(`${checks - fails.length}/${checks} checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})();
