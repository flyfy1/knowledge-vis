'use strict';
// Browser smoke test for "Which came first, the chicken or the egg?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/which-came-first-chicken-or-egg/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19094) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/which-came-first-chicken-or-egg/';
const PORT = Number(process.env.ESSAY_PORT || 19094);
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
  ok(await has('c2R', /91,000/) && await has('c2S', /0\.95/), `${tag}: ch2 default ${await text('c2R')}`);
  for (const e of ['cell', 'land', 'shell']) { await pick('c2E', e); for (const z of [0, 50, 100]) { await set('c2Z', z); ok(await clean('c2Say'), `${tag}: ch2 ${e} ${z}`); } ok(await has('c2Say', /No single ruler|同一把尺子/), `${tag}: ch2 zoomed ${e}`); }
  await set('c2Z', 1); ok(await has('c2Say', /never drawn thinner|最细也画/), `${tag}: ch2 egg still on the ruler`); await set('c2Z', 20); ok(await has('c2Say', /Zoom in further|再放大/) && !(await has('c2Say', /No single ruler|同一把尺子/)), `${tag}: ch2 eggs gone, chickens still thin`); await shot('lab2', 'small'); await set('c2Z', 100);
  await shot('lab2', 'zoom'); await pick('c2E', 'land'); await set('c2Y', 13000); ok(await has('c2R', /25,000/) && await has('c2Say', /upper limit|上限/), `${tag}: ch2 old chickens`); await set('c2Z', 0); await shot('lab2', 'old');
  for (const [m, f] of [['any', /egg|蛋/], ['hatch', /egg|蛋/], ['laid', /chicken|鸡/]]) { await pick('c3M', m); for (const k of [1, 4, 7]) for (const w of [0, 3]) { await set('c3L', k); await set('c3W', w); ok(await has('c3F', f) && await clean('c3Say'), `${tag}: ch3 ${m} ${k} ${w}`); } await set('c3L', 4); await shot('lab3', m + '-blur'); await set('c3W', 0); }
  ok(await has('c3B', /4/) && await has('c3E', /5/), `${tag}: ch3 laid by bird 4 is egg 5`);
  ok(await has('c4F', /231/) && await has('c4Z', /440|441/), `${tag}: ch4 default ${await text('c4F')} ${await text('c4Z')}`);
  ok(await has('c4Say', /28/) && await has('c4Say', /no bird was across|一只过线的都没有/), `${tag}: ch4 generations with none across`);
  await set('c4B', 0); ok(await has('c4F', /no bird|没有/) && await clean('c4Say'), `${tag}: ch4 no selection`); await shot('lab4', 'still'); await set('c4B', 0.03); await set('c4L', 16); ok(await clean('c4Say'), `${tag}: ch4 far line`); await shot('lab4', 'far'); await set('c4L', 5);
  for (let i = 0; i < 5; i++) { await click('c4New'); ok(await clean('c4Say'), `${tag}: ch4 history ${i}`); } await set('c4B', 0.06); await set('c4L', 20); await shot('lab4', 'fast');
  ok(await has('c7L', /own branch|这一支/), `${tag}: ch7 headline`); await sel('c7guinea', 'open'); ok(await has('c7Say', /cannot say|说不出/), `${tag}: ch7 blind`); await click('c7Rep'); ok(await has('c7L', /[Ll]izard|蜥蜴/) && await has('c7O', /whole tree|这棵树/), `${tag}: ch7 review`); await shot('lab7', 'review');
  await click('c7Head'); await sel('c7ostrich', 'yes'); await sel('c7croc', 'open'); ok(await has('c7L', /[Oo]strich|鸵鸟/) && await has('c7O', /[Cc]rocodile|鳄鱼/) && await has('c7Say', /2/), `${tag}: ch7 ostrich`); await shot('lab7', 'ostrich');
  ok(await has('c8EA', /^50%/) && await has('c8EB', /^50%/), `${tag}: ch8 default`); await set('c8A', 0); await set('c8B', 0.01); ok(await has('c8EA', /^50%/), `${tag}: ch8 other start`); await set('c8B', 0); ok(await has('c8EA', /^0%/) && await has('c8Say', /stay at zero|永远是零/), `${tag}: ch8 nothing`);
  await set('c8A', 0.3); await set('c8P', 0.55); await set('c8Q', 0.5); ok(await has('c8Say', /From any start above zero|不管高低/) && !(await has('c8Say', /both grow|都长起来/)) && await has('c8EA', /^4\.8%/), `${tag}: ch8 falls to a low level ${await text('c8EA')}`); await shot('lab8', 'low');
  await set('c8P', 0.45); await set('c8Q', 0.55); ok(await has('c8K', /^0\.2475$/) && await has('c8Say', /end at zero|归零/), `${tag}: ch8 just below the boundary`);
  await set('c8P', 0.5); await set('c8Q', 0.5); ok(await has('c8Say', /exactly|正好/), `${tag}: ch8 edge`); await set('c8Q', 0.2); ok(await has('c8Say', /end at zero|归零/), `${tag}: ch8 fades`); await shot('lab8', 'fades');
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
    out.clip = [...document.querySelectorAll('.btn, .read b, .seg label span, .sp label > span')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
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
