'use strict';
// Browser smoke test for "How Does Radar Work?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node signal/systems/how-radar-works/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19060) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/signal/systems/how-radar-works/';
const PORT = Number(process.env.ESSAY_PORT || 19060);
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

  const has = async (id, re) => re.test(await text(id));

  const near = async (id, v, d) => Math.abs(parseFloat((await text(id)).replace(/,/g, '')) - v) <= d;

  ok(await near('c2D', 121, 1), `${tag}: ch2 reach ${await text('c2D')}`); ok(await has('c2Say', /clear enough|看得清/), `${tag}: ch2 seen`); await set('c2P', 4); ok(await near('c2D', 242, 1), `${tag}: ch2 sixteen times ${await text('c2D')}`); await set('c2P', 0); await set('c2R', 200); ok(await has('c2Say', /short of|不到看清/), `${tag}: ch2 lost`); ok(await has('c2H', /^1\/16$/), `${tag}: ch2 sixteenth`); await pick('c2m', 'rain'); ok(await has('c2H', /^1\/4$/), `${tag}: ch2 quarter`);
  ok(await near('c3Pd', 63, 1), `${tag}: ch3 chance ${await text('c3Pd')}`); ok(await near('c3T', 10.1, 0.1), `${tag}: ch3 total ${await text('c3T')}`); await set('c3N', 8); ok(await has('c3Say', /^Found|^这一轮找到/), `${tag}: ch3 found`); await set('c3N', 0); ok(await has('c3Say', /^Not found|^Worse|^这一轮没找到|^这一轮更糟/), `${tag}: ch3 lost ${await text('c3Say')}`); await set('c3F', 1); ok(await near('c3Fa', 100, 0.2) || await has('c3Fa', />99/), `${tag}: ch3 false alarms ${await text('c3Fa')}`); ok(Number(await text('c3W')) > 2, `${tag}: ch3 many wrong`); await click('c3Again'); ok(await has('c3W', /\d/), `${tag}: ch3 again`);
  ok(await has('c4Say', /one target|只有一个目标/), `${tag}: ch4 long merged`); ok(await near('c4Rs', 1499, 1), `${tag}: ch4 long ${await text('c4Rs')}`); await pick('c4m', 'short'); ok(await has('c4Say', /clearly two|清清楚楚/), `${tag}: ch4 short`); ok(await near('c4Rs', 150, 1), `${tag}: ch4 150 m`); await pick('c4m', 'sweep'); ok(await has('c4Say', /side lobes|旁瓣/), `${tag}: ch4 side lobes`); ok(await near('c4Rs', 30, 1), `${tag}: ch4 30 m`); await set('c4B', 1); await set('c4D', 160); ok(await has('c4Say', /just enough|刚刚能/), `${tag}: ch4 just ${await text('c4V')}`); await set('c4D', 100); ok(await has('c4Say', /one target|只有一个目标/), `${tag}: ch4 merged ${await text('c4V')}`);
  ok(await has('c5Say', /both shown correctly|都显示正确/), `${tag}: ch5 ok`); ok(await near('c5Rm', 115, 1), `${tag}: ch5 far limit`); await set('c5R', 200); ok(await near('c5Sr', 85, 1), `${tag}: ch5 folded to ${await text('c5Sr')}`); ok(await has('c5Say', /Too far|太远/), `${tag}: ch5 far`); await set('c5V', 40); ok(await has('c5Say', /Both are wrong|两样都错/), `${tag}: ch5 both`); await set('c5R', 90); ok(await has('c5Say', /Even the direction|方向都反/), `${tag}: ch5 flip ${await text('c5Sv')}`); await set('c5P', 320); ok(await near('c5Rm', 468, 1), `${tag}: ch5 slow rate`); await set('c5V', 18); ok(await has('c5Say', /shown as \+2 m|显示成 \+2 米/), `${tag}: ch5 folded, same way ${await text('c5Say')}`); await pick('c5m', 'x'); ok(await has('c5Vm', /2\.6/), `${tag}: ch5 short wave ${await text('c5Vm')}`);
  ok(await near('c6A', 12, 0.6), `${tag}: ch6 40 dBZ ${await text('c6A')}`); ok(await has('c6Say', /times apart|相差/), `${tag}: ch6 plain`); await set('c6B', 10); ok(await near('c6U', 5.2, 0.05), `${tag}: ch6 bright band ${await text('c6U')}`); ok(await has('c6Say', /melting snow|融雪/), `${tag}: ch6 snow`); await set('c6B', 0); await set('c6Z', 55); ok(await has('c6Say', /hail|冰雹/), `${tag}: ch6 hail`);
  ok(await has('c8Say', /\d/), `${tag}: ch8 start ${await text('c8Say')}`); await set('c8X', 60); ok(await near('c8M', 62.3, 0.2), `${tag}: ch8 top ${await text('c8M')}`); ok(await near('c8N', 22.5, 0.2), `${tag}: ch8 fringes ${await text('c8N')}`); await pick('c8m', 'l'); ok(await near('c8N', 5.2, 0.1), `${tag}: ch8 L band ${await text('c8N')}`); await set('c8X', 66); ok(await has('c8Say', /on grey|灰色处/), `${tag}: ch8 gap`); await set('c8X', 90); ok(await has('c8Say', /broken zone|断裂带/), `${tag}: ch8 across`); await pick('c8m', 'd'); await set('c8X', 0); ok(await has('c8Say', /almost no net|几乎没有/i), `${tag}: ch8 flat`);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const mine = await (await fetch(base + REL + 'models.js')).text(); if (mine !== fs.readFileSync(path.join(__dirname, '..', 'models.js'), 'utf8')) throw new Error('port serves other files');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, still] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'still'], [390, 'zh', 'still']]) {
      const tag = `${lang}@${w}${still ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, still);
      await sweep(page, tag, lang);
      if (process.env.SHOTS && !still) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForFunction(e => { const r = e.getBoundingClientRect(), c = e.querySelector('canvas'); return r.bottom > 0 && r.top < innerHeight && (!c || c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v > 0)); }, h, { timeout: 5000 }); await page.waitForTimeout(80); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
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
