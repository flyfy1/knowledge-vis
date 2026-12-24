'use strict';
// Browser test for "Do Animals Have Language".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node language/origins/do-animals-have-language/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19074) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/language/origins/do-animals-have-language/';
const PORT = Number(process.env.ESSAY_PORT || 19074), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  for (const id of ['c2Cv1', 'c2Cv2', 'c3Cv', 'c4Cv', 'c6Cv', 'c9Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  const zh = tag.startsWith('zh'), clean = async (id, m) => { const v = await text(id); ok(v.trim() && !/[{}]|NaN|undefined|Infinity|ch\d\./.test(v), `${tag}: ${m}: "${v}"`); };
  await is('c2K', '1.1', 'ch2 default'); await is('c2R', '0.8–1.1', 'ch2 range'); await is('c2D', '140', 'ch2 heading'); await pick('c2k', 'sch'); await is('c2K', '1.0', 'ch2 2019'); await set('c2T', 4); await is('c2K', '2.8', 'ch2 2019 far'); await is('c2R', '2.8–4.6', 'ch2 range far'); await pick('c2k', 'new'); await is('c2K', '4.4', 'ch2 2021 far'); for (const [a, T, s] of [[0, 4, 90], [180, 0.5, 0], [-180, 2, 315], [90, 1, 45]]) { await set('c2A', a); await set('c2T', T); await set('c2S', s); await clean('c2Say', `ch2 ${a}/${T}/${s}`); await clean('c2D', 'ch2 direction'); }
  await is('c3X', '2.9', 'ch3 direction'); await is('c3Y', '4.5', 'ch3 distance'); for (const [a, d, r] of [[4, 50, 14], [60, 1000, 2]]) { await set('c3A', a); await set('c3D', d); await set('c3R', r); await clean('c3Say', `ch3 ${a}/${d}/${r}`); await page.waitForTimeout(40); } await click('c3P'); await is('c3Z', '7.4', 'ch3 paper');
  await clean('c4Say', 'ch4 default'); for (const [k, a, b, c] of [['pool', 90, 15, 40], ['pool', 90, 15, 90], ['who', 100, 100, 5], ['who', 0, 0, 95], ['who', 10, 95, 50]]) { await pick('c4k', k); await set('c4A', a); await set('c4B', b); await set('c4C', c); await clean('c4Say', `ch4 ${k}/${a}/${b}/${c}`); await clean('c4O', 'ch4 other'); } await click('c4New'); await clean('c4Say', 'ch4 new luck');
  await is('c5A', '5 / 6', 'ch5 list'); await pick('c5k', 'any'); await is('c5A', '4 / 6', 'ch5 any order'); await pick('c5k', 'rule'); await is('c5A', '6 / 6', 'ch5 rule'); await set('c5N', 10); await is('c5B', '20', 'ch5 to learn'); await is('c5C', '120', 'ch5 messages'); await clean('c5Say', 'ch5');
  ok(await page.evaluate(() => window.__animalAudio === undefined), `${tag}: audio exists before a press`); await is('c6A', '540', 'ch6 all'); await click('c6O'); await click('c6Play'); ok(await page.evaluate(() => !!window.__animalAudio), `${tag}: no audio after the press`); await page.waitForTimeout(80); await pick('c6r', 'r31'); await pick('c6f', '1'); await is('c6A', '18', 'ch6 rhythm'); await clean('c6Say', 'ch6');
  await is('c9A', '2 / 2', 'ch9 classic'); await is('c9B', '2 / 4', 'ch9 traps'); await pick('c9k', 'count'); await is('c9B', '3 / 4', 'ch9 edge'); await set('c9M', 6); await is('c9B', '4 / 4', 'ch9 fits'); await set('c9M', 1); await set('c9N', 6); await is('c9A', '1 / 2', 'ch9 over'); await clean('c9Say', 'ch9'); await pick('c9k', 'free'); await is('c9B', '4 / 4', 'ch9 free');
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
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 8, `${tag}: ${r.dia} diagrams`);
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
