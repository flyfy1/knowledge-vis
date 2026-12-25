'use strict';
// Browser test for "How Does Braille Work?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node language/writing/how-braille-works/tests/browser.cjs [--sweep]
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19106) and closes it at the end; stops if the port is in use.
// SHOTS=<dir> saves screenshots of every figure in several states. --sweep also runs the site's canvas sweep (this page has no canvas).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..'), REL = '/language/writing/how-braille-works/';
const PORT = Number(process.env.ESSAY_PORT || 19106), SHOTS = process.env.SHOTS, SWEEP = process.argv.includes('--sweep');
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 900000);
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
  await page.goto(base + REL); await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  page.__errors = errors; page.__ctx = ctx; page.__all = width === 1280; return page;
}

async function drive(page, tag, lang, shot) {
  const zh = lang === 'zh', click = id => page.evaluate(i => document.getElementById(i).click(), id);
  const set = (id, v) => page.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const pick = (name, v) => page.evaluate(([a, x]) => { const e = document.querySelector(`input[name="${a}"][value="${x}"]`); if (!e.disabled) e.click(); }, [name, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id), names = sel => page.$$eval(sel + ' [data-cell]', L => L.map(e => e.getAttribute('aria-label')).join(' | '));
  const is = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: "${v}" should contain "${s}"`); };
  const clean = async (id, m) => { const v = await text(id); ok(v.trim() && !/[{}]|NaN|undefined|null|Infinity|ch\d\.|\bd\.[a-z]/.test(v), `${tag}: ${m}: "${v}"`); };
  await is('c2A', '12', 'ch2 pattern'); await is('c2C', zh ? '字母 f' : 'the letter f', 'ch2 f'); await is('c2Say', zh ? '点位 1、2、4' : 'dots 1, 2, 4', 'ch2 words');
  await click('c2Clear'); await clean('c2Say', 'ch2 blank'); await is('c2A', '1', 'ch2 blank'); const seen = new Set();
  for (let i = 0; i < (page.__all ? 64 : 9); i++) { seen.add(await text('c2Say')); await clean('c2Say', 'ch2 ' + i); await click('c2Next'); } ok(seen.size === (page.__all ? 64 : 9), `${tag}: ch2 has ${seen.size} different sentences`);
  await click('c2All'); await is('c2A', '64', 'ch2 full'); await shot('all');
  for (const x of [[0, 0], [1, 0], [1, 1], [0, 1]]) { for (const l of 'abcdefghij') { await page.evaluate(([a, b]) => { for (const [i, v] of [['c3d3', a], ['c3d6', b]]) { const e = document.getElementById(i); if (e.checked !== !!v) e.click(); } }, x); await pick('c3l', l); await clean('c3Say', 'ch3 ' + l + x); } }
  await is('c3A', 'w', 'ch3 j+6'); await shot('six'); ok((await names('#c3Cells')).endsWith(zh ? '点位 2、4、5、6' : 'dots 2, 4, 5, 6'), `${tag}: ch3 names`);
  await is('c6A', '573', 'ch6 start'); await page.evaluate(() => document.getElementById('c6S').click()); await is('c6A', '428', 'ch6 short'); const s6 = await text('c6Say'); await set('c6C', 900); await set('c6C', 800); ok(await text('c6Say') === s6, `${tag}: ch6 sentence waits while the slider moves`); await page.waitForTimeout(700); ok(await text('c6Say') !== s6, `${tag}: ch6 sentence follows`); await clean('c6Say', 'ch6 few'); await is('c6A', '191', 'ch6 fewer'); ok(/800/.test(await page.getAttribute('#c6C', 'aria-valuetext')), `${tag}: slider value in words`); ok((await page.$$eval('output', L => L.every(e => e.getAttribute('aria-hidden') === 'true'))), `${tag}: slider values are not announced twice`); await page.waitForFunction(() => [...document.querySelectorAll('.say')].every(e => e.getAttribute('aria-live') === 'polite'), null, { timeout: 2000 }).catch(() => {}); ok((await page.$$eval('.say', L => L.map(e => e.getAttribute('aria-live')))).join() === Array(5).fill('polite').join(), `${tag}: live sentences`); await pick('c6w', '20'); await set('c6C', 3000); await set('c6P', 800); await page.waitForTimeout(700); await clean('c6Say', 'ch6 many'); await shot('many');
  await is('c7A', '37', 'ch7'); await is('c7B', '21', 'ch7'); for (const [v, a, b] of [['story', 30, 24], ['child', 36, 17], ['you', 33, 18], ['braille', 7, 3], ['friend', 6, 2], ['today', 5, 2], ['people', 6, 1]]) { await pick('c7i', v); await is('c7A', String(a), 'ch7 ' + v); await is('c7B', String(b), 'ch7 ' + v); ok(await page.evaluate(() => document.querySelectorAll('#c7L [data-cell]').length) === b, `${tag}: ch7 ${v} draws every cell it counts`); await clean('c7Say', 'ch7 ' + v); }
  await pick('c7i', 'child'); await shot('child'); for (const k of ['w', 'g', 's']) await click('c7' + k); await is('c7B', '36', 'ch7 none'); await clean('c7Say', 'ch7 none'); for (const k of ['w', 'g', 's']) await click('c7' + k);
  await is('c8B', '25', 'ch8 shi4 and the neutral tone'); await pick('c8m', 'full'); await is('c8B', '23', 'ch8 shi4 alone'); await pick('c8m', 'rule'); ok((await names('#c8Cells')) === (zh ? '点位 1、5、6' : 'dots 1, 5, 6'), `${tag}: ch8 names`); await pick('c8m', 'none'); await is('c8B', '47', 'ch8 shi, no tones'); await is('c8C', '397', 'ch8 forms'); await shot('none');
  for (const s of 'shi qi shu da ji yi wu zhong zhe le hua ma'.split(' ')) for (const m of ['full', 'rule', 'none']) for (const k of (page.__all ? [1, 2, 3, 4, 0] : [4, 0])) { await pick('c8s', s); await pick('c8m', m); await pick('c8t', String(k)); await clean('c8Say', `ch8 ${s}${k} ${m}`); }
}
async function keyboard(page, tag) { // reach and work every lab with Tab, Space and the arrow keys only
  const act = () => page.evaluate(() => { const e = document.activeElement; return { id: e.id, name: e.name || '', lab: (e.closest('figure.lab') || {}).id || '', acc: (e.getAttribute('aria-label') || e.textContent || (e.labels && e.labels[0] && e.labels[0].textContent) || '').trim() }; });
  await page.focus('#c2d1'); const reached = new Set(); let a = await act(), nameless = [];
  await page.keyboard.press('Space'); ok(await page.evaluate(() => document.getElementById('c2d1').getAttribute('aria-pressed')) !== null, tag + ': dot button state');
  const before = await page.textContent('#c2Say'); await page.keyboard.press('Space'); ok(before !== await page.textContent('#c2Say'), tag + ': Space changes the cell');
  for (let i = 0; i < 160; i++) { if (a.lab) { reached.add(a.lab + ':' + (a.name || a.id)); if (!a.acc) nameless.push(a.id || a.name); } if (a.name === 'c8m') break; await page.keyboard.press('Tab'); a = await act(); }
  for (const w of ['lab2:c2d1', 'lab2:c2d6', 'lab2:c2Next', 'lab3:c3l', 'lab3:c3d3', 'lab3:c3d6', 'lab6:c6P', 'lab6:c6C', 'lab6:c6w', 'lab6:c6S', 'lab7:c7i', 'lab7:c7w', 'lab7:c7g', 'lab7:c7s', 'lab8:c8s', 'lab8:c8t', 'lab8:c8m']) ok(reached.has(w), `${tag}: Tab never reached ${w}`);
  { await page.focus('#c6P'); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab'); const bare = []; for (const id of ['c3d3', 'c3d6', 'c6P', 'c6C', 'c6S', 'c7w', 'c7g', 'c7s']) { await page.focus('#' + id); if (!await page.evaluate(i => { const s = getComputedStyle(document.getElementById(i)); return s.outlineStyle === 'solid' && parseFloat(s.outlineWidth) >= 2; }, id)) bare.push(id); } ok(!bare.length, `${tag}: no focus ring on ${bare.join()}`); await page.focus('input[name="c8m"]:checked'); }
  ok(!nameless.length, `${tag}: controls without a name ${nameless.join()}`);
  const s0 = await page.textContent('#c8Say'); await page.keyboard.press('ArrowRight'); ok(s0 !== await page.textContent('#c8Say'), tag + ': arrow keys change the way of writing');
}
async function check(page, tag, lang) {
  const h = await page.evaluate(() => document.body.scrollHeight); for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(20); }
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], svg: [], ctl: [], cell: [], raw: [] }, W = window.innerWidth;
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk, details.txt summary').forEach(e => { const b = e.getBoundingClientRect(); if (b.height && b.height < 47.5) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('.ctl label, .seg, .read div, .six, .cells, .grp, .zhg li, .rows li, .segs li, .alpha td, .alpha th').forEach(e => { const p = e.getBoundingClientRect(); [...e.children].forEach(k => { const b = k.getBoundingClientRect(); if (b.width && (b.left < p.left - 1.5 || b.right > p.right + 1.5) && getComputedStyle(k).opacity !== '0') out.ctl.push(k.textContent.slice(0, 24)); }); });
    document.querySelectorAll('[data-cell]').forEach(e => { if (e.getBoundingClientRect().width > 90) out.cell.push('too wide ' + e.closest('figure').id); const a = (e.getAttribute('aria-label') || '').replace(/\D/g, ''), t = e.querySelector('.dn').textContent.replace(/\D/g, ''); if (a !== e.dataset.cell || t !== e.dataset.cell || e.getAttribute('role') !== 'img') out.cell.push(e.dataset.cell); });
    document.querySelectorAll('figure.dia svg[role=img]').forEach(s => {
      const o = s.getBoundingClientRect(), id = s.closest('figure').id, T = [...s.querySelectorAll('text')].map(t => [t.textContent, t.getBoundingClientRect()]);
      if ((s.getAttribute('aria-label') || '').length < 40) out.svg.push(id + ' has no full description');
      T.forEach(([x, b], i) => { if (!x.trim()) out.svg.push(id + ' empty label'); if (b.left < o.left - 0.5 || b.right > o.right + 0.5 || b.top < o.top - 1 || b.bottom > o.bottom + 1) out.svg.push(`${id} "${x}" outside`); const px = 14 * o.width / 360; if (px < 11) out.svg.push(`${id} label ${px.toFixed(1)} px`); T.slice(i + 1).forEach(([y, c]) => { if (b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 3 && c.top < b.bottom - 3) out.svg.push(`${id} "${x}" × "${y}"`); }); });
      if (o.left < -1 || o.right > W + 1) out.svg.push(id + ' outside the page');
    });
    const txt = document.body.innerText; out.dia = document.querySelectorAll('figure.dia').length; out.raw = (txt.match(/\b(ch\d+|dg|u|d)\.[a-z0-9]+\.[a-z0-9.]+\b|\{\w+\}/g) || []).slice(0, 5); if (/&#x|&amp;/.test(txt)) out.raw.push('raw entity');
    const c = document.body.cloneNode(true); c.querySelectorAll('[lang="zh-CN"], script, style').forEach(e => e.remove()); out.cjk = ((c.querySelector('main') || c).textContent.match(/[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]+/g) || []).filter(s => !['う', '中'].includes(s)).slice(0, 5); return out;
  });
  ok(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`); ok(r.dia === 14, `${tag}: ${r.dia} figures`);
  for (const k of ['empty', 'small', 'svg', 'ctl', 'cell', 'raw']) ok(r[k].length === 0, `${tag}: ${k}: ${r[k].slice(0, 8).join(' | ')}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}
(async () => {
  const srv = await serve(PORT), base = `http://127.0.0.1:${PORT}`; let sweepCode = 0;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const f of ['index.html', 'app.js', 'models.js', 'data.js']) ok(await get(base + REL + f) === fs.readFileSync(path.join(DIR, f), 'utf8'), `port ${PORT} serves another ${f}`);
    if (fails.length) throw new Error(fails.join());
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [320, 'en', true], [390, 'zh', true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, page = await open(browser, base, w, lang, reduced), shots = SHOTS && !reduced && w !== 390;
      await check(page, tag, lang);
      const hide = () => page.evaluate(() => document.querySelectorAll('body *').forEach(x => { if (getComputedStyle(x).position === 'fixed') x.style.setProperty('visibility', 'hidden', 'important'); }));
      if (shots) { await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${SHOTS}/${lang}-${w}-top.png` }); await hide(); for (const h of await page.$$('figure.lab, figure.dia')) await h.screenshot({ path: `${SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      const LAB = { all: 'lab2', six: 'lab3', many: 'lab6', child: 'lab7', none: 'lab8' };
      await keyboard(page, tag); await page.reload(); await page.waitForFunction(() => window.__essayReady === true); if (shots) await hide();
      await drive(page, tag, lang, async s => { if (shots) await (await page.$('#' + LAB[s])).screenshot({ path: `${SHOTS}/${lang}-${w}-${LAB[s]}-${s}.png` }); });
      await check(page, tag + ' after use', lang);
      await page.evaluate(() => document.querySelector('#langToggle button[data-lang="' + (document.documentElement.lang === 'en' ? 'zh' : 'en') + '"]').click()); await check(page, tag + ' switched', lang === 'en' ? 'zh' : 'en');
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`); await page.__ctx.close();
    }
    await browser.close();
    if (SWEEP) sweepCode = await new Promise(r => spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('close', r));
  } finally { await browser.close().catch(() => {}); srv.close(); clearTimeout(guard); }
  if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
  console.log(`${checks - fails.length}/${checks} browser checks passed`); if (SWEEP) console.log(`canvas sweep exit code ${sweepCode}`);
  process.exit(fails.length || sweepCode ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
