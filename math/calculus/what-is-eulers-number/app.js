/* What is Euler's number: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.EulerModels;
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
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cvs.forEach(cv => { if (cv.__vis) cv.dataset.drawn = String(1 + Number(cv.dataset.drawn || 0)); }); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const shape = (c, pts, fill, stroke, w) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 1.5; c.lineJoin = 'round'; c.stroke(); } };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const ring = (c, x, y, r, col, w) => { c.strokeStyle = col; c.lineWidth = w || 1.5; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke(); };
const path = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };
const E = M.E;
const poly2 = (c, pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fill(); };
const short = n => (n < 1e6 ? fmt(n) : n < 1e9 && n % 1e6 === 0 ? u('m', fmt(n / 1e6)) : `${fmt(n / Math.pow(10, Math.floor(Math.log10(n) + 1e-9)), 2)} × 10^${Math.floor(Math.log10(n) + 1e-9)}`);

/* ───────── ch2: cut the year into n payments ───────── */
(() => {
  const cv1 = $('#c2Cv1'), cv2 = $('#c2Cv2'); if (!cv1) return;
  let n = 4;
  const digits = () => Number(radio('c2calc'));
  const nOf = s => Math.max(1, Math.round(Math.pow(10, s)));
  function sync() {
    const x = M.compound(n), d = M.compoundOn(n, digits()), off = Math.abs(d - x);
    put('#c2No', short(n)); put('#c2X', fmt(x, 7)); put('#c2G', E - x > 1e-7 ? fmt(E - x, 7) : t('ch2.tiny')); put('#c2D', fmt(d, 7));
    putHTML('#c2Say', t('ch2.say.' + (off > 5e-5 ? 'bad' : n === 1 ? 'once' : n <= 60 ? 'few' : 'many'), { n: short(n), x: fmt(x, 4), d: fmt(d, 4), h: fmt(E / 2 / n, 7) }));
  }
  const S = reg([cv1, cv2], { draw() {
    { const { c, w, h } = fit(cv1), X = v => 34 + v * (w - 46), Y = v => h - 28 - (v - 0.8) / 2.1 * (h - 44);
      for (const v of [1, 2]) { seg2(c, [30, Y(v)], [w - 8, Y(v)], C.grid, 1); label(c, String(v), 24, Y(v), C.mute, 'right'); }
      seg2(c, [30, Y(E)], [w - 8, Y(E)], C.gold, 1.2, [6, 4]); label(c, 'e', 24, Y(E), C.gold, 'right');
      path(c, Array.from({ length: 81 }, (_, i) => [X(i / 80), Y(Math.exp(i / 80))]), 'rgba(233,185,73,.8)', 1.5);
      if (n <= 400) { const p = [[X(0), Y(1)]]; let v = 1; for (let k = 1; k <= n; k++) { p.push([X(k / n), Y(v)]); v *= 1 + 1 / n; p.push([X(k / n), Y(v)]); } path(c, p, C.cyan, 2); dot(c, X(1), Y(v), 4, C.cyan); } else { path(c, Array.from({ length: 81 }, (_, i) => [X(i / 80), Y(Math.exp(i / 80))]), C.cyan, 2); dot(c, X(1), Y(E), 4, C.cyan); }
      label(c, t('ch2.cv1.x'), w - 10, h - 10, C.mute, 'right'); }
    { const { c, w, h } = fit(cv2), X = s => 34 + s / 17 * (w - 46), Y = v => h - 28 - (M.clamp(v, 0.9, 3.4) - 0.8) / 2.6 * (h - 44);
      for (const v of [1, 2, 3]) { seg2(c, [30, Y(v)], [w - 8, Y(v)], C.grid, 1); label(c, String(v), 24, Y(v), C.mute, 'right'); }
      path(c, Array.from({ length: 171 }, (_, i) => [X(i / 10), Y(M.compound(Math.pow(10, i / 10)))]), C.gold, 1.5);
      for (let s = 0; s <= 17.001; s += 0.1) { const m = nOf(s); dot(c, X(s), Y(M.compoundOn(m, digits())), 1.8, C.cyan); }
      const s = Math.log10(n), p = [X(s), Y(M.compoundOn(n, digits()))]; ring(c, p[0], p[1], 6, C.red, 2);
      label(c, t('ch2.cv2.x'), w - 10, h - 10, C.mute, 'right'); }
  } });
  const go = v => { n = v; sync(); S.dirty = true; }, set = v => () => { setv('c2N', Math.log10(v)); go(v); };
  $('#c2N').addEventListener('input', () => go(nOf(num('c2N')))); onRadio('c2calc', () => go(n));
  $('#c2B1').addEventListener('click', set(1)); $('#c2B12').addEventListener('click', set(12)); $('#c2B365').addEventListener('click', set(365)); $('#c2B8').addEventListener('click', set(1e8)); $('#c2B15').addEventListener('click', set(1e15)); $('#c2B16').addEventListener('click', set(1e16));
  langHooks.push(sync); sync();
})();

