'use strict';
// Browser test for "What Do Blood Pressure Numbers Mean?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node health/body/what-blood-pressure-means/tests/browser.cjs
// Uses no port: requests to http://essay.test are answered from this repository on disk, everything else is blocked. SHOT_DIR=<dir> also saves pictures.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/health/body/what-blood-pressure-means/', CVS = ['c1Cv', 'c2Cv', 'c5Cv', 'c6Cv', 'c8Cv'];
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

  await has('c1w', '2.5', 'published worst error'); await says(1, 'ok'); const first = await text('c1s'); await click('c1Go'); ok((await text('c1s')) !== first, `${tag}: measuring again moves the reading`); await set('c1H', 40); await says(1, 'slow'); await has('c1w', '4.5', 'slow heart'); await set('c1R', 10); await says(1, 'big'); await set('c1R', 1); await set('c1H', 120); await says(1, 'ok');
  await has('c2s', '117', 'starting systolic'); await has('c2d', '74', 'starting diastolic'); await says(2, 'base'); await click('c2S'); await has('c2s', '140', 'stiff systolic'); await has('c2d', '57', 'stiff diastolic'); await has('c2m', '95', 'stiff mean unchanged'); await says(2, 'stiff'); await click('c2N'); await says(2, 'narrow'); await click('c2F'); await says(2, 'fast'); await set('c2H', 80); await set('c2C', 0.6); await says(2, 'mix'); await set('c2R', 1.6); await set('c2H', 120); await says(2, 'out'); await click('c2B'); await says(2, 'base'); await set('c2C', 1.8); await says(2, 'soft'); await click('c2B'); await set('c2R', 0.7); await says(2, 'wide'); await click('c2B'); await set('c2H', 50); await says(2, 'slow');
  await says(5, 'none'); await set('c5S', 0); await has('c5m', '3.37', 'clear artery'); await set('c5S', 50); await says(5, 'mid'); await has('c5a', '75', 'half the diameter, 75% of the area'); await set('c5S', 70); await says(5, 'late'); await has('c5r', '1.13', 'rest still served'); await set('c5S', 80); await says(5, 'short');
  await has('c6w', '33', 'one reading'); await says(6, 'near'); await set('c6N', 6); await has('c6w', '14', 'six readings'); await click('c6L'); await has('c6w', '77', 'steady error'); await says(6, 'lift'); await click('c6L'); await set('c6M', 120); await says(6, 'far'); await set('c6N', 14); await has('c6w', '< 1%', 'far from the line'); await set('c6M', 140); await says(6, 'edge'); await set('c6M', 134); await set('c6N', 1);
  for (const k of ['step', 'esprit', 'bproad', 'accord', 'sprint']) { await pick('c8k', k); const v = await page.evaluate(k => window.PressureModels.trial(k), k); await has('c8e', `${v.high} → ${v.low}`, k); const w = await page.evaluate(k => window.ESSAY_COPY[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'][`ch8.harm.${k}`], k); await has('c8Say', w, `${k} names its harm`); }
  await has('c8e', '68 → 52', 'SPRINT');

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
