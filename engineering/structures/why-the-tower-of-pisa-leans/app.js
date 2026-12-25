/* Why the Tower of Pisa leans: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PisaModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const F = { gold: '#6d5a2b', cyan: '#2c5666', green: '#335a48', violet: '#4d4570', red: '#6b3d3a', dim: '#262d3b' };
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
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cvs.forEach(cv => { if (cv.__vis) cv.dataset.drawn = String(1 + Number(cv.dataset.drawn || 0)); }); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const poly = (c, P, fill, stroke, w) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 1; c.lineJoin = 'round'; c.stroke(); } };
const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const deg = (x, d = 0) => u('deg', fmt(x, d)), sinD = a => Math.sin(a * Math.PI / 180), cosD = a => Math.cos(a * Math.PI / 180);
/* a point of the tower: across x, up z (metres), base centre at o, k px per metre, leaning a degrees to the right (south) */
const tw = (o, k, a) => (x, z) => [o[0] + k * (x * cosD(a) + z * sinD(a)), o[1] + k * (x * sinD(a) - z * cosD(a))];
const text = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'start'; c.fillText(s, x, y); c.textAlign = 'start'; };

/* ───────── ch3: build and wait ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let acts = M.HALF.slice(0, 4);
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = M.build(acts, num('c3T')), x0 = 40, x1 = w - 14, y0 = h - 28, y1 = 16, end = Math.max(q.year, 1183), span = end - 1173, X = t => x0 + (x1 - x0) * (t - 1173) / span, Y = v => y0 - (y0 - y1) * v / 175;
    for (const v of [0, 50, 100, 150]) { seg2(c, [x0, Y(v)], [x1, Y(v)], C.grid, 1); text(c, String(v), x0 - 6, Y(v), C.mute, 'end'); }
    text(c, u('mn', '').trim(), x0 + 4, 9, C.mute);
    const plot = (f, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.beginPath(); q.hist.forEach((p, i) => (i ? c.lineTo(X(p.year), Y(f(p))) : c.moveTo(X(p.year), Y(f(p))))); c.stroke(); };
    plot(p => p.s, C.cyan, 3); plot(p => p.load, C.gold, 3); if (q.gone) { const x = X(q.year), y = Y(q.load); seg2(c, [x - 7, y - 7], [x + 7, y + 7], C.red, 3); seg2(c, [x - 7, y + 7], [x + 7, y - 7], C.red, 3); }
    text(c, '1173', x0, h - 10, C.mute); text(c, fmt(end).replace(',', ''), x1, h - 10, C.mute, 'end');
  } });
  function sync() {
    const q = M.build(acts, num('c3T')); put('#c3To', u('yr', num('c3T'))); put('#c3Y', String(Math.round(q.year))); put('#c3N', q.n + ' / 8'); put('#c3L', u('mn', fmt(q.load))); put('#c3S', u('mn', fmt(q.s)));
    $('#c3Up').disabled = q.gone || q.n === 8; $('#c3Wait').disabled = q.gone || q.year > 1500; putHTML('#c3Say', t('ch3.say.' + q.state, { y: Math.round(q.year), n: q.n, next: M.LOADS[Math.min(8, q.n + 1)] })); S.dirty = true;
  }
  const go = (id, f) => $(id).addEventListener('click', () => { acts = f(); sync(); }); go('#c3Up', () => acts.concat(M.up(1))); go('#c3Wait', () => acts.concat(M.wait(10))); go('#c3Zero', () => []); go('#c3Non', () => M.NONSTOP); go('#c3Real', () => M.REAL); go('#c3Half', () => M.HALF);
  $('#c3T').addEventListener('input', sync); langHooks.push(sync); sync();
})();

/* ───────── ch4: the bent shaft ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return; const fix = () => $('#c4F').checked, Q = () => M.shaft(num('c4B'), num('c4C'), fix());
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = Q(), k = (h - 64) / 56, o = [w * 0.2, h - 34], B = num('c4B');
    /* left: true proportions */
    seg2(c, [8, o[1]], [w * 0.47, o[1]], C.dimfill, 1.5); seg2(c, o, [o[0], 26], C.dimfill, 1.2, [4, 4]);
    for (let i = 1; i < q.P.length; i++) { const [xa, za] = q.P[i - 1], [xb, zb, a] = q.P[i], hw = i === 6 ? 6 : 7.8, side = (x, z, s) => [o[0] + k * (x + s * hw * cosD(a)), o[1] - k * (z - s * hw * sinD(a))]; poly(c, [side(xa, za, -1), side(xa, za, 1), side(xb, zb, 1), side(xb, zb, -1)], i === 6 ? F.gold : i === 1 ? F.dim : F.cyan, i === 6 ? C.gold : i === 1 ? C.mute : C.cyan, 1.3); }
    text(c, t('ch4.cv.true'), w * 0.24, h - 12, C.mute, 'center');
    /* right: sideways distances from the straight line of the base, 20 times enlarged */
    const x0 = w * 0.86, X = (x, z) => x0 + 20 * k * (x * cosD(B) - z * sinD(B)), Y = (x, z) => o[1] - k * (x * sinD(B) + z * cosD(B)); seg2(c, [x0, o[1]], [x0, 26], C.gold, 1.2, [4, 4]);
    c.strokeStyle = C.cyan; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); q.P.forEach(([x, z], i) => (i ? c.lineTo(Math.max(w * 0.5, X(x, z)), Y(x, z)) : c.moveTo(X(x, z), Y(x, z)))); c.stroke(); text(c, t('ch4.cv.big'), w * 0.76, h - 12, C.mute, 'center');
  } });
  function sync() {
    const q = Q(); put('#c4Bo', deg(num('c4B'), 1)); put('#c4Co', deg(num('c4C'), 1)); put('#c4L', deg(q.low, 1)); put('#c4H', deg(q.high, 1)); put('#c4X', u('m', fmt(q.top, 1))); put('#c4S', u('m', fmt(q.straight, 1)));
    putHTML('#c4Say', t('ch4.say.' + q.state, { d: deg(Math.abs(q.low - q.high), 1), h: deg(Math.abs(q.high), 1), m: fmt(Math.abs(q.straight - q.top) * 100) })); S.dirty = true;
  }
  ['c4B', 'c4C'].forEach(i => $('#' + i).addEventListener('input', sync)); $('#c4F').addEventListener('change', sync); langHooks.push(sync); sync();
})();

