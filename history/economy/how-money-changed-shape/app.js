/* How money changed shape: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.MoneyModels;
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

/* ───────── ch1: a fair ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const run = () => M.fair({ n: num('c1N'), seed: num('c1S'), lean: num('c1L') });
  let S;
  function sync() {
    const F = run(), P = F.p, all = u('debt', fmt(F.all)), saved = pct(F.saved);
    put('#c1No', fmt(P.n)); put('#c1So', fmt(P.seed)); put('#c1Lo', pct(P.lean));
    put('#c1Gross', fmt(F.gross)); put('#c1All', fmt(F.all)); put('#c1Saved', saved);
    putHTML('#c1Say', t('ch1.say.' + (P.lean >= 1 ? 'oneway' : P.lean > 0.3 ? 'lean' : 'even'), { all, gross: fmt(F.gross), saved }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), F = run(), L = 12, R = w - 12, max = F.gross;
    [['gross', F.gross, C.red], ['pair', F.pair, C.violet], ['all', F.all, C.gold]].forEach(([k, v, col], i) => {
      const y = 12 + i * 42; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch1.cv.' + k), L, y); c.textAlign = 'right'; c.fillStyle = C.ink; c.fillText(fmt(v), R, y);
      c.fillStyle = C.grid; c.fillRect(L, y + 10, R - L, 14); c.fillStyle = col; c.fillRect(L, y + 10, (R - L) * v / max, 14);
    });
    const top = 146, mid = (L + R) / 2, rowH = (h - top - 18) / F.net.length, m = Math.max(...F.net.map(Math.abs), 1), half = (R - L) / 2 - 40;
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch1.cv.net'), L, top);
    F.net.forEach((v, i) => { const y = top + 12 + rowH * (i + 0.5), W = half * Math.abs(v) / m; c.fillStyle = v < 0 ? C.red : C.green; c.fillRect(v < 0 ? mid - W : mid, y - rowH * 0.3, Math.max(W, 1), rowH * 0.6); c.fillStyle = C.ink; c.textAlign = v < 0 ? 'right' : 'left'; c.fillText(fmt(v), v < 0 ? mid - W - 5 : mid + W + 5, y); });
    c.strokeStyle = C.dimfill; c.lineWidth = 1; c.beginPath(); c.moveTo(mid, top + 12); c.lineTo(mid, h - 6); c.stroke();
  } });
  onIn(['c1N', 'c1S', 'c1L'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch4: stretching the silver ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const run = () => M.debase({ x: num('c4X'), theta: num('c4T') });
  let S;
  function sync() {
    const D = run(), a = D.at(10), f = pct(a.f, a.f < 0.1 ? 1 : 0), p = u('x', fmt(a.P, 1));
    put('#c4Xo', pct(D.p.x)); put('#c4To', pct(D.p.theta)); put('#c4F', f); put('#c4P', p); put('#c4Half', D.half < 0 ? u('inrounds', D.p.n) : u('round', D.half));
    putHTML('#c4Say', t('ch4.say.' + (D.p.theta <= 0 ? 'asleep' : D.p.theta >= 1 ? 'full' : 'mid'), { f, p }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), D = run(), f = frame(w, h, MG, 0, 20, 0, 1);
    grid(c, f, [0, 5, 10, 15, 20], [0, 0.25, 0.5, 0.75, 1], String, v => pct(v)); axes(c, f, t('ch4.cv.x'));
    curve(c, f, D.pts, p => p.t, p => p.f, C.gold, 4); curve(c, f, D.pts, p => p.t, p => 1 / p.P, C.cyan, 2, [6, 4]);
    key(c, f, [[C.gold, t('ch4.cv.f')], [C.cyan, t('ch4.cv.v')]]);
  } });
  onIn(['c4X', 'c4T'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch5: two coins ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const run = () => M.gresham({ b: num('c5B'), c: num('c5C'), rule: radio('c5rule') || 'face' });
  let S;
  function sync() {
    const G = run(), hold = pct(G.hold), year = pct(G.at(12).share);
    put('#c5Bo', pct(G.p.b)); put('#c5Co', pct(G.p.c)); put('#c5Hold', hold); put('#c5Year', year);
    put('#c5Tenth', G.tenth >= 0 ? u('month', G.tenth) : G.hold > 0 ? u('inmonths', G.p.n) : t('u.never'));
    putHTML('#c5Say', t('ch5.say.' + (G.p.b >= 1 ? 'none' : G.p.rule !== 'face' ? G.p.rule : G.hold > 0.4 ? 'gone' : 'slow'), { hold, year }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), G = run(), f = frame(w, h, MG, 0, 36, 0, 1);
    grid(c, f, [0, 12, 24, 36], [0, 0.5, 1], String, v => pct(v)); axes(c, f, t('ch5.cv.x'));
    c.fillStyle = C.gold; c.globalAlpha = 0.18; c.beginPath(); c.moveTo(f.X(0), f.Y(0)); G.pts.forEach(p => c.lineTo(f.X(p.t), f.Y(p.share))); c.lineTo(f.X(36), f.Y(0)); c.fill(); c.globalAlpha = 1;
    curve(c, f, G.pts, p => p.t, p => p.share, C.gold, 2.6);
    key(c, f, [[C.gold, t('ch5.cv.y')]]);
  } });
  onRadio('c5rule', sync); onIn(['c5B', 'c5C'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch7: notes out, back and in the vault ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const PRE = { song: [36, 0.3, 36], war: [120, 0.3, 36], ming: [40, 0.02, 0] };
  // Chinese counts strings in units of ten thousand, English in thousands
  const wan = v => u('wan', effLang() === 'zh' ? fmt(v) : fmt(Math.round(v * 10) * 1000));
  const run = () => M.notes({ g: num('c7G'), tau: num('c7T'), R: num('c7R') });
  let S;
  function sync() {
    const N = run(), v = pct(N.end.v), shut = N.shut < 0 ? '' : u('year', N.shut);
    put('#c7Go', wan(N.p.g)); put('#c7To', pct(N.p.tau)); put('#c7Ro', wan(N.p.R));
    put('#c7N', wan(N.end.N)); put('#c7V', v); put('#c7Shut', N.shut < 0 ? u('inrun', N.p.n) : shut);
    const safe = N.p.g <= N.safe + 1e-9 || (N.shut < 0 && N.end.N < N.p.want - 1e-9);
    putHTML('#c7Say', t('ch7.say.' + (safe ? 'safe' : N.shut < 0 ? 'slow' : N.p.R > 0 ? 'drain' : 'bare'), { v, shut }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), N = run(), f = frame(w, h, MG, 0, 40, 0, 1);
    grid(c, f, [0, 10, 20, 30, 40], [0, 0.5, 1], String, v => pct(v)); axes(c, f, t('ch7.cv.x'));
    if (N.p.R > 0) curve(c, f, N.pts, p => p.t, p => p.R / N.p.R, C.gold, 6);
    curve(c, f, N.pts, p => p.t, p => p.v, C.cyan, 2.4);
    key(c, f, N.p.R > 0 ? [[C.cyan, t('ch7.cv.v')], [C.gold, t('ch7.cv.r')]] : [[C.cyan, t('ch7.cv.v')]]);
  } });
  onRadio('c7set', () => { const v = PRE[radio('c7set')]; ['c7G', 'c7T', 'c7R'].forEach((id, i) => setv(id, v[i])); sync(); });
  onIn(['c7G', 'c7T', 'c7R'], () => { $$('input[name="c7set"]').forEach(e => { e.checked = false; }); sync(); }); langHooks.push(sync); sync();
})();

/* ───────── ch9: Hume's two tanks ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const run = () => M.hume({ s: num('c9S'), e: num('c9E'), mode: radio('c9mode') || 'flow' });
  let S;
  function sync() {
    const H = run(), P = H.p, hide = P.mode === 'hide', level = Math.abs(P.s - 1) < 1e-9;
    const close = level ? t('u.never') : H.close < 0 ? u('inrun', P.n) : u('year', H.close), out = H.out < 0 ? u('inrun', P.n) : u('year', H.out);
    put('#c9So', pct(P.s)); put('#c9Eo', fmt(P.e, 1)); put('#c9Gap', pct(P.s)); put('#c9Close', level ? '–' : hide ? t('u.never') : close); put('#c9Out', hide && !level ? out : t('u.never'));
    putHTML('#c9Say', t('ch9.say.' + (level ? 'level' : hide ? (H.out < 0 ? 'hideslow' : 'hide') : P.s < 1 ? 'in' : 'outflow'), { close, settle: fmt(H.settle, 1), out, n: P.n }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), H = run(), top = Math.max(...H.pts.map(p => Math.max(p.a, p.b))), step = top <= 60 ? 20 : 50, max = step * Math.ceil(top / step + 0.05), f = frame(w, h, MG, 0, 60, 0, max);
    grid(c, f, [0, 20, 40, 60], Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step), String, v => fmt(v)); axes(c, f, t('ch9.cv.x'));
    curve(c, f, H.pts, p => p.t, p => p.b, C.cyan, 2.6); curve(c, f, H.pts, p => p.t, p => p.a, C.gold, 2.6);
    key(c, f, [[C.gold, t('ch9.cv.a')], [C.cyan, t('ch9.cv.b')]]);
  } });
  onRadio('c9mode', sync); onIn(['c9S', 'c9E'], sync); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
