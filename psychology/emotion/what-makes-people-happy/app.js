/* How much happiness money buys: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows psychology/decision/why-we-choose-badly/app.js. */
(() => {
'use strict';
const M = window.HappyModels;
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
const usd = x => t('u.usd', { v: fmt(x, 0) });
const sd = (x, d) => t('u.sd', { v: fmt(x, d == null ? 2 : d) });
const step = (x, d) => t('u.step', { v: fmt(x, d == null ? 2 : d) });
const kUsd = x => (x >= 1000 ? fmt(x / 1000, 0) + 'k' : fmt(x, 0));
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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 11); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
// a label kept inside the plot and away from already placed boxes
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h });
  c.fillStyle = 'rgba(15,18,25,.82)'; c.fillRect(lx - 2, ly - h / 2, w + 4, h);
  c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const INC_TICKS = [10000, 20000, 50000, 100000, 200000, 500000];

/* ───────── ch2: the log curve ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ y: Math.round(Math.pow(10, num('c2Y')) / 1000) * 1000, d: num('c2D'), ax: radio('c2ax') });
  const sim = reg(cv, {
    draw() {
      const P = st(), lg = P.ax === 'log';
      const { c, w, h } = fit(cv);
      const X = v => (lg ? M.log2(v) : v);
      const f = frame(w, h, [24, 16, 34, 40], X(lg ? 10000 : 0), X(600000), 4, 8.2);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      xTicks(c, f, (lg ? INC_TICKS : [0, 100000, 200000, 300000, 400000, 500000]).map(v => [X(v), kUsd(v)]));
      yTicks(c, f, [4, 5, 6, 7, 8].map(v => [v, String(v)]));
      const pts = range(Math.log(10000), Math.log(600000), 160).map(l => { const v = Math.exp(l); return [f.X(X(v)), f.Y(M.ladder(v))]; });
      line(c, pts, C.gold, 2.5);
      const placed = [];
      const seg = (y0, d, col) => {
        const y1 = y0 + d, a = M.ladder(y0), b = M.ladder(y1);
        line(c, [[f.X(X(y0)), f.Y(a)], [f.X(X(y1)), f.Y(a)]], C.mute, 1, [3, 3]);
        line(c, [[f.X(X(y1)), f.Y(a)], [f.X(X(y1)), f.Y(b)]], col, 3);
        dot(c, f.X(X(y0)), f.Y(a), 4.5, C.ink); dot(c, f.X(X(y1)), f.Y(b), 4.5, col);
      };
      const e = M.sameGainRaise(P.y, P.d, 5 * P.y);
      if (5 * P.y + e <= 600000) seg(5 * P.y, e, C.cyan);
      seg(P.y, P.d, C.green);
      label(c, t('ch2.cv.you'), f.X(X(P.y)) - 6, f.Y(M.ladder(P.y)) + 14, C.ink, placed, f, 'right');
    },
  });
  function update() {
    const P = st(), L = M.ladder(P.y), g = M.raiseGain(P.y, P.d), e = M.sameGainRaise(P.y, P.d, 5 * P.y);
    put('#c2Yo', usd(P.y)); put('#c2Do', usd(P.d));
    put('#c2L', fmt(L, 1)); put('#c2G', step(g)); put('#c2Eq', usd(e)); put('#c2Dbl', step(M.CH2.b, 1));
    putHTML('#c2Say', t('ch2.say', { y: usd(P.y), l: fmt(L, 1), d: usd(P.d), g: fmt(g, 2), y5: usd(5 * P.y), e: usd(e) }));
    sim.dirty = true;
  }
  onIn(['c2Y', 'c2D'], update); onRadio('c2ax', update);
  langHooks.push(update); update();
}

/* ───────── ch3: two measures of one population ───────── */
{
  const cv = $('#c3Cv');
  const st = () => ({ qU: num('c3Q'), s: num('c3S') });
  const QS = [0.1, 0.3, 0.5, 0.7, 0.9];
  const sim = reg(cv, {
    draw() {
      const P = st();
      const { c, w, h } = fit(cv);
      const lo = M.log2(15000), hi = M.log2(500000), xs = range(lo, hi, 120).map(l => Math.pow(2, l));
      const qLow = P.qU > 0 ? P.qU / 2 : null;
      let y0 = Infinity, y1 = -Infinity;
      for (const q of QS.concat(qLow ? [qLow] : [])) for (const v of [15000, 500000]) { const H = M.hAt(q, v, P); y0 = Math.min(y0, H); y1 = Math.max(y1, H); }
      const mid = h * 0.56;
      const f1 = frame(w, h, [24, 16, h - mid, 46], lo, hi, Math.floor(y0 * 2) / 2, Math.ceil(y1 * 2) / 2);
      const f2 = frame(w, h, [mid + 36, 16, 34, 46], lo, hi, 0, 0.35);
      axes(c, f1, '', t('ch3.cv.top')); axes(c, f2, t('ch3.cv.x'), t('ch3.cv.bot'));
      const yt = []; for (let v = f1.y0; v <= f1.y1 + 1e-9; v += 1) yt.push([v, fmt(v, 0)]);
      yTicks(c, f1, yt); yTicks(c, f2, [0, 0.1, 0.2, 0.3].map(v => [v, pct(v)]));
      xTicks(c, f2, INC_TICKS.filter(v => v >= 15000).map(v => [M.log2(v), kUsd(v)]));
      for (const f of [f1, f2]) line(c, [[f.X(M.log2(M.CH3.k)), f.T], [f.X(M.log2(M.CH3.k)), f.B]], C.mute, 1, [4, 4]);
      for (const q of QS) line(c, xs.map(v => [f1.X(M.log2(v)), f1.Y(M.hAt(q, v, P))]), C.dimfill, 1.5);
      if (qLow) line(c, xs.map(v => [f1.X(M.log2(v)), f1.Y(M.hAt(qLow, v, P))]), C.red, 2.2);
      line(c, xs.map(v => [f1.X(M.log2(v)), f1.Y(M.meanH(v, P))]), C.gold, 2.8);
      line(c, xs.map(v => [f2.X(M.log2(v)), f2.Y(Math.min(0.35, M.badShare(v, P)))]), C.cyan, 2.8);
      const placed = [];
      label(c, t('ch3.cv.k'), f1.X(M.log2(M.CH3.k)) + 4, f1.T + 8, C.mute, placed, f1);
    },
  });
  function update() {
    const P = st(), m = M.meanH(400000, P) - M.meanH(100000, P);
    put('#c3Qo', pct(P.qU)); put('#c3So', fmt(P.s, 2));
    put('#c3B50', pct(M.badShare(50000, P))); put('#c3B100', pct(M.badShare(100000, P))); put('#c3B400', pct(M.badShare(400000, P)));
    put('#c3Mean', sd(m));
    putHTML('#c3Say', P.qU > 0 ? t('ch3.say.plat', { q: pct(P.qU), b: pct(M.badShare(400000, P)), m: sd(m) }) : t('ch3.say.none', { b: pct(M.badShare(400000, P)), m: sd(m) }));
    sim.dirty = true;
  }
  onIn(['c3Q', 'c3S'], update);
  langHooks.push(update); update();
}

