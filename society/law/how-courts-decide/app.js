/* How courts decide: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CourtModels;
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
const disc = (c, x, y, r, col, ring) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill(); if (ring) { c.strokeStyle = ring; c.lineWidth = 2; c.stroke(); } };

/* ───────── ch3: a bar between two hills ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let R;
  function sync() {
    const P = { p: num('c3P') / 100, d: num('c3D'), g: num('c3G') / 100 }; R = M.threshold(P); put('#c3Po', pct(P.p, 0)); put('#c3Do', fmt(P.d, 1)); put('#c3Go', pct(P.g, 0));
    const dw = R.wrong < 9.5 ? 1 : 0, ratio = fmt(R.ratio, R.ratio < 9.5 && Math.abs(R.ratio - Math.round(R.ratio)) > 0.05 ? 1 : 0);
    put('#c3Wrong', fmt(R.wrong, dw)); put('#c3Freed', fmt(R.freed, 0)); put('#c3Ratio', ratio); put('#c3Among', pct(R.among, 1));
    putHTML('#c3Say', t('ch3.say.' + (P.p < 0.7 ? 'low' : P.p > 0.955 ? 'high' : 'mid'), { wrong: fmt(R.wrong, dw), freed: fmt(R.freed, 0), ratio }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = R.P, f = frame(w, h, [48, 18, 46, 18], -3.2, P.d + 3.2, 0, 0.42), inn = x => M.pdf(x) * (1 - P.g), gu = x => M.pdf(x - P.d) * P.g, xs = []; for (let i = 0; i <= 240; i++) xs.push(f.x0 + (f.x1 - f.x0) * i / 240);
    const fill = (fn, a, b, col) => { if (b <= a) return; c.fillStyle = col; c.beginPath(); c.moveTo(f.X(a), f.B); for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; c.lineTo(f.X(x), f.Y(fn(x))); } c.lineTo(f.X(b), f.B); c.fill(); }, x = M.clamp(R.x, f.x0, f.x1);
    fill(gu, f.x0, x, 'rgba(99,199,230,.4)'); fill(inn, x, f.x1, 'rgba(240,122,109,.75)');
    curve(c, f, xs, v => v, gu, C.cyan, 2.4); curve(c, f, xs, v => v, inn, C.red, 2.4); axes(c, f, t('ch3.cv.x')); vline(c, f, x, C.gold);
    key(c, f, [[C.red, t('ch3.cv.in')], [C.cyan, t('ch3.cv.gu')], [C.gold, t('ch3.cv.line')]]);
  } });
  const go = () => { sync(); S.dirty = true; }, set = v => { $('#c3P').value = v; go(); }; onIn(['c3P', 'c3D', 'c3G'], go); $('#c3Even').addEventListener('click', () => set(50)); $('#c3Ten').addEventListener('click', () => set(91)); langHooks.push(sync); sync();
})();

/* ───────── ch5: after a match ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; let R;
  const near1 = v => (v > 0.9995 ? '>99.9%' : v < 0.0005 ? '<0.1%' : pct(v, v > 0.995 || v < 0.0995 ? 1 : 0)), big = k => fmt(Math.pow(10, k), 0);
  function sync() {
    const P = { m: num('c5M'), n: num('c5N'), r: num('c5R') }; R = M.match(P); put('#c5Mo', t('ch5.unit.one', { v: big(P.m) })); put('#c5No', big(P.n)); put('#c5Ro', t('ch5.unit.x', { v: big(P.r) }));
    const o = R.others < 0.001 ? '<0.001' : fmt(R.others, R.others >= 9.5 ? 0 : R.others >= 0.095 ? 1 : 3); put('#c5Others', o); put('#c5Prob', near1(R.prob)); put('#c5Not', near1(1 - R.prob));
    putHTML('#c5Say', t('ch5.say.' + (R.prob >= 0.95 ? 'strong' : R.prob < 0.5 && R.others >= 1 && !P.r ? 'weak' : 'mid'), { others: o, prob: near1(R.prob).replace('<', '&lt;') }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [48, 24, 46, 48], 2, 9, 0, 1), P = R.P, xs = Array.from({ length: 141 }, (_, i) => 2 + i / 20), sup = '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079';
    grid(c, f, w < 420 ? [2, 4, 6, 8] : [2, 3, 4, 5, 6, 7, 8, 9], [0, 0.25, 0.5, 0.75, 1], v => '10' + sup[v], v => pct(v, 0)); axes(c, f, t('ch5.cv.x')); curve(c, f, xs, x => x, () => 1 - Math.pow(10, -P.m), C.red, 2, [6, 4]);
    curve(c, f, xs, x => x, x => M.match({ m: P.m, n: x, r: P.r }).prob, C.gold, 2.8); vline(c, f, P.n, C.dimfill); disc(c, f.X(P.n), f.Y(R.prob), 6, C.gold, C.ink); key(c, f, [[C.gold, t('ch5.cv.true')], [C.red, t('ch5.cv.fall')]]);
  } });
  onIn(['c5M', 'c5N', 'c5R'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: how many people, how many votes ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; let R;
  function sync() {
    const n = num('c7N'), kEl = $('#c7K'); if (Number(kEl.value) > n) kEl.value = n; const P = { n, k: num('c7K'), q: num('c7Q') / 100, c: num('c7C') / 100 }; R = M.panel(P);
    put('#c7No', String(n)); put('#c7Ko', String(P.k)); put('#c7Qo', pct(P.q, 0)); put('#c7Co', pct(P.c, 0)); const p = v => (v < 0.0005 ? '<0.1%' : pct(v, v < 0.0995 ? 1 : 0)), floor = P.c * (1 - P.q);
    put('#c7Rule', `${P.k} / ${n}`); put('#c7Wrong', p(R.wrong)); put('#c7Missed', p(R.missed));
    putHTML('#c7Say', t('ch7.say.' + (floor > 0.6 * R.wrong && floor > 0 ? 'floor' : R.missed > 0.25 ? 'hard' : 'easy'), { k: P.k, n, wrong: p(R.wrong).replace('<', '&lt;'), missed: p(R.missed).replace('<', '&lt;'), floor: p(floor).replace('<', '&lt;') }));
    for (const id in M.RULES) $('#c7' + id).setAttribute('aria-pressed', String(M.RULES[id][0] === n && M.RULES[id][1] === P.k));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = R.P.n, top = Math.max(...R.guilty, ...R.innocent), hi = top > 0.6 ? 1 : top > 0.3 ? 0.6 : 0.3, f = frame(w, h, [48, 18, 46, 44], -0.6, n + 0.6, 0, hi), u = (f.R - f.L) / (n + 1.2), b = Math.min(18, u * 0.38);
    const xs = Array.from({ length: n + 1 }, (_, i) => i).filter(i => n < 9 || i % 2 === n % 2); grid(c, f, [], [0, hi / 3, 2 * hi / 3, hi], v => v, v => pct(v, 0)); axes(c, f, t('ch7.cv.x')); c.textAlign = 'center'; c.fillStyle = C.mute; xs.forEach(i => c.fillText(String(i), f.X(i), f.B + 14));
    c.fillStyle = 'rgba(233,185,73,.08)'; c.fillRect(f.X(R.P.k - 0.5), f.T, f.R - f.X(R.P.k - 0.5), f.B - f.T);
    for (let i = 0; i <= n; i++) { c.fillStyle = C.red; c.fillRect(f.X(i) - b - 0.5, f.Y(R.innocent[i]), b, f.B - f.Y(R.innocent[i])); c.fillStyle = C.cyan; c.fillRect(f.X(i) + 0.5, f.Y(R.guilty[i]), b, f.B - f.Y(R.guilty[i])); }
    vline(c, f, R.P.k - 0.5, C.gold); key(c, f, [[C.red, t('ch7.cv.in')], [C.cyan, t('ch7.cv.gu')], [C.gold, t('ch7.cv.line')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7N', 'c7K', 'c7Q', 'c7C'], go);
  for (const id in M.RULES) $('#c7' + id).addEventListener('click', () => { $('#c7N').value = M.RULES[id][0]; $('#c7K').value = M.RULES[id][1]; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: the room to settle ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; let R; const neg = (x, d) => fmt(x, d).replace('-', '\u2212');
  function sync() {
    const P = { a: num('c9A') / 100, b: num('c9B') / 100, D: num('c9D'), C: num('c9C'), loser: radio('c9Who') === 'loser' }; R = M.settle(P); put('#c9Ao', pct(P.a, 0)); put('#c9Bo', pct(P.b, 0)); put('#c9Do', fmt(P.D, 0)); put('#c9Co', fmt(P.C, 0));
    const d = [R.min, R.max].every(v => Math.abs(v - Math.round(v)) < 1e-6) ? 0 : 1, no = R.gap < 1e-9; put('#c9Min', neg(R.min, d)); put('#c9Max', neg(R.max, d)); put('#c9Gap', no ? '\u2013' : fmt(R.gap, d)); putHTML('#c9Say', t('ch9.say.' + (no ? 'none' : 'deal'), { min: neg(R.min, d), max: neg(R.max, d), gap: no ? '' : fmt(R.gap, d) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), hi = R.P.D + 2 * R.P.C, lo = Math.min(0, R.min), f = frame(w, h, [48, 24, 46, 24], lo, hi, 0, 1), y = (f.T + f.B) / 2, s = nice(hi - lo), st = (hi - lo) / s > (w < 420 ? 5 : 8) ? 2 * s : s, ok = R.gap > 0, a = f.X(Math.min(R.min, R.max)), b = f.X(Math.max(R.min, R.max));
    c.strokeStyle = C.line; c.lineWidth = 2; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'center'; for (let v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) { c.fillText(neg(v, 0), f.X(v), f.B + 14); c.fillRect(f.X(v) - 0.5, f.B - 4, 1, 8); }
    c.textAlign = 'right'; c.fillText(t('ch9.cv.x'), f.R, f.B + 32); c.fillStyle = ok ? 'rgba(122,214,160,.35)' : 'rgba(240,122,109,.3)'; c.fillRect(a, y - 26, b - a, f.B - y + 26);
    const bar = (v, col) => { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(f.X(v), y - 44); c.lineTo(f.X(v), f.B); c.stroke(); }; bar(R.min, C.cyan); bar(R.max, C.gold); key(c, f, [[C.cyan, t('ch9.cv.min')], [C.gold, t('ch9.cv.max')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9A', 'c9B', 'c9D', 'c9C'], go); onRadio('c9Who', go); langHooks.push(sync); sync();
})();

/* ───────── ch10: a judge who is never hungry ───────── */
(() => {
  const cv = $('#c10Cv'); if (!cv) return; let R, G = 0; const mean = M.gammaMean;
  function sync() {
    const P = { L: num('c10L'), f: num('c10F') / 100, extra: num('c10V') }; if (!R || R.k !== JSON.stringify(P)) { R = M.session({ L: P.L, f: P.f, fav: M.SES.un + P.extra / mean }); R.k = JSON.stringify(P); }
    put('#c10Lo', fmt(P.L, 0)); put('#c10Fo', pct(P.f, 0)); put('#c10Vo', fmt(P.extra, 1)); G = R.drop; put('#c10First', pct(R.first, 0)); put('#c10Last', pct(R.last, 0)); put('#c10Drop', fmt(Math.round(R.first * 100) - Math.round(R.last * 100), 0).replace('-', '\u2212'));
    putHTML('#c10Say', t('ch10.say.' + (G > 0.045 ? 'drop' : 'flat'), { first: pct(R.first, 0), last: pct(R.last, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = Math.max(6, R.lastJ), f = frame(w, h, [48, 18, 46, 44], 0.4, n + 0.6, 0, 0.7), top = R.rows[0].n, xs = Array.from({ length: n }, (_, i) => i + 1).filter(i => n < 11 || i % 2);
    grid(c, f, xs, [0, 0.2, 0.4, 0.6], v => String(v), v => pct(v, 0)); axes(c, f, t('ch10.cv.x')); curve(c, f, [f.x0, f.x1], x => x, () => M.SES.share, C.mute, 1.6, [5, 4]); curve(c, f, R.rows, r => r.j, r => r.v, C.gold, 1.6);
    R.rows.forEach(r => disc(c, f.X(r.j), f.Y(r.v), 2.5 + 6 * Math.sqrt(r.n / top), C.gold)); key(c, f, [[C.gold, t('ch10.cv.y')], [C.mute, t('ch10.cv.true')]]);
  } });
  onIn(['c10L', 'c10F', 'c10V'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
