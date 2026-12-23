'use strict';
// Browser test: zh and en at 1280, 390 and 320 px, plus reduced motion. Serves this clone itself on 127.0.0.1.
// NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/software/how-search-engines-rank-pages/tests/browser.cjs
// ESSAY_PORT (default 18989). SHOTS=<dir> also saves a screenshot of every lab and diagram.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/computing/software/how-search-engines-rank-pages/';
const PORT = Number(process.env.ESSAY_PORT || 18989), SHOTS = process.env.SHOTS;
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
    document.querySelectorAll('figure.lab label,figure.lab .read div,.hits li,.mini li').forEach(e => { if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') o.clip.push((e.className || e.tagName) + ':' + e.textContent.trim().slice(0, 24)); });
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
  const text = id => page.evaluate(i => document.getElementById(i).textContent, id), click = id => page.evaluate(i => document.getElementById(i).click(), id);
  ok(await text('c1Rv') === '40', `${tag}: 40 visits`); await set('c1Index', 0); ok(await text('c1Rv') === '0', `${tag}: zero`); await layout(page, tag + ' zero', lang); await set('c1Index', 0.5);
  ok((await text('c2Med')).startsWith('30 '), `${tag}: 30 days`); await set('c2old', false); await layout(page, tag + ' never', lang); await set('c2home', true); ok((await text('c2Med')).startsWith('1.0 '), `${tag}: home link`); await set('c2home', false); await set('c2old', true);
  ok(/5\.58/.test(await text('c5Hits')), `${tag}: page 1 at 5.58`); await click('c5B2'); ok(/^.{0,45}11/.test(await text('c5Hits')), `${tag}: stuffed page first`);
  const typed = lang === 'zh' ? '单车刹车噪音 飞船' : 'Bicycle BRAKES noisy, zeppelin'; await page.fill('#c5Q', typed);
  ok((await text('c5Unk')).includes(lang === 'zh' ? '飞船' : 'zeppelin') && !(await text('c5Unk')).includes(lang === 'zh' ? '噪音' : 'noisy'), `${tag}: typed query parsed`);
  await page.fill('#c5Q', '<b>x</b>'); await layout(page, tag + ' no hits', lang); ok(await page.evaluate(() => !document.querySelector('#c5Hits b,#c5Unk b,#c5Unk *') && !!document.querySelector('#c5Hits .none')), `${tag}: markup stays text, no-match message`);
  for (const s of ['constructor __proto__ toString', '<img src=x onerror=alert(1)>', 'x'.repeat(80), '\u98de\u8239'.repeat(30)]) { await page.fill('#c5Q', s); ok(await page.evaluate(() => !document.querySelector('#c5Hits img,#c5Unk *,#c5Say img') && !!document.querySelector('#c5Hits .none') && document.getElementById('c5Unk').textContent.length > 0), `${tag}: odd input ${s.slice(0, 12)}`); if (lang === 'zh' || !/[\u4e00-\u9fff]/.test(s)) await layout(page, tag + ' odd input', lang); }
  await page.fill('#c5Q', lang === 'zh' ? '\u81ea\u884c\u8f66\u7684\u5239\u8f66\uff1f\u9762\u5305\uff1b\u95e8' : 'How to fix the SQUEAKY brakes?'); ok(await text('c5Unk') === '' && (await text('c5Hits')).length > 40, `${tag}: common words and punctuation dropped`);
  const before = await text('c5Hits'); await page.evaluate(() => { const b = document.getElementById('c5Q'); b.value = "zi'xing'che"; b.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: true })); }); ok(await text('c5Hits') === before && await text('c5Unk') === '', `${tag}: waits for an input method`);
  await page.fill('#c5Q', ''); const hint = lang === 'zh' ? '\u5148\u8f93\u5165' : 'Type a word'; ok((await text('c5Say')).includes(hint) && await text('c5Hits') === '', `${tag}: empty query`); await click('c5B1');
  ok(/0\.45/.test(await text('c6Say')), `${tag}: meaning 0.45`); for (const k of [1, 2, 12]) { await set('c6k', k); await layout(page, `${tag} k=${k}`, lang); } await set('c6k', 4);
  ok(await text('c9Lo') === (lang === 'zh' ? '21 次' : '21 clicks'), `${tag}: lowest 21`); await set('c9Pos', 10); await set('c9N', 10000); await layout(page, tag + ' pos 10', lang); await set('c9Pos', 1); await set('c9N', 1000);
  await click('c10Fps'); ok((await text('c10Now')) === '7.0%', `${tag}: blend 7.0%`); await click('c10Exp');
  await page.evaluate(() => document.querySelector('#langToggle [data-lang="' + (document.documentElement.lang === 'en' ? 'zh' : 'en') + '"]').click());
  ok((await page.evaluate(() => document.getElementById('c5Q').value)) === (lang === 'zh' ? 'fix squeak bike brake' : '修 吱吱响 自行车 刹车'), `${tag}: query follows the language`);
  const other = lang === 'zh' ? 'en' : 'zh', sw = l => page.evaluate(l => document.querySelector(`#langToggle [data-lang="${l}"]`).click(), l);
  await page.fill('#c5Q', ''); await sw(other); ok((await text('c5Say')).includes(other === 'zh' ? '\u5148\u8f93\u5165' : 'Type a word'), `${tag}: empty box survives a language switch`); await sw(lang);
  if (SHOTS && page.viewportSize().width === 320) for (const [n, s] of [['empty', ''], ['nomatch', lang === 'zh' ? '\u98de\u8239'.repeat(40) : 'x'.repeat(80)]]) { await page.fill('#c5Q', s); await layout(page, `${tag} ${n}`, lang); await page.locator('#lab5').screenshot({ path: path.join(SHOTS, `${lang}-320-lab5-${n}.png`) }); }
}
(async () => {
  const srv = await serve(), browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, red] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', 1], [390, 'en', 1]]) {
      const tag = `${lang}@${w}${red ? ' reduced' : ''}`, page = await open(browser, w, lang, red);
      await layout(page, tag, lang);
      for (const id of ['c2Cv', 'c9Cv', 'c10Cv']) { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center' }), id); ok(await drawn(page, id), `${tag}: ${id} drawn`); }
      if (SHOTS && !red && w !== 390) { fs.mkdirSync(SHOTS, { recursive: true }); for (const id of await page.evaluate(() => [...document.querySelectorAll('figure.lab,figure.dia')].map(e => e.id))) { const l = page.locator('#' + id); await l.scrollIntoViewIfNeeded(); const cv = await page.evaluate(i => { const c = document.querySelector('#' + i + ' canvas'); if (c) c.scrollIntoView({ block: 'center' }); return c && c.id; }, id); if (cv) ok(await drawn(page, cv), `${tag}: ${cv} drawn before its picture`); else await page.waitForTimeout(80); await l.screenshot({ path: path.join(SHOTS, `${lang}-${w}-${id}.png`) }); } }
      if (SHOTS && !red && w !== 320) { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-top.png`) }); await page.evaluate(() => document.getElementById('ch9').scrollIntoView()); await page.screenshot({ path: path.join(SHOTS, `${lang}-${w}-ch9.png`) }); }
      if (!red) await drive(page, tag, lang);
      ok(!page.errs.length, `${tag}: errors ${page.errs.slice(0, 3).join(' | ')}`); await page.cx.close();
    }
  } finally { await browser.close(); srv.close(); clearTimeout(guard); }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
