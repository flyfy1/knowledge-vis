(() => {
'use strict';
const M = window.SpreadModels;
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
const pct = (x, d) => u('pct', fmt(x * 100, d));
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

const gap = () => (effLang() === 'zh' ? '' : ' ');
const range = (a, b, s) => { const o = []; for (let x = a; x <= b + 1e-9; x += s) o.push(x); return o; };
const checked = name => $(`input[name="${name}"]:checked`).value;
const dot = (c, x, y, r, k) => { c.fillStyle = k; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

const cx = (c, s, x, y, k, a) => { c.fillStyle = k; c.textAlign = a || 'center'; c.fillText(s, x, y); };
const yrs = (x, d) => u('yrs', fmt(x, d));
const path = (c, k, w, x0, x1, n, f, X, Y) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = f(x); i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)); } c.stroke(); };
const slide = (id, v) => { document.getElementById(id).value = v; };

/* ch2: Bass */
(() => {
  let p = M.BASS.fridge.p, q = M.BASS.fridge.q;
  function sync() {
    const h = M.bassWhen(p, q, 0.5), n = M.bassWhen(p, q, 0.9), k = M.bassPeak(p, q), a = M.bassAlone(p, q), late = x => (x > 100 ? t('ch2.never') : u('yr', fmt(x)));
    put('c2Po', pct(p, p < 0.0095 ? 2 : 1)); put('c2Qo', fmt(q, 2)); put('c2H', late(h)); put('c2N', late(n)); put('c2K', q > p ? late(k) : t('ch2.nopeak')); put('c2A', pct(a));
    html('c2Say', q === 0 ? t('ch2.say.flat', { h: h > 100 ? t('ch2.never') : yrs(h) }) : q <= p ? t('ch2.say.weak') : t('ch2.say.s', { n: fmt(k), a: pct(a) }));
  }
  const S = reg($('#c2Cv'), () => {
    const { c, w, h } = fit($('#c2Cv')), T = 40, f = frame(w, h, [30, 18, 44, 48], 0, T, 0, 1); grid(c, f, [0, 10, 20, 30, 40], [0, 0.25, 0.5, 0.75, 1], t('ch2.cv.x'), t('ch2.cv.y'), y => pct(y));
    const bw = (f.R - f.L) / T; c.fillStyle = 'rgba(99,199,230,.6)'; for (let i = 0; i < T; i++) { const v = Math.min(1, 4 * (M.bass(p, q, i + 1) - M.bass(p, q, i))); c.fillRect(f.X(i) + 1, f.Y(v), bw - 2, f.B - f.Y(v)); }
    path(c, C.gold, 2.6, 0, T, 160, x => M.bass(p, q, x), f.X, f.Y);
  });
  const go = () => { sync(); S.dirty = true; };
  on(['c2P', 'c2Q'], 'input', () => { p = num('c2P') / 100; q = num('c2Q'); $('input[name="c2k"][value="own"]').checked = true; go(); });
  $$('input[name="c2k"]').forEach(e => e.addEventListener('change', () => { const b = M.BASS[checked('c2k')]; if (b) { p = b.p; q = b.q; slide('c2P', p * 100); slide('c2Q', q); } else { p = num('c2P') / 100; q = num('c2Q'); } go(); })); langHooks.push(sync);
})();

