'use strict';
// Browser test for "Why concert halls sound good". zh and en at 1280, 390 and 320 px, plus reduced motion; then the sound engine.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/architecture/why-concert-halls-sound-good/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19140; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/arts/architecture/why-concert-halls-sound-good/', PORT = Number(process.env.ESSAY_PORT || 19140);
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
const audio = page => page.evaluate(() => window.__hallAudio());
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
      for (const b of ['l2Fl', 'l2M', 'l3D', 'l4B']) { await click(page, b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' toggled ' + b); }
      ok(!(await audio(page)).ctx, tag + ' choosing and dragging makes no sound');
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;
      if (SHOT && w === 320) for (const k of [1, 2, 3, 4, 5]) await shot(page, '#lab' + k, `${tag}-driven-lab${k}`);
      ok(/没有|no single/.test(await text(page, 'l2T')), tag + ' floor and smooth walls: no single T60');
      for (const b of ['l2Fl', 'l2M', 'l3D', 'l4B', ...pressed]) await click(page, b);
      // known states
      const has = async (id, re, m) => ok(re.test(await text(page, id)), `${tag} ${m}: ${await text(page, id)}`), dot1 = async id => parseFloat(await text(page, id));
      await has('l1G', /^21 /, 'first gap'); await has('l1F', /侧墙|side wall/, 'side first'); await set(page, 'l1H', 8); await has('l1F', /天花板|ceiling/, 'low ceiling first'); await has('l1Say', /天花板|ceiling/, 'sentence follows'); if (SHOT && w === 320) await shot(page, '#lab1', `${tag}-lab1-low`); await set(page, 'l1H', 18); await set(page, 'l1X', 0); await set(page, 'l1W', 36); await has('l1Say', /35/, 'late gap named'); await set(page, 'l1W', 23); await set(page, 'l1X', 35);
      await has('l2S', /^2\.7/, 'Sabine'); await has('l2E', /^2\.3/, 'Eyring'); await has('l2T', /^2\.4/, 'counted'); await set(page, 'l2A', 80); await page.waitForFunction(() => /^0\.83/.test(document.getElementById('l2S').textContent), null, { timeout: 5000 }).catch(() => {}); await has('l2S', /^0\.83/, 'dead room, Sabine'); await has('l2Say', /长|too long/, 'dead room, sentence'); if (SHOT && w === 320) await shot(page, '#lab2', `${tag}-lab2-dead`); await set(page, 'l2A', 25);
      await has('l3L', /^−5/, 'left over at 2 s'); await click(page, 'l3p3'); await has('l3Say', /响|louder/, 'cathedral buries notes'); await page.waitForTimeout(200); if (SHOT && w === 320) await shot(page, '#lab3', `${tag}-lab3-church`); await click(page, 'l3p1'); await has('l3Say', /分得开|stay apart/, 'control room'); await click(page, 'l3p2');
      await has('l4S', /^0\.56/, 'likeness'); await set(page, 'l4A', 0); await has('l4S', /^1\.00/, 'overhead'); await set(page, 'l4A', 60);
      ok(await dot1('l5F') === 2.4 && await dot1('l5E') === 3 && await dot1('l5H') === 2.8, tag + ' house'); await click(page, 'l5wood'); ok(await dot1('l5E') > 10, tag + ' wooden, empty'); await click(page, 'l5soft'); await set(page, 'l5S', 0.42); await has('l5Say', /短了|too short/, 'tight seats'); await set(page, 'l5S', 0.55);
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }

    { // a browser without Web Audio: the labs still work and Play does no harm
      const page = await browser.newPage({ viewport: { width: 390, height: 900 } }), errs = errorsOf(page); await page.addInitScript(() => { delete window.AudioContext; delete window.webkitAudioContext; }); await page.goto(base + REL); await page.waitForFunction(() => window.__essayReady === true);
      await click(page, 'l3Play'); await click(page, 'l3p3'); ok(/louder|响/.test(await text(page, 'l3Say')) && await page.getAttribute('#l3Play', 'aria-pressed') === 'false' && !errs.length, 'works without Web Audio ' + errs.join()); await page.close();
    }

    /* the sound engine */
    {
      const { page, errs } = await open('en', 390, false); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      const go = async id => { await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); await page.click('#' + id); };
      const until = (f, arg) => page.waitForFunction(f, arg, { timeout: 5000 }).then(() => true, () => false), sounding = id => until(i => window.__hallAudio().sounding.join() === i, id);
      for (const [k, ch] of [[3, 1], [4, 2]]) { await go(`l${k}Play`); ok(await sounding(`l${k}Play`), `lab ${k} sounds, and alone`); const a = await audio(page), q = a.log.slice(-1)[0]; ok(a.playing.join() === `l${k}Play` && q.channels === ch && q.peak <= 0.3001 && q.peak > 0.03, `lab ${k} level ${q.peak}, ${q.channels} channels`); ok(a.target * 0.3 < 0.13, 'quiet at the start setting ' + a.target); }
      ok(await until(() => !window.__hallAudio().playing.length), 'a sound ends by itself');
      await go('l3Play'); await sounding('l3Play'); const c0 = (await audio(page)).log.length; await click(page, 'l3p3'); ok(await until(n => window.__hallAudio().log.length > n, c0), 'a new room while playing starts the new sound'); await page.click('#l3Play'); ok(!(await audio(page)).playing.length, 'stop works');
      await set(page, 'l3Vol', 100); await page.waitForTimeout(150); let a = await audio(page); ok(a.target * 0.3 <= 0.7501 && await page.$eval('#l4Vol', e => e.value) === '100', 'full volume stays under 0.75, and moves everywhere'); await set(page, 'l3Vol', 0); ok((await audio(page)).target === 0, 'volume to zero'); await set(page, 'l3Vol', 40);
      await go('l3Play'); await sounding('l3Play'); await page.evaluate(() => scrollTo(0, 0)); ok(await until(() => !window.__hallAudio().playing.length), 'leaving the screen stops the sound');
      await go('l4Play'); await sounding('l4Play'); await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); ok(!(await audio(page)).playing.length, 'a hidden page goes quiet'); await page.evaluate(() => { delete document.hidden; });
      // what leaves the page, rendered offline at 48 kHz through the same gain
      const out = await page.evaluate(async () => { const M = window.HallModels, r = []; for (const [name, chs, sr] of [['hall 2 s', [M.soundRun(2, 0.2, false)], M.SR], ['cathedral', [M.soundRun(6, 0.2, false)], M.SR], ['two ears', M.soundEars(60, 0.02, false, 0.708), M.SR2]]) for (const v of [0.4, 1]) { const n = Math.ceil(chs[0].length / sr * 48000), o = new OfflineAudioContext(2, n, 48000), b = o.createBuffer(chs.length, chs[0].length, sr), g = o.createGain(), q = o.createBufferSource(); chs.forEach((c, i) => b.copyToChannel(c, i)); g.gain.value = v * v * window.__hallAudio().max; q.buffer = b; q.connect(g); g.connect(o.destination); q.start(); const y = (await o.startRendering()).getChannelData(0); let p = 0, e = 0; for (const x of y) { p = Math.max(p, Math.abs(x)); e += x * x; } r.push([name, v, 20 * Math.log10(p), 10 * Math.log10(e / n)]); } return r; });
      for (const [name, v, p, m] of out) { console.log(`level ${name}, slider ${100 * v}%: peak ${p.toFixed(1)} dBFS, mean ${m.toFixed(1)} dBFS`); ok(p < (v < 1 ? -18 : -2.5) && m < (v < 1 ? -30 : -14), `level ${name} ${v}`); }
      ok(!errs.length, 'sound: ' + errs.slice(0, 3).join(' | ')); await page.close();
    }
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-growth.cjs'), REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
