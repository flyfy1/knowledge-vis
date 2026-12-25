/* How a young brain grows: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.GrowModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L - 34, f.T - 14); }
}
function grid(c, f, xs, ys, fx = String, fy = String) {
  c.font = FONT; c.lineWidth = 1; c.fillStyle = C.mute; c.strokeStyle = C.grid;
  for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.textAlign = 'right'; c.fillText(fy(y), f.L - 6, f.Y(y)); }
  for (const x of xs) { c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.textAlign = 'center'; c.fillText(fx(x), f.X(x), f.B + 13); }
}
function path(c, pts, col, w = 2.4, dash) {
  c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); };
const DASH = [7, 5], DOT = [2, 4];
const on = id => document.getElementById(id).checked;
const pc = (x, d = 0) => u('pct', fmt(100 * x, d));
/* legend rows with dashes or marks, so nothing is told by colour alone */
function keyRows(c, x0, x1, y, items) {
  let x = x0; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, how] of items) {
    const w = c.measureText(label).width + 44; if (x + w > x1 && x > x0) { x = x0; y += 18; }
    if (typeof how === 'string') mark(c, x + 12, y, col, how); else path(c, [[x, y], [x + 24, y]], col, 2.4, how);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(label, x + 29, y); x += w;
  }
  return y + 18;
}
const note = (c, s) => { c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(s, 14, 14); };   /* what is invented, said on the canvas itself */
function mark(c, x, y, col, how) {
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2; c.beginPath();
  if (how === 'dot') { c.arc(x, y, 4.5, 0, 7); c.fill(); } else if (how === 'sq') { c.rect(x - 4, y - 4, 8, 8); c.fillStyle = C.bg; c.fill(); c.stroke(); } else if (how === 'ring') { c.arc(x, y, 5, 0, 7); c.fillStyle = C.bg; c.fill(); c.stroke(); } else if (how === 'band') { c.globalAlpha = 0.3; c.fillRect(x - 12, y - 6, 24, 12); c.globalAlpha = 1; } else if (how === 'bar') c.fillRect(x - 12, y - 5, 24, 10);
}
const ageS = a => (a < 1.95 ? (fmt(12 * a) === '1' ? t('u.mo1') : u('mo', fmt(12 * a))) : u('yr', fmt(a, 1)));
const later = fn => { let w = 0; return () => { if (w) return; w = requestAnimationFrame(() => { w = 0; fn(); }); }; };

