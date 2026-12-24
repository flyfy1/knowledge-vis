/* How coffee and tea extract: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.BrewModels;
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
/* a time in seconds, in the unit a person would use */
const dur = s => (s < 60 ? u('s', fmt(s, 0)) : s < 5400 ? u('min', fmt(s / 60, s < 600 && Math.abs(s / 60 - Math.round(s / 60)) > 0.05 ? 1 : 0)) : u('h', fmt(s / 3600, s < 36000 ? 1 : 0)));
const GREY = '#7b8598';
const bars = (c, x, a, b, col) => { c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, a); c.lineTo(x, b); c.moveTo(x - 4, a); c.lineTo(x + 4, a); c.moveTo(x - 4, b); c.lineTo(x + 4, b); c.stroke(); };

/* ───────── ch1: strength and yield on the brewing chart ───────── */
(() => {
  const cv = $('#c1Cv');
  const read = () => { const p = { dose: num('c1D'), water: num('c1W'), tds: num('c1T') }, r = M.cup(p); return { ...p, ...r, y: radio('c1m') === 'soak' ? r.soak : r.drip }; };
  function sync() {
    const d = read(), k = d.y > 32 ? 'none' : d.tds < 1.15 ? 'thin' : d.tds > 1.35 ? 'thick' : d.y < 18 ? 'low' : d.y > 22 ? 'high' : 'in';
    put('#c1Do', u('g', d.dose)); put('#c1Wo', u('g', d.water)); put('#c1To', u('pct', fmt(d.tds, 2)));
    put('#c1Y', u('pct', fmt(d.y, 1))); put('#c1R', u('r', fmt(d.ratio, 1))); put('#c1C', u('g', fmt(d.drink, 0))); put('#c1S', u('g', fmt(d.solids, 1)));
    putHTML('#c1Say', t('ch1.say.' + k, { y: fmt(d.y, 1), t: fmt(d.tds, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), d = read(), rows = legend(c, 14, w - 10, 14, [['rgba(233,185,73,.45)', t('ch1.cv.box'), 1], [C.cyan, t('ch1.cv.line')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 6, 34, 0.5, 2.5);
    c.fillStyle = 'rgba(233,185,73,.22)'; c.fillRect(f.X(18), f.Y(1.35), f.X(22) - f.X(18), f.Y(1.15) - f.Y(1.35));
    grid(c, f, [10, 15, 20, 25, 30], [0.5, 1, 1.5, 2, 2.5], String, y => fmt(y, 1)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    const pts = []; for (let x = 0.5; x <= 2.5001; x += 0.02) { const r = M.cup({ dose: d.dose, water: d.water, tds: x }), y = radio('c1m') === 'soak' ? r.soak : r.drip; if (y >= 6 && y <= 34) pts.push([f.X(y), f.Y(x)]); }
    if (pts.length > 1) path(c, pts, C.cyan, 2);
    dot(c, Math.min(f.R, Math.max(f.L, f.X(d.y))), f.Y(d.tds), C.gold);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c1D', 'c1W', 'c1T'], go); onRadio('c1m', go); langHooks.push(sync); sync();
})();

/* ───────── ch2: soaking over time, on a stretched time axis ───────── */
(() => {
  const cv = $('#c2Cv'), T0 = 10, T1 = 86400, sec = p => T0 * (T1 / T0) ** (p / 100), pos = s => Math.log(s / T0) / Math.log(T1 / T0);
  const nice = s => (s < 120 ? Math.round(s / 5) * 5 : s < 5400 ? Math.round(s / 60) * 60 : s < 36000 ? Math.round(s / 1800) * 1800 : Math.round(s / 3600) * 3600);
  const cur = () => ({ m: M.soak({ T: +radio('c2t'), roast: radio('c2r') }), s: nice(sec(num('c2X'))) });
  function sync() {
    const { m, s } = cur(), y = m.yield(s), done = (m.tds(s) - m.tds(0)) / (m.tds(1e9) - m.tds(0));
    put('#c2Xo', dur(s)); put('#c2Y', u('pct', fmt(y, 1))); put('#c2S', u('pct', fmt(m.at15(s), 2))); put('#c2Q', u('pct', fmt(m.start, 1))); put('#c2E', dur(m.reach()));
    putHTML('#c2Say', t('ch2.say.' + (y > 0.95 * m.end ? 'late' : done < 0.3 ? 'early' : 'mid'), { t: dur(s), y: fmt(y, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { m, s } = cur(), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch2.cv.now')], [GREY, t('ch2.cv.other')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, 1, 0, 25);
    const marks = w < 420 ? [60, 600, 36000] : [10, 60, 600, 3600, 36000];
    grid(c, f, marks.map(pos), [0, 5, 10, 15, 20, 25], x => { const s = Math.round(T0 * (T1 / T0) ** x); return s === 3600 ? u('h', '1') : dur(s); }); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const line = q => Array.from({ length: 161 }, (_, i) => [f.X(i / 160), f.Y(q.yield(T0 * (T1 / T0) ** (i / 160)))]);
    for (const T of [4, 22, 94]) if (T !== +radio('c2t')) path(c, line(M.soak({ T, roast: radio('c2r') })), GREY, 1.8, [4, 4]);
    path(c, line(m), C.gold); dot(c, f.X(pos(s)), f.Y(m.yield(s)), C.gold);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2X'], go); onRadio('c2t', go); onRadio('c2r', go); langHooks.push(sync); sync();
})();

/* ───────── ch3: one grain and its curve ───────── */
(() => {
  const cv = $('#c3Cv'), P = () => ({ size: num('c3Z'), dust: num('c3F'), stirred: radio('c3s') === 'yes' });
  function sync() {
    const p = P(), g = M.grain(p), m = num('c3M'), y = g.yield(m * 60);
    put('#c3Zo', u('um', fmt(p.size, 0))); put('#c3Fo', u('pct', p.dust)); put('#c3Mo', u('min', fmt(m, 1)));
    const e = g.reach();
    put('#c3Y', u('pct', fmt(y, 1))); put('#c3E', e === 0 ? t('u.now') : dur(e)); put('#c3H', dur(Math.LN2 / g.k)); put('#c3A', u('pct', fmt(g.dustArea * 100, 0)));
    putHTML('#c3Say', t('ch3.say.' + (y > 0.95 * M.eqYield && g.rinse < 0.6 ? 'done' : g.rinse >= 0.6 ? 'fine' : y > 0.95 * M.eqYield ? 'done' : 'slow'), { z: fmt(p.size, 0), m: fmt(m, 1), y: fmt(y, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), g = M.grain(p), m = num('c3M'), wide = w > 560, W = wide ? w * 0.4 : w, H = wide ? h : h * 0.42;
    const px = Math.min(W, H - 44) * 0.86 / 1400, cx = W / 2, cy = (H - 30) / 2 + 2, R = p.size / 2 * px, core = Math.max(0, R - M.DEPTH * 1e6 * px), left = Math.exp(-g.k * m * 60);
    c.fillStyle = C.cyan; c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill();
    if (core > 0) { const mix = (a, b) => Math.round(b + (a - b) * left); c.fillStyle = `rgb(${mix(96, 226)},${mix(54, 206)},${mix(26, 176)})`; c.beginPath(); c.arc(cx, cy, core, 0, Math.PI * 2); c.fill(); }
    c.strokeStyle = C.mute; c.lineWidth = 1.6; c.beginPath(); c.moveTo(cx - 250 * px, H - 26); c.lineTo(cx + 250 * px, H - 26); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch3.cv.scale'), cx, H - 11);
    const ox = wide ? W : 0, oy = wide ? 0 : H, gw = w - ox, gh = h - oy; c.save(); c.translate(ox, oy);
    const rows = legend(c, 14, gw - 10, 14, [[C.gold, t('ch3.cv.now')], [GREY, t('ch3.cv.ref')]]), f = frame(gw, gh, [32 + rows * 18, 18, 42, 46], 0, 20, 0, 25);
    grid(c, f, [0, 5, 10, 15, 20], [0, 5, 10, 15, 20, 25]); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    const line = q => Array.from({ length: 121 }, (_, i) => [f.X(i / 6), f.Y(q.yield(i * 10))]);
    path(c, line(M.grain({ size: 900, dust: 10, stirred: false })), GREY, 1.8, [4, 4]); path(c, line(g), C.gold); dot(c, f.X(m), f.Y(g.yield(m * 60)), C.gold); c.restore();
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3Z', 'c3F', 'c3M'], go); onRadio('c3s', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: same pH, different acid ───────── */
(() => {
  const cv = $('#c6Cv'), A = () => M.ACID[radio('c6k')];
  function sync() {
    const a = A(), v = num('c6V'), H = M.titrate(a.hot, v), K = M.titrate(a.cold, v);
    put('#c6Vo', u('ml', fmt(v, 1))); put('#c6H', fmt(H, 2)); put('#c6C', fmt(K, 2)); put('#c6Hb', u('ml', fmt(a.hot[2], 2))); put('#c6Cb', u('ml', fmt(a.cold[2], 2)));
    putHTML('#c6Say', t('ch6.say.' + (v === 0 ? 'start' : v >= a.cold[2] ? 'end' : 'mid'), { v: fmt(v, 1), h: fmt(H, 2), c: fmt(K, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), a = A(), v = num('c6V'), rows = legend(c, 14, w - 10, 14, [[C.red, t('ch6.cv.hot')], [C.cyan, t('ch6.cv.cold')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, 8, 4.5, 8.5);
    grid(c, f, [0, 2, 4, 6, 8], [5, 6, 7, 8]); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    path(c, [[f.X(v), f.T], [f.X(v), f.B]], C.mute, 1.3, [4, 4]);
    for (const [q, col] of [[a.hot, C.red], [a.cold, C.cyan]]) { const k = [[0, q[0]], [q[1], 6], [q[2], 8]].map(([x, y]) => [f.X(x), f.Y(y)]); path(c, k, col); k.forEach(([x, y]) => { c.fillStyle = C.bg; c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 4, 0, Math.PI * 2); c.fill(); c.stroke(); }); if (v <= q[2]) dot(c, f.X(v), f.Y(M.titrate(q, v)), col); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6V'], go); onRadio('c6k', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: caffeine, one steep after another ───────── */
(() => {
  const cv = $('#c8Cv'), mt = m => (m < 1 ? u('s', fmt(m * 60, 0)) : u('min', fmt(m, Number.isInteger(m) ? 0 : m * 2 % 1 ? 2 : 1)));
  const P = () => ({ kind: radio('c8k'), T: +radio('c8t'), first: num('c8A'), next: num('c8B') });
  function sync() {
    const p = P(), s = M.steeps(p);
    put('#c8Ao', mt(p.first)); put('#c8Bo', mt(p.next)); s.mg.forEach((x, i) => put('#c8A' + (i + 1), u('mg', fmt(x, 1)))); put('#c8L', u('pct', fmt(s.share[3] * 100, 0)));
    putHTML('#c8Say', t('ch8.say.' + (p.first < 2 ? 'rinse' : s.share[0] < 0.6 ? 'short' : 'long'), { t: mt(p.first), p: fmt(s.share[0] * 100, 0), b: fmt(s.mg[1], 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), s = M.steeps(p), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch8.cv.fit')], [C.cyan, t('ch8.cv.data')], [C.violet, t('ch8.cv.back')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, 11, 0, 35);
    grid(c, f, [0, 2, 4, 6, 8, 10], [0, 10, 20, 30]); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    const run = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [f.X((a + i) / 10), f.Y(s.at((a + i) / 10))]);
    path(c, run(0, 20), C.violet, 2.4, [5, 4]); path(c, run(20, 110), C.gold);                       // nothing was measured before 2 minutes
    for (const [x, y, se] of M.TEA[p.kind][p.T]) { bars(c, f.X(x), f.Y(y - se), f.Y(y + se), C.cyan); dot(c, f.X(x), f.Y(y), C.cyan); }
    path(c, [[f.X(p.first), f.T], [f.X(p.first), f.B]], C.gold, 1.4, [4, 4]); dot(c, f.X(p.first), f.Y(s.at(p.first)), C.gold);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8A', 'c8B'], go); onRadio('c8k', go); onRadio('c8t', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: what a half-life does over a day ───────── */
(() => {
  const cv = $('#c9Cv'), P = () => ({ half: num('c9H'), cups: num('c9N'), first: num('c9F'), gap: num('c9G') });
  function sync() {
    const p = P(), d = M.day(p), pc = x => u('pct', fmt(x * 100, 0)), H = fmt(p.half, Number.isInteger(p.half) ? 0 : 1), b = d.level(23);
    put('#c9Ho', u('h', H)); put('#c9No', String(p.cups)); put('#c9Fo', u('clock', p.first)); put('#c9Go', u('h', p.gap));
    put('#c9B', pc(b)); put('#c9M', pc(d.level(31))); put('#c9P', pc(d.peak));
    putHTML('#c9Say', t('ch9.say.' + (p.half < 3 ? 'fast' : p.half <= 5 ? 'mid' : p.half <= 8 ? 'slow' : 'long'), { h: H, b: fmt(b * 100, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), d = M.day(p), e = M.day({ ...p, half: 4 }), top = Math.max(d.peak, e.peak), max = top > 2 ? 4 : top > 1 ? 2 : 1;
    const rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch9.cv.now')], [GREY, t('ch9.cv.ref')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 4, 34, 0, max);
    grid(c, f, w < 420 ? [6, 12, 18, 24, 30] : [6, 9, 12, 15, 18, 21, 24, 27, 30, 33], [0, 1, 2, 3, 4].map(i => i * max / 4), x => String(x % 24), y => fmt(y, max === 1 ? 2 : 1)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    path(c, [[f.X(23), f.T], [f.X(23), f.B]], C.ink, 1.2, [4, 4]);
    const line = q => Array.from({ length: 361 }, (_, i) => [f.X(4 + i / 12), f.Y(q.level(4 + i / 12))]);
    path(c, line(e), GREY, 1.8, [4, 4]); path(c, line(d), C.gold); dot(c, f.X(23), f.Y(d.level(23)), C.gold);
  } });
  onIn(['c9H', 'c9N', 'c9F', 'c9G'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
