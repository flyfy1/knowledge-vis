/* What keeps us going: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.MotivationModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#77829a' };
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, 10, f.T - 13); }
}
// legend in the top margin, one or more rows above the axis title; every chart keeps a 70 px top margin for it
function legendAt(c, f, w, items) {
  let x = 10, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const W = c.measureText(label).width + 34;
    if (x + W > w - 4 && x > 10) { x = 10; y += 17; }
    c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 19, y); x += W;
  }
}
/* gridlines, tick labels and a poly-line, shared by every chart */
function grid(c, f, xs, ys, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const v of ys) { const y = f.Y(v); c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke(); c.textAlign = 'right'; c.fillText(yf ? yf(v) : String(v), f.L - 7, y); }
  for (const v of xs) { const x = f.X(v); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(String(v), x, f.B + 14); }
}
function line(c, xs, ys, X, Y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); xs.forEach((x, i) => (i ? c.lineTo(X(x), Y(ys[i])) : c.moveTo(X(x), Y(ys[i])))); c.stroke(); c.setLineDash([]);
}
const pc = (x, d) => fmt(x * 100, d || 0) + '%';
const sg = (x, d) => (x > 0 ? '+' : '') + fmt(x, d);
const seq = (a, b, s) => { const o = []; for (let x = a; x <= b + 1e-9; x += s) o.push(Math.round(x * 1000) / 1000); return o; };

