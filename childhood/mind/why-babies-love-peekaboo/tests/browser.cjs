'use strict';
// Browser test for "Why Do Babies Like Peekaboo?".
// Usage: NODE_PATH=<a node_modules with playwright> node childhood/mind/why-babies-love-peekaboo/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19125; fails if the port is taken) and closes it at the
// end, unless ESSAY_BASE_URL points at a running one; either way the page served must be this checkout's file. SHOT_DIR
// writes screenshots (never into the repo).
// Checks in both languages at 1280, 390 and 320 px, plus one pass with reduced motion: no errors, no horizontal overflow,
// targets at least 48 px, readouts filled, no raw keys, no CJK in English, diagram labels inside the drawing and at least
// 11 px, every canvas drawn once in view, every lab driven, defaults equal to the prose numbers.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const DIR = path.join(__dirname, '..');
const REL = '/childhood/mind/why-babies-love-peekaboo/';
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const killer = setTimeout(() => { console.error('FAIL: timed out'); process.exit(2); }, Number(process.env.TEST_TIMEOUT_MS || 280000));

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise((r, no) => { srv.once('error', no); srv.listen(port, '127.0.0.1', () => r(srv)); });
}

async function open(browser, base, width, lang, motion) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: motion || 'no-preference' });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance|googletagmanager|google-analytics/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.route(u => !/^https?:\/\/(127\.0\.0\.1|localhost)/.test(String(u)), r => r.abort()); // no third-party fetches in tests
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true);
  page.__errors = errors;
  return page;
}

async function drawn(page, id) { // canvases draw only on screen: bring one into view and poll until it has pixels
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
  return page.waitForFunction(id => {
    const c = document.getElementById(id), b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || !c.width) return false;
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) k++; return k > 300;
  }, id, { timeout: 5000 }).then(() => true, () => false);
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const is = async (id, part, m) => { const s = await text(id); ok(s.includes(part), `${tag}: ${m}: "${s}" lacks "${part}"`); };
  const all = ['c1Cv', 'c3Cv', 'c6Cv', 'c7Cv', 'c8Cv'];
  for (const id of all) ok(await drawn(page, id), `${tag}: ${id} not drawn`);
  const shot = async (n, s) => { if (SHOT && tag.endsWith('@320')) { await drawn(page, `c${n}Cv`); await page.waitForTimeout(80); await (await page.$('#lab' + n)).screenshot({ path: path.join(SHOT, `${tag}-lab${n}-${s}.png`) }); } };
  const zh = tag.startsWith('zh');
  await is('c1N', '12', 'ch1 opens with twelve rounds'); await click('c1Face'); await is('c1N', '13', 'ch1 a changed face is a round'); await is('c1Say', zh ? '另一张脸' : 'different face', 'ch1 says the face changed'); ok(parseFloat(await text('c1S')) > 7, `${tag}: ch1 a changed face is a big surprise`); await shot(1, 'b');
  await pick('c1g', 'fixed'); await is('c1N', '12', 'ch1 a new game starts again'); await is('c1S', '0.1', 'ch1 regular game'); await click('c1Ten'); await is('c1N', '22', 'ch1 ten more'); await pick('c1g', 'any'); await click('c1Ten'); await click('c1Ten'); await click('c1Ten'); await is('c1N', '42', 'ch1 past the forty shown'); await shot(1, 'c'); await click('c1Zero'); await is('c1S', '—', 'ch1 start over'); await is('c1B', '13%', 'ch1 even guess'); await shot(1, 'd'); await click('c1One'); await is('c1N', '1', 'ch1 one round');
  await is('c3P', B['ch3.def'] + '%', 'ch3 default'); await is('c3X', '1.5', 'ch3 crossing'); await set('c3T', 0); await is('c3P', B['ch3.zero'] + '%', 'ch3 no wait'); await set('c3T', 3); await set('c3S', 2); await is('c3P', B['ch3.bright'] + '%', 'ch3 striking cue'); await shot(3, 'b'); await set('c3S', 0.5); await is('c3X', zh ? '一开始' : 'from the start', 'ch3 weak cue'); await set('c3N', 0); await is('c3X', zh ? '不会' : 'never', 'ch3 no habit'); await shot(3, 'c');
  await is('c6K', B['ch6.b'], 'ch6 knows'); await is('c6F', B['ch6.b'], 'ch6 familiar'); await pick('c6b', 'none'); await is('c6K', zh ? '一样久' : 'the same', 'ch6 no box'); await is('c6F', B['ch6.b'], 'ch6 familiar, no box'); await is('c6Say', '6.9', 'ch6 parts by'); await shot(6, 'b'); await pick('c6b', 'box'); await set('c6V', 7); await is('c6F', B['ch6.f7'], 'ch6 seven viewings'); await is('c6F', zh ? '分不开' : 'not told from zero', 'ch6 seven viewings: the readout says it is not a reversal'); await is('c6Say', zh ? '和零分不开' : 'told from zero', 'ch6 seven viewings: so does the sentence'); await shot(6, 'c'); await pick('c6b', 'none'); await is('c6Say', zh ? '太小了' : 'too little', 'ch6 seven viewings, no box: too small to tell'); await set('c6V', 5); await shot(6, 'd');
  await is('c7E', B['ch7.e'] + '%', 'ch7 eyes'); await is('c7H', B['ch7.h'] + '%', 'ch7 hands'); await set('c7D', 0); await is('c7H', B['ch7.e'] + '%', 'ch7 no hurdle'); await shot(7, 'b'); await set('c7D', 0.5); await set('c7M', 0); await is('c7H', '<1%', 'ch7 no memory'); await set('c7M', 1); await is('c7E', '>99%', 'ch7 strong memory'); await shot(7, 'c');
  await is('c8P', B['ch8.k1'] + '%', 'ch8 one a side'); { const a = await text('c8A'); await click('c8Again'); ok(a !== await text('c8A'), `${tag}: ch8 a new draw`); } for (let i = 0; i < 12 && Number((await text('c8O')).replace('−', '-')) > Number((await text('c8A')).replace('−', '-')); i++) await click('c8Again'); await is('c8Say', zh ? '反过来了' : 'wrong way round', 'ch8 a reversed draw'); await shot(8, 'b'); await set('c8K', 5); await is('c8P', B['ch8.k5'] + '%', 'ch8 five a side'); await set('c8K', 20); await is('c8P', B['ch8.k20'] + '%', 'ch8 twenty a side'); await shot(8, 'c'); await set('c8F', 25); await is('c8P', '73%', 'ch8 a smaller gap');
  for (const id of all) ok(await drawn(page, id), `${tag}: ${id} not drawn after driving`);
  const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say, .ctl output')].filter(e => !e.textContent.trim()).map(e => e.id)); ok(!empty.length, `${tag}: empty ${empty.join()}`);
  ok(!/\b(ch\d+|dg|u|g)\.[a-z][a-zA-Z0-9]*\b/.test(await page.evaluate(() => document.body.innerText)), `${tag}: raw copy key visible`);
}

