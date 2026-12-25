'use strict';
// Browser smoke test for "Are some infinities bigger than others?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/are-some-infinities-bigger/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19132) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/are-some-infinities-bigger/';
const PORT = Number(process.env.ESSAY_PORT || 19132);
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
  const all = (n, f) => [...Array(n).keys()].map(f);
  ok(await has('c2W', /13|没有房|no room/) && await has('c2Say', /座位 1|Seat 1/), `${tag}: ch2 default`);
  for (const a of ['one', 'coach', 'many']) for (const r of ['up', 'dbl', 'pow']) { await pick('c2A', a); await pick('c2R', r); await set('c2N', 7); await set('c2C', 2); await set('c2S', 3); ok(await clean('c2Say') && (await text('c2D')) === '0', `${tag}: ch2 ${a} ${r}`); if (r !== 'up' || a !== 'coach') await shot('lab2', a + r); }
  ok(await has('c2W', /125/) && await has('c2O', /128/) && await has('c2E', /140/), `${tag}: ch2 primes`); await set('c2N', 20); await set('c2C', 8); await set('c2S', 10); ok(await has('c2O', /1,048,576/) && await has('c2W', /41,426,511,213,649/), `${tag}: ch2 far ${await text('c2W')}`);
  ok(await has('c3L', /^500$/), `${tag}: ch3 default`);
  for (const x of ['even', 'sq', 'int']) for (const r of ['self', 'next', 'dbl', 'quad', 'sq', 'zig']) { await pick('c3T', x); await pick('c3R', r); const good = { even: 'dbl', sq: 'sq', int: 'zig' }[x] === r; ok(good === await has('c3Say', /正好配完|exact match/) && await clean('c3Say'), `${tag}: ch3 ${x} ${r}`); if (good || r === 'quad' || r === 'next') await shot('lab3', x + r); }
  await pick('c3T', 'sq'); for (const [v, s] of [[2, '10%'], [4, '1%'], [6, '0.1%']]) { await set('c3N', v); ok((await text('c3S')).replace('.0', '') === s, `${tag}: ch3 share ${await text('c3S')}`); }
  ok(await has('c4O', /19/) && await has('c4C', /24/), `${tag}: ch4 default`); for (const [p, q] of [[1, 1], [2, 4], [20, 20], [20, 19]]) { await set('c4p', p); await set('c4q', q); for (const w of ['diag', 'row']) { await pick('c4P', w); ok(await clean('c4Say') && await clean('c4B'), `${tag}: ch4 ${p}/${q} ${w}`); } await pick('c4P', 'diag'); } ok(await has('c4O', /462/), `${tag}: ch4 far`);
  await set('c4p', 3); await set('c4q', 5); await pick('c4K', 'no'); ok(await has('c4O', /24/), `${tag}: ch4 repeats`); await shot('lab4', 'all'); await pick('c4P', 'row'); ok(await has('c4O', /never|永远/), `${tag}: ch4 row`); await shot('lab4', 'row');
  for (const l of ['frac', 'stop', 'rand']) { await pick('c5L', l); const seen = new Set(); for (const k of all(6, i => i)) { for (const v of [1, 5, 40]) { await set('c5N', v); ok(await clean('c5Say') && await clean('c5K'), `${tag}: ch5 ${l} ${k} ${v}`); } await set('c5N', k === 1 ? 1 : 5); if (k < 2) await shot('lab5', l + k); seen.add((await text('c5Say')).match(/0\.\d{12}/g).at(-1)); await click('c5Add'); } ok(seen.size === 6 && (await text('c5A')) === '5', `${tag}: ch5 ${l} six numbers ${[...seen]}`); await click('c5Clr'); ok((await text('c5A')) === '0', `${tag}: ch5 cleared`); }
  for (const o of ['join', 'pair', 'text', 'few']) { await pick('c6O', o); for (const v of [1, 6, 200]) { await set('c6N', v); ok((await text('c6B')) === String(v) && !/undefined|NaN|ch6/.test(await text('c6I')) && await has('c6V', /yes|^能/), `${tag}: ch6 ${o} ${v}`); if (v === 200) await shot('lab6', o); } }
  await pick('c6O', 'all'); for (const m of ['even', 'odd', 'three', 'sq']) { await pick('c6P', m); await set('c6J', 8); ok(await has('c6V', /no,|不能/) && await clean('c6I'), `${tag}: ch6 all ${m}`); } await shot('lab6', 'all'); await pick('c6P', 'even'); await set('c6J', 4); ok(await has('c6I', /^171$/), `${tag}: ch6 evens to 8 ${await text('c6I')}`);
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
    out.clip = [...document.querySelectorAll('.btn, .read b, .seg label span, .rows b, .ctl span')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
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
