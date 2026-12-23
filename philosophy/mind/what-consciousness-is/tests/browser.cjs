'use strict';
// Browser smoke test for "What Is Consciousness?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/mind/what-consciousness-is/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19007) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/mind/what-consciousness-is/';
const PORT = Number(process.env.ESSAY_PORT || 19007);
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

  const has = async (id, re) => re.test(await text(id)), fire = sel => page.evaluate(s => document.querySelector(s).click(), sel), off = id => page.evaluate(i => document.getElementById(i).disabled, id);
  const drawn = async id => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); return page.waitForFunction(i => { const c = document.getElementById(i), r = c.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight + 200 || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false); };
  const ink = () => page.evaluate(() => { const c = document.getElementById('c4Cv'), s = c.width / c.clientWidth, d = c.getContext('2d').getImageData(20 * s, 20 * s, c.width - 40 * s, c.height - 40 * s).data; let n = 0; for (let k = 3; k < d.length; k += 4) if (d[k]) n++; return n; });
  for (const id of ['c3Cv', 'c4Cv', 'c5Cv', 'c6Cv', 'c7Cv']) ok(await drawn(id), `${tag}: ${id} drawn`);

  ok(await has('c3Ml', /^2\.[0-9]/) && await has('c3Say', /equally|平分/), `${tag}: ch3 default ${await text('c3Ml')}`); await set('c3L', 70); ok(await has('c3Say', /left picture holds|左图占了/), `${tag}: ch3 left`); await set('c3L', 60); await set('c3R', 75); ok(await has('c3Say', /right picture holds|右图占了/), `${tag}: ch3 right`);
  await set('c3F', 0); await set('c3R', 60); ok(await has('c3Say', /no switching|没有交替/) && !/NaN/.test(await text('lab3')), `${tag}: ch3 stuck`); await click('c3Reset'); ok(await has('c3Say', /equally|平分/), `${tag}: ch3 reset`);

  ok(await off('c4Go') && await off('c4LS') && await ink() === 0 && await has('c4Say', /Nothing is flashing|什么都不会闪/), `${tag}: ch4 starts switched off`);
  await page.evaluate(() => { window.__chg = 0; const c = document.getElementById('c4Cv').getContext('2d'), f = c.clearRect.bind(c); c.clearRect = (...a) => { window.__chg++; f(...a); }; }); await page.waitForTimeout(300); ok(await page.evaluate(() => window.__chg) === 0, `${tag}: ch4 nothing moves before consent`);
  await click('c4Ok'); ok(!(await off('c4Go')), `${tag}: ch4 consent enables start`); await drawn('c4Cv'); await click('c4Go'); ok(await off('c4LS') && !(await off('c4Stop')), `${tag}: ch4 running`); await page.waitForTimeout(500); await click('c4Stop'); await page.waitForTimeout(1100); ok(await ink() === 0 && await off('c4Stop'), `${tag}: ch4 stop clears`);
  await click('c4Go'); await page.waitForTimeout(400); await click('c4Ok'); await page.waitForTimeout(1000); ok(await ink() === 0 && await off('c4Go'), `${tag}: ch4 unticking stops it`); await click('c4Ok');
  if (tag.includes('1280') || tag.includes('320')) {                          // a whole run, answered at once
    await page.evaluate(() => { window.__mask = []; const c = document.getElementById('c4Cv').getContext('2d'), f = c.clip.bind(c); c.clip = (...a) => { window.__mask.push(performance.now()); f(...a); }; }); await click('c4Go'); let done = 0; for (let i = 0; i < 60 && !done; i++) { const r = await page.waitForFunction(() => { if (!document.getElementById('c4LS').disabled) return 'ask'; return /Finished|做完了/.test(document.getElementById('c4Prog').textContent) ? 'over' : false; }, null, { timeout: 8000 }).then(h => h.jsonValue(), () => 'stuck'); if (r !== 'ask') { done = r; break; } ok(await ink() === 0, `${tag}: ch4 blank while asking`); await click(i % 6 === 0 ? 'c4LS' : i % 2 ? 'c4LG' : 'c4RG'); }
    ok(done === 'over' && await has('c4r33', /\d.*6/) && await has('c4d133', /-?\d\.\d/) && await has('c4Gu', /^\d+ \/ \d+$/) && await has('c4Say', /guessed|猜的/), `${tag}: ch4 full run ${done} ${await text('c4r33')} ${await text('c4Gu')}`); ok(!/NaN|\{/.test(await text('lab4')), `${tag}: ch4 raw`); const mk = await page.evaluate(() => window.__mask), sp = Math.min(...mk.slice(1).map((v, i) => v - mk[i])); ok(mk.length >= 24 && sp > 900, `${tag}: ch4 tangles at least 0.9 s apart, ${mk.length} ${Math.round(sp)}`);
  }

  const w0 = await text('c5On'); ok(/^1\.9/.test(w0) && await has('c5Say', /no preparation|没有任何“准备”/), `${tag}: ch5 default ${w0}`); await pick('c5A', 'any'); ok(await has('c5Say', /almost disappears|几乎没有了/), `${tag}: ch5 random moment`); for (const [p, q] of [[4, 6], [16, 15], [4, 15], [16, 6]]) { await set('c5P', p); await set('c5N', q); ok(!/NaN|null|–/.test(await text('lab5')), `${tag}: ch5 ${p},${q}`); } await set('c5P', 10); await set('c5N', 10); await pick('c5A', 'cross');

  ok(await has('c6Say', /exactly the same|完全一样/), `${tag}: ch6 default ${await text('c6L')}`); await set('c6F', 50); ok(await has('c6Say', /fades away|慢慢熄灭/) && await has('c6R', /only 0|只有 0/), `${tag}: ch6 fade`); await set('c6F', 120); await set('c6S', 50); ok(await has('c6Say', /strong enough|够强/), `${tag}: ch6 bright`); await set('c6F', 100); await set('c6S', 0); ok(await has('c6Say', /too weak|太弱/), `${tag}: ch6 dark`); await set('c6S', 22);

  ok(await has('c7pAB', /^0\.172$/) && await has('c7pABC', /^0\.134$/) && await has('c7Say', /something inside|更大的/), `${tag}: ch7 default ${await text('c7pAB')}`); await fire('[data-link="10"]'); ok(await has('c7pABC', /^0$/) && await has('c7Say', /at least one cut|至少有一处/), `${tag}: ch7 B to A cut`); await fire('[data-link="10"]'); ok(await has('c7pABC', /^0\.134$/), `${tag}: ch7 restored`);
  await pick('c7N', 'ring'); ok(await has('c7pABC', /^1\.844$/) && await has('c7Say', /whole three|整个三单元/), `${tag}: ch7 ring ${await text('c7pABC')}`); await pick('c7V', '26'); ok(await has('c7pABC', /^0\.079$/), `${tag}: ch7 ring 2026 ${await text('c7pABC')}`); await pick('c7V', '23'); await fire('[data-unit="0"]'); await pick('c7N', 'chain'); ok(await has('c7Say', /no whole|没有整体/), `${tag}: ch7 chain`); await pick('c7N', 'paper');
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
      if (process.env.SHOTS && !still) await (await page.$('#lab4')).screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-lab4-done.png` });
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
