/* Why cities grow: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CityModels;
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
const ticks = [];
function loop(now) {
  for (const f of ticks) f(now || 0);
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
const signed = (x, d) => (x > 0 ? '+' : x < 0 ? '−' : '') + fmt(Math.abs(x), d);
const MG = [46, 18, 40, 50];
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }
function dot(c, x, y, col, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 5.5, 0, Math.PI * 2); c.fill(); }
const calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const people = x => t('u.people', { v: fmt(x, 0) });

/* ───────── ch2: a thicker market ───────── */
(() => {
  const cv = $('#c2Cv'), cv2 = $('#c2Cv2'); if (!cv) return;
  let seed = 8;
  const jobs = () => Math.max(1, Math.round(Math.pow(10, num('c2N'))));
  function sync() {
    const n = jobs(), tol = num('c2T'), d = M.mismatch(n), d2 = M.mismatch(2 * n), P = M.fitChance(n, tol);
    put('#c2No', fmt(n, 0)); put('#c2To', pct(tol, 1)); put('#c2D', pct(d, d < 0.01 ? 2 : 1)); put('#c2P', pct(P, 0)); put('#c2G', '−' + fmt((d - d2) * 100, d < 0.01 ? 2 : 1)); put('#c2W', pct(M.market(n, seed).d, 1));
    putHTML('#c2Say', t('ch2.say.' + (P < 0.5 ? 'thin' : P < 0.97 ? 'mid' : 'thick'), { n: fmt(n, 0), d: pct(d, d < 0.01 ? 2 : 1), p: pct(P, 0), tol: pct(tol, 1) }));
  }
  const S = reg([cv, cv2], { draw() {
    { const { c, w, h } = fit(cv), R = Math.min(w, h) / 2 - 22, X = w / 2, Y = h / 2, Q = M.market(jobs(), seed), at = (u, r) => [X + r * Math.sin(2 * Math.PI * u), Y - r * Math.cos(2 * Math.PI * u)], tol = num('c2T');
      c.strokeStyle = C.line; c.lineWidth = 2; c.beginPath(); c.arc(X, Y, R, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = 'rgba(99,199,230,.45)'; c.lineWidth = 12; c.beginPath(); c.arc(X, Y, R, -Math.PI / 2 - 2 * Math.PI * tol, -Math.PI / 2 + 2 * Math.PI * tol); c.stroke();
      Q.jobs.forEach((j, i) => { const p = at(j, R); dot(c, p[0], p[1], i === Q.best ? C.gold : C.dimfill, i === Q.best ? 6 : 3.5); });
      const a = at(0, R), b = at(Q.jobs[Q.best], R); c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); dot(c, a[0], a[1], C.ink, 6);
      c.font = FONT; c.textAlign = 'center'; [[C.ink, 'you'], [C.gold, 'best'], [C.cyan, 'tol']].forEach(([col, k], i) => { c.fillStyle = col; c.fillText(t('ch2.cv.' + k), X, Y - 18 + i * 20); }); }
    { const { c, w, h } = fit(cv2), f = frame(w, h, MG, 0, 3, 0, 0.25), xs = Array.from({ length: 61 }, (_, i) => i / 20); grid(c, f, [0, 1, 2, 3], [0, 0.125, 0.25], v => fmt(Math.pow(10, v), 0), v => pct(v, 1)); axes(c, f, t('ch2.cv.x'));
      curve(c, f, xs, x => x, x => M.mismatch(Math.pow(10, x)), C.gold, 2.6); dot(c, f.X(Math.log10(jobs())), f.Y(M.mismatch(jobs())), C.red); key(c, f, [[C.gold, t('ch2.cv.d')], [C.red, t('ch2.cv.now')]]); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2N', 'c2T'], go); $('#c2New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch4: 387 US metropolitan areas ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const read = () => ({ min: num('c4M') * 1000, per: radio('c4m') === 'person' });
  function sync() {
    const P = read(), R = M.scaling(P.min);
    put('#c4Mo', P.min ? people(P.min) : t('u.all')); put('#c4N', fmt(R.n, 0)); put('#c4B', fmt(R.beta, 2)); put('#c4R', pct(P.per ? R.r2pc : R.r2, 0)); put('#c4D', '+' + pct(R.pc, 1));
    putHTML('#c4Say', t('ch4.say.' + (P.per ? 'person' : 'total'), { n: fmt(R.n, 0), b: fmt(R.beta, 2), r: pct(R.r2, 0), q: pct(R.r2pc, 0), d: pct(R.pc, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), R = M.scaling(P.min), L = Math.log10, y0 = P.per ? 4.3 : 3.2, y1 = P.per ? 5.7 : 6.8, f = frame(w, h, MG, 4.7, 7.45, y0, y1), Y = m => P.per ? L(m.g / m.p * 1e6) : L(m.g);
    grid(c, f, [5, 6, 7], P.per ? [L(3e4), 5, L(3e5)] : [4, 5, 6], v => fmt(Math.pow(10, v - 6), v < 6 ? 1 : 0), v => P.per ? '$' + fmt(Math.pow(10, v) / 1000, 0) + 'k' : t('u.g' + Math.round(Math.pow(10, v - 3))));
    axes(c, f, t('ch4.cv.x'));
    for (const m of M.METRO) { c.fillStyle = m.p >= P.min ? 'rgba(99,199,230,.7)' : 'rgba(163,170,184,.22)'; c.beginPath(); c.arc(f.X(L(m.p)), f.Y(Y(m)), 2.8, 0, Math.PI * 2); c.fill(); }
    const xs = [L(R.S[R.n - 1].p), L(R.S[0].p)], fitY = x => (P.per ? 6 : 0) + ((P.per ? R.icept1 + R.beta1 * x * Math.LN10 : R.icept + R.beta * x * Math.LN10)) / Math.LN10, mid = xs[0], base = fitY(mid);
    curve(c, f, xs, x => x, x => base + (P.per ? 0 : x - mid), C.mute, 1.8, [5, 4]); curve(c, f, xs, x => x, fitY, C.gold, 2.8);
    key(c, f, [[C.gold, t('ch4.cv.fit')], [C.mute, t('ch4.cv.one')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4M'], go); onRadio('c4m', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: random growth with a floor ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let seed = M.GROW.seed, G = null, tag = '';
  function get() { const floor = num('c5F'), k = floor + '/' + seed; if (k !== tag) { G = M.grow({ floor, seed }); tag = k; } return { G, s: G.snaps[Math.round(num('c5T') / M.GROW.every)] }; }
  function sync() {
    const { G, s } = get(), fl = G.p.floor;
    put('#c5To', fmt(s.t, 0)); put('#c5Fo', fl ? pct(fl, 0) : t('u.none')); put('#c5Z', s.z == null ? '–' : fmt(s.z, 2)); put('#c5L', G.target ? fmt(G.target, 2) : t('u.nolimit')); put('#c5P', fmt(s.a[0], s.a[0] < 10 ? 1 : 0) + '×'); put('#c5R', fmt(s.a[0] / s.a[1], 1) + '×');
    putHTML('#c5Say', t('ch5.say.' + (s.t < 20 ? 'start' : fl ? (s.t < 200 ? 'early' : 'floor') : 'free'), { t: fmt(s.t, 0), z: s.z == null ? '' : fmt(s.z, 2), lim: G.target ? fmt(G.target, 2) : '', f: pct(fl, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { G, s } = get(), L = Math.log10, f = frame(w, h, MG, -1.6, 3, 3, 0), a = s.a.map(L);
    grid(c, f, [-1, 0, 1, 2], [0, 1, 2, 3], v => (v < 0 ? '0.1' : fmt(Math.pow(10, v), 0)) + '×', v => fmt(Math.pow(10, v), 0)); axes(c, f, t('ch5.cv.x'), '');
    const seg = (x0, y0, x1, y1, col, dash) => { c.strokeStyle = col; c.lineWidth = 1.8; c.setLineDash(dash); c.beginPath(); c.moveTo(f.X(x0), f.Y(y0)); c.lineTo(f.X(x1), f.Y(y1)); c.stroke(); c.setLineDash([]); };
    if (G.p.floor) seg(L(G.p.floor), 0, L(G.p.floor), 3, C.red, [3, 4]);
    seg(-0.8, 3, 2.2, 0, C.mute, [5, 4]);
    a.forEach((x, i) => { if (i < 120 || i % 4 === 0) { c.fillStyle = C.gold; c.beginPath(); c.arc(f.X(M.clamp(x, -1.6, 3)), f.Y(L(i + 1)), 2.4, 0, Math.PI * 2); c.fill(); } });
    key(c, f, [[C.gold, t('ch5.cv.town')], [C.mute, t('ch5.cv.one')], [C.red, t('ch5.cv.floor')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5T', 'c5F'], go); $('#c5New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: Braess ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const read = () => ({ d: num('c7D'), on: radio('c7l') === '1' });
  function sync() {
    const P = read(), A = M.braess(P.d, false), B = M.braess(P.d, true), diff = B.t - A.t;
    put('#c7Do', fmt(P.d, 1)); put('#c7A', fmt(A.t, 1)); put('#c7B', fmt(B.t, 1)); put('#c7M', P.on ? fmt(B.mid, 1) : '0'); put('#c7O', fmt(M.braessBest(P.d), 1));
    putHTML('#c7Say', t('ch7.say.' + (!P.on ? 'off' : diff > 0.05 ? 'worse' : diff < -0.05 ? 'better' : 'idle'), { d: fmt(P.d, 1), a: fmt(A.t, 1), b: fmt(B.t, 1), x: fmt(Math.abs(diff), 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), f = frame(w, h, MG, 0, 12, 0, 120), xs = Array.from({ length: 121 }, (_, i) => 0.05 + i * 0.0996);
    c.fillStyle = 'rgba(240,122,109,0.13)'; c.fillRect(f.X(M.BR_HARM[0]), f.T, f.X(M.BR_HARM[1]) - f.X(M.BR_HARM[0]), f.B - f.T);
    grid(c, f, [0, 3, 6, 9, 12], [0, 40, 80, 120], v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch7.cv.x'));
    curve(c, f, xs, x => x, x => M.braess(x, false).t, C.cyan, 2.6); curve(c, f, xs, x => x, x => M.braess(x, true).t, C.gold, 2.6);
    dot(c, f.X(P.d), f.Y(M.braess(P.d, P.on).t), C.red); key(c, f, [[C.cyan, t('ch7.cv.off')], [C.gold, t('ch7.cv.on')], [C.red, t('ch7.cv.now')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c7D'], go); onRadio('c7l', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: lanes and a charge ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const read = () => ({ lanes: Number(radio('c8l')), toll: num('c8T'), e: num('c8E') });
  function sync() {
    const P = read(), R = M.road(P), dv = R.V / R.p.v0 - 1;
    put('#c8To', fmt(P.toll, 2)); put('#c8Eo', fmt(P.e, 1)); put('#c8V', fmt(R.V, 0)); put('#c8M', u('min', fmt(R.t, 1))); put('#c8P', u('min', fmt(R.fixed, 1))); put('#c8C', fmt(R.cost, 1));
    putHTML('#c8Say', t('ch8.say.' + (P.lanes === 2 && !P.toll ? 'base' : P.lanes > 2 && !P.toll ? 'lanes' : P.lanes === 2 ? 'toll' : 'both'), { v: signed(dv * 100, 0) + '%', t: fmt(R.t, 1), b: fmt(R.base, 1), p: fmt(R.fixed, 1), lost: pct(Math.max(0, R.lost), 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), R = M.road(P), Z = R.p, f = frame(w, h, MG, 0, 10000, 4, 14), xs = Array.from({ length: 101 }, (_, i) => 100 + i * 99), c0 = Z.value * R.base, C0 = Z.lane * 2;
    grid(c, f, [0, 2500, 5000, 7500, 10000], [4, 9, 14], v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch8.cv.x'));
    const up = (cap, toll, col, dash) => curve(c, f, xs.filter(v => Z.value * M.bpr(v, cap, Z.t0) + toll < 14), v => v, v => Z.value * M.bpr(v, cap, Z.t0) + toll, col, dash ? 1.8 : 2.6, dash);
    up(C0, 0, C.mute, [5, 4]); up(R.C, P.toll, C.cyan);
    const ys = Array.from({ length: 81 }, (_, i) => 4 + i / 8); c.strokeStyle = C.gold; c.lineWidth = 2.6; c.beginPath(); let on = false; for (const y of ys) { const v = Z.v0 * Math.pow(y / c0, -P.e); if (v > 10000) { on = false; continue; } on ? c.lineTo(f.X(v), f.Y(y)) : c.moveTo(f.X(v), f.Y(y)); on = true; } c.stroke();
    dot(c, f.X(Z.v0), f.Y(c0), C.mute); dot(c, f.X(R.V), f.Y(R.cost), C.red); key(c, f, [[C.gold, t('ch8.cv.want')], [C.cyan, t('ch8.cv.road')], [C.mute, t('ch8.cv.old')], [C.red, t('ch8.cv.now')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8T', 'c8E'], go); onRadio('c8l', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: cars on a ring ───────── */
(() => {
  const cv = $('#c9Cv'), cr = $('#c9Ring'); if (!cv) return;
  let R = null, play = !calm.matches, clock = play ? 140 : M.IDM.secs, last = 0;
  const read = () => ({ N: num('c9N'), L: Number(radio('c9l')), a: num('c9A') });
  const say = () => { put('#c9Clock', t('ch9.clock', { s: fmt(Math.floor(clock), 0) })); put('#c9Play', t(play ? 'ch9.btn.pause' : 'ch9.btn.play')); };
  function sync() {
    const P = read(), g = M.growth(P.N, P.L, { a: P.a }); R = M.ring(P); const jam = R.fast - R.slow > 10, cls = jam ? 'jam' : g.rate > 0 ? 'slowly' : 'calm';
    put('#c9No', u('cars', P.N)); put('#c9Ao', fmt(P.a, 1) + ' m/s²'); put('#c9G', signed(g.rate * 100, 1) + '%'); put('#c9M', fmt(R.mean, 0) + ' km/h'); put('#c9S', fmt(R.slow, 0) + ' / ' + fmt(R.fast, 0)); put('#c9W', jam && R.wave != null ? signed(R.wave, 0) + ' km/h' : t('u.nojam')); put('#c9F', fmt(R.flow, 0));
    putHTML('#c9Say', t('ch9.say.' + cls, { n: P.N, l: P.L, e: fmt(R.even, 0), m: fmt(R.mean, 0), g: fmt(Math.abs(g.rate) * 100, 1), w: R.wave == null ? '' : fmt(Math.abs(R.wave), 0) })); say();
  }
  const hue = v => v < 1.5 ? C.red : v < 5 ? C.gold : C.cyan;
  const ringDraw = () => {
    const { c, w, h } = fit(cr), P = R.p, rad = Math.min(w, h) / 2 - 18, X = w / 2, Y = h / 2, k = Math.min(Math.floor(clock), R.X.length - 1), q = Math.min(k + 1, R.X.length - 1), z = clock - k;
    c.strokeStyle = '#1a1f2b'; c.lineWidth = 20; c.beginPath(); c.arc(X, Y, rad, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < P.N; i++) { const pos = R.X[k][i] + (R.X[q][i] - R.X[k][i]) * z, a = 2 * Math.PI * pos / P.L, len = 2 * Math.PI * rad * P.l / P.L; c.save(); c.translate(X + rad * Math.sin(a), Y - rad * Math.cos(a)); c.rotate(a); c.fillStyle = hue(R.V[k][i]); c.fillRect(-len, -4.5, len, 9); if (i === 0) { c.strokeStyle = C.ink; c.lineWidth = 1.5; c.strokeRect(-len, -4.5, len, 9); } c.restore(); }
  };
  const A = reg(cr, { draw: ringDraw });
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = R.p, f = frame(w, h, MG, 0, P.L, P.secs, 0); grid(c, f, [0, P.L / 2, P.L], [0, 120, 240, 360], v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch9.cv.x'));
    // each row is one second; the stretch from a car to the one ahead takes the colour of that car's speed
    for (let k = 0; k < P.secs; k++) { const y = f.Y(k), dy = Math.max(1, f.Y(k + 1) - y + 0.3); for (let i = 0; i < P.N; i++) { const a = R.X[k][i] % P.L, b = i + 1 < P.N ? R.X[k][i + 1] : R.X[k][0] + P.L, s = b - R.X[k][i], v = R.V[k][i]; c.fillStyle = v < 1.5 ? C.red : v < 5 ? C.gold : 'rgba(99,199,230,.32)'; c.fillRect(f.X(a), y, f.X(Math.min(P.L, a + s)) - f.X(a), dy); if (a + s > P.L) c.fillRect(f.L, y, f.X(a + s - P.L) - f.L, dy); } }
    c.strokeStyle = C.ink; c.lineWidth = 1.4; c.beginPath(); for (let k = 1; k <= P.secs; k++) { const a = R.X[k - 1][0] % P.L, b = R.X[k][0] % P.L; if (b >= a) { c.moveTo(f.X(a), f.Y(k - 1)); c.lineTo(f.X(b), f.Y(k)); } } c.stroke();
    key(c, f, [[C.cyan, t('ch9.cv.free')], [C.gold, t('ch9.cv.slow')], [C.red, t('ch9.cv.stop')], [C.ink, t('ch9.cv.one')]]);
  } });
  ticks.push(now => { const dt = Math.min(0.1, (now - last) / 1000); last = now; if (!play || !A.cvs[0].__vis) return; clock += dt * 10; if (clock >= M.IDM.secs) clock = 0; A.dirty = true; put('#c9Clock', t('ch9.clock', { s: fmt(Math.floor(clock), 0) })); });
  const go = () => { sync(); S.dirty = true; A.dirty = true; };
  $('#c9Play').addEventListener('click', () => { play = !play; if (play && clock >= M.IDM.secs) clock = 0; say(); A.dirty = true; });
  onIn(['c9N', 'c9A'], go); onRadio('c9l', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
