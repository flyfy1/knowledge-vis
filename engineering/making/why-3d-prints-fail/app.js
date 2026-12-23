/* Why 3D prints fail: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PrintModels;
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
const mins = s => { const m = Math.round(s / 60); return m < 90 ? u('min', m) : t('u.hm', { h: Math.floor(m / 60), m: m % 60 }); };
const step = (top, n = 5) => { const r = top / n, p = 10 ** Math.floor(Math.log10(r)), q = [1, 2, 5, 10].find(k => k * p >= r - 1e-12); return q * p; };
const ticks = (a, b, s) => { const o = []; for (let x = Math.ceil(a / s - 1e-9) * s; x <= b + 1e-9; x += s) o.push(+x.toFixed(6)); return o; };
const plain = x => String(x).replace('-', '−');

/* ───────── ch2: how long the joint stays hot ───────── */
(() => {
  const cv = $('#c2Cv'); let key = '', run = null;
  const P = () => ({ Tn: num('c2T'), Ts: num('c2S'), L: num('c2L'), h: num('c2H'), Tg: M.MAT[radio('c2m')].Tg });
  const get = p => { const k = JSON.stringify(p); if (k !== key) { key = k; run = M.weld(p); } return run; };
  function sync() {
    const p = P(), r = get(p), tm = r.above >= 6 ? '> 6' : fmt(r.above, 1);
    put('#c2To', u('c', p.Tn)); put('#c2So', u('c', p.Ts)); put('#c2Lo', u('mm', fmt(p.L, 2))); put('#c2Ho', u('wm', p.h));
    put('#c2start', u('c', fmt(r.start, 0))); put('#c2above', u('s', tm)); put('#c2peak', u('c', fmt(r.peak1, 0)));
    const e = r.teq * 1000; put('#c2eq', radio('c2m') === 'abs' ? u('ms', e < 0.1 ? '< 0.1' : fmt(e, e < 10 ? 1 : 0)) : '—');
    putHTML('#c2Say', t('ch2.say.' + (r.above > 2.5 ? 'long' : r.above < 1 ? 'short' : 'mid'), { t: tm }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), r = get(p), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch2.cv.joint')], [C.cyan, t('ch2.cv.below')], [C.red, t('ch2.cv.tg')]]);
    const f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, 4, 0, 200); grid(c, f, [0, 1, 2, 3, 4], [0, 50, 100, 150, 200]); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const q = r.rec.filter(o => o.t <= 4); path(c, [[f.L, f.Y(p.Tg)], [f.R, f.Y(p.Tg)]], C.red, 1.5, [5, 5]); path(c, q.map(o => [f.X(o.t), f.Y(o.l1)]), C.cyan, 2); path(c, q.map(o => [f.X(o.t), f.Y(o.joint)]), C.gold); if (r.above && r.above <= 4) dot(c, f.X(r.above), f.Y(p.Tg), C.gold);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2T', 'c2S', 'c2L', 'c2H'], go); onRadio('c2m', () => { const pla = radio('c2m') === 'pla'; setv('c2T', pla ? 205 : 230); setv('c2S', pla ? 45 : 85); go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch4: corner lift ───────── */
(() => {
  const cv = $('#c4Cv'), P = () => ({ mat: radio('c4m'), H: +radio('c4h'), l: num('c4L'), Tc: num('c4T') });
  function sync() {
    const p = P(), r = M.warp(p), d = M.PLATES[p.H].reduce((a, b) => (Math.abs(b[0] - p.l) < Math.abs(a[0] - p.l) ? b : a)), same = p.mat === 'abs' && p.Tc === 75;
    put('#c4Lo', u('mm', p.l)); put('#c4To', u('c', p.Tc)); put('#c4dt', u('c', fmt(r.dT, 0))); put('#c4shr', u('mm', fmt(r.shrink, 2))); put('#c4lift', u('mm', fmt(r.lift, 2))); put('#c4data', same ? u('mm', fmt(d[1], 2)) : '—');
    putHTML('#c4Say', t('ch4.say.' + (r.dT === 0 ? 'none' : p.H !== 3.5 ? 'off' : r.lift < 0.254 ? 'low' : 'high'), { v: fmt(r.lift, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), top = Math.max(1.4, M.warp({ ...p, l: 160 }).lift), s = step(top), y1 = Math.ceil(top / s) * s;
    const rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch4.cv.model')], [C.red, t('ch4.cv.data'), 1]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, 160, 0, y1);
    grid(c, f, [0, 40, 80, 120, 160], ticks(0, y1, s)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    const a = []; for (let l = 0; l <= 160; l += 4) a.push([f.X(l), f.Y(M.warp({ ...p, l }).lift)]); path(c, a, C.gold); if (p.mat === 'abs' && p.Tc === 75) for (const [l, v] of M.PLATES[p.H]) dot(c, f.X(l), f.Y(v), C.red); dot(c, f.X(p.l), f.Y(M.warp(p).lift), C.gold);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4L', 'c4T'], go); onRadio('c4m', go); onRadio('c4h', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: ooze during a move ───────── */
(() => {
  const cv = $('#c5Cv'), P = () => ({ K: num('c5K'), Q: num('c5Q'), dist: num('c5D'), v: num('c5V'), r: num('c5R') });
  function sync() {
    const p = P(), r = M.ooze(p); put('#c5Ko', u('s', fmt(p.K, 2))); put('#c5Qo', u('flow', p.Q)); put('#c5Do', u('mm', p.dist)); put('#c5Vo', u('mms', p.v)); put('#c5Ro', u('mm', fmt(p.r, 1)));
    put('#c5stored', u('vol', fmt(r.stored, 2))); put('#c5need', u('mm', fmt(r.storedMm, 2))); put('#c5v', u('vol', fmt(r.V, 2))); put('#c5d', u('mm', fmt(r.d, 2)));
    putHTML('#c5Say', t('ch5.say.' + (r.V === 0 ? 'clean' : 'leak'), { v: fmt(r.V, 2), d: fmt(r.d, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), r = M.ooze(p), n = M.ooze({ ...p, r: 0 }), x1 = Math.max(0.1, r.t * 1.4), top = Math.max(0.1, n.stored), s = step(top, 4), y1 = Math.ceil(top / s - 1e-9) * s, sx = step(x1, 4);
    const rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch5.cv.now')], ['#7b8598', t('ch5.cv.none')], [C.cyan, t('ch5.cv.arr')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, x1, 0, y1);
    grid(c, f, ticks(0, x1, sx), ticks(0, y1, s)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    const cur = L => { const a = []; for (let i = 0; i <= 120; i++) { const x = x1 * i / 120; a.push([f.X(x), f.Y(L * (1 - Math.exp(-x / p.K)))]); } return a; };
    path(c, [[f.X(r.t), f.T], [f.X(r.t), f.B]], C.cyan, 1.4, [4, 4]); path(c, cur(n.stored), '#7b8598', 1.8, [4, 4]); path(c, cur(r.left), C.gold); dot(c, f.X(r.t), f.Y(r.V), C.gold);
  } });
  onIn(['c5K', 'c5Q', 'c5D', 'c5V', 'c5R'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: what holds the print back ───────── */
(() => {
  const cv = $('#c7Cv'), P = () => ({ S: num('c7S'), v: num('c7V'), a: num('c7A'), Qmax: num('c7Q'), h: num('c7L') }), KEYS = ['flow', 'acc', 'speed', 'layer'];
  function sync() {
    const p = P(), j = M.job(p), g = M.gains(p), best = KEYS.reduce((a, b) => (g[b] > g[a] ? b : a)), why = best !== 'layer' ? best : j.capped ? 'flow' : g.speed > 0.1 && g.speed >= g.acc ? 'speed' : g.acc > 0.1 ? 'acc' : 'layer';
    put('#c7So', u('mm', p.S)); put('#c7Vo', u('mms', p.v)); put('#c7Ao', u('acc', p.a)); put('#c7Qo', u('flow', p.Qmax)); put('#c7Lo', u('mm', fmt(p.h, 2)));
    put('#c7time', mins(j.T)); put('#c7real', u('mms', fmt(j.ve, 0))); put('#c7need', u('flow', fmt(j.peak, 1))); put('#c7ramp', u('mm', fmt(j.top, 1))); putHTML('#c7Say', t('ch7.say.' + why, { v: fmt(j.ve, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), g = M.gains(P()), k = (w - 90) / 0.55, rh = (h - 34) / 4;
    KEYS.forEach((q, i) => { const y = 12 + i * rh, v = Math.max(0, g[q]); c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch7.cv.' + q), 14, y + 8); c.fillStyle = [C.red, C.cyan, C.gold, C.violet][i]; c.fillRect(14, y + 19, Math.max(2, v * k), 16); c.fillStyle = C.ink; c.fillText(u('pct', fmt(v * 100, 0)), 22 + Math.max(2, v * k), y + 27); });
    c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch7.cv.x'), w - 14, h - 12);
  } });
  onIn(['c7S', 'c7V', 'c7A', 'c7Q', 'c7L'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch8: ripples after a corner ───────── */
(() => {
  const cv = $('#c8Cv'), P = () => ({ v: num('c8V'), a: num('c8A'), f: num('c8F'), z: num('c8Z') });
  function sync() {
    const p = P(), r = M.ring(p), a = r.amp * 1000, cyc = r.tp * p.f, s = fmt(a, a < 10 ? 1 : 0); put('#c8Vo', u('mms', p.v)); put('#c8Ao', u('acc', p.a)); put('#c8Fo', u('hz', p.f)); put('#c8Zo', fmt(p.z, 2));
    put('#c8space', u('mm', fmt(r.space, 1))); put('#c8amp', u('um', s)); put('#c8fade', u('mm', fmt(r.fadeMm, 0))); put('#c8layer', u('ms', fmt(r.tp * 1000, 0)));
    putHTML('#c8Say', t('ch8.say.' + (a >= 20 ? 'see' : cyc > 0.85 && cyc < 1.15 ? 'cancel' : 'faint'), { a: s }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), r = M.ring(p), top = Math.max(10, r.amp * 1000 * 1.1), s = step(top, 2), y1 = Math.ceil(top / s) * s, x1 = 20;
    const rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch8.cv.line')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, x1, -y1, y1);
    grid(c, f, [0, 5, 10, 15, 20], ticks(-y1, y1, s), String, plain); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y')); path(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1);
    const a = []; for (let i = 0; i <= 600; i++) { const x = x1 * i / 600; a.push([f.X(x), f.Y(r.x(r.tp + x / p.v) * 1000)]); } path(c, a, C.gold);
  } });
  onIn(['c8V', 'c8A', 'c8F', 'c8Z'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