/* ───────── ch4: relative income ───────── */
{
  const cv = $('#c4Cv');
  const st = () => ({ g: num('c4G'), ref: radio('c4ref') });
  const YEARS = [[1, C.cyan], [2, C.violet], [4, C.red]];
  const sim = reg(cv, {
    draw() {
      const P = st();
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [24, 16, 34, 40], -2, 4, -2.2, 2.2);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, [-2, -1, 0, 1, 2, 3, 4].map(v => [v, '×' + fmt(Math.pow(2, v), v < 0 ? 2 : 0)]));
      yTicks(c, f, [-2, -1, 0, 1, 2].map(v => [v, fmt(v, 0)]));
      for (const [yb, col] of YEARS) {
        const a = M.log2(yb) - 2, b = M.log2(yb) + 2;
        line(c, [[f.X(a), f.Y(M.relU(Math.pow(2, a), yb, P))], [f.X(b), f.Y(M.relU(Math.pow(2, b), yb, P))]], col, 2);
      }
      const pts = YEARS.map(([yb]) => [f.X(M.log2(yb)), f.Y(M.relU(yb, yb, P))]);
      line(c, pts, C.gold, 2.5, [6, 4]);
      pts.forEach(([x, y]) => dot(c, x, y, 5.5, C.gold));
    },
  });
  function update() {
    const P = st(), S = M.relSlopes(P);
    put('#c4Go', fmt(P.g, 2));
    put('#c4Own', step(S.own)); put('#c4All', step(S.all)); put('#c4Across', step(S.across)); put('#c4Period', step(S.period));
    const key = P.g >= 0.999 ? 'full' : P.g <= 0.001 ? 'none' : 'part';
    putHTML('#c4Say', t('ch4.say.' + key, { o: fmt(S.own, 2), p: fmt(S.period, 2), q: fmt(S.own * M.log2(M.CH4.growth), 2) }));
    sim.dirty = true;
  }
  onIn(['c4G'], update); onRadio('c4ref', update);
  langHooks.push(update); update();
}

