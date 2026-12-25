'use strict';
// Browser smoke test for "What is common knowledge?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/what-is-common-knowledge/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19120) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/what-is-common-knowledge/';
const PORT = Number(process.env.ESSAY_PORT || 19120);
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
  const num = async id => Number((await text(id)).replace(/[^\d.].*$/, ''));
  ok(await num('c2W') === 63 && await clean('c2Say') && await has('c2L', /^1$/), `${tag}: ch2 start ${await text('c2W')}`); await shot('lab2', 'start');
  await click('c2Next'); ok(await num('c2W') === 57 && await has('c2L', /^2$/), `${tag}: ch2 night 1`); await click('c2Next'); ok(await num('c2W') === 42 && await has('c2Say', /must be me|只能是自己/), `${tag}: ch2 night 2`); await shot('lab2', 'know');
  await click('c2Next'); ok(await has('c2G', /^3$/) && await has('c2Say', /all 3 leave|3 个人一起走/) && await page.evaluate(() => document.getElementById('c2Next').disabled), `${tag}: ch2 leave`); await shot('lab2', 'left');
  await pick('c2S', 'no'); ok(await num('c2W') === 64, `${tag}: ch2 silent`); for (let i = 0; i < 5; i++) await click('c2Next'); ok(await num('c2W') === 64 && await has('c2Say', /tell them nothing|tells them nothing|什么也没有说明/), `${tag}: ch2 silence stays`); await shot('lab2', 'silent');
  await pick('c2S', 'yes'); for (const [N, k] of [[8, 8], [8, 1], [3, 1], [3, 3], [8, 5]]) { await set('c2N', N); await set('c2K', k); for (let i = 0; i < k; i++) { ok(await clean('c2Say') && await has('c2G', /nobody|还没有/), `${tag}: ch2 ${N} ${k} ${i}`); if (N === 8 && i === 2) await shot('lab2', 'eight' + k); await click('c2Next'); } ok(await num('c2G') === k, `${tag}: ch2 ${N} ${k} gone`); }
  await set('c2N', 8); await set('c2K', 8); await set('c2N', 4); ok(await has('c2Ko', /^4$/), `${tag}: ch2 limits`);
  for (const m of ['silent', 'private', 'doubt', 'aloud']) { await pick('c3M', m); for (const k of [1, 2, 3, 5]) { await set('c3K', k); const f = await text('c3F'), l = await text('c3L'), d = await text('c3D'), goes = m === 'aloud' || m === 'doubt' || (m === 'private' && k === 1);
    ok(await clean('c3Say') && goes === /\d/.test(f) && (!goes || (Number(f.match(/\d/)[0]) === k && Number(l.match(/\d/)[0]) === (m === 'doubt' && k > 1 ? k + 1 : k))), `${tag}: ch3 ${m} ${k} ${f} ${l}`); ok(m === 'aloud' ? /no limit|没有上限/.test(d) : Number(d) === k - 1 || (k === 1 && /^\d$/.test(d)), `${tag}: ch3 layers ${m} ${k} ${d}`); if (k !== 2) await shot('lab3', m + k); } }
  ok(await has('c5N', /^5$/) && await has('c5Say', /stay at home|留在家里/) && await has('c5M', /^9$/), `${tag}: ch5 default ${await text('c5N')}`); await set('c5C', 9); ok(await has('c5Say', /exactly the edge|边界上/), `${tag}: ch5 edge`); await set('c5C', 8); ok(await has('c5Say', /Ann sets off|安发出消息就走/), `${tag}: ch5 go`); await shot('lab5', 'go');
  for (const p of [5, 10, 40]) { await set('c5P', p); for (let i = 0; i < 9; i++) { await click('c5Go'); ok(await clean('c5Say') && (await text('c5N')) === (await text('c5L')), `${tag}: ch5 ${p} ${i}`); if (i < 2 || Number(await text('c5N')) > 25 || Number(await text('c5N')) === 0) await shot('lab5', `p${p}-${i}`); } }
  ok(await has('c7A', /^1\/3$/) && await has('c7Bo', /^1\/4$/) && await has('c7O', /^12$/), `${tag}: ch7 default`); const open = [await text('c7O')]; while (!await page.evaluate(() => document.getElementById('c7Next').disabled)) { await click('c7Next'); open.push(await text('c7O')); ok(await clean('c7Say'), `${tag}: ch7 say`); await shot('lab7', 's' + open.length); }
  ok(open.join() === '12,12,8,6,4,1' && await has('c7Say', /equal|相等/) && await has('c7A', /^0$/), `${tag}: ch7 slow ${open.join()}`);
  await pick('c7B', 'cross'); for (let w = 1; w <= 4; w++) { await set('c7W', w); while (!await page.evaluate(() => document.getElementById('c7Next').disabled)) await click('c7Next'); ok(await has('c7A', /^1\/2$/) && await has('c7Say', /still haven|没有用尽/) && await has('c7P', /^(0|100%)$/), `${tag}: ch7 cross ${w}`); } await shot('lab7', 'cross');
  await pick('c7B', 'made'); for (let i = 0; i < 6; i++) { await set('c7W', 2 * i + 1); while (!await page.evaluate(() => document.getElementById('c7Next').disabled)) { await click('c7Next'); ok(await clean('c7Say'), `${tag}: ch7 made say`); } ok((await text('c7A')) === (await text('c7Bo')), `${tag}: ch7 made ${i}`); if (i < 3) await shot('lab7', 'made' + i); await click('c7Made'); }
  ok(await has('c8A', /12\.5/) && await has('c8E', /12\.5/) && await has('c8R', /^1 \/ 3$/), `${tag}: ch8 default ${await text('c8R')}`); const seen = new Set(); for (let i = 0; i < 40; i++) { const s = await text('c8Say'), kind = /all of them are wrong|全都推错/.test(s) ? 'wrong' : /All the blue|全部在/.test(s) ? 'all' : /Only|只走了/.test(s) ? 'part' : 'none'; ok(await clean('c8Say'), `${tag}: ch8 say`); if (!seen.has(kind)) await shot('lab8', kind); seen.add(kind); await click('c8New'); } ok(seen.has('wrong') && seen.has('all') && seen.has('part'), `${tag}: ch8 kinds ${[...seen]}`);
  await set('c8D', 0); ok(await has('c8R', /^0 /) && await has('c8W', /^0$/) && await has('c8Say', /far enough|推得够深/), `${tag}: ch8 none`); await shot('lab8', 'none'); await set('c8M', 7); await set('c8K', 6); ok(await has('c8R', /^6 \/ 6$/) && await has('c8A', /^100%$/), `${tag}: ch8 enough`); await shot('lab8', 'enough'); await set('c8M', 1); await set('c8D', 100); ok(await has('c8R', /^6 \/ 6$/), `${tag}: ch8 full`);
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
