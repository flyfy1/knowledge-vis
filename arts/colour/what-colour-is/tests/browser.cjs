'use strict';
// Browser smoke test for "What colour is" (light round-3 check).
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/colour/what-colour-is/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19038) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A watchdog exits the process after 4 minutes so a hang never needs kill.
// SHOT_DIR=/path writes a few screenshots (never into the repo).
// Chinese at 1280 and 390 (and the diagrams at 320): no console or page errors, no horizontal overflow, every control
// at least 48 px, every readout and live sentence filled, no raw copy keys; diagram labels non-empty, inside the SVG and
// at least 11 px at 320 px; each model driven once (including a paint stroke and a vertex drag). English at 1280 and
// 390 with the same checks plus no visible Chinese (the language toggle's 中 excepted).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/arts/colour/what-colour-is/';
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
  for (const id of ['c1Twin', 'c1Mag', 'c1N2', 'c1Flat', 'c1N3', 'c2Mag', 'c2Wht', 'c4P3', 'c4R20', 'c5Srgb', 'c6Lamp', 'c6Mid']) await click(id);
  for (const [id, v] of [['c2A', 450], ['c2B', 600], ['c2S', 30], ['c3R', 40], ['c3B', 80], ['c3C', 0], ['c3M', 150], ['c5N', 4], ['c5G', 1.5], ['c6P', 80], ['c7D', 20], ['c7D', 1300], ['c7A', 45]]) await set(id, v);
  // paint a stroke on the ch1 canvas and drag a primary on the ch4 canvas
  for (const [sel, from, to] of [['#c1Cv', [0.3, 0.3], [0.6, 0.6]], ['#c4Cv', null, null]]) {
    await page.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel); await page.waitForTimeout(150);
    const b = await page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, sel);
    if (from) { await page.mouse.move(b.x + b.w * from[0], b.y + b.h * from[1]); await page.mouse.down(); await page.mouse.move(b.x + b.w * to[0], b.y + b.h * to[1], { steps: 6 }); await page.mouse.up(); }
    else {
      const v = await page.evaluate(() => { const cv = document.getElementById('c4Cv'), r = cv.getBoundingClientRect(); return { w: r.width, h: r.height }; });
      // find the red vertex by probing near the expected sRGB red in a square diagram frame
      const aw = v.w - 46, ah = v.h - 48, k = Math.min(aw / 0.8, ah / 0.9), L = 34 + (aw - 0.8 * k) / 2, Bt = 14 + ah - (ah - 0.9 * k) / 2;
      const rx = b.x + L + 0.708 * k, ry = b.y + Bt - 0.292 * k; // Rec. 2020 red is selected at this point
      await page.mouse.move(rx, ry); await page.mouse.down(); await page.mouse.move(rx - 0.05 * k, ry + 0.03 * k, { steps: 5 }); await page.mouse.up();
    }
  }
  const c1 = await page.evaluate(() => document.getElementById('c1Say').textContent);
  ok(c1.length > 10, `${tag}: ch1 sentence after painting`);
  const c4 = await page.evaluate(() => document.getElementById('c4Xy').textContent);
  ok(c4 !== '63.6%', `${tag}: ch4 vertex drag changed the triangle (${c4})`);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(/^(?!.*\b(ch\d+|dg|ui|u|c)\.[a-z]).*$/s.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
  ok(!/NaN|undefined|Infinity/.test(await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].map(e => e.textContent).join('|'))), `${tag}: NaN/undefined in readouts`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .toc a, a.back')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const l of document.querySelectorAll('.ctl label.rng')) { const b = l.getBoundingClientRect(); for (const c of l.children) { const k = c.getBoundingClientRect(); if (k.width && (k.left < b.left - 1 || k.right > b.right + 1)) out.push('control child outside its label ' + (c.id || c.tagName)); } }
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
    if (!base) { const port = Number(process.env.ESSAY_PORT || 19038); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    browser = await chromium.launch();
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      if (lang === 'en') {
        const cjk = await page.evaluate(() => (document.body.innerText.match(/[㐀-鿿！-～　-〿]+/g) || []).filter(s => !/^(中|中文)$/.test(s))); // the language toggle's own label
        ok(cjk.length === 0, `${tag}: Chinese visible in English mode: ${cjk.slice(0, 5).join(' ')}`);
      }
      await layout(page, tag, w);
      if (w === 320) await diagrams(page, tag);
      if (SHOT && w !== 320) {
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab7', 'dg-xlinked', 'dg-xyz', 'dg-venn', 'dg-pipeline', 'dg-avg', 'dg-constancy', 'dg-pigment']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(350); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      if (w !== 320) { await drive(page, tag); await layout(page, tag + ' after driving', w); }
      if (SHOT && w === 1280) for (const id of ['lab1', 'lab4']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(300); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}-driven.png`) }); }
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
