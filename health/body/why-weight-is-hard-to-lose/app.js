/* Why weight is hard to lose: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows health/body/what-exercise-changes/app.js and psychology/decision/why-we-choose-badly/app.js. */
(() => {
'use strict';
const M = window.WeightModels;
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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 12); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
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
const niceMax = v => { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))), r = v / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p; };


const sgn = (x, d) => (x > 0 ? '+' : '') + fmt(x, d);
function yRange(lo, hi) { // nice symmetric-ish range that contains [lo, hi] and 0
  lo = Math.min(lo, 0); hi = Math.max(hi, 0);
  const span = niceMax(Math.max(hi - lo, 1e-6));
  const step = span / 4;
  return [Math.floor(lo / step) * step, Math.ceil(hi / step) * step, step];
}
function yAxis(c, f, step, d) { const out = []; for (let v = f.y0; v <= f.y1 + 1e-9; v += step) out.push([v, sgn(v, d)]); yTicks(c, f, out); }
function zero(c, f) { if (f.y0 < 0 && f.y1 > 0) line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1, [2, 4]); }
const clipY = (f, y) => Math.max(f.y0, Math.min(f.y1, y));

/* ───────── ch2: intake step vs the straight line ───────── */
{
  const cv = $('#c2Cv');
  let key = '', S = null;
  const get = () => { const P = { dEI: num('c2Cut'), bw: num('c2Bw') }, k = P.dEI + '|' + P.bw; if (k !== key) { key = k; S = M.step(P); } return S; };
  const sim = reg(cv, {
    draw() {
      const S = get(), yrs = 4, days = yrs * 365;
      const { c, w, h } = fit(cv);
      const lo = Math.min(S.eq * 1.5, S.dw(days) * 1.5, -0.5), hi = Math.max(S.eq * 1.5, S.dw(days) * 1.5, 0.5);
      const [y0, y1, step] = yRange(S.p.dEI === 0 ? -1 : lo, S.p.dEI === 0 ? 1 : hi);
      const f = frame(w, h, [26, 14, 40, 46], 0, yrs, y0, y1);
      yAxis(c, f, step, step < 1 ? 1 : 0); xTicks(c, f, [0, 1, 2, 3, 4].map(v => [v, String(v)]));
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y')); zero(c, f);
      const md = [], ln = [];
      for (let i = 0; i <= 200; i++) { const d = days * i / 200; md.push([f.X(d / 365), f.Y(S.dw(d))]); ln.push([f.X(d / 365), f.Y(clipY(f, S.line(d)))]); }
      line(c, [[f.L, f.Y(S.eq)], [f.R, f.Y(S.eq)]], C.mute, 1, [2, 4]);
      line(c, ln, C.red, 2, [6, 4]); line(c, md, C.gold, 2.8);
      if (S.half != null && S.half <= days) dot(c, f.X(S.half / 365), f.Y(S.dw(S.half)), 4, C.cyan);
      const placed = [];
      if (S.p.dEI !== 0) {
        label(c, t('ch2.cv.line'), f.X(0.55), f.Y(clipY(f, S.line(0.55 * 365))) + (S.p.dEI < 0 ? -14 : 14), C.red, placed, f, 'left');
        label(c, t('ch2.cv.model'), f.X(3.9), f.Y(S.dw(3.9 * 365)) + (S.p.dEI < 0 ? -14 : 14), C.gold, placed, f, 'right');
        label(c, t('ch2.cv.eq'), f.X(3.9), f.Y(S.eq) + (S.p.dEI < 0 ? 14 : -14), C.mute, placed, f, 'right');
      }
    },
  });
  function update() {
    const S = get();
    put('#c2Cuto', u('kcald', sgn(S.p.dEI, 0))); put('#c2Bwo', u('kg', fmt(S.p.bw, 0)));
    const z = S.p.dEI === 0;
    put('#c2Y1', z ? t('na') : u('kg', sgn(S.y1, 1))); put('#c2Line', z ? t('na') : u('kg', sgn(S.y1line, 1)));
    put('#c2Eq', z ? t('na') : u('kg', sgn(S.eq, 1))); put('#c2Half', z ? t('na') : u('mo', fmt(S.half / 30.4, 0)));
    put('#c2Slope', z ? t('na') : u('kcal', fmt(S.slope, 0)));
    const v = { d: fmt(Math.abs(S.p.dEI), 0), y1: fmt(Math.abs(S.y1), 1), ln: fmt(Math.abs(S.y1line), 1), eq: fmt(Math.abs(S.eq), 1), h: fmt(S.half / 30.4, 0), s: fmt(S.slope, 0) };
    putHTML('#c2Say', z ? t('ch2.say.zero') : t(S.p.dEI < 0 ? 'ch2.say.loss' : 'ch2.say.gain', v));
    sim.dirty = true;
  }
  onIn(['c2Cut', 'c2Bw'], update);
  langHooks.push(update); update();
}

