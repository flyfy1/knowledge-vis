/* How long food takes to cook: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows tech/home/how-a-heat-pump-moves-heat/app.js. */
(() => {
'use strict';
const M = window.CookingModels;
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
const degC = (x, d) => t('u.c', { v: fmt(x, d || 0) });
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
// a duration in seconds as minutes, or hours when long
const dur = s => !isFinite(s) ? t('u.never') : s < 3600 * 1.5 ? t('u.min', { v: fmt(s / 60, s < 600 ? 1 : 0) }) : t('u.h', { v: fmt(s / 3600, 1) });
const durH = h => h < 1.5 ? t('u.min', { v: fmt(h * 60, 0) }) : t('u.h', { v: fmt(h, h < 10 ? 1 : 0) });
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
// recompute a model only when its inputs change (the solver runs are the page's only real cost)
function memo(fn) { let k = null, v = null; return P => { const key = JSON.stringify(P); if (key !== k) { k = key; v = fn(P); } return v; }; }

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 12); }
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
function hline(c, f, y, color, dash) { line(c, [[f.L, f.Y(y)], [f.R, f.Y(y)]], color, 1, dash || [5, 4]); }
function vline(c, f, x, color, dash) { line(c, [[f.X(x), f.T], [f.X(x), f.B]], color, 1, dash || [5, 4]); }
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
const niceStep = span => { const raw = span / 5, p = Math.pow(10, Math.floor(lg(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
function tTicks(maxS) { // ticks for a time axis in minutes
  const maxM = maxS / 60, st = niceStep(maxM), out = [];
  for (let x = 0; x <= maxM + 1e-9; x += st) out.push([x, fmt(x, st < 1 ? 1 : 0)]);
  return out;
}
const MEDNAME = m => t('ui.med.' + m);

/* ───────── ch1: a slab of meat in a medium ───────── */
{
  const cv = $('#c1Cv'), cv2 = $('#c1Cv2');
  let med, done;
  const st = () => ({ medium: med(), target: M.DONE[done()], thickCm: num('c1L'), T0: num('c1T0') });
  const run = memo(P => {
    const r = M.slabCook(Object.assign({}, P, { bathT: P.target + 0.5 }));
    // replay the run to keep four profiles: at a quarter, half, three quarters and the end of the time
    const tEnd = isFinite(r.time) ? r.time : r.hist[r.hist.length - 1][0];
    const Mx = M.MEDIA[P.medium], R = P.thickCm / 200;
    const B = M.body({ R, T0: P.T0, N: 40 }), dt = M.autoDt(R), prof = [];
    for (const mk of [0.25, 0.5, 0.75, 1].map(f => f * tEnd)) {
      while (B.t < mk - dt / 2) B.step(dt, r.Tinf, Mx.h);
      prof.push(Array.from(B.T));
    }
    return Object.assign(r, { prof, tEnd });
  });
  const sim = reg([cv, cv2], {
    draw() {
      const P = st(), r = run(P), R = P.thickCm / 2;
      { // profile across the thickness
        const { c, w, h } = fit(cv);
        const yhi = 110;
        const f = frame(0, 0, w, h, [30, 14, 40, 42], -R, R, 0, yhi);
        axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
        const xt = []; const sx = R <= 2 ? 0.5 : 1; for (let x = -Math.floor(R / sx) * sx; x <= R + 1e-9; x += sx) xt.push([x, fmt(x, sx < 1 ? 1 : 0)]); xTicks(c, f, xt);
        const yt = []; for (let y = 0; y <= yhi; y += 20) yt.push([y, String(y)]); yTicks(c, f, yt);
        // doneness band and the grey line
        c.fillStyle = rgba(C.red, 0.08); c.fillRect(f.L, f.Y(Math.min(yhi, 100)), f.R - f.L, f.Y(70) - f.Y(Math.min(yhi, 100)));
        hline(c, f, P.target, C.gold); hline(c, f, 70, C.red, [2, 4]);
        const N = r.prof[0].length, dr = R / N;
        r.prof.forEach((T, k) => {
          const pts = [];
          for (let i = N - 1; i >= 0; i--) pts.push([f.X(-(i + 0.5) * dr), f.Y(T[i])]);
          for (let i = 0; i < N; i++) pts.push([f.X((i + 0.5) * dr), f.Y(T[i])]);
          line(c, pts, k === r.prof.length - 1 ? C.gold : rgba(C.cyan, 0.35 + 0.15 * k), k === r.prof.length - 1 ? 2.6 : 1.4);
        });
        const placed = [];
        label(c, t('ch1.cv.target', { v: fmt(P.target, 0) }), f.L + 4, f.Y(P.target) - 10, C.gold, placed, f);
        label(c, t('ch1.cv.grey'), f.R - 4, f.Y(70) - 10, C.red, placed, f, 'right');
      }
      { // centre and surface against time
        const { c, w, h } = fit(cv2);
        const tEnd = r.tEnd, yhi = 110;
        const f = frame(0, 0, w, h, [26, 14, 38, 42], 0, tEnd / 60, 0, yhi);
        axes(c, f, t('ch1.cv2.x'), t('ch1.cv2.y'));
        xTicks(c, f, tTicks(tEnd)); const yt = []; for (let y = 0; y <= yhi; y += 20) yt.push([y, String(y)]); yTicks(c, f, yt);
        hline(c, f, P.target, C.gold);
        const pc = [], ps = [];
        for (const [tt, cc, s] of r.hist) { if (tt > tEnd + 1) break; pc.push([f.X(tt / 60), f.Y(cc)]); ps.push([f.X(tt / 60), f.Y(Math.min(s, yhi))]); }
        line(c, ps, C.red, 1.8); line(c, pc, C.gold, 2.4);
        const placed = [];
        label(c, t('ch1.cv2.s'), f.X(tEnd / 60 * 0.1), f.Y(r.hist[Math.min(r.hist.length - 1, 3)][2]) - 12, C.red, placed, f);
        label(c, t('ch1.cv2.c'), f.R - 4, f.Y(P.target) + 14, C.gold, placed, f, 'right');
      }
    },
    text() {
      const P = st(), r = run(P);
      put('#c1Lo', t('u.cm', { v: fmt(P.thickCm, 1) })); put('#c1T0o', degC(P.T0));
      put('#c1T', dur(r.time)); put('#c1S', degC(r.surface)); put('#c1Bi', fmt(r.Bi, r.Bi < 10 ? 1 : 0)); put('#c1G', pct(r.greyFrac));
      const key = !isFinite(r.time) ? 'never' : r.greyFrac > 0.25 ? 'grey' : 'ok';
      putHTML('#c1Say', t('ch1.say.' + key, { m: MEDNAME(P.medium), t: dur(r.time), g: pct(r.greyFrac), l: t('u.cm', { v: fmt(P.thickCm, 1) }) }));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  med = group(['c1Water', 'c1Steam', 'c1Pan', 'c1Fan', 'c1Oven', 'c1Low', 'c1Bath'], 'm', upd);
  done = group(['c1Rare', 'c1Mr', 'c1Med', 'c1Well'], 'd', upd);
  onIn(['c1L', 'c1T0'], upd);
  langHooks.push(() => sim.text());
}

/* ───────── ch2: time against thickness ───────── */
{
  const cv = $('#c2Cv');
  const MEDS = ['water', 'pan', 'fan', 'oven'], COL = { water: C.cyan, pan: C.red, fan: C.green, oven: C.gold };
  const GRID = [1, 1.5, 2, 3, 4, 6, 8, 10];
  let shape, med;
  const st = () => ({ shape: shape(), medium: med(), L: num('c2L') });
  const curves = memo(S => { const o = {}; for (const m of MEDS) o[m] = GRID.map(L => [L, M.timeMin(m, L, S.shape)]); return o; });
  const pair = memo(P => { const a = M.timeMin(P.medium, P.L, P.shape), b = M.timeMin(P.medium, 2 * P.L, P.shape); return { a, b, e: Math.log(b / a) / Math.LN2 }; });
  const sim = reg(cv, {
    draw() {
      const P = st(), cu = curves({ shape: P.shape }), pr = pair(P), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 46], lg(1), lg(10), lg(0.3), lg(300));
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      xTicks(c, f, [1, 2, 3, 5, 10].map(v => [lg(v), String(v)]));
      yTicks(c, f, [0.3, 1, 3, 10, 30, 100, 300].map(v => [lg(v), fmt(v, v < 1 ? 1 : 0)]));
      // guide slopes through the water curve's first point: ×4 per doubling and ×2 per doubling
      const w0 = cu.water[0][1];
      line(c, [[f.X(0), f.Y(lg(w0))], [f.X(1), f.Y(lg(w0) + 2)]], rgba(C.ink, 0.35), 1, [3, 5]);
      line(c, [[f.X(0), f.Y(lg(w0) - 0.3)], [f.X(1), f.Y(lg(w0) + 0.7)]], rgba(C.ink, 0.25), 1, [1, 5]);
      const placed = [];
      for (const m of MEDS) {
        const pts = cu[m].map(([L, tm]) => [f.X(lg(L)), f.Y(lg(tm))]);
        line(c, pts, COL[m], m === P.medium ? 2.8 : 1.4);
        const last = cu[m][cu[m].length - 1];
        label(c, MEDNAME(m), f.R - 4, f.Y(lg(last[1])), COL[m], placed, f, 'right');
      }
      label(c, t('ch2.cv.sq'), f.X(0.55), f.Y(lg(w0) + 1.1) - 10, rgba(C.ink, 0.6), placed, f, 'right');
      label(c, t('ch2.cv.lin'), f.X(0.75), f.Y(lg(w0) + 0.45) + 12, rgba(C.ink, 0.5), placed, f);
      dot(c, f.X(lg(P.L)), f.Y(lg(pr.a)), 5, COL[P.medium]);
      if (2 * P.L <= 10) dot(c, f.X(lg(2 * P.L)), f.Y(lg(pr.b)), 5, COL[P.medium]);
    },
    text() {
      const P = st(), pr = pair(P), mn = x => t('u.min', { v: fmt(x, x < 10 ? 1 : 0) });
      put('#c2Lo', t('u.cm', { v: fmt(P.L, 1) }));
      put('#c2T1', mn(pr.a)); put('#c2T2', mn(pr.b)); put('#c2R', t('u.x', { v: fmt(pr.b / pr.a, 1) })); put('#c2E', fmt(pr.e, 2));
      const key = pr.e >= 1.8 ? 'sq' : pr.e >= 1.45 ? 'mid' : 'lin';
      putHTML('#c2Say', t('ch2.say.' + key, { m: MEDNAME(P.medium), r: t('u.x', { v: fmt(pr.b / pr.a, 1) }), e: fmt(pr.e, 2) }));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  shape = group(['c2Slab', 'c2Cyl', 'c2Sph'], 's', upd);
  med = group(['c2Water', 'c2Pan', 'c2Fan', 'c2Oven'], 'm', upd);
  onIn(['c2L'], upd);
  langHooks.push(() => sim.text());
}

/* ───────── ch3: an egg ───────── */
{
  const cv = $('#c3Cv');
  let goal;
  const st = () => ({ gram: num('c3M'), T0: num('c3T0'), alt: num('c3A'), goal: goal() });
  const run = memo(P => { const Tw = M.boilAtAltitude(P.alt); return Object.assign(M.egg({ gram: P.gram, T0: P.T0, Tw, goal: P.goal }), { Tw }); });
  const sim = reg(cv, {
    draw() {
      const P = st(), r = run(P), { c, w, h } = fit(cv);
      const tEnd = r.hist[r.hist.length - 1][0];
      const f = frame(0, 0, w, h, [30, 14, 40, 42], 0, tEnd / 60, 0, 100);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      xTicks(c, f, tTicks(tEnd)); const yt = []; for (let y = 0; y <= 100; y += 20) yt.push([y, String(y)]); yTicks(c, f, yt);
      hline(c, f, 62, rgba(C.ink, 0.4), [2, 4]); hline(c, f, 80, rgba(C.ink, 0.4), [2, 4]);
      const G = M.EGG_GOALS[P.goal]; hline(c, f, G.T, C.gold);
      const pw = [], pe = [], pc = [];
      for (const [tt, cc, e, wv] of r.hist) { pw.push([f.X(tt / 60), f.Y(wv)]); pe.push([f.X(tt / 60), f.Y(e)]); pc.push([f.X(tt / 60), f.Y(cc)]); }
      line(c, pw, C.cyan, 1.6); line(c, pe, C.green, 2); line(c, pc, C.gold, 2.4);
      if (isFinite(r.time)) vline(c, f, r.time / 60, C.gold);
      const placed = [];
      label(c, t('ch3.cv.white'), f.X(tEnd / 60 * 0.06), f.Y(r.hist[Math.min(r.hist.length - 1, 12)][3]) - 12, C.cyan, placed, f);
      label(c, t('ch3.cv.edge'), f.X(tEnd / 60 * 0.5), f.Y(r.hist[Math.floor(r.hist.length * 0.5)][2]) - 12, C.green, placed, f);
      label(c, t('ch3.cv.centre'), f.X(tEnd / 60 * 0.62), f.Y(r.hist[Math.floor(r.hist.length * 0.62)][1]) + 14, C.gold, placed, f);
      label(c, t('ch3.cv.l62'), f.R - 4, f.Y(62) + 10, C.mute, placed, f, 'right');
      label(c, t('ch3.cv.l80'), f.R - 4, f.Y(80) - 10, C.mute, placed, f, 'right');
    },
    text() {
      const P = st(), r = run(P);
      put('#c3Mo', t('u.g', { v: fmt(P.gram, 0) })); put('#c3T0o', degC(P.T0)); put('#c3Ao', t('u.m', { v: fmt(P.alt, 0) }));
      put('#c3W', degC(r.Tw, 1)); put('#c3T', dur(r.time)); put('#c3F', r.reach ? dur(r.formula) : t('u.never')); put('#c3R', t('u.cm', { v: fmt(r.R * 100, 2) }));
      const key = isFinite(r.time) ? 'ok' : 'never';
      const GN = { soft: 'ui.soft', jammy: 'ui.jammy', hard: 'ui.hard' };
      putHTML('#c3Say', t('ch3.say.' + key, { g: t(GN[P.goal]), t: dur(r.time), w: degC(r.Tw, 1), T: degC(M.EGG_GOALS[P.goal].T) }));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  goal = group(['c3So', 'c3Ja', 'c3Ha'], 'g', upd);
  onIn(['c3M', 'c3T0', 'c3A'], upd);
  langHooks.push(() => sim.text());
}

/* ───────── ch4: collagen against water ───────── */
{
  const cv = $('#c4Cv');
  const st = () => ({ T: num('c4T') });
  const sim = reg(cv, {
    draw() {
      const P = st(), b = M.braise(P), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 14, 40, 46], lg(0.1), lg(100), 0, 1);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, [0.1, 0.3, 1, 3, 10, 30, 100].map(v => [lg(v), fmt(v, v < 1 ? 1 : 0)]));
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v * 100, 0) + '%']));
      hline(c, f, M.COLL.X, rgba(C.gold, 0.5), [2, 4]);
      const px = [], pw = [];
      for (let k = 0; k <= 240; k++) { const tH = Math.pow(10, -1 + 3 * k / 240); px.push([f.X(lg(tH)), f.Y(M.collagenX(P.T, tH))]); pw.push([f.X(lg(tH)), f.Y(M.waterLoss(P.T, tH))]); }
      line(c, pw, C.cyan, 2); line(c, px, C.gold, 2.6);
      if (b.tender >= 0.1 && b.tender <= 100) { vline(c, f, lg(b.tender), C.gold); dot(c, f.X(lg(b.tender)), f.Y(M.COLL.X), 5, C.gold); dot(c, f.X(lg(b.tender)), f.Y(b.lossAtTender), 5, C.cyan); }
      const placed = [];
      label(c, t('ch4.cv.x90'), f.L + 4, f.Y(M.COLL.X) - 10, C.gold, placed, f);
      label(c, t('ch4.cv.coll'), f.X(lg(0.12)), f.Y(M.collagenX(P.T, 0.12)) - 12, C.gold, placed, f);
      label(c, t('ch4.cv.water'), f.R - 4, f.Y(M.waterLoss(P.T, 100)) + 14, C.cyan, placed, f, 'right');
    },
    text() {
      const P = st(), b = M.braise(P), k95 = M.kColl(95);
      put('#c4To', degC(P.T));
      put('#c4H', durH(b.tender)); put('#c4W', pct(b.lossAtTender)); put('#c4K', t('u.x', { v: fmt(b.k / k95, b.k / k95 < 10 ? 2 : 0) })); put('#c4Q', t('u.x', { v: fmt(b.q10, 1) }));
      const key = P.T >= 100 ? 'fast' : P.T < 72 ? 'slow' : 'dry';
      putHTML('#c4Say', t('ch4.say.' + key, { T: degC(P.T), h: durH(b.tender), w: pct(b.lossAtTender) }));
    }
  });
  onIn(['c4T'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: carry-over while resting ───────── */
{
  const cv = $('#c6Cv');
  let med;
  const st = () => ({ medium: med(), thickCm: num('c6L'), pull: num('c6P') });
  const run = memo(P => M.rest(P));
  const sim = reg(cv, {
    draw() {
      const P = st(), r = run(P), { c, w, h } = fit(cv);
      const tEnd = r.hist[r.hist.length - 1][0];
      const f = frame(0, 0, w, h, [30, 14, 40, 42], 0, tEnd / 60, 0, 110);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      xTicks(c, f, tTicks(tEnd)); const yt = []; for (let y = 0; y <= 100; y += 20) yt.push([y, String(y)]); yTicks(c, f, yt);
      c.fillStyle = rgba(C.cyan, 0.06); c.fillRect(f.X(r.cookTime / 60), f.T, f.R - f.X(r.cookTime / 60), f.B - f.T);
      vline(c, f, r.cookTime / 60, C.mute); hline(c, f, r.pull, rgba(C.gold, 0.6), [2, 4]);
      const pc = [], ps = [];
      for (const [tt, cc, s] of r.hist) { pc.push([f.X(tt / 60), f.Y(cc)]); ps.push([f.X(tt / 60), f.Y(s)]); }
      line(c, ps, C.red, 1.6); line(c, pc, C.gold, 2.6);
      dot(c, f.X((r.cookTime + r.tPeak) / 60), f.Y(r.peak), 5, C.red);
      const placed = [];
      label(c, t('ch6.cv.off'), f.X(r.cookTime / 60) + 6, f.T + 10, C.mute, placed, f);
      label(c, t('ch6.cv.s'), f.X(r.cookTime / 60) - 6, f.Y(95) + 4, C.red, placed, f, 'right');
      label(c, t('ch6.cv.c'), f.X(r.cookTime / 60 * 0.5), f.Y(r.hist[Math.floor(r.hist.length * 0.2)][1]) + 16, C.gold, placed, f, 'center');
    },
    text() {
      const P = st(), r = run(P);
      put('#c6Lo', t('u.cm', { v: fmt(P.thickCm, 1) })); put('#c6Po', degC(P.pull));
      put('#c6C', dur(r.cookTime)); put('#c6Pk', degC(r.peak, 1)); put('#c6R', t('u.k', { v: fmt(r.rise, 1) })); put('#c6Tp', dur(r.tPeak));
      putHTML('#c6Say', t('ch6.say.' + (r.rise < 4 ? 'small' : 'big'), { m: MEDNAME(P.medium), r: t('u.k', { v: fmt(r.rise, 1) }), p: degC(r.peak, 0), t: dur(r.tPeak) }));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  med = group(['c6Pan', 'c6Fan', 'c6Low'], 'm', upd);
  onIn(['c6L', 'c6P'], upd);
  langHooks.push(() => sim.text());
}

/* ───────── ch9: lethality along the centre curve ───────── */
{
  const cv = $('#c9Cv');
  const st = () => ({ bathT: num('c9T'), thickCm: num('c9L') });
  const run = memo(P => M.pasteurise(P));
  const sim = reg(cv, {
    draw() {
      const P = st(), r = run(P), { c, w, h } = fit(cv);
      const tEnd = Math.min(r.hist[r.hist.length - 1][0], 6 * 3600);
      const f = frame(0, 0, w, h, [30, 46, 40, 42], 0, tEnd / 60, 0, 80);
      axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      xTicks(c, f, tTicks(tEnd)); const yt = []; for (let y = 0; y <= 80; y += 20) yt.push([y, String(y)]); yTicks(c, f, yt);
      // right axis: log reductions 0..10 drawn on the same box
      const LMAX = 10, Yl = v => f.B - (f.B - f.T) * Math.min(v, LMAX) / LMAX;
      c.fillStyle = C.green; c.textAlign = 'left'; c.font = FONT;
      for (const v of [0, 7, 10]) c.fillText(String(v), f.R + 6, Yl(v));
      c.textAlign = 'right'; c.fillText(t('ch9.cv.y2'), f.R + 40, f.T - 12);
      line(c, [[f.L, Yl(M.LETH.goal)], [f.R, Yl(M.LETH.goal)]], rgba(C.green, 0.6), 1, [2, 4]);
      hline(c, f, P.bathT, rgba(C.cyan, 0.5));
      const pc = [], pl = [];
      for (const [tt, cc, lo] of r.hist) { if (tt > tEnd) break; pc.push([f.X(tt / 60), f.Y(cc)]); pl.push([f.X(tt / 60), Yl(lo)]); }
      line(c, pc, C.gold, 2.4); line(c, pl, C.green, 2);
      if (isFinite(r.tSafe) && r.tSafe <= tEnd) dot(c, f.X(r.tSafe / 60), Yl(M.LETH.goal), 5, C.green);
      const placed = [];
      label(c, t('ch9.cv.c'), f.X(tEnd / 60 * 0.08), f.Y(pc.length > 6 ? r.hist[6][1] : 20) - 14, C.gold, placed, f);
      label(c, t('ch9.cv.l'), f.R - 4, Yl(M.LETH.goal) - 12, C.green, placed, f, 'right');
    },
    text() {
      const P = st(), r = run(P);
      put('#c9To', degC(P.bathT, 1)); put('#c9Lo', t('u.cm', { v: fmt(P.thickCm, 1) }));
      const D = M.dMin(P.bathT);
      put('#c9D', D < 1 ? t('u.s', { v: fmt(D * 60, 0) }) : t('u.min', { v: fmt(D, 1) }));
      put('#c9H', r.hold < 1 ? t('u.s', { v: fmt(r.hold * 60, 0) }) : dur(r.hold * 60)); put('#c9N', dur(r.tNear)); put('#c9S', dur(r.tSafe));
      const key = P.bathT < 54.5 ? 'low' : r.tSafe > 4 * 3600 ? 'long' : 'ok';
      putHTML('#c9Say', t('ch9.say.' + key, { T: degC(P.bathT, 1), s: dur(r.tSafe), n: dur(r.tNear) }));
    }
  });
  onIn(['c9T', 'c9L'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
