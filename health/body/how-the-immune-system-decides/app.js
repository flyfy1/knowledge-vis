/* How the immune system decides: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ImmuneModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';

/* ───────── language ───────── */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) { /* in-memory fallback */ } }
let lang = readLang();
if (lang !== 'zh' && lang !== 'en') lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
const enStub = !COPY.en || document.documentElement.dataset.langEn === 'stub';
const hasLang = l => !!COPY[l] && !(l === 'en' && enStub);
const effLang = () => (hasLang(lang) ? lang : 'zh');
function t(key, vars) {
  const L = effLang();
  let s = (COPY[L] && COPY[L][key] != null) ? COPY[L][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = (x, d) => M.fmt(x, d);
const u = (k, v) => t('u.' + k, { v });
const langHooks = [];
function applyLang() {
  document.documentElement.lang = effLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = t('doc.title');
  const md = document.querySelector('meta[name=description]');
  if (md) md.content = t('doc.desc');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  $$('#langToggle button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  langHooks.forEach(f => f());
  sims.forEach(s => { s.dirty = true; });
}
$$('#langToggle button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; writeLang(lang); applyLang(); }));

/* ───────── canvas + on-screen registry ───────── */
function fit(cv) {
  const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(r.width * d)), H = Math.max(1, Math.round(r.height * d));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.font = FONT; c.textBaseline = 'middle';
  c.clearRect(0, 0, r.width, r.height);
  return { c, w: r.width, h: r.height };
}
const sims = [];
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cvs.includes(e.target)) { e.target.__vis = e.isIntersecting; s.vis = s.cvs.some(cv => cv.__vis); s.dirty = true; } }), { rootMargin: '60px' });
function reg(cvs, o) { o.cvs = [].concat(cvs); o.vis = false; o.dirty = true; sims.push(o); o.cvs.forEach(cv => io.observe(cv)); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);


const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));


/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
  const f = { L, R, T, B, x0, x1, y0, y1 };
  f.X = x => L + (R - L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => B - (B - T) * (y - f.y0) / (f.y1 - f.y0);
  return f;
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
// y-axis title and legend in the space above the plot, wrapping where the canvas is narrow
function top(c, f, yLab, items) {
  c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(yLab, 10, 13);
  let x = 10, y = 32;
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 34;
    if (x + w - 14 > f.R + 30 && x > 10) { x = 10; y += 17; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 19, y); x += w;
  }
}

const pct = (x, d) => { const v = x * 100; if (v > 0 && v < 0.001) return '<0.001%'; const s = fmt(v, d == null ? (v < 1 ? 3 : v < 10 ? 1 : 0) : d); return (s === '100' && x < 1 ? '>99' : s) + '%'; };
function grid(c, f, ys, yl, xs, xl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  ys.forEach(v => { const y = f.Y(v); c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke(); c.textAlign = 'right'; c.fillText(yl(v), f.L - 8, y); });
  xs.forEach(v => { const x = f.X(v); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(v), x, f.B + 14); });
}
function curve(c, f, pts, col, dash, w) {
  c.strokeStyle = col; c.lineWidth = w || 2.5; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => { const X = f.X(x), Y = f.Y(M.clamp(y, f.y0, f.y1)); i ? c.lineTo(X, Y) : c.moveTo(X, Y); });
  c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const vline = (c, f, x) => { c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
const range = (a, b, s) => { const o = []; for (let i = 0; a + i * s <= b + 1e-9; i++) o.push(a + i * s); return o; };
const ten = n => '10' + M.sup(n);
const pc0 = v => Math.round(v * 100) + '%';
function wire(ids, S, sync) { const go = () => { sync(); S.dirty = true; }; onIn(ids, go); langHooks.push(sync); sync(); return go; }

/* ───────── ch2: coverage of a random repertoire ───────── */
(() => {
  const read = () => M.cov({ N: Math.pow(10, num('c2N')), p: Math.pow(10, num('c2P')) });
  const odds = p => '1 / ' + M.sci(1 / p);
  function sync() {
    const R = read(), n = M.sci(R.q.N), p = odds(R.q.p), fits = R.fits >= 0.01 ? M.sci(R.fits) : fmt(R.fits, 4);
    put('#c2No', n); put('#c2Po', p); put('#c2Fits', fits); put('#c2Hit', pct(R.hit)); put('#c2Miss', pct(R.miss));
    putHTML('#c2Say', t('ch2.say.line', { n, p, fits, miss: pct(R.miss).replace('<', '&lt;').replace('>', '&gt;') }));
  }
  const S = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = read(), f = frame(w, h, [48, 18, 42, 50], 3, 9, 0, 1), xs = range(3, 9, 0.05);
    grid(c, f, [0, 0.25, 0.5, 0.75, 1], pc0, range(3, 9, 1), ten);
    axes(c, f, t('ch2.cv.x'), '');
    curve(c, f, xs.map(x => [x, M.cov({ N: Math.pow(10, x) }).hit]), C.mute, [5, 5], 1.6);
    curve(c, f, xs.map(x => [x, M.cov({ N: Math.pow(10, x), p: R.q.p }).hit]), C.gold);
    dot(c, f.X(Math.log10(R.q.N)), f.Y(R.hit), 6, C.gold);
    top(c, f, t('ch2.cv.y'), [[C.gold, t('ch2.cv.now')], [C.mute, t('ch2.cv.ref')]]);
  } });
  wire(['c2N', 'c2P'], S, sync);
})();

