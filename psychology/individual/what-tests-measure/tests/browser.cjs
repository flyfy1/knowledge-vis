'use strict';
// Browser smoke test for "What Do IQ, Big Five and MBTI Tests Actually Measure?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/individual/what-tests-measure/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19012) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/psychology/individual/what-tests-measure/';
const PORT = Number(process.env.ESSAY_PORT || 19012);
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const guard = setTimeout(() => { console.error('browser test timed out'); process.exit(2); }, process.env.SHOTS ? 900000 : 360000);

function serve(port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open(browser, base, width, lang, still) {
  const ctx = await browser.newContext({ reducedMotion: still ? 'reduce' : 'no-preference', viewport: { width, height: 900 }, serviceWorkers: 'block' });
  await ctx.route('**/*', r => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  page.__errors = errors; page.__ctx = ctx;
  return page;
}

async function scrollAll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(25); }
}

async function drive(page, tag) {
  const set = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]);
  const click = id => page.evaluate(id => document.getElementById(id).click(), id);
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);

  const has = async (id, re) => re.test(await text(id)), is = async (id, re, what) => ok(await has(id, re), `${tag}: ${what}: ${await text(id)}`), number = async id => parseFloat(await text(id));
  const snap = async (lab, name) => { if (!process.env.SHOTS || /reduced/.test(tag)) return; const h = await page.$('#' + lab); await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(150); await h.screenshot({ path: `${process.env.SHOTS}/${tag.replace('@', '-')}-${name}.png` }); };
  // ch1: the same person against other groups; an easy test hits its ceiling
  await is('c1S', /^100$/, 'ch1 start'); await pick('c1g', 'old'); await is('c1S', /^108$/, 'ch1 old norms'); await pick('c1g', 'strong'); await is('c1S', /^85$/, 'ch1 selective class'); await snap('lab1', 'strong');
  await pick('c1g', 'now'); await set('c1H', -2); await is('c1T', /^128$/, 'ch1 ceiling'); await set('c1K', 60); await is('c1S', /^128$/, 'ch1 perfect paper'); await snap('lab1', 'easy'); await set('c1H', 2); await set('c1K', 0); await set('c1H', 0); await set('c1K', 30); await is('c1S', /^100$/, 'ch1 back');
  // ch2
  await is('c2T', /^27%/, 'ch2 retest'); await is('c2S', /^6\.4/, 'ch2 SEM'); await set('c2R', 0.98); await is('c2B', /^108–116$/, 'ch2 tight'); await snap('lab2', 'tight'); await set('c2X', 130); await set('c2R', 0.82); await is('c2G', /^125$/, 'ch2 best guess'); await set('c2X', 114); await snap('lab2', 'edge'); await set('c2R', 0.5); await set('c2X', 70); await set('c2X', 140); await set('c2X', 112); await set('c2R', 0.82);
  // ch4
  await is('c4S', /^52%/, 'ch4 start'); const fitSay = await text('c4Say'); await set('c4M', 50); ok(await text('c4Say') !== fitSay, tag + ': ch4 one factor no longer enough'); await snap('lab3', 'half'); await set('c4M', 0); await is('c4W', /^0\.[4-6]/, 'ch4 split'); await click('c4Spear'); await is('c4S', /^63%/, 'ch4 Spearman'); await is('c4W', /^0\.06$/, 'ch4 Spearman'); await is('c4R', /^0\.40–0\.83$/, 'ch4 Spearman'); await snap('lab3', 'spear'); await click('c4Deal'); await set('c4N', 80); await set('c4N', 10); await click('c4Base'); await is('c4S', /^52%/, 'ch4 back'); await is('c4R', /^0\.41–0\.62$/, 'ch4 back');
  // ch7
  await is('c7P', /57/, 'ch7 job'); await is('c7T', /^18%/, 'ch7 job'); await click('c7Grade'); await is('c7P', /68/, 'ch7 grades'); await is('c7G', /29.*95/, 'ch7 grades'); await snap('lab4', 'grade'); await click('c7Re'); await is('c7P', /81/, 'ch7 retest'); await click('c7Inc'); await is('c7P', /56/, 'ch7 income'); await set('c7R', 0); await is('c7P', /50/, 'ch7 nothing'); await is('c7T', /^10%/, 'ch7 nothing'); await set('c7R', 0.9); await set('c7Q', 99); await set('c7Q', 1); await set('c7Q', 84); await click('c7Job');
  // ch9
  await is('c9F', /^45%/, 'ch9 start'); await set('c9R', 0.81); await is('c9F', /^41%/, 'ch9 .81'); await set('c9R', 0.86); await is('c9F', /^47%/, 'ch9 .86'); await set('c9R', 0.84); await pick('c9w', 'two'); await is('c9F', /^76%/, 'ch9 two kinds'); await snap('lab5', 'two'); await pick('c9w', 'blur'); await is('c9F', /^4\d%|^50%/, 'ch9 overlapping'); await snap('lab5', 'blur'); await pick('c9w', 'one'); await set('c9R', 0.5); await set('c9R', 0.99); await snap('lab5', 'high'); await set('c9R', 0.84);
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, figure.lab input[type=number], figure.lab label.chk').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
    out.clip = [...document.querySelectorAll('.btn, .read b, .seg label, .ctl .rng > span')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
    const txt = document.body.innerText;
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.lab.length === 0, `${tag}: diagram labels ${r.lab.join('; ')}`);
  ok(r.clip.length === 0, `${tag}: clipped ${[...new Set(r.clip)].join('; ')}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);                                          // fails if another process holds the port
  const base = `http://127.0.0.1:${PORT}`;
  const got = await new Promise((r, j) => http.get(base + REL + 'models.js', x => { let d = ''; x.on('data', c => { d += c; }).on('end', () => r(d)); }).on('error', j));
  if (got !== fs.readFileSync(path.join(ROOT, REL, 'models.js'), 'utf8')) throw new Error('port serves other files');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, still] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'still'], [390, 'zh', 'still']]) {
      const tag = `${lang}@${w}${still ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, still);
      await sweep(page, tag, lang);
      if (process.env.SHOTS && !still) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(120); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id') || 'lab-list'}.png` }); }
      }
      await drive(page, tag);
      await sweep(page, tag + ' after use', lang);
      ok(page.__errors.length === 0, `${tag}: errors ${page.__errors.slice(0, 3).join(' | ')}`);
      await page.__ctx.close();
    }
  } finally {
    await browser.close();
    srv.close();
    clearTimeout(guard);
  }
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} browser checks passed`); process.exit(1); }
  console.log(`${checks}/${checks} browser checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
