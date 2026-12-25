'use strict';
// Browser test of the attention page.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/ml/attention-mechanism/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19172) and closes it. SHOTS=<dir> also writes pictures.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/computing/ml/attention-mechanism/';
const PORT = Number(process.env.ESSAY_PORT || 19172), SHOTS = process.env.SHOTS;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 300000);

function serve() {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(done => srv.listen(PORT, '127.0.0.1', () => done(srv)));
}
async function open(browser, width, lang, reducedMotion) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reducedMotion ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(); page.errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) page.errors.push(m.text()); });
  page.on('pageerror', e => page.errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind/.test(r.url())) page.errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(`http://127.0.0.1:${PORT}${REL}`);
  await page.waitForFunction(() => window.__pageReady === true, null, { timeout: 30000 });
  return page;
}
const text = (page, id) => page.evaluate(i => document.getElementById(i).innerText, id);
const click = (page, id) => page.evaluate(i => document.getElementById(i).click(), id);
const set = (page, id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
const nth = (page, sel, n) => page.evaluate(([s, k]) => document.querySelectorAll(s)[k].click(), [sel, n]);

async function layout(page, tag, lang) {
  const r = await page.evaluate(() => {
    const vis = e => e.offsetParent !== null, wide = [], cut = [], small = [], empty = [];
    document.querySelectorAll('main *').forEach(e => { if (!vis(e)) return; const b = e.getBoundingClientRect(); if (b.right > window.innerWidth + 1 || b.left < -1) wide.push(e.tagName + '.' + e.className + '#' + e.id); });
    document.querySelectorAll('main td, main th, main button, .fx, .sym dt, .sym dd').forEach(e => { if (vis(e) && e.scrollWidth > e.clientWidth + 2) cut.push((e.closest('[id]') || e).id + ':' + e.textContent.slice(0, 24)); });
    document.querySelectorAll('main button, main input[type=range]').forEach(e => { const b = e.getBoundingClientRect(); if (vis(e) && b.height < (e.tagName === 'INPUT' ? 36 : 44)) small.push(e.id || e.textContent); });
    document.querySelectorAll('.readout, .say, .explain, main h2, main h3, dd').forEach(e => { if (!e.textContent.trim()) empty.push(e.id || e.className); });
    const shown = document.querySelector('main').innerText;
    return { over: document.documentElement.scrollWidth - window.innerWidth, wide: wide.slice(0, 5), cut: cut.slice(0, 8), small, empty, bad: (shown.match(/undefined|NaN|Infinity|\{\w+\}|\*\*|\[\[|\]\(/g) || []), cjk: (shown.match(/[\u4e00-\u9fff]+/g) || []).slice(0, 5), keys: (shown.match(/\bs\d[a-z]+[A-Z0-9]\w*\b/g) || []).slice(0, 5) };
  });
  ok(r.over <= 1, `${tag}: page wider than the window by ${r.over}`); ok(!r.wide.length, `${tag}: outside the window ${r.wide}`); ok(!r.cut.length, `${tag}: cut off ${r.cut.join(' | ')}`);
  ok(!r.small.length, `${tag}: small controls ${r.small}`); ok(!r.empty.length, `${tag}: empty ${r.empty}`); ok(!r.bad.length, `${tag}: raw text ${r.bad}`); ok(!r.keys.length, `${tag}: raw keys ${r.keys}`);
  if (lang === 'en') ok(!r.cjk.length, `${tag}: Chinese in English ${r.cjk}`);
}
async function drive(page, tag) {
  // the labs open on the numbers of the text
  ok(/\b4\b/.test(await text(page, 's0-ro')), `${tag}: lab 0 opens at 4`);
  await nth(page, '#s0-wish button', 0); await nth(page, '#s0-wish button', 0); ok(/<b>2<\/b>/.test(await page.innerHTML('#s0-ro')) && (await page.locator('#s0-tab .now').count()) === 2, `${tag}: cat and ball draw level`);
  await layout(page, tag + ' lab0'); await click(page, 's0-reset'); ok((await page.locator('#s0-tab .now').count()) === 1, `${tag}: reset`);
  ok(/4\.00/.test(await text(page, 's0-aro')) && /2\.00/.test(await text(page, 's0-aro')), `${tag}: arrows 4 and 2`);
  await set(page, 's0-rot', 135); ok(/= 0\.00/.test(await text(page, 's0-aro')), `${tag}: right angle gives 0`); await click(page, 's0-areset');
  const s1 = await text(page, 's1-tab'); ['7.39', '0.37', '2.72', '11.48', '64.4%', '3.2%', '23.7%', '8.7%'].forEach(v => ok(s1.includes(v), `${tag}: softmax lab shows ${v}`));
  await set(page, 's1-c', 4); ok((await text(page, 's1-tab')).includes('64.4%'), `${tag}: the shift moves no share`);
  await set(page, 's1-b', 16); await layout(page, tag + ' sharp'); ok((await text(page, 's1-ro')).includes('98.2%'), `${tag}: sharpness 4`); await click(page, 's1-reset');
  // one word, move by move
  for (let i = 0; i < 5; i++) {
    await nth(page, '#s2-tok button', i); let n = 0;
    while (!(await page.evaluate(() => document.getElementById('s2-next').disabled))) { ok((await text(page, 's2-ro')).trim().length > 5, `${tag}: move has a sentence`); await layout(page, `${tag} word ${i} move ${n}`); await click(page, 's2-next'); n++; }
    ok(n === i + 6, `${tag}: word ${i} takes ${n} moves`); if (i === 3) ok((await text(page, 's2-ro')).includes('(2.61, 0.98)'), `${tag}: output of “it”`);
  }
  await click(page, 's2-reset'); await click(page, 's2-end'); ok((await text(page, 's2-bench')).includes('(2.61, 0.98)'), `${tag}: to the end`); await click(page, 's2-back');
  // matrix
  ok(/64\.4%/.test(await text(page, 's3-calc')) && /11\.48/.test(await text(page, 's3-calc')), `${tag}: matrix opens on it × cat`);
  await click(page, 's3-clear'); await layout(page, tag + ' grid empty'); for (let i = 1; i <= 5; i++) { await click(page, 's3-next'); ok((await page.locator('#s3-tab button:not([disabled])').count()) === 5 * i, `${tag}: row ${i}`); }
  await nth(page, '#s3-tab button', 4); ok((await text(page, 's3-calc')).includes('−∞'), `${tag}: a masked cell says why`);
  await click(page, 's3-mask'); await nth(page, '#s3-tab button', 3); ok((await text(page, 's3-calc')).includes('26.8%'), `${tag}: without the mask cat gives it 27%`); await nth(page, '#s3-tab button', 15); ok((await text(page, 's3-calc')).includes('59.2%'), `${tag}: it gives cat 59%`); await click(page, 's3-mask');
  // coins, heads, order
  for (let e = 0; e < 5; e++) { await set(page, 's4-e', e); await layout(page, `${tag} coins ${e}`); } const c = await text(page, 's4-ro'); ok(c.includes('94%') && c.includes('37%'), `${tag}: 256 places`); await click(page, 's4-again');
  ok((await text(page, 's5-ro')).includes('(2.61, 0.98, 1.10, 1.10)'), `${tag}: two heads`); for (let i = 0; i < 5; i++) { await nth(page, '#s5-tok button', i); await layout(page, `${tag} heads ${i}`); }
  ok((await text(page, 's6-ro')).includes('(2.61, 0.98)'), `${tag}: same output without penalty`); await set(page, 's6-m', 10); const o = await text(page, 's6-tab'); ok(o.includes('37.2%') && o.includes('72.0%'), `${tag}: penalty of 0.5`); await layout(page, tag + ' order');
}
async function shots(page, name) {
  if (!SHOTS) return;
  await page.addStyleTag({ content: '.step-nav,.floating-controls{position:static!important}html{scroll-behavior:auto!important}' });
  const n = await page.locator('.step').count();
  for (let i = 0; i < n; i++) { await page.locator('.step').nth(i).screenshot({ path: `${SHOTS}/${name}-step${i}.png` }); }
}
(async () => {
  const srv = await serve(), browser = await chromium.launch();
  try {
    for (const lang of ['zh', 'en']) for (const width of [1280, 390, 320]) {
      const tag = `${lang} ${width}`, page = await open(browser, width, lang, width === 320);
      await layout(page, tag, lang); await drive(page, tag); await shots(page, `${lang}${width}`);
      const other = lang === 'zh' ? 'en' : 'zh'; await page.evaluate(l => document.querySelector(`[data-lang="${l}"]`).click(), other); await layout(page, `${tag} switched to ${other}`, other);
      ok(!page.errors.length, `${tag}: ${page.errors.join(' | ')}`); await page.context().close();
    }
  } finally { await browser.close(); srv.close(); }
  clearTimeout(guard);
  if (fails.length) { console.error([...new Set(fails)].slice(0, 40).join('\n')); console.error(`${fails.length} of ${checks} checks failed`); process.exit(1); }
  console.log(`attention-mechanism browser: ${checks} checks PASS (zh, en at 1280, 390, 320)`);
})().catch(e => { console.error(e); process.exit(1); });
