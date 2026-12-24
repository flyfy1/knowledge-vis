'use strict';
// Browser smoke test for "How Sewage Treatment and Septic Tanks Work".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node tech/water/where-wastewater-goes/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19024) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/tech/water/where-wastewater-goes/';
const PORT = Number(process.env.ESSAY_PORT || 19024);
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

  const has = async (id, re) => re.test(await text(id)), see = async (id, re, m) => ok(await has(id, re), `${tag}: ${m}: ${await text(id)}`);
  // every canvas is drawn once it is on screen: smooth scrolling can take a second, so poll
  for (const n of [2, 3, 5, 7, 9]) {
    const id = `c${n}Cv`; await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); let seen = false;
    for (let i = 0; i < 50 && !seen; i++) { seen = await page.evaluate(id => { const c = document.getElementById(id), r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, id); if (!seen) await page.waitForTimeout(100); }
    ok(seen, `${tag}: ${id} drawn`);
  }
  await see('c2rv', /^0\.65 /, 'ch2 default speed'); await see('c2Say', /Fast enough|够快/, 'ch2 default'); await set('c2Q', 0.3); await see('c2Say', /Too slow|太慢/, 'ch2 little water'); await set('c2S', 1.5); await see('c2Say', /Fast enough|够快/, 'ch2 steeper'); await set('c2D', 150); await set('c2Q', 1.8); await see('c2Say', /overloaded|装不下/, 'ch2 full'); await see('c2rn', /–/, 'ch2 full has no slope'); await set('c2D', 200); await set('c2S', 0.4); await set('c2Q', 1);
  await see('c3rs', /^3,520 /, 'ch3 default spill'); await see('c3Say', /Most of the rain|大部分/, 'ch3 much'); await set('c3V', 2500); await see('c3Say', /Less than half|一半以上/, 'ch3 some'); await set('c3V', 4000); await see('c3Say', /No overflow|没有溢流/, 'ch3 none'); await set('c3V', 0); await set('c3K', 90); await see('c3rr', /^400 /, 'ch3 rain kept'); await set('c3K', 0);
  await see('c5ra', /^10\.0 /, 'ch5 sludge age'); await see('c5Say', /ammonia is dealt|氨也有/, 'ch5 default'); await set('c5T', 5); await see('c5rn', /washed out|被冲走/, 'ch5 cold'); await see('c5Say', /slow-growing|长得慢/, 'ch5 cold text'); await set('c5T', 15); await set('c5B', 0); await see('c5Say', /Washed out|冲空/, 'ch5 no return'); await set('c5B', 99); await see('c5Say', /4,000/, 'ch5 too thick'); await set('c5B', 50); await see('c5Say', /cannot finish|吃不完/, 'ch5 thin'); await set('c5B', 97.5);
  await see('c7rc', /^2\.8 /, 'ch7 default'); await see('c7Say', /below 3|低于 3/, 'ch7 bad'); await pick('c7k', 'set'); await see('c7Say', /between 3 and 5|3 到 5/, 'ch7 low'); await pick('c7k', 'good'); await see('c7Say', /all the way|整条河/, 'ch7 good'); await see('c7rl', /^(none|无)$/, 'ch7 nothing below 5'); await pick('c7k', 'raw'); await set('c7Q', -0.6); await see('c7Say', /oxygen is gone|用光/, 'ch7 none'); await set('c7Q', 0);
  await see('c9rq', /^1\.6 /, 'ch9 quarter'); await see('c9rh', /^3\.8 /, 'ch9 half'); await see('c9Say', /Over half|一半以上/, 'ch9 never pumped'); await set('c9E', 3); await see('c9Say', /Over a quarter|超过了四分之一/, 'ch9 three years'); await set('c9E', 1); await see('c9Say', /Never above|一直在/, 'ch9 yearly'); await see('c9rq', /not in 10|没到/, 'ch9 not reached'); await set('c9E', 0);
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
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await page.evaluate(() => document.querySelectorAll('body *').forEach(e => { if (getComputedStyle(e).position === 'fixed') e.style.visibility = 'hidden'; }));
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
