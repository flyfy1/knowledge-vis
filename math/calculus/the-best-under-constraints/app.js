/* The best you can do under constraints: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials
   (figures/dg-*.html, written by tools/diagrams.cjs). The runtime head follows
   math/linear-algebra/how-much-is-in-a-table/app.js. Labs start from M.DEFAULTS (the same values as bindings.cjs),
   so an untouched lab shows the numbers in the prose. */
(() => {
'use strict';
const M = window.OptModels, DF = M.DEFAULTS;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', fill: '#3a4254' };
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
const pc = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
const sig = x => (isFinite(x) ? String(+x.toPrecision(3)) : '∞');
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
  for (const s of sims) { if (s.pending) { s.pending = false; s.compute(); s.dirty = true; } if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const radioVal = name => { const r = document.querySelector(`input[name=${name}]:checked`); return r ? r.value : null; };
const setRadio = (name, v) => { const r = document.querySelector(`input[name=${name}][value="${v}"]`); if (r) r.checked = true; };
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const onAll = (els, ev, fn) => els.forEach(e => e.addEventListener(ev, fn));
const val = id => +$('#' + id).value;
const out = (id, s) => put('#' + id + 'o', s);
const radios = name => $$(`input[name=${name}]`);

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], Bt = h - m[2];
  return { L, R, T, B: Bt, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => Bt - (Bt - T) * (y - y0) / (y1 - y0), ix: px => x0 + (px - L) / (R - L) * (x1 - x0), iy: py => y0 + (Bt - py) / (Bt - T) * (y1 - y0) };
}
// equal-aspect frame whose lower-left corner is (x0, y0) and which covers at least [x0, x1] × [y0, y1]
function eqBox(w, h, m, x0, x1, y0, y1) {
  const W = w - m[1] - m[3], H = h - m[0] - m[2], u = Math.min(W / (x1 - x0), H / (y1 - y0));
  return frame(w, h, m, x0, x0 + W / u, y0, y0 + H / u);
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 12); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x); if (px < f.L - 1 || px > f.R + 1) continue; const w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 1 || py > f.B + 1) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function nice(lo, hi, n) {
  const span = hi - lo || 1, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, o = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + st * 1e-9; v += st) o.push(Math.abs(v) < st * 1e-9 ? 0 : v);
  return { ticks: o, d: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) };
}
const tk = (lo, hi, n, f) => { const k = nice(lo, hi, n); return k.ticks.map(v => [v, f ? f(v, k.d) : fmt(v, k.d)]); };
const logTicks = (lo, hi) => { const o = []; for (let e = Math.ceil(lo - 1e-9); e <= hi + 1e-9; e++) o.push([e, e >= 0 && e < 6 ? fmt(Math.pow(10, e), 0) : '1e' + e]); return o; };
function line(c, P, f, col, lw, dash) { c.strokeStyle = col; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); let first = true; for (const [x, y] of P) { if (y == null || !isFinite(y)) { first = true; continue; } const px = f.X(x), py = f.Y(y); if (first) c.moveTo(px, py); else c.lineTo(px, py); first = false; } c.stroke(); c.setLineDash([]); }
function dot(c, x, y, col, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 4.5, 0, 6.283); c.fill(); }
function ring(c, x, y, col, r) { c.strokeStyle = col; c.lineWidth = 1.8; c.beginPath(); c.arc(x, y, r || 7, 0, 6.283); c.stroke(); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
function label(c, s, x, y, col, align) { c.fillStyle = col || C.mute; c.font = FONT; c.textAlign = align || 'left'; c.fillText(s, x, y); }
function arrow(c, x0, y0, x1, y1, col, lw, dash) {
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw || 2; c.setLineDash(dash || []);
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]);
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 4) return;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - 9 * Math.cos(a - 0.4), y1 - 9 * Math.sin(a - 0.4)); c.lineTo(x1 - 9 * Math.cos(a + 0.4), y1 - 9 * Math.sin(a + 0.4)); c.closePath(); c.fill();
}
function fillPoly(c, f, P, col, alpha) { if (!P.length) return; c.globalAlpha = alpha == null ? 1 : alpha; c.fillStyle = col; c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(f.X(x), f.Y(y)) : c.moveTo(f.X(x), f.Y(y)))); c.closePath(); c.fill(); c.globalAlpha = 1; }
const MARG = [28, 14, 40, 50];
const local = (cv, e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
// a contour of the output Q = A·x^a·y^(1−a) at level q, as points (x, y) for x in [x0, x1]
function qContour(p, q, x0, x1, yMax) { const P = []; for (let i = 0; i <= 120; i++) { const x = x0 + (x1 - x0) * i / 120; if (x <= 0) continue; const y = Math.pow(q / (p.A * Math.pow(x, p.a)), 1 / (1 - p.a)); P.push([x, y <= yMax * 1.5 ? y : null]); } return P; }

/* ═════════ ch1: bowls and hills ═════════ */
(function ch1() {
  const cv = $('#c1Cv'), d = DF.ch1, starts = { convex: [-1.9, 0.9], nonconvex: d.start.slice() }, heat = {}, scat = {};
  let S = { surf: d.surf, start: starts[d.surf].slice(), shown: false };
  const surf = () => M.SURF[S.surf];
  function heatImg(key) {
    if (heat[key]) return heat[key];
    const Sf = M.SURF[key], [x0, x1, y0, y1] = Sf.box, nx = 120, ny = Math.round(120 * (y1 - y0) / (x1 - x0)), vals = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) vals.push(Sf.f(x0 + (x1 - x0) * (i + 0.5) / nx, y1 - (y1 - y0) * (j + 0.5) / ny));
    const tr = key === 'convex' ? v => Math.log(v) : v => v, lo = Math.min(...vals.map(tr)), hi = Math.max(...vals.map(tr));
    const oc = document.createElement('canvas'); oc.width = nx; oc.height = ny; const g = oc.getContext('2d'), im = g.createImageData(nx, ny);
    vals.forEach((v, k) => { const u = (tr(v) - lo) / (hi - lo), s = Math.pow(u, 0.8); im.data[4 * k] = 20 + 70 * s; im.data[4 * k + 1] = 28 + 95 * s; im.data[4 * k + 2] = 48 + 130 * s; im.data[4 * k + 3] = 255; });
    g.putImageData(im, 0, 0); heat[key] = oc; return oc;
  }
  const scatter = key => scat[key] || (scat[key] = M.scatter(M.SURF[key], d.grid));
  function update() {
    const Sf = surf(), r = M.descend(Sf, S.start[0], S.start[1]), sc = scatter(S.surf), best = sc.mins[sc.best], ev = M.eig2(Sf.h(S.start[0], S.start[1]));
    S.r = r; S.sc = sc;
    put('#c1F', fmt(r.f, 3)); put('#c1It', t('u.steps', { v: r.it })); put('#c1Eig', fmt(ev[0], 2)); put('#c1Share', pc(sc.share));
    let say;
    if (S.shown) say = t('ch1.say.scat', { k: sc.mins.length, s: pc(sc.share) });
    else if (S.surf === 'convex') say = t('ch1.say.cvx', { n: r.it, x: fmt(r.x, 3), y: fmt(r.y, 3), f: fmt(r.f, 3) });
    else say = t(Math.hypot(r.x - best.x, r.y - best.y) < 0.05 ? 'ch1.say.glob' : 'ch1.say.loc', { f: fmt(r.f, 3), g: fmt(best.f, 3) });
    putHTML('#c1Say', say);
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), Sf = surf(), [x0, x1, y0, y1] = Sf.box, m = 12;
    // equal scales on both axes, the box centred in the canvas
    const u = Math.min((w - 2 * m) / (x1 - x0), (h - 2 * m) / (y1 - y0)), ox = (w - u * (x1 - x0)) / 2, oy = (h - u * (y1 - y0)) / 2;
    const X = x => ox + (x - x0) * u, YY = y => oy + (y1 - y) * u;
    c.imageSmoothingEnabled = true; c.drawImage(heatImg(S.surf), X(x0), YY(y1), X(x1) - X(x0), YY(y0) - YY(y1));
    S.map = { ix: px => x0 + (px - ox) / u, iy: py => y1 - (py - oy) / u };
    const sc = S.sc, cols = [C.gold, C.violet, C.cyan];
    if (S.shown) sc.ends.forEach(e => dot(c, X(e.sx), YY(e.sy), e.m === sc.best ? C.green : cols[e.m % 3], 3.2));
    sc.mins.forEach((m, i) => { if (i === sc.best) ring(c, X(m.x), YY(m.y), C.green, 9); });
    const P = S.r.path; c.strokeStyle = C.gold; c.lineWidth = 2.2; c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(X(x), YY(y)) : c.moveTo(X(x), YY(y)))); c.stroke();
    dot(c, X(S.r.x), YY(S.r.y), C.ink, 5);
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(X(S.start[0]), YY(S.start[1]), 7, 0, 6.283); c.stroke();
  } });
  function setFrom(e) {
    if (!S.map) return; const [px, py] = local(cv, e), [x0, x1, y0, y1] = surf().box;
    S.start = [Math.min(x1, Math.max(x0, S.map.ix(px))), Math.min(y1, Math.max(y0, S.map.iy(py)))]; S.shown = false; update();
  }
  let down = false;
  cv.addEventListener('pointerdown', e => { down = true; setFrom(e); });
  cv.addEventListener('pointermove', e => { if (down) setFrom(e); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => cv.addEventListener(ev, () => { down = false; }));
  onAll(radios('c1S'), 'change', () => { S.surf = radioVal('c1S'); S.start = starts[S.surf].slice(); S.shown = false; update(); });
  $('#c1Sc').addEventListener('click', () => { S.shown = true; update(); });
  $('#c1Reset').addEventListener('click', () => { setRadio('c1S', d.surf); S = { surf: d.surf, start: starts[d.surf].slice(), shown: false }; update(); });
  langHooks.push(update); update();
})();

