'use strict';
// Browser smoke test for "How calendars keep time".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node earth/astronomy/how-calendars-keep-time/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 18979) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/earth/astronomy/how-calendars-keep-time/';
const PORT = Number(process.env.ESSAY_PORT || 18979);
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

  const has = async (id, re) => re.test(await text(id)), put = (id, v) => page.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, String(v)]), tick = id => page.evaluate(id => document.getElementById(id).click(), id);
  const is = async (id, re, m) => { const s = await text(id); ok(re.test(s), `${tag}: ${m} (${s})`); };
  await is('c1E', /−12\.5/, 'ch1 Julian after 1,600 years'); await pick('c1r', 'full'); await is('c1L', /^388$/, 'ch1 leap days today'); await is('c1P', /3,000/, 'ch1 one day in about 3,000'); await pick('c1r', 'none'); await set('c1N', 100); await is('c1E', /\+24\.2/, 'ch1 no leap days'); await pick('c1r', 'four'); await set('c1N', 1600);
  await is('c2M', /^99$/, 'ch2 8 years'); await set('c2N', 19); await is('c2L', /^7$/, 'ch2 seven leap months'); await is('c2E', /2\.1/, 'ch2 two hours');
  await is('c6Z', /17/, 'ch6 Chinese New Year 2026'); await is('c6H', /12/, 'ch6 Rosh Hashanah 2026'); await set('c6Y', 2008); await is('c6I', /10.*29/, 'ch6 two Islamic new years in 2008'); await tick('c6isl'); await tick('c6isl'); await set('c6Y', 2026);
  await is('c8A', /^(清明|Clear and Bright)$/, 'ch8 5 April'); await set('c8D', 1); await is('c8A', /^(冬至|Winter Solstice)$/, 'ch8 1 January'); await is('c8L', /^280\./, 'ch8 longitude'); await set('c8Y', 2084); await set('c8D', 80); await is('c8Say', /(半夜|midnight).*19/, 'ch8 doubt in 2084'); await set('c8Y', 2028); await set('c8D', 366); await is('c8Do', /31/, 'ch8 last day of a leap year'); await set('c8Y', 2026); await set('c8D', 95);
  await is('c9L', /^(闰六月|leap month 6)$/, 'ch9 2025'); await page.click('[data-c9="2033"]'); await is('c9N', /^12$/, 'ch9 2033 twelve'); await is('c9L', /^(没有|none)$/, 'ch9 2033 none'); await pick('c9r', 'naive'); await is('c9Say', /出错|fails/, 'ch9 short rule fails'); await pick('c9r', 'std'); await page.click('[data-c9="2034"]'); await is('c9L', /^(闰十一月|leap month 11)$/, 'ch9 leap 11'); await is('c9E', /^2$/, 'ch9 two empty'); await set('c9Y', 2057); await is('c9Say', /天文台.*28|Observatory/, 'ch9 other table named'); await page.click('[data-c9="2034"]'); if (process.env.SHOTS) await page.locator('#c9Cv').screenshot({ path: `${process.env.SHOTS}/${tag.replace(/\W+/g, '-')}-ch9-2034.png` });
  await is('c11L', /闰六月初一|day 1 of leap month 6/, 'ch11 start'); await put('cgY', 2000); await put('cgM', 2); await put('cgD', 5); await is('c11L', /正月初一|day 1 of month 1,/, 'ch11 new year 2000'); ok(await page.evaluate(() => document.getElementById('clM').value === '1' && document.getElementById('clD').value === '1' && !document.getElementById('clL').checked), `${tag}: ch11 other side follows`);
  await put('cgD', 30); await is('c11Say', /没有这一天|no such date/, 'ch11 30 February'); await put('cgD', 5); await put('clY', 2033); await put('clM', 11); await tick('clL'); await is('c11G', /2033/, 'ch11 leap 11 of 2033'); await is('c11G', /22/, 'ch11 22 December'); await put('clM', 5); await is('c11Say', /没有闰|no leap month/, 'ch11 no leap 5'); await tick('clL'); await put('clY', 2057); await put('clM', 9); await put('clD', 1); await is('c11Say', /半夜|midnight/, 'ch11 doubt'); await is('c11Say', /天文台.*28|Observatory.*28/, 'ch11 other table named'); await put('clD', 30); await is('c11Say', /天文台.*27|Observatory.*27/, 'ch11 day 30 exists in the other table'); await put('cgY', 1990); await put('cgM', 11); await put('cgD', 16); await is('c11L', /九月三十|day 30 of month 9/, 'ch11 born on day 30'); await set('c11Y', 2057); await is('c11Say', /天文台.*27|Observatory.*27/, 'ch11 birthday in the other table'); await is('c11Say', /那个月有三十|does have a day 30/, 'ch11 day 30 only there'); await put('cgY', 1991); await put('cgM', 1); await put('cgD', 20); await set('c11Y', 2100); await is('c11Say', /2101/, 'ch11 birthday past the range'); await is('c11B', /^—$/, 'ch11 no date past the range'); await set('c11Y', 2027);
  for (const [a, b, c] of [[1928, 12, 31], [2101, 1, 1], ['', 1, 1], [-5, 1, 1]]) { await put('cgY', a); await put('cgM', b); await put('cgD', c); await is('c11Say', /超出|Out of range|没有这一天|no such date/, `ch11 range ${a}`); await is('c11L', /^—$/, `ch11 no answer ${a}`); } await put('cgY', 2025); await put('cgM', 7); await put('cgD', 25); await is('c11L', /闰六月初一|leap month 6/, 'ch11 back');
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, .seg label').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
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
        for (const h of await page.$$('figure.lab, figure.dia')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); await h.screenshot({ path: `${process.env.SHOTS}/${lang}-${w}-${await h.getAttribute('id')}.png` }); }
      }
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
