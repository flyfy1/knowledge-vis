/* What colour is: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows engineering/structures/why-bridges-stand/app.js. */
(() => {
'use strict';
const M = window.ColourModels;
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
const nm = (x, d) => t('u.nm', { v: fmt(x, d || 0) });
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
  return { c, w: r.width, h: r.height, d };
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
const setVal = (id, v) => { document.getElementById(id).value = v; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
function group(ids, init, fn) {
  let cur = init;
  const set = v => { cur = v; ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === v))); fn(v); };
  ids.forEach(([id, val]) => document.getElementById(id).addEventListener('click', () => set(val)));
  ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === init)));
  return { get: () => cur, set, mark: v => { cur = v; ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === v))); } };
}

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0), ix: px => x0 + (px - L) / (R - L) * (x1 - x0), iy: py => y0 + (B - py) / (B - T) * (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 12); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function tag(c, s, x, y, color, align) { c.font = FONT; c.fillStyle = color; c.textAlign = align || 'left'; c.fillText(s, x, y); }
const rgbS = v => `rgb(${v[0]},${v[1]},${v[2]})`;
const SPEC = {}; const specCol = l => { const k = Math.round(l); return SPEC[k] || (SPEC[k] = rgbS(M.spectral(Math.min(700, Math.max(400, k))))); };
function swatch(c, x, y, w, h, col, lab) {
  c.fillStyle = col; c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, 6) : c.rect(x, y, w, h); c.fill(); c.stroke();
  if (lab) tag(c, lab, x + w / 2, y + h + 12, C.mute, 'center');
}
/* fill under a curve with the spectral colours, column by column */
function specFill(c, f, l0, l1, val, alpha) {
  c.globalAlpha = alpha == null ? 0.85 : alpha;
  for (let l = l0; l < l1; l += 2) { const v = val(l + 1); if (v <= 0) continue; const x0 = f.X(l), x1 = f.X(l + 2); c.fillStyle = specCol(l + 1); c.fillRect(x0, f.Y(Math.min(v, f.y1)), x1 - x0 + 0.6, f.B - f.Y(Math.min(v, f.y1))); }
  c.globalAlpha = 1;
}

