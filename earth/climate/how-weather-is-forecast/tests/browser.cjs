'use strict';
// Browser smoke test for "How weather is forecast" (light round-3 check).
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/climate/how-weather-is-forecast/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19034) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A watchdog exits the process after 4 minutes so a hang never needs kill.
// SHOT_DIR=/path writes a few screenshots (never into the repo).
// Chinese at 1280 and 390 (diagram labels also at 320): no console or page errors, no horizontal overflow, every
// control at least 48 px, every readout and live sentence filled, no raw copy keys; each model driven once.
// English is a stub until translated, so it is not checked here.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/climate/how-weather-is-forecast/';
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
  for (let y = 0; y < h; y += 500) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  for (const id of ['c1Sea', 'c1Land', 'c2Wi', 'c2Su', 'c3Sl', 'c4All', 'c4Var', 'c4Q', 'c4None', 'c5All', 'c6Lo', 'c6Hi']) await click(id);
  for (const [id, v] of [['c1Lat', 10], ['c1Dp', 2.5], ['c2T', 18], ['c2Lat', 60], ['c3C', 2.5], ['c5E', -2.5], ['c6L', 8], ['c7S', 31], ['c7T', 185], ['c7R', 90]]) await set(id, v);
  for (const id of ['c1None', 'c3Up', 'c3Run', 'c4Half', 'c4En', 'c5One', 'c6Ok']) await click(id);
  await set('c3C', 1.2); await page.waitForTimeout(400);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(/^(?!.*\b(ch\d+|dg|ui|u)\.[a-z]).*$/s.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
  ok(!/NaN|undefined|Infinity/.test(await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].map(e => e.textContent).join('|'))), `${tag}: NaN/undefined in readouts`);
  ok(!/\{[a-z]\}/.test(await page.evaluate(() => [...document.querySelectorAll('.read b, .say')].map(e => e.textContent).join('|'))), `${tag}: unfilled {placeholder} in a sentence`);
}

// The chaotic toy runs must give the same numbers in the browser as in node (bindings and tests run in node).
const M = require(path.join(__dirname, '..', 'models.js'));
function expected() {
  const da = m => M.assimilate({ method: m, every: 2 }).mean;
  const tw = M.twin(0.1), tw10 = M.twin(0.01), fld = M.twinField(0.1, 'one', 20), ri = fld.reach.findIndex(r => r >= 20);
  const e = M.ensemble(), sc = e.scores[M.ENS.leadDays.indexOf(4)];
  const d = x => Number(M.fmt(x, x < 10 ? 1 : 0).replace(/,/g, ''));
  return {
    c4Rn: Number(M.fmt(da('none'), 2)), c4Rv: Number(M.fmt(da('var'), 2)), c4Re: Number(M.fmt(da('enkf'), 2)),
    c5D: d(Math.LN2 / M.lyapunov(100)), c5H: d(tw.horizon), c5G: d(tw10.horizon - tw.horizon), c5R: ri >= 0 ? d(fld.days[ri]) : null,
    c6F: Number(M.fmt(sc.f70 * 100, 0)), c6B: Number(M.fmt(sc.bss, 2))
  };
}
async function sameNumbers(page, tag) {
  const want = expected();
  const got = await page.evaluate(ids => Object.fromEntries(ids.map(id => { const m = document.getElementById(id).textContent.replace(/,/g, '').match(/−?\d+(\.\d+)?/); return [id, m ? Number(m[0].replace('−', '-')) : null]; })), Object.keys(want));
  for (const k of Object.keys(want)) ok(got[k] === want[k], `${tag}: #${k} shows ${got[k]}, node computes ${want[k]}`);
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
    if (!base) { const port = Number(process.env.ESSAY_PORT || 19034); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    browser = await chromium.launch();
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      if (w === 320) { await diagrams(page, tag); ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`); await page.close(); continue; }
      if (SHOT) {
        for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab7', 'dg-front', 'dg-engine']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); await page.waitForTimeout(500); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      if (w === 1280) await sameNumbers(page, tag);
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
