'use strict';
// Browser smoke test for "How a blockchain agrees" (light round-3 check; English is a stub, so Chinese only).
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/systems/how-a-blockchain-agrees/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19035) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A watchdog exits the process after 4 minutes so a hang never needs kill.
// SHOT_DIR=/path writes a few screenshots (never into the repo's page directory).
// Checks in Chinese at 1280, 390 and 320 (diagrams): no console or page errors, no horizontal overflow, every control at
// least 48 px, every readout and live sentence filled, no raw copy keys or NaN; diagram labels non-empty, inside the SVG
// and at least 11 px at 320 px; each model driven once, including the ch1 edit-and-remine loop.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/computing/systems/how-a-blockchain-agrees/';
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const watchdog = setTimeout(() => { console.error('watchdog: browser test took over 4 minutes'); process.exit(2); }, 240000);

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
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  page.__errors = errors;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(40); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  // ch1: edit block 2, check two blocks go bad, re-mine, check all good again
  await set('c1In1', 'B→C 20');
  const bad = await page.evaluate(() => document.querySelectorAll('#c1Chain .blk.bad').length);
  ok(bad === 2, `${tag}: ch1 edit should break 2 blocks, got ${bad}`);
  await click('c1Mine');
  const bad2 = await page.evaluate(() => document.querySelectorAll('#c1Chain .blk.bad').length);
  ok(bad2 === 0, `${tag}: ch1 re-mine should fix all blocks, got ${bad2} bad`);
  const tries = await page.evaluate(() => document.getElementById('c1Tries').textContent);
  ok(/14,081/.test(tries), `${tag}: ch1 re-mine tries should read 14,081, got ${tries}`);
  await set('c4Q', 48); await set('c4Z', 6);
  const need = await page.evaluate(() => document.getElementById('c4Need').textContent);
  ok(/2,053 \/ 3,382/.test(need), `${tag}: ch4 need at q 48% should be 2,053 / 3,382, got ${need}`);
  for (const id of ['c1K2', 'c2N13', 'c2Tamper', 'c3T60', 'c3Run', 'c4Mc', 'c5Two', 'c6Sim', 'c7U', 'c7UFS']) await click(id);
  for (const [id, v] of [['c2I', 12], ['c3J', 5], ['c3D', 25], ['c4Q', 45], ['c4Z', 20], ['c5N', 31], ['c5B', 11], ['c6A', 45], ['c6G', 50], ['c6xS', 51], ['c6xZ', 100], ['c7F', 100], ['c7Tol', 1]]) await set(id, v);
  for (const id of ['c1Reset', 'c1K3', 'c2N16', 'c3T12', 'c4Mc', 'c5Maj', 'c7FUS']) await click(id);
  await set('c4Q', 50);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(/^(?!.*\b(ch\d+|dg|ui|u)\.[a-z]).*$/s.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
  ok(!/NaN|undefined|Infinity/.test(await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output, .log li')].map(e => e.textContent).join('|'))), `${tag}: NaN/undefined in readouts`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], input[type=text], .toc a, a.back')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const l of document.querySelectorAll('.ctl label.rng')) { const b = l.getBoundingClientRect(); for (const c of l.children) { const k = c.getBoundingClientRect(); if (k.width && (k.left < b.left - 1 || k.right > b.right + 1)) out.push('control child outside its label ' + (c.id || c.tagName)); } }
    for (const blk of document.querySelectorAll('#c1Chain .blk')) { const b = blk.getBoundingClientRect(); for (const c of blk.querySelectorAll('*')) { const k = c.getBoundingClientRect(); if (k.width && k.right > b.right + 1) out.push('ch1 card child overflows ' + blk.id); } }
    return out;
  });
  r.forEach(m => fails.push(`${tag}@${width}: ${m}`)); checks++;
}

async function diagrams(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    for (const fig of document.querySelectorAll('figure.dia')) {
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
  let srv = null, base = process.env.ESSAY_BASE_URL, browser = null;
  try {
    if (!base) { const port = Number(process.env.ESSAY_PORT || 19035); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    browser = await chromium.launch();
    // ESSAY_LANG=en runs the English smoke check at 1280 and 390 (plus: no CJK in visible text except the 中 toggle)
    const runs = process.env.ESSAY_LANG === 'en' ? [[1280, 'en'], [390, 'en']] : [[1280, 'zh'], [390, 'zh'], [320, 'zh']];
    for (const [w, lang] of runs) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (SHOT && w !== 320) {
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab6x', 'lab7', 'dg-block', 'dg-merkle', 'dg-race', 'dg-quorum', 'dg-replay', 'dg-final']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(300); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      if (lang === 'en') {
        const cjk = await page.evaluate(() => (document.body.innerText.replace(/中/g, '').match(/[㐀-鿿　-〿＀-￯]+/g) || []).slice(0, 5));
        ok(cjk.length === 0, `${tag}: CJK visible in English mode: ${cjk.join(' ')}`);
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving', w);
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    if (browser) await browser.close();
    if (srv) srv.close();
    clearTimeout(watchdog);
  }
  console.log(`${checks - fails.length}/${checks} checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
