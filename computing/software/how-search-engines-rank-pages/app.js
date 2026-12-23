/* How search engines rank pages: i18n runtime, wiring and drawing. Visible text comes from copy.*.js (generated from
   content.<lang>.md) and from corpus.*.js (the twelve invented pages). Runtime head follows health/body/why-we-age. */
(() => {
'use strict';
const M = window.SearchModels;
const CORP = { zh: window.SEARCH_CORPUS_ZH, en: window.SEARCH_CORPUS_EN };
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';

/* language */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) { /* in-memory fallback */ } }
let lang = readLang();
if (lang !== 'zh' && lang !== 'en') lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
const enStub = !COPY.en || document.documentElement.dataset.langEn === 'stub';
const effLang = () => (COPY[lang] && !(lang === 'en' && enStub) ? lang : 'zh');
function t(key, vars) {
  const L = effLang();
  let s = (COPY[L] && COPY[L][key] != null) ? COPY[L][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = M.fmt, u = (k, v) => t('u.' + k, { v });
const corp = () => CORP[effLang()], word = w => corp().words[w], title = i => corp().titles[i];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const langHooks = [];
function applyLang() {
  document.documentElement.lang = effLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = t('doc.title');
  const md = $('meta[name=description]'); if (md) md.content = t('doc.desc');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  $$('#langToggle button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  langHooks.forEach(f => f());
  sims.forEach(s => { s.dirty = true; });
}
$$('#langToggle button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; writeLang(lang); applyLang(); }));

/* canvas, drawn only while on screen */
function fit(cv) {
  const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(r.width * d)), H = Math.max(1, Math.round(r.height * d));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.font = FONT; c.textBaseline = 'middle';
  c.clearRect(0, 0, r.width, r.height);
  return { c, w: r.width, h: r.height };
}
const sims = [];
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cv === e.target) { s.vis = e.isIntersecting; s.dirty = true; } }), { rootMargin: '60px' });
function reg(cv, draw) { const o = { cv, draw, vis: false, dirty: true }; sims.push(o); io.observe(cv); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() { for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); } requestAnimationFrame(loop); }
const put = (id, s) => { const e = document.getElementById(id); if (e && e.textContent !== s) e.textContent = s; };
const html = (id, s) => { const e = document.getElementById(id); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const on = (ids, ev, fn) => ids.forEach(id => document.getElementById(id).addEventListener(ev, fn));
function frame(w, h, m, x0, x1, y0, y1) {
  const f = { L: m[3], R: w - m[1], T: m[0], B: h - m[2] };
  f.X = x => f.L + (f.R - f.L) * (x - x0) / (x1 - x0); f.Y = y => f.B - (f.B - f.T) * (y - y0) / (y1 - y0);
  return f;
}
function grid(c, f, xs, ys, xl, yl, yf) {
  c.lineWidth = 1; c.strokeStyle = C.grid; c.fillStyle = C.mute;
  c.textAlign = 'right'; for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(yf ? yf(y) : String(y), f.L - 7, f.Y(y)); }
  c.textAlign = 'center'; for (const x of xs) c.fillText(String(x), f.X(x), f.B + 14);
  c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.textAlign = 'right'; c.fillText(xl, f.R, f.B + 32); c.textAlign = 'left'; c.fillText(yl, 6, 11);
}

/* ch1: the chain */
(() => {
  const keys = ['crawl', 'index', 'shown', 'click'];
  function sync() {
    const o = { crawl: num('c1Crawl'), index: num('c1Index'), searches: num('c1Search'), shown: num('c1Shown'), click: num('c1Click') }, r = M.chain(o);
    put('c1Crawlo', u('pct', fmt(o.crawl * 100))); put('c1Indexo', u('pct', fmt(o.index * 100))); put('c1Searcho', fmt(o.searches));
    put('c1Showno', u('pct', fmt(o.shown * 100))); put('c1Clicko', u('pct', fmt(o.click * 100)));
    put('c1Pages', fmt(r.p.pages)); put('c1Rc', fmt(r.crawled)); put('c1Ri', fmt(r.indexed, r.indexed < 10 && r.indexed % 1 ? 1 : 0)); put('c1Rs', fmt(r.shown)); put('c1Rv', fmt(r.visits));
    const max = Math.max(1e-9, ...keys.map(k => r.up[k]));
    html('c1Bars', keys.map(k => `<div><span>${t('ch1.bar.' + k)}</span><i style="width:${(r.up[k] / max * 100).toFixed(1)}%"${k === r.best && r.visits > 0 ? ' class="top"' : ''}></i><b>${fmt(r.up[k])}</b></div>`).join(''));
    html('c1Say', r.visits > 0 ? t('ch1.say.line', { v: fmt(r.visits), k: t('ch1.bar.' + r.best), w: fmt(r.up[r.best]) }) : t('ch1.say.zero'));
  }
  on(['c1Crawl', 'c1Index', 'c1Search', 'c1Shown', 'c1Click'], 'input', sync); langHooks.push(sync);
})();