/* ch3: hybrid corn in dollars per acre */
(() => {
  let o = {}, r = {};
  function sync() {
    o = { yield: M.FARM[checked('c3k')], gain: num('c3G'), price: num('c3C'), seed: num('c3S') }; r = M.corn(o); const usd = x => u('usd', fmt(Math.abs(x), 2));
    put('c3Go', pct(o.gain / 100, 1)); put('c3Co', t('ch3.u.cent', { v: o.price })); put('c3So', u('usd', fmt(o.seed, 2))); put('c3M', u('bu', fmt(r.more, 1))); put('c3W', usd(r.worth)); put('c3N', (Math.abs(r.net) < 0.005 ? '' : r.net < 0 ? '\u2212' : '+') + usd(r.net)); put('c3R', pct(r.needPct / 100, 1));
    html('c3Say', t(Math.abs(r.net) < 0.25 ? 'ch3.say.even' : r.net < 0 ? 'ch3.say.lose' : 'ch3.say.win', { w: usd(r.worth), s: usd(o.seed), n: usd(r.net) }));
  }
  const S = reg($('#c3Cv'), () => {
    const { c, w, h } = fit($('#c3Cv')), at = (y, g) => M.corn({ ...o, yield: y, gain: g }).net, hi = Math.max(3, Math.ceil(at(M.FARM.best, 35))), st = hi > 12 ? 5 : hi > 6 ? 3 : 2, lo = -Math.max(2, Math.ceil(o.seed)), f = frame(w, h, [30, 18, 44, 42], 0, 35, lo, hi);
    grid(c, f, [0, 10, 20, 30], range(Math.ceil(lo / st) * st, hi, st), t('ch3.cv.x'), t('ch3.cv.y'), y => fmt(y)); c.fillStyle = 'rgba(240,122,109,.10)'; c.fillRect(f.L, f.Y(0), f.R - f.L, f.B - f.Y(0)); c.strokeStyle = C.mute; c.lineWidth = 1.4; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
    const best = o.yield === M.FARM.best; path(c, C.cyan, best ? 2.8 : 1.6, 0, 35, 1, g => at(M.FARM.best, g), f.X, f.Y); path(c, C.gold, best ? 1.6 : 2.8, 0, 35, 1, g => at(M.FARM.usual, g), f.X, f.Y); dot(c, f.X(o.gain), f.Y(r.net), 6.5, best ? C.cyan : C.gold);
  });
  const go = () => { sync(); S.dirty = true; }; on(['c3G', 'c3C', 'c3S'], 'input', go); $$('input[name="c3k"]').forEach(e => e.addEventListener('change', go)); langHooks.push(sync);
})();

/* ch5: learning curve and many thresholds */
(() => {
  let r = null; const T = 40;
  function sync() {
    const lr = num('c5L') / 100, push = num('c5U') / 100; r = M.learn({ lr, push, years: 200 }); const g = r.path.slice(1).map((x, i) => x.F - r.path[i].F), top = g.indexOf(Math.max(...g)) + 1, first = M.willing(M.LEARN.start);
    put('c5Lo', pct(lr)); put('c5Uo', pct(push)); put('c5E', pct(r.F)); put('c5R', pct(r.c / M.LEARN.start)); put('c5T', u('yr', top)); put('c5S', pct(first));
    html('c5Say', t(lr === 0 ? 'ch5.say.none' : r.F < 0.25 ? 'ch5.say.stall' : r.F < 0.6 ? 'ch5.say.part' : 'ch5.say.go', { f: pct(r.F) }));
  }
  const S = reg($('#c5Cv'), () => {
    const { c, w, h } = fit($('#c5Cv')), f = frame(w, h, [30, 18, 44, 48], 0, T, 0, 1); grid(c, f, [0, 10, 20, 30, 40], [0, 0.25, 0.5, 0.75, 1], t('ch5.cv.x'), t('ch5.cv.y'), y => pct(y));
    path(c, C.cyan, 2.2, 0, T, T, x => r.path[x].c / M.LEARN.start, f.X, f.Y); path(c, C.gold, 2.8, 0, T, T, x => r.path[x].F, f.X, f.Y);
  });
  const go = () => { sync(); S.dirty = true; }; on(['c5L', 'c5U'], 'input', go); langHooks.push(sync);
})();

/* ch7: rebuilding */
(() => {
  let r = null; const T = 30;
  function sync() {
    r = M.rebuild({ drop: num('c7D') / 100, years: num('c7T'), gain: num('c7G') / 100, turn: num('c7M') / 100 }); const o = r.o, h = r.half == null ? t('ch7.over') : yrs(r.half);
    put('c7Do', pct(o.drop)); put('c7To', yrs(o.years)); put('c7Go', pct(o.gain)); put('c7Mo', pct(o.turn)); put('c7L', yrs(r.level, 1)); put('c7E', yrs(r.even, 1)); put('c7B', pct(r.lo, 1)); put('c7H', h);
    html('c7Say', t(o.drop ? 'ch7.say.j' : 'ch7.say.nodip', { a: yrs(r.level, 1), b: yrs(r.even, 1), h }));
  }
  const S = reg($('#c7Cv'), () => {
    const { c, w, h } = fit($('#c7Cv')), f = frame(w, h, [30, 18, 44, 48], 0, T, -0.45, 0.55); grid(c, f, [0, 10, 20, 30], [-0.4, -0.2, 0, 0.2, 0.4], t('ch7.cv.x'), t('ch7.cv.y'), y => (y > 0 ? '+' : '') + pct(y));
    c.strokeStyle = C.mute; c.lineWidth = 1.4; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke(); path(c, C.cyan, 2, 0, T, 300, r.one, f.X, f.Y); path(c, C.gold, 2.8, 0, T, 300, r.all, f.X, f.Y);
  });
  const go = () => { sync(); S.dirty = true; }; on(['c7D', 'c7T', 'c7G', 'c7M'], 'input', go); langHooks.push(sync);
})();

