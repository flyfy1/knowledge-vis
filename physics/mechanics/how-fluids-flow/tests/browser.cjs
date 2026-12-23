'use strict';
// Browser test for "Bernoulli's Principle, and Laminar vs Turbulent Flow".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node physics/mechanics/how-fluids-flow/tests/browser.cjs
// Uses no port: requests to http://essay.test are answered from this repository on disk, everything else is blocked. SHOT_DIR=<dir> also saves pictures.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/physics/mechanics/how-fluids-flow/', CVS = ['c1Cv', 'c3Cv', 'c6Cv', 'c6Cv2', 'c7Cv', 'c7Cv2', 'c8Cv', 'c9Cv'];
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
async function drive(page, tag, still) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}", expected "${s}"`); };
  const says = async (n, key) => { const [v, w] = await page.evaluate(([n, key]) => { const s = window.ESSAY_COPY[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'][`ch${n}.say.${key}`].replace(/<[^>]+>/g, '').split(/\{\w+\}/); return [document.getElementById(`c${n}Say`).textContent, s]; }, [n, key]); ok(w.every(p => v.includes(p)), `${tag}: ch${n} should say "${key}", says "${v.slice(0, 60)}"`); };
  for (const id of CVS) ok(await ink(page, id), `${tag}: ${id} drawn`);

  await has('c1tair', '1.7', 'air catches up'); await has('c1twater', '26', 'water catches up'); await set('c1T', -4); await says(1, 'none'); await set('c1T', 1); await says(1, 'some'); await set('c1T', 2); await says(1, 'all');
  await says(3, 'main'); await page.evaluate(() => { const e = document.getElementById('c3F'); e.click(); }); await has('c3lo', '0.0', 'nothing lost without friction'); await says(3, 'ideal'); await set('c3D', 8); await set('c3Q', 0.75); await says(3, 'suck'); await set('c3Q', 1); await says(3, 'suck'); await click('c3F'); await says(3, 'boil'); await set('c3D', 25); await says(3, 'same');
  await click('c6Tap'); await has('c6re', '15,000', 'household pipe'); await says(6, 'turb'); await click('c6Rey'); await has('c6re', '12,200', 'Reynolds tube'); await says(6, 'rey'); await set('c6V', -1.05); ok(!(await text('c6re')).includes('12,200'), `${tag}: preset let go`); await click('c6Hon'); await has('c6re', '0.011', 'honey'); await says(6, 'lam'); await click('c6Tap'); await set('c6V', -0.7); await says(6, 'mid');
  await pick('c8k', 'rain'); await set('c8D', 0); await has('c8v', '3', 'fog'); await says(8, 'stokes'); await set('c8D', 0.6); await says(8, 'mid'); await set('c8D', 1); await says(8, 'flat'); await pick('c8k', 'sand'); await says(8, 'newton'); await pick('c8k', 'honey'); await says(8, 'stokes');
  await says(9, 'lam'); await click('c9Ship'); await says(9, 'turb'); await has('c9d', await page.evaluate(() => window.ESSAY_COPY.en.na), 'no laminar thickness for the ship'); await click('c9Fan'); await says(9, 'lam'); await set('c9U', 1.2); await says(9, 'mid');

  // the solver: it must run in the page, sway at 100, and give the published beat
  await ink(page, 'c7Cv'); const time = () => page.evaluate(() => Number(document.getElementById('c7t').textContent.replace(/[^\d.]/g, '')));
  ok((await time()) >= 80, `${tag}: opens on the prepared flow`); if (still) { const done = await page.waitForFunction(() => Number(document.getElementById('c7t').textContent.replace(/[^\d.]/g, '')) >= 94, null, { timeout: 90000 }).then(() => true, () => false); ok(done, `${tag}: still picture computed`); await says(7, 'still'); const a = await time(); await page.waitForTimeout(400); ok((await time()) === a, `${tag}: and then it stops`); }
  else { const shed = await page.waitForFunction(() => /^0\.(29|30|31)/.test(document.getElementById('c7st').textContent), null, { timeout: 90000 }).then(() => true, () => false); ok(shed, `${tag}: Strouhal number ${await text('c7st')} after ${await text('c7t')}`); await says(7, 'shed');
    await click('c7Go'); const a = await time(); await page.waitForTimeout(400); ok((await time()) === a, `${tag}: pause holds`); await click('c7Go');
    if (tag === 'en@1280') { await click('c7Rst'); await page.waitForTimeout(700); ok((await time()) < 14, `${tag}: Start again begins at zero`); await says(7, 'start'); const wrong = await page.waitForFunction(() => { const v = Number(document.getElementById('c7st').textContent); return v && (v < 0.2 || v > 0.4) ? 'bad' : v ? 'good' : false; }, null, { timeout: 90000 }).then(h => h.jsonValue(), () => 'none'); ok(wrong === 'good', `${tag}: the first Strouhal number shown from rest is ${wrong}`); const again = await page.waitForFunction(() => /^0\.(29|30|31)/.test(document.getElementById('c7st').textContent), null, { timeout: 90000 }).then(() => true, () => false); ok(again, `${tag}: sheds again from rest`); await says(7, 'shed'); } }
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
    const txt = document.body.innerText; out.raw = (txt.match(/\b(ch\d+|dg|u|fl)\.[a-z0-9]+(\.[a-z0-9.]+)?\b|\{\w+\}/g) || []).slice(0, 5); out.cjk = (txt.match(/[一-鿿]+/g) || []).filter(s => s !== '中').slice(0, 5); return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`); ok(!r.clash.length, `${tag}: diagram labels ${r.clash.join(' | ')}`); ok(!r.empty.length, `${tag}: empty readouts ${r.empty.join()}`); ok(!r.small.length, `${tag}: small controls ${r.small.join()}`);
  ok(!r.svgOut.length, `${tag}: outside its frame ${r.svgOut.join()}`); ok(!r.raw.length, `${tag}: raw keys ${r.raw.join()}`); if (lang === 'en') ok(!r.cjk.length, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, motion] of [[1280, 'zh'], [390, 'zh', 'reduce'], [320, 'zh'], [1280, 'en'], [390, 'en', 'reduce'], [320, 'en']]) {
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`, page = await open(browser, w, lang, motion);
      await sweep(page, tag, lang); await drive(page, tag, !!motion); await scrollAll(page);
      if (process.env.SHOT_DIR) { await page.reload(); await page.waitForFunction(() => window.__essayReady === true); await ink(page, 'c7Cv'); await page.waitForFunction(m => Number(document.getElementById('c7t').textContent.replace(/[^\d.]/g, '')) >= m, 92, { timeout: 90000 }).catch(() => {});
        for (const [i, el] of (await page.$$('header, figure.dia, figure.lab, .tblw, #ch11')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(150); await el.screenshot({ path: path.join(process.env.SHOT_DIR, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); } }
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`); await page.__ctx.close();
    }
  } finally { await browser.close(); clearTimeout(guard); }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
