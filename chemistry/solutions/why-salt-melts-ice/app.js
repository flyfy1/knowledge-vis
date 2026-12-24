/* Why salt melts ice: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SaltModels;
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
const wire = (ids, radios, sync, S) => { const go = () => { sync(); S.dirty = true; }; onIn(ids, go); radios.forEach(n => onRadio(n, go)); langHooks.push(sync); sync(); };
/* plots share these margins; the legend may take a second row on a phone */
const plot = (cv, items, x0, x1, y0, y1) => { const { c, w, h } = fit(cv), rows = legend(c, 14, w - 10, 14, items); return { c, w, h, f: frame(w, h, [32 + rows * 18, 18, 42, 46], x0, x1, y0, y1) }; };
const range = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));
const minus = x => fmt(x);

/* ───────── ch3: ten grams of what ───────── */
(() => {
  const cv = $('#c3Cv'), COL = { nacl: C.gold, cacl2: C.green, sugar: C.cyan }, cur = () => ({ g: num('c3g'), k: radio('c3s') });
  function sync() {
    const { g, k } = cur(), r = M.compare(k, g), z = q => fmt(r.all[q], 1);
    put('#c3go', u('g', g)); put('#c3T', u('c', fmt(r.T, 1))); put('#c3L', u('c', fmt(r.law, 1))); put('#c3N', u('mol', fmt(r.n, 2)));
    putHTML('#c3Say', t('ch3.say.' + (g === 0 ? 'zero' : r.kind), { g, a: z('nacl'), b: z('cacl2'), s: z('sugar') }));
  }
  const S = reg(cv, { draw() {
    const { g, k } = cur(), { c, f } = plot(cv, [[C.gold, t('ch3.set.nacl')], [C.green, t('ch3.set.cacl2')], [C.cyan, t('ch3.set.sugar')], [GREY, t('ch3.cv.law')]], 0, 30, -26, 0);
    grid(c, f, [0, 10, 20, 30], [-20, -10, 0], String, minus); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    path(c, range(0, 30, 30, x => [f.X(x), f.Y(M.law(k, x))]), GREY, 1.8, [5, 4]);
    for (const q of ['nacl', 'cacl2', 'sugar']) path(c, range(0, 30, 90, x => [f.X(x), f.Y(M.freeze(q, x))]), COL[q], q === k ? 3 : 1.6);
    dot(c, f.X(g), f.Y(M.freeze(k, g)), COL[k]);
  } });
  wire(['c3g'], ['c3s'], sync, S);
})();

/* ───────── ch4: ice, brine or both ───────── */
(() => {
  const cv = $('#c4Cv'), cur = () => ({ g: num('c4g'), T: num('c4x') });
  function sync() {
    const { g, T } = cur(), m = M.mix(g, T), i = !isFinite(m.ice) ? null : m.ice > 0 && m.ice < 0.5 ? '&lt;1' : fmt(m.ice);
    put('#c4go', u('g', g)); put('#c4xo', u('c', fmt(T, 1)));
    put('#c4I', i == null ? t('ch4.any') : pct(m.ice)); put('#c4B', isFinite(m.brine) ? pct(m.brine, 1) : t('u.none')); put('#c4F', u('c', fmt(m.f, 1)));
    putHTML('#c4Say', t('ch4.say.' + m.kind, { t: fmt(T, 1), i: i, b: fmt(m.brine, 1), f: fmt(m.f, 1), e: fmt(M.EUT.nacl.T, 1) }));
  }
  const S = reg(cv, { draw() {
    const { g, T } = cur(), { c, f } = plot(cv, [['rgba(99,199,230,.32)', t('ch4.cv.liquid'), 1], ['rgba(233,185,73,.32)', t('ch4.cv.both'), 1], ['rgba(163,170,184,.32)', t('ch4.cv.solid'), 1], [C.gold, t('ch4.cv.line')], [GREY, t('ch4.cv.law')]], 0, 30, -28, 4);
    const L = range(0, 30, 90, x => [f.X(x), f.Y(M.freeze('nacl', x))]), e = f.Y(M.EUT.nacl.T), area = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.fill(); };
    area([[f.L, f.T], ...L, [f.R, f.T]], 'rgba(99,199,230,.15)'); area([[f.L, e], ...L, [f.R, e]], 'rgba(233,185,73,.15)'); area([[f.L, e], [f.R, e], [f.R, f.B], [f.L, f.B]], 'rgba(163,170,184,.17)');
    grid(c, f, [0, 10, 20, 30], [-20, -10, 0], String, minus); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    path(c, range(0, 30, 30, x => [f.X(x), f.Y(M.law('nacl', x))]), GREY, 1.6, [5, 4]); path(c, [[f.L, e], [f.R, e]], C.red, 1.6); path(c, L, C.gold, 2.6);
    dot(c, f.X(g), f.Y(T), C.ink);
  } });
  wire(['c4g', 'c4x'], [], sync, S);
})();

