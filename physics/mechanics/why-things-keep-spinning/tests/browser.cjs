'use strict';
// Browser smoke test for "Torque, Moment of Inertia and Angular Momentum Explained".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node physics/mechanics/why-things-keep-spinning/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19056) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/physics/mechanics/why-things-keep-spinning/';
const PORT = Number(process.env.ESSAY_PORT || 19056);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 240000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: width === 390 && lang === 'en' ? 'no-preference' : 'reduce' });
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

// scroll to an element, then poll (up to 5 s) until it is in view and every canvas in it has drawn something
async function show(page, id) {
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
  await page.waitForFunction(id => { const g = document.getElementById(id), b = g.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return false; const p = window.__lastTop; window.__lastTop = b.top; return p === b.top; }, id, { timeout: 5000, polling: 120 });
  const n = await page.evaluate(id => document.querySelectorAll('#' + id + ' canvas').length, id);
  for (let k = 0; k < n; k++) {
    await page.evaluate(([id, k]) => document.querySelectorAll('#' + id + ' canvas')[k].scrollIntoView({ block: 'center' }), [id, k]);
    await page.waitForFunction(([id, k]) => { const c = document.querySelectorAll('#' + id + ' canvas')[k], b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || c.width < 50) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, [id, k], { timeout: 5000, polling: 100 });
  }
}
async function scrollAll(page, tag) {
  for (const id of await page.$$eval('figure.lab, figure.dia', es => es.map(e => e.id))) { let good = true; try { await show(page, id); } catch (e) { good = false; } ok(good, `${tag}: ${id} in view and drawn`); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const is = async (id, v, m) => { const x = await text(id); ok(x.startsWith(v), `${tag}: ${m}: ${x}`); };
  const check = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.checked = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
  const has = async (id, re, m) => { const x = await text(id); ok(re.test(x), `${tag}: ${m}: ${x}`); };
  const press = async sel => { await page.click(sel); if (/Go$/.test(sel)) await show(page, 'lab' + sel.match(/\d+/)[0]); }   // clicking may scroll the picture off screen, where a lab rightly waits;
  const times = () => page.evaluate(() => JSON.stringify(window.__spinTimes())), wait = (id, re) => page.waitForFunction(([id, src]) => new RegExp(src, 'i').test(document.getElementById(id).textContent), [id, re.source], { timeout: 20000 });
  const live = tag.startsWith('en@390');
  await has('c3Say', /什么都没动|Nothing moves/, 'ch3 waits'); await set('c3R', 12); await has('c3Say', /什么都没动|Nothing moves/, 'ch3 slider alone does not start it'); await set('c3R', 36); const L0 = await text('c3L'); ok(/^9\.39/.test(L0), `${tag}: ch3 starts with 1.49 × 2π: ${L0}`);
  await show(page, 'lab3'); await press('#c3Go'); await set('c3R', 12);
  if (live) await page.waitForFunction(() => parseFloat(document.getElementById('c3W').textContent.replace(/[^\d.]/g, '')) > 2.1, null, { timeout: 15000 });
  await has('c3W', /2\.1/, 'ch3 spins up'); ok(await text('c3L') === L0, `${tag}: ch3 angular momentum kept`); await has('c3Say', /角动量没有变|angular momentum/i, 'ch3 in'); await press('#c3Drop'); await has('c3W', /2\.1/, 'ch3 dropping changes nothing'); ok(await text('c3L') === L0, `${tag}: ch3 total kept after the drop`); await press('#c3Re');
  await is('c4F', '0.180', 'ch4 ring'); await pick('c4s', 'disc'); await is('c4F', '0.090', 'ch4 disc'); await set('c4K', 1); await has('c4Say', /%/, 'ch4 few beads'); await set('c4K', 12); await pick('c4s', 'rod'); await is('c4F', '0.060', 'ch4 rod'); await show(page, 'lab4'); await press('#c4Go'); await page.waitForFunction(() => { const s = window.__spinTimes().find(q => q[0] === 'c4Cv'); return !s[1] && document.getElementById('c4W').textContent.match(/[1-9]/); }, null, { timeout: 20000 });
  await set('c5K', 0.5); await show(page, 'lab5'); await press('#c5Go'); await wait('c5Say', /同时到|same time|together|tie/i); ok(await text('c5T1') === await text('c5T4'), `${tag}: ch5 tie with the disc`); await has('c5T3', /3\.06/, 'ch5 ring time'); await has('c5T0', /2\.56/, 'ch5 ball time'); for (const [k, re] of [[0, /k = 0/], [0.2, /第一名|wins/i], [1, /并列|last/i], [0.8, /输给|loses|behind|beat/i]]) { await set('c5K', k); await press('#c5Go'); await wait('c5Say', re); }
  await has('c6Say', /什么都没动|Nothing moves/, 'ch6 waits'); await show(page, 'lab6'); await press('#c6Go'); await wait('c6Say', /逆时针|anticlockwise|counter-?clockwise/i); await pick('c6d', 'cw'); await press('#c6Go'); await wait('c6Say', /顺时针|(^|[^i-])clockwise/i); await pick('c6r', 'push'); await press('#c6Go'); await wait('c6Say', /不点头|without nodding|does not nod|no nod/i); await pick('c6r', 'rest'); await pick('c6d', 'ccw'); for (const [w, re] of [[3, /倒了|It fell/], [0, /完全不转|no spin|without spin|not spinning/i]]) { await set('c6W', w); await press('#c6Go'); await wait('c6Say', re); } await set('c6W', 20);
  await show(page, 'lab8'); await press('#c8Go'); await page.waitForFunction(() => !document.getElementById('c8Go').disabled && /^90/.test(document.getElementById('c8Fo').textContent), null, { timeout: 20000 }); await is('c8L', '0.000', 'ch8 zero'); await press('#c8Go'); await page.waitForFunction(() => !document.getElementById('c8Go').disabled && /^180/.test(document.getElementById('c8Fo').textContent), null, { timeout: 20000 }); await has('c8Say', /脚朝下了|feet are down|Feet down/i, 'ch8 done'); await check('c8B', true); await set('c8T', 60); await has('c8Fo', /^210/, 'ch8 same legs: equal and opposite'); await press('#c8Re');
  const v0 = await text('c11Say'); await set('c11Q', 1.7); await set('c11L', 1.4); ok(await text('c11Say') !== v0 && /1\.7%/.test(await text('c11Say')), `${tag}: ch11 fit ${await text('c11Say')}`); await set('c11Q', 4); await has('c11Say', /太陡|Too steep/i, 'ch11 high'); await pick('c11v', 'whole'); await has('c11Say', /五十分之一|fiftieth/, 'ch11 whole'); await pick('c11v', 'steps');
  await show(page, 'lab6'); const t0 = await times(); await page.waitForTimeout(700); ok(await times() === t0, `${tag}: nothing runs without a press`);
  await press('#c6Re'); await press('#c6Go');
  if (live) { // off screen it stops, and coming back does not jump
    await page.waitForFunction(() => window.__spinTimes().find(q => q[0] === 'c6Cv')[2] > .1); await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForFunction(() => { const b = document.getElementById('c6Cv').getBoundingClientRect(); return b.top > innerHeight + 200; }); await page.waitForTimeout(300);
    const a = await times(); await page.waitForTimeout(1500); const b = await times(); ok(a === b, `${tag}: lab 4 stops off screen`); await show(page, 'lab6'); const c = JSON.parse(await times()).find(q => q[0] === 'c6Cv')[2] - JSON.parse(a).find(q => q[0] === 'c6Cv')[2]; ok(c < 1.2, `${tag}: no jump on return: ${c}`);
  } else { const a = await times(), r = await text('c6P'); await page.waitForTimeout(700); ok(a === await times() && r === await text('c6P'), `${tag}: reduced motion shows the end state and stays still`); }
  await press('#c6Re');
}

async function sweep(page, tag, lang) {
  await scrollAll(page, tag);
  const r = await page.evaluate(() => {
    const out = { textHit: [], tiny: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    document.querySelectorAll('figure.dia').forEach(g => { const vb = g.querySelector('svg').getBoundingClientRect(), T = [...g.querySelectorAll('svg text')].map(e => ({ s: e.textContent, b: e.getBoundingClientRect(), f: parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 }));
      T.forEach((a, i) => { if (a.f < 11) out.tiny.push(a.s + ':' + a.f.toFixed(1)); if (a.b.left < vb.left - 1 || a.b.right > vb.right + 1) out.svgOut.push(g.id + ':' + a.s); T.slice(i + 1).forEach(c => { if (Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left) > 1 && Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top) > 3) out.textHit.push(g.id + ':' + a.s + '/' + c.s); }); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.textHit.length === 0, `${tag}: diagram labels collide ${r.textHit.join(' ; ')}`);
  ok(r.tiny.length === 0, `${tag}: diagram text under 11px ${r.tiny.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  { const own = await (await fetch(base + REL + 'models.js')).text(); if (own !== fs.readFileSync(path.join(__dirname, '..', 'models.js'), 'utf8')) throw new Error('port ' + PORT + ' serves other files'); }
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en']]) {
      const tag = `${lang}@${w}`;
      const page = await open(browser, base, w, lang);
      await sweep(page, tag, lang);
      await drive(page, tag);
      await scrollAll(page, tag);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      if (process.env.SHOTS) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await show(page, await h.getAttribute('id')); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      if (process.env.SHOTS && w === 320) {
        const go = async (id, name) => { await show(page, id); await (await page.$('#' + id)).screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${id}-${name}.png` }); };
        const put = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
        await put('c3R', 36); await page.click('#c3Re'); await page.click('#c3Go'); await put('c3R', 12); await go('lab3', 'in'); await page.click('#c3Drop'); await go('lab3', 'drop'); await page.click('#c4Go'); await go('lab4', 'end'); await page.click('#c5Go'); await go('lab5', 'end'); await page.click('#c6Go'); await go('lab6', 'run'); await page.click('#c8Go'); await go('lab8', 'cycle'); await put('c11Q', 1.7); await put('c11L', 1.4); await go('lab11', 'fit'); await page.click('input[name="c11v"][value="whole"]'); await go('lab11', 'whole');
      }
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
