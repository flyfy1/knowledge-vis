/* How much is really in a big table: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials
   (figures/dg-*.html, written by tools/diagrams.cjs). The runtime head follows
   investment/portfolio/how-much-risk-is-worth-taking/app.js. Labs start from M.DEFAULTS (the same seeds and sizes as
   bindings.cjs), so an untouched lab shows the numbers in the prose; "再抽一次" moves on to the next seed. */
(() => {
'use strict';
const M = window.TableModels, DF = M.DEFAULTS;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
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
const pc = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 1 : d) });
const deg = x => t('u.deg', { v: fmt(x, 1) });
const times = (x, d) => t('u.x', { v: fmt(x, d == null ? 2 : d) });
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
// equal-aspect frame centred on (cx, cy) covering at least ±ex horizontally and ±ey vertically
function eqFrame(w, h, m, cx, cy, ex, ey) {
  const W = w - m[1] - m[3], H = h - m[0] - m[2], u = Math.min(W / (2 * ex), H / (2 * ey));
  const hx = W / (2 * u), hy = H / (2 * u);
  return frame(w, h, m, cx - hx, cx + hx, cy - hy, cy + hy);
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
function line(c, P, f, col, lw, dash) { c.strokeStyle = col; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); let first = true; for (const [x, y] of P) { if (y == null || !isFinite(y)) { first = true; continue; } const px = f.X(x), py = f.Y(y); if (first) c.moveTo(px, py); else c.lineTo(px, py); first = false; } c.stroke(); c.setLineDash([]); }
function dot(c, x, y, col, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 4.5, 0, 6.283); c.fill(); }
function ring(c, x, y, col, r) { c.strokeStyle = col; c.lineWidth = 1.8; c.beginPath(); c.arc(x, y, r || 7, 0, 6.283); c.stroke(); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
function vline(c, f, x, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.4; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); }
function label(c, s, x, y, col, align) { c.fillStyle = col || C.mute; c.font = FONT; c.textAlign = align || 'left'; c.fillText(s, x, y); }
function arrow(c, x0, y0, x1, y1, col, lw, dash) {
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw || 2; c.setLineDash(dash || []);
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]);
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 4) return;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - 9 * Math.cos(a - 0.4), y1 - 9 * Math.sin(a - 0.4)); c.lineTo(x1 - 9 * Math.cos(a + 0.4), y1 - 9 * Math.sin(a + 0.4)); c.closePath(); c.fill();
}
const MARG = [28, 14, 40, 50];
// pointer → canvas-local coordinates
const local = (cv, e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

/* ═════════ ch1: a 2 × 2 matrix acting on the unit circle ═════════ */
(function ch1() {
  const cv = $('#c1Cv'), ids = ['c1A', 'c1B', 'c1C', 'c1D']; let S = {};
  function update() {
    const [a, b, c, d] = ids.map(val), s = M.svd2(a, b, c, d), st = +radioVal('c1St');
    ids.forEach(i => out(i, fmt(val(i), 1)));
    S = { a, b, c, d, s, st };
    put('#c1S1', fmt(s.s1, 3)); put('#c1S2', fmt(s.s2, 3)); put('#c1Det', fmt(s.s1 * s.s2, 2) + ' / ' + fmt(Math.abs(s.det), 2)); put('#c1Cond', isFinite(s.cond) ? fmt(s.cond, 2) : '∞');
    const cls = s.s2 < 1e-9 ? 'sing' : s.det < 0 ? 'refl' : 'ok';
    putHTML('#c1Say', t('ch1.say.' + cls, { s1: fmt(s.s1, 3), s2: fmt(s.s2, 3), p: fmt(s.s1 * s.s2, 2), d: fmt(cls === 'refl' ? s.det : Math.abs(s.det), 2) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), s = S.s, ex = Math.max(1.3, s.s1 * 1.12);
    const f = eqFrame(w, h, [14, 14, 14, 14], 0, 0, ex, ex);
    const Vt = [[s.v1[0], s.v1[1]], [s.v2[0], s.v2[1]]], U = [[s.u1[0], s.u2[0]], [s.u1[1], s.u2[1]]];
    const ap = (A, p) => [A[0][0] * p[0] + A[0][1] * p[1], A[1][0] * p[0] + A[1][1] * p[1]];
    const stage = [p => p, p => ap(Vt, p), p => { const q = ap(Vt, p); return [s.s1 * q[0], s.s2 * q[1]]; }, p => { const q = ap(Vt, p); return ap(U, [s.s1 * q[0], s.s2 * q[1]]); }][S.st];
    // grid
    c.strokeStyle = C.grid; c.lineWidth = 1;
    for (let g = Math.ceil(f.x0); g <= f.x1; g++) { c.beginPath(); c.moveTo(f.X(g), f.T); c.lineTo(f.X(g), f.B); c.stroke(); }
    for (let g = Math.ceil(f.y0); g <= f.y1; g++) { c.beginPath(); c.moveTo(f.L, f.Y(g)); c.lineTo(f.R, f.Y(g)); c.stroke(); }
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.X(0), f.T); c.lineTo(f.X(0), f.B); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
    const circ = [], img = []; for (let k = 0; k <= 96; k++) { const a = k / 96 * 2 * Math.PI, p = [Math.cos(a), Math.sin(a)]; circ.push(p); img.push(stage(p)); }
    line(c, circ, f, C.mute, 1.4, [4, 4]);
    c.fillStyle = 'rgba(233,185,73,.10)'; c.beginPath(); img.forEach((p, i) => { if (i) c.lineTo(f.X(p[0]), f.Y(p[1])); else c.moveTo(f.X(p[0]), f.Y(p[1])); }); c.fill();
    line(c, img, f, C.gold, 2.4);
    const O = [f.X(0), f.Y(0)];
    if (S.st > 0) { arrow(c, O[0], O[1], f.X(s.v1[0]), f.Y(s.v1[1]), C.cyan, 1.6, [5, 4]); arrow(c, O[0], O[1], f.X(s.v2[0]), f.Y(s.v2[1]), C.cyan, 1.6, [5, 4]); }
    const w1 = stage(s.v1), w2 = stage(s.v2), col = S.st === 0 ? C.cyan : C.violet;
    arrow(c, O[0], O[1], f.X(w1[0]), f.Y(w1[1]), col, 2.6); arrow(c, O[0], O[1], f.X(w2[0]), f.Y(w2[1]), col, 2.6);
    // a marker point shows turning and flipping
    const m0 = stage([Math.cos(0.35), Math.sin(0.35)]); dot(c, f.X(m0[0]), f.Y(m0[1]), C.red, 5);
  } });
  onAll(ids.map(i => $('#' + i)), 'input', update); onAll(radios('c1St'), 'change', update);
  const setM = (a, b, c, d) => { [a, b, c, d].forEach((v, i) => { $('#' + ids[i]).value = v; }); update(); };
  $('#c1Shear').addEventListener('click', () => setM(1, 1, 0, 1));
  $('#c1Flip').addEventListener('click', () => setM(1, 2, 2, 1));
  $('#c1Reset').addEventListener('click', () => { setRadio('c1St', 3); setM(DF.ch1.a, DF.ch1.b, DF.ch1.c, DF.ch1.d); });
  langHooks.push(update); update();
})();

