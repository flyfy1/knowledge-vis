'use strict';
// Browser smoke test for "How do we know what causes what".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node probability/inference/how-we-know-what-causes-what/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18981) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. SHOT_DIR=/path writes screenshots of each lab (never into the repo).
// Checks in Chinese at 1280, 390 and 320: no console or page errors, no horizontal overflow, every control at least
// 48 px, every readout and live sentence filled, no raw copy keys; each diagram's labels non-empty, inside the SVG and
// at least 11 px; each model driven once (radios, sliders, buttons, checkboxes) without errors. English is a stub while
// the page is a draft, so the English CJK sweep is left to the translation pass.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/probability/inference/how-we-know-what-causes-what/';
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
  const say = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch1: every wiring, with and without adjustment
  for (const [xy, z] of [['none', 'conf'], ['xy', 'conf'], ['yx', 'none'], ['none', 'med'], ['none', 'coll'], ['xy', 'coll']]) { await pick('c1xy', xy); await pick('c1z', z); await click('c1Adj'); await click('c1Adj'); }
  await pick('c1xy', 'none'); await pick('c1z', 'coll'); await click('c1Adj');
  ok(/−0\.50/.test(await page.evaluate(() => document.getElementById('c1AdjR').textContent)), `${tag}: ch1 collider adjusted slope`);
  await set('c1S', 2); await set('c1C', 0);
  // ch2
  await pick('c2mode', 'self'); await set('c2N', 6); await click('c2Redraw'); await pick('c2mode', 'random'); await set('c2N', 0);
  // ch3–ch6
  await set('c3D', 0.5); await set('c3T', -1); await set('c3D', -0.5);
  await set('c4P', 4); await set('c4P', 0); await set('c4P', 10);
  await set('c5H', 40); await set('c5K', 2); await set('c5H', 3); await click('c5M');
  await set('c6D', 0.6); await set('c6N', 10); await set('c6P', 0.5); await pick('c6a', '0.005'); await click('c6Run');
  await page.waitForTimeout(200);
  ok((await say('c5Say')).length > 10, `${tag}: ch5 sentence after manipulation`);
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
    for (const e of document.querySelectorAll('button, input[type=range], label.chk, .seg label, .toc a, a.back')) {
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
  if (!base) { const port = Number(process.env.ESSAY_PORT || 18981); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  const browser = await chromium.launch();
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (SHOT && w !== 320) {
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'dg-four', 'dg-did', 'dg-iv', 'dg-funnel', 'dg-synth', 'dg-rd', 'dg-coin']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving', w);
      if (SHOT && w === 1280) for (const id of ['lab1', 'lab5', 'lab6']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}-driven.png`) }); }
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
