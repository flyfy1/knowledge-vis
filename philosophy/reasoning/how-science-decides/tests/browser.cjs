'use strict';
// Browser smoke test for "What Is Falsifiability?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/how-science-decides/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18978) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/how-science-decides/';
const PORT = Number(process.env.ESSAY_PORT || 18978);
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
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  const has = async (id, re) => re.test(await text(id)), pre = (lab, k) => page.evaluate(([l, k]) => document.querySelector(`#${l} [data-pre="${k}"]`).click(), [lab, k]);
  ok(await has('c1F', /^20 \/ 36/) && await has('c1P', /^56%/), `${tag}: ch1 default ${await text('c1F')} ${await text('c1P')}`);
  await pre('lab1', '2,12'); ok(await has('c1C', /^0(\.0)?%/) && await has('c1Say', /forbids nothing|什么都没禁止/), `${tag}: ch1 empty claim`);
  await pre('lab1', '3,11'); ok(await has('c1C', /^25%/), `${tag}: ch1 weak ${await text('c1C')}`); await set('c1N', 50); ok(await has('c1C', /^94%/), `${tag}: ch1 fifty throws ${await text('c1C')}`);
  await set('c1E', 100); ok(await has('c1Say', /never be refuted|永远不会被判错/), `${tag}: ch1 excuses`); await set('c1L', 9); await set('c1H', 5); ok(await has('c1F', /^\d+ \/ 36/), `${tag}: ch1 crossed ends`); await set('c1E', 0); await set('c1N', 5); await pre('lab1', '6,8');
  ok(await has('c3Fit', /^1 \/ 3/) && await has('c3Say', /not yet|还没对上/), `${tag}: ch3 default ${await text('c3Fit')}`); for (const s of [0.1, 0.12, 0.17, 0.2, 0.15]) { await set('c3S', s); await click('c3Go'); ok(await has('c3Say', /Earth always falls short|地球总是不够/), `${tag}: ch3 fit button at ${s}: ${await text('c3mercury')}`); } ok(await has('c3mercury', /^4[23]\./) && await has('c3Fit', /^2 \/ 3/) && await has('c3venus', /^3\.4/) && await has('c3earth', /^1\.[01]/), `${tag}: ch3 planet ${await text('c3mercury')}`);
  await pick('c3K', 'law'); ok(await page.evaluate(() => document.getElementById('c3Planet').hidden && !document.getElementById('c3Law').hidden), `${tag}: ch3 knobs swap`); await set('c3D', 1.6); ok(await has('c3venus', /^16\.9/) && await has('c3earth', /^10\.4/) && await has('c3Say', /5\.0 ± 1\.2/) && await has('c3Do', /^2\.00000016$/), `${tag}: ch3 Hall ${await text('c3Do')}`);
  await pick('c3K', 'gr'); ok(await has('c3Fit', /^3 \/ 3/) && await has('c3mercury', /^43\.0/), `${tag}: ch3 relativity`); await pick('c3K', 'planet');
  ok(await has('c4V', /^4\.9/) && await has('c4H', /million|一百万/), `${tag}: ch4 default ${await text('c4V')}`); await set('c4W', 20); ok(await has('c4V', /^20 /), `${tag}: ch4 vaguer ${await text('c4V')}`); await set('c4W', 5);
  await pre('lab4', 'astro'); ok(await has('c4Say', /exactly 0\.87|正好 0\.87/), `${tag}: ch4 blurred`); await set('c4X', 3); await set('c4E', 0.05); await set('c4W', 2); ok(!/NaN|Infinity|–/.test(await text('c4V') + await text('c4H') + await text('c4S')), `${tag}: ch4 extreme ${await text('c4V')} ${await text('c4H')} ${await text('c4S')}`); ok(await has('c4Say', /vague one wins|含糊的那个/), `${tag}: ch4 vague wins`); await set('c4W', 5); await pre('lab4', 'sobral');
  ok(await has('c5neptune', /hidden|未揭晓/), `${tag}: ch5 hidden first`); await click('c5Show'); await pick('c5R', '5'); ok(await has('c5neptune', /^1\.75/) && await has('c5P', /^1\.00/), `${tag}: ch5 five ${await text('c5neptune')}`); await pick('c5R', 'bode'); ok(await has('c5uranus', /^1\.02/) && await has('c5neptune', /^1\.29/), `${tag}: ch5 Bode`); await pick('c5R', '1');
  ok(await has('c8Rr', /^97\./) && await has('c8Ra', /^89\.8/), `${tag}: ch8 default ${await text('c8Rr')} ${await text('c8Ra')}`); await set('c8E', 4); ok(await has('c8Say', /equally reliable|一样可靠/), `${tag}: ch8 easy`); await set('c8E', 0);
  await pick('c8K', 'all'); await page.evaluate(() => document.getElementById('c8Run').scrollIntoView({ block: 'center' })); await click('c8Go');
  await page.waitForFunction(() => /\d/.test(document.getElementById('c8One').textContent), null, { timeout: 60000 }).catch(() => {}); ok(await has('c8One', /right|wrong|选对了|错了/), `${tag}: ch8 a group finishes: ${await text('c8One')}`);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab .seg label, figure.lab label.chk').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
    out.clip = [...document.querySelectorAll('.seg label, .btn, .read b')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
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
      if (process.env.SHOTS && !still) await (await page.$('#lab8')).screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-lab8-run.png` });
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
