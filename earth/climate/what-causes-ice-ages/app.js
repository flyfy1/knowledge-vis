/* What caused the ice ages: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.IceModels;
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
const clamp = M.clamp;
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
function loop(now) {
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
  for (const [col, label, pt] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    if (pt) { c.fillStyle = col; c.beginPath(); c.arc(x + 7, y, 3, 0, 7); c.fill(); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const say = (sel, key, vars) => putHTML(sel, t(key, vars));
const text = (c, s, x, y, col, al) => { c.fillStyle = col || C.mute; c.textAlign = al || 'left'; c.fillText(s, x, y); };

/* ───────── ch4: three sliders give the summer sunlight ───────── */
(() => {
  const cv = $('#c4Cv'), PRE = { c4Now: 0, c4Melt: -11, c4Grow: -116 }; let o = null;
  const near = p => ((p + 270) % 360 + 360) % 360, today = M.orbit(0);
  function read() { return { e: num('c4E'), tilt: num('c4T'), om: (near(num('c4P')) + 180) % 360 }; }
  function sync() {
    o = read(); const j = M.daily(o, 65, 90), s = M.daily(o, -65, 270), p = num('c4P'), mon = Math.floor(((p / 360 * 365.25 + 20.5) % 365.25) / 30.4375) % 12;
    put('#c4Eo', fmt(o.e, 4)); put('#c4To', u('deg', fmt(o.tilt, 2))); put('#c4Po', t('mon.' + mon));
    put('#c4J', u('w', fmt(j, 0))); put('#c4S', u('w', fmt(s, 0))); put('#c4Y', u('w', fmt(M.yearMean(o), 2))); put('#c4D', u('day', fmt(M.summerDays(o), 0)));
    say('#c4Say', 'ch4.say.' + (Math.abs(j - NOWJ) < 0.5 ? 'same' : j < M_LO || j > M_HI ? 'out' : j < 455 ? 'low' : j > 520 ? 'high' : 'mid'), { j: fmt(j, 0), d: fmt(Math.abs(j - NOWJ), 0), s: t(j >= NOWJ ? 'ch4.more' : 'ch4.less') });
  }
  const past = M.juneSeries().slice(0, 801), M_LO = Math.min(...past) - 0.5, M_HI = Math.max(...past) + 0.5, NOWJ = M.june65(0);
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = h * 0.46, cx = w / 2, cy = top / 2 + 6, R = Math.min(w * 0.36, top * 0.7), q = 0.62, stretch = 5 * o.e;
    // the orbit seen at a slant. Its shape is exaggerated: the Sun sits 5 x eccentricity away from the middle. June on the left, December on the right
    const pos = lon => { const v = (lon - near(num('c4P'))) * M.RAD, r = R * (1 - stretch * stretch) / (1 + stretch * Math.cos(v)), a = (lon - 270) * M.RAD; return [r * Math.cos(a), -r * Math.sin(a) * q]; };
    const pts = []; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i <= 120; i++) { const p = pos(i * 3); pts.push(p); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    const ox = cx - (x0 + x1) / 2, oy = cy - (y0 + y1) / 2; c.strokeStyle = C.line; c.lineWidth = 1.5; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(ox + p[0], oy + p[1]) : c.moveTo(ox + p[0], oy + p[1])); c.stroke();
    dot(c, ox, oy, 9, C.gold);
    const ball = (lon, key, al) => { const p = pos(lon), x = ox + p[0], y = oy + p[1], r = 8; dot(c, x, y, r, '#3f7fa8'); c.strokeStyle = C.red; c.lineWidth = 2; const a = (o.tilt - 0) * M.RAD; c.beginPath(); c.moveTo(x - 14 * Math.sin(a), y + 14 * Math.cos(a)); c.lineTo(x + 14 * Math.sin(a), y - 14 * Math.cos(a)); c.stroke(); if (w < 480) text(c, t(key), clamp(x, 34, w - 34), y + 26, C.ink, 'center'); else text(c, t(key), x + (al === 'right' ? -18 : 18), y, C.ink, al); };
    ball(90, 'ch4.cv.jun', 'right'); ball(270, 'ch4.cv.dec', 'left');
    const f = frame(w, h, [top + 40, 12, 40, 44], 0, 360, 0, 600); grid(c, f, [], [0, 200, 400, 600], String, v => fmt(v, 0)); axes(c, f, '', t('ch4.cv.y'));
    [['mar', 0], ['jun', 90], ['sep', 180], ['decs', 270]].forEach(([k, x]) => { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); text(c, t('ch4.cv.' + k), f.X(x) + (x ? 0 : 0), f.B + 14, C.mute, x ? 'center' : 'left'); });
    const cur = a => Array.from({ length: 121 }, (_, i) => [i * 3, M.daily(a, 65, i * 3)]); curve(c, f, cur(today), C.mute, 1.6, [5, 4]); curve(c, f, cur(o), C.cyan, 2.6); dot(c, f.X(90), f.Y(M.daily(o, 65, 90)), 5, C.gold);
    c.setLineDash([5, 4]); c.strokeStyle = C.mute; c.beginPath(); c.moveTo(f.R - 14 - c.measureText(t('ch4.cv.now')).width - 8, f.B + 31); c.lineTo(f.R - c.measureText(t('ch4.cv.now')).width - 5, f.B + 31); c.stroke(); c.setLineDash([]); text(c, t('ch4.cv.now'), f.R, f.B + 31, C.mute, 'right');
  } });
  const all = () => { sync(); S.dirty = true; }; onIn(['c4E', 'c4T', 'c4P'], all);
  for (const [id, k] of Object.entries(PRE)) $('#' + id).addEventListener('click', () => { const a = M.orbit(k); setv('c4E', a.e); setv('c4T', a.tilt); setv('c4P', Math.round((a.om - 90 + 360) % 360)); all(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: ice and reflection. The state is kept: where the edge rests depends on where it was ───────── */
(() => {
  const cv = $('#c5Cv'), Q0 = M.EBM.Q; let y = 0.95, E = null, br = null;
  function sync() {
    const q = num('c5Q') / 100, b = num('c5B'); if (b !== br) { br = b; E = M.ebm(b); } y = E.settle(y, Q0 * q);
    const lat = M.latOf(y), T = E.Tbar(Q0 * q, y), less = M.latOf(E.settle(y, Q0 * q * 0.99)), d = lat - less, cap = y > 0 && y < 1;
    put('#c5Qo', u('pct', fmt(q * 100, 1))); put('#c5Bo', u('pct', fmt(b * 100, 0)));
    put('#c5L', y >= 1 ? t('ch5.free') : y <= 0 ? t('ch5.all') : u('degN', fmt(lat, 0))); put('#c5M', u('c', fmt(T, 0))); put('#c5X', y <= 0 ? t('na') : less <= 0 ? t('ch5.over') : u('deg', fmt(d, 1)));
    say('#c5Say', 'ch5.say.' + (y >= 1 ? 'free' : y <= 0 ? (q >= E.qFold / Q0 ? 'stuck' : 'all') : b < 0.33 ? 'dark' : 'cap'), { l: fmt(lat, 0), q: fmt(q * 100, 1), z: fmt(E.qIced / Q0 * 100, 0) });
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [28, 14, 50, 44], 85, 135, 0, 90); grid(c, f, [90, 100, 110, 120, 130], [0, 30, 60, 90], v => v + '%', v => v + '°'); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    const st = [], un = []; for (let i = 1; i < 400; i++) { const z = i / 400, p = [E.qOf(z) / Q0 * 100, M.latOf(z)]; (z >= E.yFold ? st : un).push(p); }
    curve(c, f, un, C.mute, 1.6, [5, 5]); curve(c, f, st, C.cyan, 3); curve(c, f, [[E.qFree / Q0 * 100, 90], [140, 90]], C.green, 4); curve(c, f, [[80, 0], [E.qIced / Q0 * 100, 0]], C.violet, 4);
    text(c, t('ch5.free'), f.X(112), f.Y(84), C.green); text(c, t('ch5.cv.cap'), f.X(112), f.Y(62), C.cyan); text(c, t('ch5.cv.frozen'), f.X(112), f.Y(9), C.violet);
    dot(c, f.X(num('c5Q')), f.Y(M.latOf(y)), 8, C.gold);
    const R = Math.min(34, w * 0.1), gx = f.R - R - 6, gy = f.Y(36); dot(c, gx, gy, R, '#2d6a94'); c.save(); c.beginPath(); c.arc(gx, gy, R, 0, 7); c.clip(); c.fillStyle = '#e4eff5'; const z = y * R; if (y < 1) { c.fillRect(gx - R, gy - R, 2 * R, R - z); c.fillRect(gx - R, gy + z, 2 * R, R - z); } c.restore();
  } });
  const all = () => { sync(); S.dirty = true; }; onIn(['c5Q', 'c5B'], all); $('#c5R').addEventListener('click', () => { setv('c5Q', 100); setv('c5B', 0.62); y = 0.95; all(); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: can the follower push? ───────── */
(() => {
  const cv = $('#c6Cv'); let R = null;
  function sync() {
    const g = num('c6G'), w = num('c6W'); R = M.lag({ gain: g, wait: w / 1000 });
    put('#c6Go', u('pct', fmt(g * 100, 0))); put('#c6Wo', u('yr', fmt(w, 0))); put('#c6L', u('yr', fmt(Math.round(R.behind / 10) * 10, 0))); put('#c6E', u('x', fmt(R.end, 2))); put('#c6S', u('pct', fmt(g * 100, 0)));
    say('#c6Say', 'ch6.say.' + (g === 0 ? 'none' : 'some'), { l: fmt(Math.round(R.behind / 10) * 10, 0), x: fmt(R.end, 2), p: fmt(g * 100, 0) });
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [46, 22, 46, 40], 0, 24, 0, 2.5); grid(c, f, [0, 6, 12, 18, 24], [0, 1, 2], v => fmt(v * 1000, 0), String); axes(c, f, t('ch6.cv.x'), '');
    const P = k => R.t.map((x, i) => [x, R[k][i]]); curve(c, f, P('F'), C.mute, 2, [5, 4]); curve(c, f, P('T'), C.red, 2.8); curve(c, f, P('C'), C.gold, 2.8);
    let x = f.L; for (const [col, k] of [[C.mute, 'f'], [C.red, 't'], [C.gold, 'c']]) { const s = t('ch6.cv.' + k), W = c.measureText(s).width + 26; const row = k === 'c' && w < 420 ? 1 : 0; const X = row ? f.L : x; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(X, 12 + row * 18); c.lineTo(X + 14, 12 + row * 18); c.stroke(); text(c, s, X + 18, 12 + row * 18, col); x += W; }
  } });
  onIn(['c6G', 'c6W'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: Imbrie & Imbrie, driven by the computed orbit ───────── */
const LRP = Array.from({ length: 801 }, (_, i) => M.lr(800 - i)), LRB = M.bands(LRP.slice(200), 1);
(() => {
  const cv = $('#c7Cv'); let R = null; const rec = M.norm(LRP), js = M.juneSeries();
  function sync() {
    const T = num('c7T'), b = num('c7B'); R = M.imbrie({ Tm: T, b }); const y = R.y.slice(0, 801), r = M.corr(y, LRP), p = M.bands(y.slice(200), 1).p100;
    put('#c7To', u('kyr', T)); put('#c7Bo', fmt(b, 2)); put('#c7G', u('kyr', fmt(R.grow, 1))); put('#c7M', u('kyr', fmt(R.melt, 1))); put('#c7R', fmt(r, 2)); put('#c7P', t('ch7.pair', { a: fmt(p * 100, 0), b: fmt(LRB.p100 * 100, 0) }));
    say('#c7Say', 'ch7.say.' + (b < 0.01 ? 'sym' : 'saw'), { k: fmt(R.grow / R.melt, 1), a: fmt(p * 100, 0), b: fmt(LRB.p100 * 100, 0) });
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), a = -400, b = 50, i0 = a + 800, i1 = b + 800, th = h * 0.24, f1 = frame(w, 34 + th, [26, 12, 8, 20], a, b, 430, 560), f2 = frame(w, h, [34 + th + 30, 12, 42, 20], a, b, -3.9, 2.6);
    grid(c, f1, [], [], String, String); axes(c, f1, '', t('ch7.cv.j')); curve(c, f1, js.slice(i0, i1 + 1).map((v, i) => [a + i, v]), C.gold, 1.8);
    grid(c, f2, [-400, -300, -200, -100, 0], [], v => v ? '−' + -v : '0', String); axes(c, f2, t('ch7.cv.x'), t('ch7.cv.ice'));
    curve(c, f2, rec.slice(i0).map((v, i) => [a + i, v]), C.mute, 2); const m = M.norm(R.y.slice(0, 801)), mm = M.mean(R.y.slice(0, 801)), sd = Math.sqrt(M.mean(R.y.slice(0, 801).map(v => (v - mm) ** 2))); curve(c, f2, R.y.slice(i0, i1 + 1).map((v, i) => [a + i, (v - mm) / sd]), C.cyan, 2.6); void m;
    c.strokeStyle = C.ink; c.setLineDash([3, 4]); c.lineWidth = 1; for (const f of [f1, f2]) { c.beginPath(); c.moveTo(f.X(0), f.T); c.lineTo(f.X(0), f.B); c.stroke(); } c.setLineDash([]);
    legend(c, { L: f2.L - 8, R: f2.R, T: f2.B - 22 }, [[C.cyan, t('ch7.cv.m')], [C.mute, t('ch7.cv.r')]]);
  } });
  onIn(['c7T', 'c7B'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch8: which rhythm is strongest? ───────── */
(() => {
  const cv = $('#c8Cv'), PER = Array.from({ length: 181 }, (_, i) => 15 * Math.pow(200 / 15, i / 180)); let W = null, B = null, P = null;
  function sync() {
    const k = radio('c8k'), s = num('c8S'); W = M.windowOf(k, s); B = M.bands(W, 2); P = M.spectrum(W, 2, PER); document.getElementById('c8S').disabled = k === 'made';
    put('#c8So', k === 'made' ? t('na') : t('ch8.range', { a: fmt(s, 0), b: fmt(s + 600, 0) })); put('#c8A', u('pct', fmt(B.p100 * 100, 0))); put('#c8B', u('pct', fmt(B.p41 * 100, 0))); put('#c8C', u('pct', fmt(B.p21 * 100, 0)));
    const top = Object.entries(B).sort((a, b) => b[1] - a[1])[0]; say('#c8Say', 'ch8.say.' + (k === 'made' ? 'made' : top[1] < 0.35 ? 'mix' : top[0]));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), k = radio('c8k'), s = k === 'made' ? 0 : num('c8S'), th = h * 0.32, up = W.map(v => -v), lo = Math.min(...up), hi = Math.max(...up), f1 = frame(w, 26 + th, [26, 20, 0, 20], 600, 0, lo, hi), f2 = frame(w, h, [26 + th + 58, 20, 42, 20], 0, 1, 0, Math.max(...P) * 1.18);
    grid(c, f1, [600, 400, 200, 0], [], v => (k === 'made' ? fmt(v, 0) : fmt(v + s, 0)), String); axes(c, f1, '', t(k === 'made' ? 'ch8.cv.made' : 'ch8.cv.rec')); curve(c, f1, up.map((v, i) => [i * 2, v]), C.cyan, 1.8);
    const lx = p => Math.log(p / 15) / Math.log(200 / 15); for (const [b, col] of [['p100', C.gold], ['p41', C.red], ['p21', C.violet]]) { const [a, z] = M.BANDS[b]; c.fillStyle = col; c.globalAlpha = 0.16; c.fillRect(f2.X(lx(a)), f2.T, f2.X(lx(z)) - f2.X(lx(a)), f2.B - f2.T); c.globalAlpha = 1; }
    axes(c, f2, t('ch8.cv.x'), t('ch8.cv.y')); for (const p of [20, 41, 100, 200]) text(c, String(p), f2.X(lx(p)) - (p === 200 ? 10 : 0), f2.B + 12, C.mute, 'center'); curve(c, f2, P.map((v, i) => [i / 180, v]), C.ink, 2.4);
  } });
  onIn(['c8S'], () => { sync(); S.dirty = true; }); onRadio('c8k', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch11: move the dates until it fits ───────── */
(() => {
  const cv = $('#c11Cv'), tg = M.target(); let seed = 3, R = null;
  function sync() {
    const k = radio('c11k'), m = num('c11M'); R = M.retune(k === 'cave' ? M.caveRec() : M.noise(seed), m); $('#c11N').disabled = k === 'cave';
    put('#c11Mo', u('yrs', fmt(m * 1000, 0))); put('#c11B', fmt(R.before, 2)); put('#c11A', fmt(R.after, 2)); put('#c11X', u('yrs', fmt(Math.max(...R.moves.map(Math.abs)) * 1000, 0)));
    say('#c11Say', 'ch11.say.' + k + (m ? '1' : '0'), { a: fmt(R.after, 2), b: fmt(R.before, 2) });
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [46, 12, 42, 20], -400, 0, -3.2, 3.2); grid(c, f, [-400, -300, -200, -100, 0], [], v => v ? '−' + -v : '0', String); axes(c, f, t('ch11.cv.x'), '');
    curve(c, f, tg.slice(0, 401).map((v, i) => [-i, v]), C.gold, 1.8); curve(c, f, R.rec.slice(0, 401).map((v, i) => [-i, v]), radio('c11k') === 'cave' ? C.green : C.cyan, 2);
    legend(c, { L: f.L - 8, R: f.R, T: 2 }, [[C.gold, t('ch11.cv.s')], [radio('c11k') === 'cave' ? C.green : C.cyan, t('ch11.cv.' + radio('c11k'))]]);
  } });
  const all = () => { sync(); S.dirty = true; }; onIn(['c11M'], all); onRadio('c11k', all); $('#c11N').addEventListener('click', () => { seed += 1; all(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
