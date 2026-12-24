'use strict';
// Browser smoke test for "What Caused the Ice Ages".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/climate/what-causes-ice-ages/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18992) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/climate/what-causes-ice-ages/';
const PORT = Number(process.env.ESSAY_PORT || 18992);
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

  const has = async (id, re) => re.test(await text(id)), show = id => page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
  const pix = id => page.evaluate(id => { const c = document.getElementById(id), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + 7 * d[i + 1]) | 0; return h; }, id);
  const shot = async (id, name) => { if (!process.env.SHOTS || /reduced/.test(tag)) return; await show(id); await page.waitForTimeout(250); await (await page.$('#' + id)).screenshot({ path: `${process.env.SHOTS}/${tag.replace('@', '-')}-${id}-${name}.png` }); };
  for (const [id, ctl, v] of [['c4Cv', 'c4E', 0.05], ['c5Cv', 'c5Q', 98], ['c6Cv', 'c6G', 0.1], ['c7Cv', 'c7B', 0.2], ['c8Cv', 'c8S', 700], ['c11Cv', 'c11M', 6]]) { await show(id); let blank = true; for (let i = 0; i < 25 && blank; i++) { await page.waitForTimeout(200); blank = await page.evaluate(id => { const c = document.getElementById(id), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; return !d.some(x => x); }, id); } ok(!blank, `${tag}: ${id} drawn`); const old = await page.evaluate(i => document.getElementById(i).value, ctl), p = await pix(id); await set(ctl, v); await page.waitForTimeout(150); ok(await pix(id) !== p, `${tag}: ${id} answers ${ctl}`); await set(ctl, old); }
  await click('c5R');
  ok(await has('c4J', /^47[78]/) && await has('c4Say', /same as today|和今天一样/) && await has('c4Po', /January|^1 月/), `${tag}: ch4 ${await text('c4J')} ${await text('c4Po')}`); const y0 = await text('c4Y'); await set('c4P', 190); ok(await text('c4Y') === y0, `${tag}: ch4 closest month leaves the yearly mean`); await set('c4T', 24.5); ok(await text('c4Y') === y0, `${tag}: ch4 tilt leaves the yearly mean`); await click('c4Melt'); ok(await has('c4J', /^52[67]/) && await has('c4Say', /strong|偏强/) && await has('c4Po', /July|June|^7 月|^6 月/), `${tag}: ch4 melt ${await text('c4J')} ${await text('c4Po')}`); await shot('lab4', 'melt'); await click('c4Grow'); ok(await has('c4J', /^44[01]/) && await has('c4Say', /weak|偏弱/), `${tag}: ch4 grow ${await text('c4J')}`); await set('c4E', 0.055); await set('c4T', 24.6); await set('c4P', 180); ok(await has('c4Say', /beyond|超出/), `${tag}: ch4 beyond`); await shot('lab4', 'max'); await click('c4Now'); ok(await has('c4J', /^47[78]/), `${tag}: ch4 back`);
  ok(await has('c5L', /67/), `${tag}: ch5 ${await text('c5L')}`); await set('c5Q', 95); ok(await has('c5Say', /equator|赤道/), `${tag}: ch5 freezes`); await set('c5Q', 100); ok(await has('c5Say', /still frozen|还是全冻/), `${tag}: ch5 stuck`); await shot('lab5', 'frozen'); await set('c5Q', 131); ok(await has('c5L', /no ice|没有冰/), `${tag}: ch5 thaws`); await click('c5R'); ok(await has('c5L', /67/), `${tag}: ch5 reset`); await set('c5B', 0.32); await set('c5Q', 90); ok(await has('c5Say', /step by step|一步一步/), `${tag}: ch5 dark ice`); await shot('lab5', 'dark'); await click('c5R');
  { const l = await text('c6L'), e = await text('c6E'); ok(/1\.43/.test(e), `${tag}: ch6 ${l} ${e}`); await set('c6W', 1500); ok(await text('c6E') === e && await text('c6L') !== l, `${tag}: ch6 the wait changes the lag only`); await set('c6W', 800); await set('c6G', 0); ok(await has('c6Say', /not push at all|一点也不推/) && await has('c6E', /^1\.00/), `${tag}: ch6 no push`); await set('c6G', 0.5); ok(await has('c6E', /^2\.00/), `${tag}: ch6 double`); await shot('lab6', 'push'); await set('c6G', 0.3); }
  ok(await has('c7G', /42\.5/) && await has('c7R', /0\.49/), `${tag}: ch7 ${await text('c7R')}`); await set('c7B', 0); ok(await has('c7Say', /no sawtooth|没有锯齿/), `${tag}: ch7 even`); await shot('lab7', 'even'); await set('c7B', 0.6);
  ok(await has('c8A', /^56/), `${tag}: ch8 ${await text('c8A')}`); await set('c8S', 1200); ok(await has('c8Say', /41,000|四万年/) && await has('c8B', /^71/), `${tag}: ch8 older`); await shot('lab8', 'old'); await set('c8S', 700); ok(await has('c8Say', /no rhythm|没有一个节奏/), `${tag}: ch8 mixed`); await pick('c8k', 'made'); ok(await has('c8Say', /found them|找回了/), `${tag}: ch8 made up`); await shot('lab8', 'made'); await pick('c8k', 'real'); await set('c8S', 0);
  ok(await text('c11B') === await text('c11A'), `${tag}: ch11 unmoved`); await set('c11M', 8); ok(await has('c11Say', /came from the moving|挪出来的/), `${tag}: ch11 moved`); await shot('lab11', 'moved'); const was = await text('c11A'); await click('c11N'); ok(await text('c11A') !== was, `${tag}: ch11 new noise`); await pick('c11k', 'cave'); ok(await has('c11B', /^0\.47/) && await has('c11Say', /without moving|不挪的那个数/), `${tag}: ch11 cave ${await text('c11B')}`); await shot('lab11', 'cave'); await set('c11M', 0); await pick('c11k', 'noise');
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
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b|<\/?(em|strong|b)>/g) || []).slice(0, 5);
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
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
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