/* the chromaticity diagram, coloured inside, cached per canvas size */
function xyFrame(w, h, m) {
  const aw = w - m[1] - m[3], ah = h - m[0] - m[2], k = Math.min(aw / 0.8, ah / 0.9);
  const L = m[3] + (aw - 0.8 * k) / 2, B = m[0] + ah - (ah - 0.9 * k) / 2;
  return { L, R: L + 0.8 * k, T: B - 0.9 * k, B, x0: 0, x1: 0.8, y0: 0, y1: 0.9, X: x => L + x * k, Y: y => B - y * k, ix: px => (px - L) / k, iy: py => (B - py) / k, k };
}
function hullContains(p) { const H = M.HULL; let ins = false; for (let i = 0, j = H.length - 1; i < H.length; j = i++) { const a = H[i], b = H[j]; if (((a[1] > p[1]) !== (b[1] > p[1])) && (p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0])) ins = !ins; } return ins; }
function diagramImage(cv, f, d) {
  const key = [Math.round(f.L * d), Math.round(f.B * d), Math.round(f.k * d)].join(',');
  if (cv.__img && cv.__imgKey === key) return cv.__img;
  const W = Math.ceil(0.8 * f.k * d), H = Math.ceil(0.9 * f.k * d), off = document.createElement('canvas'); off.width = W; off.height = H;
  const oc = off.getContext('2d'), im = oc.createImageData(W, H), Mi = M.SRGB_MI;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = i / (f.k * d), y = 0.9 - j / (f.k * d); if (y <= 0.002 || !hullContains([x, y])) continue;
    const X = x / y, Z = (1 - x - y) / y; let v = [Mi[0][0] * X + Mi[0][1] + Mi[0][2] * Z, Mi[1][0] * X + Mi[1][1] + Mi[1][2] * Z, Mi[2][0] * X + Mi[2][1] + Mi[2][2] * Z];
    const mn = Math.min(...v); if (mn < 0) v = v.map(q => q - mn); const mx = Math.max(...v); v = v.map(q => q / mx);
    const o = (j * W + i) * 4; im.data[o] = 255 * M.srgbEncode(v[0]) * 0.62; im.data[o + 1] = 255 * M.srgbEncode(v[1]) * 0.62; im.data[o + 2] = 255 * M.srgbEncode(v[2]) * 0.62; im.data[o + 3] = 255;
  }
  oc.putImageData(im, 0, 0); cv.__img = off; cv.__imgKey = key; return off;
}
function drawDiagram(cv, c, f, d) {
  c.drawImage(diagramImage(cv, f, d), f.L, f.T, 0.8 * f.k, 0.9 * f.k);
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center';
  for (const x of [0, 0.2, 0.4, 0.6, 0.8]) c.fillText(fmt(x, 1), f.X(x), f.B + 12);
  c.textAlign = 'right'; for (const y of [0.2, 0.4, 0.6, 0.8]) c.fillText(fmt(y, 1), f.L - 4, f.Y(y));
  tag(c, 'x', f.R, f.B + 26, C.mute, 'right'); tag(c, 'y', f.L + 6, f.T + 4, C.mute);
  line(c, M.LOCUS.map(p => [f.X(p.x), f.Y(p.y)]), C.ink, 1.4);
  const a = M.LOCUS[0], b = M.LOCUS[M.LOCUS.length - 1];
  line(c, [[f.X(a.x), f.Y(a.y)], [f.X(b.x), f.Y(b.y)]], C.violet, 1.4, [5, 4]);
  for (const l of [460, 480, 500, 520, 540, 560, 580, 600, 620]) {
    const p = M.locusXY(l), dx = p[0] - M.E_XY[0], dy = p[1] - M.E_XY[1], n = Math.hypot(dx, dy) || 1;
    const ox = dx / n * 14, oy = -dy / n * 14, px = f.X(p[0]) + ox, py = f.Y(p[1]) + oy;
    dot(c, f.X(p[0]), f.Y(p[1]), 2, C.ink); tag(c, String(l), px, py, C.mute, ox < -2 ? 'right' : ox > 2 ? 'left' : 'center');
  }
}

