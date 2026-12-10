'use strict';
// Browser smoke test for "How a Transistor Becomes a Logic Gate".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/foundations/how-a-transistor-becomes-a-gate/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18920) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. Every request that is not to that server is aborted (no third-party traffic). SHOT_DIR=/path
// writes a few screenshots (never into the repo). A hard timeout ends the run.
// Checks Chinese at 1280 and 390 and English at 1280: no console or page errors, no horizontal overflow, controls at
// least 48 px, readouts and live sentences filled, no raw copy keys, no CJK in English; each lab driven once, with the
// defaults checked against the prose numbers (read from the build's bindings, not typed in).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/computing/foundations/how-a-transistor-becomes-a-gate/';
const M = require(path.join(__dirname, '..', 'models.js'));
const B = require(path.join(__dirname, '..', 'bindings.cjs'))(M);
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); if (process.env.VERBOSE) console.log(c ? 'ok  ' : 'BAD ', m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
const killer = setTimeout(() => { console.error('FAIL timeout'); process.exit(2); }, 300000);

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
  const errors = []; let blocked = 0;
  await page.route('**/*', route => { if (route.request().url().startsWith(base)) return route.continue(); blocked++; return route.abort(); });
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  page.__errors = errors; page.__blocked = () => blocked;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(20); }
}

async function drive(page, tag, lang) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = sel => page.evaluate(sel => document.querySelector(sel).click(), sel);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const has = async (id, s) => (await text(id)).includes(s);
  // ch2: defaults = NMOS pulling up
  ok(await has('s1Re', B['c2.n200']), `${tag}: ch2 default end ${B['c2.n200']}`);
  ok(await has('s1Rl', B['c2.lim']), `${tag}: ch2 limit ${B['c2.lim']}`);
  await pick('s1Task', 'down'); ok(await has('s1Rt', B['c2.t90']), `${tag}: ch2 pull-down t90 ${B['c2.t90']}`);
  await pick('s1Dev', 'p'); ok(await has('s1Re', B['c2.pd']), `${tag}: ch2 PMOS pull-down ${B['c2.pd']}`);
  await set('s1Vg', 0.9); await pick('s1Task', 'up'); await set('s1Vg', 0.5); await pick('s1Dev', 'n');
  // ch3
  ok(await has('i2Rm', B['c3.vm']), `${tag}: ch3 VM ${B['c3.vm']}`);
  await set('i2W', 1); ok(await has('i2Rm', B['c3.vm1']), `${tag}: ch3 VM at W=1 ${B['c3.vm1']}`);
  await set('i2V', 0.7); await set('i2V', 1.2); await set('i2W', 4); ok(await has('i2Rm', '0.6'), `${tag}: ch3 moved at 1.2 V`); await set('i2V', 1); await set('i2W', 2);
  // ch4
  ok((await text('n3Rw')).startsWith('0 '), `${tag}: ch4 default no errors`);
  ok(await has('n3Rt', B['c4.tol']), `${tag}: ch4 tolerable ${B['c4.tol']}`);
  await pick('n3Kind', 'worst'); await set('n3Z', B['c4.wHi']); ok(await has('n3Rf', B['c4.wDie']), `${tag}: ch4 worst-case dies at ${B['c4.wDie']}`);
  await pick('n3Mode', 'lin'); await pick('n3Kind', 'random'); await set('n3Z', 0.05); ok((await text('n3Rw')).startsWith(B['c4.lin9'] + ' '), `${tag}: ch4 gain 0.9 wrong ${B['c4.lin9']}`);
  await set('n3A', 1.5); ok(await has('n3Rt', B['c4.lin15']), `${tag}: ch4 gain 1.5 tolerable ${B['c4.lin15']}`); await set('n3N', 40); await pick('n3Mode', 'inv'); await set('n3Z', 0.3); await set('n3N', 1000);
  // ch5
  ok((await text('b4Rn')) === 'NAND2', `${tag}: ch5 default NAND2`);
  for (const k of ['inv', 'nor2', 'nand3', 'aoi21', 'short', 'float', 'and2']) await click(`#b4Pre button[data-pre="${k}"]`);
  ok((await page.$$eval('#b4Tt tr', r => r.length)) === 5, `${tag}: ch5 direct-AND table has 4 rows`);
  await click('#b4A'); await click('#b4B'); await click('#b4Pre button[data-pre="short"]'); ok((await text('b4Rx')).startsWith('2'), `${tag}: ch5 short has 2 rows`);
  await page.selectOption('#b4Pu', 'aBCp'); await page.selectOption('#b4Pd', 'aBCs'); ok((await text('b4Rn')) === 'AOI21', `${tag}: ch5 hand-built AOI21`);
  await click('#b4Pre button[data-pre="nand2"]');
  // ch6 (computed on the next frame)
  await page.waitForTimeout(150);
  ok(await has('r5Rf', B['c6.f11']), `${tag}: ch6 default frequency ${B['c6.f11']}`);
  await set('r5V', 0.8); await page.waitForTimeout(250); ok(await has('r5Rf', B['c6.f08']), `${tag}: ch6 0.8 V frequency ${B['c6.f08']}`);
  await set('r5N', 21); await set('r5F', 3); await set('r5V', 0.5); await page.waitForTimeout(400); await set('r5N', 11); await set('r5F', 1); await set('r5V', 1); await page.waitForTimeout(250);
  // ch7
  ok(await has('e6Rh', B['c7.ht']), `${tag}: ch7 heat ${B['c7.ht']}`);
  await set('e6R', 2); ok(await has('e6Rh', B['c7.ht']), `${tag}: ch7 heat unchanged at 100 kΩ`);
  await pick('e6K', 'pmos'); await set('e6W', 8); await click('#e6D'); await set('e6V', 0.5); await click('#e6D'); await set('e6V', 1); await pick('e6K', 'R'); await set('e6R', 1);
  await scrollAll(page);
  const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => e.id));
  ok(!empty.length, `${tag}: empty readouts ${empty.join(',')}`);
  const body = await page.evaluate(() => document.body.innerText);
  ok(!/\b(ch\d+|dg|u)\.[a-z]\w*\b/.test(body.replace(/https?:\S+/g, '')), `${tag}: raw copy key visible: ${(body.match(/\b(ch\d+|dg|u)\.[a-z]\w*\b/) || [])[0]}`);
  if (lang === 'en') { const b2 = body.replace(/中/g, ''); ok(!/[㐀-鿿]/.test(b2), `${tag}: CJK in English: ${(b2.match(/.{0,20}[㐀-鿿].{0,10}/) || [])[0]}`); } // 中 is the language toggle
}

