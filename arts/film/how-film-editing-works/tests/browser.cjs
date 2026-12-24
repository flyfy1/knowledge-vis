'use strict';
// Browser test for "How film editing works". zh and en at 1280, 390 and 320 px, plus reduced motion; then playback, the blinking patch and the counting film.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/film/how-film-editing-works/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19031; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/arts/film/how-film-editing-works/', PORT = Number(process.env.ESSAY_PORT || 19031);
const SHOT = process.env.SHOT_DIR || '', TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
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
    for (const l of document.querySelectorAll('.ctl label, .btns, .snd, .vol, .steps, .read div')) { const b = l.getBoundingClientRect(); for (const ch of l.children) { const c = ch.getBoundingClientRect(); if (c.width && (c.right > b.right + 1 || c.left < b.left - 1)) out.push('child outside ' + (ch.id || ch.tagName)); } }
    for (const e of document.querySelectorAll('.ch p, .ch li, .law, h1, h2, h3, figcaption, footer p, button')) if (e.scrollWidth > e.clientWidth + 1) out.push('text overflow ' + (e.dataset.i18nHtml || e.dataset.i18n || e.id));
    for (const e of document.querySelectorAll('.read b, .say, .ctl output, .lab button')) if (!e.textContent.trim() || /NaN|undefined|Infinity|\{/.test(e.textContent)) out.push('bad readout ' + e.id + ' ' + e.textContent);
    if (/\b(ch\d+x?|dg|ui|u|au)\.[a-z]/.test(document.body.innerText)) out.push('raw copy key visible');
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
const patch = page => page.evaluate(() => window.__filmPatch());
const hash = (page, id) => page.evaluate(i => document.getElementById(i).toDataURL().length + document.getElementById(i).toDataURL().slice(-4000), id);
const drawn = (page, id) => page.waitForFunction(i => { const f = document.getElementById(i), c = f.querySelector('canvas'), r = (c || f).getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return false; if (!c) return true; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
// poll up to 5 s for a condition instead of a fixed wait
const until = async (f, ms) => { const end = Date.now() + (ms || 5000); while (Date.now() < end) { if (await f()) return true; await new Promise(r => setTimeout(r, 40)); } return false; };
const show = async (page, id) => { await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center' })); await drawn(page, await page.$eval('#' + id, e => e.closest('figure').id)); await page.evaluate(() => new Promise(r => { let n = 0; const f = () => (++n > 5 ? r() : requestAnimationFrame(f)); f(); })); };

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
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, { page, errs } = await open(lang, w, reduced);
      ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior) === (reduced ? 'auto' : 'smooth'), tag + ' scroll behaviour');
      await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      let p = await patch(page); ok(!p.mode && !p.armed, tag + ' patch off at load'); ok(await page.evaluate(() => [...document.querySelectorAll('.play')].every(b => b.getAttribute('aria-pressed') === 'false')), tag + ' nothing plays at load');
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag}: ${m}`)); checks++;
      if (SHOT) {
        for (const s of await page.$$('figure.lab, figure.dia')) { const id = await s.getAttribute('id'); await s.scrollIntoViewIfNeeded(); ok(await drawn(page, id), `${tag} ${id} drawn`); if (w !== 390) await s.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
        await page.evaluate(() => scrollTo(0, 0)); if (w !== 390) await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
      }
      for (const [id, lo, hi, d] of await page.$$eval('.ctl input[type=range]', l => l.map(e => [e.id, e.min, e.max, e.defaultValue]))) for (const v of [lo, hi, d]) { await set(page, id, v); if (v !== d) (await page.$$eval('.read b, .ctl output, .say', l => l.filter(e => !e.textContent.trim() || /NaN|undefined|Infinity|\{/.test(e.textContent)).map(e => e.id))).forEach(b => fails.push(`${tag} ${id}=${v}: bad ${b}`)); }
      for (const b of await page.$$eval('.btns[role=group] .btn[data-v]', l => l.map(e => e.id))) { await click(page, b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' pressed ' + b); }
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;
      // known states
      await click(page, 'l2b2'); await set(page, 'l2F', 24); ok(await text(page, 'l2N') === '48', tag + ' 48 flashes'); await click(page, 'l2b3'); ok(await text(page, 'l2N') === '72', tag + ' 72 flashes');
      await click(page, 'l4a'); const l1 = await text(page, 'l4L1'); ok(await text(page, 'l4L2') === l1, tag + ' same side keeps left'); await click(page, 'l4c'); ok(await text(page, 'l4L2') !== l1 && /180/.test(await text(page, 'l4T')), tag + ' opposite side flips'); if (SHOT && w === 320) { await show(page, 'l4Cv'); await page.waitForTimeout(150); await shot(page, '#l4Cv', tag + '-axis-opposite'); await click(page, 'l4b'); await page.waitForTimeout(150); await shot(page, '#l4Cv', tag + '-axis-line'); }
      await set(page, 'l5O', 0); ok(/^0/.test(await text(page, 'l5J')), tag + ' no slip, no jump'); await set(page, 'l5O', 8); ok(parseInt(await text(page, 'l5J')) > 20, tag + ' slip jumps: ' + await text(page, 'l5J'));
      await click(page, 'l7late'); ok(/^837$/.test(await text(page, 'l7H')), tag + ' shots an hour ' + await text(page, 'l7H'));
      if (reduced) {
        // the patch cannot be started, and nothing runs: each press moves one still
        for (const b of ['l2Arm', 'l2Slow', 'l2Fast']) { ok(await page.$eval('#' + b, e => e.disabled), tag + ' disabled ' + b); await page.evaluate(i => { const e = document.getElementById(i); e.disabled = false; e.click(); }, b); } p = await patch(page); ok(!p.mode, tag + ' patch never starts');
        for (const k of [1, 3, 5, 6]) { await show(page, `l${k}Cv`); let a = ""; await until(async () => { const b = await hash(page, `l${k}Cv`), same = a === b; a = b; return same; }); await page.waitForTimeout(250); ok(a === await hash(page, `l${k}Cv`), `${tag} lab ${k} still`); await click(page, `l${k}Play`); ok(await until(async () => a !== await hash(page, `l${k}Cv`)), `${tag} lab ${k} steps`); const b = await hash(page, `l${k}Cv`); await page.waitForTimeout(300); ok(b === await hash(page, `l${k}Cv`), `${tag} lab ${k} stays still after a step`); }
        for (let i = 0; i < 20; i++) await click(page, 'l6Play'); ok(await page.$eval('#l6Mark', e => e.disabled), tag + ' marking off');
      }
      if (SHOT && w === 320) for (let k = 0; k < 16; k++) { await show(page, 'l6Cv'); await page.evaluate(k => window.__filmStill(k), k); await page.waitForTimeout(90); if (lang === 'zh') await shot(page, '#l6Cv', `${tag}-film-${String(k + 1).padStart(2, '0')}`); }
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }

    /* playing */
    const { page, errs } = await open('en', 390, false); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
    const playing = () => page.$$eval('.play[aria-pressed=true]', l => l.map(e => e.id).join());
    for (const k of [1, 3, 5, 6]) { await show(page, `l${k}Cv`); const a = await hash(page, `l${k}Cv`); await click(page, `l${k}Play`); ok(await playing() === `l${k}Play`, `lab ${k} is the only one playing: ${await playing()}`); ok(await until(async () => a !== await hash(page, `l${k}Cv`)), `lab ${k} moves`); }
    await click(page, 'l6Play'); ok(!await playing(), 'stop works'); await show(page, 'l1Cv'); await click(page, 'l1Play'); await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); ok(await until(async () => !await playing()), 'leaving the screen stops it');
    // the patch: locked, then unlocked by the warning's button, blinks, stops by button, by itself, off screen, and when another lab plays
    await show(page, 'l2Arm'); ok(await page.$eval('#l2Slow', e => e.disabled) && await page.$eval('#l2Fast', e => e.disabled), 'locked at first'); await click(page, 'l2Arm'); ok(!(await patch(page)).mode, 'unlocking does not start it');
    const flips = ms => page.evaluate(ms => new Promise(r => { const e = document.getElementById('l2Patch'), t0 = performance.now(), at = []; let last = e.style.background; const f = now => { if (e.style.background !== last) { last = e.style.background; at.push(now); } if (now - t0 < ms) requestAnimationFrame(f); else r(at.length); }; requestAnimationFrame(f); }), ms);
    await click(page, 'l2Slow'); const s = await flips(2000); ok(s >= 6 && s <= 9, 'slow: two blinks a second, changes in 2 s: ' + s); await click(page, 'l2Stop'); ok(!(await patch(page)).mode && await flips(400) === 0, 'Stop stops it');
    const box = await page.$eval('#l2Patch', e => { const b = e.getBoundingClientRect(); return b.width * b.height; }); ok(box <= 48 * 48 + 1, 'patch area ' + box);
    await click(page, 'l2Fast'); ok(await flips(500) > 10, 'fast: changes at every redraw'); await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); ok(await until(async () => !(await patch(page)).mode), 'stops off screen');
    await show(page, 'l2Arm'); await click(page, 'l2Slow'); ok(await until(async () => !(await patch(page)).mode, 9500), 'stops by itself after 8 s'); await click(page, 'l2Slow'); await click(page, 'l1Play'); ok(!(await patch(page)).mode, 'another lab stops it'); await click(page, 'l1Play');
    await show(page, 'l2Arm'); await click(page, 'l2Slow'); await page.emulateMedia({ reducedMotion: 'reduce' }); ok(await until(async () => !(await patch(page)).mode) && await page.$eval('#l2Slow', e => e.disabled), 'turning reduced motion on stops it'); await page.emulateMedia({ reducedMotion: 'no-preference' });
    // the patch as rendered: colours, size, rate, and nothing else on the page changing with it, at three widths
    for (const w of [1280, 390, 320]) {
      await page.setViewportSize({ width: w, height: 900 }); await show(page, 'l2Arm'); await page.click('#l2Fast');
      const m = await page.evaluate(() => new Promise(r => {
        const e = document.getElementById('l2Patch'), b = e.getBoundingClientRect(), seen = new Set(), other = new Set(), cv = document.getElementById('l2Cv'), before = cv.toDataURL(); let frames = 0, flips = 0, last = '', t0 = 0;
        const mo = new MutationObserver(l => l.forEach(x => { if (x.target !== e) other.add(x.target.id || x.target.nodeName); })); mo.observe(document.documentElement, { subtree: true, attributes: true, childList: true, characterData: true });
        const lum = c => { const v = c.match(/\d+/g).slice(0, 3).map(x => x / 255).map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
        const f = now => { t0 = t0 || now; const c = getComputedStyle(e).backgroundColor; if (last) { frames++; if (c !== last) flips++; } last = c; seen.add(c); if (now - t0 < 1000) requestAnimationFrame(f); else { mo.disconnect(); const L = [...seen].map(lum); r({ w: b.width, h: b.height, step: Math.max(...L) - Math.min(...L), seen: [...seen], frames, flips, other: [...other], same: before === cv.toDataURL() }); } }; requestAnimationFrame(f);
      }));
      await page.keyboard.press('Escape'); const st = await patch(page), now = await page.$eval('#l2Patch', e => getComputedStyle(e).backgroundColor);
      console.log(`patch rendered at ${w}: ${m.w} x ${m.h} px, luminance change ${m.step.toFixed(4)}, ${m.flips} changes in ${m.frames} frames in 1 s`);
      ok(m.w <= Math.min(48, w / 10) + 0.01 && m.h === m.w && m.w * m.h < 341 * 256 / 4 / 9, `patch size at ${w}: ${m.w}`); ok(m.step > 0.03 && m.step < 0.06, `patch luminance change ${m.step}`); ok(m.flips <= m.frames && m.flips > 10, `patch rate ${m.flips}/${m.frames}`); ok(!m.other.length && m.same, 'only the patch changes: ' + m.other); ok(!st.mode && now === 'rgb(129, 129, 129)', 'Esc stops it at once: ' + now);
    }
    // stopping and starting inside one frame must not leave two loops running
    await page.evaluate(() => { document.getElementById('l2Slow').click(); document.getElementById('l2Stop').click(); document.getElementById('l2Fast').click(); }); ok(await flips(500) > 10, 'restart keeps one loop'); await click(page, 'l2Stop'); await page.setViewportSize({ width: 390, height: 900 });
    // the counting film: press 0.4 s after every cut but the third and the eighth
    await show(page, 'l6Mark'); await click(page, 'l6Play'); const cuts = await page.evaluate(() => window.FilmModels.filmPlan().cuts);
    await page.evaluate(cuts => new Promise(done => { const m = document.getElementById('l6Mark'), want = cuts.filter((_, i) => i !== 2 && i !== 7), t = () => window.__filmTime(); let i = 0; const f = () => { if (i < want.length && t() >= want[i] + 0.4) { m.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); i++; } if (i < want.length) requestAnimationFrame(f); else done(); }; f(); }), cuts);
    ok(await until(async () => !await playing(), 8000), 'film ends'); ok(await text(page, 'l6H') === '13 / 15' && await text(page, 'l6X') === '2' && await text(page, 'l6E') === '0', `counted: ${await text(page, 'l6H')}, missed ${await text(page, 'l6X')}, extra ${await text(page, 'l6E')}`); const lag = parseInt(await text(page, 'l6L')); ok(lag >= 380 && lag <= 520, 'delay read back: ' + lag); await shot(page, '#lab6', 'counted');
    ok(!errs.length, 'playing: ' + errs.slice(0, 3).join(' | ')); await page.close();
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
