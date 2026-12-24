/* How bacteria become resistant: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ResistModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

const chk = id => document.getElementById(id).checked;
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const pct = (x, d) => u('pct', fmt(x * 100, d));
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 13); }
}
function line(c, pts, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

/* ───────── ch3: twenty dishes ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  let seed = 2;
  const data = () => { const h = radio('c3h'); return h === 'real' ? M.REAL.apart : M.dishes(num('c3A'), h, seed); };
  function sync() {
    const h = radio('c3h'), d = data(), m = M.mean(d), v = M.variance(d), r = m ? v / m : 0;
    put('#c3Ao', h === 'real' ? t('na') : fmt(num('c3A'))); $('#c3A').disabled = $('#c3Run').disabled = h === 'real';
    put('#c3M', fmt(m, 2)); put('#c3V', fmt(v, v < 100 ? 1 : 0)); put('#c3R', '× ' + fmt(r, r < 10 ? 1 : 0)); put('#c3Z', fmt(d.filter(x => !x).length) + ' / 20');
    putHTML('#c3Say', t('ch3.say.' + h, { r: fmt(r, r < 10 ? 1 : 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), d = data(), nx = w > 560 ? 10 : 5, ny = 20 / nx, top = 26, cw = (w - 12) / nx, chh = (h - top - 6) / ny, r = Math.min(cw / 2 - 4, (chh - 20) / 2), max = Math.max(...d);
    c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch3.cv.more'), 12, 14);
    d.forEach((n, i) => {
      const x = 6 + cw * (i % nx + .5), y = top + chh * Math.floor(i / nx) + r + 2, big = n >= 30 || (n === max && n > 0 && radio('c3h') !== 'after');
      c.strokeStyle = big ? C.gold : C.line; c.lineWidth = big ? 2 : 1.5; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
      const R = M.rng(i * 97 + 5); for (let k = 0; k < Math.min(60, n); k++) { const a = R() * Math.PI * 2, q = Math.sqrt(R()) * (r - 4); dot(c, x + q * Math.cos(a), y + q * Math.sin(a), 1.9, C.red); }
      c.fillStyle = big ? C.gold : n ? C.ink : C.mute; c.textAlign = 'center'; c.fillText(fmt(n), x, y + r + 9);
    });
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c3h', go); onIn(['c3A'], go); click('c3Run', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: one gene, two species ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const run = () => M.plasmid({ beta: num('c5B'), cost: num('c5C'), on: chk('c5D') });
  function sync() {
    const X = run(), day = v => (v < 0 ? t('never') : u('day', fmt(v))), both = X.halfA >= 0 && X.halfB >= 0;
    put('#c5Bo', fmt(X.o.beta, 2)); put('#c5Co', fmt(X.o.cost, 2)); put('#c5Ha', day(X.halfA)); put('#c5Hb', day(X.halfB));
    put('#c5N', t('ch5.net.' + (X.o.beta > X.o.cost + X.o.lam ? 'yes' : 'no')));
    const k = X.net <= 0.002 ? (X.o.on ? 'heldon' : 'held') : !both ? 'slow' : X.o.on ? 'drug' : 'free';
    putHTML('#c5Say', t('ch5.say.' + k, { a: fmt(X.halfA), b: fmt(X.halfB) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = run(), f = frame(w, h, [48, 18, 40, 46], 0, X.o.T, 0, 1);
    grid(c, f, [0, 50, 100, 150, 200], [0, .5, 1], x => fmt(x), y => Math.round(y * 100) + '%'); axes(c, f, t('ch5.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch5.cv.y'), 10, 14);
    line(c, X.B.map((v, i) => [f.X(i), f.Y(v)]), C.cyan, 2.4); line(c, X.A.map((v, i) => [f.X(i), f.Y(v)]), C.gold, 2.4);
    legend(c, Object.assign({}, f, { T: 22 }), [[C.gold, t('ch5.cv.a')], [C.cyan, t('ch5.cv.b')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5B', 'c5C'], go); onChk(['c5D'], go); langHooks.push(sync); sync();
})();

/* ───────── ch6: up fast, down slowly ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const run = () => M.share({ use: num('c6U'), years: num('c6Y'), use2: num('c6V'), cost: num('c6C') });
  function sync() {
    const X = run(), yr = v => (!isFinite(v) ? t('never') : v > M.SEL.T ? t('long') : u('year', fmt(v, 1))), share = p => pct(p, p < 0.1 ? 1 : p > .995 ? 2 : 0);
    put('#c6Uo', fmt(X.o.use)); put('#c6Yo', u('year', fmt(X.o.years))); put('#c6Vo', fmt(X.o.use2)); put('#c6Co', fmt(X.o.cost, 2));
    put('#c6R', yr(X.reach)); put('#c6P', share(X.peak)); put('#c6B', X.peak <= 0.1 ? t('na') : yr(X.back)); put('#c6E', fmt(X.edge, 0));
    const k = X.o.cost === 0 ? (X.o.use2 === 0 ? 'zero' : 'stuck') : X.down >= 0 && (X.o.use2 > 0) ? 'up' : X.peak <= 0.1 ? 'low' : 'back';
    putHTML('#c6Say', t('ch6.say.' + k, { r: fmt(X.reach, 1), b: X.back > 99 ? '99+' : fmt(X.back, 0), p: share(X.peak), e: fmt(X.edge, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = run(), N = M.SEL.T, f = frame(w, h, [40, 18, 40, 46], 0, N, 0, 1);
    grid(c, f, [0, 10, 20, 30, 40], [0, .5, 1], x => fmt(x), y => Math.round(y * 100) + '%'); axes(c, f, t('ch6.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch6.cv.y'), 10, 14);
    line(c, [[f.L, f.Y(.1)], [f.R, f.Y(.1)]], C.mute, 1, [3, 4]);
    const x = f.X(X.o.years); line(c, [[x, f.T - 6], [x, f.B]], C.violet, 1.6, [5, 4]); c.fillStyle = C.violet; c.fillText(t('ch6.cv.cut'), x + 6, f.T - 10);
    line(c, [...Array(401).keys()].map(i => [f.X(i / 10), f.Y(X.at(i / 10))]), C.red, 2.6); dot(c, x, f.Y(X.peak), 4.5, C.gold);
  } });
  onIn(['c6U', 'c6Y', 'c6V', 'c6C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: infection and bystanders ───────── */