/* ───────── ch5: plumb line and pressure ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), a = num('c5A'), q = M.rest(a), k = Math.min((h - 104) / 56, (w - 60) / 62), ground = h - 92, o = [w * 0.4, ground - 9.8 * k * (sinD(a) - sinD(Math.min(a, M.LIFT)))], fall = q.state === 'fall', col = fall ? C.red : C.mute, P = tw(o, k, a);
    seg2(c, [8, ground + 2], [w - 8, ground + 2], C.dimfill, 1.5);
    /* the low edge sinks until the high edge lifts; from then on the block turns about its low edge */
    poly(c, [P(-9.8, 0), P(9.8, 0), P(9.8, 2), P(7.8, 2), P(7.8, 46.5), P(6, 46.5), P(6, 54.5), P(-6, 54.5), P(-6, 46.5), P(-7.8, 46.5), P(-7.8, 2), P(-9.8, 2)], F.dim, col, 1.5);
    const g = P(0, M.H), foot = [g[0], ground + 2]; seg2(c, g, foot, fall ? C.red : C.gold, 2, [5, 4]); dot(c, g[0], g[1], 6, fall ? C.red : C.gold); dot(c, foot[0], foot[1], 4, fall ? C.red : C.gold);
    const l = P(-9.8, 0), r = P(9.8, 0); seg2(c, l, r, C.ink, 3);
    /* pressure under the base */
    if (!fall) { const y = h - 58, s = 34 / 1000, xl = o[0] - 9.8 * k, xr = o[0] + 9.8 * k, hi = Math.max(0, q.high), x0 = q.state === 'lift' ? null : xl; if (x0 != null) poly(c, [[xl, y], [xr, y], [xr, y + q.low * s], [xl, y + hi * s]], F.red, C.red, 1.5); else { seg2(c, [xl, y], [xr, y], C.mute, 1.2, [3, 4]); } text(c, t('ch5.cv.' + (q.state === 'lift' ? 'lift' : 'press')), xr + 14, y + 8, q.state === 'lift' ? C.red : C.mute); }
    text(c, t('ch5.cv.n'), 10, ground + 16, C.mute); text(c, t('ch5.cv.s'), w - 10, ground + 16, C.mute, 'end');
  } });
  function sync() {
    const a = num('c5A'), q = M.rest(a); put('#c5Ao', deg(a, 1)); put('#c5E', u('m', fmt(q.e, 1))); put('#c5D', q.state === 'fall' ? t('ch5.out') : u('m', fmt(M.R - q.e, 1)));
    put('#c5L', q.state === 'both' ? u('kpa', fmt(q.low)) : t('ch5.na')); put('#c5H', q.state === 'both' ? u('kpa', fmt(q.high)) : t(q.state === 'lift' ? 'ch5.zero' : 'ch5.na'));
    putHTML('#c5Say', t('ch5.say.' + (q.state === 'both' ? (q.high < 200 ? 'light' : 'both') : q.state), { e: fmt(q.e, 1), r: fmt(q.low / Math.max(1, q.high), 0) })); S.dirty = true;
  }
  $('#c5A').addEventListener('input', sync); langHooks.push(sync); sync();
})();