/* ═════════ ch2: the rank of the Mona Lisa ═════════ */
(function ch2() {
  const cv = $('#c2Cv'), sp = $('#c2Sp'), W = M.IMG_W, H = M.IMG_H, mn = W * H; let S = {};
  const off = document.createElement('canvas'); off.width = W; off.height = H;
  const offK = document.createElement('canvas'); offK.width = W; offK.height = H;
  const paint = (cnv, A) => { const g = cnv.getContext('2d'), im = g.createImageData(W, H); for (let i = 0; i < H; i++) for (let j = 0; j < W; j++) { const v = Math.max(0, Math.min(255, Math.round(A[i][j]))), p = 4 * (i * W + j); im.data[p] = im.data[p + 1] = im.data[p + 2] = v; im.data[p + 3] = 255; } g.putImageData(im, 0, 0); };
  let lastSrc = null;
  function update() {
    const k = val('c2K'), src = radioVal('c2Src'), Sv = M.imageSVD(src, DF.ch2.noiseSeed), A = src === 'noise' ? M.noiseImage(DF.ch2.noiseSeed) : M.image();
    if (src !== lastSrc) { paint(off, A); lastSrc = src; }
    paint(offK, M.lowRank(Sv, k));
    const e = M.tailErr(Sv.s, k), st = M.storage(H, W, k);
    S = { k, src, s: Sv.s };
    out('c2K', String(k));
    put('#c2Err', pc(e)); put('#c2Store', t('u.n', { v: fmt(st, 0) })); put('#c2Share', pc(st / mn, 0)); put('#c2Eff', fmt(M.effRank(Sv.s), 1));
    const cls = src === 'noise' ? 'noise' : st > mn ? 'over' : 'ok';
    putHTML('#c2Say', t('ch2.say.' + cls, { k, e: pc(e), s: fmt(st, 0), p: pc(st / mn, 0), r: 64 - k }));
    simI.dirty = true; simS.dirty = true;
  }
  const simI = reg(cv, { draw() {
    const { c, w, h } = fit(cv), gap = 16, top = 26, sc = Math.min((w - gap - 8) / (2 * W), (h - top - 8) / H), iw = W * sc, ih = H * sc, x0 = (w - 2 * iw - gap) / 2;
    c.imageSmoothingEnabled = false;
    c.drawImage(off, x0, top, iw, ih); c.drawImage(offK, x0 + iw + gap, top, iw, ih);
    label(c, t('ch2.img.o'), x0 + iw / 2, 12, C.mute, 'center'); label(c, t('ch2.img.k') + ' = ' + S.k, x0 + iw * 1.5 + gap, 12, C.gold, 'center');
  } });
  const simS = reg(sp, { draw() {
    const { c, w, h } = fit(sp), s = S.s, lo = Math.floor(Math.log10(Math.max(1e-3, s[s.length - 1]))), hi = Math.ceil(Math.log10(s[0]));
    const f = frame(w, h, [24, 14, 36, 50], 1, 64, lo, hi);
    xTicks(c, f, [1, 16, 32, 48, 64].map(x => [x, String(x)])); yTicks(c, f, Array.from({ length: hi - lo + 1 }, (_, i) => [lo + i, fmt(Math.pow(10, lo + i), 0)]));
    axes(c, f, t('ch2.sp.x'), t('ch2.sp.y'));
    c.fillStyle = 'rgba(99,199,230,.12)'; c.fillRect(f.X(S.k + 0.5), f.T, f.R - f.X(S.k + 0.5), f.B - f.T);
    line(c, s.map((x, i) => [i + 1, Math.log10(x)]), f, C.gold, 2.2);
    vline(c, f, S.k + 0.5, C.cyan, [5, 4], 1.6);
  } });
  const er = $('#c2Er');
  const simE = reg(er, { draw() {
    const { c, w, h } = fit(er), s = S.s, f = frame(w, h, [24, 14, 36, 50], 0, 64, 0, 100);
    xTicks(c, f, [0, 16, 32, 48, 64].map(x => [x, String(x)])); yTicks(c, f, tk(0, 100, 4));
    axes(c, f, t('ch2.er.x'), t('ch2.er.y'));
    const P = []; for (let k = 0; k <= 64; k++) P.push([k, M.tailErr(s, k) * 100]);
    line(c, P, f, C.cyan, 2.2);
    dot(c, f.X(S.k), f.Y(M.tailErr(s, S.k) * 100), C.gold, 6);
  } });
  langHooks.push(() => { simE.dirty = true; });
  $('#c2K').addEventListener('input', () => { update(); simE.dirty = true; }); onAll(radios('c2Src'), 'change', () => { update(); simE.dirty = true; });
  langHooks.push(update); update();
})();

