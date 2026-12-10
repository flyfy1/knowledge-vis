'use strict';
// Browser smoke test for "What Pretraining Teaches a Language Model".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/ml/how-pretraining-works/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18904) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. SHOT_DIR=/path writes a few screenshots (never into the repo). A hard timeout ends the run.
// Checks Chinese at 1280 and 390 and English at 1280: no console or page errors, no horizontal overflow, controls at
// least 48 px, readouts and live sentences filled, no raw copy keys, no CJK in English; each lab driven once.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/computing/ml/how-pretraining-works/';
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); if (process.env.VERBOSE) console.log(c ? 'ok  ' : 'BAD ', m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const killer = setTimeout(() => { console.error('FAIL timeout'); process.exit(2); }, 420000);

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
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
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
  // ch2: defaults match the prose, then drive
  ok((await text('w1Rb')).includes('1.54'), `${tag}: ch2 default 1.54 bits`);
  ok((await page.$$eval('#w1Toks span', s => s.length)) === 22, `${tag}: ch2 probe strip has 22 tokens`);
  await set('w1T', 0); ok((await text('w1Rb')).includes('3.85'), `${tag}: ch2 first checkpoint 3.85`);
  await pick('w1o', '3'); ok((await text('w1Rb')).includes('3.62'), `${tag}: ch2 order 3 at first checkpoint 3.62`);
  await click('w1Samp'); await click('w1Play'); await page.waitForTimeout(400); await set('w1T', 20); await pick('w1o', '5');
  // ch4
  ok((await text('q2Rf')) === '0.205', `${tag}: ch4 constant final 0.205`);
  await pick('q2k', 'cos'); ok((await text('q2Rf')) === '0.015', `${tag}: ch4 cosine final 0.015`);
  await set('q2Eta', 2.3); ok((await text('q2Rs')) !== (await page.evaluate(() => window.ESSAY_COPY[document.documentElement.lang === 'en' ? 'en' : 'zh']['ch4.st.ok'])), `${tag}: ch4 diverges at 2.3`);
  await set('q2Eta', 1); await set('q2B', 6); await pick('q2k', 'wsd'); await pick('q2k', 'const'); await set('q2B', 3);
  // ch5
  ok((await text('s3Rr')) === '38', `${tag}: ch5 default 38 tokens per parameter`);
  await set('s3I', 0); ok((await text('s3Rr')) === '18', `${tag}: ch5 no serving 18`);
  await set('s3I', 30); await set('s3C', 22); await set('s3C', 26); await set('s3C', 24); await set('s3I', 24);
  // ch6
  await page.waitForTimeout(120);
  ok((await text('m4Rt')).includes('90') && (await text('m4Rb')).includes('27'), `${tag}: ch6 defaults 90 / 27`);
  await set('m4D', 128); await set('m4N', 384); await set('m4S', 0); await set('m4A', 24); await page.waitForTimeout(400);
  await set('m4D', 64); await set('m4N', 192); await set('m4S', 1); await set('m4A', 6); await page.waitForTimeout(300);
  // ch9
  ok((await text('a5Ro')).includes('75'), `${tag}: ch9 fine-tune old 75`);
  await pick('a5h', 'mix'); ok((await text('a5Ro')).includes('96'), `${tag}: ch9 replay old 96`);
  await pick('a5h', 'ctx'); await set('a5M', 48); await set('a5P', 20); await pick('a5h', 'ft'); await set('a5M', 24); await set('a5P', 6);
  await scrollAll(page);
  const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => e.id));
  ok(!empty.length, `${tag}: empty readouts ${empty.join(',')}`);
  const body = await page.evaluate(() => document.body.innerText);
  ok(!/\b(ch\d+|dg|tok|u)\.[a-z]\w*\b/.test(body.replace(/https?:\S+/g, '')), `${tag}: raw copy key visible: ${(body.match(/\b(ch\d+|dg|tok|u)\.[a-z]\w*\b/) || [])[0]}`);
  if (lang === 'en') ok(!/[㐀-鿿]/.test(body.replace(/中/g, '')), `${tag}: CJK in English: ${(body.replace(/中/g, '').match(/.{0,20}[㐀-鿿].{0,10}/) || [])[0]}`);
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .seg label, .toc a, a.back')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output, span')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 12))); } }
    const figs = document.querySelectorAll('figure.dia');
    if (figs.length < 8) out.push('only ' + figs.length + ' diagrams');
    for (const fig of figs) {
      const svg = fig.querySelector('svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width, vb = svg.viewBox.baseVal;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s) { out.push(fig.id + ': empty label'); continue; }
        if (parseFloat(t.getAttribute('font-size')) * k < 11) out.push(`${fig.id}: "${s}" too small`);
        const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, base = process.env.ESSAY_BASE_URL, browser = null;
  if (!base) { const port = Number(process.env.ESSAY_PORT || 18904); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  try {
    browser = await chromium.launch();
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag);
      if (SHOT && lang === 'zh') {
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'dg-pipeline', 'dg-recall', 'dg-three']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      await drive(page, tag, lang);
      await layout(page, tag + ' after driving');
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
})();
