'use strict';
// Browser test for "What Makes a Story Suspenseful".
// Usage: NODE_PATH=<a node_modules with playwright> node arts/story/what-makes-a-story-suspenseful/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19133; fails if the port is taken) and closes it at the
// end, unless ESSAY_BASE_URL points at a running one; either way the page served must be this checkout's file. SHOT_DIR
// writes screenshots (never into the repo).
// Checks in both languages at 1280, 390 and 320 px, plus one pass with reduced motion: no errors, no horizontal overflow,
// targets at least 48 px, readouts filled, no raw keys, no CJK in English, diagram labels inside the drawing and at least
// 11 px, every canvas drawn once in view, every lab driven, defaults equal to the prose numbers.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const DIR = path.join(__dirname, '..');
const REL = '/arts/story/what-makes-a-story-suspenseful/';
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const SHOT = process.env.SHOT_DIR || '', ONLY = process.env.ONLY || ''; // ONLY=zh@320 runs the passes whose tag contains it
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
  const all = ['c2Cv', 'c5Cv', 'c6Cv', 'c7Cv', 'c8Cv'];
  for (const id of all) ok(await drawn(page, id), `${tag}: ${id} not drawn`);
  const shot = async (n, s) => { if (SHOT && tag.endsWith('@320')) { await drawn(page, `c${n}Cv`); await page.waitForTimeout(80); await (await page.$('#lab' + n)).screenshot({ path: path.join(SHOT, `${tag}-lab${n}-${s}.png`) }); } };
  const zh = tag.startsWith('zh');
  await is('c2S', '30', 'ch2 default'); await is('c2Q', '50%', 'ch2 even chances'); await set('c2D', 0); await is('c2Say', '0', 'ch2 one side shut'); await is('c2Q', '0%', 'ch2 the open side never comes'); { const a = await text('c2Say'); await click('c2Go'); ok(a === await text('c2Say'), `${tag}: ch2 a shut scene brings no news`); } await shot(2, 'b'); await click('c2Zero'); await set('c2U', 40); await set('c2D', 10); await is('c2S', B['ch2.s'], 'ch2 prose example'); await is('c2Q', '20%', 'ch2 rarer good news'); for (let i = 0; i < 9; i++) await click('c2Go'); await shot(2, 'c'); await set('c2P', 100); await is('c2Say', zh ? '已经有答案' : 'The answer is in', 'ch2 settled'); await shot(2, 'd');
  await is('c5S', B['ch5.even'], 'ch5 default'); for (const [k, v] of [['first', B['ch5.one']], ['last', B['ch5.one']], ['clues', B['ch5.clues']], ['jolts', '113']]) { await pick('c5k', k); await is('c5S', v, 'ch5 ' + k); await is('c5B', '0.250', 'ch5 same budget ' + k); await shot(5, k); } { const a = await text('c5Say'); let same = true; for (let i = 0; i < 6; i++) { await click('c5Again'); if (a !== await text('c5Say')) same = false; } ok(!same, `${tag}: ch5 retelling changes the path`); } await set('c5T', 10); await set('c5P', 95); await is('c5B', '0.048', 'ch5 budget at 95%'); await shot(5, 'far');
  await is('c6A', B['ch6.k90'] + '%', 'ch6 default'); await is('c6H', '100%', 'ch6 how untouched'); await is('c6Y', '90%', 'ch6 Bayes'); await set('c6R', 70); await is('c6A', B['ch6.k70'] + '%', 'ch6 seventy'); await set('c6R', 100); await is('c6A', '0%', 'ch6 certain'); await shot(6, 'b'); await pick('c6w', 'both'); await is('c6H', '0%', 'ch6 both gone'); await shot(6, 'c'); await set('c6R', 50); await is('c6H', '100%', 'ch6 a coin');
  await is('c7S', B['ch7.told'], 'ch7 told'); await is('c7J', B['ch7.toldj'], 'ch7 told, last'); await set('c7T', 10); await shot(7, 'b'); await set('c7T', 15); await is('c7S', B['ch7.un'], 'ch7 never told'); await is('c7J', B['ch7.unj'], 'ch7 never told, last'); await is('c7To', zh ? '不告诉' : 'never', 'ch7 never'); await shot(7, 'c'); await set('c7T', 0); await set('c7N', 0); await is('c7Say', '0', 'ch7 doom'); await shot(7, 'd'); await set('c7N', 30); await shot(7, 'e');
  await is('c8E', B['ch8.a'], 'ch8 even'); await is('c8M', B['ch8.b'], 'ch8 moved'); await is('c8A', B['ch8.all'], 'ch8 all'); await set('c8W', 0); await is('c8M', B['ch8.a'], 'ch8 no moving'); await shot(8, 'b'); await set('c8K', 6); await set('c8W', 3); await shot(8, 'c'); { const a = await text('c8Say'); await click('c8Again'); ok(a !== await text('c8Say'), `${tag}: ch8 another story`); } await shot(8, 'd');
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
    if (figs.length !== 9) out.push('only ' + figs.length + ' diagrams');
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
    if (!base) { const port = Number(process.env.ESSAY_PORT || 19133); srv = await serve(port); base = `http://127.0.0.1:${port}`; }
    base = base.replace(/\/$/, '');
    ok(await (await fetch(base + REL + 'app.js')).text() === fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), 'the server does not serve this checkout');
    browser = await chromium.launch();
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'reduce']]) {
      if (ONLY && !`${lang}@${w}`.includes(ONLY)) continue;
      const page = await open(browser, base, w, lang, motion), tag = `${lang}@${w}${motion ? '-reduced' : ''}`;
      await layout(page, tag, w);
      await diagrams(page, tag);
      if (lang === 'en') { const cjk = ((await page.evaluate(() => { const t = document.getElementById('langToggle'); const s = document.body.innerText; return t ? s.split(t.innerText).join('') : s; })).match(/.{0,30}[一-鿿]+.{0,10}/g) || []); ok(cjk.length === 0, `${tag}: Chinese text on the English page: ${cjk.slice(0, 3).join(' | ')}`); }
      if (SHOT && !motion) {
        await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        for (const n of [2, 5, 6, 7, 8]) { await drawn(page, `c${n}Cv`); await (await page.$('#lab' + n)).screenshot({ path: path.join(SHOT, `${tag}-lab${n}.png`) }); }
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
