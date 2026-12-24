/* Why oil and water don't mix: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.OilModels;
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
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L - 34, f.T - 14); }
}
function grid(c, f, xs, ys, fx = String, fy = String) {
  c.font = FONT; c.lineWidth = 1; c.fillStyle = C.mute; c.strokeStyle = C.grid;
  for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.textAlign = 'right'; c.fillText(fy(y), f.L - 6, f.Y(y)); }
  for (const x of xs) { c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.textAlign = 'center'; c.fillText(fx(x), f.X(x), f.B + 13); }
}
/* legend rows sit above the plot; returns how many rows it used, so the plot can start below them */
function legend(c, x0, x1, y, items) {
  let x = x0, rows = 1; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, sq] of items) {
    const w = c.measureText(label).width + 34;
    if (x + w > x1 && x > x0) { x = x0; y += 18; rows++; }
    if (sq) { c.fillStyle = col; c.fillRect(x, y - 5, 12, 10); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
  return rows;
}
function path(c, pts, col, w = 2.4, dash) {
  c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); };
/* deterministic scatter, so drawings are the same every time */
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const span = s => (s < 100 ? u('s', fmt(s, 0)) : s < 6000 ? u('min', fmt(s / 60, 0)) : s < 259200 ? u('h', fmt(s / 3600, 0)) : u('d', fmt(s / 86400, 0)));
const pct = (x, d = 0) => u('pct', fmt(x * 100, d));

