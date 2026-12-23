#!/usr/bin/env node
'use strict';
/* No canvas may grow when it is redrawn on a high-resolution screen. The usual cause: the drawing code reads the height
 * attribute, which its own last draw overwrote with the pixel height.
 *   CANVAS_BASE_URL=http://127.0.0.1:18871 node tests/canvas-growth.cjs [page/ ...]    (default: every page and edition)
 * Heights are read after every event as well, and one over 5000 px fails: a height that doubles each time overflows and
 * wraps, so the first and the last reading alone can agree by chance.
 * Each page opens at pixel ratio 2; every slider is moved and the window is resized to its own size, five times over. */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const repo = path.resolve(__dirname, '..');
const BASE = (process.env.CANVAS_BASE_URL || 'http://127.0.0.1:18871').replace(/\/?$/, '/');
let pages = process.argv.slice(2);
if (!pages.length) {
  const reg = JSON.parse(fs.readFileSync(path.join(repo, 'site-registry.json'), 'utf8')).pages;
  for (const p of Object.values(reg)) { if (p.path) pages.push(p.path); for (const e of Object.values(p.editions || {})) pages.push(e); }
}
(async () => {
  const browser = await chromium.launch(), bad = [];
  let canvases = 0;
  for (const p of pages) {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const page = await ctx.newPage();
    try {
      await page.goto(BASE + p, { waitUntil: 'load', timeout: 30000 });
      await page.waitForTimeout(150);
      const r = await page.evaluate(async () => {
        const hs = () => [...document.querySelectorAll('canvas')].map(c => Math.round(c.getBoundingClientRect().height));
        const top = hs(), note = () => hs().forEach((h, i) => { top[i] = Math.max(top[i] || 0, h); });
        const tick = () => new Promise(f => setTimeout(f, 60));
        const redraw = async () => {
          for (const i of document.querySelectorAll('input[type=range]')) {
            const v = i.value; i.value = v === i.max ? i.min : i.max; i.dispatchEvent(new Event('input', { bubbles: true })); note();
            i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); note();
          }
          window.dispatchEvent(new Event('resize')); note(); await tick(); note();
        };
        await redraw(); const a = hs();
        for (let i = 0; i < 4; i++) await redraw();
        return { a, b: hs(), top, ids: [...document.querySelectorAll('canvas')].map((c, i) => c.id || '#' + i) };
      });
      canvases += r.a.length;
      const grown = r.ids.map((id, i) => [id, r.a[i], r.top[i] > 5000 ? r.top[i] : r.b[i]]).filter(([, a, b]) => b > a + 2 || b > 5000);
      if (grown.length) { bad.push(p); console.log('GROWS', p, grown.map(g => `${g[0]} ${g[1]}→${g[2]}`).join(', ')); }
    } catch (e) { bad.push(p); console.log('ERROR', p, String(e).split('\n')[0]); }
    await ctx.close();
  }
  await browser.close();
  console.log(`${bad.length ? 'FAIL' : 'PASS'}: canvas growth (${pages.length} pages, ${canvases} canvases, ${bad.length} bad)`);
  process.exit(bad.length ? 1 : 0);
})();
