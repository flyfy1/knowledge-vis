'use strict';
// Browser smoke test for "How Do QR Codes Work?".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node tech/devices/how-qr-codes-work/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19042) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/tech/devices/how-qr-codes-work/';
const PORT = Number(process.env.ESSAY_PORT || 19042);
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
  const errors = []; page.__asked = []; page.on('request', r => page.__asked.push(r.url() + (r.postData() || '')));
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/favicon|pagefind|page-provenance/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });
  await page.addInitScript(l => { try { localStorage.setItem('knowledge-lang', l); } catch (e) {} }, lang);
  await page.goto(base + REL);
  await page.waitForFunction(() => window.__essayReady === true, null, { timeout: 30000 });
  await page.waitForTimeout(400); page.__errors = errors; page.__ctx = ctx;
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

  const has = async (id, re) => re.test(await text(id));
  ok(await has('c2W', /^1\.0 : 1\.0 : 3\.0 : 1\.0 : 1\.0$/), `${tag}: ch2 ratio ${await text('c2W')}`); ok(await has('c2Say', /What is left|剩下的都在/), `${tag}: ch2 pass`); await set('c2O', 14); await set('c2A', 90); ok(await has('c2Say', /No 1:1:3:1:1|没有 1:1:3:1:1|none\.|一处不剩/), `${tag}: ch2 far ${await text('c2Say')}`); ok(!await has('c2Say', /outside the picture|图的外面/), `${tag}: ch2 line on the picture at 90 degrees, 14`); await set('c2A', 45); await set('c2O', 30); ok(await has('c2Say', /outside the picture|图的外面/), `${tag}: ch2 says when the line is off the picture`);
  ok(await has('c3R', /^(No|不能)$/), `${tag}: ch3 three points`); await pick('c3p', '4'); ok(await has('c3Say', /Every dot|每个取样点/), `${tag}: ch3 four points`); await set('c3Y', 0); await set('c3B', 45); ok(await has('c3Say', /fill them in|补了回来|Every dot/), `${tag}: ch3 bent ${await text('c3W')}`); await set('c3Y', 40); ok(await has('c3Say', /try another|换个角度/), `${tag}: ch3 bent and turned`);
  ok(await has('c4M', /capitals|大写/), `${tag}: ch4 mode`); for (const s of ['1', '2', '3', '4', '5']) { await pick('c4s', s); ok(await has('c4Say', /\S/), `${tag}: ch4 step ${s}`); }
  const SECRET = 'zq7 private 秘密 9'; await page.locator('#c4T').click(); await page.locator('#c4T').fill(SECRET); await page.locator('#c4T').blur(); ok(await has('c4M', /Any text|任意文字/), `${tag}: ch4 bytes`); await pick('c4l', 'H'); await page.waitForTimeout(150);
  const kept = await page.evaluate(s => { const p = s.split(' ')[0]; return [document.body.innerText.includes(p), document.documentElement.outerHTML.includes(p), location.href.includes(p), document.title.includes(p), JSON.stringify(localStorage).includes(p) || JSON.stringify(sessionStorage).includes(p), document.cookie.includes(p), JSON.stringify(window.dataLayer || []).includes(p)]; }, SECRET); ok(kept.every(x => !x), `${tag}: typed text left the box: ${kept}`); ok(!page.__asked.some(u => /zq7|private|%E7%A7%98/.test(u)), `${tag}: typed text in a request`);
  ok(page.__asked.length === page.__loaded, `${tag}: a request was made after loading: ${page.__asked.slice(page.__loaded)}`);
  await page.locator('#c4T').fill(''); ok(await has('c4Say', /empty|还没有字/), `${tag}: ch4 empty`); await page.locator('#c4T').fill('<img src=x>&"');  ok(await page.evaluate(() => !document.querySelector('img[src="x"]')), `${tag}: ch4 markup`);
  ok(await has('c5C', /4/), `${tag}: ch5 default ${await text('c5C')}`); ok(await has('c5D', /^(Yes|对)$/), `${tag}: ch5 right`); await click('c5R'); await click('c5n0'); await click('c5n2'); ok(await has('c5D', /^(No|不对)$/), `${tag}: ch5 fooled`); await click('c5n5'); ok(await has('c5Say', /\S/), `${tag}: ch5 three`); await click('c5R'); await click('c5n6'); ok(await has('c5C', /spare|备用/), `${tag}: ch5 spare`);
  ok(await has('c7R', /^(Text recoverable|内容算得回来)$/), `${tag}: ch7 default`); ok(await has('c7Say', /not promise a phone|不保证手机/), `${tag}: ch7 warning beside the lab`); await pick('c7k', 'specks'); ok(await has('c7A', /^(5|6)\./), `${tag}: ch7 specks ${await text('c7A')}`); await click('c7New'); await set('c7S', 14); ok(await has('c7R', /Too much|坏得太多|no code|找不到/), `${tag}: ch7 many specks ${await text('c7R')}`); await pick('c7k', 'light'); await click('c7Mid'); await set('c7S', 7); ok(await has('c7R', /^(Text recoverable|内容算得回来)$/), `${tag}: ch7 logo 7 at M`); await set('c7S', 9); ok(await has('c7R', /Too much|坏得太多/), `${tag}: ch7 logo 9 at M`); await pick('c7l', 'H'); await set('c7S', 11); ok(await has('c7R', /^(Text recoverable|内容算得回来)$/), `${tag}: ch7 logo 11 at H`); await pick('c7k', 'dark'); await click('c7Cor'); ok(await has('c7R', /no code|找不到/), `${tag}: ch7 corner`);
  await page.locator('#c7Cv').scrollIntoViewIfNeeded(); await page.waitForTimeout(300); const bx = await page.locator('#c7Cv').boundingBox(); await page.locator('#c7Cv').click({ position: { x: bx.width / 2, y: bx.height / 2 } }); const cx = await page.evaluate(() => Number(document.getElementById('c7X').value)); ok(Math.abs(cx - 14.5) <= 1, `${tag}: ch7 tap ${cx}`);
  ok(await has('c8Say', /no pattern|不盖花纹/), `${tag}: ch8 none`); const tot = []; for (let m = 0; m < 8; m++) { await pick('c8m', String(m)); tot.push(Number((await text('c8E')).replace(/,/g, ''))); if (await has('c8Say', /fewest|里最少/)) ok(true, 'best seen'); } await pick('c8m', String(tot.indexOf(Math.min(...tot)))); ok(await has('c8Say', /fewest|里最少/), `${tag}: ch8 best ${tot}`); for (const k of ['words', 'a']) for (const g of ['box', 'find']) { await pick('c8t', k); await pick('c8h', g); }
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab input[type=text], figure.lab button, figure.lab select, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    const txt = document.body.innerText;
    document.querySelectorAll('figure.lab .ctl > *, .cells button').forEach(e => { const p = e.getBoundingClientRect(); [...e.children].forEach(k => { const q = k.getBoundingClientRect(); if (q.width > 1 && (q.right > p.right + 1.5 || q.left < p.left - 1.5)) out.svgOut.push('control ' + (k.textContent || k.id).slice(0, 20)); }); });
    document.querySelectorAll('figure.dia svg').forEach(s => { const T = [...s.querySelectorAll('text')].map(x => [x, x.getBoundingClientRect()]), S = s.getBoundingClientRect(); T.forEach(([x, r], i) => { if (r.left < S.left - 1 || r.right > S.right + 1) out.svgOut.push('label ' + x.textContent); if (parseFloat(getComputedStyle(x).fontSize) * S.width / 360 < 11) out.svgOut.push('tiny ' + x.textContent); T.slice(i + 1).forEach(([y, q]) => { if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 2 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 4) out.svgOut.push('labels ' + x.textContent + '/' + y.textContent); }); }); });
    out.raw = (txt.match(/\b(ch\d+|dg)\.[a-z0-9]+\.[a-z0-9.]+\b/g) || []).slice(0, 5);
    out.cjk = (txt.match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中').slice(0, 5);
    return out;
  });
  ok(r.overflow <= 1, `${tag}: horizontal overflow ${r.overflow}px`);
  ok(r.empty.length === 0, `${tag}: empty readouts ${r.empty.join()}`);
  ok(r.small.length === 0, `${tag}: small controls ${r.small.join()}`);
  ok(r.svgOut.length === 0, `${tag}: SVG outside viewport ${r.svgOut.join()}`);
  ok(r.raw.length === 0, `${tag}: raw keys ${r.raw.join()}`);
  if (lang === 'en') ok(r.cjk.length === 0, `${tag}: Chinese in English page ${r.cjk.join(' ')}`);
}

