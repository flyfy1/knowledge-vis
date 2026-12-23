'use strict';
// Browser test: starts its own static server on port 18948 and opens the page in both languages at 1280, 390
// and 320 px, plus once with reduced motion. Third-party requests are blocked. Checks console errors, overflow,
// diagram labels (inside the SVG, not overlapping, at least 11 px), control sizes, and that each lab responds.
// Usage: NODE_PATH=<dir with playwright> node computing/systems/how-data-is-found-on-disk/tests/browser.cjs
// Optional SHOT_DIR=<dir> saves screenshots of the hero, every lab and every diagram.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const PORT = +(process.env.PORT || 18948), BASE = `http://127.0.0.1:${PORT}/`, URL = BASE + 'computing/systems/how-data-is-found-on-disk/';
const SHOT = process.env.SHOT_DIR || '';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const hard = setTimeout(() => { console.error('browser: hard timeout'); process.exit(2); }, 240000);
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };

async function open(browser, width, lang, reduced) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' }), errors = [];
  await page.route('**/*', r => (r.request().url().startsWith(BASE) ? r.continue() : r.abort()));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|net::ERR_/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(URL); await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 15000 });
  page.__errors = errors; return page;
}
async function layout(page, tag) {
  const r = await page.evaluate(() => {
    const out = [], n = s => document.querySelectorAll(s).length;
    for (const fig of document.querySelectorAll('figure.dia')) {
      const svg = fig.querySelector('svg'), vb = svg.viewBox.baseVal, k = svg.getBoundingClientRect().width / vb.width, boxes = [];
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(), b = t.getBBox(); if (!s) { out.push(fig.id + ': empty label'); continue; }
        if (b.x < -0.5 || b.x + b.width > vb.width + 0.5 || b.y < -0.5 || b.y + b.height > vb.height + 0.5) out.push(`${fig.id}: "${s}" outside`);
        if (parseFloat(getComputedStyle(t).fontSize) * k < 11) out.push(`${fig.id}: "${s}" is ${(parseFloat(getComputedStyle(t).fontSize) * k).toFixed(1)}px`);
        for (const [s2, a] of boxes) if (Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > 1 && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > 1) out.push(`${fig.id}: "${s2}" overlaps "${s}"`);
        boxes.push([s, b]);
      }
    }
    const small = [...document.querySelectorAll('.ctl button, .ctl .seg label, .ctl label.chk, .ctl input[type=range], #langToggle button, .toc a')].filter(e => e.getBoundingClientRect().height < 47.5).length;
    const spill = [...document.querySelectorAll('.ctl > *, .seg > *, .read > div > b')].filter(e => { const p = e.parentElement.getBoundingClientRect(), q = e.getBoundingClientRect(); return q.right > p.right + 1 || q.left < p.left - 1; }).length;
    const raw = [...document.querySelectorAll('[data-i18n],[data-i18n-html],output,.say,.read b')].filter(e => /^(ch\d+|dg|u|hero)\.[\w.]+$/.test(e.textContent.trim()) || /\{\w+\}|\{=/.test(e.textContent)).map(e => e.textContent.trim()).slice(0, 4);
    return { over: document.documentElement.scrollWidth - innerWidth, labs: n('figure.lab'), dia: n('figure.dia'), ch: n('main section.ch, section.ch'), out, small, spill, raw };
  });
  ok(r.over <= 1, `${tag}: horizontal overflow ${r.over}px`); ok(r.labs === 6, `${tag}: ${r.labs} labs`); ok(r.dia === 12, `${tag}: ${r.dia} diagrams`); ok(r.ch === 11, `${tag}: ${r.ch} chapters`);
  ok(!r.out.length, `${tag}: diagrams: ${r.out.slice(0, 6).join('; ')}`); ok(!r.small, `${tag}: ${r.small} targets under 48px`); ok(!r.spill, `${tag}: ${r.spill} controls spill`); ok(!r.raw.length, `${tag}: raw keys ${r.raw.join(', ')}`);
}
async function drive(page, tag) {
  const txt = s => page.$eval(s, e => e.textContent.trim()), click = s => page.$eval(s, e => e.click());
  const range = (s, v) => page.$eval(s, (e, x) => { e.value = String(x); e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  ok(await txt('#c2H') === '4', `${tag}: 100 million rows, 4 levels`); await range('#c2K', 100); ok(await txt('#c2H') === '5', `${tag}: long keys, 5 levels`); await range('#c2R', 17); await range('#c2N', 5); ok(/^0/.test(await txt('#c2D')), `${tag}: small index fully cached`);
  await click('input[name=c3O][value=asc]'); ok(await txt('#c3B') === '50%', `${tag}: ascending fill 50%`); await click('#c3E'); ok(await txt('#c3B') === '100%', `${tag}: append fill 100%`);
  await click('input[name=c4Q][value=city]'); const back = await txt('#c4T'); await click('input[name=c4I][value=cov]'); ok(back === '710' && await txt('#c4T') === '6', `${tag}: covering index 710 → 6 (${back})`);
  await range('#c5W', 100); ok(/37,336.*3,047/.test(await txt('#c5Io')), `${tag}: bench totals ${await txt('#c5Io')}`); await click('input[name=c5K][value=new]'); ok(/\b318\b/.test(await txt('#c5Io')), `${tag}: appending favours the B+ tree`);
  const a = await txt('#c6Fp'); await range('#c6K', 1); ok(await txt('#c6Fp') !== a, `${tag}: filter responds`); await click('#c6S');
  await click('input[name=c7P][value=tier]'); ok(await txt('#c7Runs') === '27', `${tag}: tiering T = 10 has 27 files`); await range('#c7T', 2); ok(await txt('#c7Runs') === '10', `${tag}: T = 2 has 10`);
  for (const id of ['c2', 'c3', 'c4', 'c5', 'c6', 'c7']) {
    await page.$eval(`#${id}Cv`, e => e.scrollIntoView({ block: 'center' })); // canvases draw once in view, after the smooth scroll (0.5 to 0.8 s)
    const drawn = await page.waitForFunction(q => { const c = document.querySelector(q), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) k++; return k > 500; }, `#${id}Cv`, { timeout: 5000 }).then(() => true, () => false);
    ok(drawn, `${tag}: ${id} canvas is drawn`);
  }
}
(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, reduced] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'zh', true]]) {
      const page = await open(browser, w, lang, reduced), tag = `${lang}@${w}${reduced ? ' reduced motion' : ''}`;
      await layout(page, tag);
      if (reduced) ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto' && !document.getAnimations().length), `${tag}: nothing moves`);
      if (SHOT && !reduced) {
        await page.screenshot({ path: path.join(SHOT, `hero-${lang}-${w}.png`) });
        for (const el of await page.$$('figure.lab, figure.dia')) { const id = await el.evaluate(e => e.id); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(150); await el.screenshot({ path: path.join(SHOT, `${id}-${lang}-${w}.png`) }); }
      }
      await drive(page, tag);
      if (lang === 'en') { const cjk = await page.evaluate(() => { const t = document.body.innerText.replace(/\n中\nEN\n/, '\n'), i = t.search(/[㐀-鿿]/); return i < 0 ? '' : t.slice(Math.max(0, i - 30), i + 30); }); ok(!cjk, `${tag}: CJK near "${cjk}"`); }
      ok(!page.__errors.length, `${tag}: console errors: ${page.__errors.slice(0, 3).join(' | ')}`); await page.close();
    }
  } finally { await browser.close(); server.close(); clearTimeout(hard); }
  fails.forEach(x => console.error('FAIL ' + x)); console.log(`browser: ${checks - fails.length}/${checks} passed`); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
