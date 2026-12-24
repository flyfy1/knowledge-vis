'use strict';
// Browser test for "Why Do Ships Float, and Why Did the Titanic Sink?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node engineering/ships/why-ships-float/tests/browser.cjs
// Uses no port: requests to http://essay.test are answered from this repository on disk, everything else is blocked. SHOT_DIR=<dir> also saves pictures.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/engineering/ships/why-ships-float/', CVS = ['c2Cv', 'c2Cv2', 'c4Cv', 'c4Cv2', 'c5Cv', 'c5Cv2', 'c6Cv', 'c7Cv', 'c8Cv'];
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
async function drive(page, tag, still, shot) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const has = async (id, s, m) => { const v = await text(id); ok(v.includes(s), `${tag}: ${m}: ${id} is "${v}", expected "${s}"`); };
  const says = async (n, key) => { const [v, w] = await page.evaluate(([n, key]) => { const s = window.ESSAY_COPY[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'][`ch${n}.say.${key}`].replace(/<[^>]+>/g, '').split(/\{\w+\}/); return [document.getElementById(`c${n}Say`).textContent, s]; }, [n, key]); ok(w.every(p => v.includes(p)) && !/\{\w+\}|NaN|undefined/.test(v), `${tag}: ch${n} should say "${key}", says "${v.slice(0, 80)}"`); };
  for (const id of CVS) ok(await ink(page, id), `${tag}: ${id} drawn`);

  // ch2
  await has('c2w', '12,000', 'default load'); await says(2, 'ok'); await set('c2C', 0); await says(2, 'empty'); await set('c2C', 14000); await says(2, 'over'); await shot('2-over'); await pick('c2f', 'box'); await pick('c2w', 'river'); await set('c2C', 14400); await says(2, 'fresh'); await shot('2-fresh'); await pick('c2f', 'wedge'); await set('c2C', 12000); await says(2, 'sunk'); await shot('2-sunk');
  // ch4
  await says(4, 'back'); await set('c4A', 0); await says(4, 'top'); await click('c4Hi'); await says(4, 'loll'); await click('c4Go'); await ink(page, 'c4Cv');
  { const at = await page.waitForFunction(() => { const v = Number(document.getElementById('c4A').value); return Math.abs(v - 22) <= 1 ? v : false; }, null, { timeout: 30000 }).then(() => true, () => false); ok(at, `${tag}: let go settles near 22°, slider at ${await page.evaluate(() => document.getElementById('c4A').value)}`); } await says(4, 'atloll'); await shot('4-loll'); await set('c4A', 45); await says(4, 'backloll'); await set('c4A', 75); await says(4, 'over'); await set('c4A', 0); await says(4, 'toploll'); await set('c4K', 11); await set('c4B', 14); await set('c4A', 20); await says(4, 'never'); await shot('4-never'); await click('c4Low'); await says(4, 'back');
  // ch5
  await click('c5N'); await says(5, 'slow'); await click('c5S'); await says(5, 'quick'); await shot('5-stiff'); await set('c5G', 2.5); await says(5, 'mid'); await pick('c5m', 'sea'); await set('c5T', 5); await says(5, 'lag'); await set('c5T', 22); await says(5, 'follow'); await set('c5B', 60); await set('c5G', 1); await says(5, 'lag'); await set('c5B', 30); await set('c5G', 2.5); await set('c5T', 14); await says(5, 'near'); await shot('5-near');
  // ch6
  await says(6, 'loll'); await has('c6t', '361', 'water at 20 cm'); await set('c6D', 0); await says(6, 'dry'); await set('c6D', 4); await says(6, 'slight'); await set('c6D', 100); await says(6, 'lost'); await page.waitForTimeout(still ? 200 : 1500); await shot('6-lost'); await pick('c6n', '3'); await says(6, 'up'); await page.waitForTimeout(still ? 200 : 1500); await shot('6-three'); await pick('c6n', '2'); await says(6, 'loll');
  // ch7
  await says(7, 'ok'); await click('c7No'); await says(7, 'dry'); await click('c7Mid'); await says(7, 'ok'); await shot('7-mid'); await set('c7H', 6); await says(7, 'spill'); await shot('7-spill'); await click('c7End'); await set('c7H', 9); await says(7, 'lost'); await shot('7-lost');
  // ch8
  await says(8, 'spill'); await shot('8-five'); await click('c8Nx'); await click('c8Nx'); await shot('8-run'); for (let i = 0; i < 14; i++) await click('c8Nx'); await says(8, 'gone'); await shot('8-gone'); ok(await page.evaluate(() => document.getElementById('c8Nx').disabled), `${tag}: nothing left to run`); await click('c8Rs'); await says(8, 'spill'); await pick('c8t', 'C'); await says(8, 'ok'); await shot('8-c'); await set('c8N', 7); await says(8, 'gone'); await pick('c8t', 'built'); await set('c8N', 4); await says(8, 'ok'); await set('c8N', 0); await says(8, 'dry');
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
      const tag = `${lang}@${w}${motion ? ' reduced motion' : ''}`, page = await open(browser, w, lang, motion), dir = process.env.SHOT_DIR;
      const shot = async name => { if (!dir || w === 390) return; const el = await page.$('#lab' + name[0]); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await el.screenshot({ path: path.join(dir, `s-${lang}-${w}-${name}.png`) }); };
      await sweep(page, tag, lang);
      if (dir) for (const [i, el] of (await page.$$('header, figure.dia, figure.lab, #ch11')).entries()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(150); await el.screenshot({ path: path.join(dir, `${lang}-${w}-${String(i).padStart(2, '0')}.png`) }); }
      await drive(page, tag, !!motion, shot); await scrollAll(page);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`); await page.__ctx.close();
    }
  } finally { await browser.close(); clearTimeout(guard); }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
