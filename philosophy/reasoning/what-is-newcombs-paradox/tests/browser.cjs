'use strict';
// Browser smoke test for "Newcomb's Paradox Explained".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/reasoning/what-is-newcombs-paradox/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19126) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/reasoning/what-is-newcombs-paradox/';
const PORT = Number(process.env.ESSAY_PORT || 19126);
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
  const pick = (name, v) => page.evaluate(([n, v]) => { const e = document.querySelector(`input[name="${n}"][value="${v}"]`); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [name, v]);
  const text = id => page.evaluate(id => document.getElementById(id).textContent, id);
  const press = async (sel, k = 1) => { for (let i = 0; i < k; i++) await page.evaluate(s => document.querySelector(s).click(), sel); };
  const has = async (id, re) => re.test(await text(id));
  const drawn = async id => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); return page.waitForFunction(i => { const c = document.getElementById(i), r = c.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight + 200 || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false); };
  for (const id of ['c1Cv', 'c4Cv', 'c5Cv', 'c6Cv', 'c9Cv']) ok(await drawn(id), `${tag}: ${id} drawn`);
  const clean = async (id, what) => { const s = await page.evaluate(i => document.getElementById(i).innerText, id); ok(!/ch\d\.|undefined|NaN|Infinity|\{|null/.test(s), `${tag}: ${what} ${s.slice(-160)}`); };

  const store = () => page.evaluate(() => JSON.stringify([Object.entries(localStorage).sort(), Object.entries(sessionStorage).sort(), document.cookie])), kept = await store(); let sent = 0; const spy = () => { sent++; }; page.on('request', spy);
  ok(await has('c1Say', /already been filled|已经放好了/) && await has('c1H', /none|还没有/), `${tag}: ch1 start`); await clean('lab1', 'ch1 start');
  await press('#c1Both'); ok(await has('c1Say', /nothing to go on|没有依据/) && await has('c1Say', /1,001/) && await has('c1Say', /1,000/), `${tag}: ch1 first ${await text('c1Say')}`); await press('#c1Both', 5); ok(await has('c1Say', /empty|空的/) && await has('c1H', /^5 of 6$|^6 回中 5 回$/), `${tag}: ch1 read ${await text('c1H')}`); ok(await has('c1B', /^167\.7$/), `${tag}: ch1 average ${await text('c1B')}`);
  await press('#c1One'); ok(await has('c1L', /^1$/) && await has('c1A', /^0/), `${tag}: ch1 one ${await text('c1A')}`); await clean('lab1', 'ch1 mixed'); for (const k of ['coin', 'one', 'both']) { await press(`[data-auto="${k}"]`); await clean('lab1', 'ch1 ' + k); ok(await has('c1H', /50/), `${tag}: ch1 50 rounds`); } ok(await has('c1H', /^49 of 50 \(98%\)$|^50 回中 49 回（98%）$/), `${tag}: ch1 always both`); await press('#c1Again'); ok(await has('c1H', /none|还没有/), `${tag}: ch1 again`);
  page.off('request', spy); ok(await store() === kept && sent === 0, `${tag}: ch1 keeps and sends nothing (${sent})`);

  ok(await has('c4O', /600,000/) && await has('c4B', /401,000/) && await has('c4E', /^50\.05%$/) && await has('c4Say', /One box has the higher|只拿一个的平均数更高/), `${tag}: ch4 default`); await set('c4A', 50); ok(await has('c4Say', /Both boxes have the higher|两个都拿的平均数更高/), `${tag}: ch4 half`); await set('c4T', 6); await set('c4A', 100); ok(await has('c4Say', /equal|相等/) && await has('c4E', /^100%$/), `${tag}: ch4 tie ${await text('c4E')}`); for (const m of [0, 3, 6]) for (const a of [50, 75, 100]) { await set('c4T', m); await set('c4A', a); await clean('lab4', `ch4 ${m} ${a}`); } await set('c4T', 0); await set('c4A', 60);

  ok(await has('c5Q', /^50%$/) && await has('c5E', /^(one box|只拿一个)$/) && await has('c5C', /^(both boxes|两个都拿)$/) && await has('c5Say', /exactly \$1,000|正好多 1,000/), `${tag}: ch5 default`); await set('c5A', 50); ok(await has('c5Say', /both rules say|两条规则都说/), `${tag}: ch5 same`); for (const a of [50, 77, 100]) for (const s of [0, 35, 100]) { await set('c5A', a); await set('c5S', s); await clean('lab5', `ch5 ${a} ${s}`); } await set('c5A', 90); await set('c5S', 50);

  ok(await has('c6E', /^(don’t hum|不哼)$/) && await has('c6C', /^(hum|哼)$/), `${tag}: ch6 default`); await set('c6R', 97); ok(await has('c6Say', /both rules say|两条规则都说/), `${tag}: ch6 near`); await set('c6R', 100); ok(await has('c6Say', /nothing|什么也没有/) && await has('c6G', /^0 /), `${tag}: ch6 full ${await text('c6G')}`); for (const k of [50, 55, 95]) for (const r of [50, 80, 100]) { await set('c6K', k); await set('c6R', r); await clean('lab6', `ch6 ${k} ${r}`); } await set('c6K', 90); await set('c6R', 60);

  ok(await has('c9Say', /lean towards staying|倾向于留下/) && await has('c9D', /^86%$/) && await has('c9L', /^(flee|逃走)$/) && await has('c9R', /^50%$/), `${tag}: ch9 start ${await text('c9D')}`); await press('#c9One'); ok(await has('c9Say', /now|现在/), `${tag}: ch9 one`); await press('#c9Many'); ok(await has('c9Say', /come to rest|停在/) && await has('c9L', /^(equal|一样)$/), `${tag}: ch9 rest`); await pick('c9H', 'jump'); await press('#c9One'); ok(await has('c9P', /^0%$/), `${tag}: ch9 jump`); await press('#c9One'); ok(await has('c9P', /^100%$/) && !await has('c9Say', /rest|停在/), `${tag}: ch9 jump back`);
  await set('c9A', 50); ok(await has('c9Say', /no better than chance|和乱猜一样/), `${tag}: ch9 flat`); await clean('lab9', 'ch9 flat'); await set('c9C', 20); ok(await has('c9Say', /whatever you lean|不管你倾向/) && await has('c9R', /^100%$/), `${tag}: ch9 stable`); for (const h of ['lean', 'jump']) for (const [a, c] of [[51, 0], [80, 60], [100, 60], [100, 0]]) { await pick('c9H', h); await set('c9A', a); await set('c9C', c); await press('#c9Many', 3); await clean('lab9', `ch9 ${h} ${a} ${c}`); } await pick('c9H', 'lean'); await set('c9A', 95); await set('c9C', 0);
  if (process.env.SHOTS && !/reduced/.test(tag)) {                       // switched states, for looking at
    const [l, w] = tag.split('@'), shot = async (k, nm) => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), 'c' + k + 'Cv'); await page.waitForTimeout(200); await (await page.$('#lab' + k)).screenshot({ path: `${process.env.SHOTS}/${l}-${w}-state-l${k}-${nm}.png` }); };
    await press('[data-auto="coin"]'); await shot(1, 'coin'); await set('c4T', 6); await set('c4A', 100); await shot(4, 'tie'); await set('c5A', 50); await shot(5, 'same'); await set('c6R', 100); await shot(6, 'none'); await press('#c9Many'); await shot(9, 'rest'); await pick('c9H', 'jump'); await press('#c9One', 7); await shot(9, 'jump'); await set('c9C', 20); await set('c9A', 60); await shot(9, 'stable');
  }
}

