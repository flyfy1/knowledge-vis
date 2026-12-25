'use strict';
// Browser smoke test for "How Are Fake Paintings Caught".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/visual/how-fake-paintings-are-caught/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19097) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/arts/visual/how-fake-paintings-are-caught/';
const PORT = Number(process.env.ESSAY_PORT || 19097);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 900000);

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

  const expect = async (id, re, m) => { const s = await text(id); ok(re.test(s), `${tag}: ${m}: ${s}`); };
  const tick = (name, v, on = true) => page.evaluate(([n, v, on]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); if (e.checked !== on) e.click(); }, [name, v, on]);
  for (const k of [3, 4, 6, 7, 10]) ok(await drawn(page, 'c' + k + 'Cv'), `${tag}: canvas ${k} is drawn`);
  await expect('c3Max', /^33 /, 'ch3 ratio 10, at most'); await expect('c3Say', /seventeenth|十七世纪/, 'ch3 young'); await click('c3B'); await expect('c3Say', /between|之间/, 'ch3 middle'); await click('c3C'); await expect('c3Say', /1660/, 'ch3 old'); await expect('c3Max', /no upper|没有上限/, 'ch3 no upper limit'); await pick('c3s', 'wide'); await set('c3R', 0.18); await set('c3E', 20); await expect('c3Say', /nothing is ruled|什么也排除不了/, 'ch3 mute'); await pick('c3s', 'usual'); await set('c3E', 2); await set('c3R', 1.5); await expect('c3Say', /higher|还高/, 'ch3 impossible start'); await click('c3A');
  await expect('c4H', /1958–1961.*1983–1989/, 'ch4 published case'); await expect('c4Strip', /impossible|不可能/, 'ch4 verdict'); await click('c4B'); await expect('c4Say', /1930/, 'ch4 no bomb carbon'); await click('c4C'); await expect('c4H', /196[3-5]/, 'ch4 peak'); await click('c4A'); await set('c4Y', 1986); await expect('c4Say', /no contradiction|没有查出矛盾/, 'ch4 fits'); await set('c4Y', 2010); await expect('c4Say', /older than the signature|比签名早/, 'ch4 off'); await set('c4Y', 1660); await expect('c4Say', /cloth|布上/, 'ch4 canvas too young'); await click('c4A');
  await expect('c6F', /^1704$/, 'ch6 default'); await expect('c6Say', /cannot|不可能/, 'ch6 impossible'); await set('c6Y', 1707); await expect('c6Say', /1710/, 'ch6 early'); await set('c6Y', 1800); await expect('c6Say', /no contradiction|没有矛盾/, 'ch6 fits'); await tick('c6p', 'titanium'); await expect('c6F', /^1910$/, 'ch6 titanium'); await pick('c6w', 'patch'); await expect('c6Say', /repair|修补/, 'ch6 patch'); await tick('c6p', 'titanium', false); await tick('c6p', 'prussian', false); await expect('c6Say', /rules out nothing|什么也排除不了/, 'ch6 silent'); await tick('c6p', 'leadwhite', false); await expect('c6Say', /Tick one|勾一种/, 'ch6 none'); await pick('c6w', 'layer'); await tick('c6p', 'leadwhite'); await tick('c6p', 'prussian'); await set('c6Y', 1665);
  await expect('c7P', /^50%/, 'ch7 start'); await set('c7N', 3); await expect('c7P', /^76%/, 'ch7 three tests'); await set('c7N', 8); await expect('c7Say', /ceiling|顶上/, 'ch7 flat'); await set('c7Q', 0); await expect('c7Say', /100%/, 'ch7 no old copies'); await click('c7New'); await set('c7Q', 30); await set('c7N', 3);
  await expect('c8N', /^6/, 'ch8 start'); await pick('c8w', '1'); for (const k of ['pigment', 'support', 'inside']) await tick('c8t', k); await expect('c8N', /^3/, 'ch8 sound area'); ok(await page.evaluate(() => document.querySelectorAll('input[name=c8t]:disabled').length) === 2, `${tag}: ch8 three tests at most`); await pick('c8s', 'patch'); await expect('c8Say', /pupil|学生/, 'ch8 twins'); await click('c8Show'); await expect('c8Ans', /pupil|学生/, 'ch8 reveal'); await pick('c8w', '3'); await expect('c8N', /^1/, 'ch8 mended'); for (const k of ['pigment', 'support', 'inside']) await tick('c8t', k, false); await pick('c8s', 'paint'); await pick('c8w', '0'); await tick('c8t', 'lead'); await tick('c8t', 'pigment');
  const im = async () => parseFloat(await text('c10I')); const i0 = await im(); await pick('c10s', 'imit'); const i1 = await im(); ok(i1 > i0 + 30, `${tag}: ch10 shown imitators ${i0} ${i1}`); await pick('c10s', 'both'); const i2 = await im(); ok(i2 > i0 + 30, `${tag}: ch10 both ${i2}`); await set('c10R', 0.4); await expect('c10Say', /too close|太近/, 'ch10 close'); await click('c10New'); await pick('c10s', 'others'); await set('c10R', 3); await expect('c10Say', /far enough|够远/, 'ch10 far'); await set('c10R', 1.4);
}

// scrolls to a canvas and polls, for up to 5 s, until it is on screen and more than one colour has been painted
async function drawn(page, id) {
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
  return page.waitForFunction(id => { const e = document.getElementById(id), b = e.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || b.top !== e.__top) { e.__top = b.top; return false; } const d = e.getContext('2d').getImageData(0, 0, e.width, e.height).data; const seen = new Set(); for (let i = 0; i < d.length && seen.size < 3; i += 412) seen.add(d[i] << 16 | d[i + 1] << 8 | d[i + 2]); return seen.size >= 3; }, id, { timeout: 5000, polling: 100 }).then(() => true, () => false);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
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
        for (const h of await page.$$('figure.lab, figure.dia')) { const cv = await h.$('canvas'); if (cv) await drawn(page, await cv.getAttribute('id')); else await h.scrollIntoViewIfNeeded(); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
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
