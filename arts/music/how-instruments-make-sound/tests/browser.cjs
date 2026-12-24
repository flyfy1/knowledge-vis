'use strict';
// Browser test for "How instruments make sound". zh and en at 1280, 390 and 320 px, plus reduced motion; then the sound engine.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/music/how-instruments-make-sound/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19070; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/arts/music/how-instruments-make-sound/', PORT = Number(process.env.ESSAY_PORT || 19070);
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
    for (const l of document.querySelectorAll('.ctl label, .btns, .snd, .vol, .row, .read div')) { const b = l.getBoundingClientRect(); for (const ch of l.children) { const c = ch.getBoundingClientRect(); if (c.width && (c.right > b.right + 1 || c.left < b.left - 1)) out.push('child outside ' + (ch.id || ch.tagName)); } }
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
const set = (page, id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
const text = (page, id) => page.evaluate(id => document.getElementById(id).textContent, id);
const click = (page, id) => page.evaluate(i => document.getElementById(i).click(), id);
const audio = page => page.evaluate(() => window.__instrumentAudio());
const drawn = (page, id) => page.waitForFunction(i => { const c = document.querySelector(`#${i} canvas`); if (!c) return true; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);

(async () => {
  await new Promise((r, j) => { srv.once('error', j); srv.listen(PORT, '127.0.0.1', r); });
  const base = `http://127.0.0.1:${PORT}`, browser = await chromium.launch();
  const open = async (lang, w, reduced) => {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' }), errs = errorsOf(page);
    await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) { /* none */ } }, lang);
    await page.goto(base + REL); await page.waitForFunction(() => window.__essayReady === true);
    return { page, errs };
  };
  const shot = async (page, sel, name) => { if (!SHOT) return; await page.$eval(sel, e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(160); await (await page.$(sel)).screenshot({ path: path.join(SHOT, name + '.png') }); };
  try {
    for (const lang of ['zh', 'en']) for (const [w, reduced] of [[1280, false], [390, false], [320, false], [390, true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, { page, errs } = await open(lang, w, reduced);
      ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior) === (reduced ? 'auto' : 'smooth'), tag + ' scroll behaviour');
      await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      await scrollAll(page);
      (await layout(page)).forEach(m => fails.push(`${tag}: ${m}`)); checks++;
      for (const s of await page.$$('figure.lab')) { const id = await s.getAttribute('id'); await s.scrollIntoViewIfNeeded(); ok(await drawn(page, id), `${tag} ${id} drawn`); }
      if (SHOT && !reduced) { for (const id of await page.$$eval('figure.lab, figure.dia', l => l.map(e => e.id))) await shot(page, '#' + id, `${tag}-${id}`); await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) }); }
      ok(!(await audio(page)).ctx, tag + ' no audio context before a press');
      const ids = await page.$$eval('.ctl input[type=range]', l => l.map(e => [e.id, e.min, e.max, e.defaultValue]));
      for (const [id, lo, hi, d] of ids) for (const v of [lo, hi, d]) { await set(page, id, v); ok(!(await page.$$eval('.read b, .say, output', l => l.some(e => !e.textContent.trim() || /NaN|undefined|Infinity|\{|—$/.test(e.textContent)))) , `${tag} ${id}=${v} readouts`); }
      const pressed = await page.$$eval('.btns[role=group] .btn[aria-pressed=true]', l => l.map(e => e.id));
      for (const b of await page.$$eval('.btns[role=group] .btn[data-v]', l => l.map(e => e.id))) { await click(page, b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' pressed ' + b); }
      for (const b of ['l2T', 'l3E', 'l5R']) { await click(page, b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' toggled ' + b); }
      ok(!(await audio(page)).ctx, tag + ' choosing and dragging makes no sound');
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;
      if (SHOT && w === 320) for (const k of [1, 2, 3, 4, 5]) await shot(page, '#lab' + k, `${tag}-driven-lab${k}`);
      ok(/1,\d\d\d/.test(await text(page, 'l5U')), tag + ' backwards: loudest at the end: ' + await text(page, 'l5U'));
      for (const b of ['l2T', 'l3E', 'l5R', ...pressed]) await click(page, b);
      // known states
      const say = i => text(page, `l${i}Say`), has = async (id, re, m) => ok(re.test(await text(page, id)), `${tag} ${m}: ${await text(page, id)}`);
      await has('l1O', /6.*660/, 'pipa: sixth partial of 110 Hz'); await has('l1P', /^12%/, 'pipa: first partial 12%'); await click(page, 'l1flat'); await has('l1P', /^49%/, 'flat: 49%'); await click(page, 'l1guitar'); await has('l1P', /^92%/, 'guitar: 92%'); await click(page, 'l1pipa');
      await has('l2F', /^438\.8/, 'N 100'); await has('l2C', /A4.*−4\.7/, 'cents'); await set(page, 'l2N', 99); await has('l2F', /^443\.2/, 'N 99'); await click(page, 'l2T'); await has('l2F', /^440\.0/, 'tuned'); await click(page, 'l2T'); await set(page, 'l2N', 100); await set(page, 'l2K', 0); await has('l2A', /^100%/, 'no trips'); if (SHOT && w === 320) await shot(page, '#lab2', `${tag}-lab2-start`); await set(page, 'l2K', 20);
      await set(page, 'l3L', 50); await has('l3O', /^343\.0/, '0.5 m open'); await has('l3C', /^171\.5/, '0.5 m closed'); await has('l3D', /^1,200/, 'octave'); await click(page, 'l3E'); ok(!/1,200/.test(await text(page, 'l3D')), tag + ' less than an octave'); await click(page, 'l3E'); await click(page, 'l3r2'); await has('l3F', /^514\.5/, 'closed, step 2 is three times'); await click(page, 'l3r1'); await set(page, 'l3L', 60);
      await click(page, 'l4timp'); await has('l4X', /^0 /, 'timpani on the rungs'); await set(page, 'l4R', 0); await has('l4M', /^0$/, 'timpani, centre'); if (SHOT && w === 320) await shot(page, '#lab4', `${tag}-lab4-dead`); await click(page, 'l4plain'); await has('l4M', /^3$/, 'plain, centre'); await set(page, 'l4R', 30); await set(page, 'l4G', 0.53); const x = parseFloat(await text(page, 'l4X')); ok(x > 50, tag + ' plain skin off the rungs ' + x);
      await click(page, 'l5anone'); await has('l5H', /^0/, 'nothing left of the start'); await click(page, 'l5abar'); await has('l5H', /^5\.0%/, 'share of the start');
      // the slow run of the pulse
      await page.$eval('#lab3', e => e.scrollIntoView({ block: 'center' })); await set(page, 'l3P', 0); await click(page, 'l3Run'); await page.waitForTimeout(700); const p1 = Number(await page.$eval('#l3P', e => e.value)); if (reduced) { ok(p1 === 0, tag + ' reduced motion: pulse does not glide: ' + p1); await page.waitForTimeout(500); ok(await page.$eval('#l3P', e => Number(e.value)) === 1.5, tag + ' reduced motion: moves one trip at a time'); } else ok(p1 > 0.2 && p1 < 3, tag + ' pulse runs: ' + p1); await click(page, 'l3Run'); const p2 = await page.$eval('#l3P', e => e.value); await page.waitForTimeout(150); ok(await page.$eval('#l3P', e => e.value) === p2, tag + ' pulse halts');
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }

    /* the sound engine */
    {
      const { page, errs } = await open('en', 390, false); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      const go = async id => { await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); await page.click('#' + id); };
      const until = (f, arg) => page.waitForFunction(f, arg, { timeout: 5000 }).then(() => true, () => false), sounding = id => until(i => window.__instrumentAudio().sounding.join() === i, id);
      for (let k = 1; k <= 5; k++) { await go(`l${k}Play`); ok(await sounding(`l${k}Play`), `lab ${k} sounds, and alone`); const a = await audio(page); ok(a.playing.join() === `l${k}Play` && a.log.slice(-1)[0].peak <= 0.3001 && a.log.slice(-1)[0].peak > 0.03, `lab ${k} level ${a.log.slice(-1)[0].peak}`); ok(a.target * 0.3 < 0.2, 'quiet at the start setting'); }
      ok(await until(() => !window.__instrumentAudio().playing.length), 'a sound ends by itself');
      await go('l1Play'); await sounding('l1Play'); const c0 = (await audio(page)).log.length; await click(page, 'l1flat'); ok(await until(n => window.__instrumentAudio().log.length > n, c0), 'a new body while playing starts the new sound'); await page.click('#l1Play'); ok(!(await audio(page)).playing.length, 'stop works');
      await set(page, 'l1Vol', 100); await page.waitForTimeout(150); let a = await audio(page); ok(a.target * 0.3 <= 0.7501 && await page.$eval('#l5Vol', e => e.value) === '100', 'full volume stays under 0.75, and moves everywhere'); await set(page, 'l1Vol', 0); ok((await audio(page)).target === 0, 'volume to zero'); await set(page, 'l1Vol', 50);
      await go('l3Play'); await sounding('l3Play'); await page.evaluate(() => scrollTo(0, 0)); ok(await until(() => !window.__instrumentAudio().playing.length), 'leaving the screen stops the sound');
      ok(!errs.length, 'sound: ' + errs.slice(0, 3).join(' | ')); await page.close();
    }
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-growth.cjs'), REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