/* ch2: when a new page is first seen */
(() => {
  const ks = ['home', 'section', 'old', 'sitemap'], cv = $('#c2Cv');
  const read = () => { const o = { every: num('c2Every') }; ks.forEach(k => { o[k] = document.getElementById('c2' + k).checked; }); return M.find(o); };
  const days = x => (isFinite(x) ? u('days', fmt(x, x < 10 ? 1 : 0)) : t('u.never'));
  function sync() {
    const r = read(), n = r.T.length;
    put('c2Everyo', u('days', fmt(r.p.every))); put('c2Med', days(r.median)); put('c2P90', days(r.p90)); put('c2Last', days(r.last));
    const v = { m: days(r.median), l: days(r.last), n };
    html('c2Say', n === 0 ? t('ch2.say.none') : n === 1 ? t('ch2.say.one', v) : t('ch2.say.many', v));
  }
  const S = reg(cv, () => {
    const { c, w, h } = fit(cv), r = read(), X = 60, f = frame(w, h, [26, 18, 44, 48], 0, X, 0, 100);
    grid(c, f, [0, 10, 20, 30, 40, 50, 60], [0, 25, 50, 75, 100], t('ch2.cv.x'), t('ch2.cv.y'), y => y + '%');
    c.strokeStyle = C.gold; c.lineWidth = 2.6; c.beginPath();
    for (let i = 0; i <= 300; i++) { const x = X * i / 300, y = r.cdf(x) * 100; i ? c.lineTo(f.X(x), f.Y(y)) : c.moveTo(f.X(x), f.Y(y)); }
    c.stroke();
    if (r.median <= X) { c.fillStyle = C.cyan; c.beginPath(); c.arc(f.X(r.median), f.Y(50), 5, 0, 7); c.fill(); }
  });
  const go = () => { sync(); S.dirty = true; };
  on(['c2Every'], 'input', go); on(ks.map(k => 'c2' + k), 'change', go); langHooks.push(sync);
})();

/* ch5: the tiny search engine. The query is kept as word ids, so it survives a change of language. */
const QUERIES = [['fix', 'squeak', 'bike', 'brake'], ['bike', 'brake'], ['repair', 'noise', 'bicycle'], ['how', 'fix']];
/* Typed text is only ever compared with the word list and shown again through textContent. Common words (corpus .stop) are
   dropped, as they were from the pages; full-width letters are folded; anything else unknown is reported. */
