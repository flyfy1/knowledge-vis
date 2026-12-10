'use strict';
// Minimal browser test: starts its own static server on port 18933, opens the page in Chinese at 1280 and
// 390 px and in English at 1280 px, blocks every third-party request, and checks for console errors,
// overflow, diagram labels and that each lab responds to its controls.
// Usage: NODE_PATH=/Users/songyy/fast/integ-life/integ-games/node_modules \
//   node computing/systems/how-a-database-keeps-its-promises/tests/browser.cjs
// Optional SHOT_DIR=<dir> saves one desktop and one phone screenshot.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const PORT = +(process.env.PORT || 18933);
const URL = `http://127.0.0.1:${PORT}/computing/systems/how-a-database-keeps-its-promises/`;
const SHOT = process.env.SHOT_DIR || '';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const hard = setTimeout(() => { console.error('browser: hard timeout'); process.exit(2); }, 150000);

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
  const n = await page.evaluate(() => ({ labs: document.querySelectorAll('figure.lab').length, dia: document.querySelectorAll('figure.dia').length, ch: document.querySelectorAll('main section').length }));
  ok(n.labs === 6, `${tag}: expected 6 labs, got ${n.labs}`);
  ok(n.dia === 10, `${tag}: expected 10 diagrams, got ${n.dia}`);
  const raw = await page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].filter(e => /^(ch\d+w?|dg|u|hero)\.[\w.]+$/.test(e.textContent.trim())).map(e => e.textContent.trim()).slice(0, 5));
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
  const click = s => page.$eval(s, e => e.click());
  const range = (s, v) => page.$eval(s, (e, v) => { e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  // L1: two-transaction bench. Lost update under read committed: r1 r2 w1 c1 w2 c2 goes wrong
  await page.$eval('#lab-ch2-model', e => e.scrollIntoView());
  for (const b of ['#c2T1', '#c2T2', '#c2T1', '#c2T1', '#c2T2', '#c2T2']) await click(b);
  ok(/11/.test(await txt('#c2State')), `${tag}: lost update leaves x = 11`);
  ok((await txt('#c2Verdict')) !== (await page.evaluate(() => window.ESSAY_COPY[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en']['ch2.v.ok'])), `${tag}: the bench flags the lost update`);
  ok(/8/.test(await txt('#c2Count')) && /12/.test(await txt('#c2Count')), `${tag}: count tile shows 8 of 12`);
  await click('input[name=c2Lv][value=ssi]');
  await click('input[name=c2Sc][value=skew]');
  await click('#c2Next');
  ok(/^0\D/.test(await txt('#c2Count')), `${tag}: SSI write skew has no bad execution`);
  // L2: conflict graph
  await click('input[name=c3Pre][value=lost]');
  ok((await txt('#c3Order')) === '—', `${tag}: lost-update schedule has no serial order`);
  await page.$$eval('#c3Ops button', bs => bs[1].click());
  await click('#c3Right');
  ok(/T1/.test(await txt('#c3Order')), `${tag}: moving r2(x) right makes it serializable`);
  // L3: version chain
  await range('#c5Snap', 3);
  ok(/130/.test(await txt('#c5Sees')), `${tag}: reader at time 3 sees 130`);
  await click('#c5Open');
  ok((await txt('#c5Kept')) === '1', `${tag}: closed reader frees all but one version`);
  // L4: on-call
  await click('input[name=c5wLv][value=si]');
  await range('#c5wOff', 1);
  ok((await txt('#c5wOn')) === '0', `${tag}: SI leaves nobody on call`);
  await click('input[name=c5wLv][value=ssi]');
  ok((await txt('#c5wOn')) === '1', `${tag}: SSI keeps one on call`);
  // L5: WAL
  await click('#c6Wal');
  await range('#c6Cut', 6);
  ok(/1 \/ 15|1 \/ 15/.test(await txt('#c6Sweep')), `${tag}: without the WAL rule one crash point fails`);
  await click('#c6Wal');
  await click('#c6Lies');
  ok(!/^0 /.test(await txt('#c6Sweep')), `${tag}: lying disk produces failures`);
  // L6: 2PC
  await range('#c8Crash', 4);
  ok((await txt('#c8Locks')) === '2', `${tag}: crash after the decision leaves both waiting`);
  await click('#c8Rec');
  ok((await txt('#c8Locks')) === '0', `${tag}: restart resolves the wait`);
  for (const id of ['#c3Cv', '#c5Cv', '#c5wCv', '#c6Cv', '#c8Cv']) { await page.$eval(id, e => e.scrollIntoView()); await page.waitForTimeout(120); }
}

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang] of [[1280, 'zh'], [390, 'zh'], [1280, 'en']]) {
      const page = await open(browser, w, lang);
      const tag = `${lang}@${w}`;
      await checkPage(page, tag);
      if (SHOT && lang === 'zh') {
        const lab = page.locator(w > 600 ? '#lab-ch2-model' : '#lab-ch6-model');
        await lab.scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
        await lab.screenshot({ path: path.join(SHOT, `db-${lang}-${w}.png`) });
        if (w > 600) { const l2 = page.locator('#lab-ch5-oncall'); await l2.scrollIntoViewIfNeeded(); await page.waitForTimeout(600); await l2.screenshot({ path: path.join(SHOT, `db-oncall-${w}.png`) }); }
        else { const l3 = page.locator('#lab-ch8-model'); await l3.scrollIntoViewIfNeeded(); await page.waitForTimeout(600); await l3.screenshot({ path: path.join(SHOT, `db-2pc-${w}.png`) }); }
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