/* ───────── ch3: V(D)J counting ───────── */
(() => {
  const read = () => M.vdj({ V: num('c3V'), D: num('c3D'), n: num('c3N') });
  function sync() {
    const R = read(), total = M.sci(R.total);
    put('#c3Vo', fmt(R.q.V)); put('#c3Do', fmt(R.q.D)); put('#c3No', fmt(R.q.n));
    put('#c3Pc', fmt(R.pieces)); put('#c3H', fmt(R.heavy)); put('#c3Pr', fmt(R.pairs)); put('#c3T', total);
    putHTML('#c3Say', t('ch3.say.' + (R.total > R.q.cells ? 'over' : 'under'), { n: R.q.n, total }));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = read(), f = frame(w, h, [w < 300 ? 64 : 48, 18, 42, 50], 0, 12, 2, 16);
    grid(c, f, range(2, 16, 2), ten, range(0, 12, 2), v => String(v));
    axes(c, f, t('ch3.cv.x'), '');
    curve(c, f, [0, 12].map(n => [n, Math.log10(R.q.cells)]), C.red, [6, 4], 1.8);
    curve(c, f, range(0, 12, 1).map(n => [n, Math.log10(R.at(n))]), C.gold);
    range(0, 12, 1).forEach(n => dot(c, f.X(n), f.Y(Math.log10(R.at(n))), 2.5, C.gold));
    dot(c, f.X(R.q.n), f.Y(Math.log10(R.total)), 6.5, C.gold);
    top(c, f, t('ch3.cv.y'), [[C.gold, t('ch3.cv.tot')], [C.red, t('ch3.cv.cells')]]);
  } });
  wire(['c3V', 'c3D', 'c3N'], S, sync);
})();

/* ───────── ch4: the thymus ───────── */
(() => {
  const read = () => M.thy({ p: Math.pow(10, num('c4P')), f: num('c4F') });
  function sync() {
    const R = read(), k = R.q.p < R.best / 3 ? 'shy' : R.q.p > R.best * 3 ? 'sticky' : 'mid';
    put('#c4Po', '1 / ' + M.sci(1 / R.q.p)); put('#c4Fo', pct(R.q.f, 0));
    put('#c4Pass', pct(R.pass)); put('#c4Left', fmt(R.left)); put('#c4Cov', pct(R.cover)); put('#c4Esc', pct(R.escape)); put('#c4Best', '1 / ' + M.sci(1 / R.best));
    putHTML('#c4Say', t('ch4.say.' + k, { cover: pct(R.cover).replace('<', '&lt;').replace('>', '&gt;'), die: pct(1 - R.pass, 0), esc: pct(R.escape), left: fmt(R.left) }));
  }
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = read(), f = frame(w, h, [w < 300 ? 82 : 66, 18, 42, 50], -6.5, -4, 0, 1), xs = range(-6.5, -4, 0.02);
    const Z = xs.map(x => [x, M.thy({ p: Math.pow(10, x), f: R.q.f })]);
    grid(c, f, [0, 0.25, 0.5, 0.75, 1], pc0, [-6, -5, -4], ten);
    axes(c, f, t('ch4.cv.x'), '');
    curve(c, f, Z.map(([x, z]) => [x, z.pass]), C.cyan); curve(c, f, Z.map(([x, z]) => [x, z.escape]), C.red); curve(c, f, Z.map(([x, z]) => [x, z.cover]), C.gold);
    const x = Math.log10(R.q.p); vline(c, f, x);
    dot(c, f.X(x), f.Y(R.pass), 5, C.cyan); dot(c, f.X(x), f.Y(R.escape), 5, C.red); dot(c, f.X(x), f.Y(R.cover), 5.5, C.gold);
    top(c, f, t('ch4.cv.y'), [[C.cyan, t('ch4.cv.pass')], [C.gold, t('ch4.cv.cover')], [C.red, t('ch4.cv.esc')]]);
  } });
  wire(['c4P', 'c4F'], S, sync);
})();