/* ───────── ch5: adaptation ───────── */
{
  const cv = $('#c5Cv');
  const st = () => ({ pattern: radio('c5pat'), rho: num('c5Rho'), tau: num('c5Tau'), lam: num('c5Lam') });
  const sim = reg(cv, {
    draw() {
      const P = st(), S = M.adaptStats(P), R = M.adapt(S.x, P).R;
      const { c, w, h } = fit(cv);
      const all = S.H.concat(S.x, [0]);
      const lo = Math.min(...all), hi = Math.max(...all), pad = 0.15 * Math.max(1, hi - lo);
      const f = frame(w, h, [24, 16, 34, 44], -3, 60, lo - pad, hi + pad);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      xTicks(c, f, [0, 12, 24, 36, 48, 60].map(v => [v, String(v)]));
      const yt = []; const stp = hi - lo > 2 ? 1 : 0.5; for (let v = Math.ceil((lo - pad) / stp) * stp; v <= hi + pad; v += stp) yt.push([v, fmt(v, stp < 1 ? 1 : 0)]);
      yTicks(c, f, yt);
      const T = S.x.map((_, i) => i);
      line(c, [[f.X(-3), f.Y(0)], [f.X(0), f.Y(0)]].concat(T.map(i => [f.X(i), f.Y(S.x[i])])), C.mute, 1.6, [5, 4]);
      line(c, [[f.X(-3), f.Y(0)]].concat(T.map(i => [f.X(i), f.Y(R[i])])), C.violet, 1.8);
      line(c, [[f.X(-3), f.Y(0)], [f.X(0), f.Y(0)]].concat(T.map(i => [f.X(i), f.Y(S.H[i])])), C.gold, 2.6);
      for (const m of [12, 24]) dot(c, f.X(m), f.Y(S.H[m]), 4, C.gold);
    },
  });
  function update() {
    const P = st(), S = M.adaptStats(P);
    put('#c5Rhoo', fmt(P.rho, 2)); put('#c5Tauo', t('u.mo', { v: fmt(P.tau, 0) })); put('#c5Lamo', fmt(P.lam, 1));
    put('#c5Now', step(S.now)); put('#c5Y1', step(S.y1)); put('#c5Y2', step(S.y2)); put('#c5Half', t('u.mo', { v: fmt(S.half, 1) }));
    putHTML('#c5Say', t('ch5.say.' + P.pattern, { n: fmt(Math.abs(S.now), 2), y1: fmt(S.y1, 2), y2: fmt(Math.abs(S.y2), 2), h: t('u.mo', { v: fmt(S.half, 1) }), r: fmt(P.rho, 2), l: fmt(P.lam, 1), e: fmt(S.H[60], 2) }));
    sim.dirty = true;
  }
  onIn(['c5Rho', 'c5Tau', 'c5Lam'], update); onRadio('c5pat', update);
  langHooks.push(update); update();
}

