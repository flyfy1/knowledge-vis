/* What caused the Great Depression: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.DepressionModels;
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
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0] + (w < 300 ? 22 : 0), B = h - m[2]; // narrow charts: room for a third legend line
  const f = { L, R, T, B, x0, x1, y0, y1 };
  f.X = x => L + (R - L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => B - (B - T) * (y - f.y0) / (f.y1 - f.y0);
  return f;
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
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

function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); let on = false;
  for (const p of pts) { const v = y(p); if (v == null) { on = false; continue; } const xx = f.X(x(p)), yy = f.Y(M.clamp(v, f.y0, f.y1)); on ? c.lineTo(xx, yy) : c.moveTo(xx, yy); on = true; }
  c.stroke(); c.setLineDash([]);
}
const pct = (x, d) => fmt(x * 100, d) + '%';
const MG = [46, 18, 40, 50];
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }

const at = (id, f) => document.getElementById(id).addEventListener('change', f);
// a wheel of controls redraws one lab: sync the readouts, mark the canvas dirty, repeat on a language change
function wire(S, sync, ranges, radios = [], checks = []) { const go = () => { sync(); S.dirty = true; }; onIn(ranges, go); radios.forEach(r => onRadio(r, go)); checks.forEach(i => at(i, go)); langHooks.push(sync); sync(); }
const signed = (x, d) => (Number(x.toFixed(d)) > 0 ? '+' : '') + fmt(x, d);
// one figure in $ billion, or in units of 100 million where the language counts that way (u.bnk = 10)
const bn = v => { const k = Number(t('u.bnk')); return t('u.bn', { v: fmt(v / 1000 * k, k > 1 ? 0 : 1) }); };

/* ───────── ch3: cash base, two ratios, money ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const base = M.ratios(1929), ref = base.M;
  const read = () => ({ H: num('c3H'), c: num('c3C'), r: num('c3R') });
  const preset = y => { const q = M.ratios(y); setv('c3H', q.H); setv('c3C', q.c); setv('c3R', q.r); };
  function sync() {
    const P = read(), R = M.money(P), d = 100 * (R.M / ref - 1), h = 100 * (P.H / base.H - 1);
    put('#c3Ho', bn(P.H)); put('#c3Co', fmt(100 * P.c, 1) + '%'); put('#c3Ro', fmt(100 * P.r, 1) + '%');
    put('#c3M', bn(R.M)); put('#c3D', signed(d, 1) + '%'); put('#c3K', fmt(R.mult, 1)); put('#c3N', bn(M.baseFor(ref, P.c, P.r)));
    const ht = Math.abs(h) < 0.5 ? t('ch3.say.flat') : t('ch3.say.' + (h > 0 ? 'up' : 'down'), { v: fmt(Math.abs(h), 0) });
    putHTML('#c3Say', t('ch3.say.' + (Math.abs(d) < 0.5 ? 'same' : d < 0 ? 'less' : 'more'), { k: fmt(R.mult, 1), d: fmt(Math.abs(d), 1), h: ht }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), R = M.money(P), top = Math.max(60000, Math.ceil(R.M / 20000) * 20000), f = frame(w, h, MG, 0, 1, 0, top);
    grid(c, f, [], [0, top / 2, top], String, v => fmt(v / 1000, 0)); axes(c, f, '');
    const bw = (f.R - f.L) * 0.26, bar = (x, a, b, col) => { c.fillStyle = col; c.fillRect(f.X(x) - bw / 2, f.Y(b), bw, f.Y(a) - f.Y(b)); };
    bar(0.27, 0, P.H, C.green); bar(0.73, 0, R.D, C.cyan); bar(0.73, R.D, R.M, C.gold);
    c.strokeStyle = C.red; c.lineWidth = 1.6; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(ref)); c.lineTo(f.R, f.Y(ref)); c.stroke(); c.setLineDash([]);
    c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(bn(P.H), f.X(0.27), f.B + 16); c.fillText(bn(R.M), f.X(0.73), f.B + 16);
    key(c, f, [[C.green, t('ch3.cv.base')], [C.cyan, t('ch3.cv.dep')], [C.gold, t('ch3.cv.cash')], [C.red, t('ch3.cv.ref')]]);
  } });
  $$('input[name="c3set"]').forEach(e => e.addEventListener('click', () => { preset(e.value); sync(); S.dirty = true; }));
  onIn(['c3H', 'c3C', 'c3R'], () => $$('input[name="c3set"]').forEach(e => { e.checked = false; }));
  preset(1929); wire(S, sync, ['c3H', 'c3C', 'c3R']);
})();

/* ───────── ch5: hoarding gold ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const read = () => ({ w: num('c5W'), cover1: num('c5L'), extra: num('c5G'), exit: num('c5X') * 4 });
  let g;
  function sync() {
    const P = read(); g = M.gold(P); const p4 = g.at(16), o = 100 * (p4.Po - 1);
    put('#c5Wo', pct(P.w, 1)); put('#c5Lo', pct(P.cover1, 0)); put('#c5Go', pct(P.extra, 0)); put('#c5Xo', P.exit ? t('u.qtr', { v: P.exit / 4 + 1 }) : t('u.never'));
    put('#c5P', fmt(100 * p4.Po, 1)); put('#c5H', fmt(100 * p4.Ph, 1)); put('#c5S', pct(g.share1, 1)); put('#c5O', signed(100 * g.others, 1) + '%');
    const k = P.exit ? 'exit' : P.cover1 <= 0.4 && P.extra === 0 ? 'none' : o < 0 ? 'fall' : 'rise';
    putHTML('#c5Say', t('ch5.say.' + k, { o: signed(o, 1), o2: fmt(100 * g.end.Po, 0), h2: fmt(100 * g.end.Ph, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), all = g.pts.flatMap(p => [p.Ph, p.Po]), lo = Math.min(0.8, Math.floor(Math.min(...all) * 10) / 10), hi = Math.max(1.1, Math.ceil(Math.max(...all) * 10 + 0.01) / 10), f = frame(w, h, MG, 0, 10, lo, hi);
    c.fillStyle = 'rgba(163,170,184,0.10)'; c.fillRect(f.X(0), f.T, f.X(2) - f.X(0), f.B - f.T);
    grid(c, f, [0, 2, 4, 6, 8, 10], [lo, 1, hi], String, v => fmt(100 * v, 0)); axes(c, f, t('ch5.cv.x'));
    curve(c, f, g.pts, p => p.q / 4, p => p.Po, C.cyan, 3.4); curve(c, f, g.pts, p => p.q / 4, p => p.Ph, C.gold, 2, [6, 4]);
    key(c, f, [[C.gold, t('ch5.cv.h')], [C.cyan, t('ch5.cv.o')], ['rgba(163,170,184,0.5)', t('ch5.cv.lam')]]);
  } });
  wire(S, sync, ['c5W', 'c5L', 'c5G', 'c5X']);
})();

/* ───────── ch7: leaving gold ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const read = () => ({ year: num('c7Y'), cut: Number(radio('c7cut') || 1933) });
  let X;
  function sync() {
    const P = read(); X = M.exits(P);
    put('#c7Yo', String(P.year)); put('#c7E', fmt(X.early, 1)); put('#c7L', fmt(X.late, 1)); put('#c7G', t('u.pts', { v: signed(X.gap, 1) })); put('#c7P', t('u.of', { v: pct(X.p, 1), n: fmt(X.all) }));
    const p = 100 * X.p, k = Math.abs(X.gap) < 2.5 ? 'none' : p > 5 ? 'weak' : 'strong';
    putHTML('#c7Say', t('ch7.say.' + k, { y: P.year, g: fmt(Math.abs(X.gap), 1), p: p < 1 ? fmt(p, 1) : fmt(p, p < 10 ? 1 : 0), dir: t('ch7.say.' + (X.gap >= 0 ? 'hi' : 'lo')) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), names = X.rows.map(r => t('ch7.c.' + r.k)), nw = Math.max(...names.map(n => c.measureText(n).width)) + 16, L = nw, R = w - 46, T = 42, rh = (h - T - 8) / X.rows.length, x = v => L + (R - L) * v / 140;
    X.rows.forEach((r, i) => { const y = T + i * rh; c.fillStyle = r.early ? C.gold : C.cyan; c.globalAlpha = 0.8; c.fillRect(L, y + 3, x(r.v) - L, rh - 6); c.globalAlpha = 1;
      c.fillStyle = C.ink; c.textAlign = 'right'; c.fillText(names[i], L - 8, y + rh / 2); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(fmt(r.v, 0), Math.max(x(r.v), x(100)) + 6, y + rh / 2); });
    c.strokeStyle = C.ink; c.lineWidth = 1.2; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x(100), T - 2); c.lineTo(x(100), h - 6); c.stroke(); c.setLineDash([]);
    key(c, { R: w - 18 }, [[C.gold, t('ch7.cv.early')], [C.cyan, t('ch7.cv.late')], [C.ink, t('ch7.cv.base')]]);
  } });
  wire(S, sync, ['c7Y'], ['c7cut']);
})();

/* ───────── ch8: silver ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const read = () => ({ share: num('c8S'), peg: $('#c8X').checked });
  function sync() {
    const P = read(), X = M.silver(P), a = X.at(1931);
    put('#c8So', pct(P.share, 0)); put('#c8R', fmt(a.rule, 1)); put('#c8A', fmt(a.real, 1)); put('#c8M', pct(X.miss, 1)); put('#c8N', t('u.of7', { v: X.signs }));
    const k = P.peg ? 'peg' : P.share < 1 ? 'part' : 'rule';
    putHTML('#c8Say', t('ch8.say.' + k, { s: X.signs, m: fmt(100 * X.miss, 1), p: fmt(100 * P.share, 0), v: fmt(a.rule, 1), d: fmt(100 * (1 - a.rule / 104.5), 0), a: fmt(100 * (a.real / 104.5 - 1), 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = M.silver(read()), f = frame(w, h, MG, 1929, 1936, 60, 160);
    grid(c, f, [1929, 1931, 1933, 1935], [60, 100, 160], String, String); axes(c, f, '');
    curve(c, f, X.rows, r => r.y, r => 104.5 * r.us, C.mute, 1.8); curve(c, f, X.rows, r => r.y, r => r.rule, C.cyan, 2.2, [6, 4]); curve(c, f, X.rows, r => r.y, r => r.real, C.gold, 2.8);
    key(c, f, [[C.gold, t('ch8.cv.real')], [C.cyan, t('ch8.cv.rule')], [C.mute, t('ch8.cv.us')]]);
  } });
  wire(S, sync, ['c8S'], [], ['c8X']);
})();

/* ───────── ch9: tariff ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const read = () => ({ law: num('c9H'), spec: num('c9S'), fall: num('c9D') });
  function sync() {
    const P = read(), X = M.tariff(P);
    put('#c9Ho', pct(P.law, 0)); put('#c9So', pct(P.spec, 0)); put('#c9Do', pct(P.fall, 0));
    put('#c9R', fmt(X.rate, 1) + '%'); put('#c9L', t('u.pts', { v: signed(X.byLaw, 1) })); put('#c9F', t('u.pts', { v: signed(X.byPrices, 1) })); put('#c9I', '$' + fmt(1 - P.fall, 2));
    putHTML('#c9Say', t('ch9.say.' + (X.byPrices < 0.05 ? 'law' : 'both'), { r: fmt(X.rate, 1), a: fmt(X.byLaw, 1), b: fmt(X.byPrices, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = M.tariff(read()), top = Math.max(80, Math.ceil(X.rate / 20) * 20), f = frame(w, h, MG, 0, 3, 0, top), bw = (f.R - f.L) / 3 * 0.56;
    grid(c, f, [], [0, top / 2, top], String, v => fmt(v, 0) + '%'); axes(c, f, '');
    c.strokeStyle = C.red; c.lineWidth = 1.6; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(M.DUTY[1932])); c.lineTo(f.R, f.Y(M.DUTY[1932])); c.stroke(); c.setLineDash([]);
    [[X.t0, 0, 'a'], [X.afterLaw, X.byLaw, 'b'], [X.rate, X.byPrices, 'c']].forEach(([v, add, k], i) => { const x = f.X(i + 0.5) - bw / 2;
      c.fillStyle = C.dimfill; c.fillRect(x, f.Y(v), bw, f.B - f.Y(v)); if (add > 0) { c.fillStyle = i === 1 ? C.gold : C.cyan; c.fillRect(x, f.Y(v), bw, f.Y(v - add) - f.Y(v)); }
      c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(fmt(v, 1) + '%', f.X(i + 0.5), f.B - 12); c.fillStyle = C.mute; c.fillText(t('ch9.cv.' + k), f.X(i + 0.5), f.B + 16); });
    key(c, f, [[C.red, t('ch9.cv.real')]]);
  } });
  wire(S, sync, ['c9H', 'c9S', 'c9D']);
})();

/* ───────── ch10: climbing out ───────── */
(() => {
  const cv = $('#c10Cv'); if (!cv) return;
  // the sliders are rounded; at their starting positions the exact values behind them are used
  const near = (id, v, exact) => (Math.abs(v - Number(document.getElementById(id).defaultValue)) < 1e-9 ? exact : v);
  const read = () => ({ gap: near('c10G', num('c10G'), M.usGap), pace: near('c10P', num('c10P'), M.usPace), trend: num('c10T'), setback: $('#c10X').checked });
  function sync() {
    const P = read(), X = M.hole(P), yrs = v => (v == null ? t('u.long') : u('yrs', fmt(v, 1)));
    put('#c10Go', pct(P.gap, 1)); put('#c10Po', pct(P.pace, 1)); put('#c10To', pct(P.trend, 2));
    put('#c10N', X.need > 0 ? '+' + pct(X.need, 0) : '0%'); put('#c10K', yrs(X.peak)); put('#c10B', yrs(X.back)); put('#c10W', X.back == null ? '–' : String(1933 + Math.round(X.back)));
    putHTML('#c10Say', t('ch10.say.' + (X.back == null ? 'never' : X.need <= 0 ? 'level' : 'ok'), { a: X.peak == null ? '' : fmt(X.peak, 1), b: X.back == null ? '' : fmt(X.back, 1), g: fmt(100 * P.pace, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = M.hole(read()), end = Math.min(25, Math.max(10, Math.ceil((X.back || 25) / 5) * 5)), pts = X.pts.filter(p => p.t <= end), k = X.old, top = Math.max(...pts.map(p => Math.max(p.y, p.tr))) / k;
    const f = frame(w, h, MG, 0, end, 0.4, Math.ceil(top * 5) / 5), st = end > 10 ? 5 : 2, xs = Array.from({ length: Math.floor(end / st) + 1 }, (_, i) => i * st);
    grid(c, f, xs, [0.5, 1, Math.ceil(top * 5) / 5], v => String(1933 + v), v => fmt(100 * v, 0));
    axes(c, f, '');
    c.strokeStyle = C.red; c.lineWidth = 1.4; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(f.L, f.Y(1)); c.lineTo(f.R, f.Y(1)); c.stroke(); c.setLineDash([]);
    curve(c, f, pts, p => p.t, p => p.tr / k, C.gold, 2, [6, 4]); curve(c, f, pts, p => p.t, p => p.y / k, C.cyan, 2.8);
    c.fillStyle = C.ink; M.GDP.slice(4).forEach((v, i) => { if (i <= end) { c.beginPath(); c.arc(f.X(i), f.Y(Math.min(v / M.GDP[0], f.y1)), 3, 0, 7); c.fill(); } });
    key(c, f, [[C.gold, t('ch10.cv.trend')], [C.cyan, t('ch10.cv.path')], [C.ink, t('ch10.cv.real')], [C.red, t('ch10.cv.old')]]);
  } });
  wire(S, sync, ['c10G', 'c10P', 'c10T'], [], ['c10X']);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
