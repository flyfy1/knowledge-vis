'use strict';
// Browser test for "Has Any AI Passed the Turing Test".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/mind/what-the-turing-test-shows/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19093) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/philosophy/mind/what-the-turing-test-shows/';
const PORT = Number(process.env.ESSAY_PORT || 19093), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, SWEEP || SHOTS ? 1500000 : 400000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise((r, no) => { srv.on('error', no); srv.listen(port, '127.0.0.1', () => r(srv)); }); // EADDRINUSE stops the test
}
const get = u => new Promise((r, no) => http.get(u, s => { let b = ''; s.setEncoding('utf8'); s.on('data', d => { b += d; }); s.on('end', () => r(b)); }).on('error', no));

async function open(browser, base, width, lang, reduced) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), errors = [];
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
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(25); }
}

async function drive(page, tag, reduced) {
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(i => document.getElementById(i).click(), id);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  // every canvas really paints once it is on screen (polled for up to 5 s: smooth scrolling and on-screen drawing take time)
  for (const id of ['c4Cv', 'c5Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  const zh = tag.startsWith('zh'), clean = async (id, m) => { const v = await text(id); ok(v.trim() && !/[{}]|NaN|undefined|Infinity|ch\d\./.test(v), `${tag}: ${m}: "${v}"`); };
  await is('c4A', '33.3', 'ch4 default'); await is('c4B', '10', 'ch4 range'); for (const k of ['eliza', 'llama', 'gpt45', 'gpt5', 'turbo', 'man']) { await page.evaluate(x => document.querySelector(`#c4P [data-k="${x}"]`).click(), k); await clean('c4Say', 'ch4 ' + k); } await is('c4A', '56.8', 'ch4 man');
  await page.evaluate(() => document.querySelector('#c4P [data-k="goost"]').click()); await set('c4N', 300); await is('c4Ko', '100', 'ch4 share kept'); for (const [N, k] of [[10, 0], [10, 2], [10, 10], [400, 130], [400, 200]]) { await set('c4N', N); await set('c4K', k); await clean('c4Say', `ch4 ${k}/${N}`); await page.waitForTimeout(40); }
  await is('c5A', '84.0', 'ch5 ELIZA'); await clean('c5Say', 'ch5'); await page.evaluate(() => document.querySelector('#c5P [data-k="llama"]').click()); await is('c5A', '26.5', 'ch5 LLaMa'); await is('c5Say', '44.4', 'ch5 seen'); for (const [h, m, r] of [[0, 40, 0], [60, 40, 50], [-30, 1, 20], [30, 10, 0]]) { await set('c5H', h); await set('c5M', m); await set('c5R', r); await clean('c5Say', `ch5 ${h}/${m}/${r}`); await clean('c5C', 'ch5 forever'); await page.waitForTimeout(40); }
  { // ch6: nothing can be typed; each line and each word gives one lit rule and visible marks; no request, no storage
    ok(await page.evaluate(() => ![...document.querySelectorAll('figure.lab')].some(f => f.querySelector('textarea, [contenteditable], input:not([type=range]):not([type=radio]):not([type=checkbox])'))), `${tag}: a text box in a lab`);
    const store = () => page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie, location.href])), was = await store(), seen = [], spy = r => seen.push(r.url()); page.on('request', spy);
    const state = () => page.evaluate(() => ({ on: [...document.querySelectorAll('#c6L li')].findIndex(l => l.className === 'on') + 1, lit: document.querySelectorAll('#c6L .on').length, y: document.getElementById('c6Y').textContent, a: document.getElementById('c6R').textContent, cy: (document.querySelector('#c6Y .cp') || {}).textContent, ca: (document.querySelector('#c6R .cp') || {}).textContent, focus: (document.activeElement.dataset || {}).l, words: document.querySelectorAll('#c6P [data-w]').length }));
    ok(await page.evaluate(() => document.querySelectorAll('#c6P [data-l]').length) === 15, `${tag}: ch6 fifteen lines`); const rule = [7, 7, 4, 2, 5, 8, 9, 7, 8, 1, 3, 6, 10, 12, 11];
    for (let l = 0; l < 15; l++) { await page.evaluate(k => document.querySelector(`#c6P [data-l="${k}"]`).click(), l); let q = await state(); ok(q.lit === 1 && q.on === rule[l] && q.focus === String(l) && q.y && q.a, `${tag}: ch6 line ${l + 1}: ${JSON.stringify(q)}`); ok(![7, 4, 5, 8].includes(q.on) || (q.cy && q.ca && q.y.includes(q.cy) && q.a.includes(q.ca)), `${tag}: ch6 copied words ${l + 1}`); await clean('c6F', 'ch6 why');
      for (let w = 1; w < q.words; w++) { const y = q.y; await page.evaluate(k => document.querySelector(`#c6P [data-w="${k}"]`).click(), w); q = await state(); ok(q.y !== y && q.lit === 1, `${tag}: ch6 swap ${l + 1}/${w}`); await clean('c6R', 'ch6 swap'); } }
    await page.evaluate(() => document.querySelector('#c6P [data-l="1"]').click()); await is('c6Y', zh ? '\u6211\u559c\u6b22' : 'I like', 'ch6 shown'); await page.waitForTimeout(150); ok(!seen.length, `${tag}: ch6 made a request ${seen[0]}`); ok(await store() === was, `${tag}: storage changed`); page.off('request', spy); }
  await is('c7A', '1090', 'ch7 default'); await set('c7L', 20); await set('c7M', 10); await is('c7A', '10600', 'ch7 most'); await is('c7B', '4', 'ch7 crossing'); ok((await text('c7Z')).length === 601, `${tag}: ch7 zeros`); await pick('c7v', '10'); await is('c7A', '10200', 'ch7 few words'); await clean('c7Say', 'ch7'); await pick('c7v', '1000');
  for (let q = 0; q < 5; q++) { const a = await page.evaluate(k => window.TuringModels.room(3).asks[k].a, q); if (q === 3) await click('c8O'); await page.evaluate(([s, w]) => { const B = [...document.querySelectorAll('#c8C button')]; (w ? B.find(b => b.dataset.s !== s) : B.find(b => b.dataset.s === s)).click(); }, [String(a), q === 1]); await clean('c8Say', 'ch8 ' + q); if (q < 4) await click('c8N'); }
  await is('c8G', '4 / 5', 'ch8 score'); ok(await page.evaluate(() => document.querySelectorAll('#c8S small').length === 4), `${tag}: ch8 meanings`);
}