/* ═════════ ch3: PCA of a draggable cloud ═════════ */
(function ch3() {
  const cv = $('#c3Cv'); let P = M.cloud(DF.ch3), S = {}, drag = null, FZ = null; // FZ: the plot frame, frozen while a point is dragged
  function update() {
    const mode = radioVal('c3U'), Q = M.unitPts(P, mode), q = M.pca2(Q);
    S = { mode, Q, q };
    put('#c3Ang', deg(q.ang)); put('#c3Share', pc(q.share)); put('#c3L', fmt(q.l1, 2) + ' / ' + fmt(q.l2, 2));
    putHTML('#c3Say', t('ch3.say.' + mode, { a: deg(q.ang), s: pc(q.share), r: pc(1 - q.share) }));
    sim.dirty = true;
  }
  function fr(w, h) {
    const q = S.q, ex = Math.max(...S.Q.map(p => Math.abs(p[0] - q.mx))) * 1.1 + 0.2, ey = Math.max(...S.Q.map(p => Math.abs(p[1] - q.my))) * 1.1 + 0.2;
    return FZ && drag ? FZ : (FZ = eqFrame(w, h, [14, 14, 14, 14], q.mx, q.my, Math.max(ex, ey * 0.5), Math.max(ey, ex * 0.25)));
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = fr(w, h), q = S.q;
    c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.X(q.mx), f.T); c.lineTo(f.X(q.mx), f.B); c.moveTo(f.L, f.Y(q.my)); c.lineTo(f.R, f.Y(q.my)); c.stroke();
    clip(c, f, () => {
      const d = q.dir, e = [-d[1], d[0]], a1 = 2 * Math.sqrt(q.l1), a2 = 2 * Math.sqrt(Math.max(0, q.l2));
      c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); c.moveTo(f.X(q.mx - a1 * d[0]), f.Y(q.my - a1 * d[1])); c.lineTo(f.X(q.mx + a1 * d[0]), f.Y(q.my + a1 * d[1])); c.stroke();
      c.strokeStyle = C.cyan; c.beginPath(); c.moveTo(f.X(q.mx - a2 * e[0]), f.Y(q.my - a2 * e[1])); c.lineTo(f.X(q.mx + a2 * e[0]), f.Y(q.my + a2 * e[1])); c.stroke();
      S.Q.forEach((p, i) => dot(c, f.X(p[0]), f.Y(p[1]), drag && drag.i === i ? C.red : C.ink, 4.2));
    });
  } });
  // dragging works in displayed units and maps back to raw units with the statistics frozen at pointer-down
  // the nearest point within 30 px of a pointer or touch, or -1
  const hit = e => { const [x, y] = local(cv, e), f = FZ; if (!f) return -1; let best = -1, bd = 30; S.Q.forEach((p, i) => { const d = Math.hypot(f.X(p[0]) - x, f.Y(p[1]) - y); if (d < bd) { bd = d; best = i; } }); return best; };
  // phones: the canvas is touch-action: pan-y, so a finger that starts off a point scrolls the page; one that starts on a point drags it
  cv.addEventListener('touchstart', e => { if (e.touches.length === 1 && hit(e.touches[0]) >= 0) e.preventDefault(); }, { passive: false });
  cv.addEventListener('pointerdown', e => {
    const best = hit(e);
    if (best < 0) return;
    const q0 = M.pca2(P); drag = { i: best, mode: S.mode, mx: q0.mx, my: q0.my, a: Math.sqrt(q0.sxx), b: Math.sqrt(q0.syy) };
    cv.setPointerCapture(e.pointerId); e.preventDefault(); sim.dirty = true;
  });
  cv.addEventListener('pointermove', e => {
    if (!drag) return; const [x, y] = local(cv, e), f = FZ, ux = f.ix(x), uy = f.iy(y);
    P[drag.i] = drag.mode === 'x10' ? [ux / 10, uy] : drag.mode === 'std' ? [ux * drag.a + drag.mx, uy * drag.b + drag.my] : [ux, uy];
    update();
  });
  const end = () => { if (drag) { drag = null; FZ = null; update(); } };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  onAll(radios('c3U'), 'change', () => { FZ = null; update(); });
  $('#c3Reset').addEventListener('click', () => { P = M.cloud(DF.ch3); setRadio('c3U', 'raw'); FZ = null; update(); });
  langHooks.push(update); update();
})();

