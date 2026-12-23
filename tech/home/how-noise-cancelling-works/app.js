/* How noise cancelling works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The page makes no sound. The runtime head follows tech/home/how-a-heat-pump-moves-heat/app.js. */
(() => {
'use strict';
const M = window.NoiseModels;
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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
const db = (x, d) => t('u.db', { v: fmt(x, d) });
const us = (x, d) => (x >= 1000 ? t('u.ms', { v: fmt(x / 1000, 2) }) : t('u.us', { v: fmt(x, d || 0) }));
const hz = x => t('u.hz', { v: fmt(x, 0) });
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
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
// a group of toggle buttons: returns a getter for the pressed one's data value
function group(ids, attr, onChange) {
  let cur = null;
  ids.forEach(id => { const b = document.getElementById(id); if (b.getAttribute('aria-pressed') === 'true') cur = b.dataset[attr]; });
  ids.forEach(id => document.getElementById(id).addEventListener('click', e => {
    cur = e.currentTarget.dataset[attr];
    ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id)));
    onChange();
  }));
  return () => cur;
}

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h }); c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const lg = Math.log10;
// clip a polyline to the frame's y range (drops points outside, splitting the line)
function clipped(c, pts, f, color, w, dash) {
  let seg = [];
  for (const p of pts) { if (p[1] >= f.T - 0.5 && p[1] <= f.B + 0.5) seg.push(p); else { if (seg.length > 1) line(c, seg, color, w, dash); seg = []; } }
  if (seg.length > 1) line(c, seg, color, w, dash);
}

