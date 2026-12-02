/* How weather is forecast: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows engineering/structures/why-bridges-stand/app.js. */
(() => {
'use strict';
const M = window.WeatherModels;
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
function group(ids, init, fn) {
  let cur = init;
  const set = v => { cur = v; ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === v))); fn(v); };
  ids.forEach(([id, val]) => document.getElementById(id).addEventListener('click', () => set(val)));
  ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === init)));
  return { get: () => cur, set };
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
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
const niceStep = span => { const raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
const ticks = (a, b, dec) => { const s = niceStep(b - a), out = []; for (let v = Math.ceil(a / s) * s; v <= b + 1e-9; v += s) out.push([v, fmt(Math.abs(v) < 1e-9 ? 0 : v, dec || 0)]); return out; };
const supNum = n => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const sig = x => { if (!isFinite(x)) return String(x); if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= 5) return fmt(x / Math.pow(10, e), 1) + ' × 10' + supNum(e); return fmt(x, Math.max(0, 1 - e)); };
const dd = x => t('u.d', { v: fmt(x, x < 10 ? 1 : 0) });

/* ───────── ch1: a parcel on a rotating plane ───────── */
{
  const cv = $('#c1Cv');
  let drag = 'none';
  const st = () => ({ lat: num('c1Lat'), dp: num('c1Dp'), r: M.DRAG[drag] });
  const sim = reg(cv, {
    draw() {
      const P = st(), g = M.geo(P), path = M.parcel(P, 48), { c, w, h } = fit(cv);
      const hTop = Math.round(h * 0.62);
      const xMax = Math.max(50, ...path.map(p => p.x)) * 1.05, yMax = Math.max(20, ...path.map(p => p.y)) * 1.15;
      const f = frame(0, 0, w, hTop, [26, 16, 34, 54], 0, xMax, -yMax * 0.12, yMax);
      axes(c, f, t('ch1.cv.km'), t('ch1.cv.km'));
      xTicks(c, f, ticks(0, xMax)); yTicks(c, f, ticks(0, yMax));
      // isobars: low at the top
      c.fillStyle = C.red; c.textAlign = 'right'; c.fillText(t('ch1.cv.low'), f.R - 4, f.T - 10);
      c.fillStyle = C.cyan; c.fillText(t('ch1.cv.high'), f.R - 4, f.B - 10);
      line(c, path.map(p => [f.X(p.x), f.Y(p.y)]), C.ink, 1.8);
      path.forEach(p => { if (Math.abs(p.t / 6 - Math.round(p.t / 6)) < 1e-6 && p.t > 0) dot(c, f.X(p.x), f.Y(p.y), 3, C.gold); });
      dot(c, f.X(0), f.Y(0), 4, C.cyan);
      // speed vs time
      const vMax = Math.max(g.vg * 2.1, 5);
      const f2 = frame(0, hTop, w, h - hTop, [22, 16, 34, 54], 0, 48, 0, vMax);
      axes(c, f2, t('u.h', { v: '' }).trim(), t('ch1.cv.speed'));
      xTicks(c, f2, [[0, '0'], [12, '12'], [24, '24'], [36, '36'], [48, '48']]); yTicks(c, f2, ticks(0, vMax));
      const vg = Math.min(vMax, g.speed);
      line(c, [[f2.L, f2.Y(vg)], [f2.R, f2.Y(vg)]], C.gold, 1.2, [5, 4]);
      label(c, t('ch1.cv.geo'), f2.R - 4, f2.Y(vg) - 10, C.gold, [], f2, 'right');
      line(c, path.map(p => [f2.X(p.t), f2.Y(Math.min(vMax, Math.hypot(p.u, p.v)))]), C.cyan, 1.8);
    },
    text() {
      const P = st(), g = M.geo(P);
      put('#c1Lato', t('u.lat', { v: fmt(P.lat, 0) })); put('#c1Dpo', t('u.hpa', { v: fmt(P.dp, 1) }));
      put('#c1F', t('u.f', { v: fmt(g.f * 1e4, 2) })); put('#c1Vg', t('u.ms', { v: fmt(g.vg, 1) }));
      put('#c1Per', t('u.h', { v: fmt(g.period, 1) })); put('#c1X', t('u.deg', { v: fmt(g.cross, 0) })); put('#c1V', t('u.ms', { v: fmt(g.speed, 1) }));
      const per = t('u.h', { v: fmt(g.period, 1) });
      if (P.lat <= 15) putHTML('#c1Say', t('ch1.say.eq', { v: t('u.ms', { v: fmt(g.vg, 0) }), p: per }));
      else if (!P.r) putHTML('#c1Say', t('ch1.say.free', { p: per }));
      else putHTML('#c1Say', t('ch1.say.drag', { a: t('u.deg', { v: fmt(g.cross, 0) }), r: pct(g.speed / g.vg) }));
    }
  });
  group([['c1None', 'none'], ['c1Sea', 'sea'], ['c1Land', 'land']], 'none', v => { drag = v; sim.text(); sim.dirty = true; });
  onIn(['c1Lat', 'c1Dp'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: Eady growth rates ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ dT: num('c2T'), lat: num('c2Lat') });
  const presets = [['c2Su', 5], ['c2Sp', 10], ['c2Wi', 15]];
  const sim = reg(cv, {
    draw() {
      const P = st(), e = M.eady(P), { c, w, h } = fit(cv);
      const xMax = 9000, yMax = 2;
      const f = frame(0, 0, w, h, [28, 16, 40, 54], 500, xMax, 0, yMax);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      xTicks(c, f, [[1000, '1,000'], [3000, '3,000'], [5000, '5,000'], [7000, '7,000'], [9000, '9,000']]);
      yTicks(c, f, [[0, '0'], [0.5, '0.5'], [1, '1'], [1.5, '1.5'], [2, '2']]);
      c.fillStyle = 'rgba(58,66,84,.35)'; c.fillRect(f.L, f.T, Math.max(0, f.X(Math.min(xMax, e.cutoff)) - f.L), f.B - f.T);
      const pts = []; for (let i = 0; i <= 300; i++) { const wl = 500 + (xMax - 500) * i / 300; pts.push([f.X(wl), f.Y(Math.min(yMax, M.eadyCurve(P, wl)))]); }
      line(c, pts, C.gold, 2.4);
      if (e.wavelength <= xMax) { line(c, [[f.X(e.wavelength), f.T], [f.X(e.wavelength), f.B]], C.cyan, 1.4, [5, 4]); label(c, t('ch2.cv.fast'), f.X(e.wavelength) + 6, f.T + 10, C.cyan, [], f); }
    },
    text() {
      const P = st(), e = M.eady(P);
      put('#c2To', t('u.k', { v: fmt(P.dT, 0) })); put('#c2Lato', t('u.lat', { v: fmt(P.lat, 0) }));
      put('#c2U', t('u.ms', { v: fmt(e.dU, 0) })); put('#c2Ef', dd(e.efold)); put('#c2Db', dd(e.doubling));
      put('#c2Wl', t('u.km', { v: fmt(Math.round(e.wavelength / 10) * 10, 0) })); put('#c2Cut', t('u.km', { v: fmt(Math.round(e.cutoff / 10) * 10, 0) }));
      presets.forEach(([id, v]) => document.getElementById(id).setAttribute('aria-pressed', String(v === P.dT)));
      putHTML('#c2Say', t('ch2.say.main', { t: t('u.k', { v: fmt(P.dT, 0) }), u: t('u.ms', { v: fmt(e.dU, 0) }), w: t('u.km', { v: fmt(Math.round(e.wavelength / 10) * 10, 0) }), e: dd(e.efold) }));
    }
  });
  presets.forEach(([id, v]) => document.getElementById(id).addEventListener('click', () => { document.getElementById('c2T').value = v; sim.text(); sim.dirty = true; }));
  onIn(['c2T', 'c2Lat'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: advection on a grid ───────── */
{
  const cv = $('#c3Cv'), n = M.ADV.n, LAPS = 5;
  let scheme = 'upwind', q = M.advInit(), done = 0, acc = 0;
  const Cn = () => num('c3C');
  const reset = () => { q = M.advInit(); done = 0; acc = 0; if (reduce) { const r = M.advRun(Cn(), scheme, 1); q = r.q; done = r.steps; } };
  const peak = () => Math.max(...q.map(Math.abs));
  const blown = () => !isFinite(peak()) || peak() > 1e6;
  const state = () => scheme === 'semilag' || Cn() <= 1 + 1e-9 ? 'ok' : blown() ? 'blown' : 'grow';
  const sim = reg(cv, {
    tick(dt) {
      if (reduce) return;
      const C0 = Cn(), perLap = n / C0;
      if (done * C0 >= LAPS * n || blown()) return;
      acc += dt * perLap / 2.5; // one lap in 2.5 s
      let k = Math.floor(acc); acc -= k;
      while (k-- > 0 && done * C0 < LAPS * n && !blown()) { q = M.advStep(q, C0, scheme); done++; }
      this.dirty = true; this.text();
    },
    draw() {
      const { c, w, h } = fit(cv), C0 = Cn(), dist = done * C0;
      const f = frame(0, 0, w, h, [28, 16, 34, 40], 0, n - 1, -0.5, 1.5);
      axes(c, f, '', '');
      yTicks(c, f, [[0, '0'], [0.5, '0.5'], [1, '1'], [1.5, '1.5']]);
      const ex = []; for (let i = 0; i < n; i++) { let d = Math.abs((((i - n / 4 - dist) % n) + n) % n); d = Math.min(d, n - d); ex.push([f.X(i), f.Y(Math.exp(-d * d / (2 * M.ADV.width * M.ADV.width)))]); }
      line(c, ex, C.mute, 1.6, [5, 4]);
      const pts = q.map((v, i) => [f.X(i), f.Y(Math.max(-0.5, Math.min(1.5, isFinite(v) ? v : 1.5)))]);
      line(c, pts, C.gold, 2.4); pts.forEach(([x, y]) => dot(c, x, y, 2, C.gold));
      const placed = [];
      label(c, t('ch3.cv.exact'), f.L + 6, f.T + 10, C.mute, placed, f);
      label(c, t('ch3.cv.num'), f.L + 6, f.T + 28, C.gold, placed, f);
      label(c, t('ch3.cv.lap', { v: fmt(Math.min(LAPS, Math.floor(dist / n) + 1), 0) }), f.R - 4, f.T + 10, C.ink, placed, f, 'right');
    },
    text() {
      const C0 = Cn(), s = state();
      put('#c3Co', fmt(C0, 2)); put('#c3Cr', fmt(C0, 2)); put('#c3Pk', sig(peak())); put('#c3St', fmt(Math.round(n / C0), 0));
      put('#c3State', t('ch3.state.' + s));
      let say;
      if (scheme === 'semilag') say = t('ch3.say.sl', { c: fmt(C0, 2), p: fmt(M.advRun(C0, 'semilag', 1).peak, 2) });
      else if (Math.abs(C0 - 1) < 1e-9) say = t('ch3.say.exact');
      else if (C0 < 1) say = t('ch3.say.diff', { p: fmt(M.advRun(C0, 'upwind', 1).peak, 2) });
      else say = t('ch3.say.blow', { p: sig(Math.max(peak(), M.advRun(C0, 'upwind', 3).peak)) });
      putHTML('#c3Say', say);
    }
  });
  group([['c3Up', 'upwind'], ['c3Sl', 'semilag']], 'upwind', v => { scheme = v; reset(); sim.text(); sim.dirty = true; });
  document.getElementById('c3Run').addEventListener('click', () => { reset(); sim.text(); sim.dirty = true; });
  onIn(['c3C'], () => { reset(); sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
  reset();
}

/* ───────── ch4: cycled assimilation in the toy atmosphere ───────── */
{
  const cv = $('#c4Cv');
  let every = 2, method = 'enkf';
  const cache = {};
  const runs = () => cache[every] || (cache[every] = { none: M.assimilate({ method: 'none', every }), var: M.assimilate({ method: 'var', every }), enkf: M.assimilate({ method: 'enkf', every }) });
  const sim = reg(cv, {
    draw() {
      const R = runs(), snap = R[method].snap, { c, w, h } = fit(cv), hTop = Math.round(h * 0.55), n = M.L96.n;
      const f = frame(0, 0, w, hTop, [24, 16, 34, 44], 0, n - 1, -9, 15);
      axes(c, f, t('ch4.cv.k'), '');
      xTicks(c, f, [[0, '0'], [10, '10'], [20, '20'], [30, '30'], [39, '39']]); yTicks(c, f, [[-5, '−5'], [0, '0'], [5, '5'], [10, '10']]);
      const L = (arr, col, wd, dash) => line(c, arr.map((v, i) => [f.X(i), f.Y(Math.max(-9, Math.min(15, v)))]), col, wd, dash);
      if (method !== 'none') L(snap.xb, C.mute, 1.4, [5, 4]);
      L(snap.truth, C.ink, 2);
      L(snap.xa, C.gold, 2.2);
      if (method !== 'none') snap.obs.forEach((k, j) => dot(c, f.X(k), f.Y(Math.max(-9, Math.min(15, snap.y[j]))), 3.2, C.cyan));
      const placed = [];
      label(c, t('ch4.cv.truth'), f.L + 4, f.T + 4, C.ink, placed, f);
      label(c, t('ch4.cv.an'), f.L + 4, f.T + 20, C.gold, placed, f);
      if (method !== 'none') { label(c, t('ch4.cv.bg'), f.L + 4, f.T + 36, C.mute, placed, f); label(c, t('ch4.cv.obs'), f.L + 4, f.T + 52, C.cyan, placed, f); }
      // errors over time
      const days = R.none.err.length / 4, yMax = 7;
      const f2 = frame(0, hTop, w, h - hTop, [24, 16, 34, 44], 0, days, 0, yMax);
      axes(c, f2, t('ch4.cv.day'), t('ch4.cv.err'));
      xTicks(c, f2, ticks(0, days)); yTicks(c, f2, [[0, '0'], [1, '1'], [2, '2'], [4, '4'], [6, '6']]);
      line(c, [[f2.L, f2.Y(1)], [f2.R, f2.Y(1)]], C.cyan, 1, [4, 4]);
      const col = { none: C.red, var: C.violet, enkf: C.gold };
      for (const m of ['none', 'var', 'enkf']) line(c, R[m].err.map((e, i) => [f2.X((i + 1) / 4), f2.Y(Math.min(yMax, e))]), col[m], m === method ? 2.2 : 1, m === method ? [] : [3, 3]);
    },
    text() {
      const R = runs(), nObs = M.obsIdx(M.L96.n, every).length, e2 = x => fmt(x, 2);
      put('#c4N', fmt(nObs, 0)); put('#c4O', '1'); put('#c4Rn', e2(R.none.mean)); put('#c4Rv', e2(R.var.mean)); put('#c4Re', e2(R.enkf.mean));
      const e = e2(R[method].mean);
      putHTML('#c4Say', method === 'none' ? t('ch4.say.none', { e }) : method === 'var' ? t('ch4.say.var', { e, q: t(R.var.mean < 0.8 ? 'ch4.say.varGood' : 'ch4.say.varBad') }) : t('ch4.say.enkf', { e }));
    }
  });
  const origDraw = sim.draw; let texted = false;
  sim.draw = function () { if (!texted) { texted = true; sim.text(); } origDraw.call(sim); };
  group([['c4All', 1], ['c4Half', 2], ['c4Q', 4]], 2, v => { every = v; sim.text(); sim.dirty = true; });
  group([['c4None', 'none'], ['c4Var', 'var'], ['c4En', 'enkf']], 'enkf', v => { method = v; sim.text(); sim.dirty = true; });
  langHooks.push(() => { if (texted) sim.text(); });
}

/* ───────── ch5: error growth and the horizon ───────── */
{
  const cv = $('#c5Cv');
  let mode = 'one';
  const cache = {};
  let lyapDbl = null;
  const eps = () => Math.pow(10, num('c5E'));
  const get = () => {
    const k = num('c5E').toFixed(1) + mode;
    if (!cache[k]) {
      const e = eps(), tw = M.twin(e), tw10 = M.twin(e / 10), fld = M.twinField(e, mode, 20);
      const ri = fld.reach.findIndex(r => r >= M.L96.n / 2);
      cache[k] = { e, tw, tw10, fld, reach: ri >= 0 ? fld.days[ri] : null };
    }
    if (lyapDbl == null) lyapDbl = Math.LN2 / M.lyapunov(100);
    return cache[k];
  };
  const sim = reg(cv, {
    draw() {
      const G = get(), { c, w, h } = fit(cv), hTop = Math.round(h * 0.5), n = M.L96.n;
      // error map: x grid point, y days (downwards)
      const f = frame(0, 0, w, hTop, [24, 16, 30, 44], 0, n, 20, 0);
      axes(c, f, t('ch5.cv.k'), t('ch5.cv.day'));
      xTicks(c, f, [[0, '0'], [10, '10'], [20, '20'], [30, '30'], [40, '40']]); yTicks(c, f, [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20']]);
      // colour only where the error has grown past its initial size, so the spreading front is visible
      const lo = Math.log10(G.e), hi = Math.log10(G.tw.sat), rows = G.fld.rows;
      const cw = (f.R - f.L) / n, rh = (f.Y(20) - f.Y(0)) / (rows.length - 1);
      for (let s = 0; s < rows.length; s++) for (let k = 0; k < n; k++) {
        const v = rows[s][k], a = v > 0 ? Math.max(0, Math.min(1, (Math.log10(v) - lo) / (hi - lo))) : 0;
        if (a < 0.02) continue;
        c.fillStyle = `rgba(${Math.round(99 + (233 - 99) * a)},${Math.round(199 + (185 - 199) * a)},${Math.round(230 + (73 - 230) * a)},${0.15 + 0.85 * a})`;
        c.fillRect(f.L + k * cw, f.Y(0) + s * rh - rh / 2, cw + 0.5, rh + 0.5);
      }
      // mean error growth
      const days = M.TWIN.days, f2 = frame(0, hTop, w, h - hTop, [26, 16, 34, 44], 0, days, -3.5, 1.2);
      axes(c, f2, t('ch5.cv.day'), t('ch5.cv.err'));
      xTicks(c, f2, ticks(0, days)); yTicks(c, f2, [[-3, '0.001'], [-2, '0.01'], [-1, '0.1'], [0, '1'], [1, '10']]);
      const Y = v => f2.Y(Math.max(-3.5, Math.min(1.2, Math.log10(v))));
      line(c, [[f2.L, Y(G.tw.sat)], [f2.R, Y(G.tw.sat)]], C.mute, 1, [5, 4]);
      line(c, [[f2.L, Y(G.tw.sat / 2)], [f2.R, Y(G.tw.sat / 2)]], C.gold, 1, [5, 4]);
      line(c, G.tw10.g.map((v, i) => [f2.X(G.tw10.days[i]), Y(v)]), C.cyan, 1.2, [3, 3]);
      line(c, G.tw.g.map((v, i) => [f2.X(G.tw.days[i]), Y(v)]), C.ink, 2.2);
      if (G.tw.horizon) { const x = f2.X(G.tw.horizon); line(c, [[x, f2.T], [x, f2.B]], C.gold, 1.4); }
      const placed = [];
      label(c, t('ch5.cv.sat'), f2.R - 4, Y(G.tw.sat) - 9, C.mute, placed, f2, 'right');
      label(c, t('ch5.cv.half'), f2.R - 4, Y(G.tw.sat / 2) + 9, C.gold, placed, f2, 'right');
    },
    text() {
      const G = get();
      put('#c5Eo', sig(G.e));
      const dbl = lyapDbl; // a property of the system (leading Lyapunov exponent), the same number the prose binds
      put('#c5D', dd(dbl));
      put('#c5H', G.tw.horizon ? dd(G.tw.horizon) : t('u.na'));
      const gain = G.tw.horizon && G.tw10.horizon ? G.tw10.horizon - G.tw.horizon : null;
      put('#c5G', gain != null ? dd(gain) : t('u.na'));
      put('#c5R', G.reach != null ? dd(G.reach) : t('u.na'));
      if (G.tw.horizon) putHTML('#c5Say', t('ch5.say.main', { e: sig(G.e), d: dd(dbl), h: fmt(G.tw.horizon, 0), g: gain != null ? dd(gain) : t('u.na') }));
      else putHTML('#c5Say', t('ch5.say.never', { e: sig(G.e), d: dd(dbl) }));
    }
  });
  const origDraw = sim.draw; let texted = false;
  sim.draw = function () { if (!texted) { texted = true; sim.text(); } origDraw.call(sim); };
  group([['c5One', 'one'], ['c5All', 'all']], 'one', v => { mode = v; sim.text(); sim.dirty = true; });
  onIn(['c5E'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => { if (texted) sim.text(); });
}

/* ───────── ch6: ensemble plume and reliability ───────── */
{
  const cv = $('#c6Cv');
  let spread = 1;
  const cache = {};
  const get = () => cache[spread] || (cache[spread] = M.ensemble({ spread }));
  const lead = () => num('c6L');
  const sim = reg(cv, {
    draw() {
      const E = get(), L = lead(), li = E.P.leadDays.indexOf(L), sc = E.scores[li], { c, w, h } = fit(cv);
      const wide = w >= 600, pw = wide ? Math.round(w * 0.6) : w, ph = wide ? h : Math.round(h * 0.5);
      const pl = E.plume, steps = pl.truth.length - 1, perDay = E.perDay;
      const f = frame(0, 0, pw, ph, [24, 16, 34, 44], 0, steps / perDay, -9, 15);
      axes(c, f, t('ch6.cv.day'), '');
      xTicks(c, f, [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10']]); yTicks(c, f, [[-5, '−5'], [0, '0'], [5, '5'], [10, '10']]);
      const clamp = v => Math.max(-9, Math.min(15, v));
      c.globalAlpha = 0.35; pl.mem.forEach(m => line(c, m.map((v, s) => [f.X(s / perDay), f.Y(clamp(v))]), C.cyan, 1)); c.globalAlpha = 1;
      line(c, pl.truth.map((v, s) => [f.X(s / perDay), f.Y(clamp(v))]), C.ink, 2.2);
      line(c, [[f.L, f.Y(E.P.thr)], [f.R, f.Y(E.P.thr)]], C.gold, 1.2, [5, 4]);
      line(c, [[f.X(L), f.T], [f.X(L), f.B]], C.mute, 1, [2, 3]);
      label(c, t('ch6.cv.thr'), f.R - 4, f.Y(E.P.thr) - 9, C.gold, [], f, 'right');
      // reliability diagram
      const side = wide ? Math.min(w - pw - 70, h - 80) : Math.min(w - 70, h - ph - 70);
      const x0 = wide ? pw + 50 + (w - pw - 70 - side) / 2 : (w - side) / 2 + 16, top = wide ? (h - side - 44) / 2 : ph + 14;
      const f2 = frame(x0, top, side, side + 44, [16, 0, 28, 0], 0, 1, 0, 1);
      axes(c, f2, t('ch6.cv.pf'), '');
      xTicks(c, f2, [[0, '0'], [0.5, '0.5'], [1, '1']]); yTicks(c, f2, [[0, '0'], [0.5, '0.5'], [1, '1']]);
      line(c, [[f2.X(0), f2.Y(0)], [f2.X(1), f2.Y(1)]], C.mute, 1, [4, 4]);
      line(c, [[f2.X(0), f2.Y(E.base)], [f2.X(1), f2.Y(E.base)]], C.violet, 1, [2, 3]);
      const pts = sc.rel.filter(b => b.n >= 10);
      line(c, pts.map(b => [f2.X(b.p), f2.Y(b.f)]), C.gold, 1.6);
      pts.forEach(b => dot(c, f2.X(b.p), f2.Y(b.f), 2 + Math.min(6, Math.sqrt(b.n) / 6), C.gold));
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.of'), f2.L - 30, f2.T - 8);
      const placed = [];
      label(c, t('ch6.cv.diag'), f2.R - 4, f2.Y(0.55), C.mute, placed, f2, 'right');
      label(c, t('ch6.cv.clim'), f2.R - 4, f2.Y(E.base) - 9, C.violet, placed, f2, 'right');
    },
    text() {
      const E = get(), L = lead(), li = E.P.leadDays.indexOf(L), sc = E.scores[li], s = Math.round(L * E.perDay), pl = E.plume;
      const p = pl.mem.filter(m => m[s] > E.P.thr).length / pl.mem.length, o = pl.truth[s] > E.P.thr;
      put('#c6Lo2', t('u.d', { v: fmt(L, 0) }));
      put('#c6P', pct(p)); put('#c6O', t(o ? 'u.yes' : 'u.no'));
      put('#c6F', sc.n70 >= 20 ? pct(sc.f70) : t('u.na')); put('#c6B', fmt(sc.bss, 2));
      const v = { d: fmt(L, 0), n: fmt(sc.n70, 0), f: pct(sc.f70) };
      putHTML('#c6Say', sc.n70 < 20 ? t('ch6.say.few', v) : spread < 1 ? t('ch6.say.lo', v) : spread > 1 ? t('ch6.say.hi', v) : t('ch6.say.ok', v));
    }
  });
  const origDraw = sim.draw; let texted = false;
  sim.draw = function () { if (!texted) { texted = true; sim.text(); } origDraw.call(sim); };
  group([['c6Lo', 0.5], ['c6Ok', 1], ['c6Hi', 2]], 1, v => { spread = v; sim.text(); sim.dirty = true; });
  onIn(['c6L'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => { if (texted) sim.text(); });
}

/* ───────── ch7: potential intensity ───────── */
{
  const cv = $('#c7Cv');
  const st = () => ({ sst: num('c7S'), To: num('c7T'), RH: num('c7R') / 100 });
  const BANDS = [[33, 43, 1], [43, 50, 2], [50, 58, 3], [58, 70, 4], [70, 100, 5]];
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [28, 40, 40, 54], 20, 32, 0, 100);
      BANDS.forEach(([a, b, k]) => { c.fillStyle = `rgba(240,122,109,${0.05 + 0.05 * k})`; c.fillRect(f.L, f.Y(b), f.R - f.L, f.Y(a) - f.Y(b)); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.cat', { v: k }), f.R + 4, (f.Y(a) + f.Y(Math.min(b, 100))) / 2); });
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      xTicks(c, f, [[20, '20'], [22, '22'], [24, '24'], [26, '26'], [28, '28'], [30, '30'], [32, '32']]); yTicks(c, f, [[0, '0'], [20, '20'], [40, '40'], [60, '60'], [80, '80'], [100, '100']]);
      const pts = []; for (let i = 0; i <= 120; i++) { const s = 20 + 12 * i / 120; pts.push([f.X(s), f.Y(Math.min(100, M.potInt(Object.assign({}, P, { sst: s })).V))]); }
      line(c, pts, C.gold, 2.4);
      dot(c, f.X(P.sst), f.Y(Math.min(100, M.potInt(P).V)), 5, C.ink);
    },
    text() {
      const P = st(), r = M.potInt(P);
      const dV = M.potInt(Object.assign({}, P, { sst: P.sst + 0.5 })).V - M.potInt(Object.assign({}, P, { sst: P.sst - 0.5 })).V;
      put('#c7So', t('u.c', { v: fmt(P.sst, 1) })); put('#c7To', t('u.k', { v: fmt(P.To, 0) })); put('#c7Ro', t('u.pct', { v: fmt(P.RH * 100, 0) }));
      put('#c7E', pct(r.eff)); put('#c7Dk', t('u.kjkg', { v: fmt(r.dk / 1000, 1) }));
      put('#c7V', t('u.ms', { v: fmt(r.V, 0) })); put('#c7K', t('u.kmh', { v: fmt(Math.round(r.V * 3.6 / 5) * 5, 0) }));
      const cat = r.cat ? t('u.cat', { v: r.cat }) : t('u.cat0');
      put('#c7Cat', cat);
      putHTML('#c7Say', P.RH >= 0.9 ? t('ch7.say.dry', { v: t('u.ms', { v: fmt(r.V, 0) }) })
        : t('ch7.say.main', { s: t('u.c', { v: fmt(P.sst, 1) }), o: t('u.c', { v: fmt(P.To - 273.15, 0) }), e: pct(r.eff), v: t('u.ms', { v: fmt(r.V, 0) }), c: cat, d: t('u.ms', { v: fmt(dV, 1) }) }));
    }
  });
  onIn(['c7S', 'c7T', 'c7R'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