/* ───────── ch2: made and removed ───────── */
(() => {
  const cv = $('#c2Cv'), X = a => Math.log(1 + a / 0.4), TK = [[0, 'birth'], [0.5, 'm6'], [1, 'y1'], [2, 'y2'], [5, 'y5'], [10, 'y10'], [20, 'y20']];
  let key = '', o = null;
  const read = () => {
    const r = radio('c2r'), a = num('c2A'), k = num('c2K'), h = num('c2H'), id = [r, a, k, h].join(); if (id === key) return o; key = id; const F = M.FIT[r];
    o = { r, a, k, h, m: M.run({ ...F, A: F.A * a / 100, k: F.k * k / 100, base: F.k * 100, H: h }) }; o.kind = o.m.peak <= 101.5 ? 'flat' : o.m.peakAge > 15 ? 'stay' : h > 0 ? 'hid' : 'std'; return o;
  };
  function sync() {
    const o = read(), m = o.m, flat = o.kind === 'flat'; put('#c2Ao', pc(o.a / 100)); put('#c2Ko', pc(o.k / 100)); put('#c2Ho', fmt(o.h));
    put('#c2P', flat ? t('ch2.none') : o.kind === 'stay' ? t('ch2.never') : ageS(m.peakAge)); put('#c2T', fmt(m.peak)); put('#c2M', fmt(m.made16)); put('#c2G', fmt(m.gone16));
    putHTML('#c2Say', t('ch2.say.' + o.kind, { p: ageS(m.peakAge), t: fmt(m.peak), l: fmt(m.peak - m.at(16)), h: fmt(16 * o.h), g: fmt(m.gone16), m: fmt(m.made16) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), m = o.m, H1 = h * 0.56, small = w < 420;
    let y = keyRows(c, 14, w - 10, 16, [[C.gold, t('ch2.cv.s'), null], [C.mute, t('ch2.cv.ad'), DOT]]);
    const top = Math.max(200, Math.ceil(m.peak / 50) * 50), st = top > 400 ? 200 : top > 250 ? 100 : 50, f = frame(w, H1, [y + 8, 14, 8, 44], 0, X(20), 0, top), ys = []; for (let v = 0; v <= top; v += st) ys.push(v);
    grid(c, f, TK.map(q => X(q[0])), ys, () => ''); axes(c, f);
    path(c, [[f.L, f.Y(100)], [f.R, f.Y(100)]], C.mute, 1.6, DOT); const pts = Array.from({ length: 241 }, (_, i) => { const a = 0.4 * (Math.exp(X(20) * i / 240) - 1); return [a, m.at(a)]; });
    path(c, pts.map(([a, v]) => [f.X(X(a)), f.Y(v)]), C.gold, 3); if (o.kind !== 'flat') mark(c, f.X(X(m.peakAge)), f.Y(m.peak), C.gold, 'ring');
    y = keyRows(c, 14, w - 10, H1 + 14, [[C.cyan, t('ch2.cv.m'), null], [C.red, t('ch2.cv.g'), DASH]]);
    const mk = pts.map(([a, v]) => [a, m.made(a), m.removed(v)]), hi = Math.max(60, ...mk.map(q => Math.max(q[1], q[2]))), ST = [20, 50, 100, 200, 400, 1000].find(q => hi / q <= 4.2) || 1000, Tp = ST * Math.ceil(hi / ST), g = frame(w, h, [y + 8, 14, 42, 44], 0, X(20), 0, Tp), gy = []; for (let v = 0; v <= Tp; v += ST) gy.push(v);
    grid(c, g, TK.map(q => X(q[0])), gy, () => ''); axes(c, g, t('ch2.cv.x')); c.textAlign = 'center'; c.fillStyle = C.mute; TK.forEach(([a, k], i) => { if (!small || i % 2 === 0) { c.textAlign = i ? (i === TK.length - 1 ? 'right' : 'center') : 'left'; c.fillText(t('ch2.tk.' + k), g.X(X(a)), g.B + 13); } });
    path(c, mk.map(q => [g.X(X(q[0])), g.Y(q[1])]), C.cyan, 2.4); path(c, mk.map(q => [g.X(X(q[0])), g.Y(q[2])]), C.red, 2.4, DASH);
    if (o.kind !== 'flat' && o.kind !== 'stay') for (const [a, b] of [[f.Y(m.peak) + 6, f.B], [g.T, g.B]]) path(c, [[g.X(X(m.peakAge)), a], [g.X(X(m.peakAge)), b]], C.gold, 1.2, DOT);
  } });
  const go = later(() => { sync(); S.dirty = true; }); onIn(['c2A', 'c2K', 'c2H'], go); onRadio('c2r', go); langHooks.push(sync); sync();
})();