/* ───────── ch2: one wave, one imperfect opposite copy ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ g: num('c2G'), p: num('c2P') * Math.PI / 180 });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), L = 12, R = w - 12, N = 240, amp = (h - 26 - 3 * 24) / 10;
      const rows = [['noise', C.mute, x => Math.sin(x)], ['anti', C.cyan, x => -P.g * Math.sin(x - P.p)], ['sum', C.red, x => Math.sin(x) - P.g * Math.sin(x - P.p)]];
      let top = 0; // one scale for all three rows; each row is as tall as its largest possible swing
      rows.forEach(([k, col, f], i) => {
        const yc = top + 24 + amp * [1, 1.5, 2.5][i];
        c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, yc); c.lineTo(R, yc); c.stroke();
        const pts = []; for (let j = 0; j <= N; j++) pts.push([L + (R - L) * j / N, yc - amp * f(4 * Math.PI * j / N)]);
        line(c, pts, col, 2.4);
        if (k === 'sum') { const n = []; for (let j = 0; j <= N; j++) n.push([L + (R - L) * j / N, yc - amp * Math.sin(4 * Math.PI * j / N)]); line(c, n, C.dimfill, 1.4, [4, 4]); }
        c.fillStyle = col; c.font = FONT; c.textAlign = 'left'; c.fillText(t('ch2.cv.' + k), L, top + 12); top = yc + amp * [1, 1.5, 2.5][i];
      });
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch2.cv.x'), R, h - 10);
    },
    text() {
      const P = st(), r = M.residual(P.g, P.p), d = -M.dB(Math.max(r, 1e-3)), at = f => us(P.p / (2 * Math.PI * f) * 1e6);
      put('#c2Go', pct(P.g)); put('#c2Po', t('u.deg', { v: num('c2P') }));
      const cap = r <= 1e-3; // a perfect copy: show "more than 60 dB" instead of infinity
      const dd = cap ? '> ' + db(60, 0) : db(d, 1);
      put('#c2R', pct(r, r < 0.1 ? 1 : 0)); put('#c2D', dd); put('#c2A', at(100)); put('#c2B', at(1000));
      putHTML('#c2Say', t('ch2.say.' + (d >= 15 ? 'good' : d >= 0 ? 'some' : 'bad'), { r: pct(r, r < 0.1 ? 1 : 0), d: d < 0 ? db(-d, 1) : dd }));
    }
  });
  onIn(['c2G', 'c2P'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

const FT = [50, 100, 200, 500, 1000, 2000, 5000].map(v => [lg(v), v >= 1000 ? v / 1000 + 'k' : String(v)]);

/* ───────── ch3: delay against frequency, with measured points ───────── */
{
  const cv = $('#c3Cv'); let dev;
  const st = () => ({ tau: num('c3T') * 1e-6, g: num('c3G') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(0, 0, w, h, [30, 14, 40, 40], lg(40), lg(5000), -8, 34);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y')); xTicks(c, f, FT); yTicks(c, f, [0, 10, 20, 30].map(v => [v, String(v)]));
      const be = Math.min(5000, Math.max(40, Math.acos(P.g / 2) / (2 * Math.PI * P.tau)));
      c.fillStyle = rgba(C.red, 0.1); c.fillRect(f.X(lg(be)), f.Y(0), f.R - f.X(lg(be)), f.B - f.Y(0));
      line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1.2, [5, 4]);
      const pts = []; for (let x = lg(40); x <= lg(5000); x += 0.01) pts.push([f.X(x), Math.min(f.B, f.Y(M.reduction(Math.pow(10, x), P.tau, P.g)))]);
      clipped(c, pts, f, C.gold, 2.6);
      M.MEASURED[dev()].forEach(([hz, d]) => dot(c, f.X(lg(hz)), f.Y(d), 4.5, C.cyan));
      c.font = FONT; const kx = f.R - 12 - Math.max(c.measureText(t('ch3.cv.model')).width, c.measureText(t('ch3.cv.data')).width);
      line(c, [[kx - 26, f.T + 12], [kx - 8, f.T + 12]], C.gold, 2.6); dot(c, kx - 17, f.T + 32, 4.5, C.cyan);
      c.fillStyle = C.gold; c.textAlign = 'left'; c.fillText(t('ch3.cv.model'), kx, f.T + 12); c.fillStyle = C.cyan; c.fillText(t('ch3.cv.data'), kx, f.T + 32);
      c.fillStyle = C.mute; c.fillText(t('ch3.cv.zero'), f.L + 6, f.Y(0) + 12);
    },
    text() {
      const P = st(), m = M.misfit(dev(), P.tau, P.g);
      put('#c3To', us(P.tau * 1e6)); put('#c3Go', pct(P.g));
      let hi = 20; while (hi < 20000 && M.reduction(hi, P.tau, P.g) >= 10) hi += 1;
      put('#c3F', hi > 20 ? hz(hi) : '—'); put('#c3E', hz(Math.acos(P.g / 2) / (2 * Math.PI * P.tau))); put('#c3M', db(m, 1));
      putHTML('#c3Say', t('ch3.say.' + (m < 2.2 ? 'close' : m < M.bestFit(dev()) + 0.3 && dev() !== 'a' ? 'limit' : 'off'), { m: db(m, 1) }));
    }
  });
  dev = group(['c3a', 'c3b', 'c3c'], 'v', () => { sim.text(); sim.dirty = true; });
  onIn(['c3T', 'c3G'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: the feedback loop ───────── */
{
  const cv = $('#c6Cv');
  const st = () => ({ k: num('c6K'), tau: num('c6T') * 1e-6 });
  const sim = reg(cv, {
    draw() {
      const P = Object.assign({ f0: M.LOOP.f0 }, st()), r = M.loop(P), { c, w, h } = fit(cv), h1 = h * 0.68;
      const f = frame(0, 0, w, h1, [30, 14, 40, 40], 0, 6000, -30, 20);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y')); xTicks(c, f, [0, 1000, 2000, 3000, 4000, 5000, 6000].map(v => [v, fmt(v, 0)])); yTicks(c, f, [-30, -20, -10, 0, 10, 20].map(v => [v, fmt(v, 0)]));
      const pts = []; for (let x = 5; x <= 6000; x += 10) pts.push([f.X(x), Math.max(f.T, Math.min(f.B, f.Y(M.dB(M.sens(x, P)))))]);
      const y0 = f.Y(0);
      for (const [col, keep] of [[C.cyan, y => Math.max(y, y0)], [C.red, y => Math.min(y, y0)]]) { c.fillStyle = rgba(col, 0.28); c.beginPath(); c.moveTo(pts[0][0], y0); pts.forEach(([x, y]) => c.lineTo(x, keep(y))); c.lineTo(pts[pts.length - 1][0], y0); c.closePath(); c.fill(); }
      line(c, [[f.L, y0], [f.R, y0]], C.mute, 1.2, [5, 4]); line(c, pts, r.stable ? C.gold : C.red, 2.4);
      c.font = FONT; c.textAlign = 'right'; c.fillStyle = C.red; c.fillText(t('ch6.cv.more'), f.R - 4, f.T + 10); c.fillStyle = C.cyan; c.fillText(t('ch6.cv.less'), f.R - 4, f.B - 12);
      // the knock
      const s = M.loopSim(P, 0.02, 1e-5), L = 40, R = w - 14, yc = h1 + (h - h1) / 2 + 8, a = (h - h1) / 2 - 14, q = [], n = s.e.length, bins = Math.floor(R - L);
      for (let i = 0; i <= bins; i++) { let lo = 1e9, hi = -1e9; for (let j = Math.floor(i * n / (bins + 1)); j < Math.floor((i + 1) * n / (bins + 1)); j++) { const v = Math.max(-1, Math.min(1, s.e[j])); lo = Math.min(lo, v); hi = Math.max(hi, v); } q.push([L + i, yc - a * hi], [L + i, yc - a * lo]); }
      c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, yc); c.lineTo(R, yc); c.stroke();
      line(c, q, r.stable ? C.ink : C.red, 1.4); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.t'), L, h1 + 6);
    },
    text() {
      const P = st(), r = M.loop(P), khz = r.fPeak >= 1000 ? t('u.khz', { v: fmt(r.fPeak / 1000, 1) }) : hz(r.fPeak);
      put('#c6Ko', t('u.times', { v: P.k })); put('#c6To', us(P.tau * 1e6));
      put('#c6L', r.stable ? db(r.low, 1) : '—'); put('#c6P', r.stable ? db(r.peak, 1) : '—'); put('#c6F', r.stable && P.k > 0 ? khz : '—'); put('#c6X', t('u.times', { v: fmt(r.limit.k, 0) }));
      putHTML('#c6Say', t('ch6.say.' + (!r.stable ? 'howl' : r.margin < 3 ? 'edge' : 'ok'), { low: db(r.low, 1), peak: db(Math.max(0, r.peak), 1), fp: khz, m: P.k > 0 ? db(r.margin, 1) : '∞', lim: t('u.times', { v: fmt(r.limit.k, 0) }) }));
    }
  });
  onIn(['c6K', 'c6T'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch7: a filter that teaches itself ───────── */
{
  const cv = $('#c7Cv'); let kind, res = null, key = '';
  const st = () => ({ kind: kind(), late: num('c7L'), mu: num('c7M') });
  const run = () => { const P = st(), k = JSON.stringify(P); if (k !== key) { key = k; res = M.adapt(P); } return res; };
  const sim = reg(cv, {
    draw() {
      const r = run(), { c, w, h } = fit(cv), h1 = h * 0.62, f = frame(0, 0, w, h1, [30, 14, 40, 40], 0, 2, -5, 52);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y')); xTicks(c, f, [0, 0.5, 1, 1.5, 2].map(v => [v, String(v)])); yTicks(c, f, [0, 10, 20, 30, 40, 50].map(v => [v, String(v)]));
      line(c, [[f.X(0), f.Y(0)], ...r.curve.map(([x, y]) => [f.X(x), Math.max(f.T, Math.min(f.B, f.Y(y)))])], C.gold, 2.2);
      const L = 40, R = w - 14, T0 = h1 + 24, B0 = h - 8, mx = Math.max(0.6, ...r.w.map(Math.abs)), neg = Math.min(0, ...r.w) < -0.03, y0 = neg ? (T0 + B0) / 2 : B0 - 4, sc = (neg ? (B0 - T0) / 2 : B0 - T0 - 8) / mx, bw = (R - L) / r.w.length;
      c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, y0); c.lineTo(R, y0); c.stroke();
      r.w.forEach((v, i) => { c.fillStyle = C.cyan; c.fillRect(L + bw * i + bw * 0.2, Math.min(y0, y0 - v * sc), bw * 0.6, Math.max(1, Math.abs(v * sc))); if (i < M.SHELL.length) { c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.arc(L + bw * (i + 0.5), y0 - M.SHELL[i] * sc, 4.5, 0, 7); c.stroke(); } });
      c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.cyan; c.fillText(t('ch7.cv.w'), L, h1 + 10); const ww = c.measureText(t('ch7.cv.w')).width;
      c.strokeStyle = C.gold; c.beginPath(); c.arc(L + ww + 22, h1 + 10, 4.5, 0, 7); c.stroke(); c.fillStyle = C.gold; c.fillText(t('ch7.cv.true'), L + ww + 32, h1 + 10);
    },
    text() {
      const P = st(), r = run(), l = us(P.late * 1e6 / M.FS, 1), d = db(r.final, 1);
      put('#c7Lo', String(P.late)); put('#c7Mo', fmt(P.mu, 3)); put('#c7F', d); put('#c7Q', l); put('#c7S', fmt(r.w.reduce((a, b) => a + b, 0), 2));
      putHTML('#c7Say', t('ch7.say.' + (P.late === 0 ? (P.kind === 'hum' ? 'zerohum' : 'zero') : r.final >= 15 ? 'good' : r.final >= 3 ? 'part' : 'none'), { l, d }));
    }
  });
  kind = group(['c7hum', 'c7rum', 'c7his'], 'v', () => { sim.text(); sim.dirty = true; });
  onIn(['c7L', 'c7M'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch8: shell plus electronics ───────── */
{
  const cv = $('#c8Cv'); let sound, seal, anc;
  const st = () => ({ sound: sound(), fit: seal(), on: anc() === '1' });
  const sim = reg(cv, {
    draw() {
      const r = M.worn(st()), { c, w, h } = fit(cv), f = frame(0, 0, w, h, [54, 14, 40, 40], 0, 8, 0, 90), bw = (f.R - f.L) / 8;
      axes(c, f, t('ch8.cv.x'), ''); yTicks(c, f, [0, 20, 40, 60, 80].map(v => [v, String(v)]));
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), f.L + 6, 40);
      M.OCT.forEach((hz0, i) => {
        const x = f.L + bw * i + bw * 0.18, ww = bw * 0.64; let y = 0;
        for (const [v, col] of [[Math.max(0, r.ear[i]), C.gold], [r.active[i], C.cyan], [r.shell[i], C.violet]]) { c.fillStyle = col; c.fillRect(x, f.Y(y + v), ww, f.Y(y) - f.Y(y + v)); y += v; }
        c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(hz0 >= 1000 ? hz0 / 1000 + 'k' : String(hz0), x + ww / 2, f.B + 13);
      });
      let x = 6; for (const [k, col] of [['ear', C.gold], ['act', C.cyan], ['pas', C.violet]]) { c.fillStyle = col; c.fillRect(x, 9, 10, 10); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch8.cv.' + k), x + 14, 14); x += 26 + c.measureText(t('ch8.cv.' + k)).width; }
    },
    text() {
      const P = st(), r = M.worn(P), off = M.worn(Object.assign({}, P, { on: false })), dba = x => t('u.dba', { v: fmt(x, 0) });
      put('#c8B', dba(r.before)); put('#c8A', dba(r.after)); put('#c8D', db(r.drop, 1)); put('#c8V', db(M.voiceOver({ fit: P.fit, on: P.on }), 1));
      putHTML('#c8Say', t('ch8.say.' + (P.on ? 'on' : 'off'), { b: dba(r.before), a: dba(r.after), x: db(r.drop - off.drop, 1) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; };
  sound = group(['c8cab', 'c8voi', 'c8his'], 'v', go); seal = group(['c8good', 'c8loose'], 'v', go); anc = group(['c8on', 'c8off'], 'v', go);
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
