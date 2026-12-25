'use strict';
// Browser test for "Is Sign Language Universal".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node language/change/is-sign-language-universal/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19114) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/language/change/is-sign-language-universal/';
const PORT = Number(process.env.ESSAY_PORT || 19114), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, SWEEP || SHOTS ? 1500000 : 400000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise((r, no) => { srv.on('error', no); srv.listen(port, '127.0.0.1', () => r(srv)); }); // EADDRINUSE stops the test
}
const get = u => new Promise((r, no) => http.get(u, s => { let b = ''; s.setEncoding('utf8'); s.on('data', d => { b += d; }); s.on('end', () => r(b)); }).on('error', no));

async function open(browser, base, width, lang, reduced) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), errors = [];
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
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(40); }
}

async function drive(page, tag, reduced) {
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(i => document.getElementById(i).click(), id);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  // every canvas really paints once it is on screen (polled for up to 5 s: smooth scrolling and on-screen drawing take time)
  for (const id of ['c4Cv', 'c7Cv', 'c8Cv']) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
    const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  const clean = async (id, m) => { const v = await text(id); ok(v.trim() && !/[{}]|NaN|undefined|Infinity|ch\d\./.test(v), `${tag}: ${m}: "${v}"`); };
  await clean('c3Say', 'ch3 start'); await is('c3C', '25%', 'ch3 chance');
  for (let k = 0; k < 8; k++) { const i = k % 2 ? 0 : k % 4; await page.evaluate(j => document.getElementById('c3Opts').children[j].click(), i); await clean('c3Say', `ch3 card ${k}`); ok(await page.evaluate(() => { const q = [...document.getElementById('c3Opts').children]; return q.every(x => x.disabled && x.textContent.trim()) && q.filter(x => x.classList.contains('yes')).length === 1; }), `${tag}: ch3 card ${k} marks one answer`); ok(await page.evaluate(() => document.getElementById('c3Img').alt.includes('1918')), `${tag}: photo ${k} has no description`); ok(await page.waitForFunction(() => { const m = document.getElementById('c3Img'); return m.complete && m.naturalWidth > 200; }, null, { timeout: 5000 }).then(() => true, () => false), `${tag}: photo ${k}`); if (k < 7) await click('c3Next'); }
  await is('c3R', '8', 'ch3 total'); await is('c3C', '2.0', 'ch3 luck of eight'); ok(await page.evaluate(() => document.getElementById('c3Next').disabled), `${tag}: ch3 stops at the end`); await click('c3Reset'); await is('c3R', '0', 'ch3 reset');
  await is('c4N', '440', 'ch4 default'); await is('c4H', '26%', 'ch4 half'); await pick('c4w', 'sig'); await is('c4N', '706', 'ch4 signers'); for (const v of [1, 6.5]) { await set('c4R', v); await clean('c4Say', `ch4 ${v}`); await page.waitForTimeout(40); } await pick('c4w', 'non'); await is('c4N', '125', 'ch4 at 6.5'); await set('c4R', 5);
  ok(await page.evaluate(() => document.querySelectorAll('#c6L li').length) === 6, `${tag}: ch6 rows`); await is('c6F', '49%', 'ch6'); await is('c6B', '4–12%', 'ch6 BSL'); for (const v of [0, 10, 28, 33, 45]) { await set('c6A', v); await clean('c6Say', `ch6 ${v}`); } await is('c6B', '0%', 'ch6 high'); await set('c6A', 23);
  await is('c7K', '6', 'ch7'); for (const [a, b2] of [[8, 20], [2, 4], [5, 12]]) { await set('c7N', a); await set('c7S', b2); for (let i = 0; i < 7; i++) { await click('c7Pair'); await clean('c7Say', `ch7 ${a}/${b2}`); } await click('c7Swap'); await page.waitForTimeout(40); } await is('c7K', '20', 'ch7 five'); await set('c7N', 3); await set('c7S', 12);
  await clean('c8Say', 'ch8 start'); await click('c8Home'); await is('c8K', '12', 'ch8 home'); await clean('c8Say', 'ch8 home'); await page.waitForTimeout(40); await click('c8School'); await clean('c8Say', 'ch8 school'); await set('c8T', 0); await is('c8K', '0', 'ch8 nobody'); await clean('c8Say', 'ch8 zero'); await set('c8P', 50); await set('c8T', 20); await click('c8New'); await clean('c8M', 'ch8 mean');
}

