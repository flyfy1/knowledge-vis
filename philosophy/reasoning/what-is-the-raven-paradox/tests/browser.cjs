'use strict';
// Browser smoke test for "What Is the Raven Paradox?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/what-is-the-raven-paradox/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19137) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/what-is-the-raven-paradox/';
const PORT = Number(process.env.ESSAY_PORT || 19137);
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
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const has = async (id, re) => re.test(await text(id));
  const drawn = async id => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); return page.waitForFunction(i => { const c = document.getElementById(i), r = c.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight + 200 || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false); };
  for (const id of ['c4Cv', 'c5Cv', 'c6Cv', 'c7Cv', 'c8Cv']) ok(await drawn(id), `${tag}: ${id} drawn`);
  const clean = async (id, what) => { const s = await page.evaluate(i => document.getElementById(i).innerText, id); ok(!/ch\d\.|undefined|NaN|Infinity|\{|null/.test(s), `${tag}: ${what} ${s.slice(-160)}`); };
  const is = async (id, v, what) => { const s = await text(id); ok(s === v, `${tag}: ${what}: ${s}`); };

  await is('c4A', '×1.111', 'ch4 raven'); await is('c4B', '×1.00001', 'ch4 apple'); await is('c4C', '44', 'ch4 ravens needed'); await is('c4D', '459,515', 'ch4 others needed'); ok(await has('c4Say', /10,536/), `${tag}: ch4 say`);
  await set('c4R', 3); await set('c4N', 0); ok(await has('c4Say', /quicker way|还好查/), `${tag}: ch4 turned round`); await set('c4R', 1); await set('c4F', 6); ok(await has('c4Say', /exactly equal|正好一样/), `${tag}: ch4 same`); for (const r of [0, 3]) for (const m of [0, 4, 7]) for (const f of [0, 6]) { await set('c4R', r); await set('c4N', m); await set('c4F', f); await set('c4S', 3); await clean('lab4', `ch4 ${r} ${m} ${f}`); } await set('c4R', 0); await set('c4N', 4); await set('c4F', 3); await set('c4S', 2);

  await is('c5A', '×1.00001', 'ch5 from non-black'); ok(await page.evaluate(() => [...document.querySelectorAll('input[name=c5K]')].every(e => e.disabled)), `${tag}: ch5 switch off`); await pick('c5H', 'nonravens'); await is('c5A', '×1', 'ch5 bowl'); ok(await has('c5B', /turn up|不会出现/), `${tag}: ch5 no raven in the bowl`); await pick('c5H', 'ravens'); ok(await has('c5A', /turn up|不会出现/), `${tag}: ch5 no apple among ravens`);
  await pick('c5H', 'all'); await is('c5A', '×1', 'ch5 paint'); await is('c5C', '×1', 'ch5 paint cat'); await pick('c5K', 'total'); await is('c5A', '×1.00001', 'ch5 total'); await is('c5C', '×0.9999', 'ch5 total cat'); for (const h of ['ravens', 'nonblack', 'nonravens', 'all']) for (const z of ['big', 'small']) for (const f of [10, 90]) { await pick('c5H', h); await pick('c5Z', z); await set('c5F', f); await clean('lab5', `ch5 ${h} ${z} ${f}`); } await pick('c5H', 'nonblack'); await pick('c5K', 'paint'); await pick('c5Z', 'big'); await set('c5F', 10);

  await is('c6E', '×0.1', 'ch6 rule'); await is('c6I', '×9.991', 'ch6 world two'); ok(await has('c6Say', /counts against|反对/), `${tag}: ch6 against`); await set('c6B', 0); ok(await has('c6Say', /supports|支持/) && !await has('c6Say', /against|反对/), `${tag}: ch6 for`); await pick('c6H', 'crows'); for (const b of [0, 7]) for (const v of [0, 3]) { await set('c6B', b); await set('c6W', v); await clean('lab6', `ch6 ${b} ${v}`); ok(await has('c6Say', /always supports|总是支持/), `${tag}: ch6 crows`); } await pick('c6H', 'all'); await set('c6B', 5); await set('c6W', 0);

  ok(await has('c7Say', /side the rule names|规则点名/) && await has('c7E', /10,536/), `${tag}: ch7 default`); await set('c7C', 7); ok(await has('c7Say', /the other side|另一边/), `${tag}: ch7 dear ravens`); for (const b of [0, 6]) for (const v of [0, 8]) { await set('c7B', b); await set('c7C', v); await clean('lab7', `ch7 ${b} ${v}`); } await pick('c7K', 'trip'); ok(await has('c7Say', /the other side|另一边/) && await has('c7E', /less than 1|不到 1/) && await has('c7Co', /^1$/), `${tag}: ch7 trip`); await clean('lab7', 'ch7 trip'); await pick('c7K', 'ravens');

  ok(await has('c8Say', /No report|还没有/), `${tag}: ch8 start`); await set('c8K', 1); await is('c8S', '0%', 'ch8 refuted'); await is('c8L', '100%', 'ch8 loose'); await set('c8E', 2); ok(await has('c8W', /^×0\.50\d$/), `${tag}: ch8 half ${await text('c8W')}`); await is('c8S', '35.6%', 'ch8 one report'); for (const m of [0, 4]) for (const q of [0, 2]) for (const e of [0, 1, 4]) for (const k of [0, 1, 5]) { await set('c8N', m); await set('c8Q', q); await set('c8E', e); await set('c8K', k); await clean('lab8', `ch8 ${m} ${q} ${e} ${k}`); } await set('c8N', 2); await set('c8Q', 1); await set('c8E', 0); await set('c8K', 0);
  if (process.env.SHOTS && !/reduced/.test(tag)) {                       // switched states, for looking at
    const [l, w] = tag.split('@'), shot = async (k, nm) => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), 'c' + k + 'Cv'); await page.waitForTimeout(200); await (await page.$('#lab' + k)).screenshot({ path: `${process.env.SHOTS}/${l}-${w}-state-l${k}-${nm}.png` }); };
    await set('c4R', 3); await set('c4N', 0); await shot(4, 'round'); await pick('c5H', 'all'); await pick('c5K', 'total'); await shot(5, 'total'); await pick('c6H', 'crows'); await set('c6W', 3); await shot(6, 'crows'); await pick('c7K', 'trip'); await shot(7, 'trip'); await set('c8E', 2); await set('c8K', 1); await shot(8, 'one');
  }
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
