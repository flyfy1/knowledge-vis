'use strict';
// Browser smoke test for "Discipline: what actually works".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node childhood/parenting/discipline-that-works/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18902) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. SHOT_DIR=/path writes a few screenshots (never into the repo).
// Checks zh at 1280 and 390 and en at 1280: no console or page errors, no horizontal overflow, every control at least 48 px,
// every readout and live sentence filled, no raw copy keys, no CJK visible in English; each diagram's labels non-empty,
// inside the SVG and at least 11 px; each model driven once without errors.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/childhood/parenting/discipline-that-works/';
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

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag, lang) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  ok((await text('c1Better')).includes('80'), `${tag}: ch1 default 80%`);
  await set('c1R', 0.3); ok((await text('c1Better')).includes('86'), `${tag}: ch1 ρ=0.3 86%`); await set('c1C', 2); await click('c1Run'); await set('c1R', 0.5); await set('c1C', 1);
  ok((await text('c2Half')).includes('6') && (await text('c2S10')).includes('86'), `${tag}: ch2 defaults 6 rounds, 86%`);
  await set('c2W', 2); ok((await text('c2Half')).length > 0, `${tag}: ch2 equal payoffs`); await set('c2W', 1); await set('c2W', 5); await set('c2S', 0.5); await set('c2W', 3); await set('c2S', 0.1);
  ok((await text('c3End')).length > 0 && /7[0-9]/.test(await text('c3Basin')), `${tag}: ch3 default basin about 72%`);
  await set('c3P', 0.3); await set('c3P', 0.7); ok(/(^|\D)0%/.test(await text('c3Basin')), `${tag}: ch3 above threshold no basin`); await set('c3P', 0); await set('c3R', 0.6); await set('c3G', 0.9); await click('c3Run'); await set('c3R', 0.4); await set('c3G', 0.7);
  ok((await text('c4Exp')).includes('12'), `${tag}: ch4 default 12 tries`); await set('c4P', 1); await set('c4K', 5); await click('c4Run'); await set('c4P', 0.25); await set('c4K', 3);
  for (const v of ['adj', 'uni', 'cli', 'big', 'sp']) await pick('c5pre', v);
  ok((await text('c5Ovl')).includes('87'), `${tag}: ch5 overlap 87%`); await set('c5D', 1.2); await set('c5D', 0.33);
  ok((await text('c6Adj')).includes('0.070'), `${tag}: ch6 default adjusted r 0.070`); await set('c6Rel', 0.7); await set('c6S', 0.85); await set('c6S', 0.3); await set('c6Rel', 1); await set('c6S', 0.6);
  await page.waitForTimeout(150);
  await scrollAll(page);
  const r = await page.evaluate(() => { const out = []; for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id); return out; });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  const body = await page.evaluate(() => document.body.innerText);
  ok(!/\b(ch\d+|dg|u)\.[a-z]+[a-z0-9.]*\b/.test(body.replace(/https?:\S+/g, '')), `${tag}: raw copy key visible`);
  if (lang === 'en') {
    const cjk = await page.evaluate(() => { const re = /[㐀-鿿]/; const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const el = n.parentElement; if (!el || el.closest('#langToggle, .site-nav, .provenance, script, style')) continue; if (re.test(n.textContent) && el.offsetParent !== null) out.push(n.textContent.trim().slice(0, 30)); } for (const e of document.querySelectorAll('[aria-label]')) if (re.test(e.getAttribute('aria-label')) && !e.closest('#langToggle')) out.push('aria ' + e.getAttribute('aria-label').slice(0, 30)); return out; });
    ok(cjk.length === 0, `${tag}: CJK visible in English: ${cjk.slice(0, 4).join(' | ')}`);
  }
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .seg label, .toc a, a.back')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output, span')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 12))); } }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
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
        const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, base = process.env.ESSAY_BASE_URL;
  if (!base) { const port = Number(process.env.ESSAY_PORT || 18902); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  const browser = await chromium.launch();
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag);
      await diagrams(page, tag);
      if (SHOT) {
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(150); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'dg-quad', 'dg-coercion', 'dg-burst', 'dg-overlap', 'dg-sizes', 'dg-designs', 'dg-styles', 'dg-levels', 'dg-ledger', 'dg-bans', 'dg-regress']) {
          if (w !== 1280 && !/lab3|lab1|dg-quad|dg-ledger/.test(id)) continue;
          await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(500); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) });
        }
      }
      await drive(page, tag, lang);
      await layout(page, tag + ' after driving');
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
