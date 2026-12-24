/* How trains stay on the track: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.RailModels;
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
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
function ticks(max, n) { const raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12); const out = []; for (let v = 0; v <= max * 1.0001; v += s) out.push(v); return out; }
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const vline = (c, f, x, col) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
const GREY = '#5b647a';

const memo = fn => { let k = null, v = null; return P => { const q = JSON.stringify(P); if (q !== k) { k = q; v = fn(P); } return v; }; };
const logv = (x, lo, hi) => lo * Math.pow(hi / lo, x / 100);
const nice = R => (R < 1000 ? Math.round(R / 10) * 10 : R < 5000 ? Math.round(R / 50) * 50 : Math.round(R / 100) * 100);
function arrow(c, x1, y1, x2, y2, col, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1); if (l < 3) return; const h = Math.min(12, l * 0.7);
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.7 * Math.cos(a), y2 - h * 0.7 * Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); for (const d of [0.45, -0.45]) c.lineTo(x2 - h * Math.cos(a + d), y2 - h * Math.sin(a + d)); c.closePath(); c.fill();
}
const poly = (c, P, fill, line, w) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = w || 1.5; c.stroke(); } };
const hline = (c, f, y, col, dash) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash(dash || [5, 5]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

/* ───────── ch2: rolling on straight track ───────── */
(() => {
  const cv = $('#c2Cv'), read = () => ({ shape: radio('c2s'), k: 1 / num('c2K'), y0: num('c2Y') / 1000, a0: num('c2A') / 1000 }), run = memo(M.roll);
  function sync() {
    const P = read(), X = run(P), W = M.klingel(P), h = X.hit == null ? '' : fmt(X.hit, 1), cone = P.shape === 'cone';
    put('#c2Ko', u('one', num('c2K'))); put('#c2Yo', u('mm', fmt(num('c2Y'), 1))); put('#c2Ao', u('mrad', fmt(num('c2A'), 1)));
    put('#c2L', cone ? u('mr', fmt(W, 1)) : t('ch2.none')); put('#c2M', u('mm', fmt(X.amp * 1000, 1))); put('#c2E', X.hit == null ? t('ch2.nohit') : t('ch2.hit', { v: h }));
    const s = cone ? (P.y0 === 0 && P.a0 === 0 ? 'zero' : X.hit == null ? 'cone' : 'conehit') : P.shape === 'cyl' && P.a0 === 0 ? 'cylpar' : P.shape + (X.hit == null ? 'ok' : '');
    putHTML('#c2Say', t('ch2.say.' + s, { l: fmt(W, 1), a: fmt(X.amp * 1000, 1), h }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = run(read()), f = frame(w, h, [28, 16, 42, 40], 0, 60, -9, 9);
    grid(c, f, [0, 20, 40, 60], [-5, 0, 5], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    hline(c, f, 7, C.red); hline(c, f, -7, C.red); label(c, t('ch2.cv.fl'), f.R - 6, f.Y(7) - 9, C.red, 'right');
    curve(c, f, X.pts.map(p => [p[0], p[1] * 1000]), C.gold, 3); const e = X.pts[X.pts.length - 1]; if (X.hit != null) dot(c, f.X(e[0]), f.Y(e[1] * 1000), 6, C.red);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2K', 'c2Y', 'c2A'], go); onRadio('c2s', go); langHooks.push(sync); sync();
})();

/* ───────── ch3: a cone on a curve ───────── */
(() => {
  const a = $('#c3Cv'), b = $('#c3Ch'), LO = 200, HI = 17600, R = () => nice(logv(num('c3R'), LO, HI)), read = () => ({ R: R(), k: 1 / num('c3K'), r: num('c3W') });
  function sync() {
    const P = read(), X = M.curve(P), e = Math.abs(X.y - M.PLAY) * 1000, y = fmt(X.y * 1000, e < 0.005 ? 3 : e < 0.05 ? 2 : 1);
    put('#c3Ro', u('mr', fmt(P.R, 0))); put('#c3Ko', u('one', num('c3K'))); put('#c3Wo', u('m', fmt(P.r, 2)));
    put('#c3Yv', u('mm', y)); put('#c3D', u('mm', fmt(X.dr * 1000, 2))); put('#c3X', u('mm', fmt(X.extra * 1000, 2))); put('#c3N', u('mr', fmt(X.Rmin, 0)));
    putHTML('#c3Say', t('ch3.say.' + (X.free ? 'free' : 'flange'), { y }));
  }
  const S = reg([a, b], { draw() {
    const P = read(), X = M.curve(P);
    { const { c, w, h } = fit(a), s = Math.min(w * 0.62 / 1.5, (h - 104) / 0.6), top = h - 62, cx = w / 2, D = Math.min(X.y, M.PLAY) * 10, k = 0.6 * Math.sqrt(P.k), tilt = -2 * k * D / 1.5;
      for (const m of [-1, 1]) { const x = cx + m * 0.75 * s, q = 0.035 * s;
        poly(c, [[x - q, top], [x + q, top], [x + q, top + 7], [x + 2.5, top + 11], [x + 2.5, top + 26], [x + q * 2, top + 31], [x - q * 2, top + 31], [x - 2.5, top + 26], [x - 2.5, top + 11], [x - q, top + 7]], C.dimfill, C.mute);
        label(c, t('ch3.cv.' + (m < 0 ? 'in' : 'out')), x, top + 44, C.mute, 'center'); }
      c.save(); c.translate(cx + D * s, top - P.r * s); c.rotate(tilt); const rt = z => (P.r + k * (0.75 - z)) * s;
      c.fillStyle = C.dimfill; c.fillRect(-0.6 * s, -0.05 * s, 1.2 * s, 0.1 * s);
      for (const m of [-1, 1]) { const x = z => m * z * s, up = Math.min(rt(0.645) + 0.045 * s, P.r * s + 0 + 40), z0 = 0.6, z1 = 0.645, z2 = 0.9, fl = rt(z1) + 0.05 * s, H = v => -Math.min(v, up);
        poly(c, [[x(z0), H(fl)], [x(z1), H(rt(z1))], [x(z2), H(rt(z2))], [x(z2), rt(z2)], [x(z1), rt(z1)], [x(z1 - 0.012), fl], [x(z0), fl]], C.bg, C.mute, 1.8);
        const hot = m > 0 && !X.free; c.strokeStyle = hot ? C.red : C.mute; c.lineWidth = hot ? 4 : 2; c.beginPath(); c.moveTo(x(z0), fl); c.lineTo(x(z1 - 0.012), fl); c.lineTo(x(z1), rt(z1)); c.stroke();
        c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); c.moveTo(x(z1), rt(z1)); c.lineTo(x(z2), rt(z2)); c.stroke(); }
      c.restore(); arrow(c, cx, 22, cx + Math.max(4, D * s * 1.6), 22, X.free ? C.gold : C.red, 3); label(c, u('mm', fmt(Math.min(X.y, M.PLAY) * 1000, 1)), cx - 8, 22, X.free ? C.gold : C.red, 'right'); }
    { const { c, w, h } = fit(b), l = Math.log10, f = frame(w, h, [28, 16, 42, 40], l(LO), l(HI), 0, 21); grid(c, f, (w < 520 ? [200, 1000, 5000] : [200, 500, 1000, 2000, 5000, 10000]).map(l), [0, 5, 10, 15, 20], x => fmt(Math.pow(10, x), 0), y => fmt(y, 0)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const p = []; for (let i = 0; i <= 150; i++) { const g = l(LO) + (l(HI) - l(LO)) * i / 150; p.push([g, M.curve({ R: Math.pow(10, g), k: P.k, r: P.r }).y * 1000]); } curve(c, f, p, C.gold, 3);
      hline(c, f, 7, C.red); label(c, t('ch3.cv.fl'), f.R - 6, f.Y(7) - 10, C.red, 'right'); vline(c, f, l(P.R), C.mute); dot(c, f.X(l(P.R)), f.Y(Math.min(21, X.y * 1000)), 6, X.free ? C.gold : C.red); }
  } });
  onIn(['c3R', 'c3K', 'c3W'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: a banked curve ───────── */
(() => {
  const a = $('#c4Cv'), b = $('#c4Ch'), read = () => ({ v: num('c4V') / 3.6, R: nice(logv(num('c4R'), 200, 13100)), E: num('c4E') / 1000 });
  function sync() {
    const P = read(), X = M.bank(P), kmh = v => u('kmh', fmt(v * 3.6, 0)), big = X.need > 1, d = (X.need - P.E) * 1000;
    put('#c4Vo', kmh(P.v)); put('#c4Ro', u('mr', fmt(P.R, 0))); put('#c4Eo', u('mm', fmt(P.E * 1000, 0)));
    put('#c4N', big ? t('ch4.much') : u('mm', fmt(X.need * 1000, 0))); put('#c4D', big ? t('ch4.much') : u('mm', fmt(d, 0))); put('#c4S', u('g', fmt(X.side, 3))); put('#c4C', kmh(X.vCom)); put('#c4T', kmh(X.vTip));
    putHTML('#c4Say', t('ch4.say.' + (P.v >= X.vTip ? 'over' : X.side < -0.01 ? 'in' : X.side <= 0.01 ? 'bal' : X.side <= M.COMFORT ? 'out' : 'much'), { d: fmt(d, 0) }));
  }
  const S = reg([a, b], { draw() {
    const P = read(), X = M.bank(P);
    { const { c, w, h } = fit(a), s = (h - 92) / 4.1, cx = w / 2, base = h - 40;
      c.strokeStyle = C.line; c.lineWidth = 2; c.beginPath(); c.moveTo(16, base + 12); c.lineTo(w - 16, base + 12); c.stroke();
      c.save(); c.translate(cx - 0.75 * s, base); c.rotate(-X.th); const x = v => (v + 0.75) * s;
      c.fillStyle = C.dimfill; c.fillRect(x(-1.3), 0, 2.6 * s, 6); for (const m of [-0.75, 0.75]) { c.fillStyle = C.mute; c.fillRect(x(m) - 3, -7, 6, 7); c.fillStyle = GREY; c.fillRect(x(m) - 5, -7 - 0.8 * s, 10, 0.8 * s); }
      c.fillStyle = C.bg; c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.rect(x(-1.45), -7 - 3.8 * s, 2.9 * s, 3 * s); c.fill(); c.stroke();
      c.strokeStyle = C.line; for (const m of [-1.2, 0.2]) c.strokeRect(x(m), -7 - 3.4 * s, 1 * s, 0.8 * s);
      const L = Math.max(-1, Math.min(1, X.side / 0.25)) * Math.min(w * 0.36, 2.4 * s), y = -7 - 1.6 * s; arrow(c, x(0), y, x(0) + L, y, P.v >= X.vTip ? C.red : C.green, 5); dot(c, x(0), y, 5, C.gold); c.restore();
      label(c, t('ch4.cv.in'), 16, base + 28, C.mute); label(c, t('ch4.cv.out'), w - 16, base + 28, C.mute, 'right'); }
    { const { c, w, h } = fit(b), f = frame(w, h, [28, 16, 42, 44], 0, 400, -0.15, 0.6), tip = M.bank({ R: P.R, E: P.E, v: X.vTip }).side; grid(c, f, [0, 100, 200, 300, 400], [0, 0.2, 0.4, 0.6], x => fmt(x, 0), y => fmt(y, 1)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      hline(c, f, M.COMFORT, C.green); label(c, t('ch4.cv.com'), f.L + 8, f.Y(M.COMFORT) - 9, C.green); hline(c, f, tip, C.red); label(c, t('ch4.cv.tip'), f.L + 8, f.Y(tip) - 9, C.red);
      const p = []; for (let v = 0; v <= 400; v += 4) p.push([v, M.bank({ R: P.R, E: P.E, v: v / 3.6 }).side]); curve(c, f, p, C.gold, 3); vline(c, f, P.v * 3.6, C.mute); dot(c, f.X(P.v * 3.6), f.Y(Math.min(0.6, X.side)), 6, C.gold); }
  } });
  onIn(['c4V', 'c4R', 'c4E'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: does the sway grow? ───────── */
(() => {
  const a = $('#c5Cv'), b = $('#c5Ch'), read = () => { const cx = num('c5C') * 1e6; return { v: num('c5V') / 3.6, k: num('c5K'), cx, cy: cx }; };
  const crit = memo(M.critical), run = memo(M.sway), line = memo(q => { const p = []; for (let v = 20; v <= 400; v += 5) p.push([v, M.growth(Object.assign({ v: v / 3.6 }, q)).rate]); return p; });
  const all = () => { const P = read(), q = { k: P.k, cx: P.cx, cy: P.cy }; return { P, q, vc: crit(q), g: M.growth(P), X: run(P) }; };
  function sync() {
    const { P, vc, g, X } = all(), k = vc * 3.6;
    put('#c5Vo', u('kmh', fmt(P.v * 3.6, 0))); put('#c5Ko', fmt(P.k, 2)); put('#c5Co', u('mn', fmt(P.cx / 1e6, 1)));
    put('#c5X', k > 1000 ? t('ch5.over') : u('kmh', fmt(k, 0))); put('#c5G', u('ps', fmt(g.rate, 2))); put('#c5F', u('hz', fmt(g.omega / 2 / Math.PI, 1))); put('#c5L', u('mr', fmt(P.v * 2 * Math.PI / g.omega, 1)));
    putHTML('#c5Say', t('ch5.say.' + (k < 20 ? 'loose' : Math.abs(P.v / vc - 1) < 0.02 ? 'edge' : P.v < vc ? 'settle' : X.hit != null ? 'grow' : 'growlong'), { t: fmt(X.hit, 2) }));
  }
  const S = reg([a, b], { draw() {
    const { P, q, vc, g, X } = all();
    { const { c, w, h } = fit(a), f = frame(w, h, [28, 16, 42, 40], 0, 3, -9, 9); grid(c, f, [0, 1, 2, 3], [-5, 0, 5], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y')); hline(c, f, 7, C.red); hline(c, f, -7, C.red); label(c, t('ch5.cv.fl'), f.R - 6, f.Y(7) - 9, C.red, 'right');
      curve(c, f, X.pts.map(p => [p[0], p[1] * 1000]), C.cyan, 2); if (X.hit != null) { const e = X.pts[X.pts.length - 1]; dot(c, f.X(e[0]), f.Y(e[1] * 1000), 6, C.red); } }
    { const { c, w, h } = fit(b), f = frame(w, h, [28, 16, 42, 40], 20, 400, -4, 10); grid(c, f, [100, 200, 300, 400], [-4, 0, 4, 8], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch5.cv.x2'), t('ch5.cv.y2')); c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
      curve(c, f, line(q), C.gold, 3); vline(c, f, P.v * 3.6, C.mute); dot(c, f.X(P.v * 3.6), f.Y(Math.max(-4, Math.min(10, g.rate))), 6, g.rate > 0 ? C.red : C.gold);
      const k = vc * 3.6; if (k > 20 && k < 400) { dot(c, f.X(k), f.Y(0), 5, C.red); const r = k > 230; label(c, t('ch5.cv.crit'), f.X(k) + (r ? -10 : 10), f.Y(0) + 14, C.red, r ? 'right' : 'left'); } }
  } });
  onIn(['c5V', 'c5K', 'c5C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch6: flange climb ───────── */
(() => {
  const a = $('#c6Cv'), b = $('#c6Ch'), read = () => ({ d: num('c6D'), m: num('c6M'), q: num('c6Q') }), state = P => { const l = M.nadal(P.d, P.m); return P.q >= l ? 'above' : P.q > 0.8 * l ? 'near' : 'below'; }, COL = { above: C.red, near: C.gold, below: C.green };
  function sync() {
    const P = read(), l = M.nadal(P.d, P.m);
    put('#c6Do', u('deg', P.d)); put('#c6Mo', fmt(P.m, 2)); put('#c6Qo', fmt(P.q, 2)); put('#c6L', fmt(l, 2)); put('#c6N', fmt(P.q, 2)); put('#c6U', u('pct', fmt(100 * P.q / l, 0))); putHTML('#c6Say', t('ch6.say.' + state(P)));
  }
  const S = reg([a, b], { draw() {
    const P = read(), col = COL[state(P)];
    { const { c, w, h } = fit(a), th = P.d * Math.PI / 180, F = h * 0.34, x0 = w * 0.52, y0 = h * 0.42, bx = x0 - F * Math.cos(th), by = y0 + F * Math.sin(th);
      poly(c, [[x0 + 6, y0 + 4], [x0 + w * 0.3, y0 + 1], [x0 + w * 0.3, h - 26], [x0 + 26, h - 26], [x0 + 26, by + 14], [bx + 9, by + 14], [bx + 7, by + 2]], C.dimfill, C.mute);
      poly(c, [[x0 + w * 0.34, y0 - 5], [x0, y0], [bx, by], [bx - 14, by + 9], [bx - 38, by + 4], [bx - 44, 26], [x0 + w * 0.34, 26]], C.bg, C.mute, 2);
      c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(bx, by); c.stroke();
      const ax = x0 + 24, ay = 40, U = Math.min(56, y0 - 52, (w - ax - 8) / 2); arrow(c, ax, ay, ax, ay + U, C.cyan, 4); arrow(c, ax, ay, ax + U * P.q, ay, C.gold, 4); label(c, t('ch6.cv.V'), ax - 10, ay + U * 0.6, C.cyan, 'right'); label(c, t('ch6.cv.L'), ax + 6, 14, C.gold);
      label(c, u('deg', P.d), bx + 22, by - 8, C.ink); }
    { const { c, w, h } = fit(b), f = frame(w, h, [28, 16, 42, 40], 0.05, 0.6, 0, 3.2), p = []; for (let m = 0.05; m <= 0.601; m += 0.01) p.push([m, M.nadal(P.d, m)]);
      c.fillStyle = 'rgba(240,122,109,.13)'; c.beginPath(); c.moveTo(f.L, f.T); p.forEach(q => c.lineTo(f.X(q[0]), f.Y(q[1]))); c.lineTo(f.R, f.T); c.closePath(); c.fill();
      grid(c, f, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6], [0, 1, 2, 3], x => fmt(x, 1), y => fmt(y, 0)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y')); curve(c, f, p, C.red, 3);
      label(c, t('ch6.cv.lim'), f.X(0.57), f.Y(p[p.length - 4][1]) + 16, C.red, 'right'); label(c, t('ch6.cv.risk'), f.R - 8, f.T + 14, C.red, 'right'); label(c, t('ch6.cv.safe'), f.L + 8, f.B - 14, C.green); vline(c, f, P.m, C.mute); dot(c, f.X(P.m), f.Y(P.q), 7, col); }
  } });
  onIn(['c6D', 'c6M', 'c6Q'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: one lifting magnet ───────── */
(() => {
  const cv = $('#c9Cv'), read = () => ({ on: radio('c9on') === 'on', gap: num('c9G') / 1000, d0: num('c9D') / 1000, kp: num('c9K'), tau: num('c9T') / 1000 }), run = memo(M.magnet);
  function sync() {
    const P = read(), X = run(P), lost = X.out === 'stick' || X.out === 'fall', T = fmt(X.t * 1000, 0);
    put('#c9Go', u('mm', fmt(P.gap * 1000, 0))); put('#c9Do', u('mm', fmt(P.d0 * 1000, 1))); put('#c9Ko', fmt(P.kp, 1)); put('#c9To', u('ms', fmt(P.tau * 1000, 0)));
    put('#c9B', u('ms', fmt(Math.LN2 / M.escape(P.gap) * 1000, 1))); put('#c9E', lost ? '—' : u('mm', fmt(X.pts[X.pts.length - 1][1] * 1000, 1))); put('#c9S', lost ? u('ms', T) : t('ch9.okk'));
    putHTML('#c9Say', t('ch9.say.' + X.out, { t: T, e: fmt(X.left * 1000, 2) }));
    for (const id of ['c9K', 'c9T']) document.getElementById(id).disabled = !P.on;
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), X = run(P), G = P.gap * 1000, f = frame(w, h, [28, 16, 42, 40], 0, 600, 0, G * 2.6), bad = X.out === 'stick' || X.out === 'fall';
    grid(c, f, [0, 200, 400, 600], ticks(G * 2.6, 5), x => fmt(x, 0), y => fmt(y, G * 2.6 < 15 ? 1 : 0)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    hline(c, f, G, C.green); label(c, t('ch9.cv.set'), f.R - 6, f.Y(G) - 12, C.green, 'right'); label(c, t('ch9.cv.rail'), f.R - 6, f.B - 10, C.red, 'right'); curve(c, f, X.pts.map(p => [p[0] * 1000, p[1] * 1000]), C.gold, 3);
    const e = X.pts[X.pts.length - 1]; dot(c, f.X(e[0] * 1000), f.Y(e[1] * 1000), 6, bad ? C.red : C.gold);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9G', 'c9D', 'c9K', 'c9T'], go); onRadio('c9on', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