function parse(raw) {
  const K = corp(), back = Object.create(null), ids = [], unk = [], stop = new Set(K.stop), text = raw.normalize('NFKC').toLowerCase();
  for (const [id, w] of Object.entries(K.words)) back[w] = id;
  Object.assign(back, K.forms);
  if (effLang() === 'en') {
    for (const w of text.split(/[^\p{L}\p{N}]+/u).filter(Boolean)) { if (back[w]) ids.push(back[w]); else if (!stop.has(w)) unk.push(w); }
  } else {
    const forms = Object.keys(back).sort((a, b) => b.length - a.length);
    for (const chunk of text.split(/[^\p{L}\p{N}]+/u).filter(Boolean)) {
      let i = 0, rest = '';
      const flush = () => { if ([...rest].some(c => !stop.has(c))) unk.push(rest); rest = ''; };
      while (i < chunk.length) { const m = forms.find(x => chunk.startsWith(x, i)); if (m) { flush(); ids.push(back[m]); i += m.length; } else rest += chunk[i++]; }
      flush();
    }
  }
  return { ids: [...new Set(ids)], unk: [...new Set(unk)] };
}
(() => {
  const box = $('#c5Q'); let q = QUERIES[0], unk = [];
  function sync() {
    const o = { b: num('c5b'), k1: num('c5k') };
    put('c5bo', fmt(o.b, 2)); put('c5ko', fmt(o.k1, 1));
    put('c5Unk', unk.length ? t('ch5.unk', { w: unk.join(' ') }) : ''); // a text node: typed input is never parsed as HTML
    if (!q.length && !unk.length) { html('c5Hits', ''); html('c5Say', t('ch5.say.empty')); return; }
    const hits = M.bm25(q, o).filter(x => x.score > 0), max = hits.length ? hits[0].score : 1;
    html('c5Hits', hits.slice(0, 6).map(x => `<li><b class="tt">${esc(title(x.i))}</b><span class="meta">${u('page', x.i + 1)} · ${t('ch5.res.len', { n: M.LEN[x.i] })}</span>`
      + `<span class="stack" role="img" aria-label="${t('ch5.res.bar')} ${fmt(x.score, 2)}">${x.parts.map((p, j) => (p.score ? `<i class="p${j % 5}" style="width:${(p.score / max * 100).toFixed(1)}%"></i>` : '')).join('')}</span><b class="sc">${fmt(x.score, 2)}</b>`
      + `<span class="parts">${x.parts.map((p, j) => (p.score ? `<span class="t${j % 5}">${t('ch5.res.part', { w: esc(word(p.w)), idf: fmt(p.idf, 2), g: fmt(p.g, 2), s: fmt(p.score, 2) })}</span>` : '')).join('')}</span></li>`).join('') || `<li class="none">${t('ch5.res.none')}</li>`);
    if (!hits.length) html('c5Say', t('ch5.say.none'));
    else { const a = hits[0], p = a.parts.slice().sort((x, y) => y.score - x.score)[0]; html('c5Say', t(a.i === 10 ? 'ch5.say.stuff' : 'ch5.say.top', { t: esc(title(a.i)), s: fmt(a.score, 2), w: esc(word(p.w)), n: hits.length })); }
  }
  const setQ = ids => { q = ids; unk = []; box.value = ids.map(word).join(' '); sync(); };
  const typed = () => { const r = parse(box.value); q = r.ids; unk = r.unk; sync(); };
  box.addEventListener('input', e => { if (!e.isComposing) typed(); }); box.addEventListener('compositionend', typed); // wait for an input method to finish
  QUERIES.forEach((ids, i) => document.getElementById('c5B' + (i + 1)).addEventListener('click', () => setQ(ids)));
  on(['c5b', 'c5k'], 'input', sync); langHooks.push(() => (q.length ? setQ(q) : typed()));
})();

/* ch6: words against meaning */
(() => {
  const Q = [['repair', 'noise', 'bicycle'], ['noise', 'bicycle'], ['car'], ['bread', 'sour']]; let at = 0;
  const li = (x, d) => `<li${x.i === 0 ? ' class="me"' : ''}><span>${esc(title(x.i))}</span><b>${fmt(x.score, d)}</b></li>`;
  function sync() {
    const k = num('c6k'), q = Q[at], a = M.bm25(q), b = M.lsa(q, k), hits = a.filter(x => x.score > 0);
    put('c6ko', u('dirs', k)); Q.forEach((_, i) => document.getElementById('c6B' + (i + 1)).setAttribute('aria-pressed', String(i === at)));
    html('c6Word', hits.slice(0, 6).map(x => li(x, 2)).join('') + (hits.some(x => x.i === 0) ? '' : `<li class="me"><span>${esc(title(0))}</span><b>${t('ch6.none')}</b></li>`));
    const top = b.slice(0, 6), me = b.find(x => x.i === 0); if (!top.includes(me)) top[5] = me;
    html('c6Mean', top.map(x => li(x, 2)).join(''));
    const n = b.filter(x => x.score > 0.9).length;
    html('c6Say', t('ch6.say.' + (k === M.N ? 'zero' : k <= 2 ? 'blur' : 'mid'), { k, n, r: u('pos', M.rankOf(b, 0)), b: fmt(a.find(x => x.i === 0).score, 2), s: fmt(me.score, 2) }));
  }
  Q.forEach((_, i) => document.getElementById('c6B' + (i + 1)).addEventListener('click', () => { at = i; sync(); }));
  on(['c6k'], 'input', sync); langHooks.push(sync);
})();

