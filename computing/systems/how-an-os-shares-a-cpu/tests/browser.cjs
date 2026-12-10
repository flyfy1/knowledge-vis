'use strict';
// Minimal browser test. Serves the repo itself on ESSAY_PORT (default 18927) and stops it when done.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/systems/how-an-os-shares-a-cpu/tests/browser.cjs
// Optional SHOT_DIR=/tmp/agent-tasks/os-cpu/shots writes viewport screenshots of lab 2 (keep them outside the repo).
// Checks zh at 1280 and 390, en at 1280: no console/page errors, no horizontal overflow, targets >= 48 px, no raw keys
// or unfilled placeholders, filled readouts, diagram labels >= 11 px inside the viewBox, controls whose children stay
// inside them, no CJK on the en page, and lab defaults that agree with the numbers the prose states.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const SLUG = 'computing/systems/how-an-os-shares-a-cpu';
const M = require(path.join(ROOT, SLUG, 'models.js'));
const B = require(path.join(ROOT, SLUG, 'bindings.cjs'))(M);
const PORT = +(process.env.ESSAY_PORT || 18927);
const SHOT = process.env.SHOT_DIR || '';
const DIAGRAMS = 9, LABS = 6;
const killer = setTimeout(() => { console.error('FAIL timeout'); process.exit(2); }, 150000);

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.cjs': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const fails = []; let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) fails.push(msg); };
const CJK = /[　-〿㐀-鿿＀-￯]/;

async function open(browser, width, lang) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().includes('127.0.0.1')) errors.push(r.status() + ' ' + r.url()); });
  await page.route(u => !u.hostname.startsWith('127.0.0.1'), r => r.abort());
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(`http://127.0.0.1:${PORT}/${SLUG}/`);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 20000 });
  page.__errors = () => errors.filter(e => !/Failed to load resource|ERR_FAILED|googletagmanager|google-analytics/.test(e));
  return page;
}

