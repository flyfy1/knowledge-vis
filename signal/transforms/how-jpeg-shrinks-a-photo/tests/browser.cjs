'use strict';
// Browser test for "How does JPEG compression work?". zh and en at 1280, 390 and 320 px, plus reduced motion; then Chromium opens the files that the
// page's coder writes, and saves the lake picture again thirty times with its own coder (the numbers quoted in chapter 8).
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node signal/transforms/how-jpeg-shrinks-a-photo/tests/browser.cjs
// Starts its own server on 127.0.0.1 (ESSAY_PORT, default 19109; stops if the port is taken) and closes it at the end.
// SHOT_DIR=/tmp/... writes screenshots. SWEEP=1 also runs tests/canvas-text-overlap.cjs --sweep against the same server.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), REL = '/signal/transforms/how-jpeg-shrinks-a-photo/', PORT = Number(process.env.ESSAY_PORT || 19109);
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
    for (const l of document.querySelectorAll('.ctl label, .btns, .lbls, .read div')) { const b = l.getBoundingClientRect(); for (const ch of l.children) { const c = ch.getBoundingClientRect(); if (c.width && (c.right > b.right + 1 || c.left < b.left - 1)) out.push('child outside ' + (ch.id || ch.tagName)); } }
    for (const e of document.querySelectorAll('.ch p, .ch li, .law, h1, h2, h3, figcaption, footer p, button')) if (e.scrollWidth > e.clientWidth + 1) out.push('text overflow ' + (e.dataset.i18nHtml || e.dataset.i18n || e.id));
    for (const e of document.querySelectorAll('.read b, .say, .ctl output, .lab button')) if (!e.textContent.trim() || /NaN|undefined|Infinity|\{/.test(e.textContent)) out.push('bad readout ' + e.id + ' ' + e.textContent);
    if (/\b(ch\d+x?|dg|ui|u)\.[a-z]/.test(document.body.innerText)) out.push('raw copy key visible');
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
const frames = (page, n) => page.evaluate(n => new Promise(r => { let k = 0; const f = () => (++k > n ? r() : requestAnimationFrame(f)); f(); }), n);
const show = async (page, id) => { await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center' })); await drawn(page, await page.$eval('#' + id, e => e.closest('figure').id)); await frames(page, 5); };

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
      const tag = `${lang}@${w}${reduced ? '-reduced' : ''}`, { page, errs } = await open(lang, w, reduced);
      ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior) === (reduced ? 'auto' : 'smooth'), tag + ' scroll behaviour');
      await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      for (const k of [1, 2, 3, 4, 5, 6]) { await show(page, `l${k}Cv`); const a = await hash(page, `l${k}Cv`); await frames(page, 15); ok(a === await hash(page, `l${k}Cv`), `${tag} lab ${k} nothing moves by itself`); }
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag}: ${m}`)); checks++;
      if (SHOT && w !== 390) {
        for (const s of await page.$$('figure.lab, figure.dia')) { const id = await s.getAttribute('id'); await s.scrollIntoViewIfNeeded(); ok(await drawn(page, id), `${tag} ${id} drawn`); await frames(page, 3); await s.screenshot({ path: path.join(SHOT, `${tag}-${id}.png`) }); }
        await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOT, `${tag}-top.png`) });
      }
      for (const [id, lo, hi, d] of await page.$$eval('.ctl input[type=range]', l => l.map(e => [e.id, e.min, e.max, e.value]))) for (const v of [lo, hi, d]) { await set(page, id, v); (await page.$$eval('.read b, .ctl output, .say', l => l.filter(e => !e.textContent.trim() || /NaN|undefined|Infinity|\{/.test(e.textContent)).map(e => e.id))).forEach(b => fails.push(`${tag} ${id}=${v}: bad ${b}`)); }
      for (const b of await page.$$eval('.btns[role=group] .btn[data-v]', l => l.map(e => e.id))) { await click(page, b); ok(await page.getAttribute('#' + b, 'aria-pressed') === 'true', tag + ' pressed ' + b); }
      await scrollAll(page); (await layout(page)).forEach(m => fails.push(`${tag} driven: ${m}`)); checks++;
      // known states
      await click(page, 'l1slope'); ok(await text(page, 'l1M') === '0', tag + ' slope complete'); await click(page, 'l1next'); await page.$eval('#l1Cv', e => e.scrollIntoView({ block: 'center' })); const r = await page.$eval('#l1Cv', e => { const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + 60, w: b.width }; }), before = await text(page, 'l1Which'); await page.mouse.click(r.x - (w > 600 ? r.w * 0.3 : 0), r.y); ok(before !== await text(page, 'l1Which'), tag + ' a tap picks a pattern');
      await click(page, 'l2sky'); await set(page, 'l2F', 2); ok(await text(page, 'l2L') === '3 / 64', tag + ' sky keeps 3: ' + await text(page, 'l2L'));
      await click(page, 'l3photo'); await click(page, 'l3y1'); await click(page, 'l3c2'); ok(/^3,022/.test(await text(page, 'l3F')) && await text(page, 'l3N') === '18,432', tag + ' 3,022 bytes');
      await click(page, 'l4sky'); await set(page, 'l4T', 4); ok(/^23/.test(await text(page, 'l4B')) && await text(page, 'l4C') === '1010', tag + ' 23 bits'); await click(page, 'l5same'); await set(page, 'l5G', 30); ok(/^0%|^0\.0%/.test(await text(page, 'l5C')), tag + ' settled: ' + await text(page, 'l5C')); await click(page, 'l6text'); ok(/^714/.test(await text(page, 'l6P')) && /^4,810/.test(await text(page, 'l6J')), tag + ' text');
      if (SHOT && w === 320) {
        const st = [['l1boat', 1, 'boat'], ['l1empty', 1, 'empty'], ['l2letter', 2, 'letter'], ['l2v1', 2, 'strengths'], ['l2v2', 2, 'divisors'], ['l3text', 3, 'text'], ['l3y4', 3, 'coarse'], ['l4letter', 4, 'letter'], ['l5once', 5, 'once'], ['l5turn', 5, 'turn'], ['l6photo', 6, 'photo'], ['l6text', 6, 'text']];
        for (const [b, k, nm] of st) { await click(page, b); if (nm === 'boat') await set(page, 'l1K', 6); if (nm === 'letter' && k === 4) await set(page, 'l4T', 20); await show(page, `l${k}Cv`); await (await page.$(`#lab${k}`)).screenshot({ path: path.join(SHOT, `${tag}-state-${k}-${nm}.png`) }); }
      }
      const other = lang === 'zh' ? 'en' : 'zh'; await page.click(`#langToggle [data-lang=${other}]`); ok((await page.evaluate(() => document.documentElement.lang)).startsWith(other), tag + ' language switch');
      ok(!errs.length, `${tag}: ${errs.slice(0, 3).join(' | ')}`); await page.close();
    }

    /* Chromium as an independent decoder and encoder */
    const { page, errs } = await open('en', 390, false);
    const R = await page.evaluate(async () => {
      const M = window.JpegModels, W = 128, H = 96, cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, dec = async (blob, w, h) => { const b = await createImageBitmap(blob), c = cv(w, h).getContext('2d'); c.drawImage(b, 0, 0); const a = c.getImageData(0, 0, w, h).data, d = new Uint8ClampedArray(w * h * 3); for (let i = 0; i < w * h; i++) for (let k = 0; k < 3; k++) d[i * 3 + k] = a[i * 4 + k]; return { w, h, d, bw: b.width, bh: b.height }; }, out = { ours: [], saves: {}, ms: 0 };
      for (const n of ['photo', 'drawing', 'text']) for (const [q, ys, cs] of [[25, 1, 1], [75, 1, 1], [95, 1, 1], [75, 1, 4], [75, 1, 2]]) { const p = M.picture(n), t = performance.now(), e = M.encode(p, { q, ys, cs }); out.ms = Math.max(out.ms, performance.now() - t); const g = await dec(new Blob([e.bytes], { type: 'image/jpeg' }), W, H), c = M.compare(M.rebuild(e.an), g); out.ours.push({ n, q, cs, mean: c.mean, max: c.max, size: g.bw + 'x' + g.bh }); }
      const enc = (p, q) => new Promise(r => { const c = cv(p.w, p.h), x = c.getContext('2d'), im = x.createImageData(p.w, p.h); for (let i = 0; i < p.w * p.h; i++) { for (let k = 0; k < 3; k++) im.data[i * 4 + k] = p.d[i * 3 + k]; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); c.toBlob(r, 'image/jpeg', q); });
      for (const m of ['same', 'each']) { let p = M.picture('photo'), off = 0; const err = [], ch = []; for (let g = 1; g <= 30; g++) { const was = p; if (m === 'each' && g > 1) { p = M.crop(p, 1, 1); off++; } p = await dec(await enc(p, 0.75), p.w, p.h); const s = 30 - off, a = M.crop(M.picture('photo'), 30, 30), b = M.crop(p, s, s); err.push(M.compare(a, b).mean); ch.push(m === 'same' ? M.compare(was, p).changed : 1); } out.saves[m] = err; if (m === 'same') out.stop = ch.reduce((k, c, i) => c ? i + 1 : k, 0); }
      return out;
    });
    const strict = R.ours.filter(o => o.cs !== 2); console.log(`Chromium ${browser.version()} opens ${R.ours.length} of our files; without halved layers the dots differ by at most ${Math.max(...strict.map(o => o.max))} of 255 (mean at most ${Math.max(...strict.map(o => o.mean)).toFixed(3)}); with colour halved it smooths where the page copies: mean at most ${Math.max(...R.ours.filter(o => o.cs === 2).map(o => o.mean)).toFixed(2)}`);
    for (const o of R.ours) { ok(o.size === '128x96', 'size ' + o.size); ok(o.cs === 2 ? o.mean < 8 : o.max <= 4 && o.mean < 0.1, `our file in Chromium: ${JSON.stringify(o)}`); }
    const at = k => [1, 10, 30].map(g => R.saves[k][g - 1].toFixed(2)).join(' '); console.log(`Chromium saving the lake again at 0.75, mean error after 1, 10, 30 saves: unchanged ${at('same')}; cropped every time ${at('each')}; slowest encode in the page ${R.ms.toFixed(1)} ms`);
    const Q = await page.evaluate(() => window.JpegModels.OUTSIDE.chromium); for (const k of ['same', 'each']) Q[k].forEach((v, i) => ok(Math.abs(R.saves[k][[0, 9, 29][i]] - v) < 0.15, `quoted Chromium number ${k} ${i}: ${R.saves[k][[0, 9, 29][i]]} / ${v}`));
    console.log(`Chromium, unchanged: the last save that still changed a dot was number ${R.stop}`); ok(R.stop <= 25, 'Chromium stops: ' + R.stop); ok(!errs.length, 'codec page: ' + errs.slice(0, 3).join(' | ')); await page.close();
  } finally { await browser.close(); }
  console.log(`${checks - fails.length}/${checks} browser checks passed`); fails.slice(0, 60).forEach(f => console.error('FAIL ' + f));
  let code = fails.length ? 1 : 0;
  if (process.env.SWEEP) code = await new Promise(r => cp.spawn(process.execPath, [path.join(ROOT, 'tests/canvas-text-overlap.cjs'), '--sweep', REL.slice(1)], { stdio: 'inherit', env: Object.assign({}, process.env, { CANVAS_BASE_URL: base }) }).on('exit', c => r(code || c)));
  srv.close(); srv.closeAllConnections(); process.exit(code);
})().catch(e => { console.error(e); process.exit(1); });
