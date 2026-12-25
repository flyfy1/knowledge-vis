/* Why teeth decay: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TeethModels;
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
const setv = (id, v) => { document.getElementById(id).value = v; };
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
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

function arrow(c, x1, y1, x2, y2, col, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.4;
  if (Math.hypot(x2 - x1, y2 - y1) < 1.5) return;
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.6 * Math.cos(a), y2 - h * 0.6 * Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42)); c.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); c.closePath(); c.fill();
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

const mins = v => u('min', fmt(v)), clock = m => fmt(Math.floor(m / 60)) + ':00', ph = v => v.toFixed(1);
const region = (c, f, x0, x1, col) => { c.fillStyle = col; c.fillRect(f.X(x0), f.T, f.X(x1) - f.X(x0), f.B - f.T); };
const tag = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

/* ───────── ch1: is the liquid full of tooth mineral? ───────── */
(() => {
  const cv = $('#c1Cv'); let o = null, k = 0, s = 0;
  function sync() {
    const g = radio('c1k'), pH = num('c1P'); o = { ...M.FLUID[g], pH }; k = M.critical(o); s = M.full(o).hap; const st = Math.abs(s) < 0.04 ? 'even' : s > 0 ? 'grow' : 'melt';
    put('#c1Po', ph(pH)); put('#c1k', ph(k)); put('#c1s', t('ch1.state.' + st)); putHTML('#c1Say', t('ch1.say.' + st, { k: ph(k), p: ph(pH) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [34, 14, 40, 30], 4, 7.5, -1.4, 1.6);
      region(c, f, 4, k, 'rgba(240,122,109,.13)'); region(c, f, k, 7.5, 'rgba(122,214,160,.10)');
      grid(c, f, [4, 5, 6, 7], [], x => fmt(x), null); axes(c, f, t('ch1.cv.x'), null); tag(c, t('ch1.cv.y'), 6, 12, C.mute);
      const p = []; for (let i = 0; i <= 140; i++) { const x = 4 + 3.5 * i / 140; p.push([x, M.full({ ...o, pH: x }).hap]); }
      curve(c, f, [[4, 0], [7.5, 0]], C.mute, 1.4, [5, 5]); curve(c, f, p, C.gold, 3);
      tag(c, t('ch1.cv.melt'), f.L + 8, f.T + 14, C.red); tag(c, t('ch1.cv.grow'), f.R - 6, f.B - 14, C.green, 'right'); tag(c, t('ch1.cv.full'), f.R - 4, f.Y(0) + 13, C.mute, 'right');
      dot(c, f.X(o.pH), f.Y(s), 6, s > 0 ? C.green : C.red);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c1P'], go); onRadio('c1k', go); langHooks.push(sync); sync();
})();

/* ───────── ch2: one hour after one mouthful ───────── */
(() => {
  const cv = $('#c2Cv'), END = 90; let g = 'slight', L = 5.5, b = null;
  function sync() {
    g = radio('c2g'); L = num('c2L'); b = M.below(g, [0], L, 0, END); const [r, l] = M.STEPHAN[g];
    put('#c2Lo', ph(L)); put('#c2r', ph(r)); put('#c2l', ph(l)); put('#c2m', b.min > END - 0.5 ? t('ch2.all') : mins(b.min));
    putHTML('#c2Say', t('ch2.say.' + (b.min > END - 0.5 ? 'always' : b.min === 0 ? 'never' : 'dip'), { m: mins(b.min), l: ph(l), k: ph(L) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 40, 30], -5, END, 4, 7.5), pts = q => { const o = []; for (let i = 0; i <= 380; i++) { const x = -5 + 95 * i / 380; o.push([x, M.plaque(q, [0], x)]); } return o; };
      grid(c, f, [0, 30, 60, 90], [4, 5, 6, 7], x => fmt(x), y => String(y)); axes(c, f, t('ch2.cv.x'), null); tag(c, t('ch2.cv.y'), 6, 12, C.mute);
      const p = pts(g); c.fillStyle = 'rgba(240,122,109,.35)'; for (let i = 0; i < p.length - 1; i++) if (p[i][0] >= 0 && p[i][1] < L) c.fillRect(f.X(p[i][0]), f.Y(L), f.X(p[i + 1][0]) - f.X(p[i][0]) + 0.6, f.Y(p[i][1]) - f.Y(L));
      for (const q in M.STEPHAN) if (q !== g) curve(c, f, pts(q), C.dimfill, 1.6);
      curve(c, f, [[-5, L], [END, L]], C.red, 1.6, [6, 5]); curve(c, f, p, C.gold, 3); tag(c, t('ch2.cv.line'), f.R - 4, f.Y(L) - 9, C.red, 'right');
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2L'], go); onRadio('c2g', go); langHooks.push(sync); sync();
})();

/* ───────── ch3: four invented days ───────── */
(() => {
  const cv = $('#c3Cv'); let k = 'three', g = 'slight', L = 5.5, D = null;
  function sync() {
    k = radio('c3d'); g = radio('c3g'); L = num('c3L'); D = M.day(k, g, L); const x = D.times == null ? '' : u('x', fmt(D.times, 1));
    put('#c3Lo', ph(L)); put('#c3n', fmt(D.n)); put('#c3m', D.always ? t('ch3.all') : mins(D.min)); put('#c3b', D.always || D.min === 0 ? t('na') : x);
    putHTML('#c3Say', t('ch3.say.' + (D.always ? 'always' : D.min === 0 ? 'zero' : k === 'three' ? 'base' : D.runs < D.n ? 'merge' : 'more'), { n: fmt(D.n), m: mins(D.min), x, r: fmt(D.runs), k: ph(L) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), a = M.DAY.from, z = M.DAY.to, f = frame(w, h, [30, 14, 40, 30], a, z, 4, 7.5), p = []; for (let x = a; x <= z; x += 1) p.push([x, M.plaque(g, D.at, x)]);
      grid(c, f, w < 420 ? [480, 840, 1200] : [480, 660, 840, 1020, 1200, 1380], [4, 5, 6, 7], clock, y => String(y)); axes(c, f, t('ch3.cv.x'), null); tag(c, t('ch3.cv.y'), 6, 12, C.mute);
      c.fillStyle = 'rgba(240,122,109,.4)'; const dx = f.X(a + 1) - f.X(a) + 0.4; for (const [x, y] of p) if (y < L) c.fillRect(f.X(x), f.Y(L), dx, f.Y(y) - f.Y(L));
      curve(c, f, [[a, L], [z, L]], C.red, 1.4, [6, 5]); curve(c, f, p, C.gold, 1.8); for (const m of D.at) dot(c, f.X(m), f.B - 6, 3, C.cyan);
      legend(c, { L: w * 0.3, R: w, T: 2 }, [[C.cyan, t('ch3.cv.eat')], [C.red, t('ch3.cv.line')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3L'], go); onRadio('c3d', go); onRadio('c3g', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: the same liquid with a trace of fluoride ───────── */
(() => {
  const cv = $('#c5Cv'), F = [0, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]; let o = null, s = null, ka = 0, kf = null;
  function sync() {
    o = { ...M.FLUID.plaque, pH: num('c5P'), F: F[num('c5F')] }; s = M.full(o); ka = M.critical(o); kf = M.critical(o, 'fap');
    put('#c5Po', ph(o.pH)); put('#c5Fo', u('mgl', fmt(o.F, o.F && o.F < 0.1 ? 2 : 1))); put('#c5a', ph(ka)); put('#c5f', kf == null ? t('na') : ph(kf));
    putHTML('#c5Say', t('ch5.say.' + (Math.abs(s.hap) < 0.04 ? 'evenA' : o.F && Math.abs(s.fap) < 0.04 ? 'evenF' : !o.F ? (s.hap > 0 ? 'noneUp' : 'noneDown') : s.hap > 0 ? 'both' : s.fap > 0 ? 'between' : 'low'), { a: ph(ka), f: kf == null ? '' : ph(kf), p: ph(o.pH) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [48, 14, 40, 30], 4, 7.5, -1.4, 1.6), P = q => { const r = []; for (let i = 0; i <= 140; i++) { const x = 4 + 3.5 * i / 140; r.push([x, M.full({ ...o, pH: x })[q]]); } return r; };
      region(c, f, 4, kf == null ? ka : kf, 'rgba(240,122,109,.13)'); if (kf != null) region(c, f, kf, ka, 'rgba(99,199,230,.16)');
      grid(c, f, [4, 5, 6, 7], [], x => fmt(x), null); axes(c, f, t('ch5.cv.x'), null); tag(c, t('ch5.cv.y'), 6, 12, C.mute);
      curve(c, f, [[4, 0], [7.5, 0]], C.mute, 1.4, [5, 5]); curve(c, f, P('hap'), C.gold, 3); if (o.F) curve(c, f, P('fap'), C.cyan, 3);
      legend(c, { L: -2, R: w, T: 20 }, [[C.gold, t('ch5.cv.hap')], [C.cyan, t('ch5.cv.fap')]]);
      dot(c, f.X(o.pH), f.Y(clamp(s.hap)), 6, C.gold); if (o.F) dot(c, f.X(o.pH), f.Y(clamp(s.fap)), 6, C.cyan);
    }
  });
  const clamp = v => M.clamp(v, -1.35, 1.55), go = () => { sync(); S.dirty = true; }; onIn(['c5P', 'c5F'], go); langHooks.push(sync); sync();
})();

/* ───────── ch6: 100 children in a trial ───────── */
(() => {
  const cv = $('#c6Cv'); let T = null, k = '';
  function sync() {
    k = radio('c6k'); T = M.trial(k); put('#c6a', fmt(T.a)); put('#c6b', fmt(T.b)); put('#c6r', u('pct', fmt(T.rel * 100))); put('#c6n', fmt(T.nnt, 1));
    putHTML('#c6Say', t('ch6.say.' + k, { a: fmt(T.a), b: fmt(T.b), d: fmt(T.a - T.b), r: u('pct', fmt(T.rel * 100)), n: fmt(T.nnt, 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), N = T.unit === 'surf' ? T.a : 100, cols = 26, rows = Math.ceil(N / cols), s = Math.min((w - 20) / cols, (h - 62) / 10), x0 = (w - s * cols) / 2;
      tag(c, t('ch6.cv.' + T.unit), x0, 12, C.ink); legend(c, { L: x0 - 8, R: w, T: 22 }, [[C.red, t('ch6.cv.still')], [C.green, t('ch6.cv.less')]]);
      for (let i = 0; i < N; i++) dot(c, x0 + (i % cols + 0.5) * s, 62 + (Math.floor(i / cols) + 0.5) * s, s * 0.38, i < T.b ? C.red : i < T.a ? C.green : C.dimfill);
    }
  });
  onRadio('c6k', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
