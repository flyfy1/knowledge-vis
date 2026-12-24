/* The Columbian Exchange: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ExchangeModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); let on = false;
  for (const p of pts) { const v = y(p); if (v == null) { on = false; continue; } const xx = f.X(x(p)), yy = f.Y(M.clamp(v, f.y0, f.y1)); on ? c.lineTo(xx, yy) : c.moveTo(xx, yy); on = true; }
  c.stroke(); c.setLineDash([]);
}
const pct = (x, d) => fmt(x * 100, d) + '%';
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }
const small = x => (x < 0.001 ? '&lt;0.1%' : x > 0.995 && x < 1 ? '&gt;99%' : pct(x, x < 0.1 ? 1 : 0)); // for putHTML only

/* ───────── ch3: one disease, two populations ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const run = () => { const r = num('c3R'), v = num('c3V'); return { r, v, A: M.outbreak(r, 0), B: M.outbreak(r, v) }; };
  let S;
  function sync() {
    const { r, v, A, B } = run(), o = { a: small(A.total), b: small(B.total), ap: small(A.peak), bp: small(B.peak), n: fmt(1 / A.peak) };
    put('#c3Ro', u('per', fmt(r, 1))); put('#c3Vo', pct(v)); putHTML('#c3A', o.a); putHTML('#c3Ap', o.ap); putHTML('#c3B', o.b); putHTML('#c3Bp', o.bp);
    putHTML('#c3Say', t('ch3.say.' + (v === 0 ? 'same' : !B.spreads ? 'off' : A.peak >= 0.2 ? 'big' : 'mild'), o));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { A, B } = run(), f = frame(w, h, [64, 18, 40, 50], 0, 200, 0, 0.6);
    grid(c, f, [0, 50, 100, 150, 200], [0, 0.2, 0.4, 0.6], String, x => pct(x)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    curve(c, f, A.pts, p => p[0], p => p[1], C.red, 2.8); curve(c, f, B.pts, p => p[0], p => p[1], C.cyan, 2.4, [7, 4]);
    key(c, f, [[C.red, t('ch3.cv.a')], [C.cyan, t('ch3.cv.b')]]);
  } });
  onIn(['c3R', 'c3V'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch7: people fed per hectare ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const run = () => M.feed({ yield: num('c7Y'), potLoss: num('c7P'), grainLoss: num('c7G'), fallow: { f0: 0, f3: 1 / 3, f2: 1 / 2 }[radio('c7f') || 'f0'] });
  let S;
  function sync() {
    const F = run(), r = fmt(F.ratio, F.ratio < 1 ? 2 : 1);
    put('#c7Yo', pct(F.p.yield)); put('#c7Po', pct(F.p.potLoss)); put('#c7Go', pct(F.p.grainLoss)); put('#c7Pot', u('per', fmt(F.by.potato, 1))); put('#c7Gr', u('per', fmt(F.best, 1))); put('#c7R', u('x', r));
    putHTML('#c7Say', t('ch7.say.' + (F.ratio > 1.05 ? 'more' : F.ratio < 0.95 ? 'less' : 'same'), { r }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), F = run(), ks = ['wheat', 'barley', 'oats', 'potato'], wide = Math.max(...ks.map(k => c.measureText(t('ch7.cv.' + k)).width)), f = frame(w, h, [14, 40, 40, wide + 18], 0, 32, 0, 1), rh = (f.B - f.T) / 4;
    c.strokeStyle = C.grid; for (const v of [0, 10, 20, 30]) { const x = f.X(v); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(String(v), x, f.B + 13); }
    ks.forEach((k, i) => { const y = f.T + rh * (i + 0.5), v = F.by[k]; c.fillStyle = k === 'potato' ? C.gold : C.cyan; c.globalAlpha = 0.85; c.fillRect(f.L, y - rh * 0.3, f.X(v) - f.L, rh * 0.6); c.globalAlpha = 1; c.fillStyle = C.ink; c.textAlign = 'right'; c.fillText(t('ch7.cv.' + k), f.L - 8, y); c.textAlign = 'left'; c.fillText(fmt(v, 1), f.X(v) + 6, y); });
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), w - 12, f.B + 30);
  } });
  onIn(['c7Y', 'c7P', 'c7G'], sync); onRadio('c7f', sync); langHooks.push(sync); sync();
})();

/* ───────── ch9: one variety or several ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const run = () => { const n = num('c9N'), s = num('c9S'), l = num('c9C'); return { n, s, l, V: M.varieties(n, s, l), V0: M.varieties(n, s, 0) }; };
  let S;
  function sync() {
    const { n, s, l, V, V0 } = run(), o = { n: fmt(n), m: pct(V.mean), h: small(V.heavy), h0: small(V0.heavy), c: pct(l) };
    put('#c9No', u('kinds', fmt(n))); put('#c9So', pct(s)); put('#c9Co', pct(l)); put('#c9M', o.m); putHTML('#c9H', o.h); putHTML('#c9A', small(V.all));
    putHTML('#c9Say', t('ch9.say.' + (n === 1 ? 'one' : l === 1 ? 'fake' : l > 0 ? 'link' : 'many'), o));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { n, V } = run(), f = frame(w, h, [34, 26, 40, 50], -0.08, 1.08, 0, 1);
    grid(c, f, [0, 0.5, 1], [0, 0.5, 1], x => pct(x), v => pct(v)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    const bw = Math.min(26, (f.X(1) - f.X(0)) / n * 0.7); V.P.forEach((p, k) => { const x = f.X(k / n), y = f.Y(p); c.fillStyle = k / n >= 0.75 - 1e-9 ? C.red : C.cyan; c.fillRect(x - bw / 2, y, bw, f.B - y); });
  } });
  onIn(['c9N', 'c9S', 'c9C'], sync); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
