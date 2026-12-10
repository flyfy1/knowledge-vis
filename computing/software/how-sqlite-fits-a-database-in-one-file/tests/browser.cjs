'use strict';
// Minimal browser test: starts its own static server on port 18909, opens the page in Chinese at
// 1280 and 390 px and in English at 1280 px, blocks every third-party request, and checks for
// console errors, overflow, diagram labels and that each lab responds to its controls.
// Usage: NODE_PATH=/Users/songyy/fast/integ-life/integ-games/node_modules \
//   node computing/software/how-sqlite-fits-a-database-in-one-file/tests/browser.cjs
// Optional SHOT_DIR=<dir> saves one desktop and one phone screenshot.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const PORT = +(process.env.PORT || 18909);
const URL = `http://127.0.0.1:${PORT}/computing/software/how-sqlite-fits-a-database-in-one-file/`;
const SHOT = process.env.SHOT_DIR || '';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const hard = setTimeout(() => { console.error('browser: hard timeout'); process.exit(2); }, 120000);

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };

async function open(browser, width, lang) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  await page.route('**/*', r => (r.request().url().startsWith(`http://127.0.0.1:${PORT}/`) ? r.continue() : r.abort()));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|net::ERR_/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(URL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 15000 });
  page.__errors = errors;
  return page;
}

async function checkPage(page, tag) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok(overflow <= 1, `${tag}: horizontal overflow ${overflow}px`);
  const n = await page.evaluate(() => ({ ch: document.querySelectorAll('section.ch, .ch').length, labs: document.querySelectorAll('figure.lab').length, dia: document.querySelectorAll('figure.dia').length }));
  ok(n.labs === 5, `${tag}: expected 5 labs, got ${n.labs}`);
  ok(n.dia === 8, `${tag}: expected 8 diagrams, got ${n.dia}`);
  const raw = await page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].filter(e => /^(ch\d+|dg|u|hero)\.[\w.]+$/.test(e.textContent.trim())).map(e => e.textContent.trim()).slice(0, 5));
  ok(!raw.length, `${tag}: untranslated keys ${raw.join(', ')}`);
  const dg = await page.evaluate(() => {
    const out = [];
    for (const fig of document.querySelectorAll('figure.dia')) {
      const svg = fig.querySelector('svg'), vb = svg.viewBox.baseVal;
      const boxes = [];
      for (const t of svg.querySelectorAll('text')) {
        const s = t.textContent.trim(); const b = t.getBBox();
        if (!s) { out.push(fig.id + ': empty label'); continue; }
        if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${fig.id}: "${s.slice(0, 16)}" outside`);
        boxes.push([s, b]);
      }
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i][1], b = boxes[j][1];
        const ix = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), iy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
        if (ix > 1 && iy > 1) out.push(`${fig.id}: "${boxes[i][0].slice(0, 12)}" overlaps "${boxes[j][0].slice(0, 12)}"`);
      }
    }
    return out;
  });
  ok(!dg.length, `${tag}: diagram labels: ${dg.slice(0, 4).join('; ')}`);
  const ctl = await page.evaluate(() => [...document.querySelectorAll('.ctl > *')].filter(e => { const p = e.parentElement.getBoundingClientRect(), r = e.getBoundingClientRect(); return r.right > p.right + 1 || r.left < p.left - 1; }).length);
  ok(ctl === 0, `${tag}: ${ctl} controls spill out of their row`);
}

async function exercise(page, tag) {
  const txt = s => page.$eval(s, e => e.textContent.trim());
  // L1: page inspector
  await page.$eval('#lab-ch2-model', e => e.scrollIntoView());
  const before = await txt('#c2File');
  await page.$eval('#c2Rows', e => { e.value = '6'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  ok((await txt('#c2File')) !== before, `${tag}: rows slider changes the file size`);
  await page.$eval('#c2Long', e => e.click());
  ok(/3/.test(await txt('#c2Np')), `${tag}: long text adds an overflow page`);
  // L3: bytecode stepper
  await page.$eval('#c5Run', e => e.click());
  ok(/item-7/.test(await txt('#c5Out')), `${tag}: stepper outputs item-7`);
  // L4: crash lab
  await page.$eval('#c6Lies', e => e.click());
  await page.$eval('#c6Cut', e => { e.value = '6'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  ok((await txt('#c6Torn')) !== '0', `${tag}: lying disk produces torn states`);
  // L5: reader sim
  await page.$eval('input[name=c7Mode][value=journal]', e => e.click());
  ok((await txt('#c7Busy')) === '140', `${tag}: rollback mode shows 140 SQLITE_BUSY`);
  // scroll through so every canvas draws once
  for (const id of ['#c2Cv', '#c4Cv', '#c6Cv', '#c7Cv']) { await page.$eval(id, e => e.scrollIntoView()); await page.waitForTimeout(120); }
}

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, w, lang);
      const tag = `${lang}@${w}`;
      await checkPage(page, tag);
      if (SHOT && lang === 'zh') {
        const lab = page.locator(w > 600 ? '#lab-ch2-model' : '#lab-ch6-model');
        await lab.scrollIntoViewIfNeeded();
        await page.waitForTimeout(1200);
        await lab.screenshot({ path: path.join(SHOT, `sqlite-${lang}-${w}.png`) });
      }
      await exercise(page, tag);
      if (lang === 'en') {
        const cjk = await page.evaluate(() => { const t = document.body.innerText.replace(/\n中\nEN\n/, '\n'); const i = t.search(/[㐀-鿿]/); return i < 0 ? '' : t.slice(Math.max(0, i - 30), i + 30); });
        ok(cjk === '', `${tag}: CJK visible in English near "${cjk}"`);
      }
      ok(!page.__errors.length, `${tag}: console errors: ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
    clearTimeout(hard);
  }
  if (fails.length) { fails.forEach(f => console.error('FAIL ' + f)); console.log(`browser: ${checks - fails.length}/${checks} passed`); process.exit(1); }
  console.log(`browser: ${checks}/${checks} passed`);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
