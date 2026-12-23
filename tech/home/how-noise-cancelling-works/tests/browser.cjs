'use strict';
// Browser test for "How does noise cancelling work". zh and en at 1280, 390 and 320 px, plus reduced motion.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node tech/home/how-noise-cancelling-works/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 18980; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/tech/home/how-noise-cancelling-works/', PORT = Number(process.env.ESSAY_PORT || 18980);
const SHOT = process.env.SHOT_DIR || '', TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const fails = []; let checks = 0; const ok = (c, m) => { checks++; if (!c) fails.push(m); };

const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(res);
});
const errorsOf = page => { const e = []; page.on('console', m => { if (m.type() === 'error' && !/favicon|pagefind|page-provenance/.test(m.text() + (m.location().url || ''))) e.push(m.text() + ' ' + (m.location().url || '')); }); page.on('pageerror', x => e.push('page error: ' + x.message)); page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) e.push(r.status() + ' ' + r.url()); }); return e; };

async function layout(page) {
  return page.evaluate(() => {
    const out = []; if (document.documentElement.scrollWidth > innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .toc a, a.back')) { const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className} ${b.width.toFixed(0)}x${b.height.toFixed(0)}`); }
    for (const l of document.querySelectorAll('.ctl label, .btns, .read div')) { const b = l.getBoundingClientRect(); for (const ch of l.children) { const c = ch.getBoundingClientRect(); if (c.width && (c.right > b.right + 1 || c.left < b.left - 1)) out.push('child outside ' + (ch.id || ch.tagName)); } }
    for (const e of document.querySelectorAll('.ch p, .ch li, .law, h1, h2, figcaption, footer p')) if (e.scrollWidth > e.clientWidth + 1) out.push('text overflow ' + (e.dataset.i18nHtml || e.dataset.i18n));
    for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim() || /NaN|undefined|Infinity|\{/.test(e.textContent)) out.push('bad readout ' + e.id + ' ' + e.textContent);
    if (/\b(ch\d+|dg|ui|u)\.[a-z]/.test(document.body.innerText)) out.push('raw copy key visible');
    for (const fig of document.querySelectorAll('figure.dia')) {
      const svg = fig.querySelector('svg'), vb = svg.viewBox.baseVal, k = svg.getBoundingClientRect().width / vb.width, boxes = [];
      for (const t of svg.querySelectorAll('text')) { const s = t.textContent.trim(), b = t.getBBox(); if (!s) out.push(fig.id + ' empty label'); if (parseFloat(t.getAttribute('font-size')) * k < 11) out.push(`${fig.id} small "${s}"`); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5 || b.y < -0.5 || b.y + b.height > vb.height + 0.5) out.push(`${fig.id} outside "${s}"`); for (const o of boxes) if (b.x < o.b.x + o.b.width && o.b.x < b.x + b.width && b.y + 3 < o.b.y + o.b.height && o.b.y + 3 < b.y + b.height) out.push(`${fig.id} overlap "${s}" / "${o.s}"`); boxes.push({ s, b }); }
    }
    return out;
  });
}
const scrollAll = async page => { const h = await page.evaluate(() => document.body.scrollHeight); for (let y = 0; y < h; y += 700) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(30); } };
const set = (page, id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
const text = (page, id) => page.evaluate(id => document.getElementById(id).textContent, id);

(async () => {
  await new Promise((r, j) => { srv.once('error', j); srv.listen(PORT, '127.0.0.1', r); });
  const base = `http://127.0.0.1:${PORT}`, browser = await chromium.launch();
  try {
    for (const lang of ['zh', 'en']) for (const [w, reduced] of [[1280, false], [390, false], [320, false], [390, true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await browser.newPage({ viewport: { width: w, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' }), errs = errorsOf(page);
      await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) { /* none */ } }, lang);
      await page.goto(base + REL); await page.waitForFunction(() => window.__essayReady === true);
      ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior) === (reduced ? 'auto' : 'smooth'), tag + ' scroll behaviour');
      await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      await scrollAll(page);
      (await layout(page)).forEach(m => fails.push(`${tag}: ${m}`)); checks++;
      if (SHOT && !reduced) { for (const s of await page.$$('figure.lab, figure.dia')) { const id = await s.getAttribute('id'); await s.scrollIntoViewIfNeeded(); ok(await page.waitForFunction(i => { const c = document.querySelector(`#${i} canvas`); if (!c) return true; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false), `${tag} ${id} drawn`); await page.waitForTimeout(120); await s.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); } await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) }); if (w === 390) for (const id of ['ch3', 'ch10', 'ch11']) { await page.evaluate(i => document.getElementById(i).scrollIntoView(), id); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); } }
      // drive every control to both ends, then through known states
      const ids = await page.$$eval('input[type=range]', l => l.map(e => [e.id, e.min, e.max, e.defaultValue]));
      for (const [id, lo, hi, d] of ids) for (const v of [lo, hi, d]) await set(page, id, v);
      for (const b of await page.$$eval('.btn', l => l.map(e => e.id))) { await page.evaluate(i => document.getElementById(i).click(), b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' pressed ' + b); }
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;
      await set(page, 'c2G', 1); await set(page, 'c2P', 60); ok(/^[−-]?0\.0/.test(await text(page, 'c2D')), tag + ' 60° gives 0 dB: ' + await text(page, 'c2D'));
      await set(page, 'c2P', 0); ok(/>/.test(await text(page, 'c2D')), tag + ' perfect copy');
      for (const [b, v, g, want] of [['c3b', 40, 0.95, /接近这两个数|close to the best/], ['c3c', 234, 0.8, /接近这两个数|close to the best/], ['c3a', 86, 0.92, /大样子|overall shape/]]) { await page.evaluate(i => document.getElementById(i).click(), b); await set(page, 'c3T', v); await set(page, 'c3G', g); ok(want.test(await text(page, 'c3Say')), `${tag} ${b} verdict: ` + await text(page, 'c3Say')); }
      await set(page, 'c6K', 60); ok(/啸叫了|It howls/.test(await text(page, 'c6Say')), tag + ' howls'); await set(page, 'c6K', 20); ok(/19\.4/.test(await text(page, 'c6L')), tag + ' loop reading');
      await page.evaluate(() => document.getElementById('c7his').click()); await set(page, 'c7L', 4); ok(/每一刻|Every moment/.test(await text(page, 'c7Say')), tag + ' hiss cannot be guessed');
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
