'use strict';
// Browser smoke test for "How Water Treatment and Water Towers Work".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node tech/water/how-tap-water-reaches-you/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19013) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/tech/water/how-tap-water-reaches-you/';
const PORT = Number(process.env.ESSAY_PORT || 19013);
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
  for (const n of [2, 3, 4, 5, 6, 7]) {
    const id = `c${n}Cv`; await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id); let seen = false;
    for (let i = 0; i < 50 && !seen; i++) { seen = await page.evaluate(id => { const c = document.getElementById(id), r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, id); if (!seen) await page.waitForTimeout(100); }
    ok(seen, `${tag}: ${id} drawn`);
  }
  await see('c2S', /^18 (min|分钟)$/, 'ch2 default'); await pick('c2k', 'one'); await set('c2D', 0); await see('c2S', /^26 (days|天)$/, 'ch2 clay'); await see('c2Say', /Far too slow|太慢了/, 'ch2 clay stays'); await pick('c2k', 'floc'); await set('c2D', 1.8); await see('c2Say', /only some|一部分/, 'ch2 part'); await set('c2D', 2.48);
  await see('c3B', /^89%$/, 'ch3 hardest'); await see('c3C', /^2%$/, 'ch3 floc'); await set('c3S', 1); await see('c3Say', /slip through|漏过去/, 'ch3 not sticky'); await set('c3S', 100); await set('c3G', 0.4); await set('c3L', 1.5); await set('c3U', 5); await see('c3Say', /hardest size is caught|大半/, 'ch3 fine sand'); await set('c3G', 1); await set('c3L', 1); await set('c3U', 10);
  await see('c4X', /^30 /, 'ch4 CT'); await see('c4V', /^4 (or more|以上)$/, 'ch4 viruses'); await see('c4Say', /Giardia is far|还差得多/, 'ch4 mid'); await set('c4M', 5); await set('c4T', 1); await see('c4Say', /not yet|还没/, 'ch4 low'); await set('c4M', 240); await set('c4T', 20); await pick('c4b', '0.7'); await see('c4G', /^3 (or more|以上)$/, 'ch4 all'); await set('c4M', 60); await set('c4T', 10); await pick('c4b', '0.5');
  await see('c5R', /beyond|以外/, 'ch5 new pipe'); await set('c5K', 1.5); await see('c5R', /km|公里$/, 'ch5 water that uses more chlorine'); ok(!(await has('c5R', /beyond|以外/)), `${tag}: ch5 faster loss shortens the reach`); await set('c5K', 0.5); await pick('c5w', 'old'); await see('c5Say', /below|低于/, 'ch5 old pipe'); await set('c5D', 600); await see('c5L', /^0\.\d/, 'ch5 wide'); await set('c5D', 200); await pick('c5w', 'new');
  await see('c6F', /6/, 'ch6 six floors'); await see('c6S', /^(none|无)$/, 'ch6 no shortage'); await set('c6V', 0); await see('c6Say', /not enough water|水不够/, 'ch6 no tower'); await set('c6P', 175); await see('c6Say', /without a tower|没有水塔/, 'ch6 big pump'); await set('c6P', 110); await set('c6V', 800); await set('c6D', 200); await see('c6Say', /too narrow|太细/, 'ch6 narrow'); await set('c6D', 300);
  await see('c7R', /^11\.9 /, 'ch7 slam'); await see('c7N', /−10/, 'ch7 water breaks'); await set('c7T', 1.5); await see('c7Say', /./, 'ch7 middle'); await set('c7T', 12); await see('c7Say', /hardly any|几乎没有/, 'ch7 slow'); await pick('c7m', 'plastic'); await set('c7T', 0); await see('c7R', /^2\.4 /, 'ch7 plastic'); await pick('c7m', 'steel'); await set('c7T', 0.5);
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
