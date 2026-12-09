'use strict';
// Browser smoke test for "Why bridges stand" (light round-3 check).
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node engineering/structures/why-bridges-stand/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19023) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A watchdog exits the process after 4 minutes so a hang never needs kill.
// SHOT_DIR=/path writes a few screenshots (never into the repo).
// Checks in Chinese at 1280 and 390 (and the diagrams at 320): no console or page errors, no horizontal overflow, every
// control at least 48 px, every readout and live sentence filled, no raw copy keys; diagram labels non-empty, inside the
// SVG and at least 11 px at 320 px; each model driven once. English at 1280 and 390 gets the same checks plus no CJK
// outside the language toggle.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/engineering/structures/why-bridges-stand/';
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
  for (const id of ['c1Ho', 'c2Ib', 'c3Kc', 'c4Arch', 'c4Cir', 'c5Cf', 'c6Sy', 'c7Gu', 'c7f36']) await click(id);
  for (const [id, v] of [['c1K', 1], ['c1P', 300], ['c1D', 50], ['c2A', 1], ['c2P', 100], ['c3L', 0.4], ['c3D', 120], ['c3F', 95], ['c4N', 0.4], ['c5L', 4.5], ['c6N', 100], ['c6Fs', 1.9], ['c6Mu', 3], ['c6xN', 100], ['c7G', 1.2], ['c7VS', 0.4], ['c7VR', 0.2], ['c7fDs', 15], ['c7fN', 10000]]) await set(id, v);
  for (const id of ['c1Pr', 'c2Tl', 'c3Kf', 'c4Pt', 'c4Hang', 'c5St', 'c6Rd', 'c7Ln', 'c7f112', 'c6xRun']) await click(id);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(/^(?!.*\b(ch\d+|dg|ui|u)\.[a-z]).*$/s.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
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
    if (!base) { const port = Number(process.env.ESSAY_PORT || 19023); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    browser = await chromium.launch();
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      if (w === 320) await diagrams(page, tag);
      if (SHOT && w !== 320) {
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab6x', 'lab7', 'lab7f']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(300); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving', w);
      if (lang === 'en') { const cjk = await page.evaluate(() => ([...document.body.querySelectorAll('*')].filter(e => !e.closest('#langToggle') && !e.closest('[lang="zh-CN"]') && !e.children.length).map(e => e.textContent).join(' ').match(/[㐀-鿿　-〿＀-￯]+/g) || []).slice(0, 5)); ok(cjk.length === 0, `${tag}: CJK visible in English: ${cjk.join(' ')}`); }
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
