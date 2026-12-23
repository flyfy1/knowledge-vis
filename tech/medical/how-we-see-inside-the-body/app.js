/* How we see inside the body: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows tech/home/how-a-heat-pump-moves-heat/app.js. */
(() => {
'use strict';
const M = window.ImagingModels;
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
// a percentage with as many decimals as a small number needs
function pctA(x) {
  const p = x * 100;
  if (p >= 10) return t('u.pct', { v: fmt(p, 0) });
  if (p >= 1) return t('u.pct', { v: fmt(p, 1) });
  if (p >= 0.01) return t('u.pct', { v: fmt(p, p >= 0.1 ? 2 : 3) });
  return t('u.pct', { v: '< 0.01' });
}
const msv = v => t('u.msv', { v: fmt(v, v === 0 ? 0 : v < 0.1 ? 3 : v < 1 ? 2 : 1) });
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
// one line, or as many as the width needs: broken at spaces and brackets, else between characters
function wrapped(c, s, right, y, maxW) {
  const parts = s.split(/(?<= )|(?=（)/).flatMap(p => c.measureText(p.trim()).width > maxW ? [...p] : [p]), rows = [''];
  for (const p of parts) { const n = rows.length - 1; if (rows[n] && c.measureText((rows[n] + p).trim()).width > maxW) rows.push(p); else rows[n] += p; }
  c.textAlign = 'right'; rows.forEach((r, i) => c.fillText(r.trim(), right, y + (i - (rows.length - 1) / 2) * 14));
}
const lg = Math.log10;

/* ───────── ch1: X-ray attenuation through three paths ───────── */
{
  const cv = $('#c1Cv');
  const st = () => { const body = num('c1D'); return { E: num('c1E'), body, bone: Math.min(num('c1B'), body), lung: Math.min(10, body * 0.6) }; };
  const sim = reg(cv, {
    draw() {
      const P = st(), r = M.xray(P), { c, w, h } = fit(cv);
      const film = Math.min(84, w * 0.2), ymin = Math.max(-8, Math.floor(lg(Math.min(r.soft, r.bone)) - 0.3));
      const f = frame(0, 0, w - film - 10, h, [30, 10, 40, 48], 0, P.body, ymin, 0);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      const xt = []; const step = P.body > 20 ? 5 : P.body > 8 ? 2 : 1; for (let x = 0; x <= P.body + 1e-9; x += step) xt.push([x, fmt(x, 0)]); xTicks(c, f, xt);
      const yt = []; for (let y = ymin; y <= 0; y++) yt.push([y, y === 0 ? '1' : '10^' + y]); yTicks(c, f, yt);
      const paths = [['soft', C.ink], ['bone', C.gold], ['lung', C.cyan]];
      for (const [p, col] of paths) { const pts = []; for (let i = 0; i <= 200; i++) { const x = P.body * i / 200; pts.push([f.X(x), f.Y(Math.max(ymin, lg(r.at(p, x))))]); } line(c, pts, col, p === 'soft' ? 1.8 : 2.4); }
      const placed = [];
      label(c, t('ch1.cv.soft'), f.R - 4, f.Y(lg(r.soft)) - 12, C.ink, placed, f, 'right');
      label(c, t('ch1.cv.bone'), f.R - 4, f.Y(Math.max(ymin, lg(r.bone))) + 12, C.gold, placed, f, 'right');
      label(c, t('ch1.cv.lung'), f.R - 4, f.Y(lg(r.lung)) - 12, C.cyan, placed, f, 'right');
      // the detector, displayed with a window centred on the soft-tissue exposure (as a reading screen does):
      // more photons → darker; a factor of 10 in exposure moves the grey by 1.5 of the full range
      const fx = w - film, sh = (f.B - f.T) / 3 - 6;
      c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch1.cv.film'), fx + film / 2, f.T - 10);
      [[r.soft, C.ink], [r.bone, C.gold], [r.lung, C.cyan]].forEach(([v, col], i) => {
        const dark = Math.max(0, Math.min(1, 0.5 + 1.5 * (lg(v) - lg(r.soft)))), g = Math.round(235 - 225 * dark);
        const y = f.T + i * (sh + 9);
        c.fillStyle = `rgb(${g},${g},${Math.max(0, g - 6)})`; c.fillRect(fx, y, film, sh);
        c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(fx + 1, y + 1, film - 2, sh - 2);
      });
    },
    text() {
      const P = st(), r = M.xray(P);
      put('#c1Eo', t('u.kev', { v: fmt(P.E, 0) })); put('#c1Do', t('u.cm', { v: fmt(P.body, 1) })); put('#c1Bo', t('u.cm', { v: fmt(num('c1B'), 1) }));
      put('#c1Rs', pctA(r.soft)); put('#c1Rb', pctA(r.bone)); put('#c1Rc', pctA(r.boneContrast)); put('#c1Rl', t('u.x', { v: fmt(r.lungRatio, 1) }));
      put('#c1Rh', t('u.cm', { v: fmt(r.hvl, 1) }));
      const k = P.E < 35 ? 'low' : P.E > 100 ? 'high' : 'mid';
      putHTML('#c1Say', t('ch1.say.' + k, { e: t('u.kev', { v: fmt(P.E, 0) }), c: pctA(r.boneContrast), s: pctA(r.soft) }));
    }
  });
  onIn(['c1E', 'c1D', 'c1B'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: CT reconstruction ───────── */
{
  const KS = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 45, 60, 90, 180];
  const cvP = $('#c2Ph'), cvS = $('#c2Sg'), cvI = $('#c2Im');
  const cache = new Map();
  const rec = (K, f) => { const key = K + '|' + f; if (!cache.has(key)) cache.set(key, M.ctRecon({ K, filter: f })); return cache.get(key); };
  let filt;
  const st = () => ({ K: KS[num('c2K')], f: filt() === '1' });
  const LO = 0, HI = 0.45;   // display window: the skull saturates, the brain's small contrasts show
  function paint(cv, n, val) {
    if (cv.width !== n || cv.height !== n) { cv.width = n; cv.height = n; }
    const c = cv.getContext('2d'), im = c.createImageData(n, n);
    for (let i = 0; i < n * n; i++) { const g = Math.round(255 * Math.max(0, Math.min(1, val(i)))); im.data[4 * i] = g; im.data[4 * i + 1] = g; im.data[4 * i + 2] = g; im.data[4 * i + 3] = 255; }
    c.putImageData(im, 0, 0);
  }
  const sim = reg([cvP, cvS, cvI], {
    draw() {
      const P = st(), r = rec(P.K, P.f), n = M.CT.n, g = r.g;
      paint(cvP, n, i => (r.truth[i] - LO) / (HI - LO));
      let mx = 0; for (const row of r.sino) for (const v of row) mx = Math.max(mx, v);
      const sn = g.nd; paint(cvS, sn, i => { const y = Math.floor(i / sn), x = i % sn, k = Math.min(P.K - 1, Math.floor(y * P.K / sn)); return r.sino[k][x] / mx; });
      const k = r.scale; paint(cvI, n, i => (k * r.img[i] - LO) / (HI - LO));
    },
    text() {
      const P = st(), a = rec(P.K, P.f), b = rec(P.K, !P.f);
      const ks = t('u.k', { v: String(P.K) });
      put('#c2Ko', ks); put('#c2Rk', ks); put('#c2Rr', fmt(a.rms, 2)); put('#c2Rx', fmt(b.rms, 2));
      const key = !P.f ? 'bp' : a.rms > b.rms ? 'few' : 'fbp';
      putHTML('#c2Say', t('ch2.say.' + key, { k: ks, e: fmt(a.rms, 2), o: fmt(b.rms, 2) }));
    }
  });
  filt = group(['c2Bp', 'c2Fbp'], 'f', () => { sim.text(); sim.dirty = true; });
  onIn(['c2K'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: an ultrasound A-line ───────── */
{
  const cv = $('#c3Cv');
  let organ, back;
  const st = () => ({ fat: num('c3F'), d2: num('c3D'), f: num('c3Q'), organ: organ(), back: back() });
  const TCOL = { fat: '#4a4128', liver: '#4a2c2c', muscle: '#4a2636', bone: '#cfc9bb', cyst: '#16303a', air: '#0f1219' };
  const sim = reg(cv, {
    draw() {
      const P = st(), r = M.echo(P), { c, w, h } = fit(cv);
      const last = r.echoes[r.echoes.length - 1], tmax = Math.max(60, last.t * 1.35 + 10);
      // top band: the layers at the times their far boundaries echo
      const bandH = Math.min(70, h * 0.2), f = frame(0, bandH + 8, w, h - bandH - 8, [24, 14, 48, 48], 0, tmax, -90, 0);
      const X = f.X; let t0 = 0;
      const layers = [['fat', r.echoes[0].t], [P.organ, last.t], [P.back, tmax]];
      for (const [k, t1] of layers) { c.fillStyle = TCOL[k]; c.fillRect(X(t0), 8, Math.max(1, X(Math.min(t1, tmax)) - X(t0)), bandH - 8); t0 = t1; }
      c.fillStyle = C.ink; c.textAlign = 'left';
      let tt = 0; for (const [k, t1] of layers) { const s = t('ui.tis.' + k), wTxt = c.measureText(s).width; if (X(Math.min(t1, tmax)) - X(tt) > wTxt + 8) { c.fillStyle = k === 'bone' ? '#0c0e13' : C.ink; c.fillText(s, X(tt) + 4, 8 + (bandH - 8) / 2); } tt = t1; }
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const xt = []; const st5 = tmax > 150 ? 50 : tmax > 60 ? 20 : 10; for (let x = 0; x <= tmax; x += st5) xt.push([x, fmt(x, 0)]); xTicks(c, f, xt);
      yTicks(c, f, [0, -20, -40, -60, -80].map(v => [v, fmt(v, 0)]));
      // depth scale the machine shows (1540 m/s), drawn under the time ticks
      c.fillStyle = C.mute; c.textAlign = 'center'; const xEnd = f.R - c.measureText(t('ch3.cv.x')).width - 14; // clear of the axis name
      for (let d = 0; ; d += 2) { const tt2 = 2 * d / 100 / M.C0 * 1e6; if (tt2 > tmax) break; const px = X(tt2); if (px > f.L + 10 && px < xEnd) c.fillText(fmt(d, 0), px, f.B + 26); }
      c.textAlign = 'left'; c.fillText(t('ch3.cv.depth'), f.L, f.B + 40);
      // echoes: narrow pulses whose height is the level in dB; reverberations behind a gas interface
      const spikes = r.echoes.map(e => [e.t, e.level]);
      if (P.back === 'air') for (let m = 2; m <= 4; m++) spikes.push([last.t * m, last.level * m]);
      const width = Math.max(tmax / 160, 1.5 / P.f);
      const pts = [];
      for (let i = 0; i <= 600; i++) { const x = tmax * i / 600; let v = -90; for (const [tt3, lv] of spikes) { const a = Math.exp(-(((x - tt3) / width) ** 2)); if (a > 0.01) v = Math.max(v, Math.max(-90, lv) + 20 * Math.log10(a + 1e-9) / 4); } pts.push([X(x), f.Y(Math.max(-90, v))]); }
      line(c, pts, C.cyan, 2);
      const placed = [];
      r.echoes.forEach((e, i) => label(c, (i + 1) + '', X(e.t) + 6, f.Y(Math.max(-88, e.level)) - 8, C.gold, placed, f));
    },
    text() {
      const P = st(), r = M.echo(P), e1 = r.echoes[0], e2 = r.echoes[1];
      put('#c3Fo', t('u.cm', { v: fmt(P.fat, 1) })); put('#c3Do', t('u.cm', { v: fmt(P.d2, 1) })); put('#c3Qo', t('u.mhz', { v: fmt(P.f, 1) }));
      put('#c3T1', t('u.us', { v: fmt(e1.t, 1) })); put('#c3T2', t('u.us', { v: fmt(e2.t, 1) }));
      const dz = (e2.shownDepth - e2.trueDepth) * 10; put('#c3Dz', t('u.mm', { v: (dz > 0 ? '+' : '') + fmt(dz, 1) }));
      put('#c3Lv', t('u.db', { v: fmt(e2.level, 0) })); put('#c3Pr', t('u.ps', { v: fmt(r.maxPRF, 0) }));
      const key = P.back === 'air' ? 'air' : e2.dB > 60 ? 'deep' : 'ok';
      putHTML('#c3Say', t('ch3.say.' + key, { d: t('u.cm', { v: fmt(e2.trueDepth, 1) }), t: t('u.us', { v: fmt(e2.t, 0) }), l: t('u.db', { v: fmt(e2.level, 0) }),
        r: pctA(M.reflect(P.organ, 'air')), f: t('u.mhz', { v: fmt(P.f, 1) }), a: t('u.db', { v: fmt(e2.dB, 0) }) }));
    }
  });
  organ = group(['c3Ol', 'c3Om'], 'o', () => { sim.text(); sim.dirty = true; });
  back = group(['c3Bb', 'c3Bc', 'c3Ba'], 'b', () => { sim.text(); sim.dirty = true; });
  onIn(['c3F', 'c3D', 'c3Q'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch5: T1 recovery and T2 decay for four tissues ───────── */
{
  const cv = $('#c5Cv');
  let bsel;
  const KEYS = ['wm', 'gm', 'csf', 'fat'], COL = { wm: C.ink, gm: C.violet, csf: C.cyan, fat: C.gold };
  const st = () => ({ TR: num('c5TR'), TE: num('c5TE'), B: Number(bsel()) });
  function kind(TR, TE) { if (TR <= 800 && TE <= 30) return 't1'; if (TR >= 2000 && TE >= 70) return 't2'; if (TR >= 2000 && TE <= 30) return 'pd'; return 'mix'; }
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const narrow = w < 520, gap = 16;
      const wl = narrow ? w : (w - gap) * 0.55, hl = narrow ? (h - gap) / 2 : h;
      const fL = frame(0, 0, wl, hl, [30, 12, 40, 44], 0, 5000, 0, 1);
      const fR = narrow ? frame(0, hl + gap, w, hl, [30, 12, 40, 44], 0, 200, 0, 1) : frame(wl + gap, 0, w - wl - gap, h, [30, 12, 40, 44], 0, 200, 0, 1);
      for (const [f, lab] of [[fL, t('ch5.cv.t1')], [fR, t('ch5.cv.t2')]]) { axes(c, f, t('ch5.cv.ms'), lab); yTicks(c, f, [0, 0.5, 1].map(v => [v, fmt(v, 1)])); }
      xTicks(c, fL, [0, 1000, 2000, 3000, 4000, 5000].map(v => [v, fmt(v, 0)]));
      xTicks(c, fR, [0, 50, 100, 150, 200].map(v => [v, fmt(v, 0)]));
      line(c, [[fL.X(P.TR), fL.T], [fL.X(P.TR), fL.B]], C.mute, 1, [5, 4]);
      line(c, [[fR.X(P.TE), fR.T], [fR.X(P.TE), fR.B]], C.mute, 1, [5, 4]);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.tr'), Math.min(fL.X(P.TR) + 4, fL.R - 24), fL.T + 8); c.fillText(t('ch5.cv.te'), Math.min(fR.X(P.TE) + 4, fR.R - 24), fR.T + 8);
      for (const k of KEYS) {
        const a = [], b = [], m0 = M.mz(k, P.TR);
        for (let i = 0; i <= 200; i++) { const x = 5000 * i / 200; a.push([fL.X(x), fL.Y(M.mz(k, x))]); const y = 200 * i / 200; b.push([fR.X(y), fR.Y(M.mxy(k, y, m0))]); }
        line(c, a, COL[k], 2); line(c, b, COL[k], 2);
        dot(c, fL.X(P.TR), fL.Y(m0), 4, COL[k]); dot(c, fR.X(P.TE), fR.Y(M.signal(k, P.TR, P.TE)), 5, COL[k]);
      }
      const placed = [{ x: Math.min(fL.X(P.TR) + 4, fL.R - 24), y: fL.T + 8, w: c.measureText(t('ch5.cv.tr')).width, h: 14 }];
      for (const k of KEYS) label(c, t('ui.rx.' + k), fL.X(4950), fL.Y(M.mz(k, 4950)) - 10, COL[k], placed, fL, 'right');
    },
    text() {
      const P = st(), W = M.weighting(P.TR, P.TE);
      put('#c5TRo', t('u.ms', { v: fmt(P.TR, 0) })); put('#c5TEo', t('u.ms', { v: fmt(P.TE, 0) }));
      put('#c5F', t('u.mhz', { v: fmt(M.larmor(P.B), 1) })); put('#c5X', t('u.ppm', { v: fmt(M.excess(P.B) * 1e6, P.B < 1 ? 2 : 1) }));
      for (const k of KEYS) put('#c5S' + k, fmt(W.s[k], 2));
      putHTML('#c5Say', t('ch5.say.' + kind(P.TR, P.TE), { tr: t('u.ms', { v: fmt(P.TR, 0) }), te: t('u.ms', { v: fmt(P.TE, 0) }), b: t('ui.rx.' + W.brightest), d: t('ui.rx.' + W.darkest) }));
    }
  });
  bsel = group(['c5Bl', 'c5B15', 'c5B3'], 'b', () => { sim.text(); sim.dirty = true; });
  onIn(['c5TR', 'c5TE'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: 1-D k-space ───────── */
{
  const cv = $('#c6Cv');
  let mode;
  const st = () => ({ K: num('c6K'), mode: mode() });
  const sim = reg(cv, {
    draw() {
      const P = st(), r = M.kspace(P), N = M.KS.N, { c, w, h } = fit(cv);
      const fk = frame(0, 0, w, h * 0.42, [26, 12, 30, 40], -N / 2 - 1, N / 2 + 1, -2, 2.4);
      const fi = frame(0, h * 0.42, w, h * 0.58, [26, 12, 40, 40], 0, N, -0.25, 1.15);
      axes(c, fk, t('ch6.cv.k'), null); axes(c, fi, t('ch6.cv.img'), null);
      xTicks(c, fk, [[-N / 2, String(-N / 2)], [0, '0'], [N / 2, String(N / 2)]]);
      for (let k = 0; k < N; k++) {
        const j = M.kIndex(k, N), mag = Math.hypot(r.F.re[k], r.F.im[k]), y = Math.max(-2, lg(mag + 1e-9));
        c.strokeStyle = r.m[k] ? C.gold : C.dimfill; c.lineWidth = Math.max(1, (fk.R - fk.L) / N - 1);
        c.beginPath(); c.moveTo(fk.X(j), fk.Y(-2)); c.lineTo(fk.X(j), fk.Y(y)); c.stroke();
      }
      yTicks(c, fi, [[0, '0'], [0.5, '0.5'], [1, '1']]);
      const ptsX = [], ptsY = [];
      for (let i = 0; i < N; i++) { ptsX.push([fi.X(i), fi.Y(r.x[i])], [fi.X(i + 1), fi.Y(r.x[i])]); ptsY.push([fi.X(i + 0.5), fi.Y(Math.max(-0.25, Math.min(1.15, r.y[i])))]); }
      line(c, ptsX, C.mute, 1.4); line(c, ptsY, C.gold, 2);
    },
    text() {
      const P = st(), r = M.kspace(P);
      put('#c6Ko', t('u.lines', { v: String(P.K) }));
      put('#c6Kp', t('u.lines', { v: String(r.kept) })); put('#c6Px', t('u.mm', { v: fmt(r.pixel, 1) })); put('#c6Tm', pctA(r.timeShare)); put('#c6Er', fmt(r.rms, 2));
      putHTML('#c6Say', t('ch6.say.' + P.mode, { k: t('u.lines', { v: String(r.kept) }), p: t('u.mm', { v: fmt(r.pixel, 1) }) }));
    }
  });
  mode = group(['c6Mc', 'c6Me', 'c6Ms'], 'm', () => { sim.text(); sim.dirty = true; });
  onIn(['c6K'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch9: a year of dose ───────── */
{
  const cv = $('#c9Cv');
  const basket = ['chestCT'];
  const st = () => ({ bg: num('c9G'), hours: num('c9H'), exams: basket.slice() });
  const sim = reg(cv, {
    draw() {
      const P = st(), y = M.year(P), { c, w, h } = fit(cv);
      const refs = [['ch9.cv.dental', M.EXAMS.dental, C.mute], ['ch9.cv.chest', M.EXAMS.chest, C.mute], ['ch9.cv.flight', 13 * M.FLIGHT, C.cyan],
        ['ch9.cv.bg', P.bg, C.green], ['ch9.cv.ct', M.EXAMS.chestCT, C.red], ['ch9.cv.pet', M.EXAMS.pet, C.red], ['ch9.cv.worker', 20, C.violet]];
      const labW = Math.min(190, w * 0.4);
      const f = frame(labW, 0, w - labW, h, [16, 16, 44, 8], -3, 2, 0, refs.length + 1.6);
      axes(c, f, t('ch9.cv.x'), null);
      xTicks(c, f, [-3, -2, -1, 0, 1, 2].map(v => [v, v < 0 ? fmt(Math.pow(10, v), -v) : fmt(Math.pow(10, v), 0)]));
      for (let v = -3; v <= 2; v++) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.X(v), f.T); c.lineTo(f.X(v), f.B); c.stroke(); }
      const rowY = i => f.Y(refs.length + 1.6 - 0.8 - i);
      c.textAlign = 'right';
      refs.forEach(([k, v, col], i) => {
        const yy = rowY(i);
        c.fillStyle = C.mute; wrapped(c, t(k), labW - 6, yy, labW - 10);
        dot(c, f.X(Math.max(-3, lg(v))), yy, 5, col);
      });
      // you: total as a bar, the medical part in red at its right end
      const yy = rowY(refs.length) + 6, bh = 16, xt = f.X(Math.min(2, Math.max(-3, lg(y.total))));
      c.fillStyle = C.ink; wrapped(c, t('ch9.cv.you'), labW - 6, yy, labW - 10);
      c.fillStyle = 'rgba(233,185,73,.85)'; c.fillRect(f.L, yy - bh / 2, xt - f.L, bh);
      if (y.medical > 0) { const xm = f.X(Math.max(-3, lg(Math.max(1e-3, y.total - y.medical)))); c.fillStyle = C.red; c.fillRect(xm, yy - bh / 2, xt - xm, bh); }
    },
    text() {
      const P = st(), y = M.year(P);
      put('#c9Go', t('u.msvy', { v: fmt(P.bg, 1) })); put('#c9Ho', t('u.hy', { v: fmt(P.hours, 0) }));
      put('#c9Tot', msv(y.total)); put('#c9Med', msv(y.medical));
      put('#c9Days', t('u.d', { v: fmt(y.medDays, y.medDays < 10 ? 1 : 0) })); put('#c9Fh', t('u.h', { v: fmt(M.flightHours(y.medical), 0) }));
      const ratio = y.medical / P.bg, key = ratio < 0.1 ? 'low' : ratio < 1.5 ? 'mid' : 'high';
      putHTML('#c9Say', t('ch9.say.' + key, { t: msv(y.total), m: msv(y.medical), d: t('u.d', { v: fmt(y.medDays, y.medDays < 10 ? 1 : 0) }) }));
    }
  });
  $$('#lab6 [data-x]').forEach(b => b.addEventListener('click', () => { basket.push(b.dataset.x); sim.text(); sim.dirty = true; }));
  document.getElementById('c9Clr').addEventListener('click', () => { basket.length = 0; sim.text(); sim.dirty = true; });
  onIn(['c9G', 'c9H'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