function diagramCheck() {
  const out = [];
  for (const fig of document.querySelectorAll('figure.dia')) {
    const svg = fig.querySelector('svg'), name = fig.dataset.dg || fig.id;
    if (!svg) { out.push(name + ': no svg'); continue; }
    const vb = svg.viewBox.baseVal, k = svg.getBoundingClientRect().width / vb.width;
    for (const t of svg.querySelectorAll('text')) {
      const s = t.textContent.trim();
      if (!s || /^dg\./.test(s)) { out.push(name + ': label "' + s + '"'); continue; }
      const b = t.getBBox(), px = parseFloat(getComputedStyle(t).fontSize) * k;
      if (px < 11) out.push(`${name}: "${s.slice(0, 12)}" ${px.toFixed(1)}px`);
      if (b.x < -0.5 || b.x + b.width > vb.width + 0.5) out.push(`${name}: "${s.slice(0, 14)}" outside`);
    }
  }
  return out;
}

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [lang, width] of [['zh', 1280], ['zh', 390], ['en', 1280]]) {
      const tag = `${lang} ${width}`;
      const page = await open(browser, width, lang);
      for (const fig of await page.$$('figure')) { await fig.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(40); }
      ok(await page.$$eval('figure.dia', s => s.length) === DIAGRAMS, `${tag}: ${DIAGRAMS} diagrams`);
      ok(await page.$$eval('figure.lab', s => s.length) === LABS, `${tag}: ${LABS} labs`);
      const dg = await page.evaluate(diagramCheck);
      ok(!dg.length, `${tag}: diagrams: ${dg.slice(0, 6).join(' | ')}`);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok(over <= 0, `${tag}: horizontal overflow ${over}px`);
      const small = await page.evaluate(() => [...document.querySelectorAll('figure button, figure input, #langToggle button')].map(e => {
        const r = (e.matches('input[type=checkbox],input[type=radio]') ? e.closest('label') : e).getBoundingClientRect();
        return r.width && (r.width < 47.5 || r.height < 47.5) ? `${e.id || e.name} ${r.width | 0}x${r.height | 0}` : '';
      }).filter(Boolean));
      ok(!small.length, `${tag}: targets under 48px: ${small.slice(0, 6).join(', ')}`);
      const spill = await page.evaluate(() => [...document.querySelectorAll('.ctl')].flatMap(c => { const R = c.getBoundingClientRect(); return [...c.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > R.right + 1 || r.left < R.left - 1); }).map(e => e.id || e.tagName); }).slice(0, 5));
      ok(!spill.length, `${tag}: control children outside their row: ${spill.join(', ')}`);
      const raw = await page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].map(e => e.textContent.trim()).filter(s => /^(ch\d+|dg|meta|site|toc|u)\.[\w.-]+$/.test(s)).slice(0, 5));
      ok(!raw.length, `${tag}: raw keys: ${raw.join(', ')}`);
      const unfilled = await page.evaluate(() => [...document.querySelectorAll('main p, main li, .say, figure')].filter(e => /\{[a-zA-Z_=][\w.]*\}/.test(e.textContent)).map(e => e.id || e.tagName).slice(0, 5));
      ok(!unfilled.length, `${tag}: unfilled placeholders: ${unfilled.join(', ')}`);
      const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say')].filter(e => !e.textContent.trim()).map(e => e.id));
      ok(!empty.length, `${tag}: empty readouts: ${empty.join(', ')}`);
      if (lang === 'en') {
        const cjk = await page.evaluate(src => { const re = new RegExp(src); return [...document.querySelectorAll('main *, title')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && re.test(n.textContent)) && !e.closest('#langToggle')).map(e => e.textContent.trim().slice(0, 30)).slice(0, 5); }, CJK.source);
        ok(!cjk.length, `${tag}: CJK on the en page: ${cjk.join(' | ')}`);
      }
      // lab defaults agree with the prose
      const read = id => page.$eval('#' + id, e => e.textContent.trim());
      ok((await read('p1Worst')).startsWith(B['ch1.t4Worst'] + ' '), `${tag}: lab1 default worst ${B['ch1.t4Worst']}, got ${await read('p1Worst')}`);
      ok((await read('b2T')).startsWith(B['ch2.convoyFifo'] + ' '), `${tag}: lab2 default turnaround ${B['ch2.convoyFifo']}, got ${await read('b2T')}`);
      ok((await read('i6Blk')).startsWith(B['ch6.raw10'] + ' '), `${tag}: lab6 default block ${B['ch6.raw10']}, got ${await read('i6Blk')}`);
      ok((await read('m4Gap')).length > 0 && (await read('f5Max')).includes(B['ch5.strideMax']), `${tag}: lab4/5 defaults`);
      // drive the labs once
      await page.$eval('input[name=b2p][value=sjf]', e => e.click());
      ok((await read('b2T')).startsWith(B['ch2.convoySjf'] + ' '), `${tag}: lab2 SJF ${B['ch2.convoySjf']}, got ${await read('b2T')}`);
      await page.$eval('input[name=p1m][value=coop]', e => e.click());
      ok((await read('p1Left')).startsWith(B['ch1.coopLoopLeft']), `${tag}: lab1 coop unanswered ${B['ch1.coopLoopLeft']}`);
      await page.$eval('#i6Inh', e => e.click());
      ok((await read('i6Blk')).startsWith(B['ch6.inh'] + ' '), `${tag}: lab6 inherit ${B['ch6.inh']}`);
      await page.evaluate(() => { const e = document.getElementById('m4B'); e.value = 2; e.dispatchEvent(new Event('input', { bubbles: true })); });
      ok((await read('m4Gap')).startsWith(B['ch4.boostGap'] + ' '), `${tag}: lab4 boost gap ${B['ch4.boostGap']}`);
      await page.$eval('input[name=f5j][value=zero]', e => e.click());
      ok((await read('f5Streak')).includes(B['ch5.zeroStreak']), `${tag}: lab5 zero streak ${B['ch5.zeroStreak']}`);
      await page.evaluate(() => { const e = document.getElementById('s3Q'); e.value = 3; e.dispatchEvent(new Event('input', { bubbles: true })); });
      ok((await read('s3Lost')).startsWith(B['ch3.lost1']), `${tag}: lab3 q=1 lost ${B['ch3.lost1']}, got ${await read('s3Lost')}`);
      await page.waitForTimeout(100);
      const errs = page.__errors();
      ok(!errs.length, `${tag}: console errors: ${errs.slice(0, 3).join(' | ')}`);
      if (SHOT) {
        fs.mkdirSync(SHOT, { recursive: true });
        await page.$eval('#lab2', e => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await page.waitForTimeout(150);
        await page.screenshot({ path: path.join(SHOT, `${lang}-${width}-lab2.png`) });
        await page.$eval('#lab4', e => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await page.waitForTimeout(150);
        await page.screenshot({ path: path.join(SHOT, `${lang}-${width}-lab4.png`) });
      }
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
    clearTimeout(killer);
  }
  if (fails.length) { for (const f of fails) console.error('FAIL ' + f); console.log(`${checks - fails.length}/${checks} checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
