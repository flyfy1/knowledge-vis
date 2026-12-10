'use strict';
// Browser smoke test for "How Everything Becomes Zeros and Ones".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/foundations/how-everything-becomes-bits/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18917) and closes it at the end, unless ESSAY_BASE_URL
// points at a running one. A self-exit timer (TEST_TIMEOUT_MS, default 280 s; a full run with screenshots takes about 170 s) stops a hung run. Third-party requests
// are blocked. SHOT_DIR=/path writes screenshots (never into the repo). Uses the installed Chrome (channel 'chrome').
// Checks in Chinese at 1280 and 390 and in English at 1280: no console or page errors, no horizontal overflow, every
// control at least 48 px, every readout and live sentence filled, no raw copy keys, no CJK on the English page outside
// the specimen regions (the bit inspector, the file inspector and the 锟斤拷 diagram show Chinese text as data); each
// diagram's labels non-empty, inside the SVG and at least 11 px; each lab driven with the defaults checked against the
// prose bindings.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const DIR = path.join(__dirname, '..');
const REL = '/computing/foundations/how-everything-becomes-bits/';
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
const killer = setTimeout(() => { console.error('FAIL: timed out'); process.exit(2); }, Number(process.env.TEST_TIMEOUT_MS || 280000));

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
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance|googletagmanager|google-analytics/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.route(u => !/^https?:\/\/(127\.0\.0\.1|localhost)/.test(String(u)), r => r.abort()); // no third-party fetches
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true);
  page.__errors = () => errors.filter(e => !/ERR_FAILED|net::/.test(e));
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(20); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  // ch1
  ok((await text('c1Bin')) === B['ch1.bits'] && (await text('c1Found')) === B['ch1.secret'], `${tag}: ch1 default answers = binary of the secret`);
  await set('c1N', 4); ok((await text('c1Bin')).length === 4, `${tag}: ch1 four bits`);
  await set('c1S', 11); ok((await text('c1Bin')) === '1011', `${tag}: ch1 eleven = 1011`);
  await set('c1N', 12); await set('c1S', 4095); ok((await text('c1Bin')) === '1'.repeat(12), `${tag}: ch1 4095`);
  for (const k of ['coin', 'die', 'letters', 'cards', 'ascii', 'gb2312', 'unicode']) await pick('c1k', k);
  ok((await text('c1Need')).includes(B['ch1.bUni']), `${tag}: ch1 unicode needs 21 bits`);
  // ch2
  ok((await text('c2Hex')) === '0x2A', `${tag}: ch2 default 42 = 0x2A`);
  await set('c2In', '255'); await click('c2Inc');
  ok((await text('c2Hex')) === '0x00', `${tag}: ch2 255 + 1 overflows to 0x00`);
  await set('c2In', '-1'); ok((await text('c2U')) === '255' && (await text('c2Hex')) === '0xFF', `${tag}: ch2 −1 is 0xFF = 255 unsigned`);
  await set('c2In', '127'); await click('c2Inc'); ok((await text('c2S')) === B['ch3.wrap'], `${tag}: ch2 127 + 1 reads −128 signed`);
  await pick('c2w', '16'); await pick('c2w', '32'); await set('c2In', '0x2A');
  await page.evaluate(() => document.querySelector('#c2Bits button[data-i="0"]').click());
  ok((await text('c2Hex')) === '0x0000002B', `${tag}: ch2 flipping bit 0 of 0x2A`);
  await set('c2In', 'abc'); ok((await page.evaluate(() => document.getElementById('c2Say').textContent)).length > 5, `${tag}: ch2 bad input sentence`);
  await set('c2In', '42'); await pick('c2w', '8');
  // ch5
  await click('c5Kjk');
  const chain = await page.evaluate(() => [...document.querySelectorAll('#c5Chain li')].map(l => l.textContent));
  ok(chain.length === 4 && chain[3].includes(M.kunJinKao('乱码').asGbk) && chain[0].includes(B['ch4.kgbk']), `${tag}: ch5 replay chain`);
  await set('c5In', '你好'); await pick('c5w', 'utf8'); await pick('c5r', 'w1252');
  ok((await text('c5Mis')) === 'ä½ å¥½', `${tag}: ch5 UTF-8 read as 1252`);
  await pick('c5r', 'gbk'); ok((await text('c5Mis')) === '浣犲ソ', `${tag}: ch5 UTF-8 read as GBK`);
  await pick('c5r', 'utf16le'); await pick('c5w', 'gbk'); await pick('c5w', 'w1252'); await pick('c5r', 'utf8');
  await page.evaluate(() => document.querySelector('#c5Presets button[data-p="3"]').click());
  ok((await text('c5Cp')) === B['ch5.famCp'] && (await text('c5U8')) === B['ch5.famU8'] && (await text('c5U16')) === B['ch5.famU16'] && (await text('c5G')) === '1', `${tag}: ch5 family emoji counts`);
  for (const p of [0, 1, 2, 4, 5]) await page.evaluate(p => document.querySelector(`#c5Presets button[data-p="${p}"]`).click(), p);
  // ch6
  for (const bt of [1, 4, 8]) { await set('c6B', bt); ok((await text('c6Used')) === B[`ch6.used${bt}`], `${tag}: ch6 colours used at ${bt} bits`); }
  await pick('c6z', 'photo'); ok((await text('c6Size')).includes(B['ch6.photo']), `${tag}: ch6 photo size`);
  await pick('c6c', 'grey'); await pick('c6z', 'uhd'); await pick('c6z', 'hd'); await set('c6B', 3); await pick('c6c', 'rgb'); await pick('c6z', 'tiny');
  // ch7
  await set('c7R', 6); await set('c7B', 16);
  ok((await text('c7Br')).includes(B['ch7.cdbr']) && (await text('c7Min')).includes(B['ch7.cdmin']), `${tag}: ch7 CD bit rate and minute`);
  ok((await text('c7Snr')).includes(B['ch7.snr16']), `${tag}: ch7 16-bit SNR matches the prose`);
  for (const [r, bt] of [[0, 1], [7, 2], [3, 8], [2, 3]]) { await set('c7R', r); await set('c7B', bt); }
  // ch8
  for (const f of ['png', 'bmp', 'wav', 'txt', 'renamed']) for (const v of ['hex', 'text', 'grey', 'fmt']) { await pick('c8f', f); await pick('c8v', v); }
  const pngName = await page.evaluate(() => document.getElementById('c8Type').textContent);
  ok(pngName.length > 2 && (await page.evaluate(() => document.querySelectorAll('#c8Out .pix i').length)) === 6, `${tag}: ch8 renamed PNG still parses to 6 pixels`);
  await pick('c8f', 'bmp'); ok((await text('c8Size')).includes(B['ch8.bmp']), `${tag}: ch8 BMP size`);
  await pick('c8f', 'png'); await pick('c8v', 'hex');
  await page.waitForTimeout(120);
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
  ok(!/\b(ch\d+|dg|u|g)\.[a-z][a-zA-Z0-9]*\b/.test(await page.evaluate(() => document.querySelector('main, article, body').innerText)), `${tag}: raw copy key visible`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], input[type=text], .seg label, .toc a, a.back')) {
      const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className || e.tagName} ${b.width.toFixed(0)}×${b.height.toFixed(0)}`);
    }
    for (const c of document.querySelectorAll('.ctl')) { const cb = c.getBoundingClientRect(); for (const k of c.querySelectorAll('label, output, span')) { const b = k.getBoundingClientRect(); if (b.width && (b.right > cb.right + 1 || b.left < cb.left - 1)) out.push('control spills out ' + (k.id || k.textContent.slice(0, 12))); } }
    for (const l of document.querySelectorAll('figure.lab')) { const lb = l.getBoundingClientRect(); for (const k of l.querySelectorAll('.read div, .cards, .bitrow, .qlist')) { const b = k.getBoundingClientRect(); if (b.width && b.right > lb.right + 1) out.push('lab content spills ' + (k.id || k.className)); } }
    return out;
  });
  r.forEach(m => fails.push(`${tag}@${width}: ${m}`)); checks++;
}

async function diagrams(page, tag) {
  const r = await page.evaluate(() => {
    const out = [];
    const figs = document.querySelectorAll('figure.dia');
    if (figs.length < 10) out.push('only ' + figs.length + ' diagrams');
    for (const fig of figs) {
      const svg = fig.querySelector('svg'), vb = svg.viewBox.baseVal, k = svg.getBoundingClientRect().width / vb.width;
      if ((svg.getAttribute('aria-label') || '').length < 8) out.push(fig.id + ': aria-label');
      if ((fig.querySelector('figcaption') || { textContent: '' }).textContent.trim().length < 8) out.push(fig.id + ': caption');
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s || /^dg\./.test(s)) { out.push(fig.id + ': empty label'); continue; }
        const fs = parseFloat(getComputedStyle(t).fontSize) * k; if (fs < 11) out.push(`${fig.id}: "${s}" ${fs.toFixed(1)}px`);
        const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5 || b.y < -0.5 || b.y + b.height > vb.height + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, browser = null, base = process.env.ESSAY_BASE_URL;
  try {
    if (!base) { const port = Number(process.env.ESSAY_PORT || 18917); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    browser = await chromium.launch({ channel: 'chrome' });
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, base, w, lang), tag = `${lang}@${w}`;
      await scrollAll(page);
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (lang === 'en') {
        const s = await page.evaluate(() => {
          const skip = new Set(['lab5', 'lab8', 'dg-kjk', 'langToggle']);
          const walk = n => { if (n.nodeType === 3) return n.textContent; if (n.nodeType !== 1 || skip.has(n.id) || /^(SCRIPT|STYLE)$/.test(n.tagName)) return ''; return [...n.childNodes].map(walk).join(''); };
          return walk(document.body);
        });
        // Allowed in prose: the specimen characters written as character references in content.en.md.
        const ALLOWED = /[你好浣犲ソ锟斤拷烫屯谢鐨勬枃浠的龘]/g;
        const cjk = (s.replace(ALLOWED, '').match(/.{0,30}[⺀-鿿　-〿＀-￯]+.{0,10}/g) || []);
        ok(cjk.length === 0, `${tag}: Chinese text on the English page: ${cjk.slice(0, 3).join(' | ')}`);
      }
      if (SHOT) {
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        for (const id of ['lab1', 'lab2', 'lab5', 'lab6', 'lab7', 'lab8', 'dg-kjk', 'dg-utf8', 'dg-same']) { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), id); await page.waitForTimeout(200); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving', w);
      ok(page.__errors().length === 0, `${tag}: errors: ${page.__errors().slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    if (browser) await browser.close();
    if (srv) srv.close();
    clearTimeout(killer);
  }
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  if (fails.length) { fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); process.exit(1); }
})().catch(e => { console.error('FAIL ' + (e && e.stack || e)); process.exit(1); });
