'use strict';
// Browser smoke test for "Is math invented or discovered?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/is-math-invented-or-discovered/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19103) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/is-math-invented-or-discovered/';
const PORT = Number(process.env.ESSAY_PORT || 19103);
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

  const has = async (id, re) => re.test(await text(id)), sel = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const clean = async id => !/undefined|NaN|\{|ch\d\./.test(await text(id));
  const shot = async (lab, name) => { if (!process.env.SHOTS) return; const h = await page.$('#' + lab); await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); await h.screenshot({ path: `${process.env.SHOTS}/${tag.replace(/\W+/g, '-')}-${lab}-${name}.png` }); };
  const cell = (r, c) => page.evaluate(([r, c]) => { const n = Number(document.querySelector('input[name="c3N"]:checked').value); document.querySelector(`#c3Grid button[data-k="${r * n + c}"]`).click(); }, [r, c]);
  const check = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); if (e.checked !== v) e.click(); }, [id, v]);
  ok(/^6$/.test(await text('c3T')) && await has('c3Say', /same pattern|同一种花样/), `${tag}: ch3 default ${await text('c3T')}`); await shot('lab3', 'start');
  await cell(1, 1); ok(await has('c3Say', /renamed|没有一张表|No table/), `${tag}: ch3 first tap gives A, which clashes`); ok(/^0$/.test(await text('c3F')), `${tag}: ch3 BB=A impossible`); await shot('lab3', 'clash');
  await cell(1, 1); await cell(1, 1); ok(/^2$/.test(await text('c3F')) && await has('c3C', /1 \+ 2/), `${tag}: ch3 BB=C ${await text('c3F')} ${await text('c3C')}`); await shot('lab3', 'one');
  await click('c3Two'); ok(/^1$/.test(await text('c3F')) && await has('c3C', /2 \+ 14/), `${tag}: ch3 two cells force 14`); await shot('lab3', 'two');
  await pick('c3L', 'latin'); ok(/^56$/.test(await text('c3T')) && /^6$/.test(await text('c3F')) && await clean('c3Say'), `${tag}: ch3 latin ${await text('c3F')}`); await pick('c3L', 'id'); ok(await has('c3T', /152,587,890,625/) && await clean('c3Say'), `${tag}: ch3 id`); await shot('lab3', 'id');
  for (const n of [3, 4, 5]) for (const l of ['id', 'latin', 'assoc']) { await pick('c3N', String(n)); await pick('c3L', l); ok(await clean('c3Say'), `${tag}: ch3 ${n} ${l}`); await click('c3Two'); ok(await clean('c3Say'), `${tag}: ch3 ${n} ${l} two`); }
  await pick('c3N', '3'); await pick('c3L', 'latin'); ok(await has('c3Say', /only one table|只有一张/), `${tag}: ch3 only one`); await shot('lab3', 'three'); await pick('c3L', 'id'); for (const [r, c] of [[1, 1], [1, 2], [2, 1], [2, 2]]) await cell(r, c); ok(await has('c3Say', /filled in everything|全部由你/), `${tag}: ch3 all mine`);
  for (const g of ['sphere', 'plane', 'hyper']) { await pick('c4G', g); for (const q of [5, 50, 100, 130]) { await set('c4S', q); ok(await clean('c4Say'), `${tag}: ch4 ${g} ${q}`); if (q !== 50) await shot('lab4', g + q); } }
  ok(await has('c4T', /111\.56/), `${tag}: ch4 hyper ${await text('c4T')}`); await pick('c4G', 'sphere'); await set('c4S', 100); ok(await has('c4T', /^270\.00/) && await has('c4Say', /pole|北极/), `${tag}: ch4 octant`);
  for (const [w, k] of [['w3', 0], ['w4', 1], ['w5', 2], ['w7', 0], ['w9', 1]]) { await pick('c5W', w); for (let i = 0; i < 4; i++) { ok((await text('c5M')) === String(k) && await clean('c5Say'), `${tag}: ch5 ${w} ${i}`); if (i === 0 || i === 3) await shot('lab5', w + i); await click('c5Next'); } ok(await has('c5P', k === 1 ? /true|真/ : /false|假/), `${tag}: ch5 claim ${w}`); }
  ok(await has('c6A', /3\.141031951/) && await has('c6B', /3\.0916/), `${tag}: ch6 default`); for (const p of ['hex', 'square']) for (const x of ['none', 'first', 'third']) { await pick('c6P', p); await pick('c6F', x); for (const [k, n] of [[0, 5], [3, 40], [10, 200]]) { await set('c6K', k); await set('c6N', n); ok(await clean('c6Say') && await clean('c6G'), `${tag}: ch6 ${p} ${x} ${k}`); if (p === 'square') await shot('lab6', x + k); } }
  ok(await has('c6G', /6/), `${tag}: ch6 agree ${await text('c6G')}`);
  ok(await has('c8V', /contradict|矛盾/), `${tag}: ch8 default`); for (const k of ['face', 'know', 'apart', 'link']) { await check('c8' + k, false); ok(await has('c8V', /can all be true|可以同真/) && await clean('c8Say'), `${tag}: ch8 without ${k}`); await shot('lab8', k); await click('c8All'); }
  await check('c8truth', false); ok(await has('c8V', /contradict|矛盾/) && await has('c8Say', /Whatever is known|一定是真的/), `${tag}: ch8 truth alone`); await shot('lab8', 'truth'); await check('c8know', false); ok(await has('c8Say', /fictionalism|虚构主义/), `${tag}: ch8 fiction`); await check('c8link', false); ok(await has('c8Say', /more than you had to|比需要的多/), `${tag}: ch8 more`); await click('c8All');
  ok(await has('c10A', /10\.3/) && await has('c10R', /1/), `${tag}: ch10 default`); await sel('c10g0', 'tetra'); ok(await page.evaluate(() => document.getElementById('c10g1').value) === 'cube' && await clean('c10Say'), `${tag}: ch10 swap`); await shot('lab10', 'swap');
  await pick('c10M', 'thick'); await click('c10Kep'); ok(await has('c10A', /6\.4/), `${tag}: ch10 thick`); await shot('lab10', 'thick'); await pick('c10M', 'made'); for (let i = 0; i < 6; i++) { await click('c10Best'); ok(await clean('c10Say') && (await text('c10A')) === (await text('c10B')), `${tag}: ch10 made ${i}`); if (i < 2) await shot('lab10', 'made' + i); await click('c10New'); }
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, figure.lab .seg label, .claims label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text, .none').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
    out.clip = [...document.querySelectorAll('.btn, .read b, .seg label span, .sp label > span, .tbl button')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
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
        await page.evaluate(() => { document.querySelectorAll('body *').forEach(e => { if (getComputedStyle(e).position === 'fixed') e.style.visibility = 'hidden'; }); window.scrollTo(0, 0); }); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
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