/* ───────── ch5: clonal selection ───────── */
(() => {
  let ant = 0, memo = {};
  const run = () => { const N = num('c5N'), k = N + ':' + ant; return memo[k] || (memo[k] = M.clo({ N, ant })); };
  const big = x => M.sci(Math.max(0, Math.round(x)));
  function sync() {
    const R = run(), d = num('c5D'), F = R.at(d), done = R.cleared != null && d >= R.cleared;
    const day = u('day', fmt(d, d % 1 ? 1 : 0)), clr = R.cleared == null ? t('na') : u('day', fmt(R.cleared, 1));
    put('#c5Do', day); put('#c5No', fmt(R.q.N)); put('#c5A', done ? '0' : big(F.A)); put('#c5Top', big(F.top)); put('#c5Gr', fmt(R.grown) + ' / ' + fmt(R.q.N)); put('#c5Clr', clr);
    putHTML('#c5Say', t('ch5.say.' + (done ? 'done' : F.top < 50 ? 'early' : 'fight'), { day, top: big(F.top), share: pct(F.topShare, 0), a: big(F.A), clr }));
  }
  const S = reg([$('#c5Cv'), $('#c5Cv2')], { draw() {
    const R = run(), d = num('c5D'), F = R.at(d), W = C;
    { const { c, w, h } = fit(this.cvs[0]); c.fillStyle = W.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.map'), 12, 14);
      const X = x => 12 + (w - 24) * x, Y = y => 28 + (h - 40) * y;
      R.pts.forEach((p, i) => { const g = Math.log10(Math.max(1, F.B[i])); if (g < 0.3) dot(c, X(p.x), Y(p.y), 2, W.dimfill); });
      R.order.slice().reverse().forEach(i => { const p = R.pts[i], g = Math.log10(Math.max(1, F.B[i])); if (g >= 0.3) { c.globalAlpha = 0.7; dot(c, X(p.x), Y(p.y), 2 + 1.9 * g, i === R.order[0] ? W.gold : W.cyan); c.globalAlpha = 1; } });
      const ax = X(R.ant[0]), ay = Y(R.ant[1]); c.strokeStyle = W.red; c.lineWidth = 3; c.beginPath(); c.moveTo(ax - 7, ay - 7); c.lineTo(ax + 7, ay + 7); c.moveTo(ax + 7, ay - 7); c.lineTo(ax - 7, ay + 7); c.stroke(); }
    { const { c, w, h } = fit(this.cvs[1]), f = frame(w, h, [48, 14, 42, 42], 0, 28, 0, 9), lg = v => Math.log10(Math.max(1, v));
      grid(c, f, [0, 2, 4, 6, 8], ten, range(0, 28, 7), v => String(v)); axes(c, f, t('ch5.cv2.x'), '');
      curve(c, f, R.frames.map(z => [z.t, lg(z.tot - R.q.N)]), W.cyan); curve(c, f, R.frames.map(z => [z.t, lg(z.A)]), W.red); vline(c, f, d);
      top(c, f, t('ch5.cv2.y'), [[W.red, t('ch5.cv2.a')], [W.cyan, t('ch5.cv2.b')]]); }
  } });
  const go = wire(['c5D', 'c5N'], S, sync);
  $('#c5Next').addEventListener('click', () => { ant = (ant + 1) % M.ANTS.length; go(); });
})();

