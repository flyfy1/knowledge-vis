'use strict';
// Browser smoke test for "Why Achilles catches the tortoise".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/why-achilles-catches-the-tortoise/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19045) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/why-achilles-catches-the-tortoise/';
const PORT = Number(process.env.ESSAY_PORT || 19045);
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
  const pre = k => page.evaluate(k => document.querySelector(`#lab8 [data-pre=${k}]`).click(), k), count = q => page.evaluate(q => document.querySelectorAll(q).length, q);
  const shot = async (lab, name) => { if (!process.env.SHOTS) return; const h = await page.$('#' + lab); await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); await h.screenshot({ path: `${process.env.SHOTS}/${tag.replace(/\W+/g, '-')}-${lab}-${name}.png` }); };
  ok(await has('c2G', /^9\.0 × 10⁻³/) && await has('c2T', /first|先/), `${tag}: ch2 default ${await text('c2G')}`);
  await pick('c2Q', 'ever'); ok(await has('c2T', /^2\.00/) && await has('c2X', /^2\.00/) && await has('c2Say', /10\.00/), `${tag}: ch2 sum equals algebra`); await shot('lab2', 'ever');
  await set('c2A', 5); await set('c2B', 5); ok(await has('c2Say', /Zeno’s conclusion is right|芝诺的结论是对的/), `${tag}: ch2 equal speeds`); await set('c2A', 2); ok(await has('c2T', /no limit|没有上限/), `${tag}: ch2 slower`); await shot('lab2', 'slower'); await set('c2L', 0); ok(await has('c2T', /^0/), `${tag}: ch2 no lead`);
  await pick('c4Q', 'on'); ok(await has('c4Z', /^(not specified|没有规定)$/), `${tag}: ch4 flip`); await set('c4P', 100); ok(await has('c4H', /infinitely|无穷/), `${tag}: ch4 end`); await pick('c4W', 'make'); ok(await has('c4Z', /^(on|亮)$/) && await has('c4Say', /only one outcome|只有一个结果/), `${tag}: ch4 make`); await shot('lab4', 'make'); await pick('c4W', 'break'); ok(await has('c4Z', /^(off|灭)$/) && await has('c4S', /^(off|灭)$/), `${tag}: ch4 break`);
  for (const q of ['off', 'open', 'no']) { await pick('c4Q', q); ok(!(await has('c4Say', /ch4\.|\{/)), `${tag}: ch4 text ${q}`); }
  await pick('c5Q', 'rest'); await set('c5D', 20); ok(await has('c5B', /^36\.392/) && await has('c5A', /^36\.392/), `${tag}: ch5 slow ${await text('c5B')} ${await text('c5A')}`); await pick('c5K', 'wall'); ok(await has('c5A', /^−15/) && await has('c5V', /no single|没有单一/), `${tag}: ch5 wall`); await shot('lab5', 'wall'); await pick('c5K', 'top'); ok(await has('c5V', /^0\.000/), `${tag}: ch5 top`);
  ok(await has('c6I', /^(no|不是)$/), `${tag}: ch6 line`); await pick('c6T', 'many'); ok(await has('c6I', /neither|既不能/), `${tag}: ch6 many`); await shot('lab6', 'many'); await pick('c6T', 'deg'); ok(await has('c6I', /0\.27/) && await has('c6Say', /41/), `${tag}: ch6 degrees`); await shot('lab6', 'deg'); await set('c6W', 0); ok(await has('c6Say', /same picture|同样的画面/), `${tag}: ch6 thin`);
  await pick('c7Q', 'both'); ok(await has('c7Say', /one and the same|同一艘/) && JSON.stringify(await page.evaluate(() => ['matter', 'relic', 'path', 'role', 'form'].map(k => ['A', 'B'].map(s => +(document.getElementById('c7' + s + k).className === 'y')).join('')))) === JSON.stringify(['01', '01', '10', '10', '11']), `${tag}: ch7 table`); await shot('lab7', 'both'); await set('c7R', 5); ok(await has('c7Say', /no second ship|没有第二艘/) && await has('c7NA', /^15/), `${tag}: ch7 part`); await pick('c7Q', 'a'); await set('c7R', 20); await set('c7G', 20); ok(await has('c7Say', /too many|太多/), `${tag}: ch7 jump`);
  for (const [k, v] of [['liar', '0'], ['self', '2'], ['pair', '0'], ['duel', '2'], ['ring', '0'], ['fact', '1']]) { await pre(k); ok(await has('c8N', /first|先/), `${tag}: ch8 ${k} hidden`); await pick('c8Q', 'one'); ok(await text('c8N') === v, `${tag}: ch8 ${k} ${await text('c8N')}`); if (k === 'ring') { ok(await count('#c8B tr') === 8, `${tag}: ch8 rows`); await shot('lab8', 'ring'); } }
  await pre('ring'); await sel('c8t2', 'off'); await pick('c8Q', 'zero'); ok(await count('#c8B tr') === 4 && !(await has('c8Say', /ch8\./)), `${tag}: ch8 drop a speaker`);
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
    out.clip = [...document.querySelectorAll('.tt th, .tt td, .line .txt, .btn, .read b')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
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
