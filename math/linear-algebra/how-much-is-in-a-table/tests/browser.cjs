'use strict';
// Browser smoke test. Starts its own static server (closed at the end) unless ESSAY_BASE_URL is given.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node math/linear-algebra/how-much-is-in-a-table/tests/browser.cjs
//   SHOTS=<dir> also saves one screenshot per lab and a first-screen shot at each width and language.
// Minimal check at 1280, 390 and 320 px, each in zh and en: no Chinese left in the English page, no console or page errors, no horizontal overflow, every control ≥ 48 px,
// every readout and live sentence filled with no leftover {placeholder}, default readouts equal to the prose, each
// control driven once, a drag on the ch3 point cloud (ch4's point is driven through its sliders), diagram labels non-empty, inside their SVG and ≥ 11 px (≥ 9.5 px at 320, where the drawings shrink with the screen).
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = 'math/linear-algebra/how-much-is-in-a-table/';
const PORT = +(process.env.PORT || 18982);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };

function serve() {
  return new Promise(res => {
    const srv = http.createServer((q, r) => {
      let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
    });
    srv.listen(PORT, '127.0.0.1', () => res(srv));
  });
}

(async () => {
  const srv = process.env.ESSAY_BASE_URL ? null : await serve();
  const base = (process.env.ESSAY_BASE_URL || 'http://127.0.0.1:' + PORT).replace(/\/$/, '');
  const browser = await chromium.launch();
  let fails = 0, n = 0;
  const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info ? ': ' + info : '')); } };
  try {
    for (const [w, h] of [[1280, 900], [390, 844], [320, 700]]) for (const lang of ['zh', 'en']) {
      const tag = w + '/' + lang;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: lang === 'zh' ? 'zh-CN' : 'en-US' });
      await ctx.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) { /* */ } }, lang);
      const page = await ctx.newPage(), errs = [];
      page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      page.on('pageerror', e => errs.push(String(e)));
      await page.goto(base + '/' + REL, { waitUntil: 'load' });
      await page.waitForTimeout(300);
      if (process.env.SHOTS) { fs.mkdirSync(process.env.SHOTS, { recursive: true }); await page.screenshot({ path: path.join(process.env.SHOTS, `top-${w}-${lang}.png`) }); }
      // read the default readouts before driving anything: they must match the prose
      const def = await page.evaluate(() => { const g = s => document.querySelector(s).textContent; return { c1: g('#c1S1'), c2: g('#c2Err'), c3a: g('#c3Ang'), c3s: g('#c3Share'), c4: g('#c4B'), c5: g('#c5E'), c6: g('#c6Top'), c7: g('#c7R') }; });
      ok(`${tag}: default readouts = prose`, def.c1 === '6.708' && def.c2 === '8.8%' && def.c3a === '26.7°' && def.c3s === '88.2%' && def.c4 === '0.279' && def.c5 === '0.48' && def.c6 === '2.90' && /1\.005/.test(def.c7), JSON.stringify(def));
      ok(`${tag}: page language`, await page.evaluate(() => document.documentElement.lang.slice(0, 2)) === lang);
      const labs = await page.$$eval('figure.lab', els => els.map(e => e.id));
      for (const id of labs) {
        await page.$eval('#' + id, e => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await page.waitForTimeout(process.env.SHOTS ? 500 : 150);
        if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `${id}-${w}-${lang}-default.png`) });
        // drag on the draggable canvases (a point near the centre of the cloud, the gold point of ch4)
        const dragCv = await page.$(`#${id} canvas.drag`);
        if (dragCv) {
          const b = await dragCv.boundingBox();
          const target = await page.evaluate(cid => {
            const cv = document.getElementById(cid), r = cv.getBoundingClientRect();
            return cid === 'c4Cv' ? null : [r.width / 2, r.height / 2];
          }, await dragCv.getAttribute('id'));
          if (target) { await page.mouse.move(b.x + target[0], b.y + target[1]); await page.mouse.down(); await page.mouse.move(b.x + target[0] + 60, b.y + target[1] - 40, { steps: 5 }); await page.mouse.up(); }
        }
        await page.$$eval(`#${id} input[type=range]`, els => els.forEach(e => { if (e.disabled) return; const v = +e.min + (+e.max - +e.min) * 0.7; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }));
        await page.$$eval(`#${id} input[type=radio]`, els => { const last = els[els.length - 1]; if (last) { last.checked = true; last.dispatchEvent(new Event('change', { bubbles: true })); } });
        const btns = await page.$$(`#${id} button`); for (const b of btns) await b.click();
        await page.waitForTimeout(200);
        if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `${id}-${w}-${lang}.png`) });
      }
      await page.waitForTimeout(600);
      const dias = await page.$$eval('figure.dia svg', e => e.length);
      const r = await page.evaluate(() => {
        const o = { overflow: document.documentElement.scrollWidth - innerWidth, small: [], empty: [], ph: [], dia: [], cjk: [] };
        if (document.documentElement.lang.startsWith('en')) document.querySelectorAll('body *').forEach(e => { if (!e.children.length && !/^(SCRIPT|STYLE)$/.test(e.tagName) && /[\u4e00-\u9fff]/.test(e.textContent) && !e.closest('#langToggle') && !e.closest('.page-provenance')) o.cjk.push(e.textContent.trim().slice(0, 40)); });
        document.querySelectorAll('input[type=range], button, .seg label, a.back, #langToggle button').forEach(e => { const b = e.getBoundingClientRect(); if (b.width && (b.height < 47.5 || b.width < 47.5)) o.small.push((e.id || e.textContent || e.tagName).slice(0, 30) + ' ' + Math.round(b.width) + '×' + Math.round(b.height)); });
        document.querySelectorAll('.read b, .say, output').forEach(e => { const s = e.textContent.trim(); if (!s) o.empty.push(e.id); if (/\{\w+\}/.test(s)) o.ph.push(e.id + ': ' + s.slice(0, 60)); });
        document.querySelectorAll('figure.dia svg').forEach(svg => {
          const sb = svg.getBoundingClientRect();
          svg.querySelectorAll('text').forEach(t => { const b = t.getBoundingClientRect(), fs = parseFloat(getComputedStyle(t).fontSize) * sb.width / svg.viewBox.baseVal.width;
            if (!t.textContent.trim()) o.dia.push('empty ' + (t.dataset.i18n || ''));
            if (fs < (innerWidth < 390 ? 9.5 : 10.95)) o.dia.push('small ' + (t.dataset.i18n || t.textContent) + ' ' + fs.toFixed(1));
            if (b.left < sb.left - 1 || b.right > sb.right + 1) o.dia.push('outside ' + (t.dataset.i18n || t.textContent)); });
        });
        return o;
      });
      ok(`${tag}: no console/page errors`, errs.length === 0, errs.slice(0, 3).join(' | '));
      ok(`${tag}: no horizontal overflow`, r.overflow <= 0, String(r.overflow));
      ok(`${tag}: targets ≥ 48 px`, r.small.length === 0, r.small.slice(0, 5).join(', '));
      ok(`${tag}: readouts filled`, r.empty.length === 0, r.empty.slice(0, 5).join(', '));
      ok(`${tag}: no leftover placeholders`, r.ph.length === 0, r.ph.slice(0, 3).join(' | '));
      ok(`${tag}: no Chinese in the English page`, r.cjk.length === 0, r.cjk.slice(0, 5).join(' | '));
      ok(`${tag}: diagram labels`, r.dia.length === 0, r.dia.slice(0, 6).join(', '));
      ok(`${tag}: ${labs.length} labs`, labs.length === 7);
      ok(`${tag}: ${dias} diagrams`, dias === 10);
      await ctx.close();
    }
  } finally {
    await browser.close();
    if (srv) srv.close();
  }
  console.log(`${n - fails}/${n} browser checks passed`);
  process.exit(fails ? 1 : 0);
})();
