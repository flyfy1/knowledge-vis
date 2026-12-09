#!/usr/bin/env node
/* Dev-time thumbnail capture for the home page and list views (specs/home.md "Thumbnails").
   For every live registered page (hubs excepted) it opens the page's default edition, finds the first real figure,
   and writes thumbs/<lang>/<slug>.jpg (480 × 300, JPEG q 0.72). Starts and stops its own local server.

   NODE_PATH=~/fast/integ-life/integ-games/node_modules node scripts/capture-thumbs.cjs [options]
     (default)          capture only missing files
     --all              recapture everything
     --slug <slug>      (re)capture these pages (repeat or comma-separate)
     --lang zh|en       only this language (default both)
     --category <id>    only pages of this category (repeat or comma-separate)
     --jobs <n>         pages in parallel (default 4)

   Capture rules (specs/home.md):
   - language pinned with localStorage['knowledge-lang'] in an init script; viewport 1200 × 900;
   - floating chrome hidden: site search button, language pill, any position: fixed/sticky element;
   - candidates in document order: `.stage canvas, figure canvas, figure svg`, then `main canvas, main svg`; box at least
     280 × 160; skip fixed canvases, ones covering > 80% of the viewport, and ones outside figure/.stage when the page
     has any (background canvases);
   - scroll into view, wait for fonts, let it run 3 s, screenshot the element;
   - ink = share of pixels that differ from the corner colour; under 4% is rejected, next candidate (up to 6);
   - crop to 16:10 at full figure height, horizontal window with the most ink (ties: centre), unless
     thumbs/overrides.json gives { "<slug>": { "selector": "...", "focus": "left|center|right", "index": n } }. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const OUT_W = 480, OUT_H = 300, QUALITY = 0.72, MIN_INK = 0.04, MAX_TRIES = 6, SETTLE_MS = 3000;
const args = process.argv.slice(2);
const multi = name => { const out = []; args.forEach((a, i) => { if (a === name && args[i + 1]) out.push(...args[i + 1].split(',')); }); return out; };
const ALL = args.includes('--all');
const SLUGS = new Set(multi('--slug'));
const CATS = new Set(multi('--category'));
const LANGS = multi('--lang').length ? multi('--lang') : ['zh', 'en'];
const JOBS = Number(multi('--jobs')[0] || 4);

const win = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'pages.config.js'), 'utf8'), { window: win });
const HUB = p => p.category === 'leetcode' || /(^|\/)atlas\/$/.test(p.path || '');
const pageHref = p => typeof win.knowledgeEditionPath === 'function' ? win.knowledgeEditionPath(p, win.KNOWLEDGE_DEFAULT_EDITION) : p.path;
let overrides = {};
try { overrides = JSON.parse(fs.readFileSync(path.join(ROOT, 'thumbs', 'overrides.json'), 'utf8')); } catch (_) { overrides = {}; }

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };
function serve() {
  const server = http.createServer((req, res) => {
    let p;
    try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (_) { res.writeHead(400); return res.end(); }
    let file = path.join(ROOT, p);
    if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    try { if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html'); } catch (_) { /* 404 below */ }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

const HIDE_CSS = '[class*="site-search"],[class*="fab"],.lang-pill,[class*="lang-pill"],[data-lang-link]{visibility:hidden!important}';

