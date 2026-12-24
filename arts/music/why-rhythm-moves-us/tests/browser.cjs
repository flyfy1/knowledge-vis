'use strict';
// Browser test for "Why rhythm moves us". zh and en at 1280, 390 and 320 px, plus reduced motion; then the sound engine.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/music/why-rhythm-moves-us/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19022; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/arts/music/why-rhythm-moves-us/', PORT = Number(process.env.ESSAY_PORT || 19022);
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
const set = (page, id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
const text = (page, id) => page.evaluate(id => document.getElementById(id).textContent, id);
const click = (page, id) => page.evaluate(i => document.getElementById(i).click(), id);
const audio = page => page.evaluate(() => window.__rhythmAudio());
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
  try {
    for (const lang of ['zh', 'en']) for (const [w, reduced] of [[1280, false], [390, false], [320, false], [390, true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`, { page, errs } = await open(lang, w, reduced);
      ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior) === (reduced ? 'auto' : 'smooth'), tag + ' scroll behaviour');
      await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      await scrollAll(page);
      (await layout(page)).forEach(m => fails.push(`${tag}: ${m}`)); checks++;
      if (SHOT && !reduced) {
        for (const s of await page.$$('figure.lab, figure.dia')) { const id = await s.getAttribute('id'); await s.scrollIntoViewIfNeeded(); ok(await drawn(page, id), `${tag} ${id} drawn`); await page.waitForTimeout(120); await s.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
        await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
        if (w === 390) for (const id of ['ch3', 'ch10', 'ch11']) { await page.evaluate(i => document.getElementById(i).scrollIntoView(), id); await page.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
      }
      ok(!(await audio(page)).ctx, tag + ' no audio context before a press');
      // drive every control to both ends, then every choice button
      const ids = await page.$$eval('.ctl input[type=range]', l => l.map(e => [e.id, e.min, e.max, e.defaultValue]));
      for (const [id, lo, hi, d] of ids) for (const v of [lo, hi, d]) await set(page, id, v);
      for (const b of await page.$$eval('.btns[role=group] .btn[data-v]:not([data-v=""])', l => l.map(e => e.id))) { await click(page, b); if (!/^l2/.test(b)) ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' pressed ' + b); }
      ok(!(await audio(page)).ctx, tag + ' choosing and dragging makes no sound');
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;
      // known states
      await click(page, 'l1g3'); await click(page, 'l1s1'); ok(await text(page, 'l1S') === '3/4', tag + ' 3/4'); await click(page, 'l1g2'); await click(page, 'l1s3'); ok(await text(page, 'l1S') === '6/8', tag + ' 6/8');
      await click(page, 'l2a'); ok(await text(page, 'l2X') === '0', tag + ' on the beat'); await click(page, 'l2b'); ok(await text(page, 'l2X') === '7', tag + ' a few off'); await click(page, 'l2c'); ok(await text(page, 'l2X') === '12', tag + ' nearly all off'); await click(page, 'l2clr'); await click(page, 'l2s7'); ok(await text(page, 'l2X') === '4', tag + ' one note before the bar: ' + await text(page, 'l2X'));
      await set(page, 'l3A', 4); await set(page, 'l3B', 3); ok(await text(page, 'l3L') === '12' && await text(page, 'l3N') === '6', tag + ' 4 against 3'); await set(page, 'l3A', 6); await set(page, 'l3B', 4); ok(await text(page, 'l3G') === '2', tag + ' 6 against 4 meets twice');
      ok(/100/.test(await text(page, 'l6W')), tag + ' steady lag'); await set(page, 'l6T', 350); ok(await text(page, 'l6S') !== '0', tag + ' beat lost'); await set(page, 'l6T', 450); await set(page, 'l6B', 0.3); ok(/^[−-]?0 /.test(await text(page, 'l6E')) || /^[−-]?[0-3] /.test(await text(page, 'l6E')), tag + ' caught up: ' + await text(page, 'l6E'));
      ok(await text(page, 'l7X') === '—', tag + ' index hidden before rating'); for (const [p, r] of [['l7A', 'l7r5'], ['l7B', 'l7r2'], ['l7C', 'l7r1'], ['l7D', 'l7r4'], ['l7E', 'l7r4']]) { await click(page, p); await click(page, r); }
      ok(/[0-9]/.test(await text(page, 'l7X')) && /8/.test(await text(page, 'l7Say')), tag + ' index shown after rating'); if (SHOT && w === 320) { await page.$eval('#lab7', e => e.scrollIntoView()); await page.waitForTimeout(200); await (await page.$('#lab7')).screenshot({ path: path.join(SHOT, `${tag}-lab7-rated.png`) }); }
      if (SHOT && w === 320) for (const k of ['teen', 'rupak', 'kop', 'ewe', 'jembe', 'ban']) { await click(page, 'l8' + k); await page.$eval('#l8Cv', e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(150); await (await page.$('#l8Cv')).screenshot({ path: path.join(SHOT, `${tag}-cycle-${k}.png`) }); }
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }

    /* the sound engine */
    {
      const { page, errs } = await open('en', 390, false); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      const go = async id => { await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); await page.click('#' + id); };
      for (let k = 1; k <= 8; k++) if (k !== 6) {
        await go(`l${k}Play`); await page.waitForTimeout(1200); const a = await audio(page), mine = a.log.filter(e => e.id === `l${k}Play`);
        ok(a.ctx && a.state === 'running' && a.audio, `lab ${k} plays on the audio clock: ${a.state}`); ok(a.playing.join() === `l${k}Play`, `lab ${k} is the only one playing: ${a.playing}`);
        ok(mine.length > 0 && mine.every(e => e.lead > -0.021), `lab ${k} hits handed over in time`);
        const f = await page.evaluate(id => { const c = document.getElementById(id); const s = () => c.toDataURL(); const one = s(); return new Promise(r => setTimeout(() => r(one !== s()), 700)); }, `l${k}Cv`); if (k !== 5) ok(f, `lab ${k} picture moves with the sound`);
      }
      // evenly spaced clicks, to better than a hundredth of a millisecond
      await go('l1Play'); await page.waitForTimeout(2600); const g = (await audio(page)).log.filter(e => e.id === 'l1Play').slice(-5).map(e => e.at), d = g.slice(1).map((v, i) => v - g[i]); ok(d.length >= 3 && d.every(x => Math.abs(x - 0.6) < 1e-5), 'even spacing at 100 bpm: ' + d.join());
      ok((await audio(page)).gain > 0.05, 'sound is audible'); await page.click('#l1Mute'); await page.waitForTimeout(200); let a = await audio(page); ok(a.muted && a.target === 0 && a.gain < 0.01 && a.playing.length === 1, 'mute silences and keeps running'); await page.click('#l1Mute');
      await set(page, 'l1Vol', 100); await page.waitForTimeout(200); a = await audio(page); ok(a.target > 0.8 && await page.$eval('#l8Vol', e => e.value) === '100', 'volume moves everywhere'); await set(page, 'l1Vol', 0); ok((await audio(page)).target === 0, 'volume to zero'); await set(page, 'l1Vol', 60);
      await page.click('#l1Play'); await page.waitForTimeout(100); a = await audio(page); ok(!a.playing.length, 'stop works'); const cnt = a.log.length; await page.waitForTimeout(700); ok((await audio(page)).log.length === cnt, 'nothing scheduled after stop');
      await go('l1Play'); await page.waitForTimeout(200); await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(400); ok(!(await audio(page)).playing.length, 'leaving the screen stops the sound');
      // tapping with known offsets: 40 ms late on the audio clock with no calibration, 40 ms late on a silent flash
      for (const [cue, id] of [['sound', 'l5snd'], ['flash', 'l5fla']]) {
        await page.$eval('#l5Pad', e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); await click(page, 'l5tap'); await click(page, id); await set(page, 'l5D', 0); await set(page, 'l5T', 150); const old = (await audio(page)).log.map(e => e.at); await page.click('#l5Play');
        await page.evaluate(old => new Promise(done => { let n = 0; const seen = new Set(old), pad = document.getElementById('l5Pad'), iv = setInterval(() => { for (const e of window.__rhythmAudio().log) if (e.id === 'l5Play' && !seen.has(e.at)) { seen.add(e.at); if (e.lead < 0 || e.lead > 0.13) continue; setTimeout(() => { pad.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); if (++n === 16) { clearInterval(iv); done(); } }, e.lead * 1000 + 40); } }, 5); }), old);
        const m = parseFloat((await text(page, 'l5M')).replace('−', '-')), s = parseFloat(await text(page, 'l5S')), k = Number(await text(page, 'l5N')); ok(k === 12, `${cue}: twelve taps counted: ${k}`); ok(m > 15 && m < 65, `${cue}: recovers 40 ms late: ${m}`); ok(s < 20, `${cue}: spread ${s}`);
        if (SHOT) await (await page.$('#lab5')).screenshot({ path: path.join(SHOT, `tapped-${cue}.png`) });
        ok((await audio(page)).audio === (cue === 'sound'), `${cue}: right clock`); await page.click('#l5Play');
      }
      ok(!errs.length, 'sound: ' + errs.slice(0, 3).join(' | ')); await page.close();
      // muted from the start: runs without ever making an audio context
      const q = await open('zh', 320, true); await q.page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; }); await q.page.$eval('#l3Mute', e => e.scrollIntoView({ block: 'center' })); await q.page.waitForTimeout(200); await q.page.click('#l3Mute'); await q.page.click('#l3Play'); await q.page.waitForTimeout(900); a = await audio(q.page);
      ok(!a.ctx && a.playing.join() === 'l3Play' && a.log.length > 1, 'silent playback needs no audio context'); 
      // muted with "follow the sound": the pad flashes instead, still without an audio context
      await q.page.$eval('#l5Pad', e => e.scrollIntoView({ block: 'center' })); await q.page.waitForTimeout(300); await click(q.page, 'l5tap'); await click(q.page, 'l5snd'); await click(q.page, 'l5Play');
      const lit = await q.page.evaluate(() => new Promise(r => { let n = 0; const pad = document.getElementById('l5Pad'), iv = setInterval(() => { if (pad.classList.contains('on')) n++; }, 10); setTimeout(() => { clearInterval(iv); r(n); }, 2500); }));
      a = await audio(q.page); ok(lit > 0 && !a.ctx && a.playing.join() === 'l5Play', 'muted tapping shows the flash: ' + lit);
      ok(!q.errs.length, 'silent: ' + q.errs.join(' | ')); await q.page.close();
    }
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