/* ───────── ch2: how fast to work ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  let P, r;
  function sync() {
    P = { rate: num('c2Rate'), worth: num('c2Worth'), hurry: num('c2Hurry') }; r = M.vigour(P);
    put('#c2Rateo', fmt(P.rate, 2)); put('#c2Wortho', fmt(P.worth)); put('#c2Hurryo', fmt(P.hurry));
    put('#c2T', u('min', fmt(r.t, 1))); put('#c2Hour', fmt(60 / r.t, 1)); put('#c2Net', fmt(r.net, 1)); put('#c2Tip', fmt(r.tip, 2));
    const k = r.net <= 0 ? 'none' : r.dullNet <= 0 ? 'one' : 'both';
    putHTML('#c2Say', t('ch2.say.' + k, { t: fmt(r.t, 1), dt: fmt(r.dullTip, 2), tip: fmt(r.tip, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const f = frame(w, h, [70, 14, 42, 38], 0, 20, -10, 20), xs = seq(0.2, 20, 0.1), Y = v => f.Y(M.clamp(v, -10, 20));
    grid(c, f, [0, 5, 10, 15, 20], [-10, -5, 0, 5, 10, 15, 20], v => fmt(v)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    c.strokeStyle = C.mute; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
    line(c, xs, xs.map(x => r.gain(r.dullWorth, x)), f.X, Y, C.dimfill, 2, [5, 4]);
    line(c, xs, xs.map(x => r.gain(P.worth, x)), f.X, Y, C.gold, 2.8);
    if (r.t <= 20) for (const [v, col] of [[r.net, C.gold], [r.dullNet, C.dimfill]]) if (v >= -10) { c.fillStyle = v > 0 ? col : C.red; c.beginPath(); c.arc(f.X(r.t), Y(v), 5, 0, Math.PI * 2); c.fill(); }
    legendAt(c, f, w, [[C.gold, t('ch2.cv.job')], [C.dimfill, t('ch2.cv.dull')]]);
  } });
  onIn(['c2Rate', 'c2Worth', 'c2Hurry'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: a month with a deadline ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  let P, r, ref;
  function sync() {
    P = { G: num('c3G'), E: num('c3E'), parts: num('c3Parts'), real: num('c3Real'), gap: num('c3Gap'), strict: radio('c3rule') === 'strict' };
    r = M.deadline(P); ref = M.deadline(Object.assign({}, P, { parts: 1 }));
    put('#c3Go', fmt(P.G, 2)); put('#c3Eo', pc(P.E)); put('#c3Partso', fmt(P.parts)); put('#c3Realo', pc(P.real)); put('#c3Gapo', u('day', fmt(P.gap)));
    put('#c3Fin', pc(r.fin)); put('#c3Ref', pc(ref.fin)); put('#c3Last', pc(r.last)); put('#c3Half', r.half > 0 ? u('day', fmt(r.half, 1)) : t('na'));
    const d = r.fin - ref.fin, k = P.parts === 1 ? 'one' : d > 0.015 ? 'up' : d < -0.015 ? 'down' : 'same';
    putHTML('#c3Say', t('ch3.say.' + k, { fin: pc(r.fin), ref: pc(ref.fin), last: pc(r.last), half: r.half > 0 ? fmt(r.half, 0) : '0', k: P.parts }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const f = frame(w, h, [70, 14, 42, 38], 0, 30, 0, 1), bw = (f.R - f.L) / 30;
    grid(c, f, [0, 10, 20, 30], [0, 0.25, 0.5, 0.75, 1], v => pc(v)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    c.fillStyle = C.gold; r.daily.forEach((v, i) => c.fillRect(f.X(i) + bw * 0.12, f.Y(v), bw * 0.76, f.B - f.Y(v)));
    if (P.parts > 1) line(c, seq(0.5, 29.5, 1), ref.daily, f.X, f.Y, C.dimfill, 2, [5, 4]);
    c.strokeStyle = C.red; c.lineWidth = 1.6;
    for (let j = 1; j <= P.parts; j++) { const x = f.X(30 * j / P.parts); c.setLineDash(j < P.parts ? [3, 4] : []); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); } c.setLineDash([]);
    legendAt(c, f, w, [[C.gold, t('ch3.cv.now')], ...(P.parts > 1 ? [[C.dimfill, t('ch3.cv.ref')]] : []), [C.red, t('ch3.cv.due')]]);
  } });
  onIn(['c3G', 'c3E', 'c3Parts', 'c3Real', 'c3Gap'], () => { sync(); S.dirty = true; }); onRadio('c3rule', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch4: the middle ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  let P, r, one, best;
  function sync() {
    P = { parts: M.SPLITS[num('c4K')], base: num('c4Base'), pause: num('c4Pause') }; r = M.middle(P); one = M.middle(Object.assign({}, P, { parts: 1 })); best = M.bestSplit(P);
    put('#c4Ko', fmt(P.parts)); put('#c4Baseo', fmt(P.base, 2)); put('#c4Pauseo', u('day', fmt(P.pause, 1)));
    put('#c4Time', u('day', fmt(r.time))); put('#c4Low', fmt(r.low, 2)); put('#c4Best', fmt(best.k));
    const k = P.parts === 1 ? 'one' : P.parts > best.k ? 'many' : 'some';
    putHTML('#c4Say', t('ch4.say.' + k, { t: fmt(r.time), one: fmt(one.time), k: P.parts, best: best.k, bt: fmt(best.time) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const f = frame(w, h, [70, 14, 42, 38], 1, 48, 0, 1.8), xs = seq(1, 48, 1);
    grid(c, f, [1, 12, 24, 36, 48], [0, 0.6, 1.2, 1.8], v => fmt(v, 1)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    if (P.parts > 1) line(c, xs, one.pull, f.X, f.Y, C.dimfill, 2, [5, 4]);
    line(c, xs, r.pull, f.X, f.Y, C.gold, 2.6);
    legendAt(c, f, w, [[C.gold, t('ch4.cv.now')], ...(P.parts > 1 ? [[C.dimfill, t('ch4.cv.ref')]] : [])]);
  } });
  onIn(['c4K', 'c4Base', 'c4Pause'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: after the reward stops ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const HALF = [1, 2, 3, 5, 10, 20, 40, 60, Infinity];
  let P, r;
  const days = v => (v === Infinity ? t('ch6.never') : u('day', fmt(v)));
  function sync() {
    P = { drop: num('c6Drop'), half: HALF[num('c6Half')], late: num('c6Late') }; r = M.recover(P);
    const [a, b, c] = r.pts;
    put('#c6Dropo', fmt(P.drop, 2)); put('#c6Halfo', days(P.half)); put('#c6Lateo', fmt(P.late));
    put('#c6Now', fmt(a.m, 2)); put('#c6Week', fmt(b.m, 2)); put('#c6Later', fmt(c.m, 2)); put('#c6Fit', r.fit + ' / 3');
    put('#c6Least', isNaN(r.least) ? t('na') : days(r.least === Infinity ? r.least : Math.ceil(r.least)));
    const k = r.fit === 3 ? 'fit' : !a.ok ? 'start' : isNaN(r.least) ? 'shallow' : 'miss', x = b.ok ? c : c.ok ? b : c;
    putHTML('#c6Say', t('ch6.say.' + k, { now: fmt(a.m, 2), day: x.day, later: fmt(x.m, 2), lo: fmt(x.lo, 2), hi: fmt(x.hi, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const f = frame(w, h, [70, 14, 42, 42], -1, 21, -0.8, 0), xs = seq(0, 21, 0.25);
    grid(c, f, [0, 5, 10, 15, 20], [-0.8, -0.6, -0.4, -0.2, 0], v => fmt(v, 1)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    for (const q of r.pts) {
      const x = f.X(q.day), col = q.ok ? C.green : C.red; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x, f.Y(q.lo)); c.lineTo(x, f.Y(q.hi)); c.stroke();
      c.fillStyle = C.cyan; c.beginPath(); c.arc(x, f.Y(q.d), 5, 0, Math.PI * 2); c.fill();
    }
    line(c, xs, xs.map(r.at), f.X, f.Y, C.gold, 2.8);
    legendAt(c, f, w, [[C.gold, t('ch6.cv.curve')], [C.cyan, t('ch6.cv.data')]]);
  } });
  onIn(['c6Drop', 'c6Half', 'c6Late'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: one goal for everyone ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  let P, r;
  const N = 100, people = sd => Array.from({ length: N }, (_, i) => { let lo = -6, hi = 6; const q = (i + 0.5) / N; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; M.Phi(m) < q ? lo = m : hi = m; } return 10 * Math.exp(sd * lo); });
  function sync() {
    P = { goal: num('c7Goal'), sd: num('c7Sd'), lam: num('c7Lam') }; r = M.goals(P);
    put('#c7Goalo', fmt(P.goal, 1)); put('#c7Sdo', pc(P.sd)); put('#c7Lamo', pc(P.lam));
    put('#c7Lift', '+' + pc(r.lift, 1)); put('#c7D', fmt(r.d, 2)); put('#c7Hit', pc(r.reach)); put('#c7Near', pc(r.near)); put('#c7Drop', pc(r.drop));
    const k = r.drop > 0.5 ? 'high' : r.easy > 0.5 ? 'low' : 'mid';
    putHTML('#c7Say', t('ch7.say.' + k, { lift: pc(r.lift, 1), own: pc(r.own), drop: pc(r.drop), easy: pc(r.easy) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const f = frame(w, h, [70, 14, 42, 38], 0, 100, 0, 30), ys = people(P.sd), xs = ys.map((_, i) => i + 0.5), q = M.GOAL.tol;
    grid(c, f, [0, 25, 50, 75, 100], [0, 10, 20, 30]); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    line(c, [0, 100], [P.goal, P.goal], f.X, f.Y, C.red, 1.6, [5, 4]);
    line(c, xs, ys.map(y => Math.min(30, y)), f.X, f.Y, C.dimfill, 2);
    c.fillStyle = C.gold; ys.forEach((y, i) => { const g = M.goalFor(y, Object.assign({}, P, { tol: q })); c.beginPath(); c.arc(f.X(xs[i]), f.Y(Math.min(30, g.y)), 2.2, 0, Math.PI * 2); c.fill(); });
    legendAt(c, f, w, [[C.gold, t('ch7.cv.now')], [C.dimfill, t('ch7.cv.ref')], [C.red, t('ch7.cv.goal')]]);
  } });
  onIn(['c7Goal', 'c7Sd', 'c7Lam'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
