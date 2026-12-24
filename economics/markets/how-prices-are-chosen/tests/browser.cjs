'use strict';
// Browser test: zh and en at 1280, 390 and 320 px, plus reduced motion. Serves this clone itself on 127.0.0.1.
// NODE_PATH=~/fast/integ-life/integ-games/node_modules node economics/markets/how-prices-are-chosen/tests/browser.cjs
// ESSAY_PORT (default 19006). SHOTS=<dir> also saves a screenshot of every lab and diagram.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/economics/markets/how-prices-are-chosen/';
const PORT = Number(process.env.ESSAY_PORT || 19006), SHOTS = process.env.SHOTS;
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 420000);
const serve = () => new Promise((res, rej) => {
  const s = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  s.on('error', rej); s.listen(PORT, '127.0.0.1', () => res(s)); // a port held by someone else stops the test
});
async function open(browser, w, lang, reduced) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, serviceWorkers: 'block', reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(`http://127.0.0.1:${PORT}${REL}`); await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  return Object.assign(page, { errs: errors, cx: ctx });
}
const drawn = (page, id) => page.waitForFunction(id => { const c = document.getElementById(id), r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
async function layout(page, tag, lang) {
  const r = await page.evaluate(() => {
    const o = { over: document.documentElement.scrollWidth - innerWidth, out: [], small: [], empty: [], clip: [], svg: [] };
    document.querySelectorAll('main *, body *').forEach(e => { if (e.closest('defs') || e.closest('.page-provenance')) return; const b = e.getBoundingClientRect(); if (b.width && (b.left < -1 || b.right > innerWidth + 1) && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.seg input')) o.out.push(e.tagName + '.' + (e.className.baseVal || e.className || e.id)); });
    document.querySelectorAll('figure.lab input[type=range],figure.lab input[type=text],figure.lab button,.seg label,label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 47.5) o.small.push((e.id || e.textContent).slice(0, 20) + ':' + b.height); });
    document.querySelectorAll('.read b,.say,.ctl output').forEach(e => { if (!e.textContent.trim()) o.empty.push(e.id); });
    document.querySelectorAll('figure.lab label,figure.lab .read div,.rows div').forEach(e => { if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') o.clip.push((e.className || e.tagName) + ':' + e.textContent.trim().slice(0, 24)); });
    document.querySelectorAll('figure.dia svg').forEach(s => { const S = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].map(t => ({ s: t.textContent, b: t.getBoundingClientRect(), f: parseFloat(getComputedStyle(t).fontSize) * S.width / s.viewBox.baseVal.width }));
      const id = s.closest('figure').id; T.forEach((a, i) => { if (!a.s.trim()) o.svg.push(id + ' empty'); if (a.b.left < S.left - 1 || a.b.right > S.right + 1 || a.b.bottom > S.bottom + 1) o.svg.push(id + ' outside ' + a.s); if (innerWidth > 330 && a.f < 11) o.svg.push(id + ' small ' + a.f); if (innerWidth <= 330 && a.f < 10.3) o.svg.push(id + ' small ' + a.f.toFixed(1));
        T.slice(i + 1).forEach(b => { if (Math.min(a.b.right, b.b.right) - Math.max(a.b.left, b.b.left) > 1 && Math.min(a.b.bottom, b.b.bottom) - Math.max(a.b.top, b.b.top) > 3) o.svg.push(id + ' overlap ' + a.s + ' / ' + b.s); }); }); });
    const txt = document.body.innerText; o.raw = txt.match(/\b(?:ch\d+|dg|u)\.[a-z0-9]+\.[a-z0-9.]+\b|\{\w+\}|NaN|undefined|Infinity/g) || []; o.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中'); return o;
  });
  ok(r.over <= 1, `${tag}: overflow ${r.over}`);
  for (const k of ['out', 'small', 'empty', 'clip', 'svg', 'raw']) ok(!r[k].length, `${tag}: ${k} ${[...new Set(r[k])].slice(0, 6).join(' | ')}`);
  if (lang === 'en') ok(!r.cjk.length, `${tag}: Chinese ${r.cjk.slice(0, 5).join()}`);
}
async function drive(page, tag, lang) {
  const set = (id, v) => page.evaluate(([i, v]) => { const e = document.getElementById(i); if (e.type === 'checkbox') { e.checked = v; e.dispatchEvent(new Event('change', { bubbles: true })); } else { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); } }, [id, v]);
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id);
  const zh = lang === 'zh', money = s => (zh ? s + ' \u5143' : '$' + s), eq = async (id, w, m) => { const g = await text(id); ok(g === w, `${tag}: ${m}: ${g} for ${w}`); }, radio = (name, v) => page.evaluate(([n, v]) => document.querySelector(`input[name="${n}"][value="${v}"]`).click(), [name, v]);
  await eq('c3Inc', money('1,210'), 'maximum prices'); await set('c3P1', 20); await set('c3P2', 50); await eq('c3Inc', money('1,950'), 'best three'); ok((await text('c3Say')).startsWith(zh ? '\u4f60\u5df2\u7ecf\u627e\u5230' : 'You have found'), `${tag}: best menu recognised`); await set('c3W', 4); await set('c3P1', 24); await set('c3P2', 54); await eq('c3Inc', money('2,150'), 'worse Basic'); await set('c3F', 500); await layout(page, tag + ' fee', lang); await radio('c3taste', 'scaled'); await eq('c3B1', money('1,600'), 'one version'); await layout(page, tag + ' scaled', lang); await set('c3P0', 60); await set('c3P1', 60); await set('c3P2', 60); await layout(page, tag + ' nobody buys', lang); await radio('c3taste', 'mixed'); await set('c3P0', 10); await set('c3P1', 24); await set('c3P2', 60); await set('c3W', 0); await set('c3F', 0);
  await eq('c5Sep', money('600'), 'separate'); await eq('c5Bun', money('648'), 'bundle'); await set('c5R', -1); await eq('c5Bun', money('1,100'), 'opposite tastes'); await layout(page, tag + ' opposite', lang); await set('c5R', 0.3); await set('c5C', 5.5); await radio('c5view', 'mix'); await layout(page, tag + ' mixed', lang); await radio('c5view', 'sep'); await set('c5C', 4); await set('c5R', 0); await eq('c5Bun', money('180'), 'costly bundle'); await layout(page, tag + ' separate', lang); await radio('c5view', 'bun'); await set('c5C', 0);
  await eq('c7Dyn', money('2,458'), 'moving'); await eq('c7Fix', money('2,352'), 'fixed'); for (const [k, N, g] of [[1, 200, 1.5], [20, 20, 0], [20, 200, 1.5], [10, 60, 0]]) { await set('c7N', k); await set('c7L', N); await set('c7G', g); await layout(page, `${tag} seats ${k} ${N} ${g}`, lang); } const r1 = await text('c7Say'); await page.evaluate(() => document.getElementById('c7New').click()); ok(await text('c7Say') !== r1, `${tag}: new customers`);
  await eq('c8Best', money('4.99'), 'first digit'); await eq('c8Plain', money('5.10'), 'plain'); await set('c8T', 0); await eq('c8Best', money('5.10'), 'no first digit'); await layout(page, tag + ' plain', lang); await set('c8C', 6); await set('c8E', 2); await set('c8T', 0.4); await layout(page, tag + ' dear', lang); await set('c8T', 0.2); await set('c8E', 3); await set('c8C', 3.4);
  await eq('c11E1', money('50.0'), 'A'); await eq('c11E2', money('55.2'), 'B'); await set('c11P2', 10); await set('c11A2', 5); await eq('c11Win', '\u2013', 'equal prices'); await layout(page, tag + ' equal', lang); await set('c11P2', 40); await set('c11A2', 20); await set('c11N', 5000); await layout(page, tag + ' far apart', lang); await set('c11P2', 12); await set('c11A2', 4.6); await set('c11N', 200);
  const before = await text('c5Say'); await page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), zh ? 'en' : 'zh'); ok(await text('c5Say') !== before, `${tag}: language switch`); await page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), lang); ok(await text('c5Say') === before, `${tag}: and back`);
}
(async () => {
  const srv = await serve(), browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, red] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', 1], [390, 'en', 1]]) {
      const tag = `${lang}@${w}${red ? ' reduced' : ''}`, page = await open(browser, w, lang, red);
      await layout(page, tag, lang);
      for (const id of ['c5Cv', 'c7Cv', 'c8Cv', 'c11Cv']) { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center' }), id); ok(await drawn(page, id), `${tag}: ${id} drawn`); }
      if (SHOTS && !red && w !== 390) { fs.mkdirSync(SHOTS, { recursive: true }); for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.lab,figure.dia')].map(e => e.id))) { const l = page.locator('#' + id); await l.scrollIntoViewIfNeeded(); const cv = await page.evaluate(i => { const c = document.querySelector('#' + i + ' canvas'); if (c) c.scrollIntoView({ block: 'center' }); return c && c.id; }, id); if (cv) ok(await drawn(page, cv), `${tag}: ${cv} drawn before its picture`); else await page.waitForTimeout(80); await l.screenshot({ path: path.join(SHOTS, `${lang}-${w}-${id}.png`) }); } }
      if (SHOTS && !red && w !== 320) { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-top.png`) }); await page.evaluate(() => document.getElementById('ch7').scrollIntoView()); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-ch7.png`) }); }
      if (!red) await drive(page, tag, lang);
      ok(!page.errs.length, `${tag}: errors ${page.errs.slice(0, 3).join(' | ')}`); await page.cx.close();
    }
  } finally { await browser.close(); srv.close(); clearTimeout(guard); }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
