/* Why chocolate turns white: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ChocModels;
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
const GREY = '#7b8598';

const pct = (x, d = 0) => u('pct', fmt(x, d));
const list = a => (a.length ? a.join(effLang() === 'zh' ? '、' : ', ') : t('u.none'));
const wire = (ids, radios, sync, S) => { const go = () => { sync(); S.dirty = true; }; onIn(ids, go); radios.forEach(n => onRadio(n, go)); langHooks.push(sync); sync(); };
/* plots share these margins; the legend may take a second row on a phone */
const plot = (cv, items, x0, x1, y0, y1) => { const { c, w, h } = fit(cv), rows = legend(c, 14, w - 10, 14, items); return { c, w, h, f: frame(w, h, [32 + rows * 18, 18, 42, 46], x0, x1, y0, y1) }; };
const range = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));

/* ───────── ch3: which forms are still solid ───────── */
(() => {
  const cv = $('#c3Cv'), cur = () => { const T = num('c3T'), set = radio('c3s'), other = set === 'wille' ? 'lovegren' : 'wille'; return { T, set, s: M.solid(set, T), o: M.solid(other, T) }; };
  function sync() {
    const d = cur(), n = d.s.length, melted = M.NAMES.filter(x => !d.s.includes(x));
    put('#c3To', u('c', fmt(d.T, 1))); put('#c3S', list(d.s)); put('#c3M', list(melted)); put('#c3O', list(d.o));
    putHTML('#c3Say', t('ch3.say.' + (n !== d.o.length ? 'differ' : n === 6 ? 'all' : n === 0 ? 'none' : 'same'), { t: fmt(d.T, 1), s: list(d.s), o: list(d.o) }));
  }
  const S = reg(cv, { draw() {
    const d = cur(), { c, f } = plot(cv, [[C.gold, t('ch3.cv.solid'), 1], [C.dimfill, t('ch3.cv.melted'), 1], [C.cyan, t('ch3.cv.now')]], 0.4, 6.6, 8, 42);
    grid(c, f, [], [10, 20, 30, 40]); axes(c, f, '', t('ch3.cv.y'));
    const half = (f.X(1) - f.X(0)) * 0.3;
    M.MELT[d.set].forEach((m, i) => { const x = f.X(i + 1), ok = m > d.T; c.fillStyle = ok ? C.gold : C.dimfill; c.fillRect(x - half, f.Y(m), 2 * half, f.B - f.Y(m)); c.textAlign = 'center'; c.fillStyle = ok ? C.gold : C.mute; c.fillText(M.NAMES[i], x, f.B + 13); });
    path(c, [[f.L, f.Y(d.T)], [f.R, f.Y(d.T)]], C.cyan, 2);
  } });
  wire(['c3T'], ['c3s'], sync, S);
})();

