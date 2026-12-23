/* How a camera makes a picture: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CameraModels;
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
  cv.__n = (cv.__n || 0) + 1; // redraw counter, read by the browser test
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

const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const disc = (c, p, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], r, 0, Math.PI * 2); c.fill(); };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

/* ───────── pictures: a small buffer in linear light, drawn by this page ───────── */
const BW = 240, BH = 160; // every picture is 240 × 160 cells for the 36 × 24 mm frame
const make = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const LIN = new Float32Array(256); for (let i = 0; i < 256; i++) LIN[i] = M.toLinear(i / 255);
const pad = make(BW, BH), pctx = pad.getContext('2d', { willReadFrequently: true });
/* run a drawing and read it back as linear light, colour already multiplied by coverage; gain > 1 for lamps */
function layer(draw, gain) {
  pctx.setTransform(1, 0, 0, 1, 0, 0); pctx.clearRect(0, 0, BW, BH); pctx.save(); draw(pctx); pctx.restore();
  const d = pctx.getImageData(0, 0, BW, BH).data, out = new Float32Array(BW * BH * 4), g = gain || 1;
  for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] / 255; if (!a) continue; out[i] = LIN[d[i]] * a * g; out[i + 1] = LIN[d[i + 1]] * a * g; out[i + 2] = LIN[d[i + 2]] * a * g; out[i + 3] = a; }
  return out;
}
function over(base, top) { for (let i = 0; i < base.length; i += 4) { const k = 1 - top[i + 3]; base[i] = top[i] + k * base[i]; base[i + 1] = top[i + 1] + k * base[i + 1]; base[i + 2] = top[i + 2] + k * base[i + 2]; base[i + 3] = 1; } }
const store = new Map();
/* paint n × m cells into the canvas; cell(i) → [r, g, b] in 0…1, already encoded for the screen */
function show(cv, n, m, cell, smooth) {
  const { c, w, h } = fit(cv), key = n + 'x' + m; if (!store.has(key)) store.set(key, make(n, m));
  const o = store.get(key), x = o.getContext('2d'), im = x.createImageData(n, m), d = im.data;
  for (let i = 0; i < n * m; i++) { const q = cell(i); d[4 * i] = 255 * q[0]; d[4 * i + 1] = 255 * q[1]; d[4 * i + 2] = 255 * q[2]; d[4 * i + 3] = 255; }
  x.putImageData(im, 0, 0); c.imageSmoothingEnabled = !!smooth; c.imageSmoothingQuality = 'high'; c.drawImage(o, 0, 0, w, h);
  return { c, w, h };
}
const enc = M.toCode, stops = v => u(v === 1 ? 'stop1' : 'stop', fmt(v));