/* ───────── ch6: rounds of leaning ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; const FIRST = 0.1, Q = () => M.lean(num('c6E'), num('c6S') / 100, FIRST);
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = Q(), s = num('c6S') / 100, k = (h - 60) / (54.5 * 1.3), o = [w * 0.16, h - 30], run = q.state === 'run', col = run ? C.red : q.state === 'grow' ? C.gold : C.green, a = run ? 14 : Math.min(12, q.end * 5), P = tw(o, k, a), Ht = 54.5 * s;
    seg2(c, [6, o[1]], [w * 0.33, o[1]], C.dimfill, 1.5); seg2(c, o, [o[0], 14], C.dimfill, 1.2, [4, 4]); poly(c, [P(-9.8, 0), P(9.8, 0), P(9.8, 2), P(7.8, 2), P(7.8, Ht), P(-7.8, Ht), P(-7.8, 2), P(-9.8, 2)], F.dim, col, 1.8); { const L = P(-9.8, 0), T = P(9.8, 0); for (const f of [0, 0.25, 0.5, 0.75, 1]) { const x = L[0] + (T[0] - L[0]) * f, y = L[1] + (T[1] - L[1]) * f; c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); for (let i = 1; i <= 5; i++) c.lineTo(x + (i % 2 ? 3 : -3), y + (h - 8 - y) * i / 5); c.stroke(); } }
    /* right: extra lean added in each round */
    const x0 = w * 0.42, x1 = w - 10, y0 = h - 30, N = 16, bw = (x1 - x0) / N, max = h - 62; seg2(c, [x0, y0], [x1, y0], C.dimfill, 1.2); const y1 = y0 - max * 0.5; seg2(c, [x0, y1], [x1, y1], C.dimfill, 1, [3, 4]);
    for (let i = 0; i < N; i++) { const v = M.round(q.r, i), H = Math.min(max, max * 0.5 * v); poly(c, [[x0 + i * bw + 1.5, y0], [x0 + (i + 1) * bw - 1.5, y0], [x0 + (i + 1) * bw - 1.5, y0 - H], [x0 + i * bw + 1.5, y0 - H]], i ? col : C.cyan); }
    text(c, t('ch6.cv.rounds'), (x0 + x1) / 2, h - 13, C.mute, 'center'); text(c, t('ch6.cv.extra'), x0, 12, C.mute);
  } });
  function sync() {
    const q = Q(), big = q.end > 5; put('#c6So', u('pct', num('c6S'))); put('#c6Eo', u('mnm', fmt(num('c6E'), 2))); put('#c6F', fmt(q.fs, 2)); put('#c6R', deg(q.r, 2)); put('#c6L', q.r >= 1 ? t('ch6.never') : big ? t('ch6.over', { v: 5 }) : deg(q.end, 2)); put('#c6T', u('pct', fmt(Math.floor(q.top * 100))));
    putHTML('#c6Say', t('ch6.say.' + q.state, { x: q.end / FIRST > 50 ? t('ch6.over50') : fmt(q.end / FIRST, 1) })); S.dirty = true;
  }
  ['c6S', 'c6E'].forEach(i => $('#' + i).addEventListener('input', sync)); langHooks.push(sync); sync();
})();

