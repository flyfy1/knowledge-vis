'use strict';
// Browser test. Serves the repo itself on ESSAY_PORT (default 18947) and stops when done.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/systems/why-concurrent-programs-break/tests/browser.cjs
// SHOT_DIR=<dir outside the repo> writes screenshots of every lab and diagram. SWEEP=1 also runs the repo's canvas sweep.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const SLUG = 'computing/systems/why-concurrent-programs-break';
const M = require(path.join(ROOT, SLUG, 'models.js')), B = require(path.join(ROOT, SLUG, 'bindings.cjs'))(M);
const PORT = +(process.env.ESSAY_PORT || 18947), SHOT = process.env.SHOT_DIR || '';
const DIAGRAMS = 8, LABS = 6;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };

async function open(browser, width, lang, reduced) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.route(u => u.hostname !== '127.0.0.1', r => r.abort());
  const page = await ctx.newPage(), errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) { /* none */ } }, lang);
  await page.goto(`http://127.0.0.1:${PORT}/${SLUG}/`);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  return { page, ctx, errors };
}
/* layout facts, all measured in the page */
function layout() {
  const out = [], root = document.documentElement;
  if (root.scrollWidth > root.clientWidth) out.push(`page overflow ${root.scrollWidth - root.clientWidth}`);
  for (const fig of document.querySelectorAll('figure.dia')) {
    const svg = fig.querySelector('svg'), vb = svg.viewBox.baseVal, k = svg.getBoundingClientRect().width / vb.width, box = [];
    for (const e of svg.querySelectorAll('text')) {
      const s = e.textContent.trim(), b = e.getBBox(), px = parseFloat(getComputedStyle(e).fontSize) * k;
      if (!s || /^dg\./.test(s)) out.push(`${fig.id} label "${s}"`);
      if (px < 11) out.push(`${fig.id} "${s}" ${px.toFixed(1)}px`);
      if (b.x < -0.5 || b.x + b.width > vb.width + 0.5 || b.y < -0.5 || b.y + b.height > vb.height + 0.5) out.push(`${fig.id} "${s}" leaves the drawing`);
      for (const [t, c] of box) if (b.x < c.x + c.width - 1 && c.x < b.x + b.width - 1 && b.y < c.y + c.height - 3 && c.y < b.y + b.height - 3) out.push(`${fig.id} "${s}" over "${t}"`);
      box.push([s, b]);
    }
  }
  for (const f of document.querySelectorAll('figure.lab')) {
    const R = f.getBoundingClientRect();
    for (const e of f.querySelectorAll('*')) {
      const r = e.getBoundingClientRect(); if (!r.width || e.closest('[hidden]') || (e.matches('.seg input'))) continue;
      if (r.right > R.right + 1 || r.left < R.left - 1) out.push(`${f.id} ${e.id || e.className || e.tagName} spills`);
    }
    for (const e of f.querySelectorAll('button, input')) { const b = (e.matches('[type=checkbox],[type=radio]') ? e.closest('label') : e).getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`${e.id || e.name} ${b.width | 0}x${b.height | 0}`); }
  }
  for (const e of document.querySelectorAll('.read b, .say')) if (!e.textContent.trim()) out.push('empty ' + e.id);
  const txt = document.body.innerText;
  out.push(...(txt.match(/\b(ch\d+|dg|op|u)\.[a-z0-9]+(\.[a-zA-Z0-9]+)*\b/g) || []).slice(0, 4).map(s => 'raw key ' + s), ...(txt.match(/\{[a-zA-Z_=][\w.]*\}|\*[^\s*][^*\n]*\*/g) || []).slice(0, 4).map(s => 'unfilled ' + s));
  if (root.lang === 'en') out.push(...(txt.match(/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]+/g) || []).filter(s => s !== '中').slice(0, 4).map(s => 'CJK ' + s));
  return out;
}
async function drive(page, tag) {
  const txt = id => page.$eval('#' + id, e => e.textContent.trim());
  const pick = (n, v) => page.$eval(`input[name="${n}"][value="${v}"]`, e => e.click());
  const set = (id, v) => page.$eval('#' + id, (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  const click = id => page.$eval('#' + id, e => e.click());
  const is = async (id, want, what) => { const g = await txt(id); ok(g === want, `${tag}: ${what}: ${id} is "${g}", expected "${want}"`); };
  const col = (id, c, what) => page.$eval('#' + id, e => e.className).then(g => ok(g === c, `${tag}: ${what}: ${id} ${g}, expected ${c}`));
  const f = M.fmt;
  await is('i1T', B['ch1.c1total'], 'lab 1 default'); await is('i1Bad', B['ch1.c1bad'], 'lab 1 default');
  for (const [s, k] of [['counter', 3], ['lock', 3], ['stale', 1], ['cross', 1]]) {
    await pick('i1s', s); await set('i1K', k); const r = M.interleave(s, k); await is('i1T', f(r.total), `lab 1 ${s}`); await is('i1Bad', f(r.bad), `lab 1 ${s}`);
    if (r.bad) { await click('i1F'); ok(await page.$('#i1Say em'), `${tag}: lab 1 ${s} failing path is named`); const p = await page.evaluate(layout); ok(!p.length, `${tag}: lab 1 ${s}: ${p.slice(0, 4).join(' | ')}`); }
  }
  await pick('i1s', 'cross'); await click('i1A'); await click('i1B'); ok(await page.$eval('#i1A', e => e.disabled) && await page.$eval('#i1B', e => e.disabled), `${tag}: jam disables both buttons`);
  await pick('i1s', 'counter'); await set('i1K', 1);
  for (const v of M.PROTO) { await pick('i2v', v); const r = M.protocol(v); await col('i2M', r.mutex ? 'n' : 'r', `lab 2 ${v}`); await col('i2P', r.progress ? 'n' : 'r', `lab 2 ${v}`); await col('i2O', r.alone ? 'n' : 'r', `lab 2 ${v}`); await is('i2S', f(r.states), `lab 2 ${v}`); if (r.trace.length) { await set('i2I', 1); ok(await page.$$eval('#i2Log li.fut', a => a.length) === r.trace.length - 1, `${tag}: lab 2 ${v} trace slider`); } }
  await pick('i2v', 'peterson');
  await col('i3E', 'r', 'lab 3 default'); await pick('i3c', 'while'); await col('i3E', 'n', 'lab 3 while'); await col('i3Z', 'r', 'lab 3 while'); await pick('i3s', 'two'); await col('i3Z', 'n', 'lab 3 two');
  await pick('i3c', 'if'); await pick('i3s', 'one'); await set('i3C', 1); await col('i3E', 'n', 'lab 3 one customer'); await click('i3U'); await col('i3E', 'r', 'lab 3 spurious'); await click('i3U'); await set('i3C', 2);
  await is('i4S', B['ch4.states'], 'lab 4'); ok((await txt('i4Half')).includes(B['ch4.half']), `${tag}: lab 4 half`); await set('i4H', 0); ok((await txt('i4Half')).includes(B['ch4.halfLow']), `${tag}: lab 4 half at 5%`);
  await pick('i4m', 'order'); await is('i4D', '0', 'lab 4 ordered'); await pick('i4m', 'naive'); await set('i4H', 4);
  await is('i5B', B['ch5.bad'], 'lab 5'); await is('i5T', B['ch5.total'], 'lab 5'); await pick('i5m', 'tag'); await is('i5U', B['ch5.uaf'], 'lab 5 tag'); await pick('i5m', 'hazard'); await is('i5U', '0', 'lab 5 hazard'); await pick('i5m', 'plain');
  await col('i6V', 'r', 'lab 6 default'); await set('i6R0', 8); await col('i6V', 'n', 'lab 6 H1 solved');
  for (const h of ['h2', 'h3', 'h4']) { await pick('i6h', h); const l = M.linearize(M.HIST[h]); await is('i6C', `${l.found.length} / ${l.tried}`, `lab 6 ${h}`); }
  await pick('i6h', 'h1'); await set('i6R0', 25);
}
(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  let browser;
  try {
    browser = await chromium.launch({ channel: 'chrome' });
    for (const [lang, width, reduced] of [['zh', 1280], ['zh', 390], ['zh', 320, true], ['en', 1280], ['en', 390], ['en', 320], ['en', 1280, true]]) {
      const tag = `${lang} ${width}${reduced ? ' reduced' : ''}`, { page, ctx, errors } = await open(browser, width, lang, reduced);
      const show = sel => page.$eval(sel, e => e.scrollIntoView({ block: 'center', behavior: 'instant' })).then(() => page.waitForTimeout(120));
      ok(await page.$$eval('figure.dia', a => a.length) === DIAGRAMS, `${tag}: ${DIAGRAMS} diagrams`); ok(await page.$$eval('figure.lab', a => a.length) === LABS, `${tag}: ${LABS} labs`);
      const blank = [];
      for (const id of ['i1Cv', 'i4Cv', 'i6Cv']) { await show('#' + id); if (!await page.$eval('#' + id, c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; return d.some(v => v); })) blank.push(id); }
      ok(!blank.length, `${tag}: blank canvas ${blank}`);
      let p = await page.evaluate(layout); ok(!p.length, `${tag}: ${p.slice(0, 8).join(' | ')}`);
      if (SHOT) {
        fs.mkdirSync(SHOT, { recursive: true }); await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOT, `${lang}-${width}-top.png`) });
        for (const e of await page.$$('figure.lab, figure.dia')) { const id = await e.getAttribute('id'); await show('#' + id); await e.screenshot({ path: path.join(SHOT, `${lang}-${width}-${id}.png`) }); }
      }
      await drive(page, tag);
      p = await page.evaluate(layout); ok(!p.length, `${tag} after driving: ${p.slice(0, 8).join(' | ')}`);
      if (reduced) ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto' && !document.getAnimations().some(a => a.playState === 'running')), `${tag}: nothing moves`);
      ok(!errors.length, `${tag}: console ${errors.slice(0, 3).join(' | ')}`);
      await ctx.close();
    }
    if (process.env.SWEEP) {
      const code = await new Promise(r => spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', SLUG + '/'], { stdio: 'inherit', cwd: ROOT, env: { ...process.env, CANVAS_BASE_URL: `http://127.0.0.1:${PORT}` } }).on('exit', r));
      ok(code === 0, 'canvas sweep exit code ' + code);
    }
  } finally { if (browser) await browser.close(); server.close(); }
  fails.forEach(f => console.error('FAIL ' + f));
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