async function check(page, tag, lang) {
  await scrollAll(page);
  for (const q of await page.locator('figure.pho').elementHandles()) { await q.scrollIntoViewIfNeeded(); await page.waitForTimeout(150); } // photographs load when they come near the screen
  await page.waitForFunction(() => [...document.querySelectorAll('figure.pho img, #c3Img')].every(i => i.complete && i.naturalWidth), null, { timeout: 5000 }).catch(() => {}); // reported below
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], svg: [], ctl: [] }, W = window.innerWidth;
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 47.5) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('.ctl label, .seg, .read div, .pairs li, .btns, .choices, .guess, .shot, .legend').forEach(e => { const p = e.getBoundingClientRect(); [...e.children].forEach(k => { const b = k.getBoundingClientRect(); if (b.width && (b.left < p.left - 1.5 || b.right > p.right + 1.5) && getComputedStyle(k).opacity !== '0') out.ctl.push(k.textContent.slice(0, 24)); }); });
    document.querySelectorAll('figure.dia svg').forEach(s => {
      const o = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].map(t => [t.textContent, t.getBoundingClientRect()]), id = s.closest('figure').id;
      T.forEach(([x, b], i) => {
        if (!x.trim()) out.svg.push(id + ' empty label'); if (b.left < o.left - 0.5 || b.right > o.right + 0.5 || b.top < o.top - 1 || b.bottom > o.bottom + 1) out.svg.push(`${id} "${x}" outside`);
        const px = 14 * o.width / 360; if (px < 11) out.svg.push(`${id} label ${px.toFixed(1)} px`);
        T.slice(i + 1).forEach(([y, c]) => { if (b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 3 && c.top < b.bottom - 3) out.svg.push(`${id} "${x}" × "${y}"`); });
      });
      if (o.left < -1 || o.right > W + 1) out.svg.push(id + ' outside the page');
    });
    const txt = document.body.innerText;
    out.dia = document.querySelectorAll('figure.dia').length; out.pho = document.querySelectorAll('figure.pho').length; out.img = [...document.querySelectorAll('figure.pho img, #c3Img')].filter(i => !i.complete || !i.naturalWidth).map(i => i.src); out.aria = [...document.querySelectorAll('figure.pho [role=img]')].filter(i => !i.getAttribute('aria-label')).length; out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b|\{\w+\}/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中' && s.length > 7).concat(txt.match(/[\u3000-\u303f\uff00-\uffef]/g) || []).slice(0, 5);
    if (/&#x|&amp;/.test(txt)) out.raw.push('raw entity'); return out;
  });
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 8 && r.pho === 2, `${tag}: ${r.dia} diagrams`);
  ok(r.img.length === 0 && r.aria === 0, `${tag}: photographs ${r.img.join()} ${r.aria}`);
  for (const k of ['empty', 'small', 'svg', 'ctl', 'raw']) ok(r[k].length === 0, `${tag}: ${k}: ${r[k].join(' | ')}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  let sweepCode = 0;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const f of ['index.html', 'app.js', 'models.js', 'data.js', 'img/long-tree.jpg']) ok(await get(base + REL + f) === fs.readFileSync(path.join(DIR, f), 'utf8'), `port ${PORT} serves another ${f}`);
    if (fails.length) throw new Error(fails.join());
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [1280, 'en', true], [320, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced);
      await check(page, tag, lang);
      await drive(page, tag, reduced);
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && !reduced) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` });
        await page.evaluate(() => document.querySelectorAll('body *').forEach(x => { if (getComputedStyle(x).position === 'fixed') x.style.setProperty('visibility', 'hidden', 'important'); }));
        for (const h of await page.$$('figure.lab, figure.dia, figure.pho')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
        if (w === 320) for (const [id, act] of [['lab3', () => { document.getElementById('c3Opts').children[0].click(); }], ['lab4', () => { document.querySelector('input[name=c4w][value=sig]').click(); const e = document.getElementById('c4R'); e.value = 1; e.dispatchEvent(new Event('input')); }], ['lab6', () => { const e = document.getElementById('c6A'); e.value = 40; e.dispatchEvent(new Event('input')); }], ['lab7', () => { const e = document.getElementById('c7N'); e.value = 8; e.dispatchEvent(new Event('input')); document.getElementById('c7Pair').click(); document.getElementById('c7Pair').click(); }], ['lab8', () => document.getElementById('c8Home').click()]]) { await page.evaluate(act); const h = await page.$('#' + id); await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await h.screenshot({ path: `${SHOTS}/${lang}-320-${id}-b.png` }); }
      }
      await page.__ctx.close();
    }
    await browser.close();
    if (SWEEP) sweepCode = await new Promise(r => spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('close', r));
  } finally {
    await browser.close().catch(() => {});
    srv.close();
    clearTimeout(guard);
  }
  if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
  console.log(`${checks - fails.length}/${checks} browser checks passed`);
  if (SWEEP) console.log(`canvas sweep exit code ${sweepCode}`);
  process.exit(fails.length || sweepCode ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