/* ───────── ch3: a diet, then old or new intake ───────── */
{
  const cv = $('#c3Cv');
  let key = '', D = null;
  const get = () => { const P = { cut: -num('c3Cut'), weeks: num('c3Wk'), bAT: num('c3Bat'), after: radio('c3after') }, k = JSON.stringify(P); if (k !== key) { key = k; D = M.diet(P); } return D; };
  const sim = reg(cv, {
    draw() {
      const D = get(), wks = D.days / 7;
      const { c, w, h } = fit(cv);
      let mn = 0; for (let d = 0; d <= D.days; d++) mn = Math.min(mn, D.R.bw[d] - D.Pp.bw);
      const [y0, y1, step] = yRange(mn * 1.15, 0.5);
      const f = frame(w, h, [26, 14, 40, 46], 0, wks, y0, y1);
      c.fillStyle = 'rgba(99,199,230,.08)'; c.fillRect(f.X(0), f.T, f.X(D.p.weeks) - f.X(0), f.B - f.T);
      yAxis(c, f, step, step < 1 ? 1 : 0);
      const tk = []; for (let x = 0; x <= wks; x += 26) tk.push([x, String(x)]); xTicks(c, f, tk);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y')); zero(c, f);
      const pts = []; for (let d = 0; d <= D.days; d += 2) pts.push([f.X(d / 7), f.Y(D.R.bw[d] - D.Pp.bw)]);
      line(c, pts, C.gold, 2.8);
      line(c, [[f.X(D.p.weeks), f.T], [f.X(D.p.weeks), f.B]], C.cyan, 1, [3, 3]);
      const placed = [];
      label(c, t('ch3.cv.diet'), f.X(D.p.weeks / 2), f.T + 10, C.cyan, placed, f, 'center');
      label(c, t('ch3.cv.after'), f.X(D.p.weeks) + 6, f.T + 28, C.mute, placed, f, 'left');
    },
  });
  function update() {
    const D = get();
    put('#c3Cuto', u('kcald', fmt(-D.p.cut, 0))); put('#c3Wko', u('wks', fmt(D.p.weeks, 0))); put('#c3Bato', fmt(D.p.bAT, 2));
    put('#c3Lost', u('kg', fmt(-D.lost, 1))); put('#c3Tissue', u('kcald', fmt(-D.tissue, 0))); put('#c3Move', u('kcald', fmt(-D.move, 0)));
    put('#c3Tef', u('kcald', fmt(-D.tef, 0))); put('#c3Adapt', u('kcald', fmt(-D.adapt, 0))); put('#c3Keep', u('kcald', fmt(D.keepGap, 0)));
    const v = { w: fmt(D.p.weeks, 0), l: fmt(D.lost, 1), tot: fmt(D.total, 0), ad: fmt(D.adapt, 0), r: u('pct', fmt(D.regained1y * 100, 0)), k: fmt(D.keepGap, 0) };
    putHTML('#c3Say', t(D.p.after === 'old' ? 'ch3.say.old' : 'ch3.say.new', v));
    sim.dirty = true;
  }
  onIn(['c3Cut', 'c3Wk', 'c3Bat'], update); onRadio('c3after', update);
  langHooks.push(update); update();
}

