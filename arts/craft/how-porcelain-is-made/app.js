/* How porcelain is made: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PorcelainModels;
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
function keyRows(c, x0, x1, y, items) { /* legend with dashes, so no line is told by its colour alone */
  let x = x0; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, dash] of items) { const w = c.measureText(label).width + 44; if (x + w > x1 && x > x0) { x = x0; y += 18; } path(c, [[x, y], [x + 24, y]], col, 2.4, dash); c.fillStyle = C.mute; c.fillText(label, x + 29, y); x += w; }
  return y + 18;
}
const DASH = [7, 5], DOT = [2, 4];
const DASHES = [null, DASH, DOT];
const go = (S, sync) => () => { sync(); S.dirty = true; };
const text = (c, s, x, y, col, align = 'left') => { c.font = FONT; c.fillStyle = col; c.textAlign = align; c.fillText(s, x, y); };
/* text on a patch of the background, so no line runs through the letters */
const tag = (c, s, x, y, col, align = 'left') => { c.font = FONT; const w = c.measureText(s).width, X = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x; c.fillStyle = C.bg; c.fillRect(X - 3, y - 8, w + 6, 16); text(c, s, x, y, col, align); };
const arrowH = (c, x0, x1, y, col) => { const d = Math.sign(x1 - x0) * 7; path(c, [[x0, y], [x1, y]], col, 2.4); path(c, [[x1 - d, y - 5], [x1, y], [x1 - d, y + 5]], col, 2.4); };

/* ───────── ch4: the kiln clock ───────── */
(() => {
  const cv = $('#c4Cv'), COL = { free: C.cyan, bound: C.cyan, quartz: C.ink, melt: C.gold, mullite: C.violet, shrink: C.green, bloat: C.red };
  const read = () => ({ T: num('c4T'), k: num('c4K') / 100, ...M.kiln(num('c4T'), num('c4K') / 100) });
  function sync() {
    const o = read(), g = fmt(o.gone, 1), l = fmt(100 - o.shrink, 1);
    put('#c4To', u('c', fmt(o.T))); put('#c4Ko', u('pct', fmt(100 * o.k))); put('#c4W', u('g', g)); put('#c4N', u('g', fmt(o.left, 1))); put('#c4L', u('mm', l)); put('#c4S', t('ch4.st.' + o.stage));
    putHTML('#c4Say', t('ch4.say.' + o.stage, { w: g, a: fmt(o.all, 1), l }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), row = 27, T0 = 8, f = { L: 40, R: w - 16, T: T0 + 7 * row + 24, B: h - 42, x0: 0, x1: 1450, y0: 80, y1: 100 };
    f.X = x => f.L + (f.R - f.L) * x / 1450; f.Y = y => f.B - (f.B - f.T) * (y - 80) / 20;
    path(c, [[f.X(o.T), T0], [f.X(o.T), f.B]], C.gold, 1.4, [4, 4]);
    M.BANDS.forEach(([k, a, b], i) => {
      const y = T0 + i * row, on = o.on.includes(k), x0 = f.X(a), x1 = Math.max(f.X(b), x0 + 4), s = t('ch4.cv.' + k);
      c.globalAlpha = on ? 1 : 0.4; c.fillStyle = COL[k]; c.fillRect(x0, y + 15, x1 - x0, 7); c.globalAlpha = 1;
      const right = x0 + c.measureText(s).width > f.R; tag(c, s, right ? f.R : x0, y + 7, on ? C.ink : C.mute, right ? 'right' : 'left');
    });
    tag(c, t('ch4.cv.len'), f.L, f.T - 13, C.green);
    grid(c, f, [0, 500, 1000, 1400], [80, 90, 100]); axes(c, f, t('ch4.cv.x'));
    const P = []; for (let T = 20; T <= 1450; T += 10) P.push([f.X(T), f.Y(100 - M.lerp(M.SHRINK, T))]); path(c, P, C.green, 2.4);
    dot(c, f.X(o.T), f.Y(100 - o.shrink), C.gold);
  } });
  onIn(['c4T', 'c4K'], go(S, sync)); langHooks.push(sync); sync();
})();