async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .seg label, .toc a, a.back, select, label.chk')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output, span, select')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 12))); } }
    const figs = document.querySelectorAll('figure.dia');
    if (figs.length !== 8) out.push('expected 8 diagrams, found ' + figs.length);
    if (document.querySelectorAll('figure.lab').length !== 6) out.push('expected 6 labs');
    for (const fig of figs) {
      const svg = fig.querySelector('svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width, vb = svg.viewBox.baseVal;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s) { out.push(fig.id + ': empty label'); continue; }
        if (parseFloat(t.getAttribute('font-size')) * k < 10.5) out.push(`${fig.id}: "${s}" too small`);
        const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, base = process.env.ESSAY_BASE_URL, browser = null;
  if (!base) { const port = Number(process.env.ESSAY_PORT || 18920); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  try {
    browser = await chromium.launch({ channel: 'chrome' });
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag);
      if (SHOT) {
        for (const id of ['hero', 'lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'dg-nand', 'dg-cell']) { await page.evaluate(id => (document.getElementById(id) || document.querySelector('.hero')).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      await drive(page, tag, lang);
      await layout(page, tag + ' after driving');
      ok(page.__errors.length === 0, `${tag}: errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      if (process.env.VERBOSE) console.log(`${tag}: ${page.__blocked()} third-party requests blocked`);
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
