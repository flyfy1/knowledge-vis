/* Where taxes and price caps fall: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head and chart helpers follow economics/markets/when-buyers-cant-see-quality/app.js. */
(() => {
'use strict';
const M = window.TaxModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const yuan = (x, d) => t('u.yuan', { v: fmt(x, d || 0) });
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
let lastT = 0;
function loop(ts) {
  const dt = lastT ? Math.min(0.1, (ts - lastT) / 1000) : 0; lastT = ts;
  for (const s of sims) { if (s.vis && s.tick) s.tick(dt); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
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
function yTicks(c, f, items, right) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = right ? 'left' : 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2) continue; c.fillText(s, right ? f.R + 6 : f.L - 6, py); lastY = py; if (!right) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); } }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
// a label kept inside the plot and away from a list of already placed boxes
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

const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const clip = (c, f) => { c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip(); };
const P0 = M.P0, Q0 = M.Q0;
// inverse curves: price on demand / supply at quantity q
const pD = (q, ed) => P0 + P0 * (1 - q / Q0) / ed;
const pS = (q, es) => P0 + P0 * (q / Q0 - 1) / es;
function curves(c, f, ed, es) {
  clip(c, f);
  const dp = [], sp = [];
  for (let i = 0; i <= 80; i++) { const q = f.x0 + (f.x1 - f.x0) * i / 80; dp.push([f.X(q), f.Y(pD(q, ed))]); if (es > 0) sp.push([f.X(q), f.Y(pS(q, es))]); }
  line(c, dp, C.gold, 2.4);
  if (es > 0) line(c, sp, C.cyan, 2.4); else line(c, [[f.X(Q0), f.T], [f.X(Q0), f.B]], C.cyan, 2.4);
  c.restore();
}
function rect(c, f, x0, x1, y0, y1, col, a) { c.globalAlpha = a; c.fillStyle = col; c.fillRect(f.X(x0), f.Y(Math.max(y0, y1)), f.X(x1) - f.X(x0), Math.abs(f.Y(y0) - f.Y(y1))); c.globalAlpha = 1; }
function tri(c, f, pts, col, a) { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(f.X(x), f.Y(y)) : c.moveTo(f.X(x), f.Y(y))); c.closePath(); c.fill(); c.globalAlpha = 1; }