/* ───────── ch3: what a few brains can show ───────── */
(() => {
  const cv = $('#c3Cv'); let seed = 11, key = '', o = null;
  const read = () => {
    const tr = radio('c3t'), n = num('c3N'), e = num('c3E') / 100, id = [tr, n, e, seed].join(); if (id === key) return o; key = id;
    const r = M.rng(5000 + seed), ids = tr === 'two' ? ['aud', 'fro'] : ['vis', 'vis'], A = M.brains(ids[0], n, e, r), F = M.brains(ids[1], n, e, r); o = { tr, n, e, A, F, pa: M.topAge(A), pf: M.topAge(F), st: M.studies(tr, n, e, 90 + n) }; return o;
  };
  function sync() {
    const o = read(); put('#c3No', fmt(o.n)); put('#c3Eo', '±' + pc(o.e)); put('#c3A', ageS(o.pa)); put('#c3F', ageS(o.pf)); put('#c3O', pc(o.st.first)); put('#c3V', pc(o.st.five));
    const k = o.pa < o.pf ? 'yes' : 'no'; putHTML('#c3Say', t('ch3.say.' + o.tr + k, { a: ageS(o.pa), f: ageS(o.pf), p: pc(o.st.first), v: pc(o.st.five), n: fmt(o.n) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), LX = a => Math.log(a / 0.045), TK = [[0.0833, 'm1'], [0.25, 'm3'], [1, 'y1'], [4, 'y4'], [16, 'y16']];
    note(c, t('ch3.cv.note')); const y = keyRows(c, 14, w - 10, 33, [[C.cyan, t('ch3.cv.a'), 'dot'], [C.gold, t('ch3.cv.f'), 'sq'], [C.ink, t('ch3.cv.l'), null]]), B = h - 116, f = frame(w, B, [y + 20, 14, 6, 44], 0, LX(17), 0, 250);
    grid(c, f, TK.map(q => LX(q[0])), [0, 50, 100, 150, 200, 250], () => ''); axes(c, f, '', t('ch3.cv.y')); c.save(); c.beginPath(); c.rect(f.L, f.T - 6, f.R - f.L + 8, f.B - f.T + 8); c.clip();
    for (const [P, col, how, d] of [[o.A, C.cyan, 'dot', null], [o.F, C.gold, 'sq', DASH]]) { const s = M.smooth(P); path(c, s.map((v, i) => [f.X(LX(M.GRID[i])), f.Y(v)]), col, 2.4, d); for (const p of P) mark(c, f.X(LX(p.a)), f.Y(Math.min(250, p.y)), col, how); } c.restore();
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.h'), 14, B + 14);
    [[0, C.cyan], [1, C.gold]].forEach(([j, col]) => { const Y = B + 36 + 24 * j, cnt = M.GRID.map(() => 0); o.st.out.forEach(q => { cnt[M.GRID.indexOf(q[j])]++; }); const mx = Math.max(...cnt); c.fillStyle = col; cnt.forEach((v, i) => { if (!v) return; const x0 = f.X(LX(M.GRID[i])), H = 2 + 18 * v / mx; c.fillRect(x0 - 2.5, Y + 8 - H, 5, H); }); c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, Y + 9); c.lineTo(f.R, Y + 9); c.stroke(); });
    c.fillStyle = C.mute; TK.forEach(([a, k], i) => { c.textAlign = i === TK.length - 1 ? 'right' : 'center'; c.fillText(t('ch3.tk.' + k), i === TK.length - 1 ? f.R : f.X(LX(a)), h - 34); }); c.textAlign = 'right'; c.fillText(t('ch3.cv.x'), f.R, h - 14);
  } });
  const go = later(() => { sync(); S.dirty = true; }); onIn(['c3N', 'c3E'], go); onRadio('c3t', go); $('#c3Go').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: two eyes compete ───────── */
(() => {
  const cv = $('#c5Cv'); let key = '', o = null;
  const read = () => {
    const s = num('c5S'), d = num('c5D'), e = num('c5W'), id = [s, d, e].join(); if (id === key) return o; key = id;
    const run = M.eyes({ start: s, days: d, end: e }), base = M.eyes({ days: 0, end: e }), late = M.eyes({ start: Math.max(e, 0), days: d, end: e, total: 45 }); let low = 1; run.S.forEach(v => { if (v < low) low = v; });
    o = { s, d, e, run, a: run.at(run.stop), f: run.final, low, late: late.at(late.stop), drop: base.final - run.final };
    o.kind = d === 0 ? 'none' : s >= e ? 'late' : o.f - o.a > 0.05 ? 'back' : o.drop > 0.25 ? 'big' : o.drop > 0.03 ? 'part' : 'tiny'; return o;
  };
  function sync() {
    const o = read(); put('#c5So', u('wk', fmt(o.s))); put('#c5Do', u('day', fmt(o.d))); put('#c5Wo', u('wk', fmt(o.e))); put('#c5A', pc(o.a)); put('#c5F', pc(o.f)); put('#c5L', pc(1 - o.f)); put('#c5C', pc(o.late));
    putHTML('#c5Say', t('ch5.say.' + o.kind, { a: pc(o.a), f: pc(o.f), s: fmt(o.s), d: fmt(o.d), e: fmt(o.e) }));
  }
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k)), CY = [70, 170, 205], GO = [233, 185, 73], MID = [38, 44, 58];
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), y0 = keyRows(c, 14, w - 10, 33, [[C.cyan, t('ch5.cv.c'), 'bar'], [C.gold, t('ch5.cv.o'), 'bar'], [C.violet, t('ch5.cv.w'), 'band'], [C.red, t('ch5.cv.x'), null]]), L = 44, R = w - 14, X = k => L + (R - L) * k / 30;
    note(c, t('ch5.cv.note')); const yw = y0 + 34; c.fillStyle = C.violet; c.globalAlpha = 0.35; c.beginPath(); c.moveTo(X(0), yw); for (let k = 0; k <= 30; k += 0.25) c.lineTo(X(k), yw - 32 * M.windowAt(k, o.e)); c.lineTo(X(30), yw); c.fill(); c.globalAlpha = 1;
    c.strokeStyle = C.red; c.lineWidth = 4; if (o.d) { c.beginPath(); c.moveTo(X(Math.min(30, o.s)), yw + 6); c.lineTo(X(Math.min(30, o.run.stop)), yw + 6); c.stroke(); }
    const T = yw + 14, B = T + (h - T) * 0.48, n = 150, dy = (B - T) / M.N; for (let i = 0; i < n; i++) { const D = o.run.map[Math.min(o.run.map.length - 1, Math.round((i + 0.5) / n * 30 / o.run.dt))]; for (let j = 0; j < M.N; j++) { const v = M.clamp(D[j] / M.CAP, -1, 1); c.fillStyle = `rgb(${mix(MID, v < 0 ? CY : GO, Math.abs(v)).join()})`; c.fillRect(L + (R - L) * i / n, T + dy * j, (R - L) / n + 0.8, dy + 0.8); } }
    c.save(); c.translate(16, (T + B) / 2); c.rotate(-Math.PI / 2); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch5.cv.cells'), 0, 0); c.restore();
    const f = { L, R, T: B + 34, B: h - 42, X, Y: v => h - 42 - (h - 42 - B - 34) * v / 0.6 }; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 14, B + 16);
    c.lineWidth = 1; for (const v of [0, 0.25, 0.5]) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(L, f.Y(v)); c.lineTo(R, f.Y(v)); c.stroke(); c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(pc(v), L - 5, f.Y(v)); }
    for (const v of [0, 5, 10, 15, 20, 25, 30]) { c.textAlign = v === 30 ? 'right' : 'center'; c.fillText(String(v), X(v), f.B + 13); } c.textAlign = 'right'; c.fillText(t('ch5.cv.t'), R, f.B + 31);
    path(c, Array.from(o.run.S).filter((_, i) => i % 3 === 0).map((v, i) => [X(i * 3 * o.run.dt), f.Y(v)]), C.cyan, 2.8);
  } });
  const go = later(() => { sync(); S.dirty = true; }); onIn(['c5S', 'c5D', 'c5W'], go); langHooks.push(sync); sync();
})();