async function capture(context, base, pg, lang) {
  const page = await context.newPage();
  try {
    await page.goto(base + pageHref(pg), { waitUntil: 'load', timeout: 45000 });
    await page.addStyleTag({ content: HIDE_CSS }).catch(() => {});
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.waitForTimeout(600);
    const ov = overrides[pg.slug] || {};
    // Mark candidates in the page (document order) and hide fixed/sticky chrome.
    const n = await page.evaluate(({ selector }) => {
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el);
        if ((cs.position === 'fixed' || cs.position === 'sticky') && !(el instanceof HTMLCanvasElement)) el.style.setProperty('visibility', 'hidden', 'important');
      }
      const VW = innerWidth, VH = innerHeight;
      const hasHost = !!document.querySelector('figure, .stage');
      const groups = selector ? [selector] : ['.stage canvas, figure canvas, figure svg', 'main canvas, main svg'];
      const seen = new Set(), list = [];
      for (const g of groups) for (const el of document.querySelectorAll(g)) {
        if (seen.has(el)) continue; seen.add(el);
        const r = el.getBoundingClientRect();
        if (r.width < 280 || r.height < 160) continue;
        if (getComputedStyle(el).position === 'fixed') continue;
        if (r.width * r.height > 0.8 * VW * VH) continue;
        if (!selector && hasHost && !el.closest('figure, .stage')) continue;
        if (el.closest('svg') && el.closest('svg') !== el) continue; // nested svg
        list.push(el);
      }
      list.forEach((el, i) => el.setAttribute('data-thumb-cand', String(i)));
      return list.length;
    }, { selector: ov.selector || null });
    const start = Number.isInteger(ov.index) ? ov.index : 0;
    for (let i = start; i < Math.min(n, start + MAX_TRIES); i++) {
      const loc = page.locator('[data-thumb-cand="' + i + '"]');
      await loc.scrollIntoViewIfNeeded({ timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(SETTLE_MS);
      let png;
      try { png = await loc.screenshot({ timeout: 10000, animations: 'allow' }); } catch (_) { continue; }
      const res = await page.evaluate(async ({ b64, W, H, Q, MIN, focus }) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + b64;
        await img.decode();
        const w = img.naturalWidth, h = img.naturalHeight;
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const x = c.getContext('2d'); x.drawImage(img, 0, 0);
        const d = x.getImageData(0, 0, w, h).data;
        const px = (i, j) => (j * w + i) * 4;
        const k0 = px(1, 1), bg = [d[k0], d[k0 + 1], d[k0 + 2]];
        const col = new Float64Array(w), row = new Float64Array(h);
        let ink = 0;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
          const k = px(i, j);
          if (Math.abs(d[k] - bg[0]) + Math.abs(d[k + 1] - bg[1]) + Math.abs(d[k + 2] - bg[2]) > 36) { ink++; col[i]++; row[j]++; }
        }
        const share = ink / (w * h);
        if (share < MIN) return { share };
        // 16:10 window with the most ink (ties: centre); the long axis slides, the short one is kept whole.
        let sx = 0, sy = 0, cw = w, ch = h;
        const best = (arr, len, win) => {
          if (win >= len) return 0;
          if (focus === 'left') return 0;
          if (focus === 'right') return len - win;
          if (focus === 'center') return Math.round((len - win) / 2);
          let s = 0; for (let i = 0; i < win; i++) s += arr[i];
          let bestS = s, bestAt = 0; const mid = (len - win) / 2;
          for (let i = 1; i + win <= len; i++) {
            s += arr[i + win - 1] - arr[i - 1];
            if (s > bestS || (s === bestS && Math.abs(i - mid) < Math.abs(bestAt - mid))) { bestS = s; bestAt = i; }
          }
          return bestAt;
        };
        if (w / h > W / H) { cw = Math.round(h * W / H); sx = best(col, w, cw); }
        else { ch = Math.round(w * H / W); sy = best(row, h, ch); }
        const o = document.createElement('canvas'); o.width = W; o.height = H;
        const ox = o.getContext('2d');
        ox.fillStyle = 'rgb(' + bg.join(',') + ')'; ox.fillRect(0, 0, W, H);
        ox.imageSmoothingQuality = 'high';
        ox.drawImage(c, sx, sy, cw, ch, 0, 0, W, H);
        return { share, jpg: o.toDataURL('image/jpeg', Q).split(',')[1] };
      }, { b64: png.toString('base64'), W: OUT_W, H: OUT_H, Q: QUALITY, MIN: MIN_INK, focus: ov.focus || null });
      if (res.jpg) {
        const file = path.join(ROOT, 'thumbs', lang, pg.slug + '.jpg');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, Buffer.from(res.jpg, 'base64'));
        return { status: 'captured', note: 'candidate ' + i + ', ink ' + Math.round(res.share * 100) + '%' };
      }
    }
    return { status: 'skipped', note: n ? 'no candidate with ≥ 4% ink' : 'no figure candidate' };
  } catch (e) {
    return { status: 'failed', note: String(e.message || e).split('\n')[0].slice(0, 120) };
  } finally {
    await page.close().catch(() => {});
  }
}

(async () => {
  const { chromium } = require('playwright');
  const live = (win.KNOWLEDGE_PAGES || []).filter(p => p.status === 'live' && !HUB(p));
  const jobs = [];
  for (const lang of LANGS) for (const pg of live) {
    if (SLUGS.size && !SLUGS.has(pg.slug)) continue;
    if (CATS.size && !CATS.has(pg.category)) continue;
    const exists = fs.existsSync(path.join(ROOT, 'thumbs', lang, pg.slug + '.jpg'));
    if (exists && !ALL && !SLUGS.has(pg.slug)) continue;
    jobs.push({ pg, lang });
  }
  const server = await serve();
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  const contexts = {};
  for (const lang of LANGS) {
    contexts[lang] = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1, locale: lang === 'zh' ? 'zh-CN' : 'en-US', reducedMotion: 'no-preference' });
    await contexts[lang].addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (_) {} }, lang);
    // No service worker registration during capture.
    await contexts[lang].route('**/sw.mjs', r => r.abort());
  }
  const rows = [];
  let next = 0;
  async function worker() {
    while (next < jobs.length) {
      const { pg, lang } = jobs[next++];
      const r = await capture(contexts[lang], base, pg, lang);
      rows.push({ lang, slug: pg.slug, category: pg.category, status: r.status, note: r.note });
      process.stdout.write(r.status[0] === 'c' ? '.' : r.status[0] === 's' ? 's' : 'F');
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, JOBS) }, worker));
  process.stdout.write('\n');
  await browser.close();
  server.close();
  rows.sort((a, b) => a.lang.localeCompare(b.lang) || a.slug.localeCompare(b.slug));
  for (const r of rows.filter(r => r.status !== 'captured')) console.log([r.status.padEnd(8), r.lang, r.slug.padEnd(48), r.note].join('  '));
  const tally = s => rows.filter(r => r.status === s).length;
  console.log(`captured ${tally('captured')} · skipped ${tally('skipped')} · failed ${tally('failed')} (of ${rows.length})`);
})();
