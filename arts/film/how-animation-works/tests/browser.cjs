'use strict';
// Browser test for "How does animation work?". zh and en at 1280, 390 and 320 px, plus reduced motion; then playback, and flicker measured on the drawn canvases.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/film/how-animation-works/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19083; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/arts/film/how-animation-works/', PORT = Number(process.env.ESSAY_PORT || 19083);
const SHOT = process.env.SHOT_DIR || '', TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const LIMIT = 341 * 256 / 4 / 9; // a ninth of the area WCAG 2.2 allows to flash
const fails = []; let checks = 0; const ok = (c, m) => { checks++; if (!c) fails.push(m); };

const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(res);
});
const errorsOf = page => { const e = []; page.on('console', m => { if (m.type() === 'error' && !/favicon|pagefind|page-provenance/.test(m.text() + (m.location().url || ''))) e.push(m.text() + ' ' + (m.location().url || '')); }); page.on('pageerror', x => e.push('page error: ' + x.message)); page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) e.push(r.status() + ' ' + r.url()); }); return e; };

async function layout(page) {
  return page.evaluate(() => {
    const out = []; if (document.documentElement.scrollWidth > innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('button, input[type=range], .toc a, a.back')) { const b = e.getBoundingClientRect(); if (b.width && (b.width < 47.5 || b.height < 47.5)) out.push(`small target ${e.id || e.className} ${b.width.toFixed(0)}x${b.height.toFixed(0)}`); }
    for (const l of document.querySelectorAll('.ctl label, .btns, .snd, .read div')) { const b = l.getBoundingClientRect(); for (const ch of l.children) { const c = ch.getBoundingClientRect(); if (c.width && (c.right > b.right + 1 || c.left < b.left - 1)) out.push('child outside ' + (ch.id || ch.tagName)); } }
    for (const e of document.querySelectorAll('.ch p, .ch li, .law, h1, h2, h3, figcaption, footer p, button')) if (e.scrollWidth > e.clientWidth + 1) out.push('text overflow ' + (e.dataset.i18nHtml || e.dataset.i18n || e.id));
    for (const e of document.querySelectorAll('.read b, .say, .ctl output, .lab button')) if (!e.textContent.trim() || /NaN|undefined|Infinity|\{/.test(e.textContent)) out.push('bad readout ' + e.id + ' ' + e.textContent);
    if (/\b(ch\d+x?|dg|ui|u|pl)\.[a-z]/.test(document.body.innerText)) out.push('raw copy key visible');
    for (const fig of document.querySelectorAll('figure.dia')) {
      const svg = fig.querySelector('svg'), vb = svg.viewBox.baseVal, k = svg.getBoundingClientRect().width / vb.width, boxes = [];
      for (const t of svg.querySelectorAll('text')) { const s = t.textContent.trim(), b = t.getBBox(); if (!s) out.push(fig.id + ' empty label'); if (parseFloat(t.getAttribute('font-size')) * k < 11) out.push(`${fig.id} small "${s}"`); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5 || b.y < -0.5 || b.y + b.height > vb.height + 0.5) out.push(`${fig.id} outside "${s}"`); for (const o of boxes) if (b.x < o.b.x + o.b.width && o.b.x < b.x + b.width && b.y + 3 < o.b.y + o.b.height && o.b.y + 3 < b.y + b.height) out.push(`${fig.id} overlap "${s}" / "${o.s}"`); boxes.push({ s, b }); }
    }
    return out;
  });
}
const scrollAll = async page => { const h = await page.evaluate(() => document.body.scrollHeight); for (let y = 0; y < h; y += 700) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(30); } };
const text = (page, id) => page.evaluate(id => document.getElementById(id).textContent, id);
const click = (page, id) => page.evaluate(i => document.getElementById(i).click(), id);
const set = (page, id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
const hash = (page, id) => page.evaluate(i => document.getElementById(i).toDataURL(), id);
const drawn = (page, id) => page.waitForFunction(i => { const f = document.getElementById(i), c = f.querySelector('canvas'), r = (c || f).getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return false; if (!c) return true; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
const until = async (f, ms) => { const end = Date.now() + (ms || 5000); while (Date.now() < end) { if (await f()) return true; await new Promise(r => setTimeout(r, 40)); } return false; };
const frames = (page, n) => page.evaluate(n => new Promise(r => { let k = 0; const f = () => (++k > n ? r() : requestAnimationFrame(f)); f(); }), n);
const show = async (page, id) => { await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center' })); await drawn(page, await page.$eval('#' + id, e => e.closest('figure').id)); await frames(page, 5); };
// Read the canvas at every redraw for `ms`. A swing is a change of relative luminance of 0.1 or more since the last turning point; a flash is two.
// Returns the largest number of pixels that had more than three flashes inside any one second, and the largest number that changed at all.
const flicker = (page, id, ms) => page.evaluate(([id, ms]) => new Promise(done => {
  const cv = document.getElementById(id), c = cv.getContext('2d', { willReadFrequently: true }), W = cv.width, H = cv.height, N = W * H, lin = new Float32Array(256); for (let i = 0; i < 256; i++) { const v = i / 255; lin[i] = v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }
  const bg = [15, 18, 25], lo = new Float32Array(N), hi = new Float32Array(N), dir = new Int8Array(N), at = new Float64Array(N * 7).fill(-1e9), hits = new Uint8Array(N), hot = new Uint8Array(N); let t0 = 0, seen = 0, first = true;
  const step = now => {
    t0 = t0 || now; const d = c.getImageData(0, 0, W, H).data; seen++;
    for (let i = 0, k = 0; i < N; i++, k += 4) {
      const a = d[k + 3] / 255, L = 0.2126 * lin[Math.round(d[k] * a + bg[0] * (1 - a))] + 0.7152 * lin[Math.round(d[k + 1] * a + bg[1] * (1 - a))] + 0.0722 * lin[Math.round(d[k + 2] * a + bg[2] * (1 - a))];
      if (first) { lo[i] = hi[i] = L; continue; } if (L < lo[i]) lo[i] = L; if (L > hi[i]) hi[i] = L;
      const up = dir[i] !== 1 && L - lo[i] >= 0.1, down = dir[i] !== -1 && hi[i] - L >= 0.1; if (!up && !down) continue;
      dir[i] = up ? 1 : -1; lo[i] = hi[i] = L; const j = i * 7 + (hits[i] % 7); if (hits[i] >= 6 && now - at[i * 7 + ((hits[i] - 6) % 7)] <= 1000) hot[i] = 1; at[j] = now; hits[i] = hits[i] < 249 ? hits[i] + 1 : 242;
    }
    first = false; if (now - t0 < ms) requestAnimationFrame(step); else { let h = 0, m = 0; for (let i = 0; i < N; i++) { h += hot[i]; m += hits[i] ? 1 : 0; } done({ hot: h, moved: m, seen, px: N }); }
  }; requestAnimationFrame(step);
}), [id, ms]);

(async () => {
  await new Promise((r, j) => { srv.once('error', j); srv.listen(PORT, '127.0.0.1', r); });
  const base = `http://127.0.0.1:${PORT}`, browser = await chromium.launch();
  const open = async (lang, w, reduced) => {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' }), errs = errorsOf(page);
    await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) { /* none */ } }, lang);
    await page.goto(base + REL); await page.waitForFunction(() => window.__essayReady === true);
    return { page, errs };
  };
  const shot = async (page, sel, name) => { if (SHOT) await (await page.$(sel)).screenshot({ path: path.join(SHOT, name + '.png') }); };
  try {
    for (const lang of ['zh', 'en']) for (const [w, reduced] of [[1280, false], [390, false], [320, false], [390, true]]) {
      const tag = `${lang}@${w}${reduced ? '-reduced' : ''}`, { page, errs } = await open(lang, w, reduced);
      ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior) === (reduced ? 'auto' : 'smooth'), tag + ' scroll behaviour');
      await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      ok(await page.evaluate(() => [...document.querySelectorAll('.play')].every(b => b.getAttribute('aria-pressed') === 'false')), tag + ' nothing plays at load');
      for (const k of [1, 2, 3, 4, 5, 6]) { await show(page, `l${k}Cv`); const a = await hash(page, `l${k}Cv`); await frames(page, 20); ok(a === await hash(page, `l${k}Cv`), `${tag} lab ${k} still at load`); }
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag}: ${m}`)); checks++;
      if (SHOT) {
        for (const s of await page.$$('figure.lab, figure.dia')) { const id = await s.getAttribute('id'); await s.scrollIntoViewIfNeeded(); ok(await drawn(page, id), `${tag} ${id} drawn`); if (w !== 390) await s.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
        await page.evaluate(() => scrollTo(0, 0)); if (w !== 390) await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
      }
      for (const [id, lo, hi, d] of await page.$$eval('.ctl input[type=range]', l => l.map(e => [e.id, e.min, e.max, e.defaultValue]))) for (const v of [lo, hi, d]) { await set(page, id, v); if (v !== d) (await page.$$eval('.read b, .ctl output, .say', l => l.filter(e => !e.textContent.trim() || /NaN|undefined|Infinity|\{/.test(e.textContent)).map(e => e.id))).forEach(b => fails.push(`${tag} ${id}=${v}: bad ${b}`)); }
      for (const b of await page.$$eval('.btns[role=group] .btn[data-v]', l => l.map(e => e.id))) { await click(page, b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' pressed ' + b); }
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;
      // known states
      await click(page, 'l1ball'); ok(/^56/.test(await text(page, 'l1H1')) && await text(page, 'l1N') === '6', tag + ' 0.75: 56 cm, 6 hits'); await click(page, 'l1dead'); ok(/^0/.test(await text(page, 'l1H1')), tag + ' dead ball'); await set(page, 'l1E', 0.5); ok(await page.$$eval('#l1ball,#l1dead,#l1up', l => l.every(b => b.getAttribute('aria-pressed') === 'false')), tag + ' presets let go');
      await click(page, 'l2grav'); ok(await text(page, 'l2S') === await text(page, 'l2G') && await text(page, 'l2S') === '1 · 3 · 5 · 7', tag + ' 1 3 5 7'); await click(page, 'l3solid'); ok(await text(page, 'l3V') === '100%', tag + ' volume kept'); await click(page, 'l3flat'); ok(await text(page, 'l3A') === '100%', tag + ' area kept');
      await click(page, 'l4go'); await set(page, 'l4K', 4); ok(/^20/.test(await text(page, 'l4L')) && await text(page, 'l4P') === '50%', tag + ' 20 pictures late'); await click(page, 'l5even'); await set(page, 'l5N', 3); ok(await text(page, 'l5F') === '25%' && await text(page, 'l5L') === '25%', tag + ' equal steps'); await click(page, 'l6h2'); await set(page, 'l6M', 90); ok(await text(page, 'l6P') === '129,600' && await text(page, 'l6D') === '64,800', tag + ' 64,800 drawings');
      if (reduced) for (const k of [1, 2, 3, 4, 5]) {
        await show(page, `l${k}Cv`); const a = await hash(page, `l${k}Cv`); await click(page, `l${k}Play`); if (k === 4 || k === 1 || k === 3) await click(page, `l${k}Play`); ok(await until(async () => a !== await hash(page, `l${k}Cv`)), `${tag} lab ${k} steps`); const b = await hash(page, `l${k}Cv`); await page.waitForTimeout(250); ok(b === await hash(page, `l${k}Cv`), `${tag} lab ${k} stays still after a step`); ok(await page.getAttribute(`#l${k}Play`, 'aria-pressed') === 'false', `${tag} lab ${k} never plays`);
      }
      if (SHOT && w === 320 && lang === 'zh') {
        for (const [b, cv, n] of [['l1up', 1, 'up'], ['l1dead', 1, 'dead'], ['l2slow', 2, 'slow'], ['l2grav', 2, 'grav'], ['l3solid', 3, 'solid'], ['l3none', 3, 'none'], ['l4stop', 4, 'stop'], ['l5over', 5, 'over'], ['l5under', 5, 'under'], ['l5even', 5, 'even'], ['l6h3', 6, 'threes']]) { await click(page, b); if (n === 'solid') await set(page, 'l3H', 40); await show(page, `l${cv}Cv`); await shot(page, `#l${cv}Cv`, `${tag}-state-${cv}-${n}`); }
        await set(page, 'l5N', 11); await show(page, 'l5Cv'); await shot(page, '#l5Cv', `${tag}-state-5-eleven`); for (const [b, k, ms] of [['l1ball', 1, 900], ['l3flat', 3, 620], ['l4go', 4, 700]]) { await click(page, b); await show(page, `l${k}Cv`); await click(page, `l${k}Play`); await page.waitForTimeout(ms); await click(page, `l${k}Play`); await frames(page, 3); await shot(page, `#l${k}Cv`, `${tag}-mid-${k}`); }
      }
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }

    /* playing */
    const { page, errs } = await open('en', 390, false); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
    const playing = () => page.$$eval('.play[aria-pressed=true]', l => l.map(e => e.id).join());
    for (const k of [1, 2, 3, 4, 5]) { await show(page, `l${k}Cv`); const a = await hash(page, `l${k}Cv`); await click(page, `l${k}Play`); ok(await playing() === `l${k}Play`, `lab ${k} is the only one playing: ${await playing()}`); ok(await until(async () => a !== await hash(page, `l${k}Cv`)), `lab ${k} moves`); }
    ok(await until(async () => !await playing(), 6000), 'lab 5 stops by itself'); await show(page, 'l4Cv'); await click(page, 'l4Play'); await click(page, 'l5Play'); ok(await playing() === 'l5Play', 'another lab stops it'); await click(page, 'l5Play');
    await show(page, 'l4Cv'); await click(page, 'l4Play'); await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); ok(await until(async () => !await playing()), 'leaving the screen stops it');
    await show(page, 'l4Cv'); await click(page, 'l4Play'); await page.emulateMedia({ reducedMotion: 'reduce' }); ok(await until(async () => !await playing()), 'turning reduced motion on stops it'); await page.emulateMedia({ reducedMotion: 'no-preference' });
    /* flicker, measured on what is drawn, at every lab's extremes and pressed again and again */
    for (const w of [1280, 390, 320]) {
      await page.setViewportSize({ width: w, height: 900 });
      for (const [k, name, prep, ms] of [[1, 'ball 0.8 (the worst found in a sweep of every setting)', { l1E: 0.8 }, 3400], [1, 'highest bounce', { l1E: 1.1 }, 3400], [1, 'many small bounces', { l1E: 0.55 }, 2600], [2, 'equal', { l2P1: 4, l2P2: 8, l2P3: 12 }, 1500], [2, 'back and forth', { l2P1: 16, l2P2: 0, l2P3: 16 }, 1500], [3, 'flattest', { l3H: 40 }, 2600], [3, 'round', { l3H: 100 }, 2600], [4, 'stiff', { l4K: 0 }, 3600], [4, 'most delay', { l4K: 4 }, 3600], [5, 'overshoot', { l5A: 5, l5B: 0, l5N: 11 }, 2200], [5, 'wobble', { l5A: 5, l5B: 5, l5N: 11 }, 2200]]) {
        for (const [id, v] of Object.entries(prep)) await set(page, id, v); await show(page, `l${k}Cv`); if (await playing()) await click(page, `l${k}Play`);
        // keep pressing Play as soon as it ends: the worst a reader can do
        await page.evaluate(id => { const b = document.getElementById(id); clearInterval(window.__again); b.click(); window.__again = setInterval(() => { if (b.getAttribute('aria-pressed') === 'false') b.click(); }, 30); }, `l${k}Play`);
        const m = await flicker(page, `l${k}Cv`, ms); await page.evaluate(() => clearInterval(window.__again)); if (await playing()) await click(page, `l${k}Play`);
        console.log(`flicker at ${w}, lab ${k} ${name}: ${m.hot} px flash more than 3 times in a second; ${m.moved} of ${m.px} px ever change; ${m.seen} redraws read`);
        ok(m.moved > 50 && m.seen > ms / 100, `measured ${k} ${name}`); ok(m.hot < LIMIT, `flicker ${w} lab ${k} ${name}: ${m.hot} px, limit ${LIMIT.toFixed(0)}`);
      }
    }
    // the meter itself must see a flash when there is one: a hidden 100 x 100 test canvas, never on screen
    const probe = await page.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 100; c.id = 'probe'; c.style.cssText = 'position:absolute;left:-9999px'; document.body.append(c); let n = 0; const x = c.getContext('2d'); window.__p = setInterval(() => { x.fillStyle = n++ % 2 ? '#ffffff' : '#000000'; x.fillRect(0, 0, 100, 100); }, 60); return true; });
    const pm = await flicker(page, 'probe', 2000); await page.evaluate(() => clearInterval(window.__p)); console.log(`meter check: ${pm.hot} of 10000 px of a blinking test canvas found`); ok(probe && pm.hot === 10000, 'the meter sees a flash: ' + pm.hot);
    ok(!errs.length, 'playing: ' + errs.slice(0, 3).join(' | ')); await page.close();
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