/* ───────── ch2: incidence ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ ed: num('c2Ed'), es: num('c2Es'), t: num('c2T'), pay: radio('c2Pay') || 'seller' });
  const sim = reg(cv, {
    draw() {
      const P = st(), r = M.incidence(P.ed, P.es, P.t, P.pay);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [30, 16, 40, 44], 0, 200, 40, 160);
      axes(c, f, t('ch2.cv.q'), t('ch2.cv.p'));
      xTicks(c, f, [0, 50, 100, 150, 200].map(x => [x, String(x)]));
      yTicks(c, f, [40, 70, 100, 130, 160].map(y => [y, String(y)]));
      clip(c, f);
      if (P.t !== 0) {
        rect(c, f, 0, r.q, P0, r.pb, C.gold, 0.28); rect(c, f, 0, r.q, P0, r.ps, C.cyan, 0.28);
        tri(c, f, [[Q0, P0], [r.q, r.pb], [r.q, r.ps]], C.red, 0.5);
      }
      c.restore();
      curves(c, f, P.ed, P.es);
      line(c, [[f.L, f.Y(P0)], [f.R, f.Y(P0)]], C.mute, 1, [3, 3]);
      if (P.t !== 0) { line(c, [[f.X(r.q), f.Y(r.pb)], [f.X(r.q), f.Y(r.ps)]], C.ink, 2); dot(c, f.X(r.q), f.Y(r.pb), 4, C.gold); dot(c, f.X(r.q), f.Y(r.ps), 4, C.cyan); }
      const placed = [];
      label(c, t('ch2.cv.pb') + ' ' + fmt(r.pb, 1), f.X(r.q) + 8, f.Y(r.pb) - 8, C.gold, placed, f);
      label(c, t('ch2.cv.ps') + ' ' + fmt(r.ps, 1), f.X(r.q) + 8, f.Y(r.ps) + 10, C.cyan, placed, f);
      label(c, t('ch2.cv.d'), f.X(185), f.Y(Math.max(45, Math.min(155, pD(185, P.ed)))) - 12, C.gold, placed, f, 'right');
      label(c, t('ch2.cv.s'), f.X(185), f.Y(P.es > 0 ? Math.max(45, Math.min(155, pS(185, P.es))) : 150) + 12, C.cyan, placed, f, 'right');
    },
    text() {
      const P = st(), r = M.incidence(P.ed, P.es, P.t, P.pay);
      put('#c2Edo', fmt(P.ed, 1)); put('#c2Eso', fmt(P.es, 1)); put('#c2To', yuan(P.t));
      put('#c2Tag', yuan(r.posted, 1)); put('#c2Pb', yuan(r.pb, 1)); put('#c2Ps', yuan(r.ps, 1));
      put('#c2Buy', P.t === 0 ? '—' : pct(r.share, 1)); put('#c2Rev', yuan(r.rev, 1)); put('#c2Dwl', yuan(r.dwl, 2));
      const key = P.t > 0 ? 'tax' : P.t < 0 ? 'sub' : 'zero';
      putHTML('#c2Say', t('ch2.say.' + key, { payer: t('ch2.pay.' + P.pay), tag: yuan(r.posted, 1), pb: yuan(r.pb, 1), ps: yuan(r.ps, 1), buy: pct(r.share, 1), sell: pct(r.sellerShare, 1), cost: yuan(-r.rev, 0) }));
    }
  });
  onIn(['c2Ed', 'c2Es', 'c2T'], () => { sim.text(); sim.dirty = true; });
  onRadio('c2Pay', () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: Ramsey ───────── */
{
  const cv = $('#c3Cv');
  const best = M.ramseyBest(), uni = M.ramseyUniform();
  const sim = reg(cv, {
    draw() {
      const s = num('c3S') / 100, r = M.ramsey(s);
      const { c, w, h } = fit(cv);
      const pts = []; let top = 0;
      for (let i = 1; i <= 99; i++) { const d = M.ramsey(i / 100).dwl; pts.push([i / 100, d]); top = Math.max(top, d); }
      const yMax = Math.min(top, best.dwl * 4) * 1.05;
      const f = frame(w, h, [30, 16, 40, 48], 0, 1, 0, yMax);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      xTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(x => [x, pct(x)]));
      const yt = []; for (let y = 0; y <= yMax; y += yMax > 30 ? 10 : 5) yt.push([y, fmt(y, 0)]); yTicks(c, f, yt);
      clip(c, f); line(c, pts.map(([x, y]) => [f.X(x), f.Y(y)]), C.red, 2.2); c.restore();
      dot(c, f.X(best.s), f.Y(best.dwl), 5, C.gold); dot(c, f.X(uni.s), f.Y(uni.dwl), 4, C.ink);
      line(c, [[f.X(s), f.T], [f.X(s), f.B]], C.mute, 1, [4, 3]);
      if (r.dwl <= yMax) dot(c, f.X(s), f.Y(r.dwl), 4, C.red);
      const placed = [];
      label(c, t('ch3.cv.best'), f.X(best.s), f.Y(best.dwl) + 16, C.gold, placed, f, 'center');
      label(c, t('ch3.cv.uni'), f.X(uni.s), f.Y(uni.dwl) - 14, C.ink, placed, f, 'center');
    },
    text() {
      const s = num('c3S') / 100, r = M.ramsey(s);
      put('#c3So', pct(s)); put('#c3TA', yuan(r.tA, 2)); put('#c3TB', yuan(r.tB, 2)); put('#c3D', yuan(r.dwl, 2)); put('#c3Best', yuan(best.dwl, 2));
      if (Math.abs(s - best.s) < 0.015) putHTML('#c3Say', t('ch3.say.best', { r: fmt(r.tA / r.tB, 1) }));
      else putHTML('#c3Say', t('ch3.say.off', { d: yuan(r.dwl, 2), x: yuan(r.dwl - best.dwl, 2), dir: t('ch3.say.' + (s < best.s ? 'dirMore' : 'dirLess')) }));
    }
  });
  onIn(['c3S'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: revenue and loss on one axis ───────── */
{
  const cv = $('#c4Cv');
  const ed = M.CH2.ed, es = M.CH2.es, c0 = M.curve(ed, es, 0);
  const sim = reg(cv, {
    draw() {
      const tx = num('c4T'), r = M.curve(ed, es, tx);
      const { c, w, h } = fit(cv);
      const yMax = 0.5 * c0.k * c0.tMax * c0.tMax;
      const f = frame(w, h, [30, 16, 40, 56], 0, c0.tMax, 0, yMax * 1.02);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, [0, 50, 100, 150, 200, 250].map(x => [x, String(x)]));
      yTicks(c, f, [0, 4000, 8000, 12000].map(y => [y, fmt(y, 0)]));
      const R = [], D = [];
      for (let i = 0; i <= 120; i++) { const x = c0.tMax * i / 120, q = M.curve(ed, es, x); R.push([f.X(x), f.Y(q.R)]); D.push([f.X(x), f.Y(q.D)]); }
      line(c, R, C.gold, 2.4); line(c, D, C.red, 2.2);
      line(c, [[f.X(tx), f.T], [f.X(tx), f.B]], C.mute, 1, [4, 3]);
      dot(c, f.X(tx), f.Y(r.R), 4, C.gold); dot(c, f.X(tx), f.Y(r.D), 4, C.red); dot(c, f.X(c0.tPeak), f.Y(c0.Rpeak), 3, C.ink);
      const placed = [];
      label(c, t('ch4.cv.peak'), f.X(c0.tPeak), f.Y(c0.Rpeak) - 14, C.ink, placed, f, 'center');
      label(c, t('ch4.cv.r'), f.X(40), f.Y(M.curve(ed, es, 40).R) - 14, C.gold, placed, f);
      label(c, t('ch4.cv.d'), f.X(c0.tMax) - 6, f.Y(yMax) + 14, C.red, placed, f, 'right');
    },
    text() {
      const tx = num('c4T'), r = M.curve(ed, es, tx);
      put('#c4To', yuan(tx)); put('#c4R', yuan(r.R, 1)); put('#c4D', yuan(r.D, 1));
      put('#c4M', tx < c0.tPeak ? yuan(r.mcf, 2) : '∞');
      const key = tx < c0.tPeak ? 'low' : r.D > r.R ? 'cross' : 'high';
      putHTML('#c4Say', t('ch4.say.' + key, { m: fmt(r.mcf, 2), r: yuan(r.R, 1), d: yuan(r.D, 1), peak: yuan(c0.tPeak, 1) }));
    }
  });
  onIn(['c4T'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: top-rate Laffer curve ───────── */
{
  const cv = $('#c4Lcv');
  const st = () => ({ e: num('c4E'), a: num('c4A'), tau: num('c4Tau') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), L = M.laffer(P.e, P.a, P.tau);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [30, 16, 40, 44], 0, 1, 0, 105);
      axes(c, f, t('ch4.lf.cv.x'), t('ch4.lf.cv.y'));
      xTicks(c, f, [0, 0.2, 0.4, 0.6, 0.8, 1].map(x => [x, pct(x)]));
      yTicks(c, f, [0, 25, 50, 75, 100].map(y => [y, String(y)]));
      const pts = []; for (let i = 0; i <= 100; i++) { const x = i / 100; pts.push([f.X(x), f.Y(100 * M.laffer(P.e, P.a, x).R / L.Rstar)]); }
      line(c, pts, C.gold, 2.4);
      line(c, [[f.X(P.tau), f.T], [f.X(P.tau), f.B]], C.mute, 1, [4, 3]);
      dot(c, f.X(L.star), f.Y(100), 5, C.gold); dot(c, f.X(P.tau), f.Y(100 * L.R / L.Rstar), 4, C.ink);
      label(c, t('ch4.lf.cv.star') + ' ' + pct(L.star, 1), f.X(L.star), f.Y(100) + 16, C.gold, [], f, 'center');
    },
    text() {
      const P = st(), L = M.laffer(P.e, P.a, P.tau);
      put('#c4Eo', fmt(P.e, 2)); put('#c4Ao', fmt(P.a, 1)); put('#c4Tauo', pct(P.tau));
      put('#c4Star', pct(L.star, 1)); put('#c4LR', fmt(100 * L.R / L.Rstar, 1));
      put('#c4Lost', L.lost >= 1 ? '≥ ' + pct(1) : pct(L.lost, 1)); put('#c4Meb', isFinite(L.meb) ? pct(L.meb) : '∞');
      putHTML('#c4LSay', t('ch4.lf.say.' + (P.tau < L.star ? 'below' : 'above'), { tau: pct(P.tau), star: pct(L.star, 1), lost: pct(Math.min(1, L.lost), 1) }));
    }
  });
  onIn(['c4E', 'c4A', 'c4Tau'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch5: brackets, a benefit cliff and the bonus notches ───────── */
{
  const cv = $('#c5Cv');
  const BEN = { B: 6000, cut: 95000 };
  const st = () => ({ x: num('c5I'), ben: $('#c5Ben').checked, b: num('c5B') });
  const notches = M.bonusNotches();
  const sim = reg(cv, {
    draw() {
      const P = st();
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [30, 16, 40, 44], 6, 100, 0, 0.36);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      xTicks(c, f, [10, 25, 50, 75, 100].map(x => [x, String(x)]));
      yTicks(c, f, [0, 0.1, 0.2, 0.3].map(y => [y, pct(y)]));
      const mg = [], av = [];
      for (let i = 0; i <= 400; i++) { const x = 60000 + 940000 * i / 400, r = M.iit(x); mg.push([f.X(x / 1e4), f.Y(r.marg)]); av.push([f.X(x / 1e4), f.Y(r.avg)]); }
      line(c, mg, C.cyan, 2); line(c, av, C.gold, 2.4);
      if (P.ben) line(c, [[f.X(BEN.cut / 1e4), f.T], [f.X(BEN.cut / 1e4), f.B]], C.red, 1.5, [4, 3]);
      const r = M.iit(P.x); dot(c, f.X(P.x / 1e4), f.Y(r.avg), 5, C.ink);
      const placed = [];
      label(c, t('ch5.cv.marg'), f.X(30), f.Y(0.2) - 12, C.cyan, placed, f);
      label(c, t('ch5.cv.avg'), f.X(80), f.Y(M.iit(800000).avg) + 14, C.gold, placed, f);
    },
    text() {
      const P = st(), r = M.iit(P.x, P.ben ? { benefit: BEN } : {});
      put('#c5Io', yuan(P.x)); put('#c5Bo', yuan(P.b));
      put('#c5Tax', yuan(r.tax)); put('#c5Avg', pct(r.avg, 1)); put('#c5Marg', pct(r.marg)); put('#c5Imp', pct(r.implied));
      putHTML('#c5Say', t('ch5.say.' + (r.implied > 1 ? 'cliff' : 'ok'), { imp: pct(r.implied), keep: yuan(1000 * (1 - r.implied)) }));
      const B = M.bonus(P.b); put('#c5BTax', yuan(B.tax, 1)); put('#c5BTake', yuan(B.take, 1));
      const n = notches.find(z => P.b > z.at && P.b < z.end);
      if (n) putHTML('#c5Say2', t('ch5.say2.dead', { b: fmt(P.b, 0), take: yuan(B.take, 1), loss: yuan(M.bonus(n.at).take - B.take, 1) }));
      else putHTML('#c5Say2', t('ch5.say2.ok', { b: fmt(P.b, 0), r: pct(B.rate) }));
    }
  });
  onIn(['c5I', 'c5B'], () => { sim.text(); sim.dirty = true; });
  $('#c5Ben').addEventListener('change', () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: the VAT chain ───────── */
{
  const cv = $('#c6Cv');
  const sim = reg(cv, {
    draw() {
      const mode = radio('c6Mode') || 'vat', V = M.vat(mode, 0.13);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [34, 16, 40, 44], 0, 3, 0, 16);
      axes(c, f, '', t('ch6.cv.stage'));
      yTicks(c, f, [0, 5, 10, 15].map(y => [y, String(y)]));
      const names = ['farm', 'mill', 'bake'], bw = (f.R - f.L) / 3;
      V.stage.forEach((s, i) => {
        const x = f.L + i * bw + bw * 0.25, v = Math.max(0, s.collected);
        c.fillStyle = C.green; c.globalAlpha = 0.8; c.fillRect(x, f.Y(v), bw * 0.5, f.B - f.Y(v)); c.globalAlpha = 1;
        c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(fmt(s.collected, 2), x + bw * 0.25, f.Y(v) - 10);
        c.fillStyle = C.mute; c.fillText(t('ch6.cv.' + names[i]), x + bw * 0.25, f.B + 14);
      });
    },
    text() {
      const mode = radio('c6Mode') || 'vat', V = M.vat(mode, 0.13);
      put('#c6Tot', yuan(V.total, 2)); put('#c6Final', yuan(V.final, 2)); put('#c6Eff', pct(V.eff, 1));
      const base = M.vat('vat', 0.13);
      putHTML('#c6Say', t('ch6.say.' + mode, { tot: yuan(V.total, 2), s1: fmt(base.stage[0].tax, 1), t2: fmt(base.stage[1].tax, 1) }));
    }
  });
  onRadio('c6Mode', () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch7: who gets a subsidy (readouts only) ───────── */
{
  const upd = () => {
    const ed = num('c7Ed'), es = num('c7Es'), r = M.incidence(ed, es, -10);
    put('#c7Edo', fmt(ed, 1)); put('#c7Eso', fmt(es, 1));
    put('#c7Pb', yuan(r.pb, 1)); put('#c7Ps', yuan(r.ps, 1)); put('#c7Sell', pct(r.sellerShare, 1)); put('#c7Cost', yuan(-r.rev)); put('#c7Dwl', yuan(r.dwl, 1));
    putHTML('#c7Say', t('ch7.say.' + (es < ed ? 'sell' : 'buy'), { sell: pct(r.sellerShare, 1), buy: pct(r.share, 1) }));
  };
  onIn(['c7Ed', 'c7Es'], upd); langHooks.push(upd);
}

/* ───────── ch8: a ceiling in the short run ───────── */
{
  const cv = $('#c8Cv');
  const st = () => ({ pbar: num('c8Cap'), es: num('c8Es') });
  const calc = P => {
    if (P.pbar >= P0) return { D: Q0, Q: Q0, short: 0, sh: P0, on: false };
    const D = M.qd(P.pbar, M.CAP.ed), Q = M.qs(P.pbar, P.es), sh = P0 + P0 * (1 - Q / Q0) / M.CAP.ed;
    return { D, Q, short: D - Q, sh, on: true };
  };
  const sim = reg(cv, {
    draw() {
      const P = st(), r = calc(P);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [30, 16, 40, 44], 50, 150, 50, 150);
      axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      xTicks(c, f, [50, 75, 100, 125, 150].map(x => [x, String(x)]));
      yTicks(c, f, [50, 75, 100, 125, 150].map(y => [y, String(y)]));
      curves(c, f, M.CAP.ed, P.es);
      line(c, [[f.L, f.Y(P.pbar)], [f.R, f.Y(P.pbar)]], C.red, 2);
      const placed = [];
      if (r.on) {
        c.globalAlpha = 0.55; c.fillStyle = C.violet; c.fillRect(f.X(r.Q), f.Y(P.pbar) - 5, f.X(r.D) - f.X(r.Q), 10); c.globalAlpha = 1;
        line(c, [[f.L, f.Y(r.sh)], [f.X(r.Q), f.Y(r.sh)], [f.X(r.Q), f.Y(P.pbar)]], C.violet, 1.4, [5, 4]);
        label(c, t('ch8.cv.sh') + ' ' + fmt(r.sh, 1), f.L + 6, f.Y(r.sh) - 10, C.violet, placed, f);
      }
      label(c, t('ch8.cv.cap') + ' ' + fmt(P.pbar, 0), f.R - 4, f.Y(P.pbar) + 14, C.red, placed, f, 'right');
    },
    text() {
      const P = st(), r = calc(P);
      put('#c8Capo', fmt(P.pbar, 0)); put('#c8Eso', fmt(P.es, 2));
      put('#c8D', fmt(r.D, 1)); put('#c8Q', fmt(r.Q, 1)); put('#c8Short', fmt(r.short, 1)); put('#c8Sh', fmt(r.sh, 1));
      putHTML('#c8Say', t('ch8.say.' + (r.on ? 'short' : 'none'), { cap: fmt(P.pbar, 0), short: fmt(r.short, 1), sh: fmt(r.sh, 1) }));
    }
  });
  onIn(['c8Cap', 'c8Es'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch9: the same ceiling over twenty years ───────── */
{
  const cv = $('#c9Cv');
  const st = () => ({ lam: num('c9Lam'), esL: num('c9EsL'), y: num('c9Y') });
  const run = P => M.cap({ lam: P.lam, esL: P.esL }, 20);
  const sim = reg(cv, {
    draw() {
      const P = st(), R = run(P);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [30, 50, 40, 44], 0, 20, 60, 115);
      const g = frame(w, h, [30, 50, 40, 44], 0, 20, 95, 165);
      axes(c, f, t('ch9.cv.x'), t('ch9.cv.q'));
      xTicks(c, f, [0, 5, 10, 15, 20].map(x => [x, String(x)]));
      yTicks(c, f, [60, 80, 100].map(y => [y, String(y)]));
      yTicks(c, g, [100, 130, 160].map(y => [y, String(y)]), true);
      line(c, [[f.X(0), f.Y(R.D)], [f.X(20), f.Y(R.D)]], C.gold, 1.6, [6, 4]);
      line(c, R.path.map(p => [f.X(p.y), f.Y(p.Q)]), C.cyan, 2.4);
      line(c, R.path.map(p => [g.X(p.y), g.Y(p.shadow)]), C.violet, 2);
      const cur = R.path[P.y];
      line(c, [[f.X(P.y), f.T], [f.X(P.y), f.B]], C.mute, 1, [4, 3]);
      c.globalAlpha = 0.5; c.fillStyle = C.violet; c.fillRect(f.X(P.y) - 3, f.Y(R.D), 6, f.Y(cur.Q) - f.Y(R.D)); c.globalAlpha = 1;
      dot(c, f.X(P.y), f.Y(cur.Q), 4, C.cyan); dot(c, g.X(P.y), g.Y(cur.shadow), 4, C.violet);
      const placed = [];
      label(c, t('ch9.cv.d'), f.X(1), f.Y(R.D) - 12, C.gold, placed, f);
      label(c, t('ch9.cv.q'), f.X(19), f.Y(R.path[19].Q) + 14, C.cyan, placed, f, 'right');
      label(c, t('ch9.cv.sh'), g.X(19), g.Y(R.path[19].shadow) - 12, C.violet, placed, f, 'right');
    },
    text() {
      const P = st(), R = run(P), cur = R.path[P.y];
      put('#c9Lamo', pct(P.lam)); put('#c9EsLo', fmt(P.esL, 1)); put('#c9Yo', t('u.yr', { v: P.y }));
      put('#c9Q', fmt(cur.Q, 1)); put('#c9Short', fmt(cur.shortage, 1)); put('#c9Sh', fmt(cur.shadow, 1)); put('#c9Tr', fmt(cur.transfer, 0));
      putHTML('#c9Say', t('ch9.say.go', { y: t('u.yr', { v: P.y }), q: fmt(cur.Q, 1), short: fmt(cur.shortage, 1), sh: fmt(cur.shadow, 1) }));
    }
  });
  onIn(['c9Lam', 'c9EsL', 'c9Y'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch10: capitalisation (readouts only) ───────── */
{
  const upd = () => {
    const r = num('c10R') / 100, tau = num('c10Tau') / 100, sh = num('c10Sh') / 100, L = M.land(r, tau, sh);
    put('#c10Ro', pct(r, 1)); put('#c10Tauo', pct(tau, 1)); put('#c10Sho', pct(sh));
    put('#c10P', fmt(L.P, 1)); put('#c10Drop', pct(L.drop, 1)); put('#c10Pv', fmt(L.pvTax, 1)); put('#c10House', pct(L.house, 1));
    putHTML('#c10Say', t('ch10.say.one', { tau: pct(tau, 1), r: pct(r, 1), drop: pct(L.drop, 1) }));
  };
  onIn(['c10R', 'c10Tau', 'c10Sh'], upd); langHooks.push(upd);
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