/* ═════════ ch2: a budget split between two inputs ═════════ */
(function ch2() {
  const cv = $('#c2Cv'), d = DF.ch2; let S = {};
  function update() {
    const p = Object.assign({}, d, { I: val('c2I'), px: val('c2Px') }), s = val('c2S'), o = M.budgetOpt(p), cur = M.budgetAt(p, s);
    out('c2I', t('u.yuan', { v: fmt(p.I, 0) })); out('c2Px', t('u.yuan', { v: fmt(p.px, 0) })); out('c2S', pc(s));
    S = { p, s, o, cur };
    put('#c2Q', t('u.cup', { v: fmt(cur.Q, 1) })); put('#c2Qs', t('u.cup', { v: fmt(o.Q, 1) })); put('#c2Lam', fmt(o.lam, 3)); put('#c2Mc', t('u.yuan', { v: fmt(o.mc, 2) }));
    let say;
    if (Math.abs(s - p.a) < 1e-6) say = t('ch2.say.opt', { a: pc(p.a), l: fmt(o.lam, 3) });
    else if (cur.ratio > 1) say = t('ch2.say.left', { r: t('u.x', { v: fmt(cur.ratio, 2) }) });
    else say = t('ch2.say.right', { r: t('u.x', { v: fmt(1 / cur.ratio, 2) }) });
    putHTML('#c2Say', say); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = S.p, xi = p.I / p.px, yi = p.I / p.py, f = frame(w, h, MARG, 0, xi * 1.15, 0, yi * 1.12);
    xTicks(c, f, tk(0, f.x1, 6)); yTicks(c, f, tk(0, f.y1, 5)); axes(c, f, t('dg.tangent.x'), t('dg.tangent.y'));
    clip(c, f, () => {
      for (const k of [0.7, 1.3]) line(c, qContour(p, S.o.Q * k, 0.2, f.x1, f.y1), f, C.mute, 1, [3, 4]);
      line(c, qContour(p, S.o.Q, 0.2, f.x1, f.y1), f, C.ink, 1.4);
      if (Math.abs(S.cur.Q - S.o.Q) > 1e-6) line(c, qContour(p, S.cur.Q, 0.2, f.x1, f.y1), f, C.gold, 1, [2, 3]);
      line(c, [[0, yi], [xi, 0]], f, C.cyan, 2.2);
    });
    dot(c, f.X(S.o.x), f.Y(S.o.y), C.green, 6);
    // gradients drawn as normals in pixel space: a data-space gradient (gx, gy) becomes (gx / sx, gy / sy) on screen,
    // so it stays perpendicular to its curve whatever the two axis scales are; parallel gradients stay parallel
    const sx = (f.R - f.L) / (f.x1 - f.x0), sy = (f.B - f.T) / (f.y1 - f.y0), scr = v => [v[0] / sx, v[1] / sy];
    const g = scr(M.prodGrad(p, S.cur.x, S.cur.y)), gg = scr([p.px, p.py]), go = scr([p.px * S.o.lam, p.py * S.o.lam]);
    const gl = Math.hypot(g[0], g[1]), bl = Math.hypot(gg[0], gg[1]), base = 38;
    const lq = Math.min(95, base * gl / Math.hypot(go[0], go[1])), px = f.X(S.cur.x), py = f.Y(S.cur.y);
    // gold (wide) under violet (narrow, shorter), so at the tangent point both stay visible
    arrow(c, px, py, px + lq * g[0] / gl, py - lq * g[1] / gl, C.gold, 4.5);
    arrow(c, px, py, px + 0.7 * base * gg[0] / bl, py - 0.7 * base * gg[1] / bl, C.violet, 2);
    dot(c, px, py, C.ink, 5);
  } });
  onAll(['c2I', 'c2Px', 'c2S'].map(i => $('#' + i)), 'input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch3: caps on machine and staff hours (KKT) ═════════ */
(function ch3() {
  const cv = $('#c3Cv'), d = DF.ch2; let S = {};
  // the feasible polygon: the box [0, X] × [0, Y] cut by px·x + py·y ≤ I (Sutherland–Hodgman against one half-plane)
  function region(p) {
    const box = [[0, 0], [p.X, 0], [p.X, p.Y], [0, p.Y]], inside = q => p.px * q[0] + p.py * q[1] <= p.I + 1e-9, o = [];
    for (let i = 0; i < 4; i++) {
      const a = box[i], b = box[(i + 1) % 4], ia = inside(a), ib = inside(b);
      if (ia) o.push(a);
      if (ia !== ib) { const fa = p.px * a[0] + p.py * a[1] - p.I, fb = p.px * b[0] + p.py * b[1] - p.I, s = fa / (fa - fb); o.push([a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1])]); }
    }
    return o;
  }
  function update() {
    const p = Object.assign({}, d, { I: val('c3I'), X: val('c3X'), Y: val('c3Y') }), r = M.capOpt(p);
    out('c3I', t('u.yuan', { v: fmt(p.I, 0) })); out('c3Y', t('u.h', { v: fmt(p.Y, 0) })); out('c3X', t('u.h', { v: fmt(p.X, 0) }));
    S = { p, r };
    put('#c3Q', t('u.cup', { v: fmt(r.Q, 1) })); put('#c3Lam', fmt(r.lam, 3)); put('#c3My', fmt(r.my, 2)); put('#c3Mx', fmt(r.mx, 2));
    const v = { l: fmt(r.lam, 3), x: fmt(r.x, 1), y: fmt(r.y, 1), s: fmt(r.slack.B, 0), m: fmt(r.act === 'BX' ? r.mx : r.my, 2) };
    putHTML('#c3Say', t('ch3.say.' + r.act, v)); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = S.p, r = S.r, xm = Math.max(p.I / p.px, p.X) * 1.1, ym = Math.max(p.I / p.py, p.Y) * 1.1, f = frame(w, h, MARG, 0, xm, 0, ym);
    xTicks(c, f, tk(0, f.x1, 6)); yTicks(c, f, tk(0, f.y1, 5)); axes(c, f, t('dg.tangent.x'), t('dg.tangent.y'));
    fillPoly(c, f, region(p), C.fill, 0.75);
    const act = { B: r.slack.B < 1e-6, X: r.slack.X < 1e-6, Y: r.slack.Y < 1e-6 };
    clip(c, f, () => {
      line(c, qContour(p, r.Q, 0.2, f.x1, f.y1), f, C.ink, 1.2, [3, 3]);
      line(c, [[0, p.I / p.py], [p.I / p.px, 0]], f, act.B ? C.red : C.cyan, act.B ? 2.4 : 1.4, act.B ? [] : [5, 4]);
      line(c, [[p.X, 0], [p.X, f.y1]], f, act.X ? C.red : C.mute, act.X ? 2.4 : 1.2, act.X ? [] : [5, 4]);
      line(c, [[0, p.Y], [f.x1, p.Y]], f, act.Y ? C.red : C.mute, act.Y ? 2.4 : 1.2, act.Y ? [] : [5, 4]);
    });
    dot(c, f.X(r.x), f.Y(r.y), C.ink, 6);
  } });
  onAll(['c3I', 'c3Y', 'c3X'].map(i => $('#' + i)), 'input', update);
  langHooks.push(update); update();
})();

