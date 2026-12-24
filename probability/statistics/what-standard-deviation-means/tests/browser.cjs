'use strict';
// Browser smoke test for "Standard Deviation vs Variance".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node probability/statistics/what-standard-deviation-means/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19029) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/probability/statistics/what-standard-deviation-means/';
const PORT = Number(process.env.ESSAY_PORT || 19029);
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

  const is = async (id, re, what) => { const v = await text(id); ok(re.test(v), `${tag}: ${what}: ${v}`); };
  const type = v => page.fill('#c2T', v), en = tag.startsWith('en');
  // the page scrolls smoothly and draws a canvas only when it is on screen: wait until it is in view and has ink
  const seen = async lab => { await page.evaluate(i => document.querySelector('#' + i + ' canvas').scrollIntoView({ block: 'center' }), lab); const done = await page.waitForFunction(i => { const c = document.querySelector('#' + i + ' canvas'), r = c.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0 || !c.width) return false; const y = scrollY; if (window.__y !== y) { window.__y = y; return false; } return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v); }, lab, { timeout: 5000, polling: 100 }).then(() => true, () => false); ok(done, `${tag}: ${lab} drew`); };
  const snap = async (lab, name) => { await seen(lab); if (!process.env.SHOTS || /reduced/.test(tag)) return; await page.waitForTimeout(150); await (await page.$('#' + lab)).screenshot({ path: `${process.env.SHOTS}/${tag.replace('@', '-')}-${name}.png` }); };
  // ch2: the reader's own numbers, right and wrong
  await is('c2S', /^2\.23607$/, 'five days, sample'); await is('c2P', /^2$/, 'five days, population'); await is('c2Steps', /20 ÷ \(5 − 1\) = 5/, 'step 5'); await pick('c2w', 'p'); await is('c2Steps', /20 ÷ 5 = 4/, 'step 5, whole group'); await pick('c2w', 's');
  await type(''); await is('c2S', /^—$/, 'empty'); await is('c2M', en ? /No numbers yet/ : /还没有数/, 'empty says so'); ok(await page.isHidden('#c2Steps'), tag + ': empty shows no steps');
  await type('7'); await is('c2S', /^—$/, 'single, sample'); await is('c2P', /^0$/, 'single, population'); await is('c2Say', /#DIV\/0!/, 'single says why'); await pick('c2w', 'p'); await is('c2Say', /0/, 'single, whole group'); await pick('c2w', 's');
  await type('hello, five'); await is('c2S', /^—$/, 'no numbers at all'); await is('c2M', en ? /found no numbers/ : /没有读到数/, 'no numbers says so');
  await type('2, 4, 5kg, 6 <b>x</b> 8'); await is('c2M', /5kg.*<b>x<\/b>/, 'wrong entries named'); await is('c2Mean', /^5$/, 'the rest is used'); await snap('lab1', 'wrong');
  await type('２，４、5；6\n8'); await is('c2S', /^2\.23607$/, 'full-width'); await type('3 3 3'); await is('c2S', /^0$/, 'equal numbers');
  await type('1000000004 1000000007 1000000013 1000000016'); await is('c2S', /^5\.47723$/, 'large close numbers'); await is('c2Mean', /^1000000010$/, 'large mean in full'); await snap('lab1', 'large');
  await type('0.1, 0.2, 0.3'); ok(!/×10/.test(await text('c2Steps')) && /0\.2\s*0\s*0(?!\.)/.test(await text('c2Steps')), `${tag}: decimals leave no float residue: ${await text('c2Steps')}`); await is('c2S', /^0\.1$/, 'decimals'); await snap('lab1', 'dec');
  await type('-123456.789 5'); await is('c2Steps', /−123456\.789/, 'number shown as typed');
  await type(Array.from({ length: 40 }, (_, i) => -123456.789 * (i + 1)).join('\n')); await is('c2Steps', /28/, 'long list says how many are not shown'); await snap('lab1', 'long');
  await type(Array(5100).fill(1).join(' ')); await is('c2M', /5,000/, 'cap');
  await type('1,234 5,678'); await is('c2M', /1,234.*(split|拆)/, 'thousands comma explained'); await type('5000000000000 5000000000001'); await is('c2S', /^0\.707107$/, 'very large'); await snap('lab1', 'huge'); await type('0.0000000012 0.0000000015'); await is('c2S', /^2\.1213×10⁻¹⁰$/, 'very small'); await type('1000000.5\n1000001'); await is('c2Mean', /^1000000\.75$/, 'close large numbers keep their mean'); await type('1000000000.1 1000000000.2 1000000000.4'); await snap('lab1', 'close');
  await click('c2Typo'); await is('c2Z', /^2\.84$/, 'typing error passes the 3 SD rule'); await snap('lab1', 'typo'); await click('c2A'); await click('c2B'); await is('c2S', /^6\.67083$/, 'bus B'); await click('c2Clear'); await is('c2S', /^—$/, 'clear'); await click('c2Five'); await is('c2S', /^2\.23607$/, 'back');
  // ch3
  await click('c3Mean'); await is('c3Ss', /^50$/, 'at the mean'); await snap('lab2', 'mean'); await click('c3Med'); await is('c3Sa', /^11$/, 'at the median'); await set('c3C', 1); await snap('lab2', 'left'); await set('c3C', 8); await set('c3C', 6); await is('c3Ss', /^70$/, 'ch3 back');
  // ch5
  await is('c5K', /^1,000$/, 'ch5 start'); await click('c5Many'); await click('c5Many'); await is('c5K', /^3,000$/, 'more samples'); await is('c5A', /^1\.[89]/, '÷ n too small'); await is('c5B', /^2\.[89]|^3\.0/, '÷ (n − 1) about right'); await snap('lab3', 'more'); await pick('c5b', 'odd'); await is('c5V', /^9\.00$/, 'lopsided box'); await snap('lab3', 'odd'); await set('c5N', 12); await set('c5N', 2); await click('c5Reset'); await is('c5K', /^1$/, 'start over'); await click('c5One'); await is('c5K', /^2$/, 'one more'); await snap('lab3', 'few'); await pick('c5b', 'die'); await set('c5N', 3);
  // ch6
  await is('c6I', /^95\.4%$|^95\.5%$/, 'bell at 2'); for (const [sh, re] of [['flat', /^100\.0%$/], ['wait', /^95\.0%$/], ['tail', /^9[56]\.\d%$/], ['light', /^97%$/], ['worst', /^75\.0%$/]]) { await pick('c6s', sh); await is('c6I', re, sh + ' at 2'); await snap('lab4', sh); } await set('c6K', 1); await is('c6I', /^0\.0%$/, 'worst case at 1'); await pick('c6s', 'tail'); await set('c6K', 3); await is('c6Say', /5\.1/, 'heavy tail at 3'); await set('c6K', 4); await pick('c6s', 'bell'); await set('c6K', 2);
  // ch8
  await is('c8N' + 'o', /^20$/, 'ch8 start'); const se = parseFloat(await text('c8E')); for (const i of [0, 1, 2, 3, 4, 5, 6, 7]) { await set('c8N', i); ok(Math.abs(parseFloat(await text('c8S')) - 8) < 0.45, `${tag}: first group typical at size ${i}`); } await set('c8N', 1); await set('c8N', 7); ok(parseFloat(await text('c8E')) < se / 7, tag + ': SE shrinks'); ok(Math.abs(parseFloat(await text('c8S')) - 8) < 0.5, tag + ': SD stays'); await snap('lab5', 'many'); const m0 = await text('c8M'); await set('c8N', 0); await click('c8Again'); await click('c8Again'); ok(await text('c8M') !== m0, tag + ': another group'); await snap('lab5', 'ten'); await click('c8Back'); await is('c8No', /^20$/, 'ch8 back');
  // ch9
  await is('c9S', /^5\.00$/, '3 and 4 make 5'); await click('c9Same'); await is('c9S', /^7\.00$/, 'together'); await snap('lab6', 'same'); await click('c9Opp'); await is('c9S', /^1\.00$/, 'opposite'); await pick('c9o', 'diff'); await is('c9S', /^7\.00$/, 'difference of opposites'); await pick('c9o', 'sum'); await set('c9R', 0.5); await is('c9S', /^6\.08$/, 'partly'); await snap('lab6', 'part'); await set('c9A', 10); await set('c9R', -0.6); await snap('lab6', 'wide'); await set('c9A', 3); await click('c9Free'); await is('c9S', /^5\.00$/, 'ch9 back');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab select, figure.lab textarea, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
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
