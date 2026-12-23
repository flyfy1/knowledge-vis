/* Why projects run late: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.LateModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 32); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}

function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); let on = false;
  for (const p of pts) { const v = y(p); if (v == null) { on = false; continue; } const xx = f.X(x(p)), yy = f.Y(M.clamp(v, f.y0, f.y1)); on ? c.lineTo(xx, yy) : c.moveTo(xx, yy); on = true; }
  c.stroke(); c.setLineDash([]);
}
const pct = (x, d) => fmt(x * 100, d) + '%';
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }

const days = (x, d) => { const s = fmt(x, d || 0); return u(s === '1' ? 'day' : 'days', s); };
const nice = v => (v <= 1 ? 0.25 : v <= 2.5 ? 0.5 : v <= 6 ? 1 : v <= 12 ? 2 : v <= 30 ? 5 : v <= 60 ? 10 : v <= 120 ? 20 : v <= 300 ? 50 : v <= 700 ? 100 : v <= 1500 ? 200 : 500);
const ticks = (hi, max) => { let s = nice(hi); while (hi / s > (max || 6)) s *= 2; const o = []; for (let v = 0; v <= hi + 1e-9; v += s) o.push(v); return o; };
const tick = v => fmt(v, Number.isInteger(+v.toFixed(6)) ? 0 : Number.isInteger(+(v * 2).toFixed(6)) ? 1 : 2);
const vline = (c, f, x, col, dash) => { if (x > f.x1) return; c.strokeStyle = col; c.lineWidth = 2; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
// a density from a grid distribution, smoothed over a few cells
function density(R) { const p = R.pmf, o = [], w = 4; for (let i = 0; i < p.length - 1; i++) { let s = 0, k = 0; for (let j = Math.max(0, i - w); j <= Math.min(p.length - 2, i + w); j++) { s += p[j]; k++; } o.push(s / k / R.h); } return o; }
const PLOT = [48, 18, 46, 20];

/* ───────── ch1: a chain of tasks ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return; let R;
  function sync() {
    const n = num('c1N'), s = num('c1S'), r = num('c1R'), est = radio('c1E'), booked = $('#c1B').checked; R = M.chain({ n, s, r, est, booked });
    put('#c1No', String(n)); put('#c1So', fmt(s, 2)); put('#c1Ro', pct(r, 0));
    put('#c1Plan', days(R.plan)); put('#c1One', pct(R.one, 0)); put('#c1On', pct(R.on, R.on < 0.01 ? 1 : 0)); put('#c1P50', days(R.p50)); put('#c1P80', days(R.p80));
    const k = R.on > 0.8 && R.p80 < R.plan ? 'safe' : est === 'p80' ? 'over' : R.on >= 0.45 ? 'fair' : 'late';
    putHTML('#c1Say', t('ch1.say.' + k, { n, one: pct(R.one, 0), on: pct(R.on, R.on < 0.01 ? 1 : 0), p80: fmt(R.p80), plan: fmt(R.plan) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), y = density(R), hi = Math.max(R.plan * 1.05, M.solve(R.cdf, 0.985, 0, R.top)), top = Math.max(...y.filter((v, i) => i * R.h < hi)) * 1.08, f = frame(w, h, PLOT, 0, hi, 0, top);
    grid(c, f, ticks(hi), [], tick); axes(c, f, t('ch1.cv.x'));
    const xs = y.map((v, i) => i).filter(i => i * R.h <= hi);
    c.fillStyle = 'rgba(122,214,160,.30)'; c.beginPath(); c.moveTo(f.X(0), f.B); for (const i of xs) if (i * R.h <= R.plan) c.lineTo(f.X(i * R.h), f.Y(y[i])); c.lineTo(f.X(Math.min(R.plan, hi)), f.B); c.closePath(); c.fill();
    curve(c, f, xs, i => i * R.h, i => y[i], C.cyan, 2.6); vline(c, f, R.plan, C.gold, [6, 4]); vline(c, f, R.p80, C.violet, [3, 3]);
    key(c, f, [[C.green, t('ch1.cv.on')], [C.gold, t('ch1.cv.plan')], [C.violet, t('ch1.cv.p80')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c1N', 'c1S', 'c1R'], go); onRadio('c1E', go); $('#c1B').addEventListener('change', go); langHooks.push(sync); sync();
})();

/* ───────── ch3: the small network ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let R, runs = null, seed = 1;
  const read = () => ({ b: num('c3B'), c: num('c3C'), d: num('c3D'), s: num('c3S'), r: num('c3R') });
  function sync() {
    const P = read(); R = M.network(P); for (const k of ['b', 'c', 'd']) put(`#c3${k.toUpperCase()}o`, days(P[k])); put('#c3So', fmt(P.s, 2)); put('#c3Ro', pct(P.r, 0));
    put('#c3Plan', days(R.plan)); put('#c3On', pct(R.on, 0)); put('#c3P50', days(R.p50)); put('#c3P80', days(R.p80)); put('#c3Crit', R.crit.map(v => pct(v, 0)).join(' / '));
    const m = Math.max(P.b, P.c, P.d), top = R.crit[[P.b, P.c, P.d].indexOf(m)]; putHTML('#c3Say', t('ch3.say.line', { plan: fmt(R.plan), on: pct(R.on, 0), p80: fmt(R.p80), top: pct(top, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), y = density(R), hi = Math.max(R.plan * 1.1, M.solve(R.cdf, 0.985, 0, R.top)), bw = hi / 24, bins = new Array(24).fill(0);
    if (runs) runs.forEach(v => { const i = Math.floor(v / bw); if (i < 24) bins[i]++; }); const bar = bins.map(b => b / 500 / bw), top = Math.max(...y, ...bar) * 1.08, f = frame(w, h, PLOT, 0, hi, 0, top);
    grid(c, f, ticks(hi), [], tick); axes(c, f, t('ch3.cv.x')); if (runs) { c.fillStyle = 'rgba(163,170,184,.38)'; bar.forEach((v, i) => c.fillRect(f.X(i * bw) + 1, f.Y(v), f.X(bw) - f.X(0) - 2, f.B - f.Y(v))); }
    curve(c, f, y.map((v, i) => i).filter(i => i * R.h <= hi), i => i * R.h, i => y[i], C.cyan, 2.6); vline(c, f, R.plan, C.gold, [6, 4]); vline(c, f, R.p80, C.violet, [3, 3]);
    key(c, f, [[C.cyan, t('ch3.cv.exact')], [C.gold, t('ch3.cv.plan')], [C.violet, t('ch3.cv.p80')]].concat(runs ? [[C.mute, t('ch3.cv.sim')]] : []));
  } });
  const go = () => { runs = null; sync(); S.dirty = true; }; onIn(['c3B', 'c3C', 'c3D', 'c3S', 'c3R'], go);
  $('#c3Run').addEventListener('click', () => { runs = M.netDraws(read(), 500, seed++); S.dirty = true; });
  $('#c3Reset').addEventListener('click', () => { const N = M.NET; for (const [k, v] of [['B', N.b], ['C', N.c], ['D', N.d], ['S', N.s], ['R', N.r]]) document.getElementById('c3' + k).value = v; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: hand-offs ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; let R; const d1 = x => days(x, Number.isInteger(+x.toFixed(6)) ? 0 : 1);
  function sync() {
    const k = num('c5K'), h = num('c5H'), rho = num('c5P'); R = M.handoff({ k, h, rho }); put('#c5Ko', String(k)); put('#c5Ho', d1(h)); put('#c5Po', pct(rho, 0));
    put('#c5Work', d1(R.work)); put('#c5Mean', d1(R.mean)); put('#c5Wait', d1(R.wait)); put('#c5P80', days(R.p80)); put('#c5Few', d1(R.fewer)); put('#c5Same', d1(R.same));
    putHTML('#c5Say', t('ch5.say.line', { work: fmt(R.work, Number.isInteger(R.work) ? 0 : 1), mean: fmt(R.mean, Number.isInteger(+R.mean.toFixed(6)) ? 0 : 1), share: pct(rho, 0), p80: fmt(R.p80) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), W = R.work, hi = Math.max(W / 0.1, R.mean * 1.12), f = frame(w, h, [64, 18, 46, 46], 0, 1, 0, hi); grid(c, f, [0, 0.25, 0.5, 0.75, 1], ticks(hi, 5), v => fmt(v * 100) + '%', tick); axes(c, f, t('ch5.cv.x')); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 12, 48);
    const xs = []; for (let r = 0; r <= 0.99; r += 0.005) xs.push(r); const cut = v => (v <= hi ? v : null);
    curve(c, f, [0, 1], x => x, () => W, C.gold, 1.8, [3, 4]); curve(c, f, xs, x => x, x => cut(M.handoff({ k: R.P.k, h: R.P.h, rho: 0 }).work * (1 + x / (2 * (1 - x)))), C.cyan, 2, [6, 4]); curve(c, f, xs, x => x, x => cut(W / (1 - x)), C.red, 2.6);
    c.fillStyle = C.red; c.beginPath(); c.arc(f.X(R.P.rho), f.Y(R.mean), 6, 0, Math.PI * 2); c.fill();
    key(c, f, [[C.red, t('ch5.cv.var')], [C.cyan, t('ch5.cv.same')], [C.gold, t('ch5.cv.touch')]]);
  } });
  onIn(['c5K', 'c5H', 'c5P'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch8: adding people ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; let R;
  function sync() {
    const P = { W: num('c8W'), a: num('c8A'), T: num('c8T'), m: num('c8M'), c: num('c8C') }; R = M.brooks(P); put('#c8Wo', String(P.W)); put('#c8Ao', String(P.a)); put('#c8To', days(P.T)); put('#c8Mo', pct(P.m, 0)); put('#c8Co', pct(P.c, 1));
    put('#c8Keep', days(R.keep.days, 1)); put('#c8Add', days(R.add.days, 1)); put('#c8Even', R.even == null ? '–' : fmt(R.even)); put('#c8Links', `${R.links0} → ${R.links1}`);
    const k = !P.a ? 'none' : R.even == null ? 'never' : R.gain >= 0 ? 'sooner' : 'later'; putHTML('#c8Say', t('ch8.say.' + k, { a: P.a, d: fmt(Math.abs(R.gain), 1), even: R.even == null ? '' : fmt(R.even), w: P.W }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), hi = Math.max(R.keep.days, Math.min(R.add.days, R.keep.days * 3)) * 1.06, f = frame(w, h, [64, 18, 46, 46], 0, hi, 0, R.P.W); grid(c, f, ticks(hi), ticks(R.P.W, 5), tick, tick); axes(c, f, t('ch8.cv.x')); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), 12, 48);
    const go = (q, col, wd) => { const pts = q.path.map((v, i) => [i === q.path.length - 1 ? q.days : i, v]).filter(p => p[0] <= hi); curve(c, f, pts, p => p[0], p => p[1], col, wd); };
    go(R.keep, C.mute, 2.4); go(R.add, C.gold, 2.8); key(c, f, [[C.mute, t('ch8.cv.keep')], [C.gold, t('ch8.cv.add')]]);
  } });
  onIn(['c8W', 'c8A', 'c8T', 'c8M', 'c8C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: old projects and new ones ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; let R, D, seed = 11;
  function sync() {
    const P = { shape: radio('c9S'), n: num('c9N'), margin: num('c9M'), off: num('c9O') }; R = M.outside(P); D = M.outsideDraw(P, seed); put('#c9No', String(P.n)); put('#c9Mo', '+' + pct(P.margin, 0)); put('#c9Oo', u('x', fmt(P.off, 1)));
    put('#c9B', u('x', fmt(D.bound, 2))); put('#c9Hit', `${D.hit} / 50`); put('#c9Cov', pct(R.cov, 0)); put('#c9Rng', `${pct(R.lo, 0)} – ${pct(R.hi, 0)}`); put('#c9In', pct(R.inside, 0));
    putHTML('#c9Say', t('ch9.say.' + (P.off > 1.0001 ? 'off' : 'ok'), { cov: pct(R.cov, 0), n: P.n, lo: pct(R.lo, 0), hi: pct(R.hi, 0), off: fmt(P.off, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), hi = 4, f = frame(w, h, [64, 18, 46, 20], 0, hi, 0, 1), J = M.rng(5); grid(c, f, [0, 1, 2, 3, 4], [], v => (v === 4 ? '4+' : String(v))); axes(c, f, t('ch9.cv.x'));
    const mid = (f.T + f.B) / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, mid); c.lineTo(f.R, mid); c.stroke();
    const row = (a, y0, y1, col, lim) => a.forEach(v => { const y = y0 + (y1 - y0) * J(); c.globalAlpha = 0.85; c.fillStyle = lim != null && v > lim ? C.red : col; c.beginPath(); c.arc(f.X(Math.min(v, hi)), y, 4, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1; });
    row(D.past, f.T + 30, mid - 10, C.cyan); row(D.next, mid + 28, f.B - 10, C.green, D.bound);
    const tag = (s, y) => { c.font = FONT; c.textAlign = 'right'; const tw = c.measureText(s).width; c.fillStyle = '#0f1219'; c.fillRect(f.R - tw - 6, y - 9, tw + 6, 18); c.fillStyle = C.ink; c.fillText(s, f.R - 2, y); }; tag(t('ch9.cv.past'), f.T + 12); tag(t('ch9.cv.next'), mid + 13);
    vline(c, f, D.bound, C.gold); vline(c, f, 1 + R.P.margin, C.red, [5, 4]); key(c, f, [[C.gold, t('ch9.cv.out')], [C.red, t('ch9.cv.in')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9N', 'c9M', 'c9O'], go); onRadio('c9S', go); $('#c9New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