async function sweep(page, tag, lang) {
  await scrollAll(page);
  const r = await page.evaluate(() => {
    const out = { overflow: document.documentElement.scrollWidth - window.innerWidth, empty: [], small: [], raw: [], svgOut: [] };
    document.querySelectorAll('.read b, .say').forEach(e => { if (!e.textContent.trim()) out.empty.push(e.id || e.className); });
    document.querySelectorAll('figure.lab input[type=range], figure.lab button, figure.lab .seg label, figure.lab label.chk').forEach(e => { if (e.offsetParent === null) return; const b = e.getBoundingClientRect(); if (b.height < 44) out.small.push((e.id || e.textContent).slice(0, 20) + ':' + Math.round(b.height)); });
    document.querySelectorAll('figure.dia svg, figure.dia svg text').forEach(e => {
      if (e.closest('defs')) return;
      const b = e.getBoundingClientRect();
      if (b.left < -1 || b.right > window.innerWidth + 1) out.svgOut.push(e.tagName + ':' + Math.round(b.left) + '..' + Math.round(b.right));
    });
    out.lab = []; document.querySelectorAll('figure.dia svg').forEach(v => { const vb = v.getBoundingClientRect(), T = [...v.querySelectorAll('text')], b = T.map(e => e.getBoundingClientRect()); T.forEach((e, i) => {
      if (parseFloat(getComputedStyle(e).fontSize) * vb.width / 360 < 11) out.lab.push('small ' + e.textContent); if (b[i].left < vb.left - 1 || b[i].right > vb.right + 1 || b[i].bottom > vb.bottom + 2) out.lab.push('outside ' + e.textContent);
      for (let j = i + 1; j < T.length; j++) if (Math.min(b[i].right, b[j].right) - Math.max(b[i].left, b[j].left) > 1 && Math.min(b[i].bottom, b[j].bottom) - Math.max(b[i].top, b[j].top) > 4) out.lab.push(e.textContent + ' / ' + T[j].textContent); }); });
    out.clip = [...document.querySelectorAll('.seg label, .btn, .read b')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.slice(0, 20));
    { const cv = document.createElement('canvas').getContext('2d'); document.querySelectorAll('figure.lab select').forEach(e => { const cs = getComputedStyle(e); cv.font = cs.font; const w = Math.max(...[...e.options].map(o => cv.measureText(o.textContent).width)); if (w > e.clientWidth - (cs.appearance === 'none' ? 6 : 28)) out.clip.push('select ' + e.id + ' ' + Math.round(w) + '>' + e.clientWidth); }); }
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
