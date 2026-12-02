'use strict';
// Minimal browser smoke test for "Where taxes and price caps fall", in zh and en.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node economics/public-finance/where-taxes-fall/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18916) and closes it at the end.
// SHOT_DIR=<dir> writes a desktop and a phone screenshot (keep it outside the repo or in .agent/).
// Checks at 1280 and 390: no console or page errors, no horizontal overflow, every readout / live sentence / output
// filled after driving each model once, no raw copy keys, every diagram label non-empty and inside its SVG viewBox,
// no overlapping diagram labels, and no Chinese visible in English mode.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/economics/public-finance/where-taxes-fall/';
const SHOT = process.env.SHOT_DIR || '';
const PORT = +(process.env.ESSAY_PORT || 18916);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

(async () => {
  const srv = await serve(PORT);
  const browser = await chromium.launch();
  try {
    for (const lang of ['zh', 'en']) for (const width of [1280, 390]) {
      const tag = `${lang}@${width}`;
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      page.on('pageerror', e => errors.push('page error: ' + e.message));
      page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
      await page.addInitScript(lang => { try { localStorage.setItem('knowledge-lang', lang); } catch (e) {} }, lang);
      await page.goto(`http://127.0.0.1:${PORT}${REL}`);
      await page.waitForFunction(() => window.__essayReady === true);
      if (SHOT) await page.screenshot({ path: path.join(SHOT, `top-${lang}-${width}.png`) });
      const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
      const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
      for (const [id, v] of [['c2T', -10], ['c2T', 0], ['c2T', 10], ['c2Es', 0], ['c3S', 74], ['c4T', 200], ['c4Tau', 80], ['c5I', 95000], ['c5B', 37000], ['c7Es', 2], ['c8Cap', 105], ['c8Cap', 85], ['c9Y', 20], ['c10Tau', 2]]) await set(id, v);
      await pick('c2Pay', 'buyer'); await pick('c6Mode', 'exMid');
      await page.evaluate(() => { const e = document.getElementById('c5Ben'); e.checked = true; e.dispatchEvent(new Event('change')); });
      const h = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
      const r = await page.evaluate(lang => {
        const out = [];
        for (const svg of document.querySelectorAll('figure.dia svg')) {
          const vb = svg.viewBox.baseVal, boxes = [];
          for (const t of svg.querySelectorAll('text')) {
            if (!t.textContent.trim()) continue;
            const b = t.getBBox(); boxes.push([b, t.textContent]);
            if (b.x < vb.x - 4 || b.y < vb.y - 4 || b.x + b.width > vb.x + vb.width + 4 || b.y + b.height > vb.y + vb.height + 4) /* getBBox pads the line box beyond the ink */ out.push(`label outside viewBox in ${svg.closest('figure').id}: "${t.textContent}"`);
          }
          for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
            const [a, ta] = boxes[i], [b, tb] = boxes[j];
            const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
            if (ox > 2 && oy > 2) out.push(`labels overlap in ${svg.closest('figure').id}: "${ta}" / "${tb}"`);
          }
        }
        if (lang === 'en') { const m = document.body.innerText.replace(/^中$/m, '').match(/[\u3400-\u9fff]+/); if (m) out.push('Chinese visible in en: ' + m[0]); }
        for (const e of document.querySelectorAll('.read b, .say, .ctl output')) if (!e.textContent.trim()) out.push('empty #' + e.id);
        for (const e of document.querySelectorAll('figure.dia text')) if (!e.textContent.trim()) out.push('empty diagram label ' + (e.dataset.i18n || ''));
        if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('horizontal overflow ' + document.documentElement.scrollWidth);
        if (!/603%/.test(document.getElementById('c5Imp').textContent)) out.push('ch5 cliff readout ' + document.getElementById('c5Imp').textContent);
        if (!/17\.41/.test(document.getElementById('c6Tot').textContent)) out.push('ch6 exempt-mill total ' + document.getElementById('c6Tot').textContent);
        return out;
      }, lang);
      r.forEach(m => fails.push(`${tag}: ${m}`)); checks++;
      ok(!/\b(ch\d+|dg|ui|u)\.[a-z][\w.]*\b/.test(await page.evaluate(() => document.body.innerText.replace(/https?:\S+/g, ''))), `${tag}: raw copy key visible`);
      ok(errors.length === 0, `${tag}: console errors: ${errors.join(' | ')}`);
      if (SHOT) for (const id of ['lab-ch2-model', 'lab-ch5-model', 'lab-ch9-model', 'dg-legal', 'dg-wedge', 'dg-vat', 'dg-cap', 'dg-bracket', 'dg-square', 'dg-land']) {
        await page.evaluate(id => window.scrollTo({ top: document.getElementById(id).getBoundingClientRect().top + window.scrollY - 20, behavior: 'instant' }), id);
        await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOT, `${id}-${lang}-${width}.png`) });
      }
      await page.close();
    }
  } finally { await browser.close(); srv.close(); }
  if (fails.length) { console.error(fails.join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})();