/* ───────── ch6: a weak slope ───────── */
(() => {
  const cv = $('#c6Cv'); let seed = 1, key = '', o = null;
  const read = () => {
    const b = -num('c6B') / 100, n = num('c6N'), id = [b, n, seed].join(); if (id === key) return o; key = id; const P = M.group(b, n, seed * 13 + 1), l = M.line(P); o = { b, n, P, l, rep: M.repeat(b, n, 3, 600), win: M.earlierWins(b, 12) };
    o.kind = b === 0 ? (l.clear ? 'fluke' : 'zero') : l.clear ? (l.b < 0 ? 'clear' : 'wrong') : 'unclear'; return o;
  };
  const sl = v => fmt(v, 2);
  function sync() {
    const o = read(); put('#c6Bo', sl(o.b)); put('#c6No', fmt(o.n)); put('#c6L', t('ch6.range', { b: sl(o.l.b), a: sl(o.l.low), c: sl(o.l.high) })); put('#c6R', pc(o.l.r2)); put('#c6P', pc(o.rep.clear)); put('#c6W', pc(o.win));
    putHTML('#c6Say', t('ch6.say.' + o.kind, { b: sl(o.l.b), t: sl(o.b), p: pc(o.rep.clear), n: fmt(o.n), w: pc(o.win), r: pc(1 - o.l.r2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), y = keyRows(c, 14, w - 10, 16, [[C.mute, t('ch6.cv.dot'), 'dot'], [C.gold, t('ch6.cv.fit'), null], [C.gold, t('ch6.cv.band'), 'band'], [C.cyan, t('ch6.cv.true'), DASH]]), f = frame(w, h, [y + 22, 14, 42, 44], 6, 34, -60, 60);
    grid(c, f, [10, 15, 20, 25, 30], [-60, -30, 0, 30, 60], String, v => fmt(v)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y')); const q = M.tcrit(o.n - 2), at = a => o.l.my + o.l.b * (a - o.l.mx), xs = Array.from({ length: 41 }, (_, i) => 7 + 26 * i / 40), sxx = o.P.reduce((s, p) => s + (p.a - o.l.mx) ** 2, 0), s0 = o.l.se * Math.sqrt(sxx), hw = a => q * s0 * Math.sqrt(1 / o.n + (a - o.l.mx) ** 2 / sxx);
    c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); c.fillStyle = C.gold; c.globalAlpha = 0.2; c.beginPath(); xs.forEach((a, i) => (i ? c.lineTo(f.X(a), f.Y(at(a) + hw(a))) : c.moveTo(f.X(a), f.Y(at(a) + hw(a))))); [...xs].reverse().forEach(a => c.lineTo(f.X(a), f.Y(at(a) - hw(a)))); c.fill(); c.globalAlpha = 1;
    c.fillStyle = C.mute; for (const p of o.P) { c.beginPath(); c.arc(f.X(p.a), f.Y(M.clamp(p.y, -59, 59)), o.n > 150 ? 2.4 : 3.6, 0, 7); c.fill(); }
    path(c, [[f.X(7), f.Y(-o.b * 15)], [f.X(33), f.Y(o.b * 11)]], C.cyan, 2.2, DASH); path(c, [[f.X(7), f.Y(at(7))], [f.X(33), f.Y(at(33))]], C.gold, 3); c.restore();
  } });
  const go = later(() => { sync(); S.dirty = true; }); onIn(['c6B', 'c6N'], go); $('#c6Go').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: a head start ───────── */
(() => {
  const cv = $('#c7Cv'), read = () => { const p = radio('c7p'), g = num('c7G') / 100, q = num('c7Q') / 100, s = M.FADE[p].start; return { p, g, q, s, half: q >= s / 2 ? null : Math.log((s - q) / (s / 2 - q)) / g, kind: q === 0 ? 'fade' : q < s ? 'keep' : 'grow' }; };
  const sd = v => fmt(v, 2);
  function sync() {
    const o = read(); put('#c7Go', sd(o.g)); put('#c7Qo', sd(o.q)); put('#c7A', sd(M.gap(1, o.s, o.g, o.q))); put('#c7B', sd(M.gap(3, o.s, o.g, o.q))); put('#c7C', o.half == null ? t('ch7.never') : u('span', fmt(o.half, 1))); put('#c7D', sd(o.q));
    putHTML('#c7Say', t('ch7.say.' + o.kind, { s: sd(o.s), a: sd(M.gap(3, o.s, o.g, o.q)), q: sd(o.q) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), xs = Array.from({ length: 81 }, (_, i) => i / 10), H1 = h * 0.5; let y = keyRows(c, 14, w - 10, 16, [[C.gold, t('ch7.cv.t'), null], [C.cyan, t('ch7.cv.u'), DASH]]);
    const f = frame(w, H1, [y + 20, 14, 26, 44], 0, 3, 0, 4), xz = xs.map(x => 3 * x / 8); grid(c, f, [0, 1, 2, 3], [0, 1, 2, 3, 4]); axes(c, f, '', t('ch7.cv.y1')); path(c, xz.map(x => [f.X(x), f.Y(M.skill(x, o.s, o.g, o.q, true))]), C.gold, 3); path(c, xz.map(x => [f.X(x), f.Y(M.skill(x, o.s, o.g, o.q, false))]), C.cyan, 2.4, DASH);
    y = keyRows(c, 14, w - 10, H1 + 14, [[C.gold, t('ch7.cv.g'), null], [C.ink, t('ch7.cv.p'), 'ring']]); const top = o.p === 'avg' ? 0.4 : 0.8, g = frame(w, h, [y + 20, 14, 42, 44], 0, 8, 0, top); grid(c, g, [0, 1, 2, 3, 4, 5, 6, 7, 8], [0, top / 4, top / 2, 3 * top / 4, top], String, v => fmt(v, 1)); axes(c, g, t('ch7.cv.x'), t('ch7.cv.y2'));
    path(c, xs.map(x => [g.X(x), g.Y(M.gap(x, o.s, o.g, o.q))]), C.gold, 3); for (const [x, v] of M.FADE[o.p].pts) mark(c, g.X(x), g.Y(v), C.ink, 'ring');
  } });
  const go = later(() => { sync(); S.dirty = true; }); onIn(['c7G', 'c7Q'], go); onRadio('c7p', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
