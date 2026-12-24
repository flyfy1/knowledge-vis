'use strict';
// Browser test for "How paper folds".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/visual/how-paper-folds/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19082) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/arts/visual/how-paper-folds/';
const PORT = Number(process.env.ESSAY_PORT || 19082), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, SWEEP || SHOTS ? 1500000 : 500000);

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
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', hasTouch: true, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  page.__errors = errors; page.__ctx = ctx;
  return page;
}
async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(i => document.getElementById(i).click(), id), tap = s => page.evaluate(q => document.querySelector(q).click(), s);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  const see = id => page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
  const says = async (id, key, m) => { const [a, b] = await page.evaluate(([i, k]) => { const s = window.ESSAY_COPY[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'][k]; return [document.getElementById(i).innerHTML, s]; }, [id, key]); const parts = b.replace(/<[^>]*>/g, '§').split(/\{\w+\}|§/).filter(x => x.trim().length > 3); ok(parts.every(p => a.replace(/<[^>]*>/g, '§').includes(p)), `${tag}: ${m}: "${a.slice(0, 90)}" should be ${key}`); };
  for (const id of ['c2Cv', 'c4Cv', 'c6Cv', 'c7Cv', 'c8Cv']) {
    await see(id); const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  const off = id => page.evaluate(i => document.getElementById(i).disabled, id);
  /* ch2 */
  await says('c2Say', 'ch2.say.stop', 'ch2 starts at the limit'); await is('c2N', '6', 'ch2 A4 folds'); ok(await off('c2Fold'), `${tag}: ch2 no seventh fold`);
  await click('c2Roll'); await says('c2Say', 'ch2.say.start', 'ch2 roll'); for (let k = 0; k < 12; k++) await click('c2Fold'); await is('c2N', '12', 'ch2 twelve'); await is('c2Say', '1,219', 'ch2 length kept exactly'); await is('c2X', '3,515', 'ch2 thirteenth'); ok(await off('c2Fold'), `${tag}: ch2 stops at twelve`);
  await click('c2Un'); await says('c2Say', 'ch2.say.go', 'ch2 undo'); await is('c2N', '11', 'ch2 undo'); await set('c2L', -1); await set('c2T', 0.5); await says('c2Say', 'ch2.say.stop', 'ch2 small and thick'); await pick('c2m', 'square'); await says('c2Say', 'ch2.say.stop', 'ch2 square'); await set('c2T', 0.02); await set('c2L', 4.3); await says('c2Say', 'ch2.say.go', 'ch2 long square');
  await pick('c2m', 'strip'); await set('c2T', 0.1); await click('c2A4'); for (let k = 0; k < 6; k++) await click('c2Fold'); await is('c2N', '6', 'ch2 back');
  /* ch4 */
  await says('c4Say', 'ch4.say.part', 'ch4 start'); await set('c4R', 2.3); await says('c4Say', 'ch4.say.none', 'ch4 gentle'); await is('c4K', '0', 'ch4 springs back'); await set('c4R', 0); await says('c4Say', 'ch4.say.sharp', 'ch4 sharp'); await is('c4P', '50', 'ch4 half stretched'); await set('c4R', 1);
  /* ch6 */
  await says('c6Say', 'ch6.say.flat', 'ch6 start'); await is('c6A', '180', 'ch6 gold'); await is('c6W', '4', 'ch6 ways'); ok(await off('c6Set'), `${tag}: ch6 nothing to balance`);
  const tg = i => tap(`#c6F [data-i="${i}"]`); await tg(0); await says('c6Say', 'ch6.say.count', 'ch6 count'); await tg(0);
  const tried = await page.evaluate(() => { const B = [...document.querySelectorAll('#c6F .btn')], seen = new Set(), C = window.ESSAY_COPY[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'], now = () => { const h = document.getElementById('c6Say').textContent; seen.add(['flat', 'count', 'order'].find(k => h.startsWith(C['ch6.say.' + k].replace(/<[^>]*>/g, '').slice(0, 20))) || h); }; for (let m = 0; m < 16; m++) { B.forEach((b, i) => { if ((m >> i) & 1) b.click(); }); now(); B.forEach((b, i) => { if ((m >> i) & 1) b.click(); }); } return [...seen].sort().join(); }); ok(tried === 'count,flat,order', `${tag}: ch6 sixteen choices give ${tried}`);
  { await see('c6Stage'); await page.waitForTimeout(150); const h = page.locator('#c6Stage .hd').nth(1), at = async () => { const b = await h.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; }, label = () => h.getAttribute('aria-label'); let a = await at(), l0 = await label();
    await page.mouse.move(a[0], a[1]); await page.mouse.down(); await page.mouse.move(a[0] - 34, a[1] - 6, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(80); let b = await at(); ok(b[0] < a[0] - 8 && await label() !== l0, `${tag}: ch6 mouse turns a crease`); await says('c6Say', 'ch6.say.angles', 'ch6 angles'); ok(!(await off('c6Set')), `${tag}: ch6 can balance`); await click('c6Set'); await is('c6A', '180', 'ch6 balanced'); await page.waitForTimeout(120);
    const cdp = await page.context().newCDPSession(page), y0 = await page.evaluate(() => window.scrollY); b = await at(); l0 = await label(); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: b[0], y: b[1] }] }); for (let k = 1; k <= 4; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: b[0] + 8 * k, y: b[1] + 2 * k }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(80); ok(await label() !== l0, `${tag}: ch6 touch turns a crease`); ok(await page.evaluate(() => window.scrollY) === y0, `${tag}: ch6 page stays put while dragging`);
    l0 = await label(); await h.focus(); await page.keyboard.press('ArrowUp'); await page.waitForTimeout(80); const l1 = await label(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); await page.waitForTimeout(80); ok(l1 !== l0 || await label() !== l0, `${tag}: ch6 arrow keys turn a crease`); }
  for (const [k, n, w] of [['map', 4, '8'], ['miura', 4, '6'], ['six', 6, '']]) { await pick('c6s', k); await says('c6Say', 'ch6.say.flat', 'ch6 ' + k); await is('c6W', w, 'ch6 ways ' + k); ok(await page.evaluate(() => document.querySelectorAll('#c6F .btn').length) === n, `${tag}: ch6 ${k} creases`); }
  await pick('c6s', 'odd');
  /* ch7 */
  await says('c7Say', 'ch7.say.go', 'ch7 start'); await set('c7Q', 0); await says('c7Say', 'ch7.say.flat', 'ch7 flat'); await is('c7A', '100', 'ch7 full area'); await set('c7Q', 5); await says('c7Say', 'ch7.say.slow', 'ch7 first steps'); await set('c7Q', 88); await says('c7Say', 'ch7.say.shut', 'ch7 shut'); await set('c7G', 90); await says('c7Say', 'ch7.say.grid', 'ch7 right angles'); await is('c7W', '100', 'ch7 width stays'); await pick('c7v', 'top'); await set('c7G', 65); await set('c7Q', 40); await pick('c7v', 'side');
  /* ch8 */
  await says('c8Say', 'ch8.say.low', 'ch8 low'); await set('c8H', 0.6); await says('c8Say', 'ch8.say.high', 'ch8 high'); await set('c8H', 0.442); await says('c8Say', 'ch8.say.near', 'ch8 near'); await click('c8Go'); await says('c8Say', 'ch8.say.hit', 'ch8 hit'); await is('c8R', '1.2599', 'ch8 ratio'); await is('c8C', '2.000', 'ch8 cube'); await is('c8M', '0.0', 'ch8 miss');
}

async function check(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], svg: [], ctl: [] }, W = window.innerWidth;
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if ((b.height || !e.closest('[hidden]')) && (b.height < 47.5 || b.width < 47.5)) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.width) + 'x' + Math.round(b.height)); });
    document.querySelectorAll('.ctl label, .seg, .read div, .btns, .sel, .legend').forEach(e => { const p = e.getBoundingClientRect(); [...e.children].forEach(k => { const b = k.getBoundingClientRect(); if (b.width && (b.left < p.left - 1.5 || b.right > p.right + 1.5) && getComputedStyle(k).opacity !== '0') out.ctl.push(k.textContent.slice(0, 24)); }); });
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
    out.dia = document.querySelectorAll('figure.dia').length; out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b|\{\w+\}/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').concat(txt.match(/[\u3000-\u303f\uff00-\uffef]/g) || []).slice(0, 5);
    if (/&#x|&amp;/.test(txt)) out.raw.push('raw entity'); return out;
  });
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 12, `${tag}: ${r.dia} diagrams`);
  for (const k of ['empty', 'small', 'svg', 'ctl', 'raw']) ok(r[k].length === 0, `${tag}: ${k}: ${r[k].join(' | ')}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  let sweepCode = 0;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const f of ['index.html', 'app.js', 'models.js']) ok(await get(base + REL + f) === fs.readFileSync(path.join(DIR, f), 'utf8'), `port ${PORT} serves another ${f}`);
    if (fails.length) throw new Error(fails.join());
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [1280, 'en', true], [320, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced);
      await check(page, tag, lang);
      await drive(page, tag);
      if (w === 320 || (w === 1280 && !reduced)) { // switch the language: the used page must still fit, and a fresh page must work in full after the switch
        const to = lang === 'zh' ? 'en' : 'zh', turn = async (pg, l) => { await pg.click(`#langToggle button[data-lang="${l}"]`); await pg.waitForFunction(x => document.documentElement.lang.startsWith(x), l, { timeout: 5000 }); };
        await turn(page, to); await check(page, `${tag} used, switched to ${to}`, to); await turn(page, lang);
        const fresh = await open(browser, base, w, lang, reduced); await turn(fresh, to); await check(fresh, `${tag} fresh, switched to ${to}`, to); await drive(fresh, `${tag} fresh, switched to ${to}`); ok(fresh.__errors.length === 0, `${tag} switched: errors ${fresh.__errors.slice(0, 3).join(' | ')}`); await fresh.__ctx.close();
      }
      await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && !reduced) {
        await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); }); await page.waitForTimeout(100); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` });
        await page.evaluate(() => document.querySelectorAll('body *').forEach(x => { if (getComputedStyle(x).position === 'fixed') x.style.setProperty('visibility', 'hidden', 'important'); }));
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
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
