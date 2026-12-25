'use strict';
// Browser test for "What Causes Cavities?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/body/why-teeth-decay/tests/browser.cjs
// Uses no port: requests to http://essay.test are answered from this repository on disk, everything else is blocked. SHOT_DIR=<dir> also saves pictures.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/body/why-teeth-decay/', CVS = ['c1Cv', 'c2Cv', 'c3Cv', 'c5Cv', 'c6Cv'];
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
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}", expected "${s}"`); };
  const says = async (n, key) => { const [v, w] = await page.evaluate(([n, key]) => { const s = window.ESSAY_COPY[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'][`ch${n}.say.${key}`].replace(/<[^>]+>/g, '').split(/\{\w+\}/); return [document.getElementById(`c${n}Say`).textContent, s]; }, [n, key]); ok(w.every(p => v.includes(p)), `${tag}: ch${n} should say "${key}", says "${v.slice(0, 60)}"`); };
  for (const id of CVS) ok(await ink(page, id), `${tag}: ${id} drawn`);

  await says(1, 'grow'); await has('c1k', '5.4', 'plaque fluid'); await set('c1P', 5.4); await says(1, 'even'); await set('c1P', 4); await says(1, 'melt'); await pick('c1k', 'poor'); await has('c1k', '5.9', 'little calcium'); await set('c1P', 5.6); await says(1, 'melt'); await pick('c1k', 'rich'); await has('c1k', '5.1', 'plenty'); await says(1, 'grow');
  await says(2, 'dip'); await has('c2m', '14', 'slight'); await pick('c2g', 'free'); await says(2, 'never'); await pick('c2g', 'marked'); await has('c2m', '23', 'marked'); await pick('c2g', 'extreme'); await says(2, 'always'); await set('c2L', 5); await says(2, 'dip');
  await says(3, 'base'); await has('c3m', '43', 'meals'); await pick('c3d', 'ten'); await says(3, 'more'); await has('c3b', '3.3', 'ten servings'); await pick('c3g', 'free'); await says(3, 'zero'); await has('c3m', '0', 'none'); await pick('c3g', 'marked'); await pick('c3d', 'sip'); await says(3, 'merge'); await set('c3L', 6.2); await says(3, 'always'); await set('c3L', 6.5); await says(3, 'always'); await set('c3L', 5.5); await pick('c3g', 'slight'); await has('c3m', '331', 'sipping');
  await says(5, 'noneDown'); await set('c5P', 5.4); await says(5, 'evenA'); await set('c5F', 4); await set('c5P', 4.5); await says(5, 'evenF'); await set('c5F', 0); await set('c5P', 5); await set('c5P', 7); await says(5, 'noneUp'); await set('c5F', 4); await has('c5f', '4.5', 'fluorapatite'); await says(5, 'both'); await set('c5P', 5); await says(5, 'between'); await has('c5a', '5.4', 'tooth line unmoved'); await set('c5P', 4); await says(5, 'low');
  for (const [k, a, b] of [['pasteLow', '114', '87'], ['sealHigh', '40', '6'], ['sealLow', '16', '5'], ['pasteHigh', '260', '198']]) { await pick('c6k', k); await says(6, k); await has('c6a', a, k); await has('c6b', b, k); }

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
    const txt = document.body.innerText; out.raw = (txt.match(/\b(ch\d+|dg|u)\.[a-z0-9]+(\.[a-z0-9.]+)?\b|\{\w+\}/g) || []).slice(0, 5); out.cjk = (txt.match(/[一-鿿]+/g) || []).filter(s => s !== '中').slice(0, 5); return out;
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
