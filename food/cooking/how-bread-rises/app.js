/* How bread rises: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.BreadModels;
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
const mins = m => (m < 90 ? u('min', fmt(m, 0)) : t('u.hm', { h: Math.floor(Math.round(m) / 60), m: Math.round(m) % 60 }));
const hrs = h => u('h', fmt(h, h < 10 ? 1 : 0));

/* ───────── ch3: true hydration ───────── */
(() => {
  const cv = $('#c3Cv');
  const read = () => M.dough({ flour: num('c3F'), water: num('c3W'), starter: num('c3S'), starterHyd: +radio('c3h'), salt: num('c3N'), yeast: 0 });
  function sync() {
    const d = read(); for (const k of ['F', 'W', 'S', 'N']) put(`#c3${k}o`, u('g', num('c3' + k)));
    put('#c3Hyd', u('pct', fmt(d.hyd, 1))); put('#c3Naive', u('pct', fmt(d.naive, 1))); put('#c3Salt', u('pct', fmt(d.salt, 1))); put('#c3Tot', u('g', fmt(d.total, 0)));
    putHTML('#c3Say', t('ch3.say.' + (d.hyd < 58 ? 'stiff' : d.hyd < 70 ? 'mid' : 'wet'), { h: fmt(d.hyd, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w } = fit(cv), d = read(), L = 64, W = w - L - 64, k = W / Math.max(d.F, d.W, 1);
    const bar = (y, a, b, col, lite, lab) => { c.font = FONT; c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(lab, L - 10, y + 17); c.fillStyle = col; c.fillRect(L, y, a * k, 34); c.fillStyle = lite; c.fillRect(L + a * k, y, b * k, 34); c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(u('g', fmt(a + b, 0)), L + (a + b) * k + 8, y + 17); };
    bar(24, d.F - d.sf, d.sf, C.gold, '#f6dc9c', t('ch3.cv.flour')); bar(76, d.W - d.sw, d.sw, C.cyan, '#bfe8f5', t('ch3.cv.water'));
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch3.cv.sub'), L, 134);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3F', 'c3W', 'c3S', 'c3N'], go); onRadio('c3h', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: time to rise ───────── */
(() => {
  const cv = $('#c5Cv');
  const P = () => ({ T: num('c5T'), yeast: num('c5Y'), hyd: num('c5H'), target: num('c5M') });
  function sync() {
    const p = P(), r = M.rise(p);
    put('#c5To', u('c', p.T)); put('#c5Yo', u('pct', fmt(p.yeast, 1))); put('#c5Ho', u('pct', p.hyd)); put('#c5Mo', u('x', fmt(p.target, 1)));
    put('#c5Time', mins(r.t)); put('#c5Rate', u('rate', fmt(r.r, 2))); put('#c5Diss', u('ml', fmt(r.S, 0))); put('#c5Sug', u('g', fmt(r.sugarT, 2)));
    putHTML('#c5Say', t('ch5.say.' + (r.t > 180 ? 'slow' : r.t < 50 ? 'fast' : 'ok'), { t: mins(r.t), d: mins(r.S / r.r) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), r = M.rise(p), b = M.rise({ T: 26, yeast: 1, hyd: 65 });
    const end = Math.max(180, Math.min(1440, r.t * 1.15)) / 60, step = [0.5, 1, 2, 4].find(s => end / s <= 7) || 6;
    const rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch5.cv.now')], ['#7b8598', t('ch5.cv.ref')], [C.green, t('ch5.cv.target')]]);
    const f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, end, 1, 3);
    grid(c, f, Array.from({ length: Math.floor(end / step) + 1 }, (_, i) => i * step), [1, 1.5, 2, 2.5, 3]); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    const curve = q => { const a = []; for (let i = 0; i <= 240; i++) { const x = end * i / 240, y = q.mult(x * 60); if (y > 3) break; a.push([f.X(x), f.Y(y)]); } return a; };
    path(c, [[f.L, f.Y(p.target)], [f.R, f.Y(p.target)]], C.green, 1.5, [5, 5]); path(c, curve(b), '#7b8598', 1.8, [4, 4]); path(c, curve(r), C.gold);
    if (r.t / 60 <= end) dot(c, f.X(r.t / 60), f.Y(p.target), C.gold);
  } });
  onIn(['c5T', 'c5Y', 'c5H', 'c5M'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: water temperature ───────── */
(() => {
  function sync() {
    const g = num('c5wG'), fl = num('c5wF'), r = num('c5wR'), x = M.waterTemp({ target: g, flour: fl, room: r, friction: M.FRICTION[radio('c5wm')] });
    put('#c5wGo', u('c', fmt(g, 1))); put('#c5wFo', u('c', fl)); put('#c5wRo', u('c', r)); put('#c5wW', u('c', fmt(x, 0))); put('#c5wF2', u('f', fmt(M.C2F(x), 0)));
    putHTML('#c5wSay', t('ch5.w.say.' + (x > 50 ? 'hot' : x < 4 ? 'ice' : 'ok'), { w: fmt(x, 0) }));
  }
  onIn(['c5wG', 'c5wF', 'c5wR'], sync); onRadio('c5wm', sync); langHooks.push(sync); sync();
})();

/* ───────── ch6: sourdough yeast against lactic bacteria ───────── */
(() => {
  const cv = $('#c6Cv'), big = r => (r < 10 ? fmt(r, 1) : fmt(r, 0));
  function sync() {
    const T = num('c6T'), h = num('c6H'), s = M.sour({ T, h });
    put('#c6To', u('c', T)); put('#c6Ho', u('h', h)); put('#c6Ty', hrs(s.ty)); put('#c6Tl', hrs(s.tl)); put('#c6R', u('x', big(s.ratio)));
    putHTML('#c6Say', t('ch6.say.' + (T <= 12 ? 'cold' : s.y < 0.25 * s.l ? 'hot' : s.ratio < 4 ? 'even' : 'lab'), { t: T, h, ty: hrs(s.ty), r: big(s.ratio) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), T = num('c6T');
    const rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch6.cv.yeast')], [C.violet, t('ch6.cv.lab')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 4, 42, 0, 0.8);
    grid(c, f, [10, 20, 30, 40], [0, 0.2, 0.4, 0.6, 0.8]); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    path(c, [[f.X(T), f.T], [f.X(T), f.B]], C.mute, 1.4, [4, 4]);
    for (const [o, col] of [[M.SOUR.lab, C.violet], [M.SOUR.yeast, C.gold]]) { const a = []; for (let x = 4; x <= 42; x += 0.25) a.push([f.X(x), f.Y(M.grow(o, x))]); path(c, a, col); dot(c, f.X(T), f.Y(M.grow(o, T)), col); }
  } });
  onIn(['c6T', 'c6H'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: oven spring ───────── */
(() => {
  const cv = $('#c7Cv');
  const P = () => ({ T1: num('c7E'), gas: num('c7G'), T0: num('c7S') });
  function sync() {
    const p = P(), s = M.spring(p);
    put('#c7Eo', u('c', p.T1)); put('#c7Go', u('x', fmt(p.gas, 1))); put('#c7So', u('c', p.T0));
    put('#c7Gas', u('x', fmt(s.g.all, 1))); put('#c7Rise', u('pct', fmt(s.rise * 100, 0))); put('#c7V', u('pct', fmt(s.share.vap * 100, 0))); put('#c7C', u('pct', fmt(s.share.co2 * 100, 0)));
    putHTML('#c7Say', t('ch7.say.line', { e: p.T1, r: fmt(s.rise * 100, 0), v: fmt(s.share.vap * 100, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), top = M.spring(p).rise * 100, max = top > 150 ? 300 : top > 75 ? 150 : 75;
    const rows = legend(c, 14, w - 10, 14, [[C.red, t('ch7.cv.heat'), 1], [C.cyan, t('ch7.cv.vap'), 1], [C.violet, t('ch7.cv.co2'), 1], [C.green, t('ch7.cv.meas'), 1]]);
    const f = frame(w, h, [32 + rows * 18, 18, 42, 46], p.T0, 90, 0, max);
    const xs = []; for (let x = Math.ceil((p.T0 + 1) / 10) * 10; x <= 90; x += w < 420 ? 20 : 10) xs.push(x);
    const pts = []; for (let i = 0; i <= 80; i++) { const T1 = p.T0 + (p.T1 - p.T0) * i / 80, s = M.spring({ ...p, T1 }), k = 100 / s.loaf0; pts.push([f.X(T1), (s.heat - s.Vg0) * k, (s.vap - s.Vg0) * k, (s.all - s.Vg0) * k]); }
    const layer = (lo, hi, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(q[0], f.Y(hi(q))) : c.moveTo(q[0], f.Y(hi(q))))); [...pts].reverse().forEach(q => c.lineTo(q[0], f.Y(lo(q)))); c.closePath(); c.fill(); };
    layer(() => 0, q => q[1], C.red); layer(q => q[1], q => q[2], C.cyan); layer(q => q[2], q => q[3], C.violet);
    c.fillStyle = 'rgba(122,214,160,.35)'; c.fillRect(f.L, f.Y(31.5), f.R - f.L, f.Y(18.6) - f.Y(31.5));
    grid(c, f, xs, [0, 1, 2, 3].map(i => i * max / 3)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    path(c, [[f.X(p.T1), f.T], [f.X(p.T1), f.B]], C.ink, 1.2, [4, 4]); dot(c, f.X(p.T1), f.Y(top), C.gold);
  } });
  onIn(['c7E', 'c7G', 'c7S'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: oven or steamer ───────── */
(() => {
  const cv = $('#c9Cv'); let key = '', run = null;
  const P = () => ({ mode: radio('c9m'), D: num('c9D'), O: num('c9O'), m: num('c9M') });
  const get = p => { const k = [p.mode, p.D, p.O].join(); if (k !== key) { key = k; run = M.piece(p); } return run; };
  function sync() {
    const p = P(), r = get(p), core = r.at('core', p.m), oven = p.mode === 'oven', done = oven ? 91 : 90, at = r.reach(done);
    $('#c9O').disabled = !oven;
    put('#c9Do', u('cm', fmt(p.D, 1))); put('#c9Oo', oven ? u('c', p.O) : t('ch9.off')); put('#c9Mo', u('min', p.m));
    put('#c9Core', u('c', fmt(core, 0))); put('#c9Surf', u('c', fmt(r.at('surf', p.m), 0))); put('#c9Crust', u('mm', fmt(r.at('crust', p.m), 1))); put('#c9Loss', u('pct', fmt(r.at('loss', p.m) * 100, 0)));
    putHTML('#c9Say', t('ch9.say.' + (core < done ? 'raw' : !oven ? 'steam' : p.m > at * 2 ? 'over' : 'oven'), { m: p.m, c: fmt(core, 0), s: fmt(r.at('surf', p.m), 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), r = get(p), wide = w > 560, W = wide ? w / 2 : w, H = wide ? h : h / 2, prof = r.profile(p.m), Ro = p.D / 2;
    const f = frame(W, H, [36, 14, 42, 46], 0, Ro, 0, 250);
    const rs = []; for (let x = 0; x <= Ro + 1e-9; x += Ro > 4 ? 2 : 1) rs.push(x);
    const n = prof.T.length; prof.dry.forEach((d, i) => { if (d > 0) { c.fillStyle = `rgba(178,112,54,${0.15 + 0.6 * d})`; const a = Math.round(f.X(Ro * i / n)), b = Math.round(f.X(Ro * (i + 1) / n)); c.fillRect(a, f.T, b - a, f.B - f.T); } });
    grid(c, f, rs, [0, 50, 100, 150, 200, 250]); axes(c, f, t('ch9.cv.r'), t('ch9.cv.t'));
    c.textAlign = 'right'; c.fillStyle = '#e0a869'; if (p.mode === 'oven') c.fillText(t('ch9.cv.dry'), f.R, f.T - 14);
    path(c, [[f.L, f.Y(prof.T[0])], ...Array.from(prof.T, (v, i) => [f.X(Ro * (i + 0.5) / n), f.Y(v)]), [f.R, f.Y(prof.surf)]], C.red);
    const g = frame(W, H, [36, 14, 42, 46], 0, 60, 0, 100), ox = wide ? W : 0, oy = wide ? 0 : H; c.save(); c.translate(ox, oy);
    grid(c, g, [0, 20, 40, 60], [0, 25, 50, 75, 100]); axes(c, g, t('ch9.cv.min'), t('ch9.cv.core'));
    path(c, r.rec.filter(q => q.t <= 60).map(q => [g.X(q.t), g.Y(q.core)]), C.gold); path(c, [[g.X(p.m), g.T], [g.X(p.m), g.B]], C.mute, 1.3, [4, 4]); dot(c, g.X(p.m), g.Y(r.at('core', p.m)), C.gold); c.restore();
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c9D', 'c9O', 'c9M'], go);
  onRadio('c9m', () => { if (radio('c9m') === 'steam') { setv('c9D', 6); setv('c9M', 12); } else { setv('c9D', 10); setv('c9M', 30); } go(); });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