/* ───────── ch3: slope against height ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const read = () => { const b = num('c3B'), x = num('c3X'), h = Number(radio('c3h')); return { b, x, h, y: Math.pow(b, x), s: M.slope(b, x, h) }; };
  function sync() {
    const P = read(), r = P.s / P.y;
    put('#c3Bo', fmt(P.b, 2)); put('#c3Xo', fmt(P.x, 1)); put('#c3Y', fmt(P.y, 3)); put('#c3S', fmt(P.s, 3)); put('#c3R', fmt(r, 3));
    putHTML('#c3Say', t('ch3.say.' + (Math.abs(r - 1) < 0.0035 ? (P.h > 0.01 ? 'coarse' : 'near') : r < 1 ? 'low' : 'high'), { b: fmt(P.b, 2), r: fmt(r, 3), h: String(P.h) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), X = v => 30 + (v + 2) / 4 * (w - 42), Y = v => h - 30 - v / 6 * (h - 44);
    for (const v of [0, 1, 2, 3, 4, 5]) { seg2(c, [26, Y(v)], [w - 6, Y(v)], v ? C.grid : C.dimfill, 1); label(c, String(v), 20, Y(v), C.mute, 'right'); }
    for (const v of [-1, 0, 1]) { label(c, fmt(v), X(v), h - 14, C.mute, 'center'); }
    c.save(); c.beginPath(); c.rect(26, 6, w - 32, h - 36); c.clip();
    path(c, Array.from({ length: 121 }, (_, i) => { const v = -2 + i / 30; return [X(v), Y(Math.pow(P.b, v))]; }), C.gold, 2.5);
    const at = v => P.y + P.s * (v - P.x); seg2(c, [X(-2), Y(at(-2))], [X(2), Y(at(2))], C.cyan, 2);
    seg2(c, [X(P.x), Y(0)], [X(P.x), Y(P.y)], C.gold, 1.5, [4, 3]); dot(c, X(P.x), Y(P.y), 5, C.gold); if (P.h > 0.01) dot(c, X(P.x + P.h), Y(Math.pow(P.b, P.x + P.h)), 5, C.cyan);
    c.restore();
    const foot = P.x - P.y / P.s; if (foot > -2) { dot(c, X(foot), Y(0), 5, C.red); seg2(c, [X(foot), Y(0)], [X(P.x), Y(0)], C.red, 3); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3B', 'c3X'], go); onRadio('c3h', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: letters into envelopes ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  let R, runs, hist, last, sum;
  const n = () => num('c6N');
  const reset = () => { R = M.rng(2718 + n()); runs = 0; sum = 0; hist = Array(13).fill(0); last = null; };
  const once = () => { last = M.shuffle(n(), R); const f = M.fixed(last); hist[f]++; runs++; sum += f; };
  function sync() {
    const x = M.noMatch(n()); put('#c6No', String(n())); put('#c6S', runs ? u('pct', fmt(100 * hist[0] / runs, 1)) : '—'); put('#c6X', u('pct', fmt(100 * x, 2))); put('#c6M', runs ? fmt(sum / runs, 2) : '—'); put('#c6R', fmt(runs));
    putHTML('#c6Say', t('ch6.say.' + (runs === 0 ? 'none' : runs < 200 ? 'one' : 'many'), { f: last ? M.fixed(last) : '', r: fmt(runs), p: runs ? fmt(100 * hist[0] / runs, 1) : '', x: fmt(100 * x, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), k = n(), g = Math.min(34, (w - 20) / k), x0 = (w - g * k) / 2, a = last || Array.from({ length: k }, () => null);
    a.forEach((v, i) => { const hit = v === i; c.strokeStyle = hit ? C.gold : C.dimfill; c.lineWidth = 1.5; c.strokeRect(x0 + i * g + 2, 28, g - 4, 24); label(c, String(i + 1), x0 + i * g + g / 2, 16, C.mute, 'center'); if (v != null) label(c, String(v + 1), x0 + i * g + g / 2, 40, hit ? C.gold : C.ink, 'center'); });
    const base = h - 40, top = 82, bw = (w - 24) / 6; seg2(c, [10, base], [w - 10, base], C.dimfill, 1);
    for (let m = 0; m <= 5; m++) { const x = 12 + m * bw, p = runs ? hist[m] / runs : 0, q = M.matchChance(k, m), H = v => v / Math.max(0.52, runs < 200 ? 1 : 0) * (base - top); c.fillStyle = m ? '#3a4a66' : C.gold; c.fillRect(x + 5, base - H(p), bw - 10, H(p)); if (m <= k) seg2(c, [x + 2, base - H(q)], [x + bw - 2, base - H(q)], C.cyan, 2.5); label(c, String(m), x + bw / 2, base + 13, m ? C.mute : C.gold, 'center'); }
    label(c, t('ch6.cv.x'), w / 2, h - 10, C.mute, 'center');
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6N'], () => { reset(); go(); }); $('#c6One').addEventListener('click', () => { once(); go(); }); $('#c6Many').addEventListener('click', () => { for (let i = 0; i < 1000; i++) once(); go(); }); $('#c6Zero').addEventListener('click', () => { reset(); go(); });
  reset(); for (let i = 0; i < 1000; i++) once(); langHooks.push(sync); sync();
})();

/* ───────── ch6: best choice ───────── */
(() => {
  const cv = $('#c6pCv'); if (!cv) return;
  let R = M.rng(1961), sim = null;
  const read = () => ({ n: num('c6pN'), r: num('c6pR') });
  function sync() {
    const { n, r } = read(), p = M.pick(n, r), b = M.bestLook(n);
    put('#c6pNo', String(n)); put('#c6pRo', String(r)); put('#c6pP', u('pct', fmt(100 * p, 1))); put('#c6pS', sim ? u('pct', fmt(100 * sim, 1)) : '—'); put('#c6pB', t('ch6.x.best', { r: b, p: fmt(100 * M.pick(n, b), 1) }));
    putHTML('#c6pSay', t('ch6.x.say.' + (r === b ? 'best' : r === 0 ? 'zero' : r < b ? 'early' : 'late'), { r, n, p: fmt(100 * p, 1), b, s: fmt(100 * r / n, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { n, r } = read(), X = f => 42 + f * (w - 56), Y = v => h - 30 - v / 0.55 * (h - 44), b = M.bestLook(n);
    for (const v of [0, 0.2, 0.4]) { seg2(c, [38, Y(v)], [w - 8, Y(v)], C.grid, 1); label(c, 100 * v + '%', 34, Y(v), C.mute, 'right'); }
    seg2(c, [X(1 / E), Y(0)], [X(1 / E), 12], C.red, 1.5, [5, 4]); label(c, '1/e', X(1 / E) + 6, 14, C.red);
    const pts = Array.from({ length: n }, (_, i) => [X(i / n), Y(M.pick(n, i))]); path(c, pts, 'rgba(233,185,73,.6)', 1.5); pts.forEach(p => dot(c, p[0], p[1], n > 50 ? 2 : 3, C.gold));
    dot(c, pts[b][0], pts[b][1], 5, C.green); ring(c, pts[r][0], pts[r][1], 8, C.ink, 2); if (sim != null) dot(c, X(r / n), Y(sim), 4.5, C.cyan);
    label(c, t('ch6.x.cv.x'), w - 10, h - 11, C.mute, 'right');
  } });
  const go = () => { sync(); S.dirty = true; };
  $('#c6pN').addEventListener('input', () => { const n = num('c6pN'), e = $('#c6pR'); e.max = n - 1; sim = null; go(); }); onIn(['c6pR'], () => { sim = null; go(); });
  $('#c6pGo').addEventListener('click', () => { const { n, r } = read(); let k = 0; for (let i = 0; i < 2000; i++) if (r === 0 ? M.shuffle(n, R)[0] === n - 1 : M.tryPick(n, r, R)) k++; sim = k / 2000; go(); });
  $('#c6pBest').addEventListener('click', () => { setv('c6pR', M.bestLook(num('c6pN'))); sim = null; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: two readings predict the rest ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const read = () => ({ p: Number(radio('c7p')), q: num('c7Q') / 100, T: num('c7T') });
  function sync() {
    const { p, q, T } = read(), k = -Math.log(q), a = M.left(1, q, T), b = M.left(p, q, T);
    put('#c7Qo', u('pct', fmt(100 * q, 0))); put('#c7To', t('ch7.gap', { v: T })); put('#c7K', fmt(k, 3)); put('#c7H', t('ch7.gap', { v: fmt(Math.LN2 / k, 2) })); put('#c7P', u('pct', fmt(100 * a, 1))); put('#c7R', u('pct', fmt(100 * b, 1)));
    putHTML('#c7Say', t('ch7.say.' + (p === 1 ? 'one' : p === 0 ? 'zero' : 'still'), { a: fmt(100 * a, 1), b: fmt(100 * b, 1), t: T, z: fmt(1 / (1 - q), 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { p, q, T } = read(), X = v => 46 + v / 10.4 * (w - 58), Y = v => h - 30 - v / 1.06 * (h - 44), line = P => Array.from({ length: 105 }, (_, i) => [X(i / 10), Y(M.left(P, q, i / 10))]);
    for (const v of [0, 0.5, 1]) { seg2(c, [42, Y(v)], [w - 8, Y(v)], C.grid, 1); label(c, 100 * v + '%', 38, Y(v), C.mute, 'right'); }
    path(c, line(p), C.cyan, 5); path(c, line(1), C.gold, 2);
    seg2(c, [X(T), Y(0)], [X(T), Y(1)], C.dimfill, 1.5, [4, 4]); ring(c, X(T), Y(M.left(1, q, T)), 6, C.gold, 2); dot(c, X(T), Y(M.left(p, q, T)), 4, C.cyan);
    dot(c, X(0), Y(1), 5, C.ink); dot(c, X(1), Y(q), 5, C.ink); label(c, t('ch7.cv.x'), w - 10, h - 11, C.mute, 'right');
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c7Q', 'c7T'], go); onRadio('c7p', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: small steps in the plane ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const NS = [1, 2, 4, 10, 20, 50, 100, 200, 500, 1000];
  const read = () => { const a = num('c8A'), deg = num('c8B'), n = NS[num('c8N')], b = deg * Math.PI / 180; return { a, deg, b, n }; };
  const pt = p => { const y = fmt(Math.abs(p[1]), 3); return `${fmt(p[0], 3)} ${p[1] < -0.0005 ? '−' : '+'} ${y}i`; };
  function sync() {
    const { a, b, deg, n } = read(), P = M.steps(a, b, n), z = P[n], x = M.euler(a, b), gap = Math.hypot(z[0] - x[0], z[1] - x[1]);
    put('#c8Bo', t('ch8.angle', { d: deg, r: fmt(b, 2) })); put('#c8Ao', fmt(a, 1)); put('#c8No', fmt(n)); put('#c8E', pt(z)); put('#c8X', pt(x)); put('#c8L', fmt(Math.hypot(z[0], z[1]), 3)); put('#c8G', fmt(gap, 3));
    putHTML('#c8Say', t('ch8.say.' + (b === 0 ? 'line' : Math.abs(a) > 0.01 ? (a < 0 ? 'shrink' : 'grow') : gap > 0.1 ? 'rough' : 'fine'), { n: fmt(n), l: fmt(Math.hypot(z[0], z[1]), 2), e: fmt(Math.exp(a), 3), d: deg }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { a, b, n } = read(), P = M.steps(a, b, n), Q = Array.from({ length: 241 }, (_, i) => M.euler(a * i / 240, b * i / 240));
    const m = Math.max(1.25, ...P.map(p => Math.max(Math.abs(p[0]), Math.abs(p[1])))) * 1.08, k = (Math.min(w, h) / 2 - 8) / m, X = v => w / 2 + k * v, Y = v => h / 2 - k * v;
    seg2(c, [X(-m), Y(0)], [X(m), Y(0)], C.dimfill, 1); seg2(c, [X(0), Y(-m)], [X(0), Y(m)], C.dimfill, 1); ring(c, X(0), Y(0), k, C.dimfill, 1.5);
    path(c, Q.map(p => [X(p[0]), Y(p[1])]), 'rgba(233,185,73,.8)', 5); path(c, P.map(p => [X(p[0]), Y(p[1])]), C.cyan, 2);
    if (n <= 50) P.forEach(p => { seg2(c, [X(0), Y(0)], [X(p[0]), Y(p[1])], 'rgba(163,170,184,.25)', 1); dot(c, X(p[0]), Y(p[1]), 3, C.cyan); });
    dot(c, X(1), Y(0), 5, C.ink); const z = P[n], x = Q[240]; ring(c, X(x[0]), Y(x[1]), 8, C.gold, 2.5); dot(c, X(z[0]), Y(z[1]), 5, C.cyan);
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, d, i) => () => { setv('c8A', a); setv('c8B', d); setv('c8N', i); go(); };
  onIn(['c8A', 'c8B', 'c8N'], go); $('#c8Half').addEventListener('click', set(0, 180, 6)); $('#c8Full').addEventListener('click', set(0, 360, 6)); $('#c8Grow').addEventListener('click', set(1, 0, 6)); $('#c8In').addEventListener('click', set(-1, 720, 8));
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
