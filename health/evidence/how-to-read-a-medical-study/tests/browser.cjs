'use strict';
// Browser smoke test for "How to read a medical study".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/evidence/how-to-read-a-medical-study/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18923) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A self-exit timer (TEST_TIMEOUT_MS, default 240 s) stops a hung run. Third-party requests are
// blocked. SHOT_DIR=/path writes a top and a lab screenshot per run (never into the repo).
// Checks in Chinese at 1280 and 390 and in English at 1280: no console or page errors, no horizontal overflow, every
// control at least 48 px, every readout and live sentence filled, no raw copy keys, no CJK on the English page; diagram
// labels non-empty, inside the SVG and at least 11 px; each lab driven once, defaults checked against the bindings.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const DIR = path.join(__dirname, '..');
const REL = '/health/evidence/how-to-read-a-medical-study/';
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
let srv = null, browser = null;
const killer = setTimeout(() => { console.error('FAIL: timed out'); try { if (srv) srv.close(); } catch (e) {} process.exit(2); }, Number(process.env.TEST_TIMEOUT_MS || 240000));

function serve(port) {
  const s = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => s.listen(port, '127.0.0.1', () => r(s)));
}

async function open(base, width, lang) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  // no third-party fetches in tests: answer them with an empty body so nothing is logged as a failed load
  await page.route(u => !/^https?:\/\/(127\.0\.0\.1|localhost)/.test(String(u)), r => r.fulfill({ status: 204, body: '' }));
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
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch2
  ok((await text('c2Crude')) === B['ch2.crude'] && (await text('c2Adj')) === B['ch2.adj'] && (await text('c2Rand')) === '1.00', `${tag}: ch2 defaults match the prose`);
  await set('c2S', 0.05); ok((await text('c2Crude')) === B['ch2.sick'], `${tag}: ch2 sick quitters`);
  await set('c2Acc', 1); ok((await text('c2Adj')) !== B['ch2.adj'], `${tag}: ch2 perfect proxy`);
  await set('c2Rr', 0.7); await set('c2Rr', 1.3); await set('c2Rr', 1); await set('c2S', 0); await set('c2Acc', 0.8);
  // ch3
  ok((await text('c3Nnt')).includes(B['ch3.nnt']) && (await text('c3Nnh')).includes(B['ch3.nnh']), `${tag}: ch3 defaults`);
  await click('c3Lo'); ok((await text('c3Nnt')).includes(B['ch3.nntLo']), `${tag}: ch3 low-risk preset`);
  await click('c3Hi'); ok((await text('c3Nnt')).includes(B['ch3.nntHi']), `${tag}: ch3 high-risk preset`);
  await set('c3R', 0); await set('c3R', 0.3); await set('c3H', 0); await set('c3H', 5); await set('c3B', 50);
  // ch4
  ok((await text('c4Eva')).includes(B['ch4.clean']), `${tag}: ch4 default`);
  await click('c4Off'); ok((await text('c4Eva')).includes(B['ch4.offAct']) && (await text('c4Evp')).includes(B['ch4.offPred']), `${tag}: ch4 off-target preset`);
  // the live sentence must be the right branch: compare its fixed tail with the copy of each branch
  const say4 = () => page.evaluate(() => document.getElementById('c4Say').innerHTML);
  const tail4 = k => page.evaluate(k => { const c = window.ESSAY_COPY, l = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en', s = c[l]['ch4.say.' + k]; return s.slice(s.lastIndexOf('}') + 1).replace(/^<\/em>/, ''); }, k);
  ok((await say4()).endsWith(await tail4('worse')), `${tag}: ch4 off-target preset says "worse"`);
  await click('c4By'); ok((await text('c4Eva')).includes(B['ch4.base']), `${tag}: ch4 bystander preset`);
  ok((await say4()).endsWith(await tail4('flat')), `${tag}: ch4 bystander preset says "flat"`);
  await click('c4Clean'); ok((await say4()).endsWith(await tail4('ok')), `${tag}: ch4 clean preset says "ok"`);
  // ch5
  ok((await text('c5S0')).includes(B['ch5.s0']) && (await text('c5S1')).includes(B['ch5.s1']) && (await text('c5Dead')) === '100', `${tag}: ch5 defaults`);
  await set('c5K', 0.2); ok((await text('c5S1')).includes(B['ch5.s1k']) && (await text('c5Dead')) === '80', `${tag}: ch5 cure 20%`);
  await set('c5K', 0); await set('c5O', 0); ok((await text('c5S1')).includes(B['ch5.s1o']), `${tag}: ch5 no overdiagnosis`);
  await set('c5A', 0); await set('c5A', 8); await set('c5Mu', 10); await set('c5Mu', 4); await set('c5A', 4); await set('c5O', 0.3);
  // ch6
  ok((await text('c6All')).includes(B['ch6.lo']) && (await text('c6Non')).startsWith(B['ch6.nonN']), `${tag}: ch6 defaults`);
  await set('c6Rr', 1); ok((await text('c6Any')).includes(B['ch6.any12']), `${tag}: ch6 null`);
  await click('c6Run'); await set('c6K', 1); await set('c6K', 24); await set('c6K', 12); await set('c6Rr', 0.75);
  // ch7
  ok((await text('c7Pub')) === B['ch7.pub'] && (await text('c7All')) === B['ch7.all'] && (await text('c7Lr')) === B['ch7.lr'], `${tag}: ch7 defaults`);
  await page.evaluate(() => { const e = document.getElementById('c7Dr'); e.checked = false; e.dispatchEvent(new Event('change', { bubbles: true })); });
  await set('c7Q', 1); ok((await text('c7K')).startsWith('16'), `${tag}: ch7 publish all`);
  await set('c7Q', 0); await set('c7Rr', 1); await click('c7Run'); await set('c7Rr', 0.6);
  await page.waitForTimeout(150);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(!/\b(ch\d+|dg|u)\.[a-z][\w.]*\b/.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('figure button, figure input[type=range], figure label.chk, .toc a, a.back')) {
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
  let base = process.env.ESSAY_BASE_URL;
  if (!base) { const port = Number(process.env.ESSAY_PORT || 18923); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
  const enNative = !(PJ.languages && PJ.languages.en === 'stub');
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(base, w, lang), tag = `${lang}@${w}`;
      if (SHOT) await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
      await scrollAll(page);
      await layout(page, tag);
      await diagrams(page, tag);
      if (lang === 'en' && enNative) {
        const cjk = await page.evaluate(() => { const b = document.body.cloneNode(true); b.querySelectorAll('#langToggle, [lang^="zh"], script, style').forEach(e => e.remove()); return (b.textContent.match(/\S{0,12}[㐀-鿿]\S{0,12}/g) || []).slice(0, 5); });
        ok(cjk.length === 0, `${tag}: CJK on the English page (the language switch excepted): ${cjk.join(' | ')}`);
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving');
      if (SHOT) for (const id of (process.env.SHOT_IDS || 'lab2,lab5,lab7,dg-dag').split(',')) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    await browser.close();
    if (srv) srv.close();
    clearTimeout(killer);
  }
  console.log(`${checks - fails.length}/${checks} checks passed`);
  if (fails.length) { console.error(fails.slice(0, 40).join('\n')); process.exitCode = 1; }
})().catch(e => { console.error(e); try { if (srv) srv.close(); } catch (x) {} process.exit(1); });
