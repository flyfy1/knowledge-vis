/* How a heat pump moves heat: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows tech/energy/how-a-solar-cell-works/app.js. */
(() => {
'use strict';
const M = window.HeatPumpModels;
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
const degC = (x, d) => t('u.c', { v: fmt(x, d || 0) });
const kw = (x, d) => t('u.kw', { v: fmt(x, d == null ? 1 : d) });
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

/* ───────── ch1: boiling point against pressure ───────── */
{
  const cv = $('#c1Cv');
  const st = () => ({ p: Math.pow(10, num('c1P')) });
  const sim = reg(cv, {
    draw() {
      const P = st(), b = M.boilAt(P.p), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 48], -50, 110, lg(0.3), lg(30));
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      const xt = []; for (let x = -40; x <= 110; x += 20) xt.push([x, String(x)]); xTicks(c, f, xt);
      yTicks(c, f, [0.3, 0.5, 1, 2, 5, 10, 20, 30].map(v => [lg(v), fmt(v, v < 1 ? 1 : 0)]));
      const wp = [], pp = [];
      for (let x = -50; x <= 110; x += 1) { wp.push([f.X(x), f.Y(lg(M.waterPsat(x)))]); if (x < M.R290.tcrit) pp.push([f.X(x), f.Y(lg(M.psat(x)))]); }
      clipped(c, wp, f, C.cyan, 2.2); clipped(c, pp, f, C.gold, 2.2);
      line(c, [[f.L, f.Y(lg(P.p))], [f.R, f.Y(lg(P.p))]], C.mute, 1, [5, 4]);
      if (b.tw >= -50 && b.tw <= 110) dot(c, f.X(b.tw), f.Y(lg(P.p)), 5, C.cyan);
      if (b.tp >= -50 && b.tp <= 110) dot(c, f.X(b.tp), f.Y(lg(P.p)), 5, C.gold);
      const placed = [];
      label(c, t('ch1.cv.r290'), f.X(-20) + 8, f.Y(lg(M.psat(-20))) - 16, C.gold, placed, f);
      label(c, t('ch1.cv.water'), f.X(88), f.Y(lg(M.waterPsat(88))) - 16, C.cyan, placed, f, 'right');
    },
    text() {
      const P = st(), b = M.boilAt(P.p);
      put('#c1Po', t('u.bar', { v: fmt(P.p, P.p < 1 ? 2 : 1) }));
      put('#c1Tw', degC(b.tw)); put('#c1Tp', degC(b.tp)); put('#c1L', t('u.kjkg', { v: fmt(b.L, 0) })); put('#c1K', t('u.k', { v: fmt(b.waterK, 0) }));
      const k = b.tp < 0 ? 'low' : b.tp > 30 ? 'high' : 'mid';
      putHTML('#c1Say', t('ch1.say.' + k, { p: t('u.bar', { v: fmt(P.p, P.p < 1 ? 2 : 1) }), tp: degC(b.tp), tw: degC(b.tw) }));
    }
  });
  onIn(['c1P'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: the cycle on a p–h chart ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ te: num('c2E'), tc: num('c2C'), eta: num('c2N') });
  const dome = M.dome(-45, 95, 1);
  const sim = reg(cv, {
    draw() {
      const P = st(), r = M.cycle(P), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 78, 48], 80, 720, lg(1), lg(40));
      axes(c, f, '', t('ch2.cv.y'));
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch2.cv.x'), f.R, f.B + 66);
      const xt = []; for (let x = 100; x <= 700; x += 100) xt.push([x, String(x)]); xTicks(c, f, xt);
      yTicks(c, f, [1, 2, 5, 10, 20, 40].map(v => [lg(v), String(v)]));
      const L = dome.map(d => [f.X(d.hl), f.Y(lg(d.p))]), V = dome.map(d => [f.X(d.hv), f.Y(lg(d.p))]);
      c.fillStyle = rgba(C.dimfill, 0.55); c.beginPath(); L.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); for (let i = V.length - 1; i >= 0; i--) c.lineTo(V[i][0], V[i][1]); c.closePath(); c.fill();
      clipped(c, L, f, C.mute, 1.2); clipped(c, V, f, C.mute, 1.2);
      const placed = [];
      label(c, t('ch2.cv.liq'), f.X(120), f.Y(lg(25)), C.mute, placed, f);
      label(c, t('ch2.cv.vap'), f.X(660), f.Y(lg(25)), C.mute, placed, f, 'right');
      label(c, t('ch2.cv.mix'), f.X(420), f.Y(lg(1.6)), C.mute, placed, f, 'center');
      const pe = f.Y(lg(r.pe)), pc = f.Y(lg(r.pc));
      const pts = [[f.X(r.h1), pe], [f.X(r.h2), pc], [f.X(r.h3), pc], [f.X(r.h4), pe], [f.X(r.h1), pe]];
      c.fillStyle = rgba(C.gold, 0.12); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill();
      line(c, pts, C.gold, 2.4);
      [[r.h1, pe, '1', 8, 12], [r.h2, pc, '2', 8, -12], [r.h3, pc, '3', -16, -12], [r.h4, pe, '4', -16, 12]].forEach(([hh, y, s, dx, dy]) => { dot(c, f.X(hh), y, 4, C.gold); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(s, f.X(hh) + dx, y + dy); });
      // the three lengths on the enthalpy axis
      const yb = f.B + 38, bar = (a, b, col) => { c.fillStyle = col; c.fillRect(f.X(a), yb - 5, f.X(b) - f.X(a), 10); };
      bar(r.h4, r.h1, C.cyan); bar(r.h1, r.h2, C.red);
      c.fillStyle = C.cyan; c.textAlign = 'center'; c.fillText(t('ch2.cv.qe'), (f.X(r.h4) + f.X(r.h1)) / 2, yb + 16);
      c.fillStyle = C.red; c.textAlign = 'left'; c.fillText(t('ch2.cv.w'), f.X(r.h2) + 6, yb);
    },
    text() {
      const P = st(), r = M.cycle(P), kj = x => t('u.kjkg', { v: fmt(x, 0) });
      put('#c2Eo', degC(P.te)); put('#c2Co', degC(P.tc)); put('#c2No', fmt(P.eta, 2));
      put('#c2P', fmt(r.pe, 1) + ' / ' + t('u.bar', { v: fmt(r.pc, 1) })); put('#c2R', fmt(r.ratio, 1));
      put('#c2Qe', kj(r.qe)); put('#c2W', kj(r.w)); put('#c2Qc', kj(r.qc)); put('#c2Cop', fmt(r.copH, 1)); put('#c2T2', degC(r.t2));
      const dt = P.tc - P.te, k = dt < 15 ? 'bad' : (r.ratio > 5 || r.t2 > 85) ? 'hard' : 'ok';
      putHTML('#c2Say', t('ch2.say.' + k, { te: degC(P.te), tc: degC(P.tc), dt: t('u.k', { v: fmt(dt, 0) }), r: fmt(r.ratio, 1), qe: kj(r.qe), w: kj(r.w), qc: kj(r.qc), cop: fmt(r.copH, 1), t2: degC(r.t2) }));
    }
  });
  onIn(['c2E', 'c2C', 'c2N'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: COP against outdoor and flow temperature ───────── */
{
  const cv = $('#c3Cv');
  const st = () => ({ to: num('c3T'), tf: num('c3F') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 40], -25, 20, 0, 14);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const xt = []; for (let x = -25; x <= 20; x += 5) xt.push([x, String(x)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0; y <= 14; y += 2) yt.push([y, String(y)]); yTicks(c, f, yt);
      const car = [], cyc = [], realIn = [], realOut = [];
      for (let x = -25; x <= 20.001; x += 0.5) {
        car.push([f.X(x), f.Y(M.carnotHeat(x, P.tf))]); cyc.push([f.X(x), f.Y(M.cycleCop(x, P.tf))]);
        const p = [f.X(x), f.Y(M.realCop(x, P.tf))]; (P.tf - x > 60 ? realOut : realIn).push(p);
      }
      if (realOut.length && realIn.length) realOut.push(realIn[0]);
      clipped(c, car, f, C.mute, 1.6); clipped(c, cyc, f, C.cyan, 2); clipped(c, realIn, f, C.gold, 2.4); clipped(c, realOut, f, C.gold, 2, [5, 4]);
      line(c, [[f.X(P.to), f.T], [f.X(P.to), f.B]], C.line, 1, [3, 4]);
      [[M.carnotHeat(P.to, P.tf), C.mute], [M.cycleCop(P.to, P.tf), C.cyan], [M.realCop(P.to, P.tf), C.gold]].forEach(([v, col]) => { if (v <= 14) dot(c, f.X(P.to), f.Y(v), 5, col); });
      const placed = [];
      label(c, t('ch3.cv.carnot'), f.X(-24), Math.max(f.T + 8, f.Y(M.carnotHeat(-24, P.tf)) - 14), C.mute, placed, f);
      label(c, t('ch3.cv.cycle'), f.X(19), f.Y(M.cycleCop(19, P.tf)) - 14, C.cyan, placed, f, 'right');
      label(c, t('ch3.cv.real'), f.X(19), f.Y(M.realCop(19, P.tf)) + 14, C.gold, placed, f, 'right');
    },
    text() {
      const P = st(), ca = M.carnotHeat(P.to, P.tf), cy = M.cycleCop(P.to, P.tf), re = M.realCop(P.to, P.tf);
      put('#c3To', degC(P.to)); put('#c3Fo', degC(P.tf));
      put('#c3C', fmt(ca, 1)); put('#c3Y', fmt(cy, 1)); put('#c3R', fmt(re, 1)); put('#c3E', pct(re / ca));
      const k = P.tf - P.to > 60 ? 'out' : 'ok';
      putHTML('#c3Say', t('ch3.say.' + k, { to: degC(P.to), tf: degC(P.tf), c: fmt(ca, 1), r: fmt(re, 1), e: pct(re / ca), dt: t('u.k', { v: fmt(P.tf - P.to, 0) }) }));
    }
  });
  onIn(['c3T', 'c3F'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: balance point ───────── */
{
  const cv = $('#c4Cv');
  let kind;
  const st = () => ({ t: num('c4T'), kind: kind() });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 40], -30, 16, 0, 12);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      const xt = []; for (let x = -30; x <= 15; x += 5) xt.push([x, String(x)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0; y <= 12; y += 2) yt.push([y, String(y)]); yTicks(c, f, yt);
      const need = [], std = [], cc = [];
      for (let x = -30; x <= 16.001; x += 0.25) { need.push([f.X(x), f.Y(M.demand(x))]); std.push([f.X(x), f.Y(M.capacity(x, 'std'))]); cc.push([f.X(x), f.Y(M.capacity(x, 'cc'))]); }
      const cp = M.coldPoint(P.t, P.kind);
      if (cp.backup > 0) { c.fillStyle = rgba(C.red, 0.25); c.fillRect(f.X(P.t) - 5, f.Y(cp.d), 10, f.Y(cp.hp) - f.Y(cp.d)); }
      line(c, std, C.cyan, P.kind === 'std' ? 2.6 : 1.4); line(c, cc, C.gold, P.kind === 'cc' ? 2.6 : 1.4); line(c, need, C.red, 2.2);
      line(c, [[f.X(P.t), f.T], [f.X(P.t), f.B]], C.line, 1, [3, 4]);
      const placed = [];
      for (const k of ['std', 'cc']) { const b = M.balancePoint(k); dot(c, f.X(b), f.Y(M.demand(b)), 5, k === 'std' ? C.cyan : C.gold); }
      const bk = M.balancePoint(P.kind);
      label(c, t('ch4.cv.bal') + ' ' + degC(bk), f.X(bk) + 8, f.Y(M.demand(bk)) + 16, P.kind === 'std' ? C.cyan : C.gold, placed, f);
      label(c, t('ch4.cv.need'), f.X(-29), f.Y(M.demand(-29)) - 14, C.red, placed, f);
      label(c, t('ch4.cv.std'), f.X(15), f.Y(M.capacity(15, 'std')) + 14, C.cyan, placed, f, 'right');
      label(c, t('ch4.cv.cc'), f.X(15), f.Y(M.capacity(15, 'cc')) - 14, C.gold, placed, f, 'right');
    },
    text() {
      const P = st(), r = M.coldPoint(P.t, P.kind);
      put('#c4To', degC(P.t));
      put('#c4D', kw(r.d)); put('#c4Hp', kw(r.hp)); put('#c4B', kw(r.backup)); put('#c4E', fmt(r.eff, 1));
      const k = r.cap === 0 ? 'off' : r.backup > 0.005 ? 'backup' : 'ok';
      putHTML('#c4Say', t('ch4.say.' + k, { t: degC(P.t), d: kw(r.d), hp: kw(r.hp), b: kw(r.backup), e: fmt(r.eff, 1), c: fmt(r.cop, 1) }));
    }
  });
  kind = group(['c4Std', 'c4Cc'], 'k', () => { sim.text(); sim.dirty = true; });
  onIn(['c4T'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch5: heat loss and the heating bill ───────── */
{
  const cv = $('#c5Cv');
  let level;
  const st = () => ({ level: level(), area: num('c5A'), hdd: num('c5H'), elec: num('c5E'), gas: num('c5G'), scop: num('c5S') });
  const yuan = x => t('u.yuan', { v: fmt(x, 0) });
  const sim = reg(cv, {
    draw() {
      const P = st(), hs = M.house(P), run = M.running(hs.annual, P), { c, w, h } = fit(cv);
      const L = Math.min(110, w * 0.3), R = w - 70, rowH = Math.min(30, (h - 70) / 7.5);
      c.font = FONT; c.textBaseline = 'middle';
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.loss'), 6, 14);
      const parts = [['wall', C.violet], ['roof', C.cyan], ['floor', C.green], ['win', C.gold], ['air', C.red]];
      const maxUa = Math.max(...parts.map(([k]) => hs.parts[k]), 1);
      parts.forEach(([k, col], i) => {
        const y = 34 + i * rowH; c.fillStyle = C.ink; c.textAlign = 'right'; c.fillText(t('ch5.cv.' + k), L - 8, y);
        const bw = (R - L) * hs.parts[k] / maxUa; c.fillStyle = col; c.fillRect(L, y - rowH * 0.32, bw, rowH * 0.64);
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(fmt(hs.parts[k], 0), L + bw + 6, y);
      });
      const y0 = 34 + 5 * rowH + 14;
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.cost'), 6, y0);
      const maxC = Math.max(run.gasCost, run.hpCost, 1);
      [['gas', run.gasCost, C.red], ['hp', run.hpCost, C.cyan]].forEach(([k, v, col], i) => {
        const y = y0 + 22 + i * rowH; c.fillStyle = C.ink; c.textAlign = 'right'; c.fillText(t('ch5.cv.' + k), L - 8, y);
        const bw = (R - L) * v / maxC; c.fillStyle = col; c.fillRect(L, y - rowH * 0.32, bw, rowH * 0.64);
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(yuan(v), L + bw + 6, y);
      });
    },
    text() {
      const P = st(), hs = M.house(P), run = M.running(hs.annual, P);
      put('#c5Ao', t('u.m2', { v: fmt(P.area, 0) })); put('#c5Ho', t('u.dd', { v: fmt(P.hdd, 0) }));
      put('#c5Eo', t('u.yuankwh', { v: fmt(P.elec, 2) })); put('#c5Go', t('u.yuanm3', { v: fmt(P.gas, 1) })); put('#c5So', fmt(P.scop, 1));
      put('#c5Ua', t('u.wk', { v: fmt(hs.ua, 0) })); put('#c5D', kw(hs.design)); put('#c5Q', t('u.kwh', { v: fmt(hs.annual, 0) }));
      put('#c5Gc', yuan(run.gasCost)); put('#c5Hc', yuan(run.hpCost)); put('#c5Be', t('u.yuankwh', { v: fmt(run.elecBE, 2) }));
      const k = run.save >= 0 ? 'hp' : 'gas';
      putHTML('#c5Say', t('ch5.say.' + k, { q: t('u.kwh', { v: fmt(hs.annual, 0) }), s: yuan(Math.abs(run.save)), be: t('u.yuankwh', { v: fmt(run.elecBE, 2) }) }));
    }
  });
  level = group(['c5Old', 'c5Code', 'c5Pas'], 'l', () => { sim.text(); sim.dirty = true; });
  onIn(['c5A', 'c5H', 'c5E', 'c5G', 'c5S'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: refrigerant leaks against avoided CO2 ───────── */
{
  const cv = $('#c6Cv');
  let ref;
  const NAME = { r22: () => t('ui.r22'), r410a: () => t('ui.r410a'), r32: () => t('ui.r32'), r290: () => t('ui.r290') };
  const st = () => ({ ref: ref(), leak: num('c6L'), grid: num('c6G') });
  const sim = reg(cv, {
    draw() {
      const P = st(), b = M.refrigerantBill(P.ref, P), { c, w, h } = fit(cv);
      const L = Math.min(110, w * 0.3), R = w - 70, rowH = Math.min(46, (h - 60) / 3.4);
      const maxV = Math.max(b.gasCo2, b.hpCo2 + b.perYear, 1);
      c.font = FONT; c.textBaseline = 'middle';
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.unit'), 6, 14);
      const rows = [['gas', [[b.gasCo2, C.red]]], ['hp', [[b.hpCo2, C.cyan], [b.perYear, C.gold]]]];
      rows.forEach(([k, segs], i) => {
        const y = 44 + i * rowH; c.fillStyle = C.ink; c.textAlign = 'right'; c.fillText(t('ch6.cv.' + k), L - 8, y);
        let x = L; for (const [v, col] of segs) { const bw = (R - L) * v / maxV; c.fillStyle = col; c.fillRect(x, y - rowH * 0.3, bw, rowH * 0.6); x += bw; }
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(fmt(segs.reduce((s, [v]) => s + v, 0), 0), x + 6, y);
      });
      const y = 44 + 2 * rowH; c.fillStyle = C.gold; c.fillRect(L, y - 6, 12, 12); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch6.cv.ref'), L + 18, y);
    },
    text() {
      const P = st(), b = M.refrigerantBill(P.ref, P);
      put('#c6Lo', t('u.pyr', { v: fmt(P.leak * 100, 1) })); put('#c6Go', t('u.grid', { v: fmt(P.grid, 2) }));
      put('#c6Rf', t('u.kgco2y', { v: fmt(b.perYear, b.perYear < 10 ? 1 : 0) }));
      put('#c6Av', t('u.kgco2y', { v: fmt(b.avoided, 0) }));
      put('#c6Sh', b.avoided > 0 ? pct(b.share) : t('u.dash'));
      put('#c6Net', t('u.tco2', { v: fmt(b.net / 1000, 1) }));
      const k = b.avoided <= 0 ? 'none' : b.share > 0.15 ? 'big' : 'small';
      putHTML('#c6Say', t('ch6.say.' + k, { name: NAME[P.ref](), r: t('u.kgco2y', { v: fmt(b.perYear, b.perYear < 10 ? 1 : 0) }), s: pct(b.share), g: t('u.grid', { v: fmt(P.grid, 2) }) }));
    }
  });
  ref = group(['c6R22', 'c6R410', 'c6R32', 'c6R290'], 'r', () => { sim.text(); sim.dirty = true; });
  onIn(['c6L', 'c6G'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch7: coasting with the heat pump off ───────── */
{
  const cv = $('#c7Cv');
  let level, mass;
  const st = () => ({ level: level(), mass: mass(), tout: num('c7T'), drop: num('c7D') });
  const sim = reg(cv, {
    draw() {
      const P = st(), k = M.coast(P), { c, w, h } = fit(cv);
      const xmax = Math.min(48, Math.max(8, Math.ceil(k.hours * 1.8 / 4) * 4));
      const ylo = Math.floor(Math.max(P.tout, M.COAST.tin - P.drop - 4)), yhi = M.COAST.tin + 1;
      const f = frame(0, 0, w, h, [30, 14, 40, 40], 0, xmax, ylo, yhi);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      const step = xmax <= 12 ? 2 : xmax <= 24 ? 4 : 8, xt = []; for (let x = 0; x <= xmax; x += step) xt.push([x, String(x)]); xTicks(c, f, xt);
      const yt = []; for (let y = ylo; y <= yhi; y += 1) yt.push([y, String(y)]); yTicks(c, f, yt);
      const fl = M.COAST.tin - P.drop;
      line(c, [[f.L, f.Y(fl)], [f.R, f.Y(fl)]], C.red, 1.2, [5, 4]);
      const pts = []; for (let x = 0; x <= xmax; x += xmax / 200) pts.push([f.X(x), f.Y(k.temp(x))]);
      clipped(c, pts, f, C.gold, 2.4);
      if (k.hours <= xmax) dot(c, f.X(k.hours), f.Y(fl), 5, C.gold);
      const placed = [];
      label(c, t('ch7.cv.floor'), f.R - 4, f.Y(fl) + 14, C.red, placed, f, 'right');
    },
    text() {
      const P = st(), k = M.coast(P), hh = x => t('u.h', { v: fmt(x, x < 10 ? 1 : 0) });
      put('#c7To', degC(P.tout)); put('#c7Do', t('u.k', { v: fmt(P.drop, 1) }));
      put('#c7Tau', hh(k.tau)); put('#c7H', hh(k.hours)); put('#c7B', t('u.kwh', { v: fmt(k.banked, 1) })); put('#c7E', t('u.kwh', { v: fmt(k.elec, 1) }));
      const key = k.hours < 3 ? 'short' : 'long';
      putHTML('#c7Say', t('ch7.say.' + key, { h: hh(k.hours), e: t('u.kwh', { v: fmt(k.elec, 1) }) }));
    }
  });
  level = group(['c7Old', 'c7Code', 'c7Pas'], 'l', () => { sim.text(); sim.dirty = true; });
  mass = group(['c7Li', 'c7Me', 'c7He'], 'm', () => { sim.text(); sim.dirty = true; });
  onIn(['c7T', 'c7D'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
