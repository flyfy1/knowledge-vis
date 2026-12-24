'use strict';
// Browser smoke test for "The Trolley Problem Explained".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/ethics/what-is-the-trolley-problem/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19075) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/ethics/what-is-the-trolley-problem/';
const PORT = Number(process.env.ESSAY_PORT || 19075);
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

  const has = async (id, re) => re.test(await text(id)), fire = sel => page.evaluate(s => document.querySelector(s).click(), sel), off = id => page.evaluate(i => document.getElementById(i).disabled, id);
  const drawn = async id => { await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center', behavior: 'instant' }), id); return page.waitForFunction(i => { const c = document.getElementById(i), r = c.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight + 200 || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 4) if (d[k]) return true; return false; }, id, { timeout: 5000 }).then(() => true, () => false); };
  for (const id of ['c2Cv', 'c4Cv', 'c5Cv', 'c6Cv', 'c7Cv', 'c8Cv']) ok(await drawn(id), `${tag}: ${id} drawn`);
  const html = sel => page.evaluate(s => document.querySelector(s).innerText, sel), cell = r => page.evaluate(r => document.querySelector(`[data-rule="${r}"] .v`).className, r), marks = () => page.evaluate(() => [...document.querySelectorAll('#c4T .chg')].map(e => e.dataset.rule).join());

  ok(await has('c2Say', /costs lives overall|反而多死人/) && await has('c2E', /^4%$/) && await has('c2X', /^10$/), `${tag}: ch2 default ${await text('c2E')}`); await set('c2A', 4); ok(await has('c2Say', /equal|相等/) && await has('c2N', /^0$/), `${tag}: ch2 equal ${await text('c2N')}`); await set('c2A', 2); ok(await has('c2Say', /saves lives overall|总共少死人/), `${tag}: ch2 gain`);
  await set('c2L', 0); ok(await has('c2Say', /never|绝对不会/) && await has('c2E', /no such|没有/), `${tag}: ch2 secret`); await set('c2L', 5); await set('c2U', 10); await set('c2R', 1); ok(await has('c2E', /more than|超过/) && !/NaN|Infinity|undefined/.test(await text('lab2')), `${tag}: ch2 beyond`); for (const [i, v] of [['c2L', 100], ['c2U', 1], ['c2R', 10], ['c2A', 10]]) await set(i, v);

  ok(await cell('foot') === 'v no' && await cell('t85') === 'v may' && await marks() === '', `${tag}: ch4 default`); ok(await page.evaluate(() => getComputedStyle(document.querySelector('.v.no')).color !== getComputedStyle(document.querySelector('.read b.r')).color), `${tag}: no verdict in warning red`); await pick('c4C', 'driver'); ok(await marks() === 'foot,t08' && await cell('foot') === 'v must', `${tag}: ch4 driver ${await marks()}`); await pick('c4C', 'switch'); await pick('c4C', 'loop'); ok(await marks() === 'dde,means' && await cell('dde') === 'v split', `${tag}: ch4 loop ${await marks()}`);
  await pick('c4C', 'drop'); await pick('c4C', 'push'); ok(await marks() === '' && await has('c4Say', /Chapter 5|第 5 章/), `${tag}: ch4 touch`); await pick('c4N', '1000000'); ok(await has('c4Say', /threshold|门槛/) && await cell('foot') === 'v open', `${tag}: ch4 large`); for (const c of ['driver', 'switch', 'loop', 'fumes', 'drop', 'push']) for (const k of ['1', '2', '1000']) { await pick('c4C', c); await pick('c4N', k); ok(!/ch4\.|undefined|\{/.test(await html('#lab4')), `${tag}: ch4 raw ${c} ${k}`); } await pick('c4C', 'switch'); await pick('c4N', '5');

  const reqs = []; const on = r => reqs.push(r.url()); page.on('request', on); const keys = () => page.evaluate(() => [Object.keys(localStorage).join(), Object.keys(sessionStorage).join(), document.cookie, location.search + location.hash].join('|')); const k0 = await keys();
  ok(await has('c5N', /^–$/) && await has('c5Say', /No answers|还没有作答/), `${tag}: ch5 empty`); await pick('c5s', '1'); ok(await has('c5Say', /One story|只答了一个/) && await has('c5N', /^81%$/), `${tag}: ch5 one ${await text('c5N')}`); await pick('c5f', '0'); ok(await has('c5N', /^30%$/) && await has('c5P', /^49%$/), `${tag}: ch5 two ${await text('c5N')}`); await pick('c5l', '1'); ok(await has('c5N', /^2%$/) && await has('c5P', /^49%$/) && await has('c5Say', /so far: 3|答了 3 个/), `${tag}: ch5 all ${await text('c5N')}`); await click('c5Clear'); ok(await has('c5N', /^–$/), `${tag}: ch5 clear`); await pick('c5f', '1'); await page.waitForTimeout(200);
  ok(await keys() === k0, `${tag}: ch5 stores nothing ${await keys()}`); ok(reqs.length === 0, `${tag}: ch5 sends nothing ${reqs.slice(0, 2).join()}`); page.off('request', on); await click('c5Clear');

  ok(await has('c6S', /^52%$/) && await has('c6D', /^48%$/) && await has('c6C', /^4 /) && await has('c6Say', /only a little|略准/), `${tag}: ch6 default ${await text('c6S')}`); await set('c6A', 95); await set('c6B', 5); ok(await has('c6C', /^81 /) && await has('c6Say', /tells you a lot|很能说明/), `${tag}: ch6 far ${await text('c6C')}`); await set('c6A', 5); ok(await has('c6C', /^0 /) && await has('c6Say', /the same|一样/), `${tag}: ch6 equal`); await set('c6A', 61); await set('c6B', 41);

  ok(await has('c7D', /^\+13 /) && await has('c7I', /\+3 … \+23/) && await has('c7P', /^46%$/) && await has('c7Say', /real difference|确实有差别/), `${tag}: ch7 default ${await text('c7I')} ${await text('c7P')}`); await pick('c7K', 'langS'); ok(await has('c7Say', /no difference can be seen|看不出差别/), `${tag}: ch7 lever`); await pick('c7K', 'lang2'); await set('c7N', 7); ok(await has('c7Say', /probably not miss|多半不会错过/) && await has('c7P', /99%/) && await has('c7O', /368 \/ 357/), `${tag}: ch7 second ${await text('c7O')}`); await pick('c7K', 'lang'); await set('c7N', 2);

  ok(await has('c8Say', /none to get round|也来不及绕开/) && await has('c8S', /^27\.9/) && await has('c8X', /^46/), `${tag}: ch8 default ${await text('c8X')}`); await set('c8D', 40); ok(await has('c8Say', /room to stop|来得及刹住/) && await has('c8H', /no impact|不会撞上/), `${tag}: ch8 stop`); await set('c8V', 100); await set('c8D', 70); ok(await has('c8Say', /only here|只可能出现在这一块/), `${tag}: ch8 choice`); for (const [v, d, r, m] of [[130, 5, 20, 2], [20, 120, 1, 8], [130, 120, 20, 2]]) { await set('c8V', v); await set('c8D', d); await set('c8T', r); await set('c8M', m); ok(!/NaN|undefined/.test(await text('lab8')), `${tag}: ch8 ${v} ${d}`); if (d === 5) ok(await has('c8Say', /before it has braked|还没怎么刹车/), `${tag}: ch8 too close to brake`); }
  if (process.env.SHOTS && !/reduced/.test(tag)) {                       // switched states, for looking at
    const [l, w] = tag.split('@'), shot = async (id, nm) => { await drawn(id); await page.waitForTimeout(150); await (await page.$('#lab' + id[1])).screenshot({ path: `${process.env.SHOTS}/${l}-${w}-state-${nm}.png` }); };
    await set('c8V', 100); await set('c8D', 70); await set('c8T', 10); await set('c8M', 7); await shot('c8Cv', 'choice'); await set('c6A', 95); await set('c6B', 5); await shot('c6Cv', 'far'); await pick('c7K', 'langS'); await shot('c7Cv', 'lever');
    for (const c of ['driver', 'loop', 'fumes', 'drop', 'push']) { await pick('c4C', c); await shot('c4Cv', c); } await set('c2L', 0); await shot('c2Cv', 'secret'); await pick('c5s', '1'); await pick('c5f', '0'); await shot('c5Cv', 'answers');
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
