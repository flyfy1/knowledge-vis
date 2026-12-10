'use strict';
// Browser smoke test for "Why the Industrial Revolution Began in Britain".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node history/economy/why-the-industrial-revolution-started-in-britain/tests/browser.cjs
// Starts its own static server on 127.0.0.1:18924 (ESSAY_PORT) and closes it at the end; a hard timer exits after
// 150 s. Third-party requests are blocked. Checks zh at 1280 and 390 and en at 1280: no console or page errors, no
// horizontal overflow, 48 px targets, readouts and live sentences filled, no raw keys, no Chinese on the English page,
// diagram labels inside their SVGs; drives each model once. SHOT_DIR (default /tmp/agent-tasks/ir-essay/shots) gets a
// top, a lab and a diagram screenshot per run.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/history/economy/why-the-industrial-revolution-started-in-britain/';
const SHOT = process.env.SHOT_DIR || '/tmp/agent-tasks/ir-essay/shots';
const PORT = Number(process.env.ESSAY_PORT || 18924);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
const killer = setTimeout(() => { console.error('FAIL timeout'); process.exit(2); }, 150000);

function serve() {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(PORT, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await ctx.route('**/*', r => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance|site-nav|site-registry/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true);
  page.__errors = errors; page.__ctx = ctx;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag, zh) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch1 defaults, then escape
  ok((await text('c1Half')).includes('40') && (await text('c1Thr')).includes('0.60'), `${tag}: ch1 defaults (half-life 40, threshold 0.60)`);
  await set('c1G', 0.8); ok((await text('c1Half')) === '—', `${tag}: ch1 escape has no half-life`); await set('c1G', 0.05);
  // ch3 presets
  ok((await text('c3R')).includes('30.0'), `${tag}: ch3 England jenny 30%`);
  await pick('c3P', 'fr'); ok((await text('c3R')).includes('4.4'), `${tag}: ch3 France jenny 4.4%`);
  await pick('c3M', 'engine'); await pick('c3P', 'cn'); ok((await text('c3R')).includes('−50'), `${tag}: ch3 Jiangnan engine −50%`);
  await pick('c3P', 'en'); await pick('c3M', 'jenny');
  // ch7
  ok((await text('c7Eff')).includes('0.66'), `${tag}: ch7 Newcomen 0.66%`);
  await pick('c7E', 'watt'); ok((await text('c7Roy')).includes('142'), `${tag}: ch7 Watt royalty 142`);
  await pick('c7E', 'corn1844'); await set('c7P', 1.5); await set('c7P', 0.5); await pick('c7E', 'newcomen');
  // ch8
  ok((await text('c8Cr')) === '1809', `${tag}: ch8 crosses 1% in 1809`);
  await set('c8N', 2); ok((await text('c8Say')).length > 10, `${tag}: ch8 never branch sentence`); await set('c8N', 0.8);
  await page.waitForTimeout(150);
  const r = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => 'empty #' + e.id));
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  const body = await page.evaluate(() => document.body.innerText);
  ok(!/\b(ch\d+|dg|u)\.[a-z][\w.]*\b/.test(body.replace(/models\.js|bindings\.cjs|tests\/models\.cjs|BRIEF\.md/g, '')), `${tag}: raw copy key visible`);
  if (!zh) { const cjk = (body.match(/[一-鿿]+/g) || []).filter(s => s !== '中'); ok(cjk.length === 0, `${tag}: Chinese on the English page: ${cjk.slice(0, 5).join(' ')}`); }
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('main button, input[type=range], .seg label, .toc a')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 12))); } }
    const figs = document.querySelectorAll('figure.dia');
    if (figs.length < 7) out.push('only ' + figs.length + ' diagrams');
    for (const fig of figs) {
      const svg = fig.querySelector('svg'), vb = svg.viewBox.baseVal, k = svg.getBoundingClientRect().width / vb.width;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s) { out.push(fig.id + ': empty label'); continue; }
        const bb = t.getBBox(); if (bb.x < -0.5 || bb.x + bb.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
        if (parseFloat(t.getAttribute('font-size')) * k < 9.5) out.push(`${fig.id}: "${s}" too small`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  const srv = await serve();
  const base = `http://127.0.0.1:${PORT}`;
  fs.mkdirSync(SHOT, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag);
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
      for (const id of ['lab-ch3-model', 'lab-ch7-model', 'dg-condenser']) {
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id);
        await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) });
      }
      await drive(page, tag, lang === 'zh');
      await layout(page, tag + ' after driving');
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.__ctx.close();
    }
  } finally {
    await browser.close();
    srv.close();
    clearTimeout(killer);
  }
  console.log(`${checks - fails.length}/${checks} checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
