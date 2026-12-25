'use strict';
// Browser smoke test for "When Is a True Belief Knowledge?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/when-is-a-true-belief-knowledge/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19148) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/when-is-a-true-belief-knowledge/';
const PORT = Number(process.env.ESSAY_PORT || 19148);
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
  const press = async (sel, k = 1) => { for (let i = 0; i < k; i++) await page.evaluate(s => document.querySelector(s).click(), sel); };
  const has = async (id, re) => re.test(await text(id));
  const drawn = async id => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); return page.waitForFunction(i => { const c = document.getElementById(i), r = c.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight + 200 || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false); };
  for (const id of ['c1Cv', 'c2Cv', 'c5Cv', 'c6Cv']) ok(await drawn(id), `${tag}: ${id} drawn`);
  const clean = async (id, what) => { const s = await page.evaluate(i => document.getElementById(i).innerText, id); ok(!/ch\d\.|undefined|NaN|Infinity|\{|null/.test(s), `${tag}: ${what} ${s.slice(-160)}`); };

  const chk = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.checked = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  ok(await has('c1N', /lucky guess|蒙对了/) && await has('c1V', /^(no|不算)$/), `${tag}: ch1 start`);
  for (let k = 0; k < 8; k++) { await chk('c1T', !!(k & 4)); await chk('c1B', !!(k & 2)); await chk('c1R', !!(k & 1)); await clean('lab1', 'ch1 ' + k); ok(await has('c1V', k === 7 ? /^(yes|算)$/ : /^(no|不算)$/), `${tag}: ch1 verdict ${k}`); }

  ok(await has('c2W', /^3:10$/) && await has('c2T', /^16:45$/) && await has('c2R', /^(false|假的|是假的)$/) && await has('c2Say', /95/), `${tag}: ch2 start ${await text('c2Say')}`); await press('#c2Hit'); ok(await has('c2T', /^15:10$/) && await has('c2R', /true|真/), `${tag}: ch2 hit`);
  await press('#c2Run'); ok(await has('c2H', /^1\d\d (people|人)$/), `${tag}: ch2 run ${await text('c2H')}`); await clean('lab2', 'ch2 run'); await set('c2S', 0); ok(await has('c2W', /^12:00$/) && await has('c2H', /not tried|还没有/), `${tag}: ch2 new stop`); await pick('c2G', 'going'); ok(await has('c2P', /every time|每次/) && await has('c2R', /true|真/), `${tag}: ch2 going`); for (const l of [0, 719, 720, 1439]) { await set('c2L', l); await clean('lab2', 'ch2 ' + l); } await pick('c2G', 'stopped'); await set('c2S', 190); await set('c2L', 1005);

  ok(await has('c5R', /^25%$/) && await has('c5C', /^96\.3%$/) && await has('c5H', /^25%$/), `${tag}: ch5 start ${await text('c5C')}`); for (const f of [0, 1, 19]) for (const w of ['one', 'field', 'county']) { await set('c5F', f); await pick('c5W', w); await clean('lab5', `ch5 ${f} ${w}`); if (!f) ok(await has('c5H', /^100%$/), `${tag}: ch5 none`); } await press('#c5Mix'); await set('c5F', 15); await pick('c5W', 'field');

  ok(await has('c6A', /fails|没通过/) && await has('c6B', /fails|没通过/), `${tag}: ch6 start`); for (const s of ['cup', 'mirage', 'barn', 'rock', 'demon', 'party']) for (const r of [1, 3, 6]) { await pick('c6S', s); await set('c6R', r); await clean('lab6', `ch6 ${s} ${r}`); } await pick('c6S', 'demon'); await set('c6R', 3); ok(await has('c6A', /fails|没通过/) && await has('c6B', /passes|^通过/) && await has('c6Say', /part|分开/), `${tag}: ch6 demon`); await pick('c6S', 'rock'); ok(await has('c6A', /passes|^通过/) && await has('c6B', /fails|没通过/), `${tag}: ch6 rock`); await pick('c6S', 'barn');

  for (const [p, a, b, c] of [['jtb', 5, 4, 0], ['lemma', 6, 2, 1], ['cause', 6, 1, 2], ['rely', 3, 5, 1], ['sens', 5, 3, 1], ['safe', 7, 1, 1], ['skill', 4, 1, 4]]) { await pick('c9P', p); await clean('lab9', 'ch9 ' + p); ok(await text('c9A') === String(a) && await text('c9B') === String(b) && await text('c9C') === String(c), `${tag}: ch9 ${p} ${await text('c9A')} ${await text('c9B')} ${await text('c9C')}`); ok(await page.evaluate(() => document.querySelectorAll('#c9List li').length) === 9, `${tag}: ch9 rows`); } await pick('c9P', 'jtb'); ok(await page.evaluate(() => document.querySelectorAll('#c9List .own').length) === 4, `${tag}: ch9 cells worked out here are marked`);
  if (process.env.SHOTS && !/reduced/.test(tag)) {                       // switched states, for looking at
    const [l, w] = tag.split('@'), shot = async (k, nm) => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), 'lab' + k); await page.waitForTimeout(200); await (await page.$('#lab' + k)).screenshot({ path: `${process.env.SHOTS}/${l}-${w}-state-l${k}-${nm}.png` }); };
    await shot(1, 'all'); await press('#c2Hit'); await press('#c2Run'); await shot(2, 'hit'); await pick('c2G', 'going'); await shot(2, 'going'); await pick('c5W', 'county'); await shot(5, 'county'); await pick('c6S', 'demon'); await shot(6, 'demon'); await pick('c6S', 'rock'); await shot(6, 'rock'); await pick('c9P', 'rely'); await shot(9, 'rely');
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
