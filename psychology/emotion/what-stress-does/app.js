/* What stress does: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.StressModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#77829a' };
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, 10, f.T - 13); }
}
// legend in the top margin, one or more rows above the axis title; every chart keeps a 70 px top margin for it
function legendAt(c, f, w, items) {
  let x = 10, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const W = c.measureText(label).width + 34;
    if (x + W > w - 4 && x > 10) { x = 10; y += 17; }
    c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 19, y); x += W;
  }
}
/* gridlines, tick labels and a poly-line, shared by every chart */
function grid(c, f, xs, ys, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const v of ys) { const y = f.Y(v); c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke(); c.textAlign = 'right'; c.fillText(yf ? yf(v) : String(v), f.L - 7, y); }
  for (const v of xs) { const x = f.X(v); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(String(v), x, f.B + 14); }
}
function line(c, xs, ys, X, Y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); xs.forEach((x, i) => (i ? c.lineTo(X(x), Y(ys[i])) : c.moveTo(X(x), Y(ys[i])))); c.stroke(); c.setLineDash([]);
}
const pc = (x, d) => fmt(x * 100, d || 0) + '%';

/* ───────── ch2: one stressor on the HPA loop ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const base = M.pulse();
  let P, r;
  function sync() {
    P = { g: num('c2G'), s: num('c2S'), open: $('#c2Open').checked }; r = M.pulse(P);
    put('#c2Go', pc(P.g)); put('#c2So', pc(P.s / M.HPA.s));
    put('#c2C0', fmt(r.C0, 2)); put('#c2Pk', u('x', fmt(r.ratio, 1))); put('#c2Tp', u('min', fmt(r.tPeak)));
    put('#c2Bk', r.back == null ? t('na') : u('min', fmt(r.back))); put('#c2Eb', r.backE == null ? t('na') : u('min', fmt(r.backE)));
    putHTML('#c2Say', t('ch2.say.' + (P.open ? 'open' : 'on'), { tp: fmt(r.tPeak), peak: fmt(r.ratio, 1), back: r.back == null ? t('na') : fmt(r.back) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const top = Math.max(3, Math.ceil(r.peak + 0.6)), eTop = Math.max(12, Math.ceil(r.peakE / 6) * 6);
    const f = frame(w, h, [70, 38, 42, 36], -30, 330, 0, top), yE = v => f.B - (f.B - f.T) * v / eTop;
    grid(c, f, [0, 60, 120, 180, 240, 300], Array.from({ length: top + 1 }, (_, i) => i));
    c.fillStyle = 'rgba(240,122,109,.14)'; c.fillRect(f.X(0), f.T, f.X(M.HPA.dur) - f.X(0), f.B - f.T);
    c.fillStyle = C.cyan; c.textAlign = 'left';
    for (const v of [0, eTop / 2, eTop]) c.fillText(String(v), f.R + 7, yE(v));
    axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const cut = a => a.filter((_, i) => r.t[i] <= 330), tt = cut(r.t);
    line(c, cut(base.t), cut(base.C), f.X, f.Y, C.dimfill, 1.8, [4, 4]);
    line(c, tt, cut(r.E), f.X, yE, C.cyan, 2);
    line(c, tt, cut(r.C), f.X, f.Y, C.gold, 2.8);
    c.fillStyle = C.gold; c.beginPath(); c.arc(f.X(r.tPeak), f.Y(r.peak), 4.5, 0, Math.PI * 2); c.fill();
    legendAt(c, f, w, [[C.gold, t('ch2.cv.c')], [C.cyan, t('ch2.cv.e')], [C.dimfill, t('ch2.cv.ref')]]);
  } });
  onIn(['c2G', 'c2S', 'c2Open'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: cues and arousal ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const xs = Array.from({ length: 201 }, (_, i) => i / 20), Q = M.CUE;
  let P, r;
  function sync() {
    P = { k: num('c3K'), n: num('c3N') }; r = M.cue(P);
    put('#c3Ko', String(P.k)); put('#c3No', String(P.n));
    put('#c3Pk', fmt(r.peak, 1)); put('#c3Lo', fmt(r.m[0], 0)); put('#c3Mi', fmt(r.m[1], 0)); put('#c3Hi', fmt(r.m[2], 0));
    const win = r.win < 0.01 ? '<1' : r.win > 0.99 ? '>99' : fmt(r.win * 100, 0);
    put('#c3Win', win + '%'); put('#c3Nul', pc(r.nul));
    putHTML('#c3Say', t('ch3.say.' + (r.m[1] > r.m[0] ? 'mid' : 'low'), { n: P.n, win: win.replace('<', '&lt;').replace('>', '&gt;'), pk: fmt(r.peak, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [70, 16, 42, 40], 0, 10, 0, 110);
    grid(c, f, [0, 2, 4, 6, 8, 10], [0, 25, 50, 75, 100]); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    line(c, xs, xs.map(a => M.perf(a, 1)), f.X, f.Y, C.dimfill, 1.8, [4, 4]);
    line(c, xs, xs.map(a => M.perf(a, P.k)), f.X, f.Y, C.gold, 2.8);
    c.strokeStyle = C.gold; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(f.X(r.peak), f.Y(r.best)); c.lineTo(f.X(r.peak), f.B); c.stroke(); c.setLineDash([]);
    [Q.lo, Q.mid, Q.hi].forEach((a, i) => {
      const x = f.X(a), y = f.Y(r.m[i]); c.strokeStyle = C.red; c.lineWidth = 2;
      c.beginPath(); c.moveTo(x, f.Y(r.m[i] + r.se)); c.lineTo(x, f.Y(Math.max(0, r.m[i] - r.se))); c.stroke();
      c.fillStyle = C.red; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill();
    });
    legendAt(c, f, w, [[C.gold, t('ch3.cv.cur')], [C.dimfill, t('ch3.cv.easy')], [C.red, t('ch3.cv.grp')]]);
  } });
  onIn(['c3K', 'c3N'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch4: weeks of load ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  let P, r;
  function sync() {
    P = { n: num('c4N'), off: num('c4Off'), weeks: num('c4W') }; r = M.load(P);
    put('#c4No', u('per', P.n)); put('#c4Offo', u('day', P.off)); put('#c4Wo', u('week', P.weeks));
    put('#c4F', fmt(r.first, 2)); put('#c4La', fmt(r.Cend, 2)); put('#c4R', pc(r.Rend)); put('#c4Bk', r.back == null ? t('na') : u('day', r.back));
    const k = P.n === 0 ? 'none' : r.Rend >= 0.95 ? 'slight' : 'load';
    putHTML('#c4Say', t('ch4.say.' + k, { pw: r.perWeek, w: P.weeks, r: fmt(r.Rend * 100, 0), first: fmt(r.first, 2), last: fmt(r.Cend, 2), back: r.back == null ? t('na') : r.back }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), end = r.day.length, f = frame(w, h, [70, 16, 42, 40], 0, end, 0.4, 2);
    const every = end > 90 ? 28 : 14, xs = []; for (let d = 0; d <= end; d += every) xs.push(d);
    grid(c, f, xs, [0.5, 1, 1.5, 2], v => v.toFixed(1));
    c.fillStyle = 'rgba(163,170,184,.10)'; c.fillRect(f.L, f.T, f.X(P.weeks * 7) - f.L, f.B - f.T);
    axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    line(c, r.day, r.R, f.X, f.Y, C.green, 2.6); line(c, r.day, r.C, f.X, f.Y, C.gold, 2.6);
    legendAt(c, f, w, [[C.gold, t('ch4.cv.c')], [C.green, t('ch4.cv.r')], [C.dimfill, t('ch4.cv.zone')]]);
  } });
  onIn(['c4N', 'c4Off', 'c4W'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: yoked rats, two theories ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const G = [['exec', C.green, 'a'], ['yoked', C.red, 'b'], ['none', C.mute, 'c']];
  let r;
  function sync() {
    const th = radio('c6th') || 'old', pf = radio('c6pfc') || 'on';
    r = M.yoke({ theory: th, pfc: pf === 'on' });
    put('#c6A', pc(r.exec.fail)); put('#c6B', pc(r.yoked.fail)); put('#c6C', pc(r.none.fail));
    putHTML('#c6Say', t('ch6.say.' + th + '_' + pf, { a: fmt(r.exec.fail * 100, 0), b: fmt(r.yoked.fail * 100, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), split = w * 0.56, pct = v => Math.round(v * 100) + '%';
    const f = frame(split, h, [70, 12, 42, 42], 1, M.YOKE.n1, 0, 1), g = frame(w - split, h, [70, 10, 42, 42], 0, 3, 0, 1);
    grid(c, f, [1, 20, 40, 60], [0, 0.5, 1], pct); axes(c, f, t('ch6.cv.x'), '');
    const xs = r.exec.d1.map((_, i) => i + 1);
    for (const [k, col] of [G[2], G[1], G[0]]) line(c, xs, r[k].d1, f.X, f.Y, col, k === 'none' ? 1.8 : 2.6, k === 'none' ? [5, 5] : null);
    c.save(); c.translate(split, 0); grid(c, g, [], [0, 0.5, 1], pct); axes(c, g, '', '');
    G.forEach(([k, col, l], i) => { const x = g.X(i + 0.2), W = g.X(i + 0.8) - x, y = g.Y(r[k].fail); c.fillStyle = col; c.fillRect(x, y, W, g.B - y); c.textAlign = 'center'; c.fillText(t('dg.triad.' + l), x + W / 2, g.B + 14); });
    c.restore();
    c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch6.cv.d1'), 10, 56); c.fillText(t('ch6.cv.d2'), split + 10, 56);
    legendAt(c, { L: 10, T: 56 }, w, G.map(([, col, l]) => [col, t('ch6.cv.' + l)]));
  } });
  onRadio('c6th', () => { sync(); S.dirty = true; }); onRadio('c6pfc', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: appraisal ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  let r, D;
  function sync() {
    const R = num('c7R'), k = num('c7W'); D = num('c7D'); r = M.appraise({ R, r: k });
    const a = r.up[D * 4], b = r.down[D * 4];
    put('#c7Ro', String(R)); put('#c7Wo', String(k)); put('#c7Do', String(D));
    put('#c7Tip', fmt(r.tip, 1)); put('#c7Free', fmt(r.free, 1)); put('#c7A', pc(a)); put('#c7B', pc(b));
    putHTML('#c7Say', t('ch7.say.' + (b - a > 0.05 ? 'two' : 'one'), { d: D, a: fmt(a * 100, 0), b: fmt(b * 100, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [70, 16, 42, 46], 0, 100, 0, 1.12);
    grid(c, f, [0, 20, 40, 60, 80, 100], [0, 0.25, 0.5, 0.75, 1], v => Math.round(v * 100) + '%'); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    c.strokeStyle = C.gold; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(D), f.T); c.lineTo(f.X(D), f.B); c.stroke(); c.setLineDash([]);
    line(c, r.D, r.down, f.X, f.Y, C.cyan, 4.5); line(c, r.D, r.up, f.X, f.Y, C.red, 2.2);
    for (const [v, col] of [[r.down[D * 4], C.cyan], [r.up[D * 4], C.red]]) { c.fillStyle = col; c.beginPath(); c.arc(f.X(D), f.Y(v), 5, 0, Math.PI * 2); c.fill(); }
    legendAt(c, f, w, [[C.red, t('ch7.cv.up')], [C.cyan, t('ch7.cv.down')], [C.gold, t('ch7.cv.now')]]);
  } });
  onIn(['c7R', 'c7W', 'c7D'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: hidden cause ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  let P, r;
  function sync() {
    P = { rr: num('c8Rr'), a: num('c8A'), b: num('c8B'), p: num('c8P') / 100 }; r = M.conf(P);
    put('#c8Rro', fmt(P.rr, 2)); put('#c8Ao', fmt(P.a, 1)); put('#c8Bo', fmt(P.b, 1)); put('#c8Po', pc(P.p));
    put('#c8Bf', u('x', fmt(r.B, 2))); put('#c8Left', r.explained ? u('x', '1') : u('x', fmt(r.left, 2))); put('#c8E', u('x', fmt(r.e, 2))); put('#c8Paf', pc(r.paf, 1));
    putHTML('#c8Say', t('ch8.say.' + (r.explained ? 'gone' : 'left'), { B: fmt(r.B, 2), left: fmt(r.left, 2), e: fmt(r.e, 2), rr: fmt(P.rr, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [70, 16, 42, 34], 1, 8, 1, 8);
    grid(c, f, [1, 2, 3, 4, 5, 6, 7, 8], [1, 2, 4, 6, 8]); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    // boundary a·b/(a + b - 1) = rr  →  b = rr(a - 1)/(a - rr)
    const xs = [], ys = [], a0 = P.rr * 7 / (8 - P.rr); // where the boundary crosses b = 8
    for (let i = 0; i <= 200; i++) { const a = a0 + (8 - a0) * Math.pow(i / 200, 2); xs.push(a); ys.push(P.rr * (a - 1) / (a - P.rr)); }
    c.fillStyle = 'rgba(233,185,73,.10)'; c.beginPath(); xs.forEach((x, i) => (i ? c.lineTo(f.X(x), f.Y(ys[i])) : c.moveTo(f.X(x), f.Y(ys[i])))); c.lineTo(f.R, f.T); c.closePath(); c.fill();
    line(c, xs, ys, f.X, f.Y, C.gold, 2.6);
    c.fillStyle = C.gold; c.textAlign = 'right'; c.fillText(t('ch8.cv.zone'), f.R - 10, f.T + 24);
    c.fillStyle = C.red; c.beginPath(); c.arc(f.X(P.a), f.Y(P.b), 6, 0, Math.PI * 2); c.fill();
    legendAt(c, f, w, [[C.gold, t('ch8.cv.line')], [C.red, t('ch8.cv.pt')]]);
  } });
  onIn(['c8Rr', 'c8A', 'c8B', 'c8P'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
