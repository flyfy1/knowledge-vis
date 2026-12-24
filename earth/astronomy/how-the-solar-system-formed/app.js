/* How the solar system formed: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SolarModels;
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
function loop(now) {
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
function ticks(max, n) { const raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12); const out = []; for (let v = 0; v <= max * 1.0001; v += s) out.push(v); return out; }
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const LG = Math.log10;
function logAxis(a, b) { const o = []; for (let k = Math.ceil(a); k <= Math.floor(b); k++) o.push(k); return o; }
const sig = x => (x >= 100 ? fmt(Number(x.toPrecision(3)), 0) : x >= 10 ? fmt(x, 0) : x >= 1 ? fmt(x, 1) : x >= 0.1 ? fmt(x, 2) : fmt(x, 3));
/* a stretch of time given in millions of years, in the units each language counts with */
const r2 = x => fmt(Number(x.toPrecision(2)), Math.max(0, 1 - Math.floor(Math.log10(x) + 1e-9))).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
const age = myr => { if (!(myr > 0)) return u('small', 0); const zh = effLang() === 'zh', big = zh ? 100 : 1000, mid = zh ? 0.01 : 1; myr *= 1 + 1e-9; return myr >= big ? u('big', r2(myr / big)) : myr >= mid ? u('mid', r2(myr / mid)) : u('small', r2(myr * 1e6)); };

const size = m => (m < 1e-3 ? u('um', r2(m * 1e6)) : m < 1e-2 ? u('mm', r2(m * 1e3)) : m < 1 ? u('cm', r2(m * 100)) : m < 1000 ? u('m', r2(m)) : u('km', r2(m / 1000)));
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', pow10 = k => '10' + String(k).split('').map(d => SUP[+d]).join('');
const giga = T => u('ga', effLang() === 'zh' ? fmt(T / 1e8, 1) : fmt(T / 1e9, 2));
const hline = (c, f, y, col) => { c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.font = FONT; c.textAlign = al || 'left'; c.fillText(s, x, y); };