/* ───────── ch8: taking soil out ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; let xs = [];
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = M.dig(xs), x = num('c8X'), k = Math.min((w - 20) / 32, (h - 92) / 17), o = [w - 14 - 11 * k, 96], a = (5.5 - Math.max(-900, q.turned) / 3600) * 1.6, P = tw(o, k, a), X = m => o[0] - m * k, dz = 5.6 * k;
    poly(c, [[6, o[1] - 1.6 * k], [X(11.5), o[1] - 1.6 * k], [X(11.5), o[1]], [w - 6, o[1]], [w - 6, h - 34], [6, h - 34]], '#241f1a', C.dimfill, 1); poly(c, [P(-9.8, 0.4), P(9.8, 0.4), P(9.8, 3), P(7.8, 3), P(7.8, 9), P(-7.8, 9), P(-7.8, 3), P(-9.8, 3)].map(p => [p[0], Math.max(4, p[1])]), F.dim, C.ink, 1.5);
    seg2(c, [X(M.LINE), o[1] + 2], [X(M.LINE), h - 36], C.violet, 2, [6, 4]); text(c, t('ch8.cv.line'), X(M.LINE) + 6, h - 46, C.violet);
    const at = xs.reduce((m, v) => (m[v] = (m[v] || 0) + 1, m), {}); for (const v of Object.keys(at)) dot(c, X(Number(v)), o[1] + dz, Math.min(9, 2.5 + 1.6 * Math.sqrt(at[v])), F.gold);
    const tip = [X(x), o[1] + dz], slope = Math.tan(24 * Math.PI / 180), sx = Math.max(8, tip[0] - (dz + 1.6 * k) / slope), sy = o[1] - 1.6 * k; seg2(c, [sx, sy], tip, C.mute, 5); dot(c, tip[0], tip[1], 5, C.gold);
    /* progress to half a degree */
    const x0 = 10, x1 = w - 10, y = h - 14, f = Math.max(0, Math.min(1, q.turned / M.GOAL)); poly(c, [[x0, y - 6], [x1, y - 6], [x1, y + 6], [x0, y + 6]], null, C.dimfill, 1); if (f > 0) poly(c, [[x0, y - 6], [x0 + (x1 - x0) * f, y - 6], [x0 + (x1 - x0) * f, y + 6], [x0, y + 6]], C.green);
    text(c, t('ch8.cv.n'), 10, 14, C.mute); text(c, t('ch8.cv.s'), w - 10, 14, C.mute, 'end');
  } });
  function sync() {
    const q = M.dig(xs), x = num('c8X'); put('#c8Xo', u('m', fmt(x, 1))); put('#c8L', deg(q.lean, 2)); put('#c8T', !q.turned ? '0″' : q.turned < 0 ? t('ch8.south', { v: fmt(-q.turned) }) : t('ch8.north', { v: fmt(q.turned) })); put('#c8V', u('m3', fmt(q.soil))); put('#c8R', xs.length ? !Math.round(q.last) ? '0″' : t(q.last < 0 ? 'ch8.south' : 'ch8.north', { v: fmt(Math.abs(q.last)) }) : '—');
    $('#c8Go').disabled = q.state === 'done' || q.state === 'lost' || xs.length >= 60; putHTML('#c8Say', t('ch8.say.' + q.state, { v: fmt(q.soil) })); S.dirty = true;
  }
  $('#c8Go').addEventListener('click', () => { xs = xs.concat(num('c8X')); sync(); }); $('#c8Zero').addEventListener('click', () => { xs = []; sync(); }); $('#c8X').addEventListener('input', sync); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
