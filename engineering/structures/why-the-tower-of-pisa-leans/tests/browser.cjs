'use strict';
// Browser test for "Why Does the Leaning Tower of Pisa Lean?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node engineering/structures/why-the-tower-of-pisa-leans/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19110) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots. --sweep also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const REL = '/engineering/structures/why-the-tower-of-pisa-leans/';
const PORT = Number(process.env.ESSAY_PORT || 19110), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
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
  for (const id of ['c3Cv', 'c4Cv', 'c5Cv', 'c6Cv', 'c8Cv']) {
    await see(id); const drawn = await page.waitForFunction(i => { const c = document.getElementById(i); if (!(Number(c.dataset.drawn) > 0) || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} never drew`);
  }
  const off = id => page.evaluate(i => document.getElementById(i).disabled, id), shot = async (id, name) => { if (!SHOTS || !/^(zh|en)@320$/.test(tag)) return; await page.evaluate(() => document.querySelectorAll('body *').forEach(x => { if (getComputedStyle(x).position === 'fixed') x.style.setProperty('visibility', 'hidden', 'important'); })); await see(id); await page.waitForTimeout(200); const h = await page.$('#' + id); await h.screenshot({ path: `${SHOTS}/${tag.replace('@', '-')}-${id}-${name}.png` }); };
  /* ch3 */
  await says('c3Say', 'ch3.say.wait', 'ch3 starts at the first pause'); await is('c3N', '4 / 8', 'ch3 start'); await click('c3Up'); await says('c3Say', 'ch3.say.gone', 'ch3 fails'); ok(await off('c3Up'), `${tag}: ch3 no building after failure`); await shot('lab3', 'gone'); await click('c3Real'); await says('c3Say', 'ch3.say.done', 'ch3 real dates'); await is('c3Y', '1370', 'ch3 year'); await shot('lab3', 'real');
  await click('c3Half'); await says('c3Say', 'ch3.say.gone', 'ch3 one pause'); await shot('lab3', 'half'); await click('c3Non'); await says('c3Say', 'ch3.say.gone', 'ch3 no pause'); await click('c3Zero'); await says('c3Say', 'ch3.say.start', 'ch3 empty'); await click('c3Up'); await says('c3Say', 'ch3.say.ok', 'ch3 first part'); for (let k = 0; k < 3; k++) await click('c3Up'); await click('c3Wait'); await says('c3Say', 'ch3.say.ok', 'ch3 after waiting');
  /* ch4 */
  await says('c4Say', 'ch4.say.bent', 'ch4 start'); await is('c4H', '3.9', 'ch4 bell chamber'); await click('c4F'); await says('c4Say', 'ch4.say.line', 'ch4 straight'); await shot('lab4', 'line'); await click('c4F'); await set('c4B', 0.5); await says('c4Say', 'ch4.say.back', 'ch4 back'); await shot('lab4', 'back'); await set('c4B', 1.6); await says('c4Say', 'ch4.say.plumb', 'ch4 plumb'); await set('c4B', 6); await set('c4C', 4); await shot('lab4', 'max'); await set('c4C', 1.6); await set('c4B', 5.5);
  /* ch5 */
  await says('c5Say', 'ch5.say.light', 'ch5 start'); await is('c5E', '2.2', 'ch5 offset'); await set('c5A', 1); await says('c5Say', 'ch5.say.both', 'ch5 small'); await set('c5A', 10); await says('c5Say', 'ch5.say.lift', 'ch5 lifts'); await shot('lab5', 'lift'); await set('c5A', 23.4); await says('c5Say', 'ch5.say.lift', 'ch5 just before'); await set('c5A', 23.5); await says('c5Say', 'ch5.say.fall', 'ch5 falls'); await set('c5A', 30); await shot('lab5', 'fall'); await set('c5A', 5.5);
  /* ch6 */
  await says('c6Say', 'ch6.say.grow', 'ch6 start'); await is('c6F', '1.12', 'ch6 ratio'); await set('c6S', 60); await says('c6Say', 'ch6.say.calm', 'ch6 low'); await shot('lab6', 'calm'); await set('c6S', 105); await says('c6Say', 'ch6.say.grow', 'ch6 at the limit'); await set('c6S', 106); await says('c6Say', 'ch6.say.run', 'ch6 past the limit'); await set('c6S', 130); await set('c6E', 1); await shot('lab6', 'run'); await set('c6S', 100); await set('c6E', 6); await says('c6Say', 'ch6.say.calm', 'ch6 stiff ground'); await set('c6S', 100); await set('c6E', 2.85);
  /* ch8 */
  await says('c8Say', 'ch8.say.start', 'ch8 start'); await click('c8Go'); await says('c8Say', 'ch8.say.far', 'ch8 far'); await set('c8X', 3); await click('c8Go'); await says('c8Say', 'ch8.say.wrong', 'ch8 wrong'); await shot('lab8', 'wrong'); await click('c8Go'); await click('c8Go'); await says('c8Say', 'ch8.say.lost', 'ch8 lost'); ok(await off('c8Go'), `${tag}: ch8 stops`); await click('c8Zero'); await set('c8X', 5); await click('c8Go'); await says('c8Say', 'ch8.say.zero', 'ch8 on the line'); await set('c8X', 8); await click('c8Go'); await says('c8Say', 'ch8.say.good', 'ch8 good'); for (let k = 0; k < 6; k++) await click('c8Go'); await says('c8Say', 'ch8.say.done', 'ch8 done'); await shot('lab8', 'done'); await click('c8Zero'); await set('c8X', 12);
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
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 11, `${tag}: ${r.dia} diagrams`);
  for (const k of ['empty', 'small', 'svg', 'ctl', 'raw']) ok(r[k].length === 0, `${tag}: ${k}: ${r[k].join(' | ')}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`;
  let sweepCode = 0;
  const browser = await chromium.launch();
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
