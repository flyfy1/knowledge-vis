'use strict';
// Browser test for computing/systems/how-machines-agree.
// Serves the repo itself on ESSAY_PORT (default 18939) and stops it when done.
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node computing/systems/how-machines-agree/tests/browser.cjs
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const SLUG = 'computing/systems/how-machines-agree';
const M = require(path.join(ROOT, SLUG, 'models.js'));
const B = require(path.join(ROOT, SLUG, 'bindings.cjs'))(M);
const PORT = +(process.env.ESSAY_PORT || 18939);
const DIAGRAMS = 9, LABS = 6;
const killer = setTimeout(() => { console.error('FAIL timeout'); process.exit(2); }, 150000);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.cjs': 'text/javascript',
  '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon'
};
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
      for (const fig of await page.$$('figure')) {
        await fig.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await page.waitForTimeout(40);
      }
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
      const spill = await page.evaluate(() => [...document.querySelectorAll('.ctl')].flatMap(c => {
        const R = c.getBoundingClientRect();
        return [...c.querySelectorAll('*')].filter(e => {
          const r = e.getBoundingClientRect();
          return r.width && (r.right > R.right + 1 || r.left < R.left - 1);
        }).map(e => e.id || e.tagName);
      }).slice(0, 5));
      ok(!spill.length, `${tag}: control children outside their row: ${spill.join(', ')}`);
      const raw = await page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].map(e => e.textContent.trim()).filter(s => /^(ch\d+|dg|meta|site|toc|u|ui)\.[\w.-]+$/.test(s)).slice(0, 5));
      ok(!raw.length, `${tag}: raw keys: ${raw.join(', ')}`);
      const unfilled = await page.evaluate(() => [...document.querySelectorAll('main p, main li, .say, figure')].filter(e => /\{[a-zA-Z_=][\w.]*\}/.test(e.textContent)).map(e => e.id || e.tagName).slice(0, 5));
      ok(!unfilled.length, `${tag}: unfilled placeholders: ${unfilled.join(', ')}`);
      const empty = await page.evaluate(() => [...document.querySelectorAll('.read b, .say')].filter(e => !e.textContent.trim()).map(e => e.id));
      ok(!empty.length, `${tag}: empty readouts: ${empty.join(', ')}`);
      if (lang === 'en') {
        const cjk = await page.evaluate(src => {
          const re = new RegExp(src);
          return [...document.querySelectorAll('main *, title')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && re.test(n.textContent)) && !e.closest('#langToggle')).map(e => e.textContent.trim().slice(0, 30)).slice(0, 5);
        }, CJK.source);
        ok(!cjk.length, `${tag}: CJK on the en page: ${cjk.join(' | ')}`);
      }

      // Lab defaults & interactions
      const read = id => page.$eval('#' + id, e => e.textContent.trim());
      ok((await read('c3Down')).startsWith(B['ch3.d5']), `${tag}: lab3 default down ${B['ch3.d5']}, got ${await read('c3Down')}`);
      ok((await read('c4F')).startsWith(B['ch4.f150']), `${tag}: lab4 default formula ${B['ch4.f150']}, got ${await read('c4F')}`);
      ok((await read('c6Cnt')) === B['ch6.okc'], `${tag}: lab6 default count ${B['ch6.okc']}, got ${await read('c6Cnt')}`);
      ok((await read('c8End')).startsWith(B['ch8.end']), `${tag}: lab8 default end ${B['ch8.end']}, got ${await read('c8End')}`);
      ok((await read('c8Gap')).startsWith(B['ch8.gap']), `${tag}: lab8 default gap ${B['ch8.gap']}, got ${await read('c8Gap')}`);

      // Drive lab 5: unsafe Figure 8
      await page.$eval('#c5Unsafe', e => e.click());
      for (let step = 0; step < 5; step++) await page.$eval('#c5F8', e => e.click());
      const safeText = await read('c5Safe');
      ok(safeText !== (lang === 'zh' ? '安全' : 'Safe'), `${tag}: lab5 Figure 8 unsafe detected violation, got ${safeText}`);
      await page.$eval('#c5Reset', e => e.click());

      // Drive lab 7: AP mode
      await page.$eval('#c7AP', e => e.click());
      ok((await read('c7Crdt')).startsWith(B['ch7.crdt']), `${tag}: lab7 AP crdt ${B['ch7.crdt']}, got ${await read('c7Crdt')}`);

      await page.waitForTimeout(100);
      const errs = page.__errors();
      ok(!errs.length, `${tag}: console errors: ${errs.slice(0, 3).join(' | ')}`);
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
    clearTimeout(killer);
  }
  if (fails.length) {
    for (const f of fails) console.error('FAIL ' + f);
    console.log(`${checks - fails.length}/${checks} checks passed`);
    process.exit(1);
  }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
