/* Why performance reviews go wrong: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.RatingModels;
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

const nice = v => (v <= 1 ? 0.25 : v <= 2.5 ? 0.5 : v <= 6 ? 1 : v <= 12 ? 2 : v <= 30 ? 5 : v <= 60 ? 10 : v <= 120 ? 20 : v <= 300 ? 50 : v <= 700 ? 100 : v <= 1500 ? 200 : 500);
const ticks = (hi, max) => { let s = nice(hi); while (hi / s > (max || 6)) s *= 2; const o = []; for (let v = 0; v <= hi + 1e-9; v += s) o.push(v); return o; };
const tick = v => fmt(v, Number.isInteger(+v.toFixed(6)) ? 0 : Number.isInteger(+(v * 2).toFixed(6)) ? 1 : 2);
const vline = (c, f, x, col, dash) => { if (x > f.x1) return; c.strokeStyle = col; c.lineWidth = 2; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
const sgn = (x, d) => { const s = fmt(x, d); return (Number(s.replace(/,/g, '')) > 0 ? '+' : '') + s.replace('-', '\u2212'); };
const disc = (c, x, y, r, col, ring) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill(); if (ring) { c.strokeStyle = ring; c.lineWidth = 2; c.stroke(); } };

/* ───────── ch1: strict and lenient managers ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return; let R, D, seed = 3;
  function sync() {
    const P = { lam: num('c1L'), tau: num('c1T'), n: num('c1N') }; R = M.lenient(P); D = M.lenientDraw(P, seed); put('#c1Lo', fmt(P.lam, 1)); put('#c1To', fmt(P.tau, 1)); put('#c1No', String(P.n));
    put('#c1Gap', fmt(R.gap, 1)); put('#c1Raw', pct(R.rawRight, 0)); put('#c1Cen', pct(R.cenRight, 0));
    const k = Math.abs(R.cenRight - R.rawRight) < 0.02 ? 'same' : R.better ? 'cen' : 'raw'; putHTML('#c1Say', t('ch1.say.' + k, { raw: pct(R.rawRight, 0), cen: pct(R.cenRight, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), key2 = radio('c1V') === 'cen' ? 'c' : 's', f = frame(w, h, [48, 14, 30, 14], 0, 8, -4.2, 4.2), all = D.flatMap(q => q.t), cut = all.map(p => p.th).sort((a, b) => b - a)[Math.floor(all.length / 4) - 1];
    c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
    D.forEach((q, j) => { const x = f.X(j + 0.5), W = (f.R - f.L) / 8; c.fillStyle = 'rgba(255,255,255,.03)'; c.fillRect(x - W * 0.42, f.T, W * 0.84, f.B - f.T); q.t.forEach((p, i) => { disc(c, x + W * 0.28 * (((i * 7) % 5) / 2 - 1), f.Y(M.clamp(p[key2], -4.1, 4.1)), 4, p.th >= cut ? C.cyan : '#6b7385'); }); const m = key2 === 'c' ? 0 : q.m; c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - W * 0.38, f.Y(m)); c.lineTo(x + W * 0.38, f.Y(m)); c.stroke(); });
    c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch1.cv.x'), (f.L + f.R) / 2, f.B + 16); key(c, f, [[C.cyan, t('ch1.cv.top')], [C.gold, t('ch1.cv.mean')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c1L', 'c1T', 'c1N'], go); onRadio('c1V', go); $('#c1New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch3: how much of a rating raters share ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let R, D, seed = 8; const N = 20;
  function sync() {
    const P = { p: num('c3P'), k: num('c3K'), l: num('c3L'), cal: $('#c3C').checked }; R = M.shares(P); D = M.shareDraw(P, N, seed); put('#c3Po', pct(P.p, 0)); put('#c3Ko', String(P.k)); put('#c3Lo', pct(R.l, 0));
    put('#c3Agree', fmt(R.agree, 2)); put('#c3Rel', fmt(R.rel, 2)); put('#c3Right', pct(R.right, 0)); put('#c3Top', `${D.filter(q => q.rt < 5 && q.rs < 5).length} / 5`);
    putHTML('#c3Say', t('ch3.say.' + (P.k > 1 ? 'many' : 'one'), { k: P.k, agree: fmt(R.agree, 2), rel: fmt(R.rel, 2), wrong: pct(1 - R.right, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), T = 40, B = h - 14, L = 40, Rr = w - 40, Y = r => T + (B - T) * r / (N - 1);
    D.slice().sort((a, b) => b.rt - a.rt).forEach(q => { const top = q.rt < 5; c.strokeStyle = top ? C.cyan : 'rgba(163,170,184,.35)'; c.lineWidth = top ? 2.4 : 1.4; c.beginPath(); c.moveTo(L, Y(q.rt)); c.bezierCurveTo((L + Rr) / 2, Y(q.rt), (L + Rr) / 2, Y(q.rs), Rr, Y(q.rs)); c.stroke(); disc(c, L, Y(q.rt), 4, top ? C.cyan : '#6b7385'); disc(c, Rr, Y(q.rs), 4, top ? C.cyan : '#6b7385', q.rs < 5 ? C.gold : null); });
    c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.left'), 10, 16); c.textAlign = 'right'; c.fillText(t('ch3.cv.right'), w - 10, 16);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3P', 'c3K', 'c3L'], go); $('#c3C').addEventListener('change', go);
  [['c3A', 0.21], ['c3B', 0.45], ['c3D', 0.52], ['c3E', 0.65]].forEach(([id, v]) => $('#' + id).addEventListener('click', () => { $('#c3P').value = v; go(); }));
  $('#c3New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: equal people, unequal years ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; let R;
  function sync() {
    const kind = radio('c5S'), k = num('c5K'); R = M.year({ kind, k }); put('#c5Ko', String(k)); put('#c5Top5', pct(R.top5, 0)); put('#c5Top1', pct(R.top1, 1)); put('#c5P95', u('x', fmt(R.p95 / R.med, 1)));
    putHTML('#c5Say', t('ch5.say.' + (R.top5 > 0.12 ? 'stars' : 'flat'), { top5: pct(R.top5, 0), k }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), k = R.P.k, hi = Math.max(2, Math.min(5, R.quant(0.99) / k * 1.1)), N = 90, bins = new Array(N).fill(0), bw = hi / N;
    R.pmf.forEach((p, i) => { if (i === R.pmf.length - 1) return; const a = R.mid(i) / k - R.h / k / 2, z = a + R.h / k; for (let j = Math.max(0, Math.floor(a / bw)); j <= Math.min(N - 1, Math.floor(z / bw)); j++) bins[j] += p * Math.max(0, Math.min(z, (j + 1) * bw) - Math.max(a, j * bw)) / (z - a); });
    const top = Math.max(...bins) * 1.08, f = frame(w, h, [48, 18, 46, 20], 0, hi, 0, top), cut = R.p95; grid(c, f, ticks(hi, 6), [], tick); axes(c, f, t('ch5.cv.x'));
    bins.forEach((v, j) => { c.fillStyle = (j + 0.5) * bw >= cut ? C.gold : 'rgba(99,199,230,.55)'; c.fillRect(f.X(j * bw), f.Y(v), f.X(bw) - f.X(0) - 0.5, f.B - f.Y(v)); });
    vline(c, f, 1, C.mute, [4, 4]); key(c, f, [[C.gold, t('ch5.cv.top')], [C.mute, t('ch5.cv.avg')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5K'], go); onRadio('c5S', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: one in ten from every team ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; let R, D, seed = 5;
  function sync() {
    const n = num('c6N'), P = { n, k: n / 10, r: num('c6R'), tau: num('c6T') }; R = M.quota(P); D = M.quotaDraw(P, seed); put('#c6No', String(n)); put('#c6Ro', fmt(P.r, 2)); put('#c6To', pct(P.tau, 0));
    put('#c6Hit', pct(R.hit, 0)); put('#c6None', pct(R.none, 0)); put('#c6Above', pct(R.above, 0)); put('#c6Draw', `${D.hit} / ${D.quota}`);
    putHTML('#c6Say', t('ch6.say.line', { hit: pct(R.hit, 0), miss: pct(1 - R.hit, 0), none: pct(R.none, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [64, 12, 30, 12], 0, 10, -3.4, 3.4), W = (f.R - f.L) / 10; const lim = Math.max(...D.all.filter(p => p.low).map(p => p.th));
    for (let j = 0; j < 10; j++) { c.fillStyle = 'rgba(255,255,255,.03)'; c.fillRect(f.X(j) + 2, f.T, W - 4, f.B - f.T); } c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(f.L, f.Y(lim)); c.lineTo(f.R, f.Y(lim)); c.stroke(); c.setLineDash([]);
    D.all.slice().sort((a, b) => (a.lab ? 1 : 0) - (b.lab ? 1 : 0)).forEach(p => disc(c, f.X(p.j + 0.5) + W * 0.3 * (((p.i * 7) % 5) / 2 - 1), f.Y(M.clamp(p.th, -3.3, 3.3)), 4, p.low ? C.gold : '#6b7385', p.lab ? C.red : null));
    c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch6.cv.x'), (f.L + f.R) / 2, f.B + 16); key(c, f, [[C.red, t('ch6.cv.lab')], [C.gold, t('ch6.cv.low')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6N', 'c6R', 'c6T'], go); $('#c6New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: rank and yank over twenty years ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; let R;
  function sync() {
    const P = { f: num('c7F'), r: num('c7R'), v: num('c7V'), h: num('c7H'), c: num('c7C'), m: num('c7M') }; R = M.yank(P); put('#c7Fo', pct(P.f, 0)); put('#c7Ro', fmt(P.r, 2)); put('#c7Vo', pct(P.v, 0)); put('#c7Ho', sgn(P.h, 1)); put('#c7Co', fmt(P.c, 1)); put('#c7Mo', sgn(P.m, 2));
    put('#c7One', sgn(R.first, 2)); put('#c7Five', sgn(R.five, 2)); put('#c7Last', sgn(R.last, 2)); put('#c7Wrong', P.f ? pct(R.wrong, 0) : '–'); put('#c7Net', sgn(R.net[20], 2));
    const be = R.net.findIndex((v, i) => i > 0 && v > 0), k = !P.f ? 'none' : be < 0 ? 'never' : be > 1 ? 'later' : 'gain'; putHTML('#c7Say', t('ch7.say.' + k, { five: sgn(R.five, 2), last: sgn(R.last, 2), y: be, net: sgn(R.net[20], 2), wrong: pct(R.wrong, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), net = R.net.map((v, i) => (i ? v : null)), all = R.gain.concat(R.net.slice(1)), hi = Math.max(0.5, ...all) * 1.08, lo = Math.min(-0.1, ...all) * 1.08, f = frame(w, h, [64, 18, 46, 52], 0, 20, lo, hi), step = hi - lo > 1.6 ? 0.5 : 0.25, ys = []; for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ys.push(v);
    grid(c, f, [0, 5, 10, 15, 20], ys, tick, v => sgn(v, 2)); axes(c, f, t('ch7.cv.x')); c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke(); const xs = R.gain.map((v, i) => i);
    curve(c, f, xs, i => i, i => R.gain[i], C.cyan, 2.6); curve(c, f, xs, i => i, i => net[i], C.gold, 2.6); key(c, f, [[C.cyan, t('ch7.cv.gain')], [C.gold, t('ch7.cv.net')]]); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), 12, 48);
  } });
  onIn(['c7F', 'c7R', 'c7V', 'c7H', 'c7C', 'c7M'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: who gets promoted ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; let R; const COL = { best: C.gold, random: C.mute, worst: C.red, fit: C.green };
  function sync() {
    const carry = num('c9C'); R = M.promote({ carry }); put('#c9Co', fmt(carry, 1)); for (const r of M.RULES) put('#c9' + r[0].toUpperCase() + r.slice(1), sgn(R.gain[r], 1));
    const g = R.gain, k = g.best < 0 ? 'low' : g.best < g.fit ? 'mid' : 'high'; putHTML('#c9Say', t('ch9.say.' + k, { best: sgn(g.best, 1), random: sgn(g.random, 1), fit: sgn(g.fit, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [64, 18, 46, 46], 0, 200, 56, 86), at = 48; grid(c, f, [0, 50, 100, 150, 200], [60, 70, 80], tick, tick); axes(c, f, t('ch9.cv.x')); const xs = Array.from({ length: 201 }, (_, i) => i);
    for (const r of ['random', 'worst', 'fit', 'best']) curve(c, f, xs, i => i, i => R.path[r][i], COL[r], 2.2); key(c, f, M.RULES.map(r => [COL[r], t('ch9.cv.' + r)])); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.y'), 12, at);
  } });
  onIn(['c9C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
