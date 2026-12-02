/* How a solar cell works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows physics/modern/how-a-reactor-stays-critical/app.js. */
(() => {
'use strict';
const M = window.SolarModels;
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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 1 : d) });
const ev = x => t('u.ev', { v: fmt(x, 2) });
const watts = x => t('u.w', { v: fmt(x, 0) });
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
function yTicks(c, f, items, right) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = right ? 'left' : 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, right ? f.R + 6 : f.L - 6, py); lastY = py; if (!right) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); } }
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
function fillArea(c, top, bottom, color) { // polygons from two point lists of equal x
  c.fillStyle = color; c.beginPath(); top.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  for (let i = bottom.length - 1; i >= 0; i--) c.lineTo(bottom[i][0], bottom[i][1]); c.closePath(); c.fill();
}
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

/* ───────── ch1: where sunlight's energy goes ───────── */
{
  const cv = $('#c1Cv');
  const st = () => ({ eg: num('c1G') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 52], 0, 4, 0, 650);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      const xt = []; for (let x = 0; x <= 4; x += 0.5) xt.push([x, fmt(x, 1)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0; y <= 600; y += 200) yt.push([y, String(y)]); yTicks(c, f, yt);
      const below = [], base = [], therm = [], use = [], zero = [];
      for (let E = 0.02; E <= 4; E += 0.02) {
        const p = M.sunPower(E), X = f.X(E);
        if (E < P.eg) { below.push([X, f.Y(p)]); base.push([X, f.Y(0)]); }
        else { const u = M.K.q * P.eg * M.sunFlux(E); therm.push([X, f.Y(p)]); use.push([X, f.Y(u)]); zero.push([X, f.Y(0)]); }
      }
      if (below.length) fillArea(c, below, base, rgba(C.red, 0.45));
      if (therm.length) { fillArea(c, therm, use, rgba(C.violet, 0.45)); fillArea(c, use, zero, rgba(C.gold, 0.7)); }
      const all = []; for (let E = 0.02; E <= 4; E += 0.02) all.push([f.X(E), f.Y(M.sunPower(E))]); line(c, all, C.ink, 1.4);
      line(c, [[f.X(P.eg), f.T], [f.X(P.eg), f.B]], C.ink, 1, [4, 4]);
      const placed = [];
      if (P.eg > 0.7) label(c, t('ch1.cv.below'), f.X(P.eg / 2), f.Y(80), C.red, placed, f, 'center');
      if (P.eg < 2.6) { label(c, t('ch1.cv.therm'), f.X(Math.min(3.4, P.eg + 0.5)) + 6, f.Y(M.sunPower(P.eg + 0.4) * 0.92), C.violet, placed, f); label(c, t('ch1.cv.use'), f.X(Math.min(3.4, P.eg + 0.25)) + 6, f.Y(40), C.ink, placed, f); }
    },
    text() {
      const P = st(), s = M.spectrumSplit(P.eg);
      put('#c1Go', ev(P.eg));
      put('#c1Nm', t('u.nm', { v: fmt(M.nmOf(P.eg), 0) })); put('#c1B', pct(s.below, 0)); put('#c1T', pct(s.therm, 0)); put('#c1U', pct(s.usable, 0));
      const k = P.eg < 0.9 ? 'low' : P.eg > 1.9 ? 'high' : 'mid';
      putHTML('#c1Say', t('ch1.say.' + k, { eg: ev(P.eg), below: pct(s.below, 0), therm: pct(s.therm, 0), use: pct(s.usable, 0) }));
      $$('#lab1 .btn').forEach(b => b.setAttribute('aria-pressed', String(Math.abs(Number(b.dataset.g) - P.eg) < 0.005)));
    }
  });
  onIn(['c1G'], () => { sim.text(); sim.dirty = true; });
  $$('#lab1 .btn').forEach(b => b.addEventListener('click', () => { $('#c1G').value = b.dataset.g; sim.text(); sim.dirty = true; }));
  langHooks.push(() => sim.text());
}