/* ───────── ch6: constant versus intermittent burden ───────── */
{
  const cv = $('#c6Cv');
  const st = () => ({ d: num('c6D'), rho: num('c6Rho'), tau: num('c6Tau'), lam: num('c6Lam') });
  const SHOW = 240;
  const sim = reg(cv, {
    draw() {
      const P = st(), B = M.burden(P);
      const { c, w, h } = fit(cv);
      const Hi = B.Hi.slice(0, SHOW + 1), Hc = B.Hc.slice(0, SHOW + 1);
      const lo = Math.min(...Hi, ...Hc), hi = Math.max(0.2, ...Hi, ...Hc);
      const f = frame(w, h, [24, 16, 34, 44], 0, SHOW, lo - 0.15, hi + 0.1);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      xTicks(c, f, [0, 60, 120, 180, 240].map(v => [v, String(v)]));
      const yt = []; for (let v = Math.ceil((lo - 0.15) * 2) / 2; v <= hi + 0.1; v += 0.5) yt.push([v, fmt(v, 1)]);
      yTicks(c, f, yt);
      line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.line, 1);
      line(c, Hi.map((v, i) => [f.X(i), f.Y(v)]), C.red, 1.2);
      line(c, Hc.map((v, i) => [f.X(i), f.Y(v)]), C.cyan, 2.6);
    },
  });
  function update() {
    const P = st(), B = M.burden(P);
    put('#c6Do', pct(P.d)); put('#c6Rhoo', fmt(P.rho, 2)); put('#c6Tauo', t('u.day', { v: fmt(P.tau, 0) })); put('#c6Lamo', fmt(P.lam, 1));
    put('#c6AvgC', fmt(B.avgC, 2)); put('#c6AvgI', fmt(B.avgI, 2)); put('#c6Bad', fmt(B.badDay, 2));
    put('#c6Ratio', Math.abs(B.avgC) > 1e-3 ? t('u.x', { v: fmt(B.avgI / B.avgC, 1) }) : t('na'));
    putHTML('#c6Say', t('ch6.say', { c: fmt(B.avgC, 2), i: fmt(B.avgI, 2), b: fmt(B.badDay, 2), d: pct(P.d) }));
    sim.dirty = true;
  }
  onIn(['c6D', 'c6Rho', 'c6Tau', 'c6Lam'], update);
  langHooks.push(update); update();
}

/* ───────── ch8: peak–end ───────── */
{
  const cv = $('#c8Cv');
  const st = () => ({ tail: num('c8T'), m: num('c8M'), w: num('c8W') });
  const n1 = x => fmt(x, Number.isInteger(x) ? 0 : 1);
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.peakEnd(P), base = M.CH8.knots;
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [24, 16, 34, 40], 0, 14, 0, 10);
      axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      xTicks(c, f, [0, 2, 4, 6, 8, 10, 12, 14].map(v => [v, String(v)]));
      yTicks(c, f, [0, 2, 4, 6, 8, 10].map(v => [v, String(v)]));
      const poly = (k, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(f.X(k[0][0]), f.Y(0)); k.forEach(([x, y]) => c.lineTo(f.X(x), f.Y(y))); c.lineTo(f.X(k[k.length - 1][0]), f.Y(0)); c.closePath(); c.fill(); };
      poly(base, 'rgba(233,185,73,.35)');
      if (P.tail > 0) poly(R.k.slice(base.length - 1), 'rgba(99,199,230,.35)');
      line(c, R.k.map(([x, y]) => [f.X(x), f.Y(y)]), C.ink, 2);
      const pk = R.k.find(p => p[1] === R.peak), en = R.k[R.k.length - 1], placed = [];
      dot(c, f.X(pk[0]), f.Y(pk[1]), 5, C.red); dot(c, f.X(en[0]), f.Y(en[1]), 5, C.cyan);
      label(c, t('ch8.cv.peak'), f.X(pk[0]) - 4, f.Y(pk[1]) - 14, C.red, placed, f, 'center');
      label(c, t('ch8.cv.end'), f.X(en[0]) + 8, f.Y(en[1]) - 12, C.cyan, placed, f);
    },
  });
  function update() {
    const P = st(), R = M.peakEnd(P), R0 = M.peakEnd({ w: P.w });
    put('#c8To', t('u.min', { v: n1(P.tail) })); put('#c8Mo', n1(P.m)); put('#c8Wo', fmt(P.w, 2));
    put('#c8Area', n1(R.area)); put('#c8PE', fmt(R.pe, 1)); put('#c8Mem', fmt(R.mem, 2)); put('#c8Base', fmt(R0.mem, 2));
    putHTML('#c8Say', P.tail > 0
      ? t('ch8.say.tail', { t: t('u.min', { v: n1(P.tail) }), a0: n1(R0.area), a1: n1(R.area), m0: fmt(R0.mem, 2), m1: fmt(R.mem, 2), e0: n1(R0.end), e1: n1(R.end) })
      : t('ch8.say.none', { e: n1(R.end), p: n1(R.peak), mem: fmt(R.mem, 2) }));
    sim.dirty = true;
  }
  onIn(['c8T', 'c8M', 'c8W'], update);
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