/* ch9: published click curves */
(() => {
  const cv = $('#c9Cv'), ks = Object.keys(M.CTR), COL = { sistrix: C.gold, backlinko: C.ink, fpsNo: C.green, fpsAi: C.violet, seMob: C.cyan, seDesk: C.red };
  const picked = () => ks.filter(k => document.getElementById('c9' + k).checked);
  function sync() {
    const p = num('c9Pos'), n = num('c9N'), r = M.clicks(p, n, picked()), cl = x => t('ch9.u.clicks', { v: fmt(x) });
    put('c9Poso', u('pos', p)); put('c9No', fmt(n));
    put('c9Lo', r.lo ? cl(r.lo.n) : t('na')); put('c9Hi', r.hi ? cl(r.hi.n) : t('na')); put('c9Ra', r.rows.length > 1 ? t('ch9.u.times', { v: fmt(r.ratio, 1) }) : t('na'));
    const v = { p, n: fmt(n), lo: r.lo && fmt(r.lo.n), hi: r.hi && fmt(r.hi.n), r: fmt(r.ratio, 1) };
    html('c9Say', r.rows.length > 1 ? t('ch9.say.line', v) : r.rows.length ? t('ch9.say.one', v) : t('ch9.say.none', v));
  }
  const S = reg(cv, () => {
    const { c, w, h } = fit(cv), f = frame(w, h, [26, 16, 44, 36], 0.6, 10.4, 0, 30), p = num('c9Pos');
    c.fillStyle = 'rgba(233,185,73,.10)'; c.fillRect(f.X(p - 0.4), f.T, f.X(p + 0.4) - f.X(p - 0.4), f.B - f.T);
    grid(c, f, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [0, 5, 10, 15, 20, 25, 30], t('ch9.cv.x'), t('ch9.cv.y'));
    for (const k of picked()) {
      c.strokeStyle = c.fillStyle = COL[k]; c.lineWidth = 2; c.setLineDash(k === 'backlinko' ? [5, 4] : []); c.beginPath();
      M.CTR[k].forEach((y, i) => (i ? c.lineTo(f.X(i + 1), f.Y(y)) : c.moveTo(f.X(1), f.Y(y)))); c.stroke(); c.setLineDash([]);
      M.CTR[k].forEach((y, i) => { c.beginPath(); c.arc(f.X(i + 1), f.Y(y), i + 1 === p ? 4.5 : 2.6, 0, 7); c.fill(); });
    }
  });
  const go = () => { sync(); S.dirty = true; };
  on(['c9Pos', 'c9N'], 'input', go); on(ks.map(k => 'c9' + k), 'change', go); langHooks.push(sync);
})();

/* ch10: how the share of searches with an AI answer moves an average */
(() => {
  const cv = $('#c10Cv'), loss = () => ($('input[name="c10loss"]:checked').value === 'fps' ? M.AI.lossFps : M.AI.lossExp);
  const base = () => M.CTR.fpsNo[num('c10P') - 1];
  function sync() {
    const a = num('c10A') / 100, p = num('c10P'), b = base(), now = M.mix(b, a, loss()), drop = (1 - now / b) * 100;
    put('c10Ao', u('pct', fmt(a * 100))); put('c10Po', u('pos', p)); put('c10Base', u('pct', fmt(b, 1))); put('c10Now', u('pct', fmt(now, 1))); put('c10Drop', u('pct', fmt(drop)));
    html('c10Say', t('ch10.say.line', { a: fmt(a * 100), p, b: fmt(b, 1), c: fmt(now, 1), d: fmt(drop) }));
  }
  const S = reg(cv, () => {
    const { c, w, h } = fit(cv), top = base(), step = [0.1, 0.2, 0.5, 1, 2, 5].find(s => top / s <= 6) || 5, Y = Math.ceil(top / step) * step, ys = [];
    for (let y = 0; y <= Y + 1e-9; y += step) ys.push(y);
    const f = frame(w, h, [44, 18, 44, 40], 0, 100, 0, Y);
    grid(c, f, [0, 25, 50, 75, 100], ys, t('ch10.cv.x'), t('ch10.cv.y'), y => fmt(y, step < 1 ? 1 : 0));
    const cur = loss(); let lx = f.L;
    for (const [L, col, k] of [[M.AI.lossExp, C.cyan, 'ch10.cv.exp'], [M.AI.lossFps, C.violet, 'ch10.cv.fps']]) {
      c.strokeStyle = col; c.lineWidth = L === cur ? 3 : 1.6; c.beginPath(); c.moveTo(f.X(0), f.Y(top)); c.lineTo(f.X(100), f.Y(M.mix(top, 1, L))); c.stroke();
      c.textAlign = 'left'; c.fillStyle = col; c.fillText(t(k), lx, 29); lx += c.measureText(t(k)).width + 18;
    }
    const a = num('c10A'); c.fillStyle = C.gold; c.beginPath(); c.arc(f.X(a), f.Y(M.mix(top, a / 100, cur)), 6, 0, 7); c.fill();
  });
  const go = () => { sync(); S.dirty = true; };
  const preset = (id, a, l) => document.getElementById(id).addEventListener('click', () => { document.getElementById('c10A').value = a; if (l) $(`input[name="c10loss"][value="${l}"]`).checked = true; go(); });
  preset('c10Pew', 18); preset('c10Exp', 41, 'exp'); preset('c10Fps', 82, 'fps');
  on(['c10A', 'c10P'], 'input', go); $$('input[name="c10loss"]').forEach(e => e.addEventListener('change', go)); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
