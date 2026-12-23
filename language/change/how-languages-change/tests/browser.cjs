'use strict';
// Browser test for "Why Languages Change". Starts its own server on 127.0.0.1:18961 (ESSAY_PORT) and closes it.
// Usage (one browser run at a time on this machine, see BRIEF.md): NODE_PATH=~/fast/integ-life/integ-games/node_modules node language/change/how-languages-change/tests/browser.cjs
// SHOT_DIR=/path also writes screenshots (never into the repo).
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/language/change/how-languages-change/', PORT = Number(process.env.ESSAY_PORT || 18961), SHOT = process.env.SHOT_DIR || '';
const fails = []; let checks = 0; const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, 420000);
const serve = () => new Promise((res, rej) => { const s = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, path.normalize(p)); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); s.on('error', rej); s.listen(PORT, '127.0.0.1', () => res(s)); });

async function open(browser, width, lang, reducedMotion) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block', reducedMotion: reducedMotion ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage(), errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(`http://127.0.0.1:${PORT}${REL}`); await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  page.__errors = errors; page.__ctx = ctx; return page;
}
async function scrollAll(page) { const h = await page.evaluate(() => document.body.scrollHeight); for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); } }

async function drive(page, tag, reducedMotion) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id), text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const pick = (n, v) => page.evaluate(([n, v]) => document.querySelector(`input[name="${n}"][value="${v}"]`).click(), [n, v]);
  const is = async (id, want, m) => { const g = await text(id); ok(g.includes(want), `${tag}: ${m}: "${g}" lacks "${want}"`); };
  await is('c2Hit', '5 / 8', 'Grimm alone'); await click('c2_gv'); await is('c2Hit', '8 / 8', 'with Verner'); await pick('c2ord', 'rev'); await is('c2Left', '3', 'reverse order');
  await pick('c2set', 'han'); await is('c2Hit', '10 / 12', 'Beijing reversed'); await pick('c2ord', 'fwd'); await is('c2Hit', '11 / 12', 'Beijing'); await pick('c2set', 'gem'); await click('c2_gv');
  await is('c3Left', '4 / 63', 'sweet from Beijing'); await click('c3_gz'); await is('c3Left', '2 / 63', 'plus Guangzhou'); await click('c3_sh'); await is('c3Left', '1 / 63', 'plus Shanghai');
  await is('c4Win', '85%', 'takeover chance'); await is('c4T19', '46', 'rounds from 10 to 90'); await page.evaluate(() => document.getElementById('c4Cv').scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(400);
  if (!reducedMotion) ok(await page.evaluate(() => { const b = document.getElementById('c4Cv').getBoundingClientRect(); return b.top < innerHeight && b.bottom > 0; }), `${tag}: the chart is on screen before play`);
  const now = async () => Number((await text('c4T')).match(/\d+/)[0]);
  await click('c4Play'); await page.waitForTimeout(500); const a = await now();
  if (reducedMotion) { ok(a === 150, `${tag}: play must jump to the end, at ${a}`); await page.waitForTimeout(300); ok(await now() === 150, `${tag}: nothing moves under reduced motion`); }
  else { ok(a > 0 && a < 60, `${tag}: play runs, at ${a}`); await click('c4Play'); const b = await now(); await page.waitForTimeout(300); ok(await now() === b, `${tag}: pause holds`); }
  await set('c4R', 1); await is('c4Win', '5%', 'neutral takeover'); await set('c4R', 1.1); await click('c4New');
  await is('c5Ex', '5.0%', 'neutral exact'); await set('c5R', 1.1); await is('c5Ex', '25%', 'exact r = 1.1'); await set('c5R', 0.9); await click('c5New'); await set('c5R', 1);
  await is('c8Li', '1', 'linked'); await click('c8W'); await is('c8Li', '2', 'linked with a mountain'); await click('c8W'); await click('c8New');
  await is('c9R', '2.3', 'luck range at 3,000 years'); await set('c9A', 96); await set('c9B', 80); await set('c9T', 10); await click('c9New'); await set('c9A', 86); await set('c9B', 86); await set('c9T', 3);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { over: document.documentElement.scrollWidth - innerWidth, bad: [], svg: [], glyph: [] };
    document.querySelectorAll('.read b, .say, figure.dia svg text, .words .row:not(.hd) code').forEach(e => { if (!e.textContent.trim()) out.bad.push('empty ' + (e.id || e.outerHTML.slice(0, 60))); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab label').forEach(e => { const b = e.getBoundingClientRect(); if (b.height && b.height < 47.5) out.bad.push('small ' + (e.id || e.textContent).slice(0, 20) + ' ' + b.height); });
    document.querySelectorAll('.ctl label.rng, .words .row, .read div, .rules label').forEach(e => { if (e.scrollWidth > e.clientWidth + 1) out.bad.push('spill ' + e.textContent.slice(0, 40)); });
    document.querySelectorAll('figure.dia svg').forEach(s => { const S = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].map(e => [e, e.getBoundingClientRect()]);
      T.forEach(([e, b], i) => { if (b.left < S.left - 1 || b.right > S.right + 1 || b.bottom > S.bottom + 1 || b.top < S.top - 1) out.svg.push('outside ' + e.textContent);
        if (parseFloat(e.getAttribute('font-size')) * S.width / 360 < 11) out.svg.push('tiny ' + e.textContent);
        for (let j = 0; j < i; j++) { const c = T[j][1]; if (Math.min(b.right, c.right) - Math.max(b.left, c.left) > 1.5 && Math.min(b.bottom, c.bottom) - Math.max(b.top, c.top) > 4) out.svg.push('overlap ' + e.textContent + ' / ' + T[j][0].textContent); } }); });
    // phonetic symbols: each must draw something different from the "missing glyph" box, in the fonts the page asks for
    const cv = document.createElement('canvas'); cv.width = cv.height = 60; const c = cv.getContext('2d', { willReadFrequently: true });
    const ink = (s, f) => { c.clearRect(0, 0, 60, 60); c.font = '32px ' + f; c.textBaseline = 'middle'; c.fillText(s, 8, 30); return [...c.getImageData(0, 0, 60, 60).data].filter((v, i) => i % 4 === 3).map(v => (v > 80 ? 1 : 0)).join(''); };
    for (const sel of ['.words code', 'svg text.ipa', '.ch p', '#c3Obs']) { const f = getComputedStyle(document.querySelector(sel)).fontFamily, box = ink('\u{10FFFE}', f), none = ink('\uE123', f);
      for (const s of [...'ʰɕŋʔθðʃɪɑḱḗḫṓþǎẽ']) { const g = ink(s, f); if (!g.includes('1') || g === box || g === none) out.glyph.push(sel + ' ' + s); } }
    // the same for every symbol the page really shows in diagrams, tables and read-outs, letter plus marks taken together; a mark must also change the drawing of its bare letter
    const seg = new Intl.Segmenter('en', { granularity: 'grapheme' }), shown = new Set(); out.n = 0;
    document.querySelectorAll('svg text.ipa, .words code, #c3Obs, #c3Mc').forEach(e => { for (const { segment: s } of seg.segment(e.textContent)) if (/[^\x00-\x7f]/.test(s) && !/[\u4e00-\u9fff\u2010-\u203f]/.test(s)) shown.add(s); });
    { const f = getComputedStyle(document.querySelector('.words code')).fontFamily, box = ink('\u{10FFFE}', f), none = ink('\uE123', f);
      for (const s of [...shown, ...(window.CHANGE_WORDS.HAN.map(w => w.sh).join('') + 'm̥ḗ₂ềắặỏã').match(/[^\x00-\x7f]\p{M}*|\w\p{M}+/gu)]) { out.n++; const g = ink(s, f), bare = s.normalize('NFD').replace(/\p{M}/gu, '');
        if (!g.includes('1') || g === box || g === none || (bare !== s.normalize('NFD') && g === ink(bare, f))) out.glyph.push('shown ' + s); } }
    const txt = document.body.innerText; out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b|\{=?\w+\}|&#x/g) || []).slice(0, 5); return out;
  });
  ok(r.over <= 1, `${tag}: horizontal overflow ${r.over}px`); ok(!r.bad.length, `${tag}: ${r.bad.slice(0, 6).join(' | ')}`); ok(!r.svg.length, `${tag}: diagrams ${r.svg.slice(0, 6).join(' | ')}`);
  ok(r.n > 25, `${tag}: only ${r.n} displayed symbols were tested`); ok(!r.glyph.length, `${tag}: symbols that do not display ${r.glyph.join()}`); ok(!r.raw.length, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') { // Han characters are expected as examples only: no run of Chinese longer than an example phrase, no Chinese punctuation
    const s = await page.evaluate(() => document.body.innerText.match(/[\u4e00-\u9fff]{5,}|[，。；：「」]/g) || []); ok(!s.length, `${tag}: untranslated Chinese ${s.slice(0, 4).join(' ')}`); }
}

(async () => {
  const srv = await serve(), browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, red] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', true], [390, 'zh', true], [1280, 'zh', true], [1280, 'en', true]]) {
      const tag = `${lang}@${w}${red ? ' reduced' : ''}`, page = await open(browser, w, lang, red);
      await sweep(page, tag, lang);
      if (SHOT && !red) for (const sel of ['#lab2', '#lab3', '#lab4', '#lab5', '#lab8', '#lab9', '#dg-rhyme', '#dg-chain', '#dg-hundred', '#dg-loop', '#dg-cline', '#dg-tone', '#dg-viet', '#dg-tree', '#dg-corr', '.hero', '#ch1']) { if (sel === '#ch1' && w !== 390) continue; await page.locator(sel).first().scrollIntoViewIfNeeded(); await page.waitForTimeout(120); await page.locator(sel).first().screenshot({ path: `${SHOT}/${lang}-${w}-${sel.slice(1)}.png` }); }
      await drive(page, tag, red); await sweep(page, tag + ' after use', lang);
      ok(!page.__errors.length, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`); await page.__ctx.close();
    }
  } finally { await browser.close(); srv.close(); clearTimeout(guard); }
  if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
  console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