/* ───────── ch2: the I–V curve ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ G: num('c2G'), rs: num('c2Rs'), rsh: num('c2Rsh') });
  const sim = reg(cv, {
    draw() {
      const P = st(), r = M.cellIV(P), pts = M.cellCurve(P, 160);
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 46, 40, 52], 0, 0.8, 0, 50);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      const xt = []; for (let x = 0; x <= 0.8; x += 0.1) xt.push([x, fmt(x, 1)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0; y <= 50; y += 10) yt.push([y, String(y)]); yTicks(c, f, yt);
      const pScale = 50 / 30; // power axis: 0–30 mW/cm² on the right
      const yr = []; for (let p = 0; p <= 30; p += 10) yr.push([p * pScale, String(p)]); yTicks(c, f, yr, true);
      line(c, pts.filter(p => p.v >= 0).map(p => [f.X(p.v), f.Y(p.j * 1000)]), C.cyan, 2.2);
      line(c, pts.filter(p => p.v >= 0).map(p => [f.X(p.v), f.Y(p.v * p.j * 1000 * pScale)]), C.gold, 2);
      line(c, [[f.X(r.vmp), f.Y(0)], [f.X(r.vmp), f.Y(r.jmp * 1000)], [f.L, f.Y(r.jmp * 1000)]], C.mute, 1, [3, 4]);
      dot(c, f.X(r.vmp), f.Y(r.jmp * 1000), 5, C.cyan); dot(c, f.X(r.vmp), f.Y(r.pmp * 1000 * pScale), 5, C.gold);
      const placed = [];
      label(c, t('ch2.cv.mpp'), f.X(r.vmp) + 8, f.Y(r.pmp * 1000 * pScale) - 14, C.gold, placed, f);
      label(c, t('ch2.cv.j'), f.X(0.05), f.Y(r.jsc * 1000) - 12, C.cyan, placed, f);
      label(c, t('ch2.cv.p'), f.X(r.vmp * 0.5), f.Y(r.vmp * 0.5 * r.jsc * 1000 * pScale) - 12, C.gold, placed, f);
    },
    text() {
      const P = st(), r = M.cellIV(P);
      put('#c2Go', t('u.wm2', { v: fmt(P.G, 0) })); put('#c2Rso', t('u.ohm', { v: fmt(P.rs, 1) })); put('#c2Rsho', t('u.ohm', { v: fmt(P.rsh, 0) }));
      put('#c2J', t('u.ma', { v: fmt(r.jsc * 1000, 1) })); put('#c2V', t('u.v', { v: fmt(r.voc, 3) })); put('#c2F', pct(r.ff, 1)); put('#c2E', pct(r.eff, 1));
      const k = P.G <= 400 ? 'dim' : P.rs >= 1 ? 'rs' : P.rsh <= 800 ? 'rsh' : 'ok';
      putHTML('#c2Say', t('ch2.say.' + k, { v: t('u.v', { v: fmt(r.vmp, 3) }), j: t('u.ma', { v: fmt(r.jmp * 1000, 1) }), eff: pct(r.eff, 1), ff: pct(r.ff, 1), rs: t('u.ohm', { v: fmt(P.rs, 1) }), rsh: t('u.ohm', { v: fmt(P.rsh, 0) }), g: t('u.wm2', { v: fmt(P.G, 0) }), voc: t('u.v', { v: fmt(r.voc, 3) }) }));
    }
  });
  onIn(['c2G', 'c2Rs', 'c2Rsh'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: Shockley–Queisser ───────── */
{
  const cv = $('#c3Cv');
  const st = () => ({ eg: num('c3G'), X: Math.pow(10, num('c3X')) });
  let curveKey = '', curve = null, best = null;
  const curveFor = X => { const k = String(X); if (k !== curveKey) { curve = []; for (let g = 0.6; g <= 2.4001; g += 0.02) curve.push([g, M.sq(g, X).eff]); best = M.sqBest(X); curveKey = k; } return curve; };
  const MAT = [['si', M.GAPS.si], ['gaas', M.GAPS.gaas], ['pvk', M.GAPS.pvk], ['ge', M.GAPS.ge]];
  const sim = reg(cv, {
    draw() {
      const P = st(), cu = curveFor(P.X), r = M.sq(P.eg, P.X);
      const { c, w, h } = fit(cv);
      const top = h * 0.68;
      const f = frame(0, 0, w, top, [30, 14, 36, 48], 0.6, 2.4, 0, 0.4);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const xt = []; for (let x = 0.6; x <= 2.41; x += 0.3) xt.push([x, fmt(x, 1)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0; y <= 0.4; y += 0.1) yt.push([y, fmt(y * 100, 0) + '%']); yTicks(c, f, yt);
      for (const [k, g] of MAT) { if (g < 0.9) continue; line(c, [[f.X(g), f.T], [f.X(g), f.B]], C.line, 1, [2, 3]); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ui.' + k), f.X(g), f.Y(k === 'pvk' ? 0.34 : 0.37)); }
      line(c, cu.map(([g, e]) => [f.X(g), f.Y(e)]), C.gold, 2.2);
      dot(c, f.X(P.eg), f.Y(r.eff), 5, C.gold);
      // loss bar
      const bx = f.L, bw = f.R - f.L, by = top + 14, bh = Math.max(18, h - top - 30);
      const parts = [['below', r.below, C.red], ['therm', r.therm, C.violet], ['vloss', r.vloss, C.cyan], ['ffloss', r.ffloss, C.dimfill], ['eff', r.eff, C.gold]];
      let x = bx;
      c.textBaseline = 'middle';
      for (const [k, v, col] of parts) {
        const ww = bw * v; c.fillStyle = col; c.fillRect(x, by, ww, bh);
        const s = t('ch3.cv.' + k) + ' ' + fmt(v * 100, 0) + '%';
        c.font = FONT; if (c.measureText(s).width + 6 < ww) { c.fillStyle = k === 'eff' || k === 'ffloss' ? C.ink : '#0f1219'; c.textAlign = 'left'; c.fillText(s, x + 4, by + bh / 2); }
        x += ww;
      }
    },
    text() {
      const P = st(), r = M.sq(P.eg, P.X); curveFor(P.X);
      put('#c3Go', ev(P.eg)); put('#c3Xo', t('u.sun', { v: fmt(P.X, P.X < 10 ? 1 : 0) }));
      put('#c3E', pct(r.eff)); put('#c3V', t('u.v', { v: fmt(r.voc, 2) })); put('#c3L', pct(r.vloss)); put('#c3B', ev(best.x));
      const k = P.eg < best.x - 0.2 ? 'low' : P.eg > best.x + 0.2 ? 'high' : 'near';
      putHTML('#c3Say', t('ch3.say.' + k, { eg: ev(P.eg), eff: pct(r.eff), voc: t('u.v', { v: fmt(r.voc, 2) }) }));
    }
  });
  onIn(['c3G', 'c3X'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: shading, bypass diodes and perturb-and-observe ───────── */
{
  const cv = $('#c4Cv');
  const st = () => ({ s: num('c4S') / 100, bp: $('#c4Bp').checked });
  let key = '', data = null, po = null, anim = 0;
  const p0 = M.moduleMpp(0, true).P;
  const dataFor = P => { const k = P.s + '/' + P.bp; if (k !== key) { data = { curve: M.moduleCurve(P.s, P.bp, 200), mpp: M.moduleMpp(P.s, P.bp), po: M.perturbObserve(P.s, P.bp) }; key = k; anim = data.po.path.length; } return data; };
  const sim = reg(cv, {
    tick(dt) { if (data && anim < data.po.path.length) { anim = Math.min(data.po.path.length, anim + dt * 30); this.dirty = true; } },
    draw() {
      const P = st(), D = dataFor(P);
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 52], 0, 45, 0, 400);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      const xt = []; for (let x = 0; x <= 45; x += 5) xt.push([x, String(x)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0; y <= 400; y += 100) yt.push([y, String(y)]); yTicks(c, f, yt);
      line(c, D.curve.map(p => [f.X(p.V), f.Y(p.P)]), C.gold, 2.2);
      const n = Math.floor(anim), path = D.po.path.slice(0, Math.max(1, n));
      line(c, path.map(p => [f.X(p.V), f.Y(p.P)]), rgba(C.cyan, 0.6), 1);
      path.forEach(p => dot(c, f.X(p.V), f.Y(p.P), 2, C.cyan));
      const last = path[path.length - 1]; dot(c, f.X(last.V), f.Y(last.P), 5, C.cyan);
      dot(c, f.X(D.mpp.V), f.Y(D.mpp.P), 6, C.gold);
      const placed = [];
      label(c, t('ch4.cv.best'), f.X(D.mpp.V) - 8, f.Y(D.mpp.P) - 16, C.gold, placed, f, 'right');
      if (n >= D.po.path.length) label(c, t('ch4.cv.po'), f.X(D.po.V) + 8, f.Y(D.po.P) + 16, C.cyan, placed, f);
    },
    text() {
      const P = st(), D = dataFor(P);
      put('#c4So', pct(P.s, 0));
      put('#c4P0', watts(p0)); put('#c4Pb', watts(D.mpp.P)); put('#c4Po', watts(D.po.P)); put('#c4H', watts(D.mpp.heat));
      const twoPeaks = M.modulePeaks(P.s, P.bp).length > 1, stuck = D.po.P < D.mpp.P * 0.98;
      const k = !P.bp && D.mpp.heat > 1 ? 'nobp' : !twoPeaks ? 'clear' : stuck ? 'stuck' : 'found';
      putHTML('#c4Say', t('ch4.say.' + k, { s: pct(P.s, 0), po: watts(D.po.P), best: watts(D.mpp.P), heat: watts(D.mpp.heat) }));
    }
  });
  onIn(['c4S'], () => { sim.text(); sim.dirty = true; });
  $('#c4Bp').addEventListener('change', () => { sim.text(); sim.dirty = true; });
  $('#c4Run').addEventListener('click', () => { anim = 1; sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch5: a year of sunshine ───────── */
{
  const cv = $('#c5Cv');
  const st = () => ({ lat: num('c5Lat'), tilt: num('c5Tilt'), sky: num('c5Sky') });
  let key = '', D = null;
  const dataFor = P => {
    const k = P.lat + '/' + P.sky;
    if (k !== key) { const curve = []; for (let b = 0; b <= 90; b += 5) curve.push([b, M.yieldOf({ lat: P.lat, sky: P.sky, tilt: b, dDay: 6, dMin: 20 }).kwh]); D = { curve, best: M.bestTilt({ lat: P.lat }) }; key = k; }
    return D;
  };
  const sim = reg(cv, {
    draw() {
      const P = st(), d = dataFor(P), y = M.yieldOf(P);
      const { c, w, h } = fit(cv);
      const side = w >= 560;
      const w1 = side ? w * 0.55 : w, h1 = side ? h : h * 0.5;
      const f = frame(0, 0, w1, h1, [30, 14, 40, 52], 0, 90, 0, 2000);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      const xt = []; for (let x = 0; x <= 90; x += 15) xt.push([x, String(x)]); xTicks(c, f, xt);
      const yt = []; for (let v = 0; v <= 2000; v += 500) yt.push([v, fmt(v, 0)]); yTicks(c, f, yt);
      line(c, d.curve.map(([b, k]) => [f.X(b), f.Y(k)]), C.gold, 2.2);
      dot(c, f.X(P.tilt), f.Y(y.kwh), 5, C.gold);
      const placed = []; label(c, t('ch5.cv.now'), f.X(P.tilt) + 8, f.Y(y.kwh) - 14, C.gold, placed, f);
      const g = side ? frame(w1, 0, w - w1, h, [30, 10, 40, 40], 0, 12, 0, 220) : frame(0, h1, w, h - h1, [30, 14, 30, 52], 0, 12, 0, 220);
      axes(c, g, null, t('ch5.cv.m'));
      const yt2 = []; for (let v = 0; v <= 200; v += 100) yt2.push([v, String(v)]); yTicks(c, g, yt2);
      const bw = (g.R - g.L) / 12;
      y.months.forEach((v, i) => { c.fillStyle = rgba(C.cyan, 0.75); c.fillRect(g.L + i * bw + 2, g.Y(v), bw - 4, g.B - g.Y(v)); });
      const mt = []; for (let i = 0; i < 12; i += 1) mt.push([i + 0.5, String(i + 1)]); xTicks(c, g, mt);
    },
    text() {
      const P = st(), y = M.yieldOf(P), d = dataFor(P);
      put('#c5Lato', t('u.deg', { v: fmt(P.lat, 0) })); put('#c5Tilto', t('u.deg', { v: fmt(P.tilt, 0) })); put('#c5Skyo', fmt(P.sky, 2));
      put('#c5P', t('u.kwhm2', { v: fmt(y.poa, 0) })); put('#c5K', t('u.kwh', { v: fmt(y.kwh, 0) })); put('#c5C', pct(y.cf)); put('#c5B', t('u.deg', { v: fmt(d.best.tilt, 0) }));
      const k = P.tilt < d.best.tilt - 10 ? 'flat' : P.tilt > d.best.tilt + 10 ? 'steep' : 'near';
      putHTML('#c5Say', t('ch5.say.' + k, { t: t('u.deg', { v: fmt(P.tilt, 0) }), b: t('u.deg', { v: fmt(d.best.tilt, 0) }), kwh: t('u.kwh', { v: fmt(y.kwh, 0) }), cf: pct(y.cf), h: fmt(y.kwh, 0) }));
    }
  });
  onIn(['c5Lat', 'c5Tilt', 'c5Sky'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: tandem ───────── */
{
  const cv = $('#c6Cv');
  const st = () => ({ top: num('c6T'), bot: num('c6B') });
  let key = '', D = null;
  const dataFor = P => { const k = String(P.bot); if (k !== key) { const c2 = [], c4 = []; for (let g = 1.4; g <= 2.3001; g += 0.02) { const r = M.tandem(g, P.bot); c2.push([g, r.eff2]); c4.push([g, r.eff4]); } D = { c2, c4, single: M.sq(P.bot).eff }; key = k; } return D; };
  const sim = reg(cv, {
    draw() {
      const P = st(), d = dataFor(P), r = M.tandem(P.top, P.bot);
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 52], 1.4, 2.3, 0.15, 0.45);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      const xt = []; for (let x = 1.4; x <= 2.31; x += 0.1) xt.push([x, fmt(x, 1)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0.15; y <= 0.451; y += 0.05) yt.push([y, fmt(y * 100, 0) + '%']); yTicks(c, f, yt);
      const clipY = v => f.Y(Math.max(f.y0, v));
      line(c, [[f.L, f.Y(d.single)], [f.R, f.Y(d.single)]], C.mute, 1.2, [5, 4]);
      line(c, d.c4.map(([g, e]) => [f.X(g), clipY(e)]), C.cyan, 2);
      line(c, d.c2.map(([g, e]) => [f.X(g), clipY(e)]), C.gold, 2.2);
      dot(c, f.X(P.top), clipY(r.eff2), 5, C.gold);
      const placed = [];
      label(c, t('ch6.cv.two'), f.X(1.45), clipY(M.tandem(1.45, P.bot).eff2) + 14, C.gold, placed, f);
      label(c, t('ch6.cv.four'), f.X(2.25), f.Y(d.c4[d.c4.length - 1][1]) - 14, C.cyan, placed, f, 'right');
      label(c, t('ch6.cv.single'), f.X(2.25), f.Y(d.single) + 14, C.mute, placed, f, 'right');
    },
    text() {
      const P = st(), r = M.tandem(P.top, P.bot);
      put('#c6To', ev(P.top)); put('#c6Bo', ev(P.bot));
      const ma = v => t('u.ma', { v: fmt(v / 10, 1) });
      put('#c6Jt', ma(r.jTop)); put('#c6Jb', ma(r.jBot)); put('#c6E2', pct(r.eff2)); put('#c6E4', pct(r.eff4));
      const k = r.mismatch > 0.06 ? 'bot' : r.mismatch < -0.06 ? 'top' : 'match';
      putHTML('#c6Say', t('ch6.say.' + k, { eg: ev(P.top), jt: ma(r.jTop), jb: ma(r.jBot), e2: pct(r.eff2), e4: pct(r.eff4) }));
    }
  });
  onIn(['c6T', 'c6B'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch7: efficiency against degradation ───────── */
{
  const cv = $('#c7Cv');
  const st = () => ({ effT: num('c7E') / 100, dT: num('c7D') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), L = M.LIFE;
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 52], 0, L.years, 0, 160);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      const xt = []; for (let x = 0; x <= L.years; x += 5) xt.push([x, String(x)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0; y <= 160; y += 40) yt.push([y, String(y)]); yTicks(c, f, yt);
      const si = [], td = [], base = [];
      for (let y = 0; y <= L.years; y++) { si.push([f.X(y), f.Y(100 * Math.pow(1 - L.dSi, y))]); td.push([f.X(y), f.Y(100 * P.effT / L.effSi * Math.pow(1 - P.dT, y))]); base.push([f.X(y), f.Y(0)]); }
      fillArea(c, td, base, rgba(C.gold, 0.16)); fillArea(c, si, base, rgba(C.cyan, 0.12));
      line(c, si, C.cyan, 2); line(c, td, C.gold, 2.2);
      const placed = [];
      label(c, t('ch7.cv.t'), f.X(1), td[1][1] - 14, C.gold, placed, f);
      label(c, t('ch7.cv.si'), f.X(L.years - 1), si[L.years - 1][1] - 14, C.cyan, placed, f, 'right');
    },
    text() {
      const P = st(), r = M.lifeRatio(P), be = M.breakEvenD(P), x = M.crossYear(P);
      put('#c7Eo', pct(P.effT, 1)); put('#c7Do', t('u.pyr', { v: fmt(P.dT * 100, 1) }));
      put('#c7R', fmt(r, 2)); put('#c7Be', t('u.pyr', { v: fmt(be * 100, 1) })); put('#c7X', isFinite(x) && x < M.LIFE.years ? t('u.yr', { v: fmt(Math.ceil(x), 0) }) : t('u.never'));
      put('#c7T', isFinite(M.t80(P.dT)) ? t('u.yr', { v: fmt(M.t80(P.dT), 0) }) : t('u.never'));
      const k = r >= 1 ? 'win' : 'lose';
      putHTML('#c7Say', t('ch7.say.' + k, { e: pct(P.effT, 1), d: t('u.pyr', { v: fmt(P.dT * 100, 1) }), r: k === 'win' ? pct(r - 1, 0) : pct(r, 0), be: t('u.pyr', { v: fmt(be * 100, 1) }), x: fmt(Math.ceil(x), 0) }));
    }
  });
  onIn(['c7E', 'c7D'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