/* ───────── ch6: affinity maturation ───────── */
(() => {
  let key = '', R0 = null;
  const run = () => { const m = num('c6M'), keep = num('c6K'), k = m + ':' + keep; if (k !== key) { key = k; R0 = M.mat({ m, keep }); } return R0; };
  const fold = x => (x >= 0.95 ? u('x', fmt(x, x < 10 ? 1 : 0)) : u('inv', M.sci(1 / x)));
  function sync() {
    const R = run(), k = R.fold >= 10 ? 'up' : R.fold >= 0.95 ? 'flat' : 'down';
    put('#c6Mo', pct(R.q.m, 0)); put('#c6Ko', pct(R.q.keep, 0)); put('#c6Fo', fold(R.fold)); put('#c6Be', fold(R.bestFold)); put('#c6De', pct(R.fatalShare, 0));
    putHTML('#c6Say', t('ch6.say.' + k, { fold: k === 'down' ? u('inv', M.sci(1 / R.fold)) : fmt(R.fold, R.fold < 10 ? 1 : 0) }));
  }
  const S = reg($('#c6Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = run(), f = frame(w, h, [48, 18, 42, 50], -0.5, 12.5, -4, 4), r = M.rng(3);
    grid(c, f, range(-4, 4, 2), ten, range(0, 12, 2), v => String(v)); axes(c, f, t('ch6.cv.x'), '');
    R.rounds.forEach((q, i) => q.xs.forEach(x => { const j = (r() - 0.5) * 0.7; if (x > -4) { c.globalAlpha = 0.4; dot(c, f.X(i + j), f.Y(Math.min(4, x)), 1.8, C.cyan); c.globalAlpha = 1; } }));
    curve(c, f, R.rounds.map((q, i) => [i, q.mean]), C.gold);
    top(c, f, t('ch6.cv.y'), [[C.cyan, t('ch6.cv.cell')], [C.gold, t('ch6.cv.mean')]]);
  } });
  wire(['c6M', 'c6K'], S, sync);
})();

/* ───────── ch7: virus dynamics ───────── */
(() => {
  const BASE = M.vir({ eps: 0 }); let key = '', R0 = null;
  const run = () => { const eps = num('c7E'), ti = num('c7T'), k = eps + ':' + ti; if (k !== key) { key = k; R0 = M.vir({ eps, ti }); } return R0; };
  function sync() {
    const R = run(), saved = pct(R.saved, R.saved < 0.1 ? 1 : 0), re = fmt(R.Re, 1), tpk = R.tpk > R.q.days - 0.05 ? t('na') : u('day', fmt(R.tpk, 1));
    const k = R.q.eps === 0 ? 'none' : R.saved >= 0.5 ? (R.Re < 1 ? 'win' : 'hold') : R.Re > 1.5 ? 'weak' : 'late';
    put('#c7Eo', pct(R.q.eps, 0)); put('#c7To', u('day', fmt(R.q.ti, R.q.ti % 1 ? 2 : 0)));
    put('#c7R0', fmt(R.R0, 1)); put('#c7Re', re); put('#c7Pk', M.sci(R.peak)); put('#c7Tp', tpk); put('#c7Sv', saved);
    putHTML('#c7Say', t('ch7.say.' + k, { re, saved, tpk }));
  }
  const S = reg($('#c7Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = run(), f = frame(w, h, [66, 44, 42, 46], 0, 10, -2, 6), lg = v => Math.log10(Math.max(1e-3, v));
    grid(c, f, range(-2, 6, 2), ten, range(0, 10, 2), v => String(v)); axes(c, f, t('ch7.cv.x'), '');
    c.fillStyle = C.green; c.textAlign = 'left'; [0, 0.5, 1].forEach(v => c.fillText(pc0(v), f.R + 6, f.Y(-2 + 8 * v)));
    curve(c, f, BASE.out.map(o => [o[0], lg(o[2])]), C.mute, [5, 5], 1.6);
    curve(c, f, R.out.map(o => [o[0], -2 + 8 * o[1]]), C.green);
    curve(c, f, R.out.map(o => [o[0], lg(o[2])]), C.red);
    if (R.q.eps > 0) vline(c, f, R.q.ti);
    top(c, f, t('ch7.cv.y'), [[C.red, t('ch7.cv.v')], [C.green, t('ch7.cv.t')], [C.mute, t('ch7.cv.ref')]]);
  } });
  wire(['c7E', 'c7T'], S, sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