/* ───────── ch2: a spinning cloud falls in ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  let R = null, q = null;
  function sync() {
    const b = num('c2B'), s = num('c2S'); R = M.cloud({ beta: b }); q = R.at(s); const flat = s >= 1;
    put('#c2Bo', fmt(b * 100, 1) + '%'); put('#c2So', age(q.t * R.tff / 1e6)); put('#c2T', age(q.t * R.tff / 1e6));
    put('#c2W', b > 0 ? u('x', sig(1 / (q.a * q.a))) : '—'); put('#c2F', fmt(q.c / q.a * 100, 0) + '%'); put('#c2E', u('au', fmt(R.edge, 0)));
    putHTML('#c2Say', t('ch2.say.' + (b === 0 ? 'none' : flat ? 'flat' : 'go'), { f: fmt(q.c / q.a * 100, 0), a: fmt(q.a * 100, 0) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w > 560, bw = wide ? w * 0.38 : w, bh = wide ? h : h * 0.44, cx = bw / 2, cy = bh / 2, r0 = Math.min(bw, bh) * 0.42;
      c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([4, 4]); c.beginPath(); c.arc(cx, cy, r0, 0, 7); c.moveTo(cx, cy - r0 - 6); c.lineTo(cx, cy + r0 + 6); c.stroke(); c.setLineDash([]);
      const a = Math.max(2, r0 * q.a), b = Math.max(1.5, r0 * q.c); c.fillStyle = `rgba(179,157,251,${M.clamp(0.22 / Math.pow(q.a, 0.8), 0.22, 0.9)})`; c.strokeStyle = C.violet; c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx, cy, a, b, 0, 0, 7); c.fill(); c.stroke();
      if (q.a < 0.6) dot(c, cx, cy, Math.min(6, 2 / q.a), C.gold);
      const f = wide ? frame(w, h, [30, 16, 42, bw + 44], 0, 1.15, 0, 1.2) : frame(w, h, [bh + 28, 14, 42, 40], 0, 1.15, 0, 1.2);
      grid(c, f, [0, 0.25, 0.5, 0.75, 1], [0, 0.5, 1], v => fmt(v, v % 0.5 ? 2 : 1), v => fmt(v, 1)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      curve(c, f, R.track.map(p => [p.t, p.a]), C.gold, 2.6); curve(c, f, R.track.map(p => [p.t, p.c]), C.cyan, 2.6, [7, 4]);
      dot(c, f.X(q.t), f.Y(q.a), 5, C.gold); dot(c, f.X(q.t), f.Y(q.c), 5, C.cyan);
      legend(c, { L: f.L - 4, R: wide ? f.R : f.L + 110, T: f.Y(0) - (wide ? 60 : 46) }, [[C.gold, t('ch2.cv.a')], [C.cyan, t('ch2.cv.c')]]);
    }
  });
  onIn(['c2B', 'c2S'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch3: what is solid where ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const read = () => ({ r: Math.pow(10, num('c3R')), mdot: Math.pow(10, num('c3M')), L: Math.pow(10, num('c3L')) });
  const au = r => u('au', r >= 9.95 ? fmt(r, 0) : fmt(r, r >= 1 ? 1 : 2));
  function sync() {
    const p = read(), T = M.discT(p.r, p), k = M.solidShare(T);
    put('#c3Ro', au(p.r)); put('#c3Mo', u('mdot', age(1 / p.mdot / 1e6))); put('#c3Lo', u('sun', r2(p.L)));
    put('#c3T', u('k', fmt(T, 0))); put('#c3K', u('kg', fmt(k * 10, 1))); put('#c3S', au(M.lineAt(M.LINE.water, p))); put('#c3Q', au(M.lineAt(M.LINE.rock, p)));
    putHTML('#c3Say', t('ch3.say.' + (k === 0 ? 'gas' : k < 0.6 ? 'rock' : 'ice')));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p = read(), f = frame(w, h, [30, 14, 42, 50], -1.3, 2, 1, 4), T = M.discT(p.r, p);
      const ri = LG(M.lineAt(M.LINE.water, p)), rr = Math.max(f.x0, LG(M.lineAt(M.LINE.rock, p)));
      const zone = (a, b, col) => { if (b > a) { c.fillStyle = col; c.fillRect(f.X(a), f.T, f.X(b) - f.X(a), f.B - f.T); } };
      zone(rr, Math.min(ri, f.x1), 'rgba(233,185,73,.10)'); zone(ri, f.x1, 'rgba(99,199,230,.14)');
      grid(c, f, [-1, 0, 1], [1, 2, 3], v => fmt(Math.pow(10, v), v < 0 ? 1 : 0), v => fmt(Math.pow(10, v), 0)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      hline(c, f, LG(M.LINE.rock), C.gold); hline(c, f, LG(M.LINE.water), C.cyan);
      const pts = []; for (let x = f.x0; x <= f.x1; x += 0.03) pts.push([x, LG(M.discT(Math.pow(10, x), p))]); curve(c, f, pts, C.ink, 2.8);
      const X = f.X(LG(p.r)); c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(X, f.B); c.lineTo(X, f.Y(LG(T))); c.stroke(); dot(c, X, f.Y(LG(T)), 6, C.red);
      label(c, t('ch3.cv.rock'), f.R - 4, f.Y(LG(M.LINE.rock)) - 9, C.gold, 'right'); label(c, t('ch3.cv.ice'), f.L + 6, f.Y(LG(M.LINE.water)) + 10, C.cyan);
      legend(c, { L: f.R - c.measureText(t('ch3.cv.t')).width - 34, R: f.R + 9, T: f.T }, [[C.ink, t('ch3.cv.t')]]);
    }
  });
  onIn(['c3R', 'c3M', 'c3L'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: the headwind ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const read = () => ({ s: Math.pow(10, num('c4S')), r: num('c4R'), e: num('c4E') });
  const speed = v => (v >= 1 ? u('ms', sig(v)) : v >= 1e-4 ? u('cms', sig(v * 100)) : t('u.slow'));
  function sync() {
    const p = read(), d = M.drift(p.s, p.r, p.e), y = M.fall(p.s, p.r, p.e);
    put('#c4So', size(p.s)); put('#c4Ro', u('au', p.r)); put('#c4Eo', String(p.e)); put('#c4W', u('ms', fmt(d.wind, 0))); put('#c4V', speed(d.v)); put('#c4T', age(y / 1e6));
    putHTML('#c4Say', t('ch4.say.' + (y > M.LIFE ? (d.St < 1 ? 'dust' : 'safe') : y < 1e4 ? 'dive' : 'slow')));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p = read(), f = frame(w, h, [30, 16, 42, 44], -6, 5, 1, 11);
      grid(c, f, [-6, -3, 0, 3], [2, 4, 6, 8, 10], v => size(Math.pow(10, v)), pow10); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      const pts = e => { const o = []; for (let k = -60; k <= 50; k++) o.push([k / 10, LG(M.fall(Math.pow(10, k / 10), p.r, e))]); return o; };
      hline(c, f, LG(M.LIFE), C.red); label(c, t('ch4.cv.life'), f.R - 4, f.Y(LG(M.LIFE)) + 11, C.red, 'right');
      curve(c, f, pts(0), p.e ? C.mute : C.gold, p.e ? 1.8 : 2.8, p.e ? [6, 5] : null); if (p.e) curve(c, f, pts(p.e), C.cyan, 2.8);
      dot(c, f.X(LG(p.s)), M.clamp(f.Y(LG(M.fall(p.s, p.r, p.e))), f.T, f.B), 6, C.ink);
      legend(c, { L: f.L + (f.R - f.L) * 0.3, R: f.R, T: f.T }, p.e ? [[C.mute, t('ch4.cv.me')], [C.cyan, t('ch4.cv.crowd')]] : [[C.gold, t('ch4.cv.me')]]);
    }
  });
  onIn(['c4S', 'c4R', 'c4E'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: ten solar systems from the same material ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let R = null, seed = 1, key = ''; const real = M.PLANETS.slice(0, 4).map(p => ({ m: p.m / 5.97, a: p.d / 149.6 }));
  function sync() {
    const k = num('c5S'), e = num('c5E'), id = [k, e, seed].join(); if (id !== key) { R = M.many({ sig: 10 * k, stir: e, seed }, 100); key = id; }
    put('#c5So', u('x', fmt(k, 1))); put('#c5Eo', fmt(e, 2)); put('#c5N', fmt(R.n, 1)); put('#c5M1', u('me', fmt(R.m1, 1))); put('#c5M2', u('me', fmt(R.m2, 1))); put('#c5C', fmt(R.runs[0].start.length - R.n, 1));
    putHTML('#c5Say', t('ch5.say.' + (e > 0.24 ? 'few' : e < 0.15 ? 'many' : 'mid')));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [12, 12, 42, 52], 0.25, 1.85, 0, 12), Y = i => f.T + (f.B - f.T) * (i + 0.5) / 12;
      c.fillStyle = 'rgba(99,199,230,.08)'; c.fillRect(f.L, f.T, f.R - f.L, (f.B - f.T) / 12); c.fillStyle = 'rgba(233,185,73,.10)'; c.fillRect(f.L, f.T + (f.B - f.T) * 11 / 12, f.R - f.L, (f.B - f.T) / 12);
      grid(c, f, [0.5, 1, 1.5], [], v => fmt(v, 1), String); axes(c, f, t('ch5.cv.x'));
      const row = (i, ps, col) => ps.forEach(q => dot(c, f.X(q.a), Y(i), Math.max(1.5, 8.5 * Math.cbrt(q.m)), col));
      row(0, R.runs[0].start, C.cyan); for (let i = 0; i < 10; i++) row(i + 1, R.runs[i].planets, '#c9cdd8'); row(11, real, C.gold);
      label(c, t('ch5.cv.start'), f.L - 8, Y(0), C.cyan, 'right'); label(c, t('ch5.cv.real'), f.L - 8, Y(11), C.gold, 'right');
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5S', 'c5E'], go); $('#c5Again').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: Neptune pushes Pluto outwards ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  let K = null;
  const read = () => { const a = num('c6A'); return { a, now: a + (M.NEP - a) * num('c6S') }; };
  function sync() {
    const p = read(), done = num('c6S') >= 1; K = M.capture(p.a, p.now);
    put('#c6Ao', u('au', fmt(p.a, 1))); put('#c6So', u('au', fmt(p.now, 1))); put('#c6E', fmt(K.e, 3)); put('#c6P', u('au', fmt(K.a0, 1))); put('#c6Q', u('au', fmt(K.near, 1)));
    const d = K.e - M.PLUTO.e; putHTML('#c6Say', t('ch6.say.' + (!done ? 'way' : Math.abs(d) < 0.006 ? 'hit' : d < 0 ? 'low' : 'high'), { d: fmt(M.NEP - p.a, 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p = read(), wide = w > 560, bw = wide ? w * 0.44 : w, top = wide ? 30 : 24, bh = wide ? h : h * 0.54;
      const cx = bw / 2, cy = top + (bh - top) / 2, s = Math.min(bw, bh - top) / 2 / 52;
      legend(c, { L: 2, R: bw, T: 2 }, [[C.cyan, t('ch6.cv.nep')], [C.gold, t('ch6.cv.plu')]]);
      dot(c, cx, cy, 4, C.gold); c.lineWidth = 2; c.strokeStyle = C.cyan; c.beginPath(); c.arc(cx, cy, p.now * s, 0, 7); c.stroke();
      c.strokeStyle = C.dimfill; c.lineWidth = 1.2; c.setLineDash([3, 4]); c.beginPath(); c.arc(cx, cy, p.a * s, 0, 7); c.stroke(); c.setLineDash([]);
      c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.ellipse(cx + K.a * K.e * s, cy, K.a * s, K.a * Math.sqrt(1 - K.e * K.e) * s, 0, 0, 7); c.stroke();
      const f = wide ? frame(w, h, [34, 16, 42, bw + 48], 20, 31, 0, 0.4) : frame(w, h, [bh + 26, 14, 42, 40], 20, 31, 0, 0.4);
      grid(c, f, [20, 25, 30], [0, 0.1, 0.2, 0.3], v => fmt(v, 0), v => fmt(v, 1)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      hline(c, f, M.PLUTO.e, C.red); label(c, t('ch6.cv.now'), f.L + 6, f.Y(M.PLUTO.e) - 9, C.red);
      const pts = []; for (let i = 0; i <= 60; i++) { const a = p.a + (M.NEP - p.a) * i / 60; pts.push([a, M.capture(p.a, a).e]); } curve(c, f, pts, C.gold, 2.6); dot(c, f.X(p.now), f.Y(K.e), 5.5, C.ink);
    }
  });
  onIn(['c6A', 'c6S'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch8: Patterson's isochron ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  let N = null; const H = () => ((radio('c8h') || 'now') === 'now' ? M.HALF : M.HALF56), left = (T, half) => fmt(Math.pow(2, -T / half) * 100, 1) + '%';
  function sync() {
    const T = num('c8T') * 1e9, h = H(); N = M.line(T, h);
    put('#c8To', giga(T)); put('#c8S', fmt(N.b, 3)); put('#c8M', fmt(N.miss, 2)); put('#c8A', left(T, h.u235)); put('#c8B', left(T, h.u238));
    putHTML('#c8Say', t('ch8.say.' + (N.miss < 0.3 ? 'fit' : N.b < M.fit.b ? 'young' : 'old')));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 42, 42], 0, 56, 0, 42);
      grid(c, f, [0, 10, 20, 30, 40, 50], [0, 10, 20, 30, 40], v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      curve(c, f, [[0, N.a], [56, N.a + 56 * N.b]], N.miss < 0.3 ? C.green : C.gold, 2.4);
      for (const p of M.LEAD) dot(c, f.X(p.x), f.Y(p.y), 5, C.cyan);
      label(c, t('ch8.cv.nuevo'), f.X(50.28) + 4, f.Y(34.86) + 20, C.ink, 'right'); label(c, t('ch8.cv.stone'), f.X(19.4) + 9, f.Y(15.8) + 10, C.ink); label(c, t('ch8.cv.iron'), f.X(9.5) + 9, f.Y(10.36) + 12, C.ink);
    }
  });
  onIn(['c8T'], () => { sync(); S.dirty = true; }); onRadio('c8h', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