async function check(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], svg: [], ctl: [] }, W = window.innerWidth;
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 47.5) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('.ctl label, .seg, .read div, .tests li, .btns, .legend').forEach(e => { const p = e.getBoundingClientRect(); [...e.children].forEach(k => { const b = k.getBoundingClientRect(); if (b.width && (b.left < p.left - 1.5 || b.right > p.right + 1.5) && getComputedStyle(k).opacity !== '0') out.ctl.push(k.textContent.slice(0, 24)); }); });
    document.querySelectorAll('figure.dia svg').forEach(s => {
      const o = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].map(t => [t.textContent, t.getBoundingClientRect()]), id = s.closest('figure').id;
      T.forEach(([x, b], i) => {
        if (!x.trim()) out.svg.push(id + ' empty label'); if (b.left < o.left - 0.5 || b.right > o.right + 0.5 || b.top < o.top - 1 || b.bottom > o.bottom + 1) out.svg.push(`${id} "${x}" outside`);
        const px = 14 * o.width / 360; if (px < 11) out.svg.push(`${id} label ${px.toFixed(1)} px`);
        T.slice(i + 1).forEach(([y, c]) => { if (b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 3 && c.top < b.bottom - 3) out.svg.push(`${id} "${x}" × "${y}"`); });
      });
      if (o.left < -1 || o.right > W + 1) out.svg.push(id + ' outside the page');
    });
    const txt = document.body.innerText;
    out.dia = document.querySelectorAll('figure.dia').length; out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b|\{\w+\}/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中' && s.length > 7).concat(txt.match(/[\u3000-\u303f\uff00-\uffef]/g) || []).slice(0, 5);
    if (/&#x|&amp;/.test(txt)) out.raw.push('raw entity'); return out;
  });
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 9, `${tag}: ${r.dia} diagrams`);
  for (const k of ['empty', 'small', 'svg', 'ctl', 'raw']) ok(r[k].length === 0, `${tag}: ${k}: ${r[k].join(' | ')}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  let sweepCode = 0;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const f of ['index.html', 'app.js', 'models.js']) ok(await get(base + REL + f) === fs.readFileSync(path.join(DIR, f), 'utf8'), `port ${PORT} serves another ${f}`);
    if (fails.length) throw new Error(fails.join());
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [1280, 'en', true], [320, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced);
      await check(page, tag, lang);
      await drive(page, tag, reduced);
      if (w === 320 && !reduced) for (const l of [lang === 'zh' ? 'en' : 'zh', lang]) { // the language button, with every lab left in a changed state
        await page.evaluate(v => document.querySelector(`#langToggle button[data-lang="${v}"]`).click(), l);
        ok((await page.evaluate(() => document.documentElement.lang)).startsWith(l), `${tag}: switch to ${l}`); await check(page, `${tag} switched to ${l}`, l);
      }
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && !reduced) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` });
        await page.evaluate(() => document.querySelectorAll('body *').forEach(x => { if (getComputedStyle(x).position === 'fixed') x.style.setProperty('visibility', 'hidden', 'important'); }));
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      await page.__ctx.close();
    }
    await browser.close();
    if (SWEEP) sweepCode = await new Promise(r => spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('close', r));
  } finally {
    await browser.close().catch(() => {});
    srv.close();
    clearTimeout(guard);
  }
  if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  if (SWEEP) console.log(`canvas sweep exit code ${sweepCode}`);
  process.exit(fails.length || sweepCode ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