/* ═════════ ch4: least squares and one movable point ═════════ */
(function ch4() {
  const cv = $('#c4Cv'), L = DF.ch4, F9 = M.lineFit(L.base); let S = {}, drag = false, fr = null;
  function update() {
    const mx = val('c4X'), my = val('c4Y'), Pt = M.lsPoints(L, mx, my), F = M.lineFit(Pt);
    S = { Pt, F };
    out('c4X', fmt(mx, 1)); out('c4Y', fmt(my, 1));
    put('#c4B', fmt(F.b, 3)); put('#c4B9', fmt(F9.b, 3)); put('#c4Lev', fmt(F.lev[9], 2)); put('#c4Rss', fmt(F.rss, 2));
    putHTML('#c4Say', t('ch4.say.' + (F.lev[9] > 0.2 ? 'far' : 'mid'), { x: fmt(mx, 1), h: fmt(F.lev[9], 2), b: fmt(F.b, 3), b9: fmt(F9.b, 3) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = fr = frame(w, h, [18, 14, 34, 40], 0, 11, 0, 8);
    xTicks(c, f, tk(0, 11, 6)); yTicks(c, f, tk(0, 8, 4)); axes(c, f, 'x', 'y');
    clip(c, f, () => {
      line(c, [[0, F9.a], [11, F9.a + 11 * F9.b]], f, C.mute, 1.6, [6, 5]);
      line(c, [[0, S.F.a], [11, S.F.a + 11 * S.F.b]], f, C.gold, 2.4);
      S.Pt.forEach((p, i) => { const yh = S.F.a + S.F.b * p[0]; c.strokeStyle = 'rgba(240,122,109,.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(f.X(p[0]), f.Y(p[1])); c.lineTo(f.X(p[0]), f.Y(yh)); c.stroke(); });
      S.Pt.forEach((p, i) => dot(c, f.X(p[0]), f.Y(p[1]), i === 9 ? C.gold : C.ink, i === 9 ? 7 : 4.5));
    });
  } });
  const setXY = (x, y) => { const cx = Math.min(10.5, Math.max(0.5, Math.round(x * 2) / 2)), cy = Math.min(8, Math.max(0, Math.round(y * 10) / 10)); $('#c4X').value = cx; $('#c4Y').value = cy; update(); };
  const hit = e => { if (!fr) return false; const [x, y] = local(cv, e), p = S.Pt[9]; return Math.hypot(fr.X(p[0]) - x, fr.Y(p[1]) - y) <= 32; };
  // phones: touch-action: pan-y on the canvas, so only a finger that starts on the gold point drags; elsewhere it scrolls
  cv.addEventListener('touchstart', e => { if (e.touches.length === 1 && hit(e.touches[0])) e.preventDefault(); }, { passive: false });
  cv.addEventListener('pointerdown', e => { if (!hit(e)) return; drag = true; cv.setPointerCapture(e.pointerId); e.preventDefault(); });
  cv.addEventListener('pointermove', e => { if (!drag) return; const [x, y] = local(cv, e); setXY(fr.ix(x), fr.iy(y)); });
  const end = () => { drag = false; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  onAll([$('#c4X'), $('#c4Y')], 'input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch5: completing a ratings table ═════════ */
(function ch5() {
  const cv = $('#c5Cv'), o = DF.ch5; let S = {};
  const sim = reg(cv, {
    compute() {
      const frac = val('c5F'), k = +radioVal('c5K'), r = M.completion(o, frac, k, o.lam), dof = M.dof(o.m, o.n, k);
      S = r;
      put('#c5E', fmt(r.rmse, 2)); put('#c5B', fmt(r.base, 2)); put('#c5N', fmt(r.naive, 2)); put('#c5D', r.obs + ' / ' + dof);
      putHTML('#c5Say', t('ch5.say.' + (r.rmse < 0.8 * r.base ? 'ok' : 'weak'), { o: r.obs, d: dof, x: times(r.obs / dof, 1), e: fmt(r.rmse, 2), b: fmt(r.base, 2) }));
    },
    draw() {
      const { c, w, h } = fit(cv), gap = 18, top = 26, cs = Math.max(4, Math.floor(Math.min((w - gap - 8) / (2 * o.n), (h - top - 8) / o.m))), pw = cs * o.n, x0 = Math.round((w - 2 * pw - gap) / 2);
      const col = v => { const x = Math.max(0, Math.min(1, v / 6)); return `rgb(${Math.round(30 + 205 * x)},${Math.round(34 + 152 * x)},${Math.round(48 + 25 * x)})`; };
      for (let i = 0; i < o.m; i++) for (let j = 0; j < o.n; j++) {
        c.fillStyle = S.Mk[i][j] ? col(S.d.full[i][j]) : '#262c3a'; c.fillRect(x0 + j * cs, top + i * cs, cs - 1, cs - 1);
        c.fillStyle = col(S.A.pred[i][j]); c.fillRect(x0 + pw + gap + j * cs, top + i * cs, cs - 1, cs - 1);
        if (!S.Mk[i][j]) { c.strokeStyle = 'rgba(99,199,230,.55)'; c.lineWidth = 1; c.strokeRect(x0 + pw + gap + j * cs + 0.5, top + i * cs + 0.5, cs - 2, cs - 2); }
      }
      label(c, t('ch5.pan.obs'), x0 + pw / 2, 12, C.mute, 'center'); label(c, t('ch5.pan.fill'), x0 + pw * 1.5 + gap, 12, C.gold, 'center');
    }
  });
  function recompute() { out('c5F', pc(val('c5F'), 0)); sim.pending = true; }
  $('#c5F').addEventListener('input', recompute); onAll(radios('c5K'), 'change', recompute);
  langHooks.push(recompute); recompute(); sim.compute(); sim.pending = false;
})();

/* ═════════ ch6: the noise band and a planted signal ═════════ */
(function ch6() {
  const cv = $('#c6Cv'), d = DF.ch6; let draws = 0, S = {};
  const sim = reg(cv, {
    compute() {
      const th = val('c6T'), n = +radioVal('c6N'), g = d.p / n, r = M.spikedSample(n, d.p, th, d.seed + draws), sp = M.spike(th, g), edge = M.mpEdges(g);
      S = { th, n, g, r, sp, edge };
      put('#c6Top', fmt(r.top, 2)); put('#c6Pred', fmt(sp.lam, 2)); put('#c6Edge', fmt(edge[1], 2)); put('#c6Ov', fmt(r.ov, 2));
      putHTML('#c6Say', t('ch6.say.' + (sp.seen ? 'seen' : 'hidden'), { t: fmt(th, 1), g: fmt(Math.sqrt(g), 2), l: fmt(r.top, 2), e: fmt(edge[1], 2), o: fmt(r.ov, 2), op: fmt(sp.ov, 2) }));
    },
    draw() {
      const { c, w, h } = fit(cv), hi = Math.max(S.edge[1] * 1.25, S.r.top * 1.1), bins = 32, bw = hi / bins, cnt = new Array(bins).fill(0);
      S.r.ev.forEach(x => { cnt[Math.min(bins - 1, Math.floor(x / bw))]++; });
      const dens = cnt.map(v => v / S.r.ev.length / bw), top = Math.max(...dens, M.mpDensity(1, S.g) * 1.3) * 1.1;
      const f = frame(w, h, MARG, 0, hi, 0, top);
      xTicks(c, f, tk(0, hi, 6)); yTicks(c, f, tk(0, top, 4)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      dens.forEach((v, k) => { if (!v) return; c.fillStyle = 'rgba(233,185,73,.55)'; c.fillRect(f.X(k * bw) + 1, f.Y(v), Math.max(1, f.X(bw) - f.X(0) - 2), f.B - f.Y(v)); });
      const P = []; for (let k = 0; k <= 200; k++) { const x = S.edge[0] + (S.edge[1] - S.edge[0]) * k / 200; P.push([x, M.mpDensity(x, S.g)]); }
      clip(c, f, () => line(c, P, f, C.ink, 2));
      vline(c, f, S.edge[1], C.cyan, [5, 4], 1.6);
      vline(c, f, S.r.top, C.red, [], 1.2); dot(c, f.X(S.r.top), f.B, C.red, 6);
    }
  });
  function recompute() { out('c6T', fmt(val('c6T'), 1)); sim.pending = true; }
  $('#c6T').addEventListener('input', recompute); onAll(radios('c6N'), 'change', recompute);
  $('#c6Go').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); recompute(); sim.compute(); sim.pending = false;
})();

/* ═════════ ch7: randomised SVD on the same picture ═════════ */
(function ch7() {
  const cv = $('#c7Cv'), d = DF.ch7, A = M.image(), ex = M.imageSVD('img'); let draws = 0, S = {};
  const sim = reg(cv, {
    compute() {
      const k = val('c7K'), p = val('c7P'), q = +radioVal('c7Q'), r = M.rsvd(A, k, p, q, d.seed + draws), opt = M.tailErr(ex.s, k), ratio = r.err / opt;
      S = { k, r };
      put('#c7E', pc(r.err, 2)); put('#c7O', pc(opt, 2)); put('#c7R', times(ratio, 3)); put('#c7Pa', String(M.rsvdPasses(q)));
      putHTML('#c7Say', t('ch7.say.' + (ratio < 1.05 ? 'ok' : 'rough'), { n: M.rsvdPasses(q), k, e: pc(r.err, 2), r: times(ratio, 3) }));
    },
    draw() {
      const { c, w, h } = fit(cv), k = S.k, lo = Math.floor(Math.log10(Math.min(ex.s[k - 1], S.r.s[k - 1] || ex.s[k - 1]) * 0.8)), hi = Math.ceil(Math.log10(ex.s[0] * 1.05));
      const f = frame(w, h, MARG, 0.5, k + 0.5, lo, hi);
      xTicks(c, f, tk(1, k, Math.min(k, 6)).filter(([x]) => Number.isInteger(x))); yTicks(c, f, Array.from({ length: hi - lo + 1 }, (_, i) => [lo + i, fmt(Math.pow(10, lo + i), 0)]));
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      for (let i = 0; i < k; i++) { dot(c, f.X(i + 1), f.Y(Math.log10(ex.s[i])), C.gold, 4.5); if (S.r.s[i] > 0) ring(c, f.X(i + 1), f.Y(Math.log10(S.r.s[i])), C.cyan, 7); }
    }
  });
  function recompute() { out('c7K', String(val('c7K'))); out('c7P', String(val('c7P'))); sim.pending = true; }
  onAll([$('#c7K'), $('#c7P')], 'input', recompute); onAll(radios('c7Q'), 'change', recompute);
  $('#c7Go').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); recompute(); sim.compute(); sim.pending = false;
})();

applyLang();
requestAnimationFrame(loop);
})();