/* ───────── ch1: two jars ───────── */
(() => {
  const cv = $('#c1Cv'), Q = rng(11), spots = Array.from({ length: 260 }, () => [Q(), Q()]);
  const read = () => { const r = num('c1R'), t = 10 ** num('c1T'), mu = +radio('c1m'); return { r, t, a: M.rise({ r, mu, t }), b: M.rise({ r: r / 2, mu, t }) }; };
  function sync() {
    const { r, t: s, a, b } = read(), v = a.v * 1e6;
    put('#c1Ro', u('um', r)); put('#c1To', span(s)); put('#c1V', v < 1000 ? u('umps', fmt(v, v < 10 ? 1 : 0)) : u('mmps', fmt(v / 1000, 1))); put('#c1A', span(a.time)); put('#c1B', span(b.time)); put('#c1C', `${pct(a.clear)} / ${pct(b.clear)}`);
    putHTML('#c1Say', t('ch1.say.' + (b.clear >= 1 ? 'done' : a.clear >= 1 ? 'half' : a.clear < 0.05 ? 'early' : 'part'), { t: span(s), r: u('um', r), a: span(a.time), b: span(b.time), c: pct(a.clear), d: pct(b.clear) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), D = read(), jw = Math.min(150, w * 0.36), top = 40, bot = h - 16, H = bot - top;
    [[w * 0.27, D.a, D.r, 'left'], [w * 0.73, D.b, D.r / 2, 'right']].forEach(([cx, m, r, key]) => {
      const x = cx - jw / 2, oil = 0.2 * m.clear * H, front = bot - 0.8 * m.clear * H;
      c.fillStyle = '#16384a'; c.fillRect(x, top, jw, H);
      c.fillStyle = 'rgba(233,185,73,.16)'; c.fillRect(x, top, jw, front - top);
      c.fillStyle = C.gold; const pr = 1.4 + r / 18;
      for (const [a, b] of spots) { const y = top + oil + b * (front - top - oil); if (b * H < front - top - oil) { const yy = top + oil + b * H; if (yy < front - pr) { c.beginPath(); c.arc(x + pr + a * (jw - 2 * pr), yy, pr, 0, 7); c.fill(); } } }
      c.fillRect(x, top, jw, oil);
      c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(x, top - 10); c.lineTo(x, bot); c.lineTo(x + jw, bot); c.lineTo(x + jw, top - 10); c.stroke();
      c.fillStyle = C.ink; c.font = FONT; c.textAlign = 'center'; c.fillText(t('ch1.cv.' + key), cx, 14);
    });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c1R', 'c1T'], go); onRadio('c1m', go); langHooks.push(sync); sync();
})();

/* ───────── ch2: warm the water ───────── */
(() => {
  const cv = $('#c2Cv'), kj = x => u('kj', fmt(x, 1));
  function sync() {
    const T = num('c2T'), d = M.dissolve(T), k = T > 70 ? 'ext' : d.dH < 0 ? 'cold' : d.dS >= d.dH ? 'cool' : 'hot';
    put('#c2To', u('c', T)); put('#c2G', u('g', fmt(d.g, 2))); put('#c2D', kj(d.dG)); put('#c2H', kj(d.dH)); put('#c2S', kj(d.dS));
    putHTML('#c2Say', t('ch2.say.' + k, { t: T, p: pct((k === 'cool' ? d.dS : d.dH) / d.dG) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), T = num('c2T'), wide = w > 560, W = wide ? w / 2 : w, H = wide ? h : h / 2, xs = [0, 20, 40, 60, 80, 100];
    const line = (f, fn, a, b) => { const p = []; for (let x = a; x <= b; x++) p.push([f.X(x), f.Y(fn(M.dissolve(x)))]); return p; };
    const panel = (items, y0, y1, ys, yLab, body) => {
      const rows = legend(c, 14, W - 10, 14, items), f = frame(W, H, [36 + rows * 18, 18, 42, 46], 0, 110, y0, y1);
      grid(c, f, xs, ys, x => String(x), y => fmt(y, y1 < 1 ? 2 : 0)); axes(c, f, t('ch2.cv.x'), yLab); path(c, [[f.X(T), f.T], [f.X(T), f.B]], C.mute, 1.3, [4, 4]); body(f);
    };
    const curve = (f, fn, col) => { path(c, line(f, fn, 0, 70), col); path(c, line(f, fn, 70, 110), col, 2, [5, 5]); };
    panel([[C.gold, t('ch2.cv.data'), 1], [C.cyan, t('ch2.cv.model')]], 0.1, 0.5, [0.1, 0.2, 0.3, 0.4, 0.5], t('ch2.cv.y'), f => {
      curve(f, d => d.g, C.cyan); c.fillStyle = C.gold; for (const [K, g] of M.BEST) { c.beginPath(); c.arc(f.X(K - 273.15), f.Y(g), 3.2, 0, 7); c.fill(); }
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch2.cv.ext'), f.R, f.T + 12); dot(c, f.X(T), f.Y(M.dissolve(T).g), C.cyan);
    });
    c.save(); c.translate(wide ? W : 0, wide ? 0 : H);
    panel([[C.red, t('ch2.cv.h')], [C.violet, t('ch2.cv.s')]], -5, 25, [-5, 0, 5, 10, 15, 20, 25], t('ch2.cv.y2'), f => { for (const [fn, col] of [[d => d.dH, C.red], [d => d.dS, C.violet]]) { curve(f, fn, col); dot(c, f.X(T), f.Y(fn(M.dissolve(T))), col); } });
    c.restore();
  } });
  onIn(['c2T'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch3: surface and coverage ───────── */
(() => {
  const cv = $('#c3Cv'), um = r => u('um', fmt(r, r < 10 ? 1 : 0)), g = x => u('g', fmt(x, x < 0.1 ? 3 : 2)), m2 = a => u('m2', fmt(a, a < 10 ? 1 : 0));
  const read = () => { const o = { oil: num('c3O'), r: 10 ** num('c3R'), load: num('c3L'), protein: num('c3Y') * M.YOLK.g * M.YOLK.protein }; return { o, d: M.drops(o) }; };
  function sync() {
    const { o, d } = read();
    put('#c3Oo', u('ml', o.oil)); put('#c3Ro', um(o.r)); put('#c3Yo', fmt(num('c3Y'), 1)); put('#c3Lo', u('load', fmt(o.load, 1)));
    put('#c3A', m2(d.area)); put('#c3E', u('j', fmt(d.energy, 1))); put('#c3N', `${g(d.need)} / ${g(d.have)}`); put('#c3M', um(d.rmin));
    putHTML('#c3Say', t('ch3.say.' + (d.cover < 1 ? 'short' : d.cover < 1.2 ? 'tight' : 'ok'), { a: m2(d.area), n: g(d.need), h: g(d.have), x: fmt(d.cover, d.cover < 10 ? 1 : 0), r: um(d.rmin) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, d } = read(), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch3.cv.area')], [C.violet, t('ch3.cv.have')]]);
    const f = frame(w, h, [36 + rows * 18, 18, 42, 54], -0.5, 1.5, 0, 4), lg = Math.log10;
    grid(c, f, [lg(0.5), 0, lg(2), lg(5), 1, lg(20)], [0, 1, 2, 3, 4], x => String(Math.round(10 ** x * 10) / 10), y => fmt(10 ** y)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    const A = r => lg(M.drops({ ...o, r }).area), yc = lg(d.have * 1000 / o.load), cl = y => Math.max(f.T, Math.min(f.B, f.Y(y)));
    if (yc < 4) path(c, [[f.L, cl(yc)], [f.R, cl(yc)]], C.violet, 2, [6, 5]);
    path(c, [[f.L, cl(A(10 ** -0.5))], [f.R, cl(A(10 ** 1.5))]], C.gold); dot(c, f.X(lg(o.r)), cl(lg(d.area)), d.cover < 1 ? C.red : C.gold);
  } });
  onIn(['c3O', 'c3R', 'c3Y', 'c3L'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: packing ───────── */
(() => {
  const cv = $('#c5Cv'), read = () => M.pack({ oil: num('c5O'), water: num('c5W') });
  function sync() {
    const p = read(); put('#c5Oo', u('ml', num('c5O'))); put('#c5Wo', u('ml', num('c5W')));
    put('#c5P', pct(p.phi)); put('#c5G', pct(p.wt)); put('#c5Q', fmt(p.ratio, 1)); put('#c5K', p.thick < 1000 ? fmt(p.thick, p.thick < 10 ? 1 : 0) : t('ch5.soft'));
    putHTML('#c5Say', t('ch5.say.' + p.zone, { p: pct(p.phi) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = read(), B = h - 96, q = 44, Q = rng(5), R = q / 2 * Math.cbrt(p.phi / M.PACK.best), ap = q / 2 * 0.965, room = Math.max(0, q / 2 - R);
    c.save(); c.beginPath(); c.rect(12, 10, w - 24, B - 10); c.clip(); c.fillStyle = '#16384a'; c.fillRect(12, 10, w - 24, B - 10); c.fillStyle = C.gold;
    const n = Math.ceil(w / q) + 2, rows = Math.ceil(B / (q * 0.866)) + 1;
    for (let j = 0; j < rows; j++) for (let i = -1; i < n; i++) {
      const x = 14 + i * q + (j % 2 ? q / 2 : 0) + (Q() - 0.5) * 1.6 * room, y = 20 + j * q * 0.866 + (Q() - 0.5) * 1.6 * room; c.beginPath();
      for (let k = 0; k < 72; k++) { const a = k * Math.PI / 36, z = ((a + Math.PI / 6) % (Math.PI / 3)) - Math.PI / 6, r = Math.min(R, ap / Math.cos(z)); c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); }
      c.closePath(); c.fill();
    }
    c.restore();
    const L = 16, W = w - 32, X = v => L + W * (v - 0.1) / 0.9, y = B + 46;
    c.fillStyle = C.dimfill; c.fillRect(L, y - 5, W, 10); c.fillStyle = C.gold; c.fillRect(L, y - 5, X(p.phi) - L, 10);
    c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch5.cv.scale'), L, B + 18);
    [[M.PACK.loose, 'loose', 'right', '55'], [M.PACK.random, 'rand', 'center', '64'], [M.PACK.best, 'best', 'left', '74']].forEach(([v, k, al, s]) => {
      c.strokeStyle = C.ink; c.lineWidth = 1.5; c.beginPath(); c.moveTo(X(v), y - 9); c.lineTo(X(v), y + 9); c.stroke(); c.fillStyle = C.mute; const dx = al === 'right' ? -3 : al === 'left' ? 3 : 0; c.textAlign = al; c.fillText(s + '%', X(v) + dx, y + 20); c.fillText(t('ch5.cv.' + k), X(v) + dx, y + 36);
    });
    dot(c, X(p.phi), y, C.ink);
  } });
  onIn(['c5O', 'c5W'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: single molecules and clusters ───────── */
(() => {
  const cv = $('#c7Cv'), read = () => ({ c: num('c7C'), n: +radio('c7n') });
  function sync() {
    const o = read(), s = M.soap(o), p = pct(s.share);
    put('#c7Co', u('mm_', fmt(o.c, 1))); put('#c7S', u('mm_', fmt(s.single, 1))); put('#c7I', u('mm_', fmt(s.inn, 1))); put('#c7P', p); put('#c7G', u('gl', fmt(s.g, 1)));
    putHTML('#c7Say', t('ch7.say.' + (s.share < 0.02 ? 'below' : o.n === 2 ? 'soft' : o.n === 10 ? 'mid' : s.share < 0.15 ? 'near' : 'above'), { p, n: o.n, s: fmt(s.single, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), s = M.soap(o), rows = legend(c, 14, w - 10, 14, [[C.cyan, t('ch7.cv.single')], [C.gold, t('ch7.cv.inn')]]), f = frame(w, h, [36 + rows * 18, 18, 42, 46], 0, 40, 0, 35);
    grid(c, f, [0, 10, 20, 30, 40], [0, 10, 20, 30]); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y')); path(c, [[f.X(o.c), f.T], [f.X(o.c), f.B]], C.mute, 1.3, [4, 4]);
    const a = [], b = []; for (let x = 0; x <= 40; x += 0.25) { const k = M.soap({ c: x, n: o.n }); a.push([f.X(x), f.Y(k.single)]); b.push([f.X(x), f.Y(k.inn)]); }
    path(c, a, C.cyan); path(c, b, C.gold); dot(c, f.X(o.c), f.Y(s.single), C.cyan); dot(c, f.X(o.c), f.Y(s.inn), C.gold);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c7C'], go); onRadio('c7n', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