/* ───────── ch1: paint a spectrum ───────── */
{
  const cv = $('#c1Cv');
  let bins = new Array(M.PAINT_N).fill(0), spec = null, cones = 3;
  const w580 = M.matchWeights(M.mono(580));
  const presets = {
    mono: () => M.GRID.map(M.mono(580)),
    twin: () => M.addSpec([w580[0], M.band(M.PRIM.r, M.PRIM.sig)], [w580[1], M.band(M.PRIM.g, M.PRIM.sig)], [w580[2], M.band(M.PRIM.b, M.PRIM.sig)]),
    mag: () => M.MAGENTA()
  };
  const current = () => spec || M.paintSpec(bins);
  let lay = null;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), narrow = w < 520;
      const sw = narrow ? 0 : 96;
      const f = frame(0, 0, w - sw, h, [26, 12, 40, 40], 380, 720, 0, 1.08);
      lay = f;
      axes(c, f, t('ch1.cv.x'), '');
      xTicks(c, f, [[400, '400'], [450, '450'], [500, '500'], [550, '550'], [600, '600'], [650, '650'], [700, '700']]);
      const s = current();
      if (spec) specFill(c, f, 380, 720, l => { const i = Math.round((l - 380) / 5); return s[Math.max(0, Math.min(s.length - 1, i))]; });
      else for (let k = 0; k < M.PAINT_N; k++) { const l = M.PAINT.from + k * M.PAINT.step, v = bins[k]; if (v <= 0) continue; c.globalAlpha = 0.85; c.fillStyle = specCol(l); c.fillRect(f.X(l - 10) + 1, f.Y(v), f.X(l + 10) - f.X(l - 10) - 2, f.B - f.Y(v)); c.globalAlpha = 1; }
      const cc = [C.red, C.green, C.violet];
      for (let k = 0; k < 3; k++) { if (k === 0 && cones === 2) continue; const pts = []; for (let l = 390; l <= 720; l += 2) pts.push([f.X(l), f.Y(M.lmsBar(l)[k])]); line(c, pts, cc[k], 1.6); }
      const pk = M.conePeaks();
      ['L', 'M', 'S'].forEach((n, k) => { if (k === 0 && cones === 2) return; tag(c, n, f.X(pk[k]), f.Y(1) - 10, cc[k], 'center'); });
      if (!spec && bins.every(v => v === 0)) tag(c, t('ch1.cv.paint'), (f.L + f.R) / 2, (f.T + f.B) / 2, C.mute, 'center');
      const X = M.toXYZ(s), Y = X[1] / M.E_XYZ[1];
      const col = Y > 1e-9 ? rgbS(M.toDisplay(X, Math.min(60, 0.75 / Y))) : '#000';
      if (narrow) swatch(c, f.R - 46, f.T + 4, 40, 28, col);
      else swatch(c, w - sw + 12, f.T + 20, sw - 24, 70, col, t('ch1.cv.sw'));
    },
    text() {
      const s = current(), v = M.lms100(s), tot = v[0] + v[1] + v[2];
      put('#c1L', cones === 2 ? t('u.dash') : fmt(v[0], 1)); put('#c1M', fmt(v[1], 1)); put('#c1S', fmt(v[2], 1));
      if (tot < 1e-6) { put('#c1W', t('u.dash')); putHTML('#c1Say', t('ch1.say.empty')); return; }
      const wv = cones === 2 ? M.matchWeights(s, null, [1, 2]) : M.matchWeights(s);
      const fw = x => fmt(x, Math.abs(x) < 0.01 ? 3 : 2);
      put('#c1W', cones === 2 ? `— · ${fw(wv[1])} · ${fw(wv[2])}` : wv.map(fw).join(' · '));
      const vars = { l: fmt(v[0], 1), m: fmt(v[1], 1), s: fmt(v[2], 1) };
      const big = Math.max(...wv.map(Math.abs));
      putHTML('#c1Say', cones === 2 ? t('ch1.say.prot', vars) : pre && pre.get() === 'twin' ? t('ch1.say.twin', vars) : wv.some(x => x < -0.01 * big) ? t('ch1.say.neg', vars) : t('ch1.say.ok', vars));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  const pre = group([['c1Mono', 'mono'], ['c1Twin', 'twin'], ['c1Mag', 'mag'], ['c1Flat', 'flat'], ['c1Clr', 'clear']], 'mono', v => {
    if (presets[v]) spec = presets[v](); else { spec = null; bins = new Array(M.PAINT_N).fill(v === 'flat' ? 1 : 0); }
    upd();
  });
  group([['c1N3', 3], ['c1N2', 2]], 3, v => { cones = v; upd(); });
  spec = presets.mono();
  let painting = false;
  const paintAt = e => {
    if (!lay) return; const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const l = lay.ix(x), k = Math.round((l - M.PAINT.from) / M.PAINT.step); if (k < 0 || k >= M.PAINT_N) return;
    if (spec) { bins = new Array(M.PAINT_N).fill(0); spec = null; pre.mark(null); }
    bins[k] = Math.max(0, Math.min(1, lay.iy(y))); upd();
  };
  // Phones: the canvas is touch-action:pan-y, so a vertical swipe scrolls the page (the browser sends pointercancel) and
  // a tap or a sideways drag paints. A touch paints only once it moves or lifts, so a scroll never wipes the preset.
  let pending = null;
  cv.addEventListener('pointerdown', e => {
    painting = true; try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    if (e.pointerType === 'touch') pending = { clientX: e.clientX, clientY: e.clientY }; else paintAt(e);
  });
  cv.addEventListener('pointermove', e => {
    if (!painting) return;
    if (pending) { // a touch starts painting only once it is clearly sideways; a vertical start is left to the scroll
      const dx = Math.abs(e.clientX - pending.clientX), dy = Math.abs(e.clientY - pending.clientY);
      if (dx < 8 || dx < dy) return; pending = null;
    }
    paintAt(e);
  });
  cv.addEventListener('pointerup', () => { if (painting && pending) paintAt(pending); painting = false; pending = null; });
  cv.addEventListener('pointercancel', () => { painting = false; pending = null; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: two lights on the chromaticity diagram ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ a: num('c2A'), b: num('c2B'), s: num('c2S') / 100 });
  const sim = reg(cv, {
    draw() {
      const { c, w, h, d } = fit(cv), P = st(), f = xyFrame(w, h, [14, 12, 34, 34]);
      drawDiagram(cv, c, f, d);
      const W = M.E_XY; c.strokeStyle = C.ink; c.lineWidth = 1.5; c.beginPath(); c.arc(f.X(W[0]), f.Y(W[1]), 5, 0, 7); c.stroke();
      const r = M.mix2(P.a, P.b, P.s);
      line(c, [[f.X(r.a[0]), f.Y(r.a[1])], [f.X(r.b[0]), f.Y(r.b[1])]], C.ink, 1.4);
      dot(c, f.X(r.a[0]), f.Y(r.a[1]), 6, specCol(P.a)); dot(c, f.X(r.b[0]), f.Y(r.b[1]), 6, specCol(P.b));
      const dm = M.dominant(r.xy);
      if (dm.purple) { const opp = M.locusXY(dm.l); line(c, [[f.X(r.xy[0]), f.Y(r.xy[1])], [f.X(opp[0]), f.Y(opp[1])]], C.violet, 1.2, [3, 4]); }
      else if (isFinite(dm.l)) { const q = M.locusXY(dm.l); line(c, [[f.X(W[0]), f.Y(W[1])], [f.X(q[0]), f.Y(q[1])]], C.gold, 1, [3, 4]); }
      dot(c, f.X(r.xy[0]), f.Y(r.xy[1]), 7, C.gold); c.strokeStyle = '#000'; c.lineWidth = 1.5; c.beginPath(); c.arc(f.X(r.xy[0]), f.Y(r.xy[1]), 7, 0, 7); c.stroke();
      const a = M.LOCUS[0], b = M.LOCUS[M.LOCUS.length - 1];
      tag(c, t('ch2.cv.purple'), f.X((a.x + b.x) / 2) + 6, f.Y((a.y + b.y) / 2) + 14, C.violet);
      tag(c, t('ch2.cv.white'), f.X(W[0]) + 9, f.Y(W[1]) - 8, C.ink);
    },
    text() {
      const P = st(), r = M.mix2(P.a, P.b, P.s), dm = M.dominant(r.xy);
      put('#c2Ao', nm(P.a)); put('#c2Bo', nm(P.b)); put('#c2So', pct(P.s));
      put('#c2XY', `(${fmt(r.xy[0], 3)}, ${fmt(r.xy[1], 3)})`);
      put('#c2DomL', t(dm.purple ? 'ch2.read.comp' : 'ch2.read.dom'));
      put('#c2Dom', isFinite(dm.l) ? nm(dm.l) : t('u.dash')); put('#c2Pur', pct(dm.purity));
      const v = { d: nm(dm.l), p: pct(dm.purity), c: nm(dm.l) };
      putHTML('#c2Say', dm.purity < 0.1 ? t('ch2.say.white', v) : dm.purple ? t('ch2.say.purple', v) : t('ch2.say.spec', v));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  const pre = group([['c2Yel', 'yel'], ['c2Mag', 'mag'], ['c2Wht', 'wht']], 'yel', v => {
    const c480 = Math.round(M.complementOf(480) / 5) * 5;
    const set = { yel: [620, 540, 50], mag: [450, 630, 50], wht: [480, c480, Math.round(M.whiteShare(480, c480) * 100)] }[v];
    setVal('c2A', set[0]); setVal('c2B', set[1]); setVal('c2S', set[2]); upd();
  });
  onIn(['c2A', 'c2B', 'c2S'], () => { pre.mark(null); upd(); });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: lights add, inks multiply ───────── */
{
  const cv = $('#c3Cv');
  const st = () => ({ r: num('c3R') / 100, g: num('c3G') / 100, b: num('c3B') / 100, c: num('c3C') / 100, m: num('c3M') / 100, y: num('c3Y') / 100 });
  const WHITE_Y = M.relY(M.lightSpec(1, 1, 1));
  const desc = (X, Yr) => {
    if (Yr < 0.03) return t('ch3.d.dark');
    const dm = M.dominant(M.xy(X));
    if (dm.purity < 0.12) return t('ch3.d.white');
    return dm.purple ? t('ch3.d.purple', { c: nm(dm.l) }) : t('ch3.d.dom', { d: nm(dm.l) });
  };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = st(), half = (h - 8) / 2, sw = 70;
      const fa = frame(0, 0, w - sw, half, [22, 10, 26, 36], 380, 720, 0, 1.1);
      const fb = frame(0, half + 8, w - sw, half, [22, 10, 30, 36], 380, 720, 0, 1.05);
      const A = M.lightSpec(P.r, P.g, P.b), T = M.filtered(P.c, P.m, P.y);
      for (const [f, s, lab] of [[fa, A, 'ch3.cv.add'], [fb, T, 'ch3.cv.sub']]) {
        axes(c, f, '', '');
        specFill(c, f, 380, 720, l => { const i = Math.round((l - 380) / 5); return s[Math.max(0, Math.min(s.length - 1, i))]; });
        const pts = s.map((v, i) => [f.X(M.GRID[i]), f.Y(Math.min(v, f.y1))]); line(c, pts, C.ink, 1.4);
        tag(c, t(lab), f.L + 6, f.T - 10, C.gold);
      }
      xTicks(c, fb, [[400, '400'], [500, '500'], [600, '600'], [700, '700']]);
      tag(c, t('ch3.cv.x'), fb.R, fb.B + 24, C.mute, 'right');
      const XA = M.toXYZ(A), XB = M.toXYZ(T);
      swatch(c, w - sw + 10, fa.T + 6, sw - 20, half - 52, rgbS(M.toDisplay(XA, 1 / WHITE_Y)));
      swatch(c, w - sw + 10, fb.T + 6, sw - 20, half - 52, rgbS(M.toDisplay(XB, 1)));
    },
    text() {
      const P = st(), A = M.lightSpec(P.r, P.g, P.b), T = M.filtered(P.c, P.m, P.y);
      ['r', 'g', 'b'].forEach(k => put('#c3' + k.toUpperCase() + 'o', pct(P[k])));
      ['c', 'm', 'y'].forEach(k => put('#c3' + k.toUpperCase() + 'o', pct(P[k])));
      const XA = M.toXYZ(A), XB = M.toXYZ(T), ya = M.relY(A) / WHITE_Y, yb = M.relY(T);
      put('#c3AY', pct(ya)); put('#c3SY', pct(yb, yb < 0.1 ? 1 : 0));
      const da = desc(XA, ya), db = desc(XB, yb);
      put('#c3AC', da); put('#c3SC', db);
      putHTML('#c3Say', t('ch3.say.both', { a: da, b: db }));
    }
  });
  onIn(['c3R', 'c3G', 'c3B', 'c3C', 'c3M', 'c3Y'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: drag the primaries ───────── */
{
  const cv = $('#c4Cv');
  let P = M.GAMUTS.srgb.map(p => p.slice()), lay = null, drag = -1;
  const ic = M.inkCorners(), INK = ['c', 'cy', 'y', 'my', 'm', 'cm'].map(k => ic[k]);
  const area = T => M.polyArea(T);
  const sim = reg(cv, {
    draw() {
      const { c, w, h, d } = fit(cv), f = xyFrame(w, h, [14, 12, 34, 34]); lay = f;
      drawDiagram(cv, c, f, d);
      const poly = (T, col, wd, dash) => line(c, T.concat([T[0]]).map(p => [f.X(p[0]), f.Y(p[1])]), col, wd, dash);
      poly(M.GAMUTS.srgb, C.mute, 1.4, [6, 4]); poly(INK, C.cyan, 1.6, [2, 3]);
      c.fillStyle = 'rgba(233,185,73,.10)'; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(f.X(p[0]), f.Y(p[1])) : c.moveTo(f.X(p[0]), f.Y(p[1]))); c.closePath(); c.fill();
      poly(P, C.gold, 2.2);
      ['R', 'G', 'B'].forEach((n, i) => { const x = f.X(P[i][0]), y = f.Y(P[i][1]); dot(c, x, y, 9, C.gold); tag(c, n, x, y + 1, '#111', 'center'); });
      tag(c, t('ch4.cv.srgb'), f.X(0.3) - 4, f.Y(0.6) - 12, C.mute, 'right');
      tag(c, t('ch4.cv.ink'), f.X(ic.cy[0]) - 8, f.Y(ic.cy[1]) + 2, C.cyan, 'right');
      tag(c, t('ch4.cv.drag'), f.R, f.T + 6, C.gold, 'right');
    },
    text() {
      // a primary counts as outside only when it is clearly outside (Rec. 2020's 532 nm green sits 0.001 beyond the tabulated locus)
      const W = M.E_XY, inward = p => { const dx = W[0] - p[0], dy = W[1] - p[1], d = Math.hypot(dx, dy) || 1; return [p[0] + dx / d * 0.004, p[1] + dy / d * 0.004]; };
      const out = P.some(p => !hullContains(inward(p))), Mx = area(P) > 1e-4 ? M.rgbToXyzMatrix(P) : null;
      put('#c4Xy', pct(M.gamutShare(P), 1)); put('#c4Uv', pct(M.gamutShareUV(P), 1)); put('#c4Cov', pct(M.overlapShare(P, M.GAMUTS.srgb), 1));
      const row = Mx ? Mx[1].map(v => fmt(v, 4)).join(' · ') : t('u.dash');
      put('#c4Row', row);
      putHTML('#c4Say', !Mx ? t('ch4.say.flat') : out ? t('ch4.say.out') : t('ch4.say.ok', { row }));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  const pre = group([['c4Srgb', 'srgb'], ['c4P3', 'p3'], ['c4R20', 'rec2020']], 'srgb', v => { P = M.GAMUTS[v].map(p => p.slice()); upd(); });
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => {
    if (!lay) return; const [x, y] = pos(e); let best = -1, bd = 30;
    P.forEach((p, i) => { const dd = Math.hypot(lay.X(p[0]) - x, lay.Y(p[1]) - y); if (dd < bd) { bd = dd; best = i; } });
    drag = best; if (drag >= 0) { try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } e.preventDefault(); }
  });
  cv.addEventListener('pointermove', e => {
    if (drag < 0 || !lay) return; const [x, y] = pos(e);
    P[drag] = [Math.max(0, Math.min(0.8, lay.ix(x))), Math.max(0.005, Math.min(0.9, lay.iy(y)))]; pre.mark(null); upd();
  });
  const end = () => { drag = -1; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  // Phones: the canvas is touch-action:pan-y; a touch that starts on a corner blocks scrolling so the corner can move
  // in any direction, and a touch anywhere else scrolls the page.
  cv.addEventListener('touchstart', e => {
    if (!lay || e.touches.length !== 1) return; const [x, y] = pos(e.touches[0]);
    if (P.some(p => Math.hypot(lay.X(p[0]) - x, lay.Y(p[1]) - y) < 30)) e.preventDefault();
  }, { passive: false });
  langHooks.push(() => sim.text());
}

/* ───────── ch5: banding ───────── */
{
  const cv = $('#c5Cv');
  let mode = 'pow';
  const st = () => ({ n: num('c5N'), g: num('c5G') });
  const encOf = P => mode === 'srgb' ? 'srgb' : P.g;
  const encode = (Y, e) => e === 'srgb' ? M.srgbEncode(Y) : Math.pow(Y, 1 / e);
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = st(), e = encOf(P), N = Math.pow(2, P.n) - 1;
      const sx = 12, sw = w - 24, sh = 34;
      for (const [row, en, lab] of [[0, 1, 'ch5.cv.lin'], [1, e, 'ch5.cv.enc']]) {
        const y0 = 22 + row * (sh + 26);
        tag(c, t(lab), sx, y0 - 9, row ? C.gold : C.red);
        for (let i = 0; i < sw; i++) {
          const Ls = 100 * i / (sw - 1), Y = M.LstarInv(Ls), q = Math.round(encode(Y, en) * N) / N, Yq = M.decode(q, en);
          const v = Math.round(255 * M.srgbEncode(Math.max(0, Math.min(1, Yq)))); c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(sx + i, y0, 1.2, sh);
        }
      }
      const top = 22 + 2 * (sh + 26) + 4;
      const f = frame(0, top, w, h - top, [18, 14, 32, 40], 0, 1, 0, 100);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      xTicks(c, f, [[0, '0'], [0.5, fmt(N / 2, 0)], [1, fmt(N, 0)]]); yTicks(c, f, [[0, '0'], [50, '50'], [100, '100']]);
      for (const [en, col] of [[1, C.red], [e, C.gold]]) {
        const pts = []; const step = Math.max(1, Math.floor(N / 400));
        for (let k = 0; k <= N; k += step) { const L = M.Lstar(M.decode(k / N, en)); if (pts.length) pts.push([f.X(k / N), pts[pts.length - 1][1]]); pts.push([f.X(k / N), f.Y(L)]); }
        line(c, pts, col, 1.8);
      }
    },
    text() {
      const P = st(), e = encOf(P), a = M.banding(P.n, 1).worst, b = M.banding(P.n, e).worst;
      put('#c5No', t('u.bit', { v: P.n })); put('#c5Go', mode === 'srgb' ? 'sRGB' : fmt(P.g, 1));
      put('#c5Lin', fmt(a, 2)); put('#c5Enc', fmt(b, 2));
      put('#c5Dl', t('u.codes', { v: M.codesBelow(P.n, 1, 10) })); put('#c5De', t('u.codes', { v: M.codesBelow(P.n, e, 10) }));
      const v = { a: fmt(a, 2), b: fmt(b, 2) };
      putHTML('#c5Say', b > 1.5 && a > 1.5 ? t('ch5.say.both', v) : a > 1.5 ? t('ch5.say.band', v) : t('ch5.say.ok', v));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  group([['c5Srgb', 'srgb'], ['c5Pow', 'pow']], 'pow', v => { mode = v; upd(); });
  onIn(['c5N'], upd);
  onIn(['c5G'], () => { if (mode === 'srgb') { mode = 'pow'; document.getElementById('c5Pow').click(); } upd(); });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: the dress ───────── */
{
  const cv = $('#c6Cv');
  const name = n => ({ white: t('c.white'), black: t('c.black'), blue: t('c.blue'), gold: t('c.gold'), brown: t('c.brown'), grey: t('c.grey') })[n];
  const STRIP = []; for (let i = 0; i <= 60; i++) { const g = M.guess(i / 60), X = M.bbXYZ(g.T); STRIP.push(rgbS(M.toDisplay(X.map(v => v * M.E_XYZ[1] / X[1]), 0.85))); }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p = num('c6P') / 100, r = M.dressAt(p);
      const colW = Math.min(150, (w - 60) / 4), gap = 14, y0 = 40, ph = Math.min(120, h - 150);
      const x0 = Math.max(10, (w - (4 * colW + 3 * gap + 24)) / 2);
      tag(c, t('ch6.cv.img'), x0, 20, C.mute); tag(c, t('ch6.cv.obj'), x0 + 2 * colW + 2 * gap + 24, 20, C.gold);
      const cells = [[M.linToDisplay(M.DRESS.body), 'ch6.cv.body'], [M.linToDisplay(M.DRESS.lace), 'ch6.cv.lace'], [M.linToDisplay(r.body.lin), 'ch6.cv.body'], [M.linToDisplay(r.lace.lin), 'ch6.cv.lace']];
      cells.forEach(([col, lab], i) => { const x = x0 + i * (colW + gap) + (i >= 2 ? 24 : 0); swatch(c, x, y0, colW, ph, rgbS(col), t(lab)); });
      const ax = x0 + 2 * colW + gap + 6; tag(c, '→', ax + 6, y0 + ph / 2, C.ink, 'center');
      const sy = y0 + ph + 40, sxL = 16, sxR = w - 16, sh = 22;
      for (let i = 0; i < 60; i++) { c.fillStyle = STRIP[i]; c.fillRect(sxL + (sxR - sxL) * i / 60, sy, (sxR - sxL) / 60 + 0.8, sh); }
      const mx = sxL + (sxR - sxL) * p; c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); c.moveTo(mx, sy - 6); c.lineTo(mx, sy + sh + 6); c.stroke();
      tag(c, t('ch6.cv.cool'), sxL, sy + sh + 16, C.mute); tag(c, t('ch6.cv.warm'), sxR, sy + sh + 16, C.mute, 'right');
    },
    text() {
      const p = num('c6P') / 100, r = M.dressAt(p);
      put('#c6Po', pct(p)); put('#c6T', t('u.k', { v: fmt(Math.round(r.T / 50) * 50, 0) })); put('#c6K', t('u.x', { v: fmt(r.k, 2) }));
      put('#c6Body', name(r.nb)); put('#c6Lace', name(r.nl));
      const v = { t: t('u.k', { v: fmt(Math.round(r.T / 100) * 100, 0) }), k: t('u.x', { v: fmt(r.k, 1) }), b: name(r.nb), l: name(r.nl) };
      // the camp follows the colours the model infers, not the slider position
      putHTML('#c6Say', r.nb === 'white' && r.nl === 'gold' ? t('ch6.say.wg', v) : r.nb === 'blue' && r.nl === 'black' ? t('ch6.say.bb', v) : t('ch6.say.mid', v));
    }
  });
  const upd = () => { sim.text(); sim.dirty = true; };
  const pre = group([['c6Shade', 0], ['c6Mid', 35], ['c6Lamp', 100]], 0, v => { setVal('c6P', v); upd(); });
  onIn(['c6P'], () => { pre.mark(null); upd(); });
  langHooks.push(() => sim.text());
}

/* ───────── ch7: a soap film ───────── */
{
  const cv = $('#c7Cv');
  const st = () => ({ d: num('c7D'), a: num('c7A') });
  const stripCache = {};
  const strip = a => stripCache[a] || (stripCache[a] = (() => { const out = []; for (let d = 0; d <= 1500; d += 5) out.push(rgbS(M.toDisplay(M.filmXYZ(d, 1.33, a), 8))); return out; })());
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = st(), sw = 64;
      const f = frame(0, 0, w - sw, h - 74, [24, 10, 30, 44], 380, 720, 0, 0.2);
      axes(c, f, '', t('ch7.cv.y'));
      xTicks(c, f, [[400, '400'], [500, '500'], [600, '600'], [700, '700']]);
      yTicks(c, f, [[0, '0'], [0.1, '10%'], [0.2, '20%']]);
      tag(c, t('ch7.cv.x'), f.R, f.B + 24, C.mute, 'right');
      specFill(c, f, 380, 720, l => M.filmR(l, P.d, 1.33, P.a));
      const pts = []; for (let l = 380; l <= 720; l += 2) pts.push([f.X(l), f.Y(Math.min(0.2, M.filmR(l, P.d, 1.33, P.a)))]); line(c, pts, C.ink, 1.6);
      swatch(c, w - sw + 8, f.T + 4, sw - 16, 60, rgbS(M.toDisplay(M.filmXYZ(P.d, 1.33, P.a), 8)));
      const S = strip(P.a), y0 = h - 50, L = 12, R = w - 12;
      for (let i = 0; i < S.length; i++) { c.fillStyle = S[i]; c.fillRect(L + (R - L) * i / S.length, y0, (R - L) / S.length + 0.8, 22); }
      const mx = L + (R - L) * P.d / 1500; c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); c.moveTo(mx, y0 - 5); c.lineTo(mx, y0 + 27); c.stroke();
      tag(c, t('ch7.cv.strip'), L, y0 + 38, C.mute);
    },
    text() {
      const P = st(), X = M.filmXYZ(P.d, 1.33, P.a), pk = M.filmPeak(P.d, 1.33, P.a);
      put('#c7Do', nm(P.d)); put('#c7Ao', P.a + '°');
      // a maximum on the edge of the 400–700 nm scan means the true peak is outside the visible range
      const edge = pk <= 400 ? 'uv' : pk >= 700 ? 'ir' : '';
      put('#c7Pk', P.d < 30 ? t('u.none') : edge === 'uv' ? t('ch7.pk.uv') : edge === 'ir' ? t('ch7.pk.ir') : nm(pk)); put('#c7R', pct(M.filmR(550, P.d, 1.33, P.a), 1)); put('#c7Y', pct(X[1] / M.E_XYZ[1], 1));
      const v = { d: nm(P.d), p: nm(pk) };
      putHTML('#c7Say', P.d < 30 ? t('ch7.say.black', v) : P.d > 1000 ? t('ch7.say.thick', v) : edge === 'uv' ? t('ch7.say.uv', v) : edge === 'ir' ? t('ch7.say.ir', v) : t('ch7.say.col', v));
    }
  });
  onIn(['c7D', 'c7A'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
