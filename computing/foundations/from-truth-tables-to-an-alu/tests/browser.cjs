'use strict';
// Browser smoke test for "How an ALU Works".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/foundations/from-truth-tables-to-an-alu/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18944) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. Every request that is not to that server is aborted (no third-party traffic). SHOT_DIR=/path
// writes a few screenshots (never into the repo). A hard timeout ends the run.
// Checks Chinese at 1280 and 390 and English at 1280: no console or page errors, no horizontal overflow, controls at
// least 48 px, readouts and live sentences filled, no raw copy keys, no CJK in English; each lab driven once, with the
// defaults checked against the prose numbers (read from the build's bindings, not typed in).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/computing/foundations/from-truth-tables-to-an-alu/';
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
  const lead = async (id, s) => (await text(id)).startsWith(s);
  // ch2: three judges, parity, a hand-made table, four inputs
  ok(await lead('t1Rs', B['c2.majS'] + ' ') && await lead('t1Rm', B['c2.majM'] + ' '), `${tag}: ch2 defaults`);
  ok((await text('t1Re')) === 'AB + AC + BC', `${tag}: ch2 majority formula`);
  await click('#t1Pre [data-pre="xor"]'); ok(await lead('t1Rm', B['c2.xor'] + ' '), `${tag}: ch2 parity`);
  await click('#t1Pre [data-pre="rule"]'); ok((await text('t1Re')) === B['c10.rule'], `${tag}: ch2 rule`);
  await click('#t1Cells button:nth-child(1)'); ok(await lead('t1Ro', '4 '), `${tag}: ch2 toggled cell`);
  await click('#t1Pre [data-pre="but"]'); await click('#t1Pre [data-pre="seg"]'); ok((await page.$$('#t1Cells button')).length === 16, `${tag}: ch2 16 rows`); await shot(page, tag, 'lab1-seg', '#lab1');
  await pick('t1N', '3'); await click('#t1Pre [data-pre="maj"]');
  // ch3: refuse bad groups, fall into the trap, then the best
  const cell = async rs => { for (const r of rs) await page.evaluate(r => [...document.querySelectorAll('.kcell')][r].click(), [0, 1, 3, 2].indexOf(r >> 2) * 4 + [0, 1, 3, 2].indexOf(r & 3)); await click('#k2Add'); };
  ok(await lead('k2Rc', '4 '), `${tag}: ch3 default covers the corners`);
  await click('#k2Add'); const none = await text('k2Say'); await cell([0, 1]); const zero = await text('k2Say'); await click('#k2Clear'); await cell([5, 7, 13]); ok(new Set([none, zero, await text('k2Say')]).size === 3, `${tag}: ch3 three different refusals`);
  await click('#k2Clear'); await cell([5, 7]); await cell([5, 13]); ok(await lead('k2Rc', '7 '), `${tag}: ch3 all covered by hand`);
  await click('#k2Pre [data-pre="trap"]'); for (const g of [[5, 7, 13, 15], [12, 13], [6, 7], [11, 15], [1, 5]]) await cell(g); ok(await lead('k2Rm', B['c3.trapBig'] + ' ') && await lead('k2Rb', B['c3.trap'] + ' '), `${tag}: ch3 trap ${await text('k2Rm')}`); await shot(page, tag, 'lab2-trap', '#lab2');
  await click('#k2List button:nth-child(1)'); ok(await lead('k2Rm', B['c3.trap'] + ' '), `${tag}: ch3 big group deleted`);
  await click('#k2Pre [data-pre="five"]'); await click('#k2Solve'); ok(await lead('k2Rm', B['c3.five'] + ' '), `${tag}: ch3 five`); await click('#k2Pre [data-pre="check"]'); await click('#k2Solve'); await layout(page, tag + ' chessboard'); await click('#k2Reset'); await click('#k2Pre [data-pre="corners"]');
  // ch5: the reader finds the worst case
  for (const n of ['8', '32', '64']) { await pick('r3N', n); await set('r3S', 0); await set('r3L', n); ok(await lead('r3Rr', B['c5.r' + n] + ' ') && (await text('r3Rw')) === B['c5.r' + n] + ' / ' + B['c5.f' + n], `${tag}: ch5 worst at ${n}`); }
  ok((await text('r3Rg')) === B['c5.gr64'] + ' / ' + B['c5.gf64'], `${tag}: ch5 gates`); await shot(page, tag, 'lab3-64', '#lab3'); await click('#r3R'); await set('r3L', 0); await pick('r3N', '16');
  // ch6
  ok((await text('m4Ra')) === '39', `${tag}: ch6 after three steps`); await click('#m4Step'); ok((await text('m4Ra')) === '143', `${tag}: ch6 step`); await click('#m4All'); ok((await text('m4Rp')) === B['c6.p'], `${tag}: ch6 product`);
  await set('m4A', 255); await set('m4B', 255); await click('#m4All'); ok((await text('m4Ra')) === '65,025', `${tag}: ch6 largest`); await shot(page, tag, 'lab4-max', '#lab4'); await click('#m4Reset');
  // ch7
  const flags = async () => [await text('a5Rr'), await text('a5Rz'), await text('a5Rn'), await text('a5Rc')].join();
  ok((await flags()) === '200,0,1,0', `${tag}: ch7 default trap ${await flags()}`);
  for (let op = 0; op < 8; op++) { await pick('a5Op', String(op)); for (const [a, b] of [[193, 77], [90, 90], [5, 7]]) { await set('a5A', a); await set('a5B', b); const d = M.alu(op, a, b); ok((await flags()) === [d.r, d.z, d.n, d.c].join(), `${tag}: ch7 op ${op} ${a} ${b}`); } }
  await scrollAll(page);
  const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => e.id));
  ok(!empty.length, `${tag}: empty readouts ${empty.join(',')}`);
  const body = await page.evaluate(() => document.body.innerText);
  ok(!/\b(ch\d+|dg|u)\.[a-z]\w*\b/.test(body.replace(/https?:\S+/g, '')), `${tag}: raw copy key visible: ${(body.match(/\b(ch\d+|dg|u)\.[a-z]\w*\b/) || [])[0]}`);
  if (lang === 'en') { const b2 = body.replace(/中/g, ''); ok(!/[㐀-鿿]/.test(b2), `${tag}: CJK in English: ${(b2.match(/.{0,20}[㐀-鿿].{0,10}/) || [])[0]}`); } // 中 is the language toggle
}