/* ───────── ch6: shrinking to fit ───────── */
(() => {
  const cv = $('#c6Cv');
  const read = () => { const w = radio('c6w'), s = num('c6S'), [a, th] = M.WARE[w] || [s, s], d = num('c6D'), r = M.shrink(a, th); return { w, a, th, d, make: r.make(d), lost: r.lost }; };
  function sync() {
    const o = read(), v = { a: fmt(o.a, 1), t: fmt(o.th, 1), v: fmt(o.lost), d: fmt(o.d), m: fmt(o.make, 1), w: t('ch6.w.' + o.w) };
    document.getElementById('c6S').disabled = o.w !== 'equal'; put('#c6So', o.w === 'equal' ? u('pct', fmt(o.a, 1)) : '–'); put('#c6Do', u('cm', v.d));
    put('#c6M', u('cm', v.m)); put('#c6A', u('pct', v.a)); put('#c6T', u('pct', v.t)); put('#c6V', u('pct', v.v));
    putHTML('#c6Say', t('ch6.say.' + (o.w !== 'equal' ? 'ware' : o.a ? 'equal' : 'zero'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), full = (w - 40) / 46, W0 = o.make * full, W1 = o.d * full, H0 = 26, H1 = H0 * (1 - o.th / 100), base = h - 46, cx = w / 2;
    const plate = (W, th) => { const p = [], lip = 0.24 * W, rise = 0.12 * W; p.push([cx - W / 2, base - th - rise], [cx - W / 2 + lip, base - th], [cx + W / 2 - lip, base - th], [cx + W / 2, base - th - rise], [cx + W / 2 - 3, base - rise + 4], [cx + W / 2 - lip + 6, base], [cx - W / 2 + lip - 6, base], [cx - W / 2 + 3, base - rise + 4], [cx - W / 2, base - th - rise]); return p; };
    const y = keyRows(c, 14, w - 10, 16, [[C.mute, t('ch6.cv.before'), DASH], [C.gold, t('ch6.cv.after')]]); text(c, t('ch6.cv.side'), 14, y, C.mute);
    const P = plate(W1, H1); c.beginPath(); P.forEach(([x, q], i) => (i ? c.lineTo(x, q) : c.moveTo(x, q))); c.fillStyle = 'rgba(236,233,225,.85)'; c.fill(); path(c, P, C.gold, 2); path(c, plate(W0, H0), C.mute, 1.8, DASH);
    text(c, u('cm', fmt(o.d)), cx, h - 30, C.gold, 'center'); text(c, u('cm', fmt(o.make, 1)), cx, h - 12, C.mute, 'center');
  } });
  const f = go(S, sync); onIn(['c6S', 'c6D'], f); onRadio('c6w', f); langHooks.push(sync); sync();
})();

/* ───────── ch7: light through a wall ───────── */
(() => {
  const cv = $('#c7Cv'), COL = { a: C.gold, b: C.cyan, c: C.red }, ALL = ['a', 'b', 'c'];
  const read = () => { const b = radio('c7b'), d = num('c7D'); return { b, d, T: M.light(b, d), h: M.halving(b) }; };
  function sync() {
    const o = read(), v = { d: fmt(o.d, 2), t: fmt(o.T, 1), h: fmt(o.h, 2) };
    put('#c7Do', u('mm', v.d)); put('#c7T', u('pct', v.t)); put('#c7H', u('mm', v.h)); put('#c7M', M.BODY[o.b].mix.join(' / ')); putHTML('#c7Say', t('ch7.say.' + o.b, v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), tint = { a: [255, 236, 196], b: [255, 244, 222], c: [255, 206, 160] }[o.b], k = Math.pow(o.T / 40, 0.6);
    c.fillStyle = `rgb(${tint.map(v => Math.round(18 + (v - 18) * k)).join()})`; c.fillRect(14, 10, w - 28, 54); c.strokeStyle = C.mute; c.lineWidth = 1; c.strokeRect(14.5, 10.5, w - 29, 53);
    const y = keyRows(c, 14, w - 10, 84, ALL.map((b, i) => [COL[b], t('ch7.b.' + b), DASHES[i]])), f = frame(w, h, [y + 24, 18, 42, 44], 0.6, 2.1, 0, 40);
    grid(c, f, [0.7, 1, 1.5, 2], [0, 10, 20, 30, 40]); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    ALL.forEach((b, i) => { const P = []; for (let d = 0.7; d <= 2.001; d += 0.05) P.push([f.X(d), f.Y(M.light(b, d))]); path(c, P, COL[b], b === o.b ? 3.2 : 1.8, DASHES[i]); });
    dot(c, f.X(o.d), f.Y(o.T), C.ink);
  } });
  const f = go(S, sync); onIn(['c7D'], f); onRadio('c7b', f); langHooks.push(sync); sync();
})();

