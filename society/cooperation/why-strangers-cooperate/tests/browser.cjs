'use strict';
// Browser smoke test for "Why Strangers Cooperate".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node society/cooperation/why-strangers-cooperate/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18983) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/society/cooperation/why-strangers-cooperate/';
const PORT = Number(process.env.ESSAY_PORT || 18983);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 400000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, motion) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: motion || 'no-preference' });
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

  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}"`); };
  const check = (id, on) => page.evaluate(([id, on]) => { const e = document.getElementById(id); e.checked = on; e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, on]);

  const first = id => page.evaluate(id => { const e = document.querySelector('#' + id + ' li'); return e.className + ' ' + e.textContent; }, id);
  const press = async (id, list, re, m) => { await click(id); const v = await first(list); ok(re.test(v), `${tag}: ${m}: "${v}"`); };
  const zh = tag.startsWith('zh');

  ok(/tft/.test(await first('c3R')), `${tag}: ch3 tit for tat first`); await press('c3Gra', 'c3R', /Tideman.*514\.1/, 'ch3 without Graaskamp'); await press('c3Dow', 'c3R', /Nydegger.*509\.3/, 'ch3 without Downing'); await press('c3Both', 'c3R', /Nydegger/, 'ch3 without both');
  await page.evaluate(() => { document.querySelectorAll('#c3R input').forEach(() => { const e = document.querySelector('#c3R input:checked'); if (e) e.click(); }); }); ok((await text('c3Say')).length > 4, `${tag}: ch3 empty field`); await click('c3All'); ok(/tft/.test(await first('c3R')), `${tag}: ch3 back`);

  ok((zh ? /宽容版/ : /Generous tit/).test(await first('c4R')), `${tag}: ch4 winner without errors`); await set('c4E', 0.01); ok((zh ? /两次/ : /two tats/).test(await first('c4R')), `${tag}: ch4 winner at 1%`);
  await press('c4Hard', 'c4R', /tft/, 'ch4 tough field'); await press('c4Soft', 'c4R', zh ? /永远背叛/ : /Always defect/, 'ch4 soft field'); await click('c4All'); await set('c4E', 0);
  for (const [q, v] of [['q0', 'c'], ['q1', 'c'], ['q2', 's'], ['q3', 'c'], ['q4', 's']]) await page.selectOption('#c4' + q, v, { force: true, timeout: 3000 }).catch(() => page.evaluate(([q, v]) => { const e = document.getElementById('c4' + q); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [q, v]));
  await has('c4Say', zh ? '排第 1' : 'ranks 1 of', 'ch4 own strategy');

  await has('c5N', '25%', 'ch5 condition'); await has('c5H', '1%', 'ch5 act only'); await pick('rule', 'why'); await has('c5H', '96%', 'ch5 look at the reason'); await set('c5Q', 0.1); await has('c5H', '1%', 'ch5 word does not travel');
  await has('c6A', '8.6', 'ch6 first'); await has('c6B', '1.8', 'ch6 last'); await set('c6F', 0); await set('c6M', 1); await has('c6B', '14.0', 'ch6 full matching');
  await has('c7T', '44%', 'ch7 line'); await has('c7S', '219 / 225', 'ch7 short game'); await pick('len', '50'); await has('c7S', '1,478 / 1,030', 'ch7 long game'); await set('c7A', 0.1); await has('c7Say', zh ? '还在挨罚' : 'still being fined', 'ch7 givers still fined'); await set('c7A', 0.4); await has('c7S', '−', 'ch7 fines on givers'); await set('c7A', 0); await set('c7H', 1); await has('c7T', zh ? '做不到' : 'out of reach', 'ch7 weak fines');
  await has('c8Q', '67%', 'ch8 checking'); await has('c8S', '0', 'ch8 collapse'); await set('c8R', 0.8); await set('c8F', 60); await has('c8Q', '50%', 'ch8 fast growth'); await set('c8R', 0.4); await set('c8F', 30); await set('c8P', 0.7); await has('c8S', '49', 'ch8 safe'); await set('c8F', 15); await has('c8Q', zh ? '做不到' : 'out of reach', 'ch8 half the fine');
  // every canvas must have drawn something once it is on screen
  for (const id of ['c5Cv', 'c6Cv', 'c7Cv', 'c7Cw', 'c8Cv']) { const drawn = await page.evaluate(async id => { const e = document.getElementById(id); e.scrollIntoView({ block: 'center', behavior: 'instant' }); for (let k = 0; k < 50; k++) { const b = e.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0 && e.width > 1) { const d = e.getContext('2d').getImageData(0, 0, e.width, e.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; } await new Promise(r => setTimeout(r, 100)); } return false; }, id); ok(drawn, `${tag}: ${id} never drew`); }
}

async function sweep(page, tag, lang) {
  await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, figure.lab select, figure.lab summary, label.chk, .rank.tick .row').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    document.querySelectorAll('figure.dia svg').forEach(svg => { const T = [...svg.querySelectorAll('text')].filter(e => e.textContent.trim()), v = svg.getBoundingClientRect();
      T.forEach((e, i) => { const a = e.getBoundingClientRect(); if (a.left < v.left - 1 || a.right > v.right + 1) out.clash.push('out of drawing: ' + e.textContent);
        T.slice(i + 1).forEach(o => { const b = o.getBoundingClientRect(); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4) out.clash.push(e.textContent + ' × ' + o.textContent); }); }); });
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.clash.length === 0, `${tag}: diagram labels ${r.clash.join(' | ')}`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, motion);
      ok(await page.evaluate(() => document.title.length > 5 && !!document.getElementById('c8Cv')), `${tag}: serves this page`);
      await sweep(page, tag, lang);
      if (process.env.SHOT_DIR) for (const [i, el] of (await page.$$('figure.lab, figure.dia, header, #ch9, #ch11')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(700); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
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