/* ───────── things in the scenes; units are cells, (x, y) the centre ───────── */
function lantern(c, x, y, r, body, rib) {
  c.strokeStyle = '#6b7180'; c.lineWidth = Math.max(0.6, r * 0.04); c.beginPath(); c.moveTo(x, -5); c.lineTo(x, y - r); c.stroke();
  c.fillStyle = body; c.beginPath(); c.ellipse(x, y, r, r * 0.86, 0, 0, 7); c.fill();
  c.strokeStyle = rib; c.lineWidth = Math.max(0.5, r * 0.06); for (const q of [0.3, 0.64, 0.9]) { c.beginPath(); c.ellipse(x, y, r * q, r * 0.86, 0, 0, 7); c.stroke(); }
  c.fillStyle = rib; c.fillRect(x - r * 0.42, y - r * 0.98, r * 0.84, r * 0.2); c.fillRect(x - r * 0.42, y + r * 0.78, r * 0.84, r * 0.2);
  c.strokeStyle = body; c.lineWidth = Math.max(0.5, r * 0.07); for (const q of [-0.24, 0, 0.24]) { c.beginPath(); c.moveTo(x + q * r, y + r * 0.98); c.lineTo(x + q * r, y + r * 1.5); c.stroke(); }
}
function town(c, k, sky0, sky1) { // k: size against the 50 mm view
  const g = c.createLinearGradient(0, 0, 0, BH); g.addColorStop(0, sky0); g.addColorStop(1, sky1); c.fillStyle = g; c.fillRect(0, 0, BW, BH);
  c.translate(BW / 2, BH * 0.62); c.scale(k, k);
  [[-190, 60, 46], [-128, 84, 40], [-84, 48, 52], [-26, 74, 34], [12, 52, 46], [62, 92, 38], [104, 58, 48], [156, 78, 44]].forEach(([x, h, w], i) => { c.fillStyle = ['#39415a', '#454257', '#33405a'][i % 3]; c.fillRect(x, -h, w, h + 400); c.fillStyle = '#6f7690'; for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) c.fillRect(x + 6 + a * (w - 12) / 3, -h + 8 + b * 13, (w - 12) / 3 - 4, 6); });
}
const LAMPS = [[-172, -66, '#ffd27a'], [-104, -40, '#ff9c6a'], [-62, -96, '#ffe6b0'], [-14, -30, '#8fd0ff'], [36, -84, '#ffd27a'], [80, -34, '#ff9c6a'], [128, -92, '#8fd0ff'], [176, -50, '#ffe6b0'], [-140, 14, '#ffd27a'], [54, 8, '#ffe6b0']];
const lamps = (c, k) => { c.translate(BW / 2, BH * 0.62); c.scale(k, k); for (const [x, y, col] of LAMPS) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 1.7, 0, 7); c.fill(); } };
/* a person made of simple shapes; h = height in cells, (x, y) between the feet */
function walker(c, x, y, h) {
  const p = (a, b) => [x + a * h, y - b * h], limb = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w * h; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(...p(...q)) : c.moveTo(...p(...q)))); c.stroke(); };
  limb([[0, 0.5], [0.09, 0.27], [0.17, 0.03]], 0.075, '#4d76a8'); limb([[0, 0.5], [-0.05, 0.26], [-0.17, 0.05]], 0.075, '#3f6797');
  limb([[0, 0.78], [-0.12, 0.63], [-0.08, 0.5]], 0.05, '#b98a2c'); c.fillStyle = '#e9b949'; c.beginPath(); c.moveTo(...p(-0.085, 0.82)); c.lineTo(...p(0.085, 0.82)); c.lineTo(...p(0.075, 0.47)); c.lineTo(...p(-0.075, 0.47)); c.fill();
  c.fillStyle = '#7a4f1d'; for (const q of [0.56, 0.64, 0.72]) c.fillRect(p(-0.08, q)[0], p(0, q)[1], 0.16 * h, 0.022 * h);
  limb([[0, 0.78], [0.12, 0.65], [0.2, 0.7]], 0.05, '#e9b949'); c.fillStyle = '#d9a37c'; c.beginPath(); c.arc(...p(0.01, 0.92), 0.075 * h, 0, 7); c.fill();
}

/* ───────── log–log chart ───────── */
function chart(cv, o) {
  const { c, w, h } = fit(cv), B = { l: 40, r: w - 12, t: 30, b: h - 26 }, X = v => B.l + (B.r - B.l) * Math.log(v / o.x[0]) / Math.log(o.x[1] / o.x[0]), Y = v => B.b - (B.b - B.t) * Math.log(M.clamp(v, o.y[0], o.y[1]) / o.y[0]) / Math.log(o.y[1] / o.y[0]);
  for (const v of o.xt) { seg2(c, [X(v), B.t], [X(v), B.b], C.grid, 1); label(c, String(v), X(v), B.b + 13, C.mute, 'center'); }
  for (const v of o.yt) { seg2(c, [B.l, Y(v)], [B.r, Y(v)], C.grid, 1); label(c, String(v), B.l - 6, Y(v), C.mute, 'right'); }
  label(c, o.name, 10, 12, C.mute);
  const line = (f, col, wd, dash) => { c.strokeStyle = col; c.lineWidth = wd; c.setLineDash(dash || []); c.beginPath(); let pen = false; for (let i = 0; i <= 240; i++) { const v = o.x[0] * Math.pow(o.x[1] / o.x[0], i / 240), q = f(v); if (!(q >= o.y[0] * 0.999)) { pen = false; continue; } const p = [X(v), Y(q)]; pen ? c.lineTo(...p) : c.moveTo(...p); pen = true; } c.stroke(); c.setLineDash([]); };
  return { c, w, h, B, X, Y, line };
}

