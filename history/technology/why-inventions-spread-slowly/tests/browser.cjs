'use strict';
// Browser test: zh and en at 1280, 390 and 320 px, plus reduced motion. Serves this clone itself on 127.0.0.1.
// NODE_PATH=~/fast/integ-life/integ-games/node_modules node history/technology/why-inventions-spread-slowly/tests/browser.cjs
// ESSAY_PORT (default 19023). SHOTS=<dir> also saves a screenshot of every lab and diagram.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/history/technology/why-inventions-spread-slowly/';
const PORT = Number(process.env.ESSAY_PORT || 19023), SHOTS = process.env.SHOTS;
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
  const hits = async (list, m) => { for (const [id, v] of list) typeof v === 'string' && id.length === 3 ? await radio(id, v) : await set(id, v); await layout(page, `${tag} ${m}`, lang); };
  await eq('c2K', zh ? '\u7b2c 20 \u5e74' : 'year 20', 'refrigerator peak'); await eq('c2A', '5%', 'refrigerator alone'); await radio('c2k', 'tv'); await eq('c2K', zh ? '\u7b2c 8 \u5e74' : 'year 8', 'television peak'); await layout(page, tag + ' tv', lang); await radio('c2k', 'aircon'); await hits([['c2Q', 0]], 'no pull'); await eq('c2A', '100%', 'all alone'); ok(await page.evaluate(() => document.querySelector('input[name=c2k][value=own]').checked), `${tag}: slider moves to own`); await hits([['c2P', 0.1]], 'nothing at all'); await hits([['c2P', 8], ['c2Q', 0.05]], 'weak pull'); await hits([['c2Q', 0.7]], 'both strong'); await radio('c2k', 'fridge');
  await eq('c3N', zh ? '\u22121.86 \u7f8e\u5143' : '\u2212$1.86', 'loss in 1932'); await set('c3C', 80); await eq('c3N', zh ? '\u22120.16 \u7f8e\u5143' : '\u2212$0.16', 'about even at 80 cents'); await layout(page, tag + ' 80 cents', lang); await radio('c3k', 'best'); await eq('c3N', zh ? '+1.56 \u7f8e\u5143' : '+$1.56', 'best farm gains'); await hits([['c3C', 100], ['c3G', 35], ['c3S', 0]], 'best case'); await hits([['c3C', 20], ['c3G', 2], ['c3S', 6]], 'worst case'); await radio('c3k', 'usual'); await set('c3C', 32); await set('c3G', 9.3); await set('c3S', 3);
  await eq('c5E', '41%', 'default end'); await set('c5L', 10); await eq('c5E', '10%', 'stalls'); await layout(page, tag + ' stall', lang); await hits([['c5L', 0]], 'no learning'); await eq('c5E', '4%', 'first buyers only'); await hits([['c5L', 30], ['c5U', 10]], 'fast learning'); await set('c5L', 20); await set('c5U', 0);
  await eq('c7E', zh ? '8.0 \u5e74' : '8.0 years', 'losses made good'); await hits([['c7D', 0], ['c7M', 2]], 'no dip'); await hits([['c7D', 40], ['c7T', 10], ['c7G', 5], ['c7M', 20]], 'long dip'); await set('c7D', 25); await set('c7T', 8); await set('c7G', 25); await set('c7M', 5);
  await eq('c9R', zh ? '15% \u5230 100%' : '15% to 100%', 'range in 1938'); await set('c9Y', 1939); await eq('c9B', '31%', 'best in 1939'); await hits([['c9S', true]], 'shown'); await hits([['c9Y', 1942], ['c9K', 100]], '1942'); await eq('c9B', '52%', 'best in 1942'); await hits([['c9Y', 1936], ['c9K', 25]], '1936'); await set('c9S', false); await set('c9Y', 1938); await set('c9K', 40);
  await eq('c10S', zh ? '17 \u5e74' : '17 years', 'seen in 2000'); await hits([['c10F', 15], ['c10M', 60]], 'truly faster'); await hits([['c10Y', 1810]], 'old'); await hits([['c10Y', 2010], ['c10F', 0]], 'newest'); await set('c10M', 40); await set('c10Y', 2000);
  const before = await text('c5Say'); await page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), zh ? 'en' : 'zh'); ok(await text('c5Say') !== before, `${tag}: language switch`); await page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), lang); ok(await text('c5Say') === before, `${tag}: and back`);
}
(async () => {
  const srv = await serve(), browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, red] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', 1], [390, 'en', 1]]) {
      const tag = `${lang}@${w}${red ? ' reduced' : ''}`, page = await open(browser, w, lang, red);
      await layout(page, tag, lang);
      for (const id of ['c2Cv', 'c3Cv', 'c5Cv', 'c7Cv', 'c9Cv', 'c10Cv']) { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center' }), id); ok(await drawn(page, id), `${tag}: ${id} drawn`); }
      if (SHOTS && !red && w !== 390) { fs.mkdirSync(SHOTS, { recursive: true }); for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.lab,figure.dia')].map(e => e.id))) { const l = page.locator('#' + id); await l.scrollIntoViewIfNeeded(); const cv = await page.evaluate(i => { const c = document.querySelector('#' + i + ' canvas'); if (c) c.scrollIntoView({ block: 'center' }); return c && c.id; }, id); if (cv) ok(await drawn(page, cv), `${tag}: ${cv} drawn before its picture`); else await page.waitForTimeout(80); await l.screenshot({ path: path.join(SHOTS, `${lang}-${w}-${id}.png`) }); } }
      if (SHOTS && !red && w !== 320) { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-top.png`) }); await page.evaluate(() => document.getElementById('ch4').scrollIntoView()); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-ch4.png`) }); }
      if (!red) await drive(page, tag, lang);
      ok(!page.errs.length, `${tag}: errors ${page.errs.slice(0, 3).join(' | ')}`); await page.cx.close();
    }
  } finally { await browser.close(); srv.close(); clearTimeout(guard); }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
