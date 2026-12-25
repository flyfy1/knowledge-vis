'use strict';
// Browser smoke test for "Pascal's Wager Explained".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/ethics/is-pascals-wager-a-good-bet/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19092) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/ethics/is-pascals-wager-a-good-bet/';
const PORT = Number(process.env.ESSAY_PORT || 19092);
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
  for (const id of ['c3Cv', 'c4Cv', 'c6Cv', 'c8Cv']) ok(await drawn(id), `${tag}: ${id} drawn`);
  const clean = async (id, what) => { const s = await page.evaluate(i => document.getElementById(i).innerText, id); ok(!/ch\d\.|undefined|NaN|Infinity(?! minus)|\{|null/.test(s), `${tag}: ${what} ${s.slice(-160)}`); };
  const pre = k => page.evaluate(k => document.querySelector(`[data-pre="${k}"]`).click(), k), pressed = () => page.evaluate(() => [...document.querySelectorAll('[data-pre][aria-pressed="true"]')].map(e => e.dataset.pre).join());

  ok(await has('c3A', /^0\.5$/) && await has('c3E', /^20%$/) && await has('c3Say', /above|高过/) && await pressed() === 'queue', `${tag}: ch3 default ${await text('c3A')}`); await pre('two'); ok(await has('c3A', /^0$/) && await has('c3E', /^50%$/) && await has('c3Say', /equal|一样/) && await pressed() === 'two', `${tag}: ch3 two`); await pre('three'); ok(await has('c3A', /^0\.5$/) && await has('c3E', /^33\.3%$/), `${tag}: ch3 three ${await text('c3E')}`);
  await set('c3P', 10); ok(await has('c3Say', /below|低于/) && await pressed() === '', `${tag}: ch3 below`); for (const i of ['c3G', 'c3C', 'c3M']) await set(i, 0); ok(await has('c3E', /^(none|没有分界线)$/), `${tag}: ch3 zero`); await clean('lab3', 'ch3 zero'); await set('c3M', 20); await set('c3P', 100); await clean('lab3', 'ch3 miss only'); await pre('queue');

  ok(await has('c4V', /^9\.01$/) && await has('c4Say', /above|上面/), `${tag}: ch4 default ${await text('c4V')}`); await set('c4J', 6); ok(await has('c4Say', /below|下面/) && await has('c4T', /not betting|不下注/), `${tag}: ch4 below`); await set('c4K', 16); ok(await has('c4V', /^∞$/) && await has('c4Say', /no break-even|没有分界线/), `${tag}: ch4 infinite`); await set('c4J', 16); ok(await has('c4V', /^−1$/) && await has('c4Say', /exactly 0|正好是 0/), `${tag}: ch4 zero ${await text('c4V')}`); for (const [k, j] of [[1, 0], [15, 15], [1, 15], [15, 0], [15, 16], [6, 7]]) { await set('c4K', k); await set('c4J', j); await clean('lab4', `ch4 ${k} ${j}`); } await set('c4K', 3); await set('c4J', 2);

  const big = () => page.evaluate(() => [...document.querySelectorAll('#c5T .big')].map(e => e.closest('li').dataset.plan).join()); ok(await big() === 'sure', `${tag}: ch5 default ${await big()}`); await pick('c5Z', 'plain'); ok(await big() === 'sure,coin,die,ticket' && await has('c5Say', /tie|并列/), `${tag}: ch5 tie ${await big()}`); await pick('c5C', 'eps'); ok(await big() === '' && await has('c5Say', /no answer|没有答案/), `${tag}: ch5 no answer`); await pick('c5Z', 'shrink'); ok(await big() === 'none' && await has('c5Say', /1\/ω/), `${tag}: ch5 eps`); await pick('c5C', 'half'); ok(await big() === 'sure' && await has('c5Say', /ω plus 1|ω 加 1/), `${tag}: ch5 omega`); for (const z of ['finite', 'plain', 'shrink']) for (const c of ['half', 'milli', 'eps', 'zero']) { await pick('c5Z', z); await pick('c5C', c); await clean('lab5', `ch5 ${z} ${c}`); } await pick('c5Z', 'finite'); await pick('c5C', 'half');

  ok(await has('c6Say', /: 3\.|有 3 行/) && await has('c6B2', /^(Follow A|跟从甲)$/), `${tag}: ch6 default ${await text('c6Say')}`); await pick('c6R', 'open'); ok(await has('c6Say', /4 rows|4 行/), `${tag}: ch6 open`); await pick('c6R', 'sincere'); ok(await has('c6N', /Follow none|都不跟从/) && !await has('c6N', /Follow C|跟从丙/), `${tag}: ch6 sincere ${await text('c6N')}`); await pick('c6R', 'loss'); ok(await has('c6Say', /minus infinity has no answer|无穷大减无穷大/), `${tag}: ch6 loss`); await set('c6B', 0); await set('c6C', 0); ok(await has('c6Say', /Only one|只有一种/), `${tag}: ch6 one with loss`); await pick('c6R', 'own'); ok(await has('c6Say', /one row|一行/), `${tag}: ch6 one`); await set('c6A', 0); ok(await has('c6Say', /none is ahead|谁也不领先/), `${tag}: ch6 none`); for (const r of ['own', 'open', 'sincere', 'loss']) for (const v of [[0, 0, 20], [20, 20, 20], [0, 0, 0]]) { await pick('c6R', r); await set('c6A', v[0]); await set('c6B', v[1]); await set('c6C', v[2]); await clean('lab6', `ch6 ${r} ${v}`); } await pick('c6R', 'own'); await set('c6A', 6); await set('c6B', 3); await set('c6C', 1);

  ok(await has('c8T', /keep|不交/) && await has('c8Say', /slowly|慢/) && await has('c8Say', /1,000,000|10⁶/), `${tag}: ch8 default ${await text('c8Say')}`); await set('c8N', 10); ok(await has('c8T', /hand|交出/), `${tag}: ch8 pays`); await set('c8A', 10); ok(await has('c8Say', /exactly as fast|一样快/) && await has('c8E', /0\.001/), `${tag}: ch8 edge ${await text('c8E')}`); await set('c8A', 15); ok(await has('c8Say', /faster|还快/), `${tag}: ch8 below`); await pick('c8V', 'cap'); ok(await has('c8Say', /never reaches|够不到/), `${tag}: ch8 capped, never`); await set('c8A', 0); ok(await has('c8Say', /at most about 30 |最多约 30 /), `${tag}: ch8 capped ${await text('c8Say')}`); for (const v of ['lin', 'cap']) for (const a of [0, 1, 9, 10, 20]) for (const k of [0, 30]) { await pick('c8V', v); await set('c8A', a); await set('c8N', k); await clean('lab8', `ch8 ${v} ${a} ${k}`); } await pick('c8V', 'lin'); await set('c8A', 5); await set('c8N', 1);
  if (process.env.SHOTS && !/reduced/.test(tag)) {                       // switched states, for looking at
    const [l, w] = tag.split('@'), shot = async (id, nm) => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); await page.waitForTimeout(200); await (await page.$('#lab' + id[1])).screenshot({ path: `${process.env.SHOTS}/${l}-${w}-state-${nm}.png` }); };
    await set('c3G', 20); await set('c3C', 20); await set('c3M', 20); await set('c3P', 100); await shot('c3Cv', 'l3-far'); await set('c4K', 16); await set('c4J', 16); await shot('c4Cv', 'l4-corner'); await set('c4K', 15); await set('c4J', 15); await shot('c4Cv', 'l4-edge');
    await pick('c5Z', 'plain'); await shot('c5T', 'l5-tie'); await pick('c5C', 'eps'); await shot('c5T', 'l5-none'); await pick('c5Z', 'shrink'); await pick('c5C', 'milli'); await shot('c5T', 'l5-omega'); await pick('c6R', 'loss'); await shot('c6Cv', 'l6-loss'); await pick('c6R', 'open'); await set('c6A', 20); await shot('c6Cv', 'l6-open');
    await pick('c8V', 'cap'); await set('c8A', 0); await set('c8N', 30); await shot('c8Cv', 'l8-cap'); await set('c8A', 10); await pick('c8V', 'lin'); await shot('c8Cv', 'l8-edge'); await set('c8A', 20); await shot('c8Cv', 'l8-steep');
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