/* ───────── ch1: the pinhole ───────── */
(() => {
  const cv1 = $('#c1Cv1'), cv2 = $('#c1Cv2'); if (!cv1) return;
  const read = () => ({ d: Number(Math.pow(10, num('c1D')).toPrecision(2)), r: num('c1R') });
  const time = s => (s >= 1 ? u('s', fmt(s, 1)) : u('ps', fmt(1 / s)));
  function sync() {
    const P = read(), Q = M.pinhole(P);
    put('#c1Do', u('mm', fmt(P.d, 2))); put('#c1Ro', u('mm', fmt(P.r))); put('#c1Blur', u('mm', fmt(Q.blur, 2))); put('#c1Best', u('mm', fmt(Q.best, 2))); put('#c1N', u('f', fmt(Q.N))); put('#c1T', time(Q.time));
    putHTML('#c1Say', t('ch1.say.' + (P.d > 1.35 * Q.best ? 'big' : P.d < Q.best / 1.35 ? 'small' : 'best'), { n: fmt(Q.across), g: fmt(Q.geom, 2), w: fmt(Q.diff, 2) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const P = read(), Q = M.pinhole(P), upright = $('#c1Up').checked;
    const im = layer(c => { if (!upright) { c.translate(BW, BH); c.rotate(Math.PI); } c.save(); town(c, 0.85, '#7fb2d8', '#d9e4e6'); c.restore(); c.fillStyle = '#5d8a54'; c.fillRect(0, 128, BW, 40); walker(c, 150, 142, 78); lantern(c, 48, 52, 22, '#d9533f', '#7a1f1a'); });
    const b = M.discBlur(im, BW, BH, 4, Q.blur / 2 / M.PIN.wide * BW); show(cv1, BW, BH, i => [enc(b[4 * i]), enc(b[4 * i + 1]), enc(b[4 * i + 2])], true);
    const K = chart(cv2, { x: [0.05, 4], y: [0.05, 8], xt: [0.1, 0.3, 1, 3], yt: [0.1, 1], name: t('ch1.cv.axes') });
    K.line(d => d, C.cyan, 1.6, [5, 4]); K.line(d => 2 * M.PIN.lambda * P.r / d, C.violet, 1.6, [5, 4]); K.line(d => M.pinhole({ r: P.r, d }).blur, C.gold, 2.6); disc(K.c, [K.X(P.d), K.Y(Q.blur)], 6, C.red);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c1D', 'c1R'], go); $('#c1Up').addEventListener('change', go); langHooks.push(sync); sync();
})();

/* ───────── ch3: depth of field ───────── */
(() => {
  const cv1 = $('#c3Cv1'), cv2 = $('#c3Cv2'); if (!cv1) return;
  const FS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22];
  // distance in metres, place in the 50 mm view (share of width, cells from the top), colours
  const SET = [[1, -0.36, 62, '#d9533f', '#7a1f1a'], [1.5, -0.14, 112, '#e08a3c', '#7d4212'], [2, 0.06, 58, '#e9b949', '#7a5512'], [3, 0.25, 104, '#6fb98a', '#22543a'], [5, 0.38, 56, '#5fa8d3', '#1d4a69'], [10, 0.46, 88, '#a58be0', '#43307a']];
  const read = () => ({ s: 1000 * Number(Math.pow(10, num('c3S')).toPrecision(2)), N: FS[num('c3N')], fe: num('c3F'), k: radio('c3size') === 'small' ? 0.25 : 1 });
  const L = () => { const P = read(); return M.lens({ f: P.fe * P.k, N: P.N, s: P.s, k: P.k }); };
  const dist = v => (v === Infinity ? t('inf') : v >= 20000 ? u('m', fmt(v / 1000)) : u('m', fmt(v / 1000, 2)));
  function sync() {
    const P = read(), Q = L();
    put('#c3So', u('m', fmt(P.s / 1000, 1))); put('#c3No', u('f', String(P.N))); put('#c3Fo', u('mm', fmt(P.fe))); put('#c3Near', dist(Q.near)); put('#c3Far', dist(Q.far)); put('#c3Tot', dist(Q.total)); put('#c3Inf', u('pct', fmt(100 * Q.share(Infinity), 2)));
    const n = SET.filter(q => q[0] * 1000 >= Q.near && q[0] * 1000 <= Q.far).length;
    putHTML('#c3Say', t('ch3.say.' + (Q.far === Infinity ? 'inf' : n > 1 ? 'some' : 'thin'), { n, a: dist(Q.near), b: dist(Q.far), d: u('mm', fmt(Q.A, 1)), c: fmt(Q.c, 3) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const Q = L(), z = P => Q.vs / (M.FRAME.w * Q.p.k) * BW / P, near50 = M.imageDist(50, 2000) / 36 * BW, kf = Q.vs / Q.p.k / 50; // cells per mm at distance P
    const R = P => Q.share(P) * BW / 2;
    const im = M.discBlur(layer(c => town(c, kf, '#101626', '#2a3148')), BW, BH, 4, R(1e8)); over(im, M.discBlur(layer(c => lamps(c, kf), 14), BW, BH, 4, R(1e8)));
    for (const [m, fx, y, a, b] of SET.slice().reverse()) { const X = fx * BW / near50, Y = (y - BH / 2) / near50, sc = z(1000 * m) * 1000 * m; over(im, M.discBlur(layer(c => lantern(c, BW / 2 + X * sc, BH / 2 + Y * sc, 110 * z(1000 * m), a, b)), BW, BH, 4, R(1000 * m))); }
    show(cv1, BW, BH, i => [enc(im[4 * i]), enc(im[4 * i + 1]), enc(im[4 * i + 2])], true);
    const w0 = 36 * Q.p.k, K = chart(cv2, { x: [0.5, 50], y: [0.01, 20], xt: [1, 2, 5, 10, 30], yt: [0.1, 1, 10], name: t('ch3.cv.axes') }), lim = 100 * Q.c / w0;
    const x0 = K.X(M.clamp(Q.near / 1000, 0.5, 50)), x1 = K.X(M.clamp(Q.far / 1000, 0.5, 50)); K.c.fillStyle = 'rgba(122,214,160,.18)'; K.c.fillRect(x0, K.B.t, Math.max(2, x1 - x0), K.B.b - K.B.t);
    seg2(K.c, [K.B.l, K.Y(lim)], [K.B.r, K.Y(lim)], C.green, 1.4, [5, 4]); K.line(m => Math.max(0.01, 100 * Q.share(1000 * m)), C.gold, 2.4);
    for (const [m, , , a] of SET) { disc(K.c, [K.X(m), K.Y(100 * Q.share(1000 * m))], 5.5, a); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3S', 'c3N', 'c3F'], go); onRadio('c3size', go); langHooks.push(sync); sync();
})();

/* ───────── the test picture for ch5 and ch6: brightness only, white = 1 ───────── */
const CARD = { x: 12, y: 116, w: 56, h: 32 }; // the grey card, 18%
const still = (() => {
  const im = layer(c => { c.fillStyle = '#4a4a4a'; c.fillRect(0, 0, BW, BH); c.fillStyle = '#2b2b2b'; c.fillRect(0, 100, BW, 60); lantern(c, 70, 50, 27, '#c9c9c9', '#4d4d4d'); lantern(c, 128, 58, 20, '#8f8f8f', '#2f2f2f'); walker(c, 186, 142, 104); });
  const v = new Float32Array(BW * BH); for (let i = 0; i < v.length; i++) v[i] = 0.2126 * im[4 * i] + 0.7152 * im[4 * i + 1] + 0.0722 * im[4 * i + 2];
  return (lamp) => { const o = v.slice(); for (let y = CARD.y; y < CARD.y + CARD.h; y++) for (let x = CARD.x; x < CARD.x + CARD.w; x++) o[y * BW + x] = 0.18; if (lamp) for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) { if (Math.hypot(x - 128, y - 58) < 11) o[y * BW + x] = 1.25; if (y > 112 && y < 124 && x > 84 && x < 148) o[y * BW + x] = 0.18 / Math.pow(2, 1 + Math.floor((x - 84) / 16)); } return o; };
})();

/* ───────── ch5: one patch of sensor, cut into more or fewer pixels ───────── */
(() => {
  const cv1 = $('#c5Cv1'), cv2 = $('#c5Cv2'); if (!cv1) return;
  const read = () => ({ light: Number(Math.pow(10, num('c5L')).toPrecision(2)), split: Number(radio('c5split')), read: $('#c5R').checked ? 3 : 0 }), base = still(false), NX = 60, NY = 40;
  function shot(P) { // photons fall on the finest grid (each large pixel = 4 × 4 cells), then are counted by pixel
    const R = M.rng(20261224), n = NX * P.split, m = NY * P.split, cut = 4 / P.split, px = new Float32Array(n * m), big = new Float32Array(NX * NY), k = P.light / 0.18 / 16;
    for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) px[Math.floor(y / cut) * n + Math.floor(x / cut)] += M.poisson(R, base[y * BW + x] * k);
    if (P.read) for (let i = 0; i < px.length; i++) px[i] += P.read * M.gauss(R);
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) big[Math.floor(y / P.split) * NX + Math.floor(x / P.split)] += px[y * n + x];
    return { px, n, m, big };
  }
  const CARDS = NX * NY; // large pixels in the full-frame grey card
  let T = null;
  function sync() {
    const P = read(), Q = M.pixels(P); T = shot(P);
    put('#c5Lo', fmt(P.light)); put('#c5E', fmt(Q.e, Q.e < 10 ? 1 : 0)); put('#c5One', u('pct', fmt(100 * Q.one, 1))); put('#c5Same', u('pct', fmt(100 * Q.same, 1))); put('#c5Got', u('pct', fmt(100 * M.cardSpread(P, CARDS, 24), 1)));
    putHTML('#c5Say', t('ch5.say.' + (P.split === 1 ? 'one' : P.read ? 'read' : 'many'), { n: P.split * P.split, o: fmt(100 * Q.one, 1), s: fmt(100 * Q.same, 1) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const P = read(), { px, n, m, big } = T, e = P.light / (P.split * P.split), g = (v, k) => { const q = enc(v / k * 0.18); return [q, q, q]; };
    show(cv1, n, m, i => g(px[i], e)); show(cv2, NX, NY, i => g(big[i], P.light));
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5L'], go); onRadio('c5split', go); $('#c5R').addEventListener('change', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: the same light at ISO 100 and at another ISO ───────── */
(() => {
  const cv1 = $('#c6Cv1'), cv2 = $('#c6Cv2'); if (!cv1) return;
  const read = () => ({ e: M.greyE(100) * Math.pow(2, -num('c6L')), down: num('c6L'), iso: 100 * Math.pow(2, num('c6I')) }), base = still(true);
  function sync() {
    const P = read(), dark = P.e / 16, over = P.e * 1.25 / 0.18 > M.satE(P.iso), room = Math.log2(M.satE(P.iso) / P.e);
    put('#c6Lo', stops(P.down)); put('#c6Io', fmt(P.iso)); put('#c6E', fmt(P.e)); put('#c6R1', u('e', fmt(M.readE(100), 1))); put('#c6R2', u('e', fmt(M.readE(P.iso), 1))); put('#c6S1', fmt(M.snr(dark, 100), 1)); put('#c6S2', fmt(M.snr(dark, P.iso), 1)); put('#c6H', room > 0 ? u('stop', fmt(room, 1)) : t('none'));
    putHTML('#c6Say', t('ch6.say.' + (over ? 'clip' : P.iso === 100 ? 'same' : 'gain'), { i: fmt(P.iso), a: fmt(M.snr(dark, 100), 1), b: fmt(M.snr(dark, P.iso), 1) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const P = read(), R = M.rng(7), ph = new Float32Array(BW * BH); for (let i = 0; i < ph.length; i++) ph[i] = M.poisson(R, base[i] / 0.18 * P.e);
    for (const [cv, iso] of [[cv1, 100], [cv2, P.iso]]) { const Q = M.rng(11), r = M.readE(iso), sat = M.satE(iso); show(cv, BW, BH, i => { const v = ph[i] + r * M.gauss(Q); if (v >= sat) return [0.94, 0.48, 0.43]; const q = enc(v / P.e * 0.18); return [q, q, q]; }); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6L', 'c6I'], go); langHooks.push(sync); sync();
})();

/* ───────── ch7: three dials ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const D = M.DIAL, st = () => ({ n: num('c7N'), t: num('c7T'), i: num('c7I'), ev: D.light[radio('c7light')] });
  function sync() {
    const P = st(), Q = M.expose(P), off = Math.round(Q.off);
    put('#c7No', u('f', D.N[P.n])); put('#c7To', u('sec', D.t[P.t])); put('#c7Io', fmt(D.iso[P.i]));
    put('#c7Off', off === 0 ? t('ch7.ok') : t(off > 0 ? 'ch7.plus' : 'ch7.minus', { v: stops(Math.abs(off)) }));
    put('#c7Dof', u('m', fmt(Q.L.near / 1000, 1)) + ' – ' + (Q.L.far === Infinity ? t('inf') : u('m', fmt(Q.L.far / 1000, 1)))); put('#c7Mot', u('cc', fmt(Q.S.inC, Q.S.inC < 10 ? 1 : 0))); put('#c7Grain', u('pct', fmt(100 / Q.snr, 1)));
    putHTML('#c7Say', t('ch7.say.' + (off > 0 ? 'over' : off < 0 ? 'under' : 'ok'), { n: stops(Math.abs(off)), e: fmt(Q.e) }));
    for (const [id, k] of [['c7Bn', 'n'], ['c7Bt', 't'], ['c7Bi', 'i']]) document.getElementById(id).disabled = off === 0 || M.balance(P, k) == null;
  }
  const S = reg(cv, { draw() {
    const P = st(), Q = M.expose(P), k = Q.L.vs / 36 * BW, R = uu => Q.L.share(uu) * BW / 2, foot = 146, one = 1700 * k / 5000;
    const im = M.discBlur(layer(c => town(c, 1, '#7d93ad', '#c3c9cc')), BW, BH, 4, R(4e4)); over(im, M.discBlur(layer(c => lamps(c, 1), 5), BW, BH, 4, R(4e4)));
    over(im, layer(c => { c.fillStyle = '#5b5349'; c.fillRect(0, foot, BW, BH); c.fillStyle = '#463f37'; for (let x = 0; x < BW; x += 22) c.fillRect(x, foot + 6, 20, 1.5); c.fillStyle = '#d8d3c6'; c.fillRect(196, foot - one * 0.95, 7, one * 0.95); c.fillStyle = '#b03a30'; for (let i = 0; i < 6; i++) c.fillRect(196, foot - one * 0.95 + i * one * 0.16, 7, one * 0.08); }));
    over(im, M.streakBlur(layer(c => walker(c, 126, foot, one)), BW, BH, 4, Q.S.len / 36 * BW));
    over(im, M.discBlur(layer(c => lantern(c, 40, 48, 110 * k / 1500, '#d9533f', '#7a1f1a')), BW, BH, 4, R(1500)));
    const G = M.rng(5), white = Q.e / 0.18, r = M.readE(Q.iso), sat = M.satE(Q.iso), out = Math.SQRT2 / sat, one1 = v => enc(Math.min(sat, M.poisson(G, v * white) + r * M.gauss(G)) * out);
    show(cv, BW, BH, i => [one1(im[4 * i]), one1(im[4 * i + 1]), one1(im[4 * i + 2])]);
  } });
  const go = () => { sync(); S.dirty = true; }, set = (n, t0, i, l) => { setv('c7N', n); setv('c7T', t0); setv('c7I', i); if (l) $(`input[name="c7light"][value="${l}"]`).checked = true; go(); };
  onIn(['c7N', 'c7T', 'c7I'], go); onRadio('c7light', go);
  $('#c7A').addEventListener('click', () => set(0, 0, 0, 'cloud')); $('#c7B').addEventListener('click', () => set(7, 7, 0, 'cloud')); $('#c7C').addEventListener('click', () => set(7, 2, 5, 'cloud'));
  for (const [id, k, el] of [['c7Bn', 'n', 'c7N'], ['c7Bt', 't', 'c7T'], ['c7Bi', 'i', 'c7I']]) document.getElementById(id).addEventListener('click', () => { const v = M.balance(st(), k); if (v != null) { setv(el, v); go(); } });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: the mosaic ───────── */
(() => {
  const cv1 = $('#c8Cv1'), cv2 = $('#c8Cv2'); if (!cv1) return;
  const { w: W, h: H } = M.TILE, read = () => ({ period: num('c8P'), angle: num('c8A') }), how = () => radio('c8how');
  let T = null;
  function sync() {
    const P = read(), k = how(), card = M.testCard(P), m = M.mosaic(card, W, H), out = k === 'true' ? card : M.rebuild(m, W, H, k === 'better'); T = { m, out };
    const f = M.falseColour(out), q = k === 'true' ? Infinity : M.psnr(card, out);
    put('#c8Po', u('px', fmt(P.period, 1))); put('#c8Ao', u('deg', fmt(P.angle))); put('#c8F', u('pct', fmt(100 * f))); put('#c8Q', q === Infinity ? t('ch8.exact') : u('db', fmt(q, 1)));
    putHTML('#c8Say', t('ch8.say.' + (k === 'true' ? 'true' : f > 0.15 ? 'bad' : 'fine'), { f: fmt(100 * f) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const { m, out } = T; show(cv1, W, H, i => { const v = enc(m[i]), k = M.cfa(i % W, Math.floor(i / W)); return [k === 0 ? v : v * 0.12, k === 1 ? v : v * 0.12, k === 2 ? v : v * 0.12]; });
    show(cv2, W, H, i => [enc(out[3 * i]), enc(out[3 * i + 1]), enc(out[3 * i + 2])]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8P', 'c8A'], go); onRadio('c8how', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
