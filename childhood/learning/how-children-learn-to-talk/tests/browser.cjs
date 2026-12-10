'use strict';
// Browser smoke test for "How children learn to talk".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/learning/how-children-learn-to-talk/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18903) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. SHOT_DIR=/path writes screenshots of each lab and diagram (never into the repo).
// Checks zh at 1280 and 390 and en at 1280: no console or page errors, no horizontal overflow, every control at least
// 48 px, every readout and live sentence filled, no raw copy keys, no Chinese on the English page; each diagram's labels
// non-empty, inside the SVG and at least 11 px; each model driven once (radios, sliders, buttons, number fields).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/childhood/learning/how-children-learn-to-talk/';
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const STUB = (JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'page.json'), 'utf8')).languages || {}).en === 'stub';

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
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance|site-nav|site-registry/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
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
  // ch1
  await set('c1K', 60); ok(/100/.test(await text('c1Rec')), `${tag}: ch1 60 words find every boundary`);
  await pick('c1n', '2'); ok(/0/.test(await text('c1Rec')), `${tag}: ch1 two words find nothing`);
  await pick('c1n', '6'); await set('c1K', 3); await click('c1New'); await click('c1Play'); await page.waitForTimeout(300);
  await page.evaluate(() => document.getElementById('c1Show').click()); await pick('c1n', '4'); await set('c1K', 12);
  // ch3
  ok((await text('c3R16')).includes('10') && (await text('c3R24')).includes('48'), `${tag}: ch3 default rates 10 and 48`);
  for (const s of ['uniform', 'easy', 'normal']) await pick('c3shape', s);
  await set('c3S', 2); await set('c3S', 10); await set('c3S', 5.4);
  // ch4
  for (const l of ['zh', 'tw', 'en']) await pick('c4lang', l);
  await set('c4W', 20); ok((await text('c4Pct')).length > 0, `${tag}: ch4 low count placed`);
  await set('c4W', 2000); await set('c4Age', 16); await set('c4Age', 30); await set('c4W', 256); await set('c4Age', 24);
  ok(/50/.test(await text('c4Pct')), `${tag}: ch4 256 words at 24 months is the median`);
  // ch5
  ok((await text('c5Bd')) === '0.54' && (await text('c5Bo')) === '0.16', `${tag}: ch5 model coefficients`);
  await pick('c5n', '2000'); await pick('c5n', '200'); await click('c5Redraw'); await pick('c5n', '29');
  await set('c5K', 0.5); ok((await text('c5Left')) === '0.43', `${tag}: ch5 left after k = 0.5`); await set('c5K', 0);
  // ch6
  for (const a of ['22', '25', '30']) await pick('c6pre', a);
  ok((await text('c6Tot')) === '580' && (await text('c6Con')) === '463', `${tag}: ch6 Core 30-month preset`);
  await set('c6E', 50); await set('c6O', 400); await set('c6B', 900); await set('c6Age', 18); await pick('c6pre', '30');
  // ch9
  for (const p of ['ids', 'coach', 'dowdall', 'noble', 'nobleActive', 'bil', 'sex']) await pick('c9pre', p);
  await set('c9D', 0); await set('c9D', 1.5); await pick('c9pre', 'sex');
  await page.waitForTimeout(200);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(/^(?!.*\b(ch\d+|dg|ui|u)\.[a-z]).*$/s.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
  if (tag.startsWith('en') && !STUB) { const cjk = await page.evaluate(() => (document.body.innerText.match(/[一-鿿]+/g) || []).filter(s => s !== '中')); ok(cjk.length === 0, `${tag}: Chinese on the English page: ${cjk.slice(0, 5).join(' ')}`); }
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], input[type=number], label.chk, .seg label, .toc a, a.back')) {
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
  if (!base) { const port = Number(process.env.ESSAY_PORT || 18903); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  const browser = await chromium.launch();
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (SHOT) {
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        const ids = await page.evaluate(() => [...document.querySelectorAll('figure.lab, figure.dia')].map(e => e.id));
        for (const id of ids) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving', w);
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