/* ───────── ch8: glaze and body ───────── */
(() => {
  const cv = $('#c8Cv');
  const read = () => { const b = num('c8B'), g = num('c8G'), l = num('c8L'), r = M.glaze(b, g); return { b, g, l, s: r.stress, mm: Math.abs(r.miss) * 1000, k: M.glazeSays(r.stress, l) }; };
  function sync() {
    const o = read(), s = fmt(Math.abs(o.s));
    put('#c8Bo', fmt(o.b, 1)); put('#c8Go', fmt(o.g, 1)); put('#c8Lo', u('mpa', fmt(o.l))); put('#c8S', u('mpa', s) + (o.k === 'even' ? '' : ' · ' + t(o.s > 0 ? 'ch8.cv.pull' : 'ch8.cv.press'))); put('#c8M', u('mm', fmt(o.mm, 2))); put('#c8R', t('ch8.r.' + o.k));
    putHTML('#c8Say', t('ch8.say.' + o.k, { s, l: fmt(o.l) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), x0 = 26, x1 = w - 26, y = 46, gh = 26, bh = Math.max(70, h - 196), pull = o.s > 0, col = o.k === 'even' ? C.mute : o.k === 'craze' || o.k === 'hard' ? C.red : pull ? C.gold : C.green;
    c.fillStyle = '#c9b79a'; c.fillRect(x0, y + gh, x1 - x0, bh); c.fillStyle = '#3d7288'; c.fillRect(x0, y, x1 - x0, gh); c.fillRect(x0, y + gh + bh, x1 - x0, gh);
    if (o.k === 'craze') { const n = Math.min(24, 4 + Math.floor((o.s - o.l) / 14)); for (let i = 0; i < n; i++) for (const Y of [y, y + gh + bh]) { const X = x0 + (x1 - x0) * (i + 0.5) / n + 5 * Math.sin(i * 7.3); path(c, [[X, Y], [X + 2, Y + 9], [X - 2, Y + 18], [X + 1, Y + gh]], C.bg, 2.6); } }
    text(c, t('ch8.cv.body'), w / 2, y + gh + bh / 2, '#14161c', 'center'); if (o.k !== 'craze') text(c, t('ch8.cv.glaze'), w / 2, y + gh / 2, C.ink, 'center');
    if (o.k !== 'even') { const L = 24 + Math.min(60, Math.abs(o.s) / 4), m = w / 2; if (pull) { arrowH(c, m - 14, m - 14 - L, 26, col); arrowH(c, m + 14, m + 14 + L, 26, col); } else { arrowH(c, m - 14 - L, m - 14, 26, col); arrowH(c, m + 14 + L, m + 14, 26, col); } }
    const Y = h - 46, X = s => x0 + (x1 - x0) * (M.clamp(s, -360, 360) + 360) / 720; c.fillStyle = 'rgba(122,214,160,.35)'; c.fillRect(X(-150), Y - 5, X(0) - X(-150), 10); c.fillStyle = 'rgba(240,122,109,.35)'; c.fillRect(X(o.l), Y - 5, x1 - X(o.l), 10);
    path(c, [[x0, Y], [x1, Y]], C.mute, 1.4); path(c, [[X(o.l), Y - 12], [X(o.l), Y + 8]], C.red, 2); text(c, t('ch8.cv.limit'), X(o.l) + 4, Y - 22, C.red);
    text(c, t('ch8.cv.press'), x0, Y + 26, C.mute); text(c, t('ch8.cv.pull'), x1, Y + 26, C.mute, 'right'); text(c, '0', X(0), Y + 26, C.mute, 'center'); dot(c, X(o.s), Y, C.ink);
  } });
  onIn(['c8B', 'c8G', 'c8L'], go(S, sync)); langHooks.push(sync); sync();
})();

