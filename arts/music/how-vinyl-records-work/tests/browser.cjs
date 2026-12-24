'use strict';
// Browser test for "How vinyl records work". zh and en at 1280, 390 and 320 px, plus reduced motion; then the sound engine.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/music/how-vinyl-records-work/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19096; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/arts/music/how-vinyl-records-work/', PORT = Number(process.env.ESSAY_PORT || 19096);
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
const audio = page => page.evaluate(() => window.__vinylAudio());
const drawn = (page, id) => page.waitForFunction(i => { const c = document.querySelector(`#${i} canvas`); if (!c) return true; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);

(async () => {
  await new Promise((r, j) => { srv.once('error', j); srv.listen(PORT, '127.0.0.1', r); });
  const base = `http://127.0.0.1:${PORT}`, browser = await chromium.launch({ args: ['--mute-audio'] });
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
      for (const b of ['l1T', 'l5T']) { await click(page, b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' toggled ' + b); }
      ok(!(await audio(page)).ctx, tag + ' choosing and dragging makes no sound');
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;
      if (SHOT && w === 320) for (const k of [1, 2, 3, 4, 5, 6]) await shot(page, '#lab' + k, `${tag}-driven-lab${k}`);
      for (const b of ['l1T', 'l5T', ...pressed]) await click(page, b);
      // known states
      const say = i => text(page, `l${i}Say`), has = async (id, re, m) => ok(re.test(await text(page, id)), `${tag} ${m}: ${await text(page, id)}`);
      const l3 = async (r, f, d) => { await set(page, 'l3R', r); await set(page, 'l3F', f); await set(page, 'l3D', d); }, pct = async id => parseFloat(await text(page, id)), snap = n => (SHOT && w === 320 ? shot(page, '#lab' + n[0], tag + '-lab' + n) : null);
      const zh = lang === 'zh', state = async (i, a, b, m) => ok((await say(i)).includes(zh ? a : b), tag + ' ' + m + ': ' + await say(i));
      await set(page, 'l1V', 5); await set(page, 'l1F', 0); await has('l1Y', /^159/, '50 Hz swings 159 µm'); await state(1, '撞在一起', 'run into each other', 'low note'); await snap('1-low'); await set(page, 'l1F', 100); await has('l1Y', /^0\.80/, '10,000 Hz'); await has('l1A', /320/, '320 times gravity'); await state(1, '看不见', 'too little to see', 'high note'); await snap('1-high'); await set(page, 'l1F', 30);
      await set(page, 'l2L', 100); await set(page, 'l2R', 100); await set(page, 'l2D', 0); await has('l2Y', /^0%/, 'equal: no height'); await has('l2X', /^141%/, 'equal: sideways'); await state(2, '只左右摆', 'only sideways', 'same'); await snap('2-same'); await set(page, 'l2D', 180); await has('l2X', /^0%/, 'opposite'); await state(2, '只上下动', 'only up and down', 'opposite'); await snap('2-opp');
      await set(page, 'l2R', 0); await has('l2Rr', /^0%/, 'right silent'); await has('l2Rl', /^100%/, 'left whole'); await state(2, '只有左声道', 'Left only', 'left'); await snap('2-left'); await set(page, 'l2L', 0); await state(2, '两边都没有', 'Both channels are silent', 'none'); await set(page, 'l2R', 60); await state(2, '只有右声道', 'Right only', 'right'); await set(page, 'l2L', 100); await set(page, 'l2D', 60); await has('l2Rr', /^60%/, 'mixed: right'); await has('l2Rl', /^100%/, 'mixed: left');
      await l3(146, 5000, -12); const e0 = await pct('l3E'); await l3(60.3, 5000, -12); const e1 = await pct('l3E'); ok(e1 / e0 > 5 && e1 / e0 < 7, tag + ' six times worse inside: ' + e0 + ' ' + e1); await l3(60.3, 15000, 0); await state(3, '跨了过去', 'rides across', 'too tight'); await snap('3-no'); await click(page, 'l3b'); ok(!/跨了过去|rides across/.test(await say(3)), tag + ' narrow tip fits'); await snap('3-narrow'); await click(page, 'l3a'); await l3(146, 8000, -6);
      await set(page, 'l4F', 0); await has('l4P', /^\+19\.3/, '20 Hz'); await state(4, '压掉', 'takes', 'low'); await set(page, 'l4F', 100); await has('l4P', /19\.6/, '20 kHz'); await state(4, '抬高', 'raises', 'high'); await snap('4-high'); await set(page, 'l4F', 57); await state(4, '差不多是零', 'close to zero', 'reference'); await set(page, 'l4F', 13);
      await set(page, 'l5M', 22); await set(page, 'l5D', 0); await state(5, '放得下', 'It fits', 'fits'); await set(page, 'l5D', 8); await state(5, '放不下', 'does not fit', 'over'); await snap('5-over'); await click(page, 'l5T'); await state(5, '间距跟着', 'spacing follows', 'follow'); await snap('5-follow'); await click(page, 'l5T'); await set(page, 'l5D', 0);
      await set(page, 'l6R', 60.3); await set(page, 'l6E', 1); await has('l6T', /28\.5/, '1 mm at the inside'); await state(6, '超出', 'outside the standard', 'out'); await snap('6-out'); await set(page, 'l6E', 0.2); await state(6, '标准之内', 'within', 'in'); await set(page, 'l6E', 0); await state(6, '正中', 'in the middle', 'zero'); await has('l6T', /^0\.0/, 'no sway'); await set(page, 'l6R', 100); await set(page, 'l6E', 0.5);
      // the slow runs
      for (const [lab, btn, sl, max] of [['lab1', 'l1Run', 'l1P', 400], ['lab2', 'l2Run', 'l2P', 360]]) { await page.$eval('#' + lab, e => e.scrollIntoView({ block: 'center' })); await set(page, sl, 0); await page.waitForTimeout(200); await click(page, btn); await page.waitForTimeout(700); const p1 = Number(await page.$eval('#' + sl, e => e.value)); if (reduced) { ok(p1 === 0, tag + ' reduced motion: does not glide ' + p1); await page.waitForTimeout(500); ok(Number(await page.$eval('#' + sl, e => e.value)) > 20, tag + ' reduced motion: steps'); } else ok(p1 > 5 && p1 < max / 2, tag + ' runs ' + p1); await click(page, btn); const p2 = await page.$eval('#' + sl, e => e.value); await page.waitForTimeout(150); ok(await page.$eval('#' + sl, e => e.value) === p2, tag + ' halts'); }
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }

    /* the sound engine */
    {
      const { page, errs } = await open('en', 390, false); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      const go = async id => { await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); await page.click('#' + id); };
      const until = (f, arg) => page.waitForFunction(f, arg, { timeout: 5000 }).then(() => true, () => false), sounding = id => until(i => window.__vinylAudio().sounding.join() === i, id);
      for (const k of [1, 4, 6]) { await go(`l${k}Play`); ok(await sounding(`l${k}Play`), `lab ${k} sounds, and alone`); const a = await audio(page); ok(a.playing.join() === `l${k}Play` && a.log.slice(-1)[0].peak <= 0.3001 && a.log.slice(-1)[0].peak > 0.03, `lab ${k} level ${a.log.slice(-1)[0].peak}`); ok(a.target * 0.3 < 0.2, 'quiet at the start setting'); }
      ok(await until(() => !window.__vinylAudio().playing.length), 'a sound ends by itself');
      await go('l1Play'); await sounding('l1Play'); const c0 = (await audio(page)).log.length; await set(page, 'l1F', 40); ok(await until(n => window.__vinylAudio().log.length > n, c0), 'a new tone while playing starts the new sound'); await page.click('#l1Play'); ok(!(await audio(page)).playing.length, 'stop works');
      await set(page, 'l1Vol', 100); await page.waitForTimeout(150); let a = await audio(page); ok(a.target * 0.3 <= 0.7501 && await page.$eval('#l6Vol', e => e.value) === '100', 'full volume stays under 0.75, and moves everywhere'); await set(page, 'l1Vol', 0); ok((await audio(page)).target === 0, 'volume to zero'); await set(page, 'l1Vol', 50);
      await go('l1Play'); await sounding('l1Play'); const c1 = (await audio(page)).log.length; await set(page, 'l1V', 9); await page.waitForTimeout(400); ok((await audio(page)).log.length === c1, 'the speed scale does not restart the sound');
      await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); a = await audio(page); ok(!a.playing.length && !a.sounding.length, 'a hidden page is silent'); await page.evaluate(() => { delete document.hidden; });
      await go('l6Play'); await sounding('l6Play'); await page.evaluate(() => scrollTo(0, 0)); ok(await until(() => !window.__vinylAudio().playing.length), 'leaving the screen stops the sound');
      ok(!errs.length, 'sound: ' + errs.slice(0, 3).join(' | ')); await page.close();
    }
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-growth.cjs'), REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