(async () => {
  const srv = await serve(PORT);
  const base = `http://127.0.0.1:${PORT}`;
  const mine = await (await fetch(base + REL + 'models.js')).text(); if (mine !== fs.readFileSync(path.join(__dirname, '..', 'models.js'), 'utf8')) throw new Error('port serves other files');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [w, lang, still] of [[1280, 'zh'], [390, 'zh'], [320, 'zh'], [1280, 'en'], [390, 'en'], [320, 'en'], [390, 'en', 'still'], [390, 'zh', 'still']]) {
      const tag = `${lang}@${w}${still ? ' reduced motion' : ''}`;
      const page = await open(browser, base, w, lang, still);
      await sweep(page, tag, lang); await page.waitForTimeout(300); page.__loaded = page.__asked.length;
      if (process.env.SHOTS && !still) {
        await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
        await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-top.png` });
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForFunction(e => { const r = e.getBoundingClientRect(), c = e.querySelector('canvas'); return r.bottom > 0 && r.top < innerHeight && (!c || c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v > 0)); }, h, { timeout: 5000 }); await page.waitForTimeout(80); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
      if (process.env.CODES) { await page.locator('#c4Cv').scrollIntoViewIfNeeded(); await page.waitForTimeout(700); await page.locator('#c4Cv').screenshot({ path: `${process.env.CODES}/code-${lang}-${w}.png` }); }
      await drive(page, tag);
      await scrollAll(page);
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
