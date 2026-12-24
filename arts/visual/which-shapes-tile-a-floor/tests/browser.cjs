'use strict';
// Browser test for "Which shapes tile a floor".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/visual/which-shapes-tile-a-floor/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19050) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/arts/visual/which-shapes-tile-a-floor/';
const PORT = Number(process.env.ESSAY_PORT || 19050), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  for (const id of ['c1Cv', 'c2Cv', 'c4Cv', 'c5Cv', 'c7Cv', 'c9Cv']) {
    await see(id); const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  /* ch1 */
  const corner = async l => { await click('c1Clear').catch(() => {}); for (const n of l) await tap(`#c1Add [data-n="${n}"]`); };
  await says('c1Say', 'ch1.say.start', 'ch1 start'); await corner([5, 5, 5]); await is('c1Gap', '36', 'ch1 pentagon gap'); await says('c1Say', 'ch1.say.dead', 'ch1 three pentagons'); ok(await page.evaluate(() => [...document.querySelectorAll('#c1Add .btn')].every(b => b.disabled)), `${tag}: ch1 nothing fits 36°`);
  for (const [l, k] of [[[6, 6, 6], 'alone'], [[3, 6, 3, 6], 'alone'], [[3, 3, 6, 6], 'mixed'], [[5, 5, 10], 'never'], [[3, 7, 42], 'never'], [[4, 8, 8], 'alone']]) { await corner(l); await is('c1Sum', '360', 'ch1 ' + l); await says('c1Say', 'ch1.say.' + k, 'ch1 ' + l); }
  await corner([4]); await says('c1Say', 'ch1.say.open', 'ch1 open');
  /* ch2: mouse, touch and keyboard each move a corner */
  const lab = async (id, stage, out) => {
    await see(stage); await page.waitForTimeout(150); const h = page.locator(`#${stage} .hd`).nth(id), at = async () => { const b = await h.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
    const label = () => h.getAttribute('aria-label'); let a = await at(), l0 = await label(); await page.mouse.move(a[0], a[1]); await page.mouse.down(); await page.mouse.move(a[0] + out[0], a[1] + out[1], { steps: 4 }); await page.mouse.up(); await page.waitForTimeout(80);
    let b = await at(); ok(Math.hypot(b[0] - a[0] - out[0], b[1] - a[1] - out[1]) < 3 && await label() !== l0, `${tag}: ${stage} mouse moves handle ${id}: ${a.map(Math.round)} to ${b.map(Math.round)}`);
    const cdp = await page.context().newCDPSession(page), y0 = await page.evaluate(() => window.scrollY); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: b[0], y: b[1] }] }); for (let k = 1; k <= 4; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: b[0] - out[0] * k / 4, y: b[1] - out[1] * k / 4 }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(80);
    a = await at(); ok(Math.hypot(b[0] - a[0] - out[0], b[1] - a[1] - out[1]) < 3, `${tag}: ${stage} touch moves handle ${id}: ${b.map(Math.round)} to ${a.map(Math.round)}`); ok(await page.evaluate(() => window.scrollY) === y0, `${tag}: ${stage} page stays put while dragging`);
    l0 = await label(); await h.focus(); await page.keyboard.press('ArrowUp'); await page.waitForTimeout(80); ok(await label() !== l0, `${tag}: ${stage} arrow key moves handle ${id}`); await page.keyboard.press('ArrowDown');
  };
  await lab(3, 'c2Stage', [18, 14]); await says('c2Say', 'ch2.say.start', 'ch2 start'); for (let k = 0; k < 3; k++) await click('c2Next'); await is('c2N', '4', 'ch2 four tiles'); await says('c2Say', 'ch2.say.ring', 'ch2 four round a point'); await is('c2Sum', '360', 'ch2 sum');
  ok((await text('c2Ang')).match(/\d+/g).reduce((a, b) => a + Number(b), 0) === 360, `${tag}: ch2 shown angles add up`); await click('c2Fill'); await says('c2Say', 'ch2.say.fill', 'ch2 floor');
  await pick('c2s', 'dart'); await says('c2Say', 'ch2.say.dent', 'ch2 dented'); await pick('c2s', 'trap'); await see('c2Stage'); await page.waitForTimeout(150); const n0 = await text('c2N');
  { const p = await page.evaluate(() => { const r = document.getElementById('c2Cv').getBoundingClientRect(), s = Math.min(r.width, r.height) / 3.4; return [r.left + r.width / 2, r.top + r.height / 2 + 0.5 * s]; }); await page.mouse.click(p[0], p[1]); ok(n0 === '1' && await text('c2N') === '2', `${tag}: ch2 tap on a side adds a tile`); }
  await page.locator('#c2Stage .hd').nth(0).focus(); for (let k = 0; k < 14; k++) await page.keyboard.press('Shift+ArrowRight'); await says('c2Say', 'ch2.say.bad', 'ch2 crossed'); ok(await page.evaluate(() => document.getElementById('c2Fill').disabled), `${tag}: ch2 nothing to lay when crossed`); await pick('c2s', 'odd'); await click('c2Fill');
  /* ch4 */
  await says('c4Say', 'ch4.say.flat', 'ch4 square'); await lab(0, 'c4Stage', [10, 22]); await click('c4Fish'); await says('c4Say', 'ch4.say.slide', 'ch4 fish'); await is('c4A', '1.00', 'ch4 area');
  for (const [r, d] of [['half', '2'], ['quarter', '4']]) { await pick('c4r', r); await says('c4Say', 'ch4.say.' + r, 'ch4 ' + r); await is('c4D', d, 'ch4 directions ' + r); await is('c4A', '1.00', 'ch4 area ' + r); await lab(1, 'c4Stage', [8, 12]); }
  await pick('c4r', 'slide'); await click('c4Flat'); await page.locator('#c4Stage .hd').nth(0).focus(); for (let k = 0; k < 7; k++) await page.keyboard.press('Shift+ArrowRight'); for (let k = 0; k < 2; k++) await page.keyboard.press('Shift+ArrowUp'); await page.locator('#c4Stage .hd').nth(1).focus(); for (let k = 0; k < 7; k++) await page.keyboard.press('Shift+ArrowLeft'); await page.keyboard.press('Shift+ArrowUp'); await says('c4Say', 'ch4.say.bad', 'ch4 crossed'); await is('c4A', '–', 'ch4 no area when crossed'); await click('c4Fish');
  /* ch5 */
  const ink = () => page.evaluate(() => { const c = document.getElementById('c5Cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 3; k < d.length; k += 4) if (d[k] > 100) n++; return n; });
  await see('c5Cv'); await page.waitForTimeout(150); const i0 = await ink(); { const b = await page.locator('#c5Cv').boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 25, y - 20, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(120); const i1 = await ink(); ok(i1 > i0 * 1.1, `${tag}: ch5 mouse draws ${i0} ${i1}`);
    await click('c5Clear'); await page.waitForTimeout(80); const cdp = await page.context().newCDPSession(page); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let k = 1; k <= 5; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - 6 * k, y: y - 5 * k }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(120); const i2 = await ink(); ok(i2 > 1500, `${tag}: ch5 touch draws ${i2}`);
    await click('c5Clear'); await page.focus('#c5Cv'); await page.keyboard.press('Space'); for (let k = 0; k < 6; k++) await page.keyboard.press('ArrowRight'); await page.keyboard.press('Space'); await page.waitForTimeout(120); ok(await ink() > 1500 && !(await page.evaluate(() => document.getElementById('c5Undo').disabled)), `${tag}: ch5 keyboard draws`); await click('c5Demo'); }
  for (const g of ['p1', 'p2', 'pm', 'pg', 'cm', 'pmm', 'pmg', 'pgg', 'cmm', 'p4', 'p4m', 'p4g', 'p3', 'p3m1', 'p31m', 'p6', 'p6m']) { await page.selectOption('#c5G', g); await says('c5Say', 'ch5.say.' + g, 'ch5 ' + g); }
  await is('c5T', '1/6', 'ch5 p6m'); await is('c5N', '12', 'ch5 copies in p6m'); await tap('#c5M'); await click('c5Next'); await is('c5Say', 'p1', 'ch5 next goes round'); await page.selectOption('#c5G', 'p4g');
  /* ch7, ch9 */
  await set('c7N', 0); await says('c7Say', 'ch7.say.start', 'ch7 start'); await is('c7B', '0', 'ch7 none wide'); await set('c7N', 7); await is('c7A', '2,330', 'ch7 thin'); await is('c7B', '3,770', 'ch7 wide'); await is('c7R', '1.6180', 'ch7 ratio'); await tap('#c7Z'); await page.waitForTimeout(80); await tap('#c7Z'); await set('c7N', 4);
  for (const [n, a, m] of [[0, '4', '1'], [1, '25', '3'], [2, '169', '22'], [3, '1,156', '147']]) { await set('c9N', n); await is('c9V0', a, 'ch9 hats'); await is('c9V1', m, 'ch9 mirror images'); }
  await pick('c9m', 'shift'); await says('c9Say', 'ch9.say.ready', 'ch9 ready'); await click('c9Next'); await is('c9V1', '88 / 169', 'ch9 best shift first'); await says('c9Say', 'ch9.say.shift', 'ch9 shift'); await pick('c9m', 'bend'); for (const [v, k] of [[30, 'turtle'], [45, 'one'], [60, 'hat'], [72, 'bend']]) { await set('c9A', v); await says('c9Say', 'ch9.say.' + k, 'ch9 ' + k); }
  await set('c9A', 60); await pick('c9m', 'grow'); await set('c9N', 2);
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