/* ───────── ch9: the air in the kiln ───────── */
(() => {
  const cv = $('#c9Cv');
  const PAINT = { 'ox.low': '#e8e4d8', 'ox.mid': '#c9a44a', 'ox.more': '#a8672a', 'ox.high': '#1d1715', 'red.low': '#b9d3d8', 'red.mid': '#7fa99a', 'red.more': '#6d7a4c', 'red.high': '#1a1b1a', 'ox.copper': '#3f9a80', 'red.copper': '#a3242a', cobalt: '#2c4fb0', mid: '#5b6070' };
  const read = () => { const m = radio('c9m'), i = radio('c9i'), T = num('c9T'), a = num('c9A'), o = M.air(m, T, a), g = a <= 2 ? 'ox' : a >= 5 ? 'red' : 'mid', high = m === 'iron' && i === 'high', key = m === 'cobalt' ? 'cobalt' : high ? (g === 'red' ? 'red.high' : 'ox.high') : g === 'mid' ? 'mid' : g + '.' + (m === 'iron' ? i : 'copper'); return { m, T, a, o, key, say: m === 'cobalt' ? 'cobalt' : high ? 'high' : g }; };
  function sync() {
    const r = read(); $$('input[name="c9i"]').forEach(e => { e.disabled = r.m !== 'iron'; e.closest('label').classList.toggle('off', r.m !== 'iron'); });
    put('#c9To', u('c', fmt(r.T))); put('#c9Ao', t('ch9.g.' + r.a)); const p = Math.pow(10, r.o.p), e = Math.floor(r.o.p);
    putHTML('#c9P', p >= 0.001 ? fmt(p, p < 0.01 ? 3 : 2) : `${fmt(p / Math.pow(10, e), 1)} × 10<sup>${fmt(e)}</sup>`); put('#c9F', t('ch9.f.' + r.o.form)); put('#c9C', t('ch9.c.' + r.key));
    putHTML('#c9Say', t('ch9.say.' + r.say, { m: t('ch9.m.' + r.m), c: t('ch9.c.' + r.key) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = read(); c.fillStyle = PAINT[r.key]; c.fillRect(14, 10, w - 28, 46); c.strokeStyle = C.mute; c.lineWidth = 1; c.strokeRect(14.5, 10.5, w - 29, 45);
    const f = frame(w, h, [96, 18, 42, 44], 1000, 1350, -15, 3), line = (b, col, dash) => { const P = []; for (let T = 1000; T <= 1350; T += 10) { const v = b(T + 273.15); if (v <= 0.6) P.push([f.X(T), f.Y(v)]); } path(c, P, col, 2.4, dash); };
    grid(c, f, [1000, 1100, 1200, 1300], [-15, -10, -5, 0], String, v => fmt(v)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    const lab = (k, v, end) => tag(c, t('ch9.cv.' + k), end ? f.R - 4 : f.L + 8, f.Y(v), C.ink, end ? 'right' : 'left');
    if (r.m === 'iron') { line(M.border.iron, C.gold); lab('fe3', 1.8); lab('fe2', -14.2, 1); }
    if (r.m === 'copper') { line(M.border.copper1, C.gold); line(M.border.copper2, C.red, DASH); lab('cu1', -2.9); lab('cu0', -14.2, 1); lab('cu2', 1.8); }
    if (r.m === 'cobalt') lab('co2', 1.8);
    dot(c, f.X(r.T), f.Y(r.o.p), C.cyan); c.strokeStyle = C.ink; c.lineWidth = 1.5; c.beginPath(); c.arc(f.X(r.T), f.Y(r.o.p), 7, 0, 7); c.stroke();
  } });
  const f = go(S, sync); onIn(['c9T', 'c9A'], f); onRadio('c9m', f); onRadio('c9i', f); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
