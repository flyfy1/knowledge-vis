'use strict';
// Browser smoke test for "Why can't you divide by zero?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node math/arithmetic/why-you-cannot-divide-by-zero/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19091) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/math/arithmetic/why-you-cannot-divide-by-zero/';
const PORT = Number(process.env.ESSAY_PORT || 19091);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 360000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, still) {
  const ctx = await browser.newContext({ reducedMotion: still ? 'reduce' : 'no-preference', viewport: { width, height: 900 }, serviceWorkers: 'block' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  page.__errors = errors; page.__ctx = ctx;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const sel = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id), has = async (id, re) => re.test(await text(id));
  const drawn = id => page.evaluate(id => { const e = document.getElementById(id); return e.toDataURL(); }, id);
  const seen = async id => { await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center', behavior: 'instant' }), id); await page.waitForFunction(id => { const e = document.getElementById(id), d = e.getContext('2d').getImageData(0, 0, e.width, e.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, id, { timeout: 5000 }); };
  const shot = async (lab, name) => { if (!process.env.SHOTS) return; const h = await page.$('#' + lab); await h.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(200); await h.screenshot({ path: `${process.env.SHOTS}/${tag.replace(/\W+/g, '-')}-${lab}-${name}.png` }); };
  const clean = async (id, m) => ok(!(await has(id, /ch\d+\.|\{|undefined|NaN|null/)), `${tag}: ${m} text ${await text(id)}`);
  /* ch3 */
  await seen('c3Cv'); ok(await has('c3L', /^−4$/) && await has('c3R', /^4$/) && await has('c3Say', /no limit|没有极限/), `${tag}: ch3 start`);
  const a = await drawn('c3Cv'); await set('c3P', 1); await set('c3C', 3); ok(await has('c3L', /^3$/) && await has('c3R', /^3$/) && await has('c3Say', /0 ÷ 0/), `${tag}: ch3 3x ÷ x`); await page.waitForTimeout(80); ok(a !== await drawn('c3Cv'), `${tag}: ch3 redraws`); await shot('lab3', 'meet');
  for (let p = 0; p <= 3; p++) for (let q = 1; q <= 3; q++) { await set('c3P', p); await set('c3Q', q); await clean('c3Say', 'ch3'); } await set('c3K', 20); await shot('lab3', 'far');
  for (const c of [1, 6]) for (const p of [0, 3]) for (const q of [1, 3]) for (const k of [0, 20]) { for (const [i, v] of [['c3C', c], ['c3P', p], ['c3Q', q], ['c3K', k]]) await set(i, v); for (const i of ['c3L', 'c3R', 'c3Ko']) ok(!(await has(i, /\de[-+]?\d|NaN|undefined/)), `${tag}: ch3 ${i} ${await text(i)}`); if (c + p + k === 26 && q === 3) await shot('lab3', 'huge'); }
  ok(await page.evaluate(() => [...document.querySelectorAll('#lab3 .read b, #c3Ko')].every(e => e.scrollWidth <= e.clientWidth + 1 || getComputedStyle(e).display === 'inline') && document.documentElement.scrollWidth <= window.innerWidth + 1), `${tag}: ch3 extremes fit`);
  /* ch4 */
  ok(await has('c4N', /^4 \/ 6$/), `${tag}: ch4 start ${await text('c4N')}`); await set('c4V', 0); ok(await has('c4N', /^1 \/ 6$/) && await has('c4Say', /only 1 rule|只坏了 1 条/), `${tag}: ch4 nought`); await shot('lab4', 'zero');
  await pick('c4M', 'one'); ok(await has('c4N', /^2 \/ 6$/), `${tag}: ch4 one, v = 0 ${await text('c4N')}`); await set('c4V', -2.5); ok(await has('c4N', /^5 \/ 6$/), `${tag}: ch4 one ${await text('c4N')}`); await clean('c4Say', 'ch4'); await shot('lab4', 'one');
  /* ch6 */
  const row = n => page.evaluate(n => [...document.querySelectorAll('#c6T tr')][n].innerText.split(/\s*\t\s*|\n/).map(x => x.trim()).filter(Boolean), n);
  ok((await row(0)).slice(2).join() === '∞,+∞,∞', `${tag}: ch6 1 ÷ 0 ${await row(0)}`);
  for (const [A, o, B, want] of [['m1', 'div', 'n0', '∞,−∞,∞'], ['inf', 'mul', 'n0', 'none,NaN,⊥'], ['inf', 'add', 'inf', 'none,+∞,⊥'], ['n0', 'div', 'n0', 'none,NaN,⊥'], ['n2', 'sub', 'm1', '3,3,3']]) { await sel('c6A', A); await sel('c6O', o); await sel('c6B', B); const r = (await row(0)).slice(2).join().replace(/没有/g, 'none'); ok(r === want, `${tag}: ch6 ${A} ${o} ${B} ${r}`); await shot('lab6', A + o + B); }
  /* ch9 */
  await seen('c9Cv'); ok(await has('c9N', /^4$/), `${tag}: ch9 start ${await text('c9N')}`); await set('c9E', 12); await pick('c9B', 'b2'); ok(await has('c9N', /^40$/) && await has('c9Say', /0\.111…/), `${tag}: ch9 base 2 ${await text('c9N')}`); await shot('lab9', 'b2'); await pick('c9B', 'b16'); ok(await has('c9Say', /0\.FFF…/), `${tag}: ch9 base 16`); await set('c9E', 1); await set('c9D', 9); await shot('lab9', 'near');
  /* ch10 */
  await seen('c10Cv'); ok(await has('c10L', /^0$/) && await has('c10X', /^−2$/) && await has('c10N', /^250 \/ 1,331$/), `${tag}: ch10 start`); await pick('c10R', 'none'); ok(await has('c10X', /^−1$/), `${tag}: ch10 none`); await pick('c10R', 'plus'); ok(await has('c10N', /^0 \//), `${tag}: ch10 plus`); await shot('lab10', 'plus');
  /* ch11 */
  const press = i => page.evaluate(i => document.querySelector(`#c11S button[data-i="${i}"]`).click(), i), first = () => page.evaluate(() => [...document.querySelectorAll('#c11S li')].findIndex(e => e.classList.contains('first')));
  ok(await page.evaluate(() => [...document.querySelectorAll('#c11S .val')].every(e => e.textContent === '?')) && await first() === -1, `${tag}: ch11 covered`);
  await press(2); ok(await first() === 4 && await has('c11Say', /line 3.*line 5|第 3 行.*第 5 行/), `${tag}: ch11 classic`); await shot('lab11', 'classic'); await press(4); ok(await has('c11Say', /You found it|找到了/), `${tag}: ch11 hit`); await set('c11X', 0); ok(await first() === 6, `${tag}: ch11 classic at 0`);
  await pick('c11P', 'solve'); ok(await first() === -1 && await has('c11Xo', /x = 3/), `${tag}: ch11 solve covered`); await press(2); ok(await first() === 2 && await has('c11Say', /You found it|找到了/), `${tag}: ch11 solve`); await set('c11X', 5); ok(await first() === 0 && await has('c11Say', /does not solve|不是方程的解/), `${tag}: ch11 solve off`); await clean('c11Say', 'ch11');
  await pick('c11P', 'root'); await press(3); ok(await first() === 3 && await page.evaluate(() => document.getElementById('c11Xw').offsetParent === null), `${tag}: ch11 root`); await shot('lab11', 'root'); await page.evaluate(() => document.getElementById('c11Z').click()); ok(await first() === -1, `${tag}: ch11 cover again`);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, figure.lab .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text, .none').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
    out.clip = [...document.querySelectorAll('.tt th, .tt td, .steps span, .btn, .read b')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
    { const cv = document.createElement('canvas').getContext('2d'); document.querySelectorAll('figure.lab select').forEach(e => { const cs = getComputedStyle(e); cv.font = cs.font; const w = Math.max(...[...e.options].map(o => cv.measureText(o.textContent).width)); if (w > e.clientWidth - (cs.appearance === 'none' ? 6 : 28)) out.clip.push('select ' + e.id + ' ' + Math.round(w) + '>' + e.clientWidth); }); }
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.lab.length === 0, `${tag}: diagram labels ${r.lab.join('; ')}`);
  ok(r.clip.length === 0, `${tag}: clipped ${[...new Set(r.clip)].join('; ')}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);                                          // fails if another process holds the port
  const base = `http://127.0.0.1:${PORT}`;
  const got = await new Promise((r, j) => http.get(base + REL + 'models.js', x => { let d = ''; x.on('data', c => { d += c; }).on('end', () => r(d)); }).on('error', j));
  if (got !== fs.readFileSync(path.join(ROOT, REL, 'models.js'), 'utf8')) throw new Error('port serves other files');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, still] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'still'], [390, 'zh', 'still']]) {
      const tag = `${lang}@${w}${still ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, still);
      await sweep(page, tag, lang);
      if (process.env.SHOTS && !still) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(120); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id') || 'lab-list'}.png` }); }
      }
      await drive(page, tag);
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.__ctx.close();
    }
  } finally {
    await browser.close();
    srv.close();
    clearTimeout(guard);
  }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