(() => {
  const cv = $('#c7Cv'), ch = $('#c7H'); if (!cv) return;
  let key = '', X = null;
  const run = () => { const P = { which: radio('c7w'), dose: num('c7D'), days: num('c7N'), few: chk('c7F') }, k = JSON.stringify(P); if (k !== key) { key = k; X = M.course(P); } return X; };
  // would one, two or three more ticks of treatment shorten the time spent feeling ill?
  const longerHelps = (o, X) => [1, 2, 3].some(d => { const Y = M.course({ which: o.which, dose: o.dose, few: o.few, days: o.days + d }); return Y.better != null && Y.better < X.better - 0.15; });
  function sync() {
    const X = run(), tk = v => (v == null ? t('na') : u('tick', fmt(v, 1))), o = X.o, g = pct(X.peakGut, X.peakGut < .1 ? 1 : X.peakGut > .99 ? 1 : 0);
    put('#c7Do', fmt(o.dose, 2)); put('#c7No', fmt(o.days)); put('#c7B', tk(X.better)); put('#c7L', tk(X.clear)); put('#c7R', tk(X.worse)); put('#c7G', g);
    const k = o.which === 'quick' ? (o.days === 0 ? 'free' : X.state !== 'gone' ? 'none' : longerHelps(o, X) ? 'short' : o.few ? 'quickfew' : 'quick') : X.better == null ? 'none' : X.state === 'gone' ? 'gone' : X.resEnd > .9 ? 'backres' : X.state === 'back' && X.resEnd > .05 ? 'mixed' : X.state;
    putHTML('#c7Say', t('ch7.say.' + k, { g }));
  }
  const S = reg([cv, ch], { draw() {
    const X = run(), o = X.o, T = o.T, xs = [0, 10, 20, 30, 40, 50, 60];
    { const { c, w, h } = fit(cv), f = frame(w, h, [62, 18, 40, 46], 0, T, 0, 9), lg = v => Math.max(0, Math.log10(Math.max(1, v)));
      grid(c, f, xs, [], x => fmt(x), y => y); c.strokeStyle = C.grid; c.lineWidth = 1; c.textAlign = 'right';
      [[0, '1'], [2, '100'], [4, '10⁴'], [6, '10⁶'], [8, '10⁸']].forEach(([e, s]) => { const y = f.Y(e); c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke(); c.fillText(s, f.L - 6, y); });
      axes(c, f, t('ch7.cv.x'), ''); c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch7.cv.y'), 10, 14);
      const ys = f.Y(Math.log10(o.sick)); line(c, [[f.L, ys], [f.R, ys]], C.mute, 1.4, [5, 4]);
      const draw = (A, col) => { const p = []; for (let i = 0; i < A.length; i++) { p.push([f.X(X.t[i]), f.Y(lg(A[i]))]); if (A[i] === 0) break; } if (A[0] > 0) line(c, p, col, 2.5); };
      draw(X.s, C.cyan); draw(X.r, C.red);
      legend(c, Object.assign({}, f, { T: 22, L: 2 }), [[C.cyan, t('ch7.cv.s')], [C.red, t('ch7.cv.r')], [C.mute, t('ch7.cv.sick')]]); }
    { const { c, w, h } = fit(ch), top = Math.max(1, Math.max(...X.c)) * 1.05, f = frame(w, h, [62, 44, 40, 34], 0, T, 0, top), g = frame(w, h, [62, 44, 40, 34], 0, T, 0, 1), stp = top > 2.2 ? 1 : .5, ys = [];
      for (let y = 0; y <= top; y += stp) ys.push(y);
      grid(c, f, xs, ys, x => fmt(x), y => fmt(y, stp < 1 ? 1 : 0)); axes(c, f, t('ch7.cv.x'), '');
      c.textAlign = 'left'; c.fillStyle = C.violet; [0, .5, 1].forEach(v => c.fillText(Math.round(v * 100) + '%', f.R + 6, g.Y(v)));
      line(c, X.c.map((v, i) => [f.X(X.t[i]), f.Y(v)]), C.gold, 1.8); const th = M.threshold(X.C, o.ec); if (th < top) line(c, [[f.L, f.Y(th)], [f.R, f.Y(th)]], C.gold, 1.4, [5, 4]);
      line(c, X.gut.map((v, i) => [f.X(X.t[i]), g.Y(v)]), C.violet, 2.6);
      legend(c, Object.assign({}, f, { T: 4, L: 2, R: w - 4 }), [[C.gold, t('ch7.cv.y2')], [C.violet, t('ch7.cv.g')]]);
      c.textAlign = 'right'; c.fillStyle = C.gold; if (th < top) c.fillText(t('ch7.cv.th'), f.R - 4, f.Y(th) - 9); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c7w', go); onIn(['c7D', 'c7N'], go); onChk(['c7F'], go); langHooks.push(sync); sync();
})();

/* ───────── ch8: a ward ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  let seed = 2;
  const read = () => ({ hyg: num('c8H'), arrive: num('c8A') });
  function sync() {
    const P = read(), X = M.ward(P), Z = M.wardSim(P, seed);
    put('#c8Ho', pct(P.hyg, 0)); put('#c8Ao', pct(P.arrive, 0)); put('#c8R', fmt(X.R, 2)); put('#c8E', pct(X.eq, 0)); put('#c8O', pct(P.arrive, 0)); put('#c8W', fmt(Z.hist[Z.hist.length - 1]) + ' / ' + X.o.beds);
    putHTML('#c8Say', t('ch8.say.' + (X.R > 1.0001 ? 'over' : 'under'), { r: fmt(X.R, 2), e: pct(X.eq, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), X = M.ward(P), Z = M.wardSim(P, seed), T = X.o.T, f = frame(w, h, [48, 18, 40, 34], 0, T, 0, X.o.beds);
    grid(c, f, [0, 60, 120, 180], [0, 6, 12, 18, 24], x => fmt(x), y => String(y)); axes(c, f, t('ch8.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch8.cv.y'), 10, 14);
    line(c, Z.hist.map((v, i) => [f.X(i), f.Y(v)]), 'rgba(99,199,230,.8)', 1.5); line(c, [[f.L, f.Y(X.eq * X.o.beds)], [f.R, f.Y(X.eq * X.o.beds)]], C.gold, 2.6);
    legend(c, Object.assign({}, f, { T: 22 }), [[C.cyan, t('ch8.cv.sim')], [C.gold, t('ch8.cv.eq')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8H', 'c8A'], go); click('c8Run', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