/* ───────── ch5: the heat account ───────── */
(() => {
  const cv = $('#c5Cv'), cur = () => ({ s: num('c5s'), h: num('c5h') });
  function sync() {
    const { s, h } = cur(), a = M.account(s, h), v = { t: fmt(a.T, 1), m: fmt(a.m * 1000), k: fmt(a.melt), l: fmt(a.left * 1000), h };
    put('#c5so', u('g', s)); put('#c5ho', u('kj', h)); put('#c5T', u('c', v.t)); put('#c5M', u('g', v.m)); put('#c5L', u('g', v.l));
    putHTML('#c5Say', t('ch5.say.' + (a.kind === 'none' ? (h ? 'plain' : 'still') : a.kind), v));
  }
  const S = reg(cv, { draw() {
    const { s, h } = cur(), a = M.account(s, h), { c, f } = plot(cv, [[C.cyan, t('ch5.cv.melt'), 1], [C.violet, t('ch5.cv.dis'), 1], [C.gold, t('ch5.cv.cool'), 1], [C.red, t('ch5.cv.in'), 1]], 0, 2, 0, 400);
    grid(c, f, [], [0, 100, 200, 300, 400]); axes(c, f, '', t('ch5.cv.y'));
    const bar = (x, parts) => { let y = 0; for (const [v, col] of parts) { c.fillStyle = col; c.fillRect(f.X(x) - 34, f.Y(y + v), 68, f.Y(y) - f.Y(y + v)); y += v; } };
    bar(0.5, [[a.melt, C.cyan], [a.dissolve, C.violet]]); bar(1.5, [[a.fromIce + a.fromBrine, C.gold], [a.H, C.red]]);
    c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch5.cv.left'), f.X(0.5), f.B + 14); c.fillText(t('ch5.cv.right'), f.X(1.5), f.B + 14);
  } });
  wire(['c5s', 'c5h'], [], sync, S);
})();

/* ───────── ch7: how much of the water is ice ───────── */
(() => {
  const cv = $('#c7Cv'), cur = () => ({ s: num('c7s'), T: num('c7x') });
  function sync() {
    const { s, T } = cur(), r = M.cream(s, T), v = { t: fmt(T, 1), s, a: fmt(r.start, 1), f: fmt(r.f * 100), l: fmt(100 - Number(fmt(r.f * 100))), w: fmt(r.W) };
    put('#c7so', pct(s)); put('#c7xo', u('c', v.t)); put('#c7F', pct(r.f * 100)); put('#c7M', pct(r.f * r.W)); put('#c7B', u('c', v.a));
    putHTML('#c7Say', t('ch7.say.' + r.kind, v));
  }
  const S = reg(cv, { draw() {
    const { s, T } = cur(), { c, f } = plot(cv, [[C.cyan, t('ch7.cv.now', { s })], [GREY, t('ch7.cv.ref')]], -15, 0, 0, 100);
    grid(c, f, [-15, -10, -5, 0], [0, 25, 50, 75, 100], minus); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    const L = q => range(-15, 0, 120, x => [f.X(x), f.Y(M.cream(q, x).f * 100)]);
    path(c, L(8), GREY, 1.6, [5, 4]); path(c, L(22), GREY, 1.6, [2, 4]); path(c, L(s), C.cyan, 2.8); dot(c, f.X(T), f.Y(M.cream(s, T).f * 100), C.gold);
  } });
  wire(['c7s', 'c7x'], [], sync, S);
})();

/* ───────── ch11: is it warm enough for salt ───────── */
(() => {
  const cv = $('#c11Cv'), cur = () => ({ k: radio('c11k'), T: num('c11x') });
  function sync() {
    const { k, T } = cur(), r = M.road(k, T), kg = r.max === Infinity ? t('ch11.any') : r.max === 0 ? t('ch11.zero') : u('kg', fmt(r.max, 1));
    put('#c11xo', u('c', fmt(T, 1))); put('#c11M', kg); put('#c11P', k === 'sand' ? t('u.none') : u('c', fmt(M.LIMIT[k].low))); put('#c11E', k === 'sand' ? t('u.none') : u('c', fmt(M.LIMIT[k].end)));
    putHTML('#c11Say', t('ch11.say.' + r.kind, { t: fmt(T, 1), m: fmt(r.max, 1), n: t('ch11.set.' + k), p: k === 'sand' ? '' : fmt(r.low), e: k === 'sand' ? '' : fmt(r.end) }));
  }
  const S = reg(cv, { draw() {
    const { k, T } = cur(), { c, f } = plot(cv, [[C.gold, t('ch11.set.nacl')], [C.green, t('ch11.set.cacl2')], [C.cyan, t('ch11.cv.agency'), 1]], -30, 2, 0, 30);
    grid(c, f, [-30, -20, -10, 0], [0, 10, 20, 30], minus); axes(c, f, t('ch11.cv.x'), t('ch11.cv.y'));
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 6); c.clip();
    const L = (q, a) => range(a, -0.5, 200, x => [f.X(x), f.Y(M.ceiling(q, x))]);
    path(c, L('nacl', M.EUT.nacl.T), C.gold, k === 'nacl' ? 3 : 1.5); path(c, L('cacl2', -30), C.green, k === 'cacl2' ? 3 : 1.5);
    c.fillStyle = C.cyan; M.AGENCY.forEach(([x, y]) => c.fillRect(f.X(x) - 4, f.Y(y) - 4, 8, 8));
    path(c, [[f.X(T), f.T], [f.X(T), f.B]], C.ink, 1.4, [4, 4]); if (k !== 'sand' && T < 0) dot(c, f.X(T), Math.max(f.T + 5, f.Y(M.ceiling(k, T))), k === 'nacl' ? C.gold : C.green); c.restore();
  } });
  wire(['c11x'], ['c11k'], sync, S);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
