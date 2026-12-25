'use strict';
// Browser smoke test for "How to Split Things Fairly".
// Usage: NODE_PATH=~/fast/integ-life/integ-games/node_modules node philosophy/ethics/how-to-split-things-fairly/tests/browser.cjs
// Starts its own static server on 127.0.0.1 (ESSAY_PORT, default 19124) and closes it at the end.
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const REL = '/philosophy/ethics/how-to-split-things-fairly/';
const PORT = Number(process.env.ESSAY_PORT || 19124);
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
  const labs = { c1Cv: 1, c2Cv: 2, c4Cv: 3, c5Cv: 4, c6Cv: 5, c8Cv: 6 }; for (const id of Object.keys(labs)) ok(await drawn(id), `${tag}: ${id} drawn`);
  const say = async (id, re, what) => ok(await has(id, re), `${tag}: ${what} got ${(await text(id)).slice(0, 90)}`), tick = async (id, on) => { if (await page.evaluate(i => document.getElementById(i).checked, id) !== on) await click(id); };
  const shot = async (id, nm) => { if (!process.env.SHOTS || /reduced/.test(tag)) return; const [l, w] = tag.split('@'); await drawn(id); await page.waitForTimeout(150); await (await page.$('#lab' + labs[id])).screenshot({ path: `${process.env.SHOTS}/${l}-${w}-state-${nm}.png` }); };

  await say('c1Say', /own halfway point|自己的一半/, 'ch1 safe'); await say('c1Y', /^50$/, 'ch1 half'); await set('c1X', 74); await say('c1Y', /^89\.4$/, 'ch1 gain'); await say('c1Say', /more than half|超过一半/, 'ch1 gain says'); await click('c1K'); await shot('c1Cv', 'know'); await set('c1X', 75); await say('c1Say', /exactly the other|正好是对方/, 'ch1 tie'); await set('c1X', 90); await say('c1Say', /less than half|不到一半/, 'ch1 loss'); await pick('c1O', 'same'); await set('c1X', 25); await say('c1Say', /own halfway point|自己的一半/, 'ch1 same');
  for (const x of [0, 1, 50, 100]) { await set('c1X', x); ok(!/NaN|undefined/.test(await text('lab1')), `${tag}: ch1 ${x}`); }

  await say('c2E', /finish|分完再看/, 'ch2 waits'); ok(await off('c2Reset'), `${tag}: ch2 reset off`); await click('c2Next'); await say('c2Step', /^1 \/ 6/, 'ch2 step'); await click('c2Next'); await shot('c2Cv', 'trim'); await click('c2End'); await say('c2E', /Ben → Ana|小北 → 小安/, 'ch2 envy'); await say('c2L', /^33\.3%$/, 'ch2 least'); ok(await off('c2Next'), `${tag}: ch2 at the end`); await shot('c2Cv', 'last');
  await pick('c2M', 'sc'); for (let k = 0; k < 5; k++) { await click('c2Next'); ok(!/ch2\.|undefined|\{/.test(await text('c2Step')), `${tag}: ch2 raw ${k}`); if (k === 1) await shot('c2Cv', 'level'); } await say('c2E', /nobody|没有人/, 'ch2 no envy'); await say('c2C', /^5$/, 'ch2 cuts'); await say('c2Say', /nobody would swap|没有人想换/, 'ch2 free'); await shot('c2Cv', 'sc');
  for (const m of ['last', 'sc']) for (const q of ['same', 'apart']) { await pick('c2M', m); await pick('c2T', q); await click('c2End'); ok(!/NaN|undefined/.test(await text('lab2')), `${tag}: ch2 ${m} ${q}`); }

  await say('c4C', /^\d+ \/ 81$/, 'ch4 count'); for (const i of [0, 1, 2, 3]) await tick('c4N' + i, true); await say('c4C', /^2 \//, 'ch4 all four'); await shot('c4Cv', 'all'); await click('c4Next'); await say('c4W', /no waste|不浪费/, 'ch4 achieves'); await pick('c4H', 'h3'); await say('c4C', /^0 \//, 'ch4 none'); await say('c4Say', /relax a demand|放宽/, 'ch4 zero'); await shot('c4Cv', 'zero'); await tick('c4N2', false); await say('c4C', /^2 \//, 'ch4 third family'); await pick('c4H', 'h5'); await tick('c4N1', false); await tick('c4N3', false); await say('c4Say', /four things alone|只靠分/, 'ch4 one demand'); await tick('c4N0', false); await say('c4C', /^81 \//, 'ch4 none ticked');

  await say('c5Say', /collide|撞在一起/, 'ch5 even split'); await set('c5A', 1500); await set('c5B', 850); await say('c5Say', /Nobody would swap|没有人想换/, 'ch5 no envy'); await shot('c5Cv', 'free'); await set('c5B', 2500); await say('c5Ao', /500/, 'ch5 total kept'); await pick('c5F', 'alike'); await say('c5M', /^1 /, 'ch5 one point'); await set('c5A', 1400); await set('c5B', 900); await say('c5Say', /Nobody would swap|没有人想换/, 'ch5 alike'); await shot('c5Cv', 'alike'); await pick('c5F', 'differ'); await set('c5A', 0); await set('c5B', 0); ok(!/NaN|undefined/.test(await text('lab4')), `${tag}: ch5 corner`);

  await say('c60', /3\.33/, 'ch6 Ana'); await say('c62', /18\.33/, 'ch6 Cleo'); await say('c6Say', /better by getting out|都不会更省/, 'ch6 ok'); ok(!/saves nothing|一分没省/.test(await text('c6Say')), `${tag}: ch6 leg by leg saves for all`); await pick('c6R', 'even'); await say('c6Say', /For Ana, sharing saves nothing|小安和自己打车相比，一分没省/, 'ch6 tie'); await shot('c6Cv', 'tie'); await set('c6A', 5); await say('c6Say', /calling another taxi|不如下车/, 'ch6 single'); await shot('c6Cv', 'even'); await pick('c6R', 'far'); await set('c6A', 10); await set('c6B', 0); await set('c6C', 20); await say('c6Say', /one taxi for the two|另叫一辆还多/, 'ch6 pair'); await shot('c6Cv', 'pair'); for (const i of ['A', 'B', 'C']) await set('c6' + i, 0); ok(!/NaN|undefined/.test(await text('lab5')), `${tag}: ch6 nothing`);

  await say('c8G', /^50 · 75 · 75$/, 'ch8 default'); for (const [v, re] of [[0, /nothing at all|一分钱/], [150, /no more than 150|不超过 150/], [160, /reached that point|已经到顶/], [300, /Exactly half|正好是总债务/], [310, /More than half|超过一半/], [450, /same amount, 50|损失一样多，都是 50/], [600, /enough for everyone|够还了/]]) { await set('c8E', v); await say('c8Say', re, 'ch8 ' + v); } await set('c8E', 500); await shot('c8Cv', 'high');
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