/* ch9: guess the ceiling */
(() => {
  let r = null, last = 1938, K = 40;
  function sync() {
    last = num('c9Y'); K = num('c9K'); r = M.fitUs(K, last); const a = M.ceilings(last), b = M.bestCeil(last), v = { a: a.length ? pct(a[0] / 100) : '', b: a.length ? pct(a[a.length - 1] / 100) : '' };
    put('c9Yo', String(last)); put('c9Ko', pct(K / 100)); put('c9O', u('pts', fmt(r.off, 1))); put('c9B', pct(b / 100)); put('c9R', a.length ? t('ch9.range', v) : t('ch9.norange')); put('c9N', pct(r.f(1942) / 100, 1));
    html('c9Say', t(last < 1940 ? 'ch9.say.wide' : 'ch9.say.trap', { ...v, c: pct(b / 100) }));
  }
  const S = reg($('#c9Cv'), () => {
    const { c, w, h } = fit($('#c9Cv')), show = $('#c9S').checked, f = frame(w, h, [30, 18, 44, 48], 1932, 1961, 0, 100), P = M.CORN.us.map((y, i) => [M.CORN.y0 + i, y]); grid(c, f, [1935, 1940, 1945, 1950, 1955, 1960], [0, 25, 50, 75, 100], '', t('ch9.cv.y'), y => pct(y / 100));
    c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(K)); c.lineTo(f.R, f.Y(K)); c.stroke(); c.setLineDash([]); path(c, C.gold, 2.4, 1932, 1961, 160, r.f, f.X, f.Y);
    for (const [x, y] of P) if (x <= last) dot(c, f.X(x), f.Y(y), 4.4, C.cyan); else if (show) dot(c, f.X(x), f.Y(y), 4.4, C.red); if (show) dot(c, f.X(M.CORN.end[0]), f.Y(M.CORN.end[1]), 5.4, C.red);
  });
  const go = () => { sync(); S.dirty = true; }; on(['c9Y', 'c9K'], 'input', go); on(['c9S'], 'change', go); langHooks.push(sync);
})();

/* ch10: only arrivals can be counted */
(() => {
  let o = {}, y = 2000, r = null;
  function sync() {
    o = { mean: num('c10M'), faster: num('c10F') / 100 }; y = num('c10Y'); r = M.seen({ ...o, year: y });
    put('c10Mo', yrs(o.mean)); put('c10Fo', o.faster ? t('ch10.f.v', { v: fmt(o.faster * 100) }) : t('ch10.f.none')); put('c10Yo', String(y)); put('c10R', yrs(r.real)); put('c10S', yrs(r.avg)); put('c10G', r.got > 0.995 ? pct(1) : pct(r.got));
    html('c10Say', t(r.got > 0.97 ? 'ch10.say.old' : o.faster ? 'ch10.say.both' : 'ch10.say.same', { y, s: fmt(r.avg), g: pct(1 - r.got), m: o.mean, r: fmt(r.real) }));
  }
  const S = reg($('#c10Cv'), () => {
    const { c, w, h } = fit($('#c10Cv')), f = frame(w, h, [30, 18, 44, 36], 1800, 2020, 0, 65); grid(c, f, [1800, 1850, 1900, 1950, 2000], [0, 20, 40, 60], t('ch10.cv.x'), t('ch10.cv.y'));
    path(c, C.ink, 2, 1800, 2020, 110, x => M.seen({ ...o, year: x }).real, f.X, f.Y); path(c, C.cyan, 2.8, 1800, 2020, 110, x => M.seen({ ...o, year: x }).avg, f.X, f.Y); dot(c, f.X(y), f.Y(r.real), 5.5, C.ink); dot(c, f.X(y), f.Y(r.avg), 5.5, C.cyan);
  });
  const go = () => { sync(); S.dirty = true; }; on(['c10M', 'c10F', 'c10Y'], 'input', go); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