async function layout(page, tag, width) {
  const r = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .seg label, .chk, .toc a, a.back')) {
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
    if (figs.length < 10) out.push('only ' + figs.length + ' diagrams');
    for (const fig of figs) {
      const svg = fig.querySelector('svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      const vb = svg.viewBox.baseVal;
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); if (!s || /^dg\./.test(s)) { out.push(fig.id + ': empty label'); continue; }
        const fs = parseFloat(getComputedStyle(t).fontSize) * k; if (fs < 11) out.push(`${fig.id}: "${s}" ${fs.toFixed(1)}px`);
        const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s}" outside`);
      }
    }
    return out;
  });
  r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
}

(async () => {
  let srv = null, browser = null, base = process.env.ESSAY_BASE_URL;
  try {
    if (!base) { const port = Number(process.env.ESSAY_PORT || 19125); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    ok(await (await fetch(base + REL + 'app.js')).text() === fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), 'the server does not serve this checkout');
    browser = await chromium.launch();
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'reduce']]) {
      const page = await open(browser, base, w, lang, motion), tag = `${lang}@${w}${motion ? '-reduced' : ''}`;
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (lang === 'en') { const cjk = ((await page.evaluate(() => { const t = document.getElementById('langToggle'); const s = document.body.innerText; return t ? s.split(t.innerText).join('') : s; })).match(/.{0,30}[一-鿿]+.{0,10}/g) || []); ok(cjk.length === 0, `${tag}: Chinese text on the English page: ${cjk.slice(0, 3).join(' | ')}`); }
      if (SHOT && !motion) {
        await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        for (const n of [1, 3, 6, 7, 8]) { await drawn(page, `c${n}Cv`); await (await page.$('#lab' + n)).screenshot({ path: path.join(SHOT, `${tag}-lab${n}.png`) }); }
        for (const f of await page.$$('figure.dia')) await f.screenshot({ path: path.join(SHOT, `${tag}-${await f.getAttribute('id')}.png`) });
      }
      await drive(page, tag);
      await layout(page, tag + ' after driving', w);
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
})().catch(e => { console.error('FAIL ' + (e && e.stack || e)); process.exit(1); });