/* shared by ch4 and ch8: draw the bakery polygon with its constraint lines */
function bakeryFrame(w, h) { return eqBox(w, h, [20, 14, 40, 46], 0, 62, 0, 56); }
function drawBakery(c, f) {
  xTicks(c, f, tk(0, 60, 6)); yTicks(c, f, tk(0, 55, 5)); axes(c, f, t('dg.vertex.x'), t('dg.vertex.y'));
  fillPoly(c, f, M.polygon().map(v => [v[0], v[1]]), C.fill, 0.75);
  clip(c, f, () => {
    line(c, [[30, 40], [55, -10]], f, C.mute, 1, [3, 4]); line(c, [[-5, 65], [65, -5]], f, C.mute, 1, [3, 4]); line(c, [[-10, 160 / 3], [65, 85 / 3]], f, C.mute, 1, [3, 4]);
  });
}

/* ═════════ ch4: linear programming, corners and the simplex path ═════════ */
(function ch4() {
  const cv = $('#c4Cv'); let S = {};
  const keys = ['fl', 'ov', 'ha'];
  function update() {
    const cx = val('c4Cx'), cy = val('c4Cy'), c = [cx, cy], r = M.bakery(c), bv = M.bestVertex(c);
    out('c4Cx', t('u.yuan', { v: cx })); out('c4Cy', t('u.yuan', { v: cy }));
    S = { c, r, bv };
    put('#c4XY', '(' + fmt(r.x[0], 0) + ', ' + fmt(r.x[1], 0) + ')'); put('#c4Obj', t('u.yuan', { v: fmt(r.obj, 0) })); put('#c4Piv', String(r.pivots));
    put('#c4Du', r.y.map(v => fmt(v, 1)).join(' / '));
    const act = M.BAKERY.map((q, i) => (Math.abs(q.a[0] * r.x[0] + q.a[1] * r.x[1] - q.b) < 1e-7 ? t('ch4.nm.' + keys[i]) : null)).filter(Boolean);
    putHTML('#c4Say', bv.ties > 1 ? t('ch4.say.tie', { v: fmt(r.obj, 0) }) : t('ch4.say.one', { x: fmt(r.x[0], 0), y: fmt(r.x[1], 0), act: act.join(t('ch4.nm.and')), p: r.pivots }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = bakeryFrame(w, h), r = S.r, cc = S.c;
    drawBakery(c, f);
    // the iso-profit line through the optimum
    clip(c, f, () => { const v = r.obj; line(c, cc[1] > 0 ? [[-5, (v + 5 * cc[0]) / cc[1]], [70, (v - 70 * cc[0]) / cc[1]]] : [], f, C.gold, 1.8, [6, 4]); });
    // the simplex path
    for (let i = 1; i < r.path.length; i++) { const a = r.path[i - 1], b = r.path[i]; arrow(c, f.X(a[0]), f.Y(a[1]), f.X(b[0]), f.Y(b[1]), C.cyan, 2.4); }
    M.polygon().forEach(v => dot(c, f.X(v[0]), f.Y(v[1]), C.mute, 3.5));
    dot(c, f.X(r.x[0]), f.Y(r.x[1]), C.ink, 6.5);
    // the shadow price on each constraint edge (at the middle of its side of the polygon)
    const mids = [[45, 10, 10, 0], [27.5, 32.5, 8, -2], [7.5, 47.5, 0, 12]];
    mids.forEach(([x, y, dx, dy], i) => label(c, t('u.yuan', { v: fmt(r.y[i], 1) }), f.X(x) + dx, f.Y(y) - dy, r.y[i] > 1e-9 ? C.violet : C.mute, 'left'));
  } });
  onAll(['c4Cx', 'c4Cy'].map(i => $('#' + i)), 'input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch5: four-plant dispatch; the price is the dual ═════════ */
(function ch5() {
  const cv = $('#c5Cv'), d = DF.ch5; let S = {};
  function update() {
    const D = val('c5D'), Ev = val('c5E'), E = Ev >= d.Eoff ? null : Ev, r = M.dispatch(D, E);
    out('c5D', t('u.gw', { v: fmt(D, 0) })); out('c5E', E == null ? t('ch5.ctl.Eoff') : t('u.kt', { v: fmt(E, 1) }));
    S = { D, E, r };
    if (r.status !== 'opt') {
      ['#c5P', '#c5C', '#c5Cost', '#c5Co2'].forEach(s => put(s, t('u.none')));
      putHTML('#c5Say', t('ch5.say.inf', { w: t(D > M.sum(M.PLANTS.map(q => q.cap)) ? 'ch5.say.infD' : 'ch5.say.infE') })); sim.dirty = true; return;
    }
    // cost is in thousand yuan per hour: Chinese reads it in 万元 (÷10), English in million yuan (÷1000)
    const cost = effLang() === 'zh' ? t('u.wan', { v: fmt(r.cost / 10, 0) }) : t('u.mil', { v: fmt(r.cost / 1000, 2) });
    const cr = E == null ? [0, 0] : M.carbonRange(D, E), ctie = cr[1] - cr[0] > 1;
    put('#c5P', t('u.price', { v: fmt(r.price, 0) })); put('#c5C', ctie ? t('u.tco2', { v: fmt(cr[0], 0) + '–' + fmt(cr[1], 0) }) : t('u.tco2', { v: fmt(r.carbon, 0) })); put('#c5Cost', cost); put('#c5Co2', t('u.kt', { v: fmt(r.co2, 1) }));
    const rg = M.priceRange(D, E);
    let say;
    if (ctie) say = t('ch5.say.ctie', { lo: t('u.tco2', { v: fmt(cr[0], 0) }), hi: t('u.tco2', { v: fmt(cr[1], 0) }) });
    else if (isFinite(rg[0]) && isFinite(rg[1]) && rg[1] - rg[0] > 1) say = t('ch5.say.tie', { lo: t('u.price', { v: fmt(rg[0], 0) }), hi: t('u.price', { v: fmt(rg[1], 0) }) });
    else if (r.carbon > 0.5) say = t('ch5.say.cap', { c: t('u.tco2', { v: fmt(r.carbon, 0) }), k: t('u.price', { v: fmt(r.carbon * M.PLANTS[1].co2, 0) }), p: t('u.price', { v: fmt(r.price, 0) }) });
    else {
      let m = -1; M.PLANTS.forEach((q, i) => { if (r.g[i] > 1e-7 && r.g[i] < q.cap - 1e-7) m = i; });
      if (m < 0) M.PLANTS.forEach((q, i) => { if (r.g[i] > 1e-7) m = i; });
      say = t('ch5.say.ok', { m: t('ch5.pl.' + M.PLANTS[m].key), p: t('u.price', { v: fmt(r.price, 0) }) });
    }
    putHTML('#c5Say', say); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = S.r, f = frame(w, h, [28, 14, 40, 56], 0, 48, 0, 1000);
    xTicks(c, f, tk(0, 48, 6)); yTicks(c, f, tk(0, 1000, 5)); axes(c, f, t('u.gw', { v: '' }).trim() + ' →', '↑ ' + t('u.price', { v: '' }).trim());
    const tau = r.status === 'opt' ? r.carbon : 0, P = M.PLANTS.map((q, i) => ({ q, i, eff: q.cost + tau * q.co2 })).sort((a, b) => a.eff - b.eff || a.i - b.i);
    let x = 0;
    for (const { q, i, eff } of P) {
      const g = r.status === 'opt' ? r.g[i] : 0, X0 = f.X(x), X1 = f.X(x + q.cap), Xg = f.X(x + g), Y = f.Y(eff);
      c.fillStyle = C.fill; c.fillRect(X0 + 1, Y, X1 - X0 - 2, f.B - Y);
      if (g > 1e-7) { c.fillStyle = 'rgba(99,199,230,.55)'; c.fillRect(X0 + 1, Y, Math.max(0, Xg - X0 - 1), f.B - Y); }
      if (tau > 0.5 && q.co2 > 0) { c.fillStyle = 'rgba(240,122,109,.75)'; c.fillRect(X0 + 1, Y, X1 - X0 - 2, f.Y(q.cost) - Y); }
      const name = t('ch5.pl.' + q.key); c.font = FONT; if (c.measureText(name).width < X1 - X0 - 6) label(c, name, (X0 + X1) / 2, Y - 10, C.ink, 'center');
      x += q.cap;
    }
    c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(f.X(S.D), f.T); c.lineTo(f.X(S.D), f.B); c.stroke();
    if (r.status === 'opt') { c.strokeStyle = C.gold; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(f.L, f.Y(r.price)); c.lineTo(f.R, f.Y(r.price)); c.stroke(); c.setLineDash([]); }
  } });
  onAll(['c5D', 'c5E'].map(i => $('#' + i)), 'input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch6: SGD, batch size and step ═════════ */
(function ch6() {
  const cv = $('#c6Cv'), cv2 = $('#c6Cv2'), d = DF.ch6, Dt = M.sgdData(d); let curve = null, S = {}, draws = 0;
  const getCurve = () => curve || (curve = M.batchCurve(Dt, d.maxSteps));
  function update() {
    const B = M.BATCHES[val('c6B')], eta = M.ETAS[val('c6E')], bc = getCurve().find(z => z.B === B);
    out('c6B', String(B)); out('c6E', String(eta));
    const reach = M.sgdExpected(Dt, B, eta, d.maxSteps, Dt.target), steps = reach.steps, floor = reach.diverged ? Infinity : M.sgdFloorExact(Dt, B, eta);
    const show = isFinite(steps) ? Math.max(40, Math.ceil(steps * 1.6)) : 3000, ex = M.sgdExpected(Dt, B, eta, show).curve, run = M.sgdPath(Dt, B, eta, show, d.runSeed + draws);
    S = { B, eta, steps, ex, run, show, div: reach.diverged };
    put('#c6S', isFinite(steps) ? t('u.steps', { v: fmt(steps, 0) }) : t('u.none')); put('#c6N', isFinite(steps) ? t('u.ex', { v: fmt(steps * B, 0) }) : t('u.none'));
    put('#c6F', sig(floor)); put('#c6Best', String(bc.eta));
    let say;
    if (reach.diverged) say = t('ch6.say.div');
    else if (floor > Dt.target) say = t('ch6.say.noisy', { f: sig(floor) });
    else if (!isFinite(steps)) say = t('ch6.say.slow', { m: fmt(d.maxSteps, 0) });
    else say = t('ch6.say.ok', { b: B, e: eta, s: t('u.steps', { v: fmt(steps, 0) }), n: t('u.ex', { v: fmt(steps * B, 0) }) });
    putHTML('#c6Say', say); sim.dirty = true;
  }
  const lg = x => Math.log10(Math.max(x, 1e-12));
  const sim = reg([cv, cv2], { draw() {
    { const { c, w, h } = fit(cv), lo = -5, hi = 1, f = frame(w, h, MARG, 0, S.show, lo, hi);
      xTicks(c, f, tk(0, S.show, 5)); yTicks(c, f, logTicks(lo, hi).map(([e]) => [e, e < 0 ? '1e' + e : fmt(Math.pow(10, e), 0)])); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      clip(c, f, () => {
        line(c, S.run.map((v, i) => [i, lg(v)]), f, 'rgba(99,199,230,.7)', 1.2);
        line(c, S.ex.map((v, i) => [i, lg(v)]), f, C.gold, 2.4);
        line(c, [[0, lg(Dt.target)], [S.show, lg(Dt.target)]], f, C.red, 1.4, [6, 4]);
      });
    }
    { const { c, w, h } = fit(cv2), bc = getCurve(), f = frame(w, h, MARG, 0, Math.log2(512), 1, 4);
      xTicks(c, f, M.BATCHES.map(B => [Math.log2(B), String(B)])); yTicks(c, f, logTicks(1, 4)); axes(c, f, t('ch6.cv2.x'), t('ch6.cv2.y'));
      clip(c, f, () => {
        line(c, bc.map(z => [Math.log2(z.B), lg(z.steps)]), f, C.gold, 2.2); line(c, bc.map(z => [Math.log2(z.B), lg(z.examples)]), f, C.cyan, 2.2);
        bc.forEach(z => { dot(c, f.X(Math.log2(z.B)), f.Y(lg(z.steps)), C.gold, 3.5); dot(c, f.X(Math.log2(z.B)), f.Y(lg(z.examples)), C.cyan, 3.5); });
        c.strokeStyle = C.ink; c.lineWidth = 1.2; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(f.X(Math.log2(S.B)), f.T); c.lineTo(f.X(Math.log2(S.B)), f.B); c.stroke(); c.setLineDash([]);
      });
    }
  } });
  onAll(['c6B', 'c6E'].map(i => $('#' + i)), 'input', update);
  $('#c6Go').addEventListener('click', () => { draws++; update(); });
  langHooks.push(update); update();
})();

/* ═════════ ch7: knapsack by branch and bound ═════════ */
(function ch7() {
  const cv = $('#c7Cv'), d = DF.ch7, cache = {}; let S = {};
  const run = (n, kind) => { const k = kind + n; if (!cache[k]) { const K = M.items(n, kind, d.seed); cache[k] = { K, b: M.bnb(K), l: M.lpKnap(K) }; } return cache[k]; };
  function update() {
    const n = val('c7N'), kind = radioVal('c7K'), r = run(n, kind);
    out('c7N', String(n)); S = { n, kind };
    put('#c7Nodes', t('u.nodes', { v: fmt(r.b.nodes, 0) })); put('#c7All', fmt(Math.pow(2, n), 0)); put('#c7Best', fmt(r.b.best, 0)); put('#c7Lp', fmt(r.l.val, 1)); put('#c7Down', fmt(r.l.down, 0));
    const v = { n, a: fmt(Math.pow(2, n), 0), k: fmt(r.b.nodes, 0), v: fmt(r.b.best, 0), u: fmt(r.l.val, 1) };
    putHTML('#c7Say', t(kind === 'unc' ? 'ch7.say.ok' : 'ch7.say.hard', v)); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, MARG, d.nMin, d.nMax, 0, 11);
    xTicks(c, f, tk(d.nMin, d.nMax, 6)); yTicks(c, f, logTicks(0, 11).filter(([e]) => e % 2 === 0).map(([e]) => [e, e < 6 ? fmt(Math.pow(10, e), 0) : '1e' + e])); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    const ns = []; for (let n = d.nMin; n <= d.nMax; n++) ns.push(n);
    clip(c, f, () => {
      line(c, ns.map(n => [n, n * Math.LOG10E * Math.LN2]), f, C.mute, 1.6, [5, 4]);
      line(c, ns.map(n => [n, Math.log10(run(n, 'unc').b.nodes)]), f, C.gold, 2.2);
      line(c, ns.map(n => [n, Math.log10(run(n, 'corr').b.nodes)]), f, C.cyan, 2.2);
    });
    const y = Math.log10(run(S.n, S.kind).b.nodes); ring(c, f.X(S.n), f.Y(y), S.kind === 'unc' ? C.gold : C.cyan, 8); dot(c, f.X(S.n), f.Y(S.n * Math.LOG10E * Math.LN2), C.mute, 4);
  } });
  $('#c7N').addEventListener('input', update); onAll(radios('c7K'), 'change', update);
  langHooks.push(update); update();
})();

/* ═════════ ch8: the log-barrier central path ═════════ */
(function ch8() {
  const cv = $('#c8Cv'), d = DF.ch8, c0 = DF.ch4.c, cp = M.centralPath(c0, d.t0, d.mu, d.t0 * Math.pow(d.mu, d.kMax)), lp = M.bakery(c0); let S = {};
  function update() {
    const k = val('c8T'), pt = cp.P[k + 1], newt = cp.P.slice(1, k + 2).reduce((s, q) => s + q.newton, 0), obj = c0[0] * pt.x[0] + c0[1] * pt.x[1], gap = 5 / pt.t;
    out('c8T', String(+pt.t.toPrecision(6))); S = { k };
    put('#c8Gap', t('u.yuan', { v: fmt(gap, 1) })); put('#c8Obj', t('u.yuan', { v: fmt(obj, 1) })); put('#c8Miss', t('u.yuan', { v: fmt(lp.obj - obj, 1) })); put('#c8Newt', String(newt));
    putHTML('#c8Say', t('ch8.say.ok', { t: String(+pt.t.toPrecision(6)), x: fmt(pt.x[0], 2), y: fmt(pt.x[1], 2), v: fmt(obj, 1), d: fmt(lp.obj - obj, 1), g: fmt(gap, 1), n: newt })); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = bakeryFrame(w, h);
    drawBakery(c, f);
    line(c, lp.path, f, C.cyan, 2, [6, 4]);
    line(c, cp.P.slice(0, S.k + 2).map(q => q.x), f, C.gold, 2.4);
    cp.P.slice(0, S.k + 2).forEach(q => dot(c, f.X(q.x[0]), f.Y(q.x[1]), C.gold, 2.6));
    ring(c, f.X(lp.x[0]), f.Y(lp.x[1]), C.green, 8);
    const q = cp.P[S.k + 1]; dot(c, f.X(q.x[0]), f.Y(q.x[1]), C.ink, 6);
  } });
  $('#c8T').addEventListener('input', update);
  langHooks.push(update); update();
})();

applyLang();
requestAnimationFrame(loop);
})();