/* ───────── ch4: a tempering path ───────── */
(() => {
  const cv = $('#c4Cv'), cur = () => M.temper({ hot: num('c4H'), cool: num('c4C'), work: num('c4W') });
  function sync() {
    const r = cur(), e = r.last, P = x => fmt(x * 100, 1);
    put('#c4Ho', u('c', num('c4H'))); put('#c4Co', u('c', fmt(num('c4C'), 1))); put('#c4Wo', u('c', fmt(num('c4W'), 1)));
    put('#c4V', u('pct', P(e.v))); put('#c4I', u('pct', P(e.iv))); put('#c4L', u('pct', P(e.liquid)));
    putHTML('#c4Say', t('ch4.say.' + r.kind, { v: P(e.v), i: P(e.iv), s: P(r.most), m: fmt(M.TM5, 1), o: P(r.hotEnd.v) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = cur(), rows = legend(c, 14, w - 10, 14, [[C.cyan, t('ch4.cv.t')], [C.gold, t('ch4.cv.v')], [C.red, t('ch4.cv.i')], ['rgba(122,214,160,.35)', t('ch4.cv.band'), 1]]);
    const top = 32 + rows * 18, mid = top + (h - top - 42) * 0.42, a = frame(w, mid, [top, 18, 0, 46], 0, 30, 15, 62), b = frame(w, h, [mid + 34, 18, 42, 46], 0, 30, 0, 12);
    grid(c, a, [], [20, 40, 60]); axes(c, a, '', t('ch4.cv.y'));
    path(c, r.pts.map(q => [a.X(q.t), a.Y(q.T)]), C.cyan, 2.2, [6, 4]);
    c.fillStyle = 'rgba(122,214,160,.16)'; c.fillRect(b.L, b.Y(5), b.R - b.L, b.Y(2) - b.Y(5));
    grid(c, b, [0, 10, 20, 30], [0, 4, 8, 12]); axes(c, b, t('ch4.cv.x'), t('ch4.cv.y2'));
    c.save(); c.beginPath(); c.rect(b.L, b.T - 2, b.R - b.L, b.B - b.T + 4); c.clip();
    path(c, r.pts.map(q => [b.X(q.t), b.Y(q.iv * 100)]), C.red); path(c, r.pts.map(q => [b.X(q.t), b.Y(q.v * 100)]), C.gold); c.restore();
  } });
  wire(['c4H', 'c4C', 'c4W'], [], sync, S);
})();

/* ───────── ch5: seeds ───────── */
(() => {
  const cv = $('#c5Cv'), cur = () => M.seeding({ share: num('c5S'), size: num('c5Z') });
  function sync() {
    const s = num('c5S'), q = cur(), h = q.reach();
    put('#c5So', pct(s, 1)); put('#c5Zo', u('um', num('c5Z')));
    put('#c5H', u('min', fmt(h))); put('#c5N', u('min', fmt(q.reach(0.9)))); put('#c5G', s ? u('um', fmt(q.gap)) : t('u.none')); put('#c5F', pct(Math.floor(q.fromSeeds() * 100)));
    putHTML('#c5Say', t('ch5.say.' + (s === 0 ? 'none' : h > 45 ? 'slow' : 'fast'), { h: fmt(h), f: Math.floor(q.fromSeeds() * 100) }));
  }
  const S = reg(cv, { draw() {
    const q = cur(), { c, f } = plot(cv, [[C.gold, t('ch5.cv.now')], [GREY, t('ch5.cv.ref')]], 0, 400, 0, 100);
    grid(c, f, [0, 100, 200, 300, 400], [0, 25, 50, 75, 100]); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    const line = m => range(0, 400, 200, x => [f.X(x), f.Y(m.set(x) * 100)]);
    path(c, line(M.seeding({ share: 0 })), GREY, 1.8, [4, 4]); path(c, line(q), C.gold); dot(c, f.X(q.reach()), f.Y(50), C.gold);
  } });
  wire(['c5S', 'c5Z'], [], sync, S);
})();

/* ───────── ch7: how much fat is liquid when warm ───────── */
(() => {
  const cv = $('#c7Cv'), cur = () => M.swing({ low: num('c7L'), high: num('c7H') });
  function sync() {
    if (num('c7H') < num('c7L')) document.getElementById('c7H').value = num('c7L');       // the warmest cannot be below the coolest
    const s = cur();
    put('#c7Lo', u('c', s.low)); put('#c7Ho', u('c', s.high));
    put('#c7A', pct(s.a)); put('#c7B', pct(s.b)); put('#c7M', pct(s.melted));
    putHTML('#c7Say', t('ch7.say.' + s.kind, { m: fmt(s.melted), b: fmt(s.b) }));
  }
  const S = reg(cv, { draw() {
    const s = cur(), { c, f } = plot(cv, [[C.gold, t('ch7.cv.curve')], [C.red, t('ch7.cv.gap')]], 5, 40, 0, 100);
    grid(c, f, [10, 20, 30, 40], [0, 25, 50, 75, 100]); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    path(c, range(5, 40, 140, x => [f.X(x), f.Y(M.solidFat(x))]), C.gold);
    const X = f.X(s.high); path(c, [[f.X(s.low), f.Y(s.a)], [X, f.Y(s.a)]], C.mute, 1.3, [4, 4]); path(c, [[X, f.Y(s.a)], [X, f.Y(s.b)]], C.red, 4);
    dot(c, f.X(s.low), f.Y(s.a), C.cyan); dot(c, X, f.Y(s.b), C.red);
  } });
  wire(['c7L', 'c7H'], [], sync, S);
})();

/* ───────── ch11: the dew point ───────── */
(() => {
  const cv = $('#c11Cv'), cur = () => ({ air: num('c11A'), rh: num('c11R'), bar: Math.min(num('c11B'), num('c11A')) });
  function sync() {
    if (num('c11B') > num('c11A')) document.getElementById('c11B').value = num('c11A');   // the bar is never warmer than the room
    const p = cur(), r = M.wet(p), g = fmt(Math.abs(r.gap), 1);
    put('#c11Ao', u('c', p.air)); put('#c11Ro', pct(p.rh)); put('#c11Bo', u('c', p.bar));
    put('#c11D', u('c', fmt(r.dew, 1))); put('#c11G', t(r.gap >= 0 ? 'ch11.up' : 'ch11.down', { v: g })); put('#c11L', r.limit >= 99.5 ? t('ch11.any') : pct(Math.floor(r.limit)));
    putHTML('#c11Say', t('ch11.say.' + r.kind, { b: p.bar, g }));
  }
  const S = reg(cv, { draw() {
    const p = cur(), { c, f } = plot(cv, [[C.cyan, t('ch11.cv.dew')], ['rgba(99,199,230,.3)', t('ch11.cv.wet'), 1], [C.gold, t('ch11.cv.bar'), 1]], 20, 100, 0, 36), L = range(20, 100, 80, x => [f.X(x), Math.min(f.B, f.Y(M.dew(p.air, x)))]);
    c.fillStyle = 'rgba(99,199,230,.16)'; c.beginPath(); c.moveTo(f.L, f.B); L.forEach(q => c.lineTo(...q)); c.lineTo(f.R, f.B); c.fill();
    grid(c, f, [20, 40, 60, 80, 100], [0, 10, 20, 30]); axes(c, f, t('ch11.cv.x'), t('ch11.cv.y')); path(c, L, C.cyan);
    dot(c, f.X(p.rh), f.Y(p.bar), C.gold);
  } });
  wire(['c11A', 'c11R', 'c11B'], [], sync, S);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
