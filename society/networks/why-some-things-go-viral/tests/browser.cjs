'use strict';
// Browser test: zh and en at 1280, 390 and 320 px, plus reduced motion. Serves this clone itself on 127.0.0.1.
// NODE_PATH=~/fast/integ-life/integ-games/node_modules node society/networks/why-some-things-go-viral/tests/browser.cjs
// ESSAY_PORT (default 19011). SHOTS=<dir> also saves a screenshot of every lab and diagram.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/society/networks/why-some-things-go-viral/';
const PORT = Number(process.env.ESSAY_PORT || 19011), SHOTS = process.env.SHOTS;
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
  const zh = lang === 'zh', eq = async (id, w, m) => { const g = await text(id); ok(g === w, `${tag}: ${m}: ${g} for ${w}`); }, radio = (name, v) => page.evaluate(([n, v]) => document.querySelector(`input[name="${n}"][value="${v}"]`).click(), [name, v]), press = id => page.evaluate(i => document.getElementById(i).click(), id);
  await eq('c2Mean', zh ? '5.0 \u6761' : '5.0', 'mean at 0.8'); const s2 = await text('c2Top') + await text('c2None') + await text('c2Avg'); await press('c2New'); ok(await text('c2Top') + await text('c2None') + await text('c2Avg') !== s2, `${tag}: another hundred`); for (const r of [0.1, 1, 1.2]) { await set('c2R', r); await layout(page, `${tag} R ${r}`, lang); } ok(/2,000/.test(await text('c2Top')), `${tag}: runaway at 1.2: ${await text('c2Top')}`); await set('c2R', 0.8);
  await eq('c3None', '79%', 'nobody follows, alike'); await radio('c3k', 'c'); await eq('c3Hun', zh ? '4,700 \u6761\u91cc 1 \u6761' : '1 in 4,700', 'one in 4,700'); await eq('c3None', '97%', 'nobody follows, uneven'); await layout(page, tag + ' uneven', lang); await set('c3R', 1.1); await radio('c3k', 'a'); await eq('c3Dies', '82.4%', 'dies at 1.1'); await layout(page, tag + ' above one', lang); await radio('c3k', 'b'); await set('c3R', 0.1); await layout(page, tag + ' low', lang); await radio('c3k', 'a'); await set('c3R', 0.23);
  await set('c4B', 100); await eq('c4V', '2.0', 'star'); await set('c4B', 0); await radio('c4c', '1'); await eq('c4V', '33.7', 'chain of 100'); await set('c4N', 200); await layout(page, tag + ' long chain', lang); await set('c4N', 10); await set('c4B', 50); await set('c4L', true); await layout(page, tag + ' small, last', lang); await set('c4L', false); await radio('c4c', '2'); await set('c4B', 80); await set('c4N', 100);
  await eq('c5Win', '58%', 'A ahead'); await set('c5S', 0); await eq('c5Win', '100%', 'alone'); await layout(page, tag + ' alone', lang); await set('c5S', 100); await eq('c5Win', '50%', 'only following'); await layout(page, tag + ' following', lang); await set('c5S', 60); await set('c5N', 2000); await layout(page, tag + ' many people', lang); await set('c5N', 50); await layout(page, tag + ' few people', lang); await set('c5Q', 50); await layout(page, tag + ' equal songs', lang); await set('c5Q', 60); await set('c5N', 1000); await set('c5S', 90);
  await eq('c9B', '73%', 'both'); await set('c9K', true); await eq('c9B', '38%', 'uneven sharers'); await layout(page, tag + ' uneven sharers', lang); await set('c9S', 0); await set('c9D', 0); await eq('c9B', '0%', 'no differences'); await layout(page, tag + ' no differences', lang); await set('c9S', 1.5); await set('c9R', 0.1); await set('c9D', 0.4); await layout(page, tag + ' extremes', lang); await set('c9K', false); await set('c9S', 1.2); await set('c9R', 0.5); await set('c9D', 0.2);
  await eq('c11A', '47%', 'any secret'); await set('c11H', 3); await eq('c11E', zh ? '2.5 \u4e2a' : '2.5', 'expected'); await layout(page, tag + ' three hits', lang); await set('c11H', 12); await set('c11M', 40); await set('c11B', 90); await press('c11New'); await layout(page, tag + ' many', lang); await set('c11B', 20); await layout(page, tag + ' none', lang); await set('c11H', 5); await set('c11M', 20); await set('c11B', 50);
  const before = await text('c5Say'); await page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), zh ? 'en' : 'zh'); ok(await text('c5Say') !== before, `${tag}: language switch`); await page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), lang); ok(await text('c5Say') === before, `${tag}: and back`);
}
(async () => {
  const srv = await serve(), browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, red] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', 1], [390, 'en', 1]]) {
      const tag = `${lang}@${w}${red ? ' reduced' : ''}`, page = await open(browser, w, lang, red);
      await layout(page, tag, lang);
      for (const id of ['c2Cv', 'c3Cv', 'c4Cv', 'c5Cv', 'c9Cv', 'c11Cv']) { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center' }), id); ok(await drawn(page, id), `${tag}: ${id} drawn`); }
      if (SHOTS && !red && w !== 390) { fs.mkdirSync(SHOTS, { recursive: true }); for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.lab,figure.dia')].map(e => e.id))) { const l = page.locator('#' + id); await l.scrollIntoViewIfNeeded(); const cv = await page.evaluate(i => { const c = document.querySelector('#' + i + ' canvas'); if (c) c.scrollIntoView({ block: 'center' }); return c && c.id; }, id); if (cv) ok(await drawn(page, cv), `${tag}: ${cv} drawn before its picture`); else await page.waitForTimeout(80); await l.screenshot({ path: path.join(SHOTS, `${lang}-${w}-${id}.png`) }); } }
      if (SHOTS && !red && w !== 320) { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-top.png`) }); await page.evaluate(() => document.getElementById('ch4').scrollIntoView()); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-ch4.png`) }); }
      if (!red) await drive(page, tag, lang);
      ok(!page.errs.length, `${tag}: errors ${page.errs.slice(0, 3).join(' | ')}`); await page.cx.close();
    }
  } finally { await browser.close(); srv.close(); clearTimeout(guard); }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
