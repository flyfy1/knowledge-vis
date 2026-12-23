'use strict';
// Browser test: zh and en at 1280, 390 and 320 px, plus reduced motion. Serves this clone itself on 127.0.0.1.
// NODE_PATH=~/fast/integ-life/integ-games/node_modules node economics/markets/will-anyone-want-it/tests/browser.cjs
// ESSAY_PORT (default 19010). SHOTS=<dir> also saves a screenshot of every lab and diagram.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/economics/markets/will-anyone-want-it/';
const PORT = Number(process.env.ESSAY_PORT || 19010), SHOTS = process.env.SHOTS;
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
    document.querySelectorAll('figure.lab label,figure.lab .read div,.bars div').forEach(e => { if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') o.clip.push((e.className || e.tagName) + ':' + e.textContent.trim().slice(0, 24)); });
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
  const zh = lang === 'zh', usd = s => (zh ? s + ' \u5143' : '$' + s), eq = async (id, w, m) => { const g = await text(id); ok(g === w, `${tag}: ${m}: ${g} for ${w}`); }, press = id => page.evaluate(i => document.getElementById(i).click(), id), pick = (n, v) => page.evaluate(([n, v]) => document.querySelector(`input[name="${n}"][value="${v}"]`).click(), [n, v]);
  await eq('c1At', usd('70.50'), 'survey price'); await eq('c1Paid', '40%', 'really buy at 60'); await press('c1B3'); await eq('c1Real', usd('0'), 'wild answers'); await layout(page, tag + ' wild', lang); await press('c1B2'); await eq('c1At', usd('77.50'), 'middle 35%'); await set('c1M', 1); await eq('c1At', usd('60'), 'no bias'); await set('c1M', 2); await set('c1S', 1.15); await set('c1P', 120); await layout(page, tag + ' largest bias', lang); await press('c1B1'); await set('c1P', 60);
  await eq('c3Range', '0.0% \u2013 11.6%', 'none of 30'); await set('c3N', 5); await set('c3K', 30); await eq('c3Rate', '100.0%', 'buyers capped at visitors'); await layout(page, tag + ' five of five', lang); await set('c3N', 500); await set('c3K', 0); await set('c3R', 20); await layout(page, tag + ' 500 people', lang); await set('c3N', 30); await set('c3K', 3); await eq('c3Range', '2.1% \u2013 26.5%', '3 of 30'); await set('c3K', 0); await set('c3R', 5);
  await eq('c5Pass', '40%', 'pass'); await set('c5K', 6); await eq('c5Pass', '79%', 'higher bar'); await set('c5N', 20); await set('c5K', 60); await layout(page, tag + ' bar too high', lang); await set('c5N', 2000); await set('c5K', 40); await set('c5B', 50); await layout(page, tag + ' many people', lang); await set('c5B', 10); await set('c5N', 200); await set('c5K', 4);
  await eq('c6Once', '5%', 'one look'); await eq('c6Many', '25%', 'twenty looks'); await set('c6L', 10); await eq('c6Many', '19%', 'ten looks'); await set('c6L', 1); await eq('c6Many', '5%', 'single look'); await layout(page, tag + ' single look', lang); await pick('c6d', '1'); await set('c6N', 50000); await set('c6L', 40); await layout(page, tag + ' real difference', lang); await pick('c6d', '0'); await set('c6N', 14000); await set('c6L', 20); await press('c6Go');
  await eq('c7Best', zh ? '10 \u4e2a' : '10', 'thin tail'); await pick('c7t', '3'); await eq('c7Best', zh ? '100 \u4e2a' : '100', 'fat tail'); await eq('c7Share', '46%', 'ten ideas, fat tail'); await layout(page, tag + ' fat tail', lang); await pick('c7v', '5000'); await set('c7K', 13); await layout(page, tag + ' 200 ideas', lang); await pick('c7v', '20000'); await pick('c7t', '0'); await set('c7K', 11); await eq('c7Share', '7%', '100 ideas, thin tail'); await set('c7K', 5);
  const before = await text('c1Say'); await page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), zh ? 'en' : 'zh'); ok(await text('c1Say') !== before, `${tag}: language switch`); await page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), lang); ok(await text('c1Say') === before, `${tag}: and back`);
}
(async () => {
  const srv = await serve(), browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, red] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', 1], [390, 'en', 1]]) {
      const tag = `${lang}@${w}${red ? ' reduced' : ''}`, page = await open(browser, w, lang, red);
      await layout(page, tag, lang);
      for (const id of ['c1Cv', 'c3Cv', 'c6Cv', 'c7Cv']) { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center' }), id); ok(await drawn(page, id), `${tag}: ${id} drawn`); }
      if (SHOTS && !red && w !== 390) { fs.mkdirSync(SHOTS, { recursive: true }); for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.lab,figure.dia')].map(e => e.id))) { const l = page.locator('#' + id); await l.scrollIntoViewIfNeeded(); const cv = await page.evaluate(i => { const c = document.querySelector('#' + i + ' canvas'); if (c) c.scrollIntoView({ block: 'center' }); return c && c.id; }, id); if (cv) ok(await drawn(page, cv), `${tag}: ${cv} drawn before its picture`); else await page.waitForTimeout(80); await l.screenshot({ path: path.join(SHOTS, `${lang}-${w}-${id}.png`) }); } }
      if (SHOTS && !red && w !== 320) { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-top.png`) }); await page.evaluate(() => document.getElementById('ch9').scrollIntoView()); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-ch9.png`) }); }
      if (!red) await drive(page, tag, lang);
      ok(!page.errs.length, `${tag}: errors ${page.errs.slice(0, 3).join(' | ')}`); await page.cx.close();
    }
  } finally { await browser.close(); srv.close(); clearTimeout(guard); }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