/* ───────── ch4: appetite feedback ───────── */
{
  const cv = $('#c4Cv');
  let key = '', A = null, A0 = null;
  const get = () => { const P = { effort: num('c4Eff'), k: num('c4K'), mode: radio('c4mode') }, k = JSON.stringify(P); if (k !== key) { key = k; A = M.appetite(P); A0 = M.appetite({ effort: P.effort, mode: 'none' }); } return [A, A0]; };
  const sim = reg(cv, {
    draw() {
      const [A, A0] = get(), yrs = A.p.years;
      const { c, w, h } = fit(cv);
      const z = A.p.effort === 0;
      const [y0, y1, step] = yRange(z ? -1 : Math.min(A0.end, A.end) * 1.1, z ? 1 : Math.max(A0.end, A.end) * 1.1);
      const f = frame(w, h, [26, 14, 40, 46], 0, yrs, y0, y1);
      yAxis(c, f, step, step < 1 ? 1 : 0); xTicks(c, f, [0, 1, 2, 3].map(v => [v, String(v)]));
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y')); zero(c, f);
      const a = [], b = [];
      for (let d = 0; d <= A.days; d += 3) { a.push([f.X(d / 365), f.Y(A.R.bw[d] - A.Pp.bw)]); b.push([f.X(d / 365), f.Y(A0.R.bw[d] - A0.Pp.bw)]); }
      line(c, b, C.mute, 2, [6, 4]); line(c, a, C.gold, 2.8);
      if (!z) { const placed = [], s = A.p.effort < 0 ? 1 : -1;
        label(c, t('ch4.cv.nofb'), f.X(2.9), f.Y(A0.dw(2.9 * 365)) - s * 14, C.mute, placed, f, 'right');
        label(c, t('ch4.cv.fb'), f.X(2.9), f.Y(A.dw(2.9 * 365)) + s * 14, C.gold, placed, f, 'right'); }
    },
  });
  function update() {
    const [A, A0] = get(), z = A.p.effort === 0;
    put('#c4Effo', u('kcald', sgn(A.p.effort, 0))); put('#c4Ko', u('kcalkg', fmt(A.p.k, 0)));
    put('#c4M6', u('kg', sgn(A.m6, 1))); put('#c4End', u('kg', sgn(A.end, 1))); put('#c4App', u('kcald', sgn(A.appEnd, 0)));
    put('#c4Cancel', z ? t('na') : u('pct', fmt(A.cancel * 100, 0)));
    const v = { e: fmt(Math.abs(A.p.effort), 0), m6: fmt(Math.abs(A.m6), 1), end: fmt(Math.abs(A.end), 1), a: fmt(A.appEnd, 0), c: u('pct', fmt(A.cancel * 100, 0)), n: fmt(Math.abs(A0.end), 1) };
    putHTML('#c4Say', z ? t('ch4.say.zero') : t(A.p.effort < 0 ? 'ch4.say.loss' : 'ch4.say.gain', v));
    sim.dirty = true;
  }
  onIn(['c4Eff', 'c4K'], update); onRadio('c4mode', update);
  langHooks.push(update); update();
}

/* ───────── ch6: a two-arm diet trial ───────── */
{
  const cv = $('#c6Cv');
  let seed = M.CH6.seed, key = '', T = null;
  const get = () => { const P = { n: num('c6N'), diff: num('c6Diff'), bias: num('c6Bias'), seed }, k = JSON.stringify(P); if (k !== key) { key = k; T = M.trial(P); } return T; };
  const sim = reg(cv, {
    draw() {
      const T = get();
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [20, 14, 40, 14], -30, 15, 0, 2);
      xTicks(c, f, [-30, -20, -10, 0, 10].map(v => [v, sgn(v, 0)]));
      axes(c, f, t('ch6.cv.x'), '');
      line(c, [[f.X(0), f.T], [f.X(0), f.B]], C.line, 1);
      const rows = [[1.5, C.cyan, t('ch6.cv.lf')], [0.5, C.violet, t('ch6.cv.lc')]];
      const r = T.people.length > 400 ? 2.2 : 3;
      T.people.forEach((p, i) => {
        const [yc, col] = rows[p.arm], jit = ((i * 0.6180339887) % 1 - 0.5) * 0.7;
        const x = f.X(Math.max(-30, Math.min(15, p.d))), y = f.Y(yc + jit);
        c.globalAlpha = 0.75;
        if (p.out) { c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } else dot(c, x, y, r, col);
        c.globalAlpha = 1;
      });
      T.E.forEach((e, a) => {
        const yc = rows[a][0];
        line(c, [[f.X(e.truth.m), f.Y(yc + 0.45)], [f.X(e.truth.m), f.Y(yc - 0.45)]], C.gold, 2.6);
        line(c, [[f.X(e.comp.m), f.Y(yc + 0.45)], [f.X(e.comp.m), f.Y(yc - 0.45)]], C.red, 2, [4, 3]);
        c.fillStyle = rows[a][1]; c.textAlign = 'left'; c.font = FONT; c.fillText(rows[a][2], f.X(4), f.Y(yc + 0.38));
      });
    },
  });
  function update() {
    const T = get();
    put('#c6No', fmt(T.p.n, 0)); put('#c6Diffo', u('kg', fmt(T.p.diff, 1))); put('#c6Biaso', fmt(T.p.bias, 1));
    put('#c6Truth', u('kg', sgn(T.truthAll, 1))); put('#c6Comp', u('kg', sgn(T.compAll, 1))); put('#c6Bocf', u('kg', sgn(T.bocfAll, 1)));
    put('#c6D', `${fmt(T.dTruth.d, 1)} (${fmt(T.dTruth.lo, 1)} ~ ${fmt(T.dTruth.hi, 1)})`); put('#c6Drop', u('pct', fmt(T.dropped * 100, 0)));
    const sig = T.dTruth.lo > 0 || T.dTruth.hi < 0;
    putHTML('#c6Say', t(sig ? 'ch6.say.sig' : 'ch6.say.ns', { d: fmt(T.dTruth.d, 1), lo: fmt(T.dTruth.lo, 1), hi: fmt(T.dTruth.hi, 1), c: fmt(-T.compAll, 1) }));
    sim.dirty = true;
  }
  onIn(['c6N', 'c6Diff', 'c6Bias'], update);
  document.getElementById('c6Run').addEventListener('click', () => { seed += 1; update(); });
  langHooks.push(update); update();
}