async function shot(page, tag, name, sel) { if (!SHOT) return; await page.evaluate(q => document.querySelector(q).scrollIntoView({ block: 'start', behavior: 'instant' }), sel); await page.waitForTimeout(250); await page.locator(sel).screenshot({ path: path.join(SHOT, `${tag}-${name}.png`) }); }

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
    if (document.querySelectorAll('figure.lab').length !== 5) out.push('expected 5 labs');
    for (const fig of figs) {
      const svg = fig.querySelector('svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width, vb = svg.viewBox.baseVal;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s) { out.push(fig.id + ': empty label'); continue; }
        if (parseFloat(t.getAttribute('font-size')) * k < 10.5) out.push(`${fig.id}: "${s}" too small`);
        const b = t.getBBox(); for (const u of svg.querySelectorAll('text')) { if (u === t) break; const q = u.getBBox(); if (b.x < q.x + q.width - 1 && q.x < b.x + b.width - 1 && b.y < q.y + q.height - 5 && q.y < b.y + b.height - 5) out.push(`${fig.id}: "${s}" overlaps "${u.textContent}"`); }
        if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, base = process.env.ESSAY_BASE_URL, browser = null;
  if (!base) { const port = Number(process.env.ESSAY_PORT || 18944); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
  base = base.replace(/\/$/, '');
  try {
    browser = await chromium.launch({ channel: 'chrome' });
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag);
      if (SHOT) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-hero.png`) }); await page.locator('#ch2 .wrap').first().screenshot({ path: path.join(SHOT, `${tag}-prose.png`) });
        for (const e of await page.$$('figure.dia, figure.lab')) { await e.scrollIntoViewIfNeeded(); await page.waitForTimeout(150); await e.screenshot({ path: path.join(SHOT, `${tag}-${await e.getAttribute('id')}.png`) }); }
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
