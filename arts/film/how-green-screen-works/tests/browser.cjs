'use strict';
// Browser test for "How green screen works". zh and en at 1280, 390 and 320 px, plus reduced motion; every control, known states, and how long a redraw takes.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node arts/film/how-green-screen-works/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19123; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/arts/film/how-green-screen-works/', PORT = Number(process.env.ESSAY_PORT || 19123);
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
    for (const l of document.querySelectorAll('.ctl label, .btns, .read div')) { const b = l.getBoundingClientRect(); for (const ch of l.children) { const c = ch.getBoundingClientRect(); if (c.width && (c.right > b.right + 1 || c.left < b.left - 1)) out.push('child outside ' + (ch.id || ch.tagName)); } }
    for (const e of document.querySelectorAll('.ch p, .ch li, .law, h1, h2, h3, figcaption, footer p, button')) if (e.scrollWidth > e.clientWidth + 1) out.push('text overflow ' + (e.dataset.i18nHtml || e.dataset.i18n || e.id));
    for (const e of document.querySelectorAll('.read b, .say, .ctl output, .lab button')) if (!e.textContent.trim() || /NaN|undefined|Infinity|\{/.test(e.textContent)) out.push('bad readout ' + e.id + ' ' + e.textContent);
    if (/\b(ch\d+x?|dg|ui|u)\.[a-z]/.test(document.body.innerText)) out.push('raw copy key visible');
    for (const fig of document.querySelectorAll('figure.dia')) {
      const svg = fig.querySelector('svg'), vb = svg.viewBox.baseVal, k = svg.getBoundingClientRect().width / vb.width, boxes = [];
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(), b = t.getBBox(); if (!s) out.push(fig.id + ' empty label');
        if (parseFloat(t.getAttribute('font-size')) * k < 11) out.push(`${fig.id} small "${s}"`);
        if (b.x < -0.5 || b.x + b.width > vb.width + 0.5 || b.y < -0.5 || b.y + b.height > vb.height + 0.5) out.push(`${fig.id} outside "${s}"`);
        for (const o of boxes) if (b.x < o.b.x + o.b.width && o.b.x < b.x + b.width && b.y + 3 < o.b.y + o.b.height && o.b.y + 3 < b.y + b.height) out.push(`${fig.id} overlap "${s}" / "${o.s}"`);
        boxes.push({ s, b });
      }
    }
    return out;
  });
}
const scrollAll = async page => { const h = await page.evaluate(() => document.body.scrollHeight); for (let y = 0; y < h; y += 700) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(30); } };
const text = (page, id) => page.evaluate(id => document.getElementById(id).textContent, id);
const click = (page, id) => page.evaluate(i => document.getElementById(i).click(), id);
const set = (page, id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
const hash = (page, id) => page.evaluate(i => { const s = document.getElementById(i).toDataURL(); let h = 0; for (let k = 0; k < s.length; k++) h = (h * 31 + s.charCodeAt(k)) | 0; return h; }, id);
const drawn = (page, id) => page.waitForFunction(i => { const f = document.getElementById(i), c = f.querySelector('canvas'), r = (c || f).getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return false; if (!c) return true; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false);
// poll up to 5 s for a condition instead of a fixed wait
const until = async (f, ms) => { const end = Date.now() + (ms || 5000); while (Date.now() < end) { if (await f()) return true; await new Promise(r => setTimeout(r, 40)); } return false; };
const frames = page => page.evaluate(() => new Promise(r => { let n = 0; const f = () => (++n > 5 ? r() : requestAnimationFrame(f)); f(); }));
const show = async (page, id) => { await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center' })); await drawn(page, await page.$eval('#' + id, e => e.closest('figure').id)); await frames(page); };

// switched states to look at: lab, picture name, then what to press (null) or set
const STATES = [
  [1, 'stored', { l1stored: null, l1G: 50 }], [1, 'red-impossible', { l1light: null, l1red: null, l1G: 20 }],
  [2, 'red-wall', { l2red: null }], [2, 'blond-one', { l2green: null, l2blond: null, l2one: null }], [2, 'blond-both', { l2both: null }], [2, 'blue', { l2blue: null, l2dark: null }],
  [3, 'matte-raw', { l3matte: null, l3Lo: 2, l3Hi: 98 }], [3, 'loose', { l3out: null, l3Lo: 5, l3Hi: 95 }], [3, 'good', { l3Lo: 11, l3Hi: 95 }],
  [4, 'far', { l4D: 60 }], [4, 'blue', { l4D: 3, l4blue: null }],
  [5, 'wide', { l5wide: null, l5green: null }], [5, 'full', { l5full: null }],
  [6, 'same', { l6green: null, l6S: 0, l6B: 0 }], [6, 'moved', { l6blue: null, l6S: 2 }], [6, 'darker', { l6black: null, l6S: 0, l6B: -10 }]];

(async () => {
  await new Promise((r, j) => { srv.once('error', j); srv.listen(PORT, '127.0.0.1', r); });
  const base = `http://127.0.0.1:${PORT}`, browser = await chromium.launch();
  const ready = async page => { await page.waitForFunction(() => window.__essayReady === true); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); };
  try {
    for (const lang of ['zh', 'en']) for (const [w, reduced] of [[1280, false], [390, false], [320, false], [390, true]]) {
      const tag = `${lang}@${w}${reduced ? ' reduced' : ''}`;
      const page = await browser.newPage({ viewport: { width: w, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' }), errs = errorsOf(page);
      await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) { /* none */ } }, lang);
      await page.goto(base + REL); await ready(page);
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag}: ${m}`)); checks++;
      for (const s of await page.$$('figure.lab, figure.dia')) {
        const id = await s.getAttribute('id'), cv = await s.$('canvas'); if (cv) await show(page, await cv.getAttribute('id')); else await s.scrollIntoViewIfNeeded();
        ok(await drawn(page, id), `${tag} ${id} drawn`);
        if (SHOT && (w === 320 || (w === 1280 && lang === 'zh' && /lab/.test(id)))) await s.screenshot({ path: path.join(SHOT, `${lang}${w}-${id}.png`) });
      }
      if (SHOT && w === 320) {
        await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOT, `${lang}${w}-top.png`) });
        for (const [k, name, how] of STATES) {
          for (const [id, v] of Object.entries(how)) if (v === null) await click(page, id); else await set(page, id, v);
          await show(page, `l${k}Cv`); await (await page.$('#lab' + k)).screenshot({ path: path.join(SHOT, `${lang}${w}-s${k}-${name}.png`) });
        }
        for (const [name, sel] of [['eq', '.eq'], ['sub3', '#ch3 .sub3'], ['qs', '.qs li']]) { const found = await page.evaluate(q => { const e = document.querySelector(q); if (e) e.scrollIntoView({ block: 'center' }); return !!e; }, sel); ok(found, `${tag} ${sel} exists`); await page.screenshot({ path: path.join(SHOT, `${lang}${w}-text-${name}.png`) }); }
        for (const v of [412, 430, 600]) { await page.setViewportSize({ width: v, height: 900 }); await show(page, 'l1Cv'); await (await page.$('#l1Cv')).screenshot({ path: path.join(SHOT, `${lang}${v}-l1Cv.png`) }); }
        await page.setViewportSize({ width: w, height: 900 }); await page.reload(); await ready(page);
      }
      const bad = async what => (await page.$$eval('.read b, .ctl output, .say', l => l.filter(e => !e.textContent.trim() || /NaN|undefined|Infinity|\{|\bch\d/.test(e.textContent)).map(e => e.id))).forEach(b => fails.push(`${tag} ${what}: bad ${b}`));
      for (const [id, lo, hi, d] of await page.$$eval('.ctl input[type=range]', l => l.map(e => [e.id, e.min, e.max, e.defaultValue]))) for (const v of [lo, hi, d]) { await set(page, id, v); await bad(`${id}=${v}`); }
      for (const b of await page.$$eval('.btns[role=group] .btn[data-v]', l => l.map(e => e.id))) { await click(page, b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' pressed ' + b); await bad(b); }
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;

      // known states
      const is = async (id, re, what) => { const s = await text(page, id); ok(re.test(s), `${tag} ${what}: ${s}`); };
      await click(page, 'l1light'); await click(page, 'l1grey'); await set(page, 'l1A', 50); await set(page, 'l1G', 50);
      await is('l1T', /^149 149 149$/, 'the grey'); await is('l1F', /^149 149 149$/, 'true share gives the grey back');
      await click(page, 'l1stored'); await is('l1F', /^169 153 161$/, 'stored numbers go astray'); await is('l1R', /^28% /, 'range with stored numbers'); await click(page, 'l1light'); await is('l1R', /^23% /, 'range in light');
      await click(page, 'l1light'); await set(page, 'l1G', 10); await is('l1F', /none|不存在/, 'impossible guess');
      await click(page, 'l2red'); await click(page, 'l2one'); await is('l2S', /^40%$/, 'red wall takes skin');
      await click(page, 'l2green'); await click(page, 'l2one'); await click(page, 'l2blond'); await is('l2H', /^40%$/, 'blond on green'); await is('l2S', /^100%$/, 'skin on green');
      await click(page, 'l4green'); await set(page, 'l4S', 3); await set(page, 'l4D', 5); await is('l4X', /91%/, 'spill at half a metre'); await set(page, 'l4D', 20); await is('l4X', /17%/, 'spill at two metres');
      await click(page, 'l5green'); await click(page, 'l5full'); await is('l5W', /^0/, 'full colour, clean edge'); await click(page, 'l5wide'); await is('l5W', /^4/, 'coarse colour, four wrong');
      await click(page, 'l6blue'); await set(page, 'l6S', 0); await set(page, 'l6B', 0); await is('l6E', /^0\.2%$/, 'two walls'); await is('l6O', /^6\.3%$/, 'one wall');
      await click(page, 'l6green'); await is('l6E', /^—$/, 'same wall, no answer');

      // a control redraws its canvas, and then nothing moves by itself
      await click(page, 'l3out');
      for (const [k, id, v] of [[1, 'l1A', 20], [2, 'l2blue', null], [3, 'l3Lo', 5], [4, 'l4D', 40], [5, 'l5half', null], [6, 'l6black', null]]) {
        const cv = `l${k}Cv`; await show(page, cv); const a = await hash(page, cv);
        if (v === null) await click(page, id); else await set(page, id, v);
        ok(await until(async () => a !== await hash(page, cv)), `${tag} lab ${k} redraws`); await frames(page);
        const b = await hash(page, cv); await page.waitForTimeout(200); ok(b === await hash(page, cv), `${tag} lab ${k} stays still`);
      }
      if (lang === 'en' && w === 390 && !reduced) {
        const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
        for (const [k, id, v] of [[3, 'l3Lo', 17], [4, 'l4D', 33], [6, 'l6S', 1]]) {
          await show(page, `l${k}Cv`);
          const ms = await page.evaluate(([id, v]) => new Promise(r => { const e = document.getElementById(id), t = performance.now(); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); requestAnimationFrame(() => requestAnimationFrame(() => r(performance.now() - t))); }), [id, String(v)]);
          console.log(`lab ${k}: one change with the CPU slowed 4 times: ${ms.toFixed(0)} ms`); ok(ms < 500, `lab ${k} slow: ${ms}`);
        }
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
      }
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch'); await bad('after the switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