/* ───────── ch8: a GLP-1 withdrawal trial ───────── */
{
  const cv = $('#c8Cv');
  let key = '', G = null;
  const need = {};
  const get = () => { const P = { drug: radio('c8drug'), stopWk: num('c8Stop'), keep: num('c8Keep') }, k = JSON.stringify(P); if (k !== key) { key = k; G = M.glp(P); } return G; };
  const sim = reg(cv, {
    draw() {
      const G = get(), W = G.p.weeks;
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 14, 40, 46], 0, W, -35, 5);
      yAxis(c, f, 5, 0); const tk = []; for (let x = 0; x <= W; x += 20) tk.push([x, String(x)]); xTicks(c, f, tk);
      axes(c, f, t('ch8.cv.x'), t('ch8.cv.y')); zero(c, f);
      line(c, [[f.X(G.stopWk), f.T], [f.X(G.stopWk), f.B]], C.red, 1, [3, 3]);
      const a = [], b = [];
      for (let d = 0; d <= W * 7; d += 3) { a.push([f.X(d / 7), f.Y((G.on.R.bw[d] / G.on.Pp.bw - 1) * 100)]); b.push([f.X(d / 7), f.Y((G.off.R.bw[d] / G.off.Pp.bw - 1) * 100)]); }
      line(c, a, C.gold, 2.6); line(c, b, C.red, 2.6);
      for (const p of G.T.pts) { const col = p.kind === 'stop' ? C.red : C.gold; dot(c, f.X(p.wk), f.Y(p.v), 6, C.bg); c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); c.arc(f.X(p.wk), f.Y(p.v), 6, 0, 7); c.stroke(); }
      const placed = [];
      label(c, t('ch8.cv.on'), f.X(W - 2), f.Y(G.onEnd) + 16, C.gold, placed, f, 'right');
      label(c, t('ch8.cv.off'), f.X(W - 2), f.Y(G.offEnd) - 16, C.red, placed, f, 'right');
      label(c, t('ch8.cv.pub'), f.X(G.T.pts[2].wk) + 10, f.Y(G.T.pts[2].v) + 18, C.mute, placed, f, 'left');
    },
  });
  function update() {
    const G = get(), dr = G.p.drug;
    if (need[dr] == null) need[dr] = M.needKeep(dr);
    put('#c8Stopo', u('wk', fmt(G.stopWk, 0))); put('#c8Keepo', u('kcald', fmt(G.p.keep, 0)));
    put('#c8D', u('kcald', fmt(G.fit.D, 0))); put('#c8K', u('kcalkg', fmt(G.fit.k, 0)));
    put('#c8Off', u('pct', sgn(G.offAtTrialEnd, 1))); put('#c8Pub', u('pct', sgn(G.stopPub, 1)));
    put('#c8Reg', isFinite(G.regain) ? u('pct', fmt(G.regain * 100, 0)) : t('na')); put('#c8Need', u('kcald', fmt(need[dr], 0)));
    const v = { s: fmt(G.stopWk, 0), a: fmt(Math.abs(G.atStop), 1), r: u('pct', fmt(G.regain * 100, 0)), m: sgn(G.offAtTrialEnd, 1), p: sgn(G.stopPub, 1) };
    putHTML('#c8Say', t(isFinite(G.regain) ? 'ch8.say.main' : 'ch8.say.late', v));
    sim.dirty = true;
  }
  onIn(['c8Stop', 'c8Keep'], update);
  onRadio('c8drug', () => { setv('c8Stop', M.targets(radio('c8drug')).stopWk); update(); });
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
