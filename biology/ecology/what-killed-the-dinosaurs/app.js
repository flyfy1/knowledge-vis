/* What killed the dinosaurs: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.DinoModels;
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
  for (const [col, label, pt] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    if (pt) { c.fillStyle = col; c.beginPath(); c.arc(x + 7, y, 3, 0, 7); c.fill(); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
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
const TW = 2 * Math.PI;
const chip = (c, x, y, s, col, align) => { c.font = FONT; c.textAlign = align || 'left'; const w = c.measureText(s).width, l = c.textAlign === 'right' ? x - w : c.textAlign === 'center' ? x - w / 2 : x; c.fillStyle = 'rgba(15,18,25,.85)'; c.fillRect(l - 4, y - 9, w + 8, 18); c.fillStyle = col; c.fillText(s, x, y); };

/* ───────── ch2: last fossils in a cliff ───────── */
(() => {
  const cv = $('#c2Cv'); let seed = 21, shown = false, D = null; const mode = () => radio('c2m'), secret = () => (M.rng(seed * 31 + 5)() < 0.5 ? 'sudden' : 'gradual');
  function sync() {
    const m = mode(), real = m === 'hidden' ? secret() : m, rate = Math.pow(10, num('c2R')); D = M.cliff({ rate, mode: real, seed }); D.real = real; D.show = shown;
    put('#c2Ro', u('pm', fmt(rate, rate < 1 ? 2 : 1))); put('#c2G', u('m', fmt(D.mean, 1))); put('#c2N', u('sp', D.near)); put('#c2M', u('sp', D.missed)); put('#c2Show', t(shown ? 'ch2.btn.hide' : 'ch2.btn.show'));
    putHTML('#c2Say', t('ch2.say.' + (m !== 'hidden' ? m : shown ? 'was.' + real : 'hidden'), { g: u('m', fmt(D.mean, 1)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [34, 12, 34, 40], 0, M.CLIFF.species, M.CLIFF.depth, 0);
    ['#1b1d24', '#171a22'].forEach((k, j) => { for (let i = j; i < 10; i += 2) { c.fillStyle = k; c.fillRect(f.L, f.Y(i), f.R - f.L, f.Y(i + 1) - f.Y(i)); } });
    c.textAlign = 'right'; c.fillStyle = C.mute; for (const y of [0, 2, 4, 6, 8, 10]) c.fillText(fmt(y), f.L - 8, f.Y(y)); c.textAlign = 'left'; c.fillText(t('ch2.cv.y'), 6, 14);
    const order = [...D.list].sort((a, b) => a.rate - b.rate);
    order.forEach((s, i) => { const x = f.X(i + 0.5); c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); s.finds.forEach((z, k) => { if (k) dot(c, x, f.Y(z), 2.2, '#8b93a5'); });
      if (D.show) { c.strokeStyle = C.cyan; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 6, f.Y(s.end)); c.lineTo(x + 6, f.Y(s.end)); c.stroke(); }
      if (s.last != null) dot(c, x, f.Y(s.last), 4.6, C.gold); });
    c.strokeStyle = C.red; c.lineWidth = 3; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.R, f.T); c.stroke();
    dot(c, f.L + 8, h - 14, 4.6, C.gold); c.textAlign = 'left'; c.fillStyle = C.ink; const l = t('ch2.cv.last'); c.fillText(l, f.L + 18, h - 14); if (D.show) { const x = f.L + 44 + c.measureText(l).width; c.strokeStyle = C.cyan; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, h - 14); c.lineTo(x + 12, h - 14); c.stroke(); c.fillText(t('ch2.cv.true'), x + 18, h - 14); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2R'], go); onRadio('c2m', () => { shown = false; if (mode() === 'hidden') seed++; go(); });
  $('#c2New').addEventListener('click', () => { seed++; if (mode() === 'hidden') shown = false; go(); }); $('#c2Show').addEventListener('click', () => { shown = !shown; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch4: size, energy, crater ───────── */
(() => {
  const cv = $('#c4Cv'); let I = null, d = 12; const REAL = [180, 200], sup = s => String(s).replace(/\d/g, k => '⁰¹²³⁴⁵⁶⁷⁸⁹'[k]);
  function sync() {
    d = num('c4D'); I = M.impact({ d, v: num('c4V'), angle: num('c4A') }); const e = Math.floor(Math.log10(I.E));
    put('#c4Do', u('km', fmt(d, 1))); put('#c4Vo', u('kms', fmt(num('c4V'), num('c4V') % 1 ? 1 : 0))); put('#c4Ao', u('deg', num('c4A'))); put('#c4E', fmt(I.E / Math.pow(10, e), 1) + ' × 10' + sup(e)); put('#c4S', u('day', fmt(I.sun, I.sun < 10 ? 1 : 0))); put('#c4C', u('km', fmt(I.crater))); put('#c4I', u('ng', fmt(I.ir, I.ir < 20 ? 1 : 0)));
    putHTML('#c4Say', t('ch4.say.' + (I.crater > REAL[1] + 5 ? 'big' : I.crater >= REAL[0] - 5 ? 'fit' : Math.abs(I.ir - 8) < 1 ? 'ir' : Math.abs(I.ir - M.IR.mean) < 1.5 ? 'ir2' : 'small'), { c: fmt(I.crater), i: fmt(I.ir) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), k = (Math.min(w, h - 40) / 2 - 8) / Math.max(130, I.crater / 2 * 1.06), x = w / 2, y = (h - 34) / 2, ring = (r, col, lw, dash) => { c.strokeStyle = col; c.lineWidth = lw; c.setLineDash(dash || []); c.beginPath(); c.arc(x, y, r * k, 0, TW); c.stroke(); c.setLineDash([]); };
    c.fillStyle = 'rgba(240,122,109,.12)'; c.beginPath(); c.arc(x, y, I.crater / 2 * k, 0, TW); c.fill(); ring(90, C.cyan, 1.5, [6, 5]); ring(100, C.cyan, 1.5, [6, 5]); ring(I.crater / 2, C.red, 3); dot(c, x, y, Math.max(1.5, d / 2 * k), C.gold);
    const bx = 14, by = h - 44; c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + 50 * k, by); c.stroke(); c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(u('km', 50), bx, by - 12);
    let lx = 14; c.font = FONT; const it = [[C.cyan, 'real'], [C.red, 'yours'], [C.gold, 'rock']]; const tw = it.reduce((a, q) => a + 34 + c.measureText(t('ch4.cv.' + q[1])).width, 0), gap = Math.min(10, (w - 4 - tw) / 2); lx = Math.max(6, (w - tw - gap * 2) / 2 + 5);
    for (const [col, key] of it) { if (key === 'rock') dot(c, lx + 8, h - 14, 4, col); else { c.strokeStyle = col; c.lineWidth = 2.5; c.setLineDash(key === 'real' ? [5, 3] : []); c.beginPath(); c.moveTo(lx, h - 14); c.lineTo(lx + 16, h - 14); c.stroke(); c.setLineDash([]); } c.fillStyle = C.ink; c.textAlign = 'left'; const s = t('ch4.cv.' + key); c.fillText(s, lx + 21, h - 14); lx += 34 + gap + c.measureText(s).width; }
  } });
  const go = () => { sync(); S.dirty = true; }, set = v => { setv('c4D', v); go(); }, base = () => { setv('c4V', 20); setv('c4A', 60); };
  onIn(['c4D', 'c4V', 'c4A'], go); $('#c4Pub').addEventListener('click', () => { base(); set(12); }); $('#c4Fit').addEventListener('click', () => { base(); set(M.sizeFor(190).toFixed(1)); });
  $('#c4Ir').addEventListener('click', () => { base(); set((M.sphereD(M.massFromIridium(), 2700) / 1000).toFixed(1)); }); $('#c4Ir2').addEventListener('click', () => { base(); set((M.sphereD(M.massFromIridium(M.IR.mean * 1e-8), 2700) / 1000).toFixed(1)); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: a veil over two boxes ───────── */
(() => {
  const cv = $('#c6Cv'); let W = null; const YRS = 25, kind = () => radio('c6k'), mon = y => (y < 2 ? u('mo', fmt(y * 12)) : u('y', fmt(y, 1)));
  function sync() {
    W = M.winter({ kind: kind(), much: num('c6M') / 100, T: num('c6T'), years: YRS, dt: 0.02 });
    put('#c6Mo', u('pct', num('c6M'))); put('#c6To', u('y', fmt(num('c6T'), 1))); put('#c6D', W.dark1 > 0 ? mon(W.dark1) : t('ch6.never')); put('#c6L', u('c', fmt(W.minL))); put('#c6S', u('c', fmt(W.minO))); put('#c6H', W.half ? u('y', fmt(W.half)) : '> ' + u('y', YRS));
    putHTML('#c6Say', t('ch6.say.' + (W.dark1 > 0 ? 'dark' : W.minG > -10 ? 'mild' : 'dim'), { d: W.dark1 > 0 ? mon(W.dark1) : '', g: u('c', fmt(-W.minG)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), cut = Math.round(h * 0.36), a = frame(w, cut, [30, 14, 8, 44], 0, YRS, 0, 1), lo = Math.min(-30, Math.floor(W.minL / 10) * 10), b = frame(w, h, [cut + 34, 14, 44, 44], 0, YRS, lo, 0);
    grid(c, a, [], [0, 0.5, 1], String, v => fmt(v * 100) + '%'); grid(c, b, [0, 5, 10, 15, 20, 25], ticks(-lo, 4).map(v => -v), v => fmt(v), v => fmt(v)); axes(c, a, '', t('ch6.cv.light')); axes(c, b, t('ch6.cv.x'), t('ch6.cv.temp'));
    const pick = W.out.filter((r, i) => i % 5 === 0 || i < 60); if (W.dark1 > 0) { c.fillStyle = 'rgba(163,170,184,.16)'; c.fillRect(a.L, a.T, a.X(W.dark1) - a.L, a.B - a.T); }
    curve(c, a, pick.map(r => [r[0], r[3]]), C.gold, 2.6); curve(c, b, pick.map(r => [r[0], r[1]]), C.red, 2.6); curve(c, b, pick.map(r => [r[0], r[2]]), C.cyan, 2.6);
    const yl = b.B - 14; let x = b.R - 8; for (const [col, k] of [[C.cyan, 'sea'], [C.red, 'land']]) { const s = t('ch6.cv.' + k); c.textAlign = 'right'; c.font = FONT; const tw = c.measureText(s).width; c.fillStyle = C.ink; c.fillText(s, x, yl); c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x - tw - 22, yl); c.lineTo(x - tw - 6, yl); c.stroke(); x -= tw + 40; }
  } });
  const go = () => { sync(); S.dirty = true; }, base = () => { setv('c6M', 100); setv('c6T', M.VEIL[kind()].T); go(); };
  onIn(['c6M', 'c6T'], go); onRadio('c6k', base); $('#c6Z').addEventListener('click', base); langHooks.push(sync); sync();
})();

/* ───────── ch7: two food chains ───────── */
(() => {
  const cv = $('#c7Cv'), COL = [C.green, C.gold, C.red, C.violet, C.cyan], KEY = ['p', 'h', 'k', 'b', 'w']; let R = null, dark = 18;
  function sync() {
    dark = num('c7D'); R = M.web({ dark, store: num('c7S'), months: 60 }); put('#c7Do', u('mo', dark)); put('#c7So', u('mo', num('c7S')));
    [['H', 1], ['K', 2], ['B', 3], ['W', 4]].forEach(([k, i]) => put('#c7' + k, R.gone[i] == null ? t('ch7.alive') : t('ch7.gone', { v: Math.ceil(R.gone[i]) })));
    const g = R.gone; putHTML('#c7Say', t('ch7.say.' + (g[3] != null || g[4] != null ? 'both' : g[1] != null ? 'green' : g[2] != null ? 'top' : 'none')));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), two = w < 480, f = frame(w, h, [two ? 70 : 52, 14, 44, 34], 0, 60, 0, 2.5);
    if (dark) { c.fillStyle = 'rgba(163,170,184,.16)'; c.fillRect(f.L, f.T, f.X(dark) - f.L, f.B - f.T); }
    grid(c, f, [0, 12, 24, 36, 48, 60], [0, 1, 2], v => fmt(v), v => fmt(v)); axes(c, f, t('ch7.cv.x'), ''); if (dark > 5) { c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.dark'), f.L + 8, f.T + 12); }
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), 6, 12);
    KEY.forEach((k, j) => { const g = R.gone[j]; curve(c, f, R.out.filter(r => g == null || r[0] <= g).map(r => [r[0], r[j + 1]]), COL[j], 2.4, j > 2 ? [7, 4] : null); if (g != null) { const x = f.X(g), y = f.B; c.strokeStyle = COL[j]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 5, y - 5); c.lineTo(x + 5, y + 5); c.moveTo(x + 5, y - 5); c.lineTo(x - 5, y + 5); c.stroke(); } });
    c.font = FONT; let x = 6, y = 32; const W5 = KEY.map(k => c.measureText(t('ch7.cv.' + k)).width + 24);
    KEY.forEach((k, j) => { if (two && j === 3) { x = 6; y += 18; } c.strokeStyle = COL[j]; c.lineWidth = 3; c.setLineDash(j > 2 ? [5, 3] : []); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.setLineDash([]); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch7.cv.' + k), x + 18, y); x += W5[j] + (two ? 4 : 16); });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7D', 'c7S'], go);
  $('#c7Sh').addEventListener('click', () => { setv('c7D', 3); setv('c7S', 24); go(); }); $('#c7Lo').addEventListener('click', () => { setv('c7D', 18); setv('c7S', 24); go(); }); $('#c7Po').addEventListener('click', () => { setv('c7D', 18); setv('c7S', 6); go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: genera to species ───────── */
(() => {
  const cv = $('#c9Cv'), KEY = ['ord', 'dev', 'per', 'tri', 'kpg']; let g = 0.39, x = 0.9, pick = null;
  function sync() {
    g = num('c9G') / 100; const n = num('c9N'); x = M.xForMean(n); const s = M.speciesLoss(g, x), pc = v => u('pct', fmt(v * 100));
    put('#c9Go', pc(g)); put('#c9No', fmt(n, 1)); put('#c9Gn', pc(g)); put('#c9Sn', pc(s)); put('#c9Fn', pc(M.familyLoss(g))); $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pick === pick)));
    putHTML('#c9Say', t('ch9.say.' + (pick === 'per' ? 'per' : n < 2 ? 'few' : 'same'), { g: pc(g), s: pc(s) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [34, 16, 44, 40], 0, 80, 0, 100); grid(c, f, [0, 20, 40, 60, 80], [0, 25, 50, 75, 100], v => fmt(v), v => fmt(v)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    const P = []; for (let i = 0; i <= 80; i++) P.push([i, M.speciesLoss(i / 100, x) * 100]); curve(c, f, [[0, 0], [80, 80]], C.dimfill, 1.5, [4, 4]); curve(c, f, P, C.cyan, 2.6);
    const s = M.speciesLoss(g, x) * 100; c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(f.X(g * 100), f.B); c.lineTo(f.X(g * 100), f.Y(s)); c.lineTo(f.L, f.Y(s)); c.stroke(); c.setLineDash([]); dot(c, f.X(g * 100), f.Y(s), 6, C.cyan);
    const at = { ord: [4, -14, 'right'], dev: [-9, 0, 'right'], per: [-9, -2, 'right'], tri: [4, -14, 'right'], kpg: [2, 15, 'right'] }; KEY.forEach(k => { const q = M.BIG[k], X = f.X(q.g), Y = f.Y(q.s); dot(c, X, Y, k === pick ? 6.5 : 4.5, C.gold); c.textAlign = at[k][2]; c.fillStyle = k === pick ? C.ink : C.mute; c.fillText(t('ch9.pick.' + k), X + at[k][0], Y + at[k][1]); });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9G'], () => { pick = null; go(); }); onIn(['c9N'], go); $$('[data-pick]').forEach(b => b.addEventListener('click', () => { pick = b.dataset.pick; setv('c9G', M.BIG[pick].g); go(); }));
  langHooks.push(sync); sync();
})();

/* ───────── ch10: expected and seen ───────── */
(() => {
  const cv = $('#c10Cv'); let R = null;
  const years = y => { const r = y < 1e4 ? Math.round(y / 100) * 100 : Math.round(y / 1000) * 1000; return effLang() === 'zh' && r >= 1e4 ? u('wy', fmt(r / 1e4, 1)) : u('y', fmt(r)); };
  function sync() {
    const back = Math.pow(10, num('c10B')); R = M.rates({ group: radio('c10g'), count: radio('c10c'), back: Math.round(back * 100) / 100 }); const sh = u('pct', fmt(R.share * 100, 1));
    put('#c10Bo', fmt(back, back < 1 ? 2 : 1)); put('#c10E', u('sp', fmt(R.expect, R.expect < 10 ? 1 : 0))); put('#c10S', u('sp', fmt(R.lost))); put('#c10R', u('x', fmt(R.ratio))); put('#c10H', sh); put('#c10T', years(R.t75)); putHTML('#c10Say', t('ch10.say.main', { r: fmt(R.ratio), s: sh }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), pad = 14, left = Math.max(70, w * 0.24), n = R.lost, bw = w - left - pad * 2, bh = h - 60; let g = 32; while (Math.floor(bw / g) * Math.floor(bh / g) < n && g > 3) g -= 0.5;
    c.textAlign = 'left'; c.fillStyle = C.green; c.font = '600 ' + FONT; c.fillText(t('ch10.cv.exp'), pad, 18); c.fillStyle = C.red; c.fillText(t('ch10.cv.seen'), left + pad, 18); c.font = FONT; c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(left, 8); c.lineTo(left, h - 10); c.stroke();
    const block = (x0, wide, m, col) => { const k = Math.max(1, Math.floor(wide / g)), full = Math.floor(m), part = m - full; for (let i = 0; i < full; i++) dot(c, x0 + g / 2 + (i % k) * g, 30 + g / 2 + Math.floor(i / k) * g, g * 0.38, col); if (part > 0.02) { const X = x0 + g / 2 + (full % k) * g, Y = 30 + g / 2 + Math.floor(full / k) * g; c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.arc(X, Y, g * 0.38, 0, TW); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(X, Y); c.arc(X, Y, g * 0.38, -Math.PI / 2, -Math.PI / 2 + part * TW); c.fill(); } };
    block(pad, left - pad * 1.5, R.expect, C.green); block(left + pad, bw, n, C.red);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c10B'], go); onRadio('c10g', go); onRadio('c10c', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
