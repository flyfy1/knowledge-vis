'use strict';
// Browser test for "Why does food spoil?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node food/keeping/why-food-goes-bad/tests/browser.cjs
// Uses no port: requests to http://essay.test are answered from this repository on disk, everything else is blocked. SHOT_DIR=<dir> also saves pictures.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/food/keeping/why-food-goes-bad/', CVS = ['c3Cv', 'c8Cv', 'c9Cv', 'cpCv'];
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 560000);

function answer(route) {
  const u = new URL(route.request().url()); if (u.hostname !== 'essay.test') return route.abort();
  let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: '' });
  return route.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
}
async function open(browser, width, lang, motion) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: motion || 'no-preference' });
  await ctx.route('**/*', answer);
  const page = await ctx.newPage(), errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto('http://essay.test' + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  page.__errors = errors; page.__ctx = ctx; return page;
}
async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(25); }
}
const ink = async (page, id) => { // the canvas draws only on screen: bring it in and wait for ink
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
  return page.waitForFunction(id => { const c = document.getElementById(id), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 40) if (d[i]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
};
async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}", expected "${s}"`); };
  const says = async (say, el, key) => {
    const [v, w] = await page.evaluate(([say, el, key]) => {
      const L = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
      const s = window.ESSAY_COPY[L][`${say}.${key}`].replace(/<[^>]+>/g, '').split(/\{\w+\}/);
      return [document.getElementById(el).textContent, s];
    }, [say, el, key]);
    ok(w.every(p => v.includes(p)), `${tag}: ${say} should say "${key}", says "${v.slice(0, 60)}"`);
  };
  // every lab result sentence must stay free of a verdict, at every setting we visit
  const noVerdict = async (el) => { const v = await text(el); ok(!/是安全的|可以吃|没问题|还能吃|is safe|safe to eat|still fine|edible/.test(v), `${tag}: ${el} claims safety: ${v.slice(0, 60)}`); };
  for (const id of CVS) ok(await ink(page, id), `${tag}: ${id} drawn`);

  // ch3: the two published models
  await has('#c3m'.slice(1), '9.3', 'published 9.3 days at 4 °C'); await has('c3e', '4.0', 'the EFSA table at 4 °C'); await says('ch3.say', 'c3Say', 'far');
  await set('c3T', 0); await has('c3m', '25.2', 'published 25.2 days at 0 °C'); await says('ch3.say', 'c3Say', 'below'); await noVerdict('c3Say');
  await set('c3T', 8); await has('c3m', '4.8', 'published 4.8 days at 8 °C');
  await set('c3T', 25); await says('ch3.say', 'c3Say', 'above'); await has('c3e', await page.evaluate(() => window.ESSAY_COPY[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en']['ch3.read.out']), 'off the table');
  await set('c3T', 4); await set('c3N', 5); await has('c3m', '3.7', 'a dirtier start runs out sooner'); await set('c3N', 2);

  // ch8: one date for a whole batch
  await has('c8s', '37', 'the share past the line on day 7'); await has('c8a', '4.1', 'the date for 1%'); await says('ch8.say', 'c8Say', 'mid');
  await ink(page, 'c8Cv');   // the canvas only draws while on screen
  const before = await page.evaluate(() => { const c = document.getElementById('c8Cv'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.join(','); });
  await click('c8Go');
  const changed = await page.waitForFunction(b => { const c = document.getElementById('c8Cv'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.join(',') !== b; }, before, { timeout: 4000 }).then(() => true, () => false);
  ok(changed, `${tag}: another batch draws different packs`);
  await set('c8D', 2); await says('ch8.say', 'c8Say', 'tiny'); await noVerdict('c8Say');
  await set('c8D', 14); await says('ch8.say', 'c8Say', 'most');
  await set('c8D', 7); await set('c8S', 0); await says('ch8.say', 'c8Say', 'uniform'); await set('c8S', 0.6);

  // ch9: a day in the life
  await has('c9l', '1.27', 'the whole trip'); await has('c9b', '0.17', 'the hour in the bag'); await has('c9e', '7.7', 'the same growth in the fridge'); await says('ch9.say', 'c9Say', 'fridgewins');
  await set('c9B', 0); await says('ch9.say', 'c9Say', 'none'); await noVerdict('c9Say');
  await set('c9B', 2); await set('c9W', 30); await says('ch9.say', 'c9Say', 'bagbig'); await says('ch9.say', 'c9Say', 'past');
  await set('c9B', 4); await says('ch9.say', 'c9Say', 'bagwins'); await says('ch9.say', 'c9Say', 'past'); await noVerdict('c9Say');
  await set('c9B', 1); await set('c9W', 22); await set('c9F', 1); await noVerdict('c9Say'); await set('c9F', 4);

  // ch9b: the power cut
  await has('cpt', '12.8', 'the inside after six hours'); await has('cpl', '0.30', 'the growth after six hours'); await has('cpe', '13.5', 'the equivalent fridge time'); await says('ch9.b.say', 'cpSay', 'rising');
  await says('ch9.b.say', 'cpSay', 'past');          // six hours is past the FDA's four
  await set('cpH', 1); await says('ch9.b.say', 'cpSay', 'early'); await noVerdict('cpSay');
  { const head = await page.evaluate(() => { const L = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'; return window.ESSAY_COPY[L]['ch9.b.say.past'].replace(/<[^>]+>/g, '').slice(0, 20); });
    ok(!(await text('cpSay')).includes(head), `${tag}: the four-hour sentence stays away before four hours`); }
  await set('cpH', 36); await set('cpT', 2); await says('ch9.b.say', 'cpSay', 'arrived'); await says('ch9.b.say', 'cpSay', 'past'); await noVerdict('cpSay');
  await set('cpT', 24); await set('cpR', 10); await noVerdict('cpSay'); await set('cpR', 22); await set('cpT', 9); await set('cpH', 6);

  for (const id of CVS) ok(await ink(page, id), `${tag}: ${id} still drawn`);
}
async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { clash: [], overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label, label.chk').forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.lab *').forEach(e => { const b = e.getBoundingClientRect(), f = e.closest('figure').getBoundingClientRect(); if (b.width && (b.right > f.right + 1 || b.left < f.left - 1) && !e.matches('.seg input')) out.svgOut.push('lab: ' + (e.id || e.className || e.tagName)); });
    document.querySelectorAll('figure.dia svg').forEach(svg => { const T = [...svg.querySelectorAll('text')].filter(e => e.textContent.trim()), v = svg.getBoundingClientRect(); if (v.right > window.innerWidth + 1) out.svgOut.push('svg');
      T.forEach((e, i) => { const a = e.getBoundingClientRect(); if (a.left < v.left - 1 || a.right > v.right + 1) out.clash.push('out of drawing: ' + e.textContent);
        T.slice(i + 1).forEach(o => { const b = o.getBoundingClientRect(); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4) out.clash.push(e.textContent + ' × ' + o.textContent); }); }); });
    const txt = document.body.innerText; out.raw = (txt.match(/\b(ch\d+|dg|u)\.[a-z0-9]+(\.[a-z0-9.]+)?\b|\{\w+\}/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[一-鿿]+/g) || []).filter(s => s !== '中' && s !== '中文').slice(0, 5); return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`); ok(!r.clash.length, `${tag}: diagram labels ${r.clash.join(' | ')}`); ok(!r.empty.length, `${tag}: empty readouts ${r.empty.join()}`); ok(!r.small.length, `${tag}: small controls ${r.small.join()}`);
  ok(!r.svgOut.length, `${tag}: outside its frame ${r.svgOut.join()}`); ok(!r.raw.length, `${tag}: raw keys ${r.raw.join()}`); if (lang === 'en') ok(!r.cjk.length, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`, page = await open(browser, w, lang, motion);
      await sweep(page, tag, lang); await drive(page, tag); await scrollAll(page);
      if (process.env.SHOT_DIR) { await page.reload(); await page.waitForFunction(() => window.__essayReady === true); for (const id of CVS) await ink(page, id);
        for (const [i, el] of (await page.$$('header, figure.dia, figure.lab, .tblw, #ch11')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(150); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); } }
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`); await page.__ctx.close();
    }
  } finally { await browser.close(); clearTimeout(guard); }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
