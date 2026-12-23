/* Wealth inequality and the Gini coefficient: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.InequalityModels;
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
const MG = [46, 18, 40, 50];
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }

const dollars = x => fmt(x, Math.abs(x) >= 1000 || Number.isInteger(+x.toFixed(6)) ? 0 : 2);
function lorenzFrame(cv) { const { c, w, h } = fit(cv), f = frame(w, h, MG, 0, 1, 0, 1), q = [0, 0.25, 0.5, 0.75, 1]; grid(c, f, q, q, v => fmt(v * 100, 0) + '%', v => fmt(v * 100, 0) + '%'); return { c, w, h, f }; }
const diag = (c, f) => curve(c, f, [0, 1], x => x, x => x, C.mute, 1.6, [5, 4]);
function area(c, f, p, col) { c.fillStyle = col; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(f.X(q[0]), f.Y(q[1])) : c.moveTo(f.X(q[0]), f.Y(q[1])))); c.closePath(); c.fill(); }
function dot(c, x, y, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 5.5, 0, Math.PI * 2); c.fill(); }

/* ───────── ch2: five numbers ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const ids = ['c2V1', 'c2V2', 'c2V3', 'c2V4', 'c2V5'];
  const read = () => ids.map(i => { const v = Number(document.getElementById(i).value); return isFinite(v) && v > 0 ? v : 0; });
  const write = a => ids.forEach((id, i) => { document.getElementById(id).value = +a[i].toFixed(2); });
  function sync() {
    const a = read(), T = M.sum(a), P = M.byPairs(a);
    if (!T) { ['c2G', 'c2T'].forEach(i => put('#' + i, '–')); put('#c2M', '0'); put('#c2D', '0'); putHTML('#c2Say', t('ch2.say.zero')); return; }
    const g = M.gini(a), top = Math.max(...a) / T;
    put('#c2G', fmt(g, 3)); put('#c2M', dollars(P.mean)); put('#c2D', dollars(P.gap)); put('#c2T', pct(top, 0));
    putHTML('#c2Say', t('ch2.say.' + (g < 0.0005 ? 'eq' : g > 0.7995 ? 'one' : 'line'), { sum: dollars(P.sum), gap: dollars(P.gap), mean: dollars(P.mean), two: dollars(2 * P.mean), g: fmt(g, 3) }));
  }
  const S = reg(cv, { draw() {
    const { c, f } = lorenzFrame(cv), a = read(); axes(c, f, t('ch2.cv.x'));
    const p = M.lorenz(a); area(c, f, p, 'rgba(233,185,73,.22)'); diag(c, f); curve(c, f, p, q => q[0], q => q[1], C.gold, 2.8); p.slice(1, -1).forEach(q => dot(c, f.X(q[0]), f.Y(q[1]), C.gold));
    key(c, f, [[C.mute, t('ch2.cv.eq')], [C.gold, t('ch2.cv.lor')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(ids, go);
  $('#c2Ex').addEventListener('click', () => { write(M.EX); go(); });
  $('#c2Eq').addEventListener('click', () => { write([10, 10, 10, 10, 10]); go(); });
  $('#c2One').addEventListener('click', () => { write([0, 0, 0, 0, 50]); go(); });
  $('#c2X2').addEventListener('click', () => { const a = read().map(x => x * 2); if (Math.max(...a) <= 1e9) { write(a); go(); } });
  $('#c2Add').addEventListener('click', () => { const a = read().map(x => x + 10); if (Math.max(...a) <= 1e9) { write(a); go(); } });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: two countries ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const read = () => [M.country($('#c3A').value), M.country($('#c3B').value)];
  const name = k => t('c.' + k);
  function sync() {
    const [a, b] = read(), two = (x, y) => x + ' / ' + y;
    put('#c3G', two(fmt(a.g100, 1), fmt(b.g100, 1))); put('#c3M', two(fmt(a.mine * 100, 1), fmt(b.mine * 100, 1))); put('#c3T', two(pct(a.top10, 0), pct(b.top10, 0))); put('#c3L', two(pct(a.bottom50, 0), pct(b.bottom50, 0)));
    const v = { a: name(a.id), b: name(b.id), ga: fmt(a.g100, 1), gb: fmt(b.g100, 1), ya: a.y, yb: b.y, ta: t('w.' + a.w), tb: t('w.' + b.w), ra: fmt(a.ratio, 1), rb: fmt(b.ratio, 1) };
    putHTML('#c3Say', t('ch3.say.' + (a.id === b.id ? 'one' : a.w !== b.w ? 'mix' : 'same'), v));
  }
  const S = reg(cv, { draw() {
    const { c, f } = lorenzFrame(cv), [a, b] = read(); axes(c, f, t('ch3.cv.x')); diag(c, f);
    curve(c, f, a.pts, q => q[0], q => q[1], C.gold, 2.8); if (a.id !== b.id) curve(c, f, b.pts, q => q[0], q => q[1], C.cyan, 2.8);
    key(c, f, [[C.gold, name(a.id)]].concat(a.id === b.id ? [] : [[C.cyan, name(b.id)]], [[C.mute, t('ch3.cv.eq')]]));
  } });
  ['c3A', 'c3B'].forEach(i => document.getElementById(i).addEventListener('change', () => { sync(); S.dirty = true; })); langHooks.push(sync); sync();
})();

/* ───────── ch5: yard sale ───────── */
(() => {
  const cv = $('#c5Cv'), cv2 = $('#c5Cv2'); if (!cv) return;
  let seed = M.YARD.seed, Y;
  function sync() {
    const o = { rounds: num('c5T'), stake: num('c5S'), chi: num('c5C'), seed }; Y = M.yard(o);
    put('#c5To', fmt(o.rounds, 0)); put('#c5So', pct(o.stake, 0)); put('#c5Co', pct(o.chi, 1));
    put('#c5G', fmt(Y.gini, 2)); put('#c5Top', pct(Y.top10, 0)); put('#c5Bot', pct(Y.bottom50, 1)); put('#c5Bel', u('of100', Y.below));
    putHTML('#c5Say', t('ch5.say.' + (o.rounds === 0 ? 'start' : o.chi > 0 ? 'levy' : 'free'), { t: fmt(o.rounds, 0), g: fmt(Y.gini, 2), top: pct(Y.top10, 0), bot: pct(Y.bottom50, 1), c: pct(o.chi, 1), max: fmt(Y.a[Y.a.length - 1], 1) }));
  }
  const S = reg([cv, cv2], { draw() {
    { const { c, w, h } = fit(cv), hi = Math.max(3, Math.ceil(Y.a[Y.a.length - 1])), f = frame(w, h, MG, 0, 100, 0, hi); grid(c, f, [], [0, hi / 2, hi], String, v => fmt(v, hi % 2 ? 1 : 0) + '×'); axes(c, f, t('ch5.cv.x'));
      const bw = (f.R - f.L) / 100; Y.a.forEach((v, i) => { c.fillStyle = i >= 90 ? C.gold : C.cyan; c.fillRect(f.X(i) + bw * 0.1, f.Y(v), bw * 0.8, f.B - f.Y(v)); });
      curve(c, f, [0, 100], x => x, () => 1, C.mute, 1.6, [5, 4]); key(c, f, [[C.gold, t('ch5.cv.top')], [C.cyan, t('ch5.cv.rest')], [C.mute, t('ch5.cv.avg')]]); }
    { const { c, w, h } = fit(cv2), X = Math.max(10, Y.p.rounds), f = frame(w, h, MG, 0, X, 0, 1); grid(c, f, [0, X / 2, X], [0, 0.5, 1], v => fmt(v, 0), v => fmt(v, 1)); axes(c, f, t('ch5.cv.x2')); curve(c, f, Y.path, p => p.t, p => p.g, C.gold, 2.4); key(c, f, [[C.gold, t('ch5.cv.g')]]); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5T', 'c5S', 'c5C'], go); $('#c5New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: long-run wealth ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const read = () => ({ r: num('c6R'), g: num('c6Gr'), c: num('c6C'), sigma: num('c6S') });
  function sync() {
    const P = read(), W = M.wealth(P), gap = P.r - P.g;
    put('#c6Ro', pct(P.r, 1)); put('#c6Gro', pct(P.g, 1)); put('#c6Co', pct(P.c, 1)); put('#c6So', pct(P.sigma, 0)); put('#c6K', pct(W.kappa, 1));
    put('#c6Top', W.steady ? pct(W.top1, 0) : t('u.nolimit')); put('#c6G', W.steady ? fmt(W.gini, 2) : t('u.nolimit')); put('#c6H', W.steady ? u('yrs', fmt(W.half, 0)) : t('u.never'));
    putHTML('#c6Say', t('ch6.say.' + (!W.steady ? 'run' : gap > 1e-9 ? 'rg' : 'gr'), { r: pct(P.r, 1), g: pct(P.g, 1), c: pct(P.c, 1), gap: fmt(gap * 100, 1), top: W.steady ? pct(W.top1, 0) : '', h: W.steady ? fmt(W.half, 0) : '' }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), f = frame(w, h, MG, 0, 0.1, 0, 1), edge = P.g + P.c;
    if (edge < 0.1) { c.fillStyle = 'rgba(240,122,109,0.14)'; c.fillRect(f.X(edge), f.T, f.R - f.X(edge), f.B - f.T); }
    grid(c, f, [0, 0.02, 0.04, 0.06, 0.08, 0.1], [0, 0.5, 1], v => fmt(v * 100, 0) + '%', v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch6.cv.x'));
    const xs = []; for (let r = 0; r < Math.min(0.1, edge - 1e-4) + 1e-9; r += 0.0005) xs.push(r);
    curve(c, f, xs, r => r, r => M.wealth({ ...P, r }).top1, C.gold, 2.6); curve(c, f, [0, 1], () => P.g, y => y, C.cyan, 2, [5, 4]);
    const W = M.wealth(P); if (W.steady) dot(c, f.X(P.r), f.Y(W.top1), C.red); else { c.strokeStyle = C.red; c.lineWidth = 2.5; c.beginPath(); c.moveTo(f.X(P.r), f.T); c.lineTo(f.X(P.r), f.B); c.stroke(); }
    key(c, f, [[C.gold, t('ch6.cv.top')], [C.cyan, t('ch6.cv.g')], [C.red, t('ch6.cv.now')]]);
  } });
  onIn(['c6R', 'c6Gr', 'c6C', 'c6S'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: couples ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const read = () => ({ s: num('c7S'), sd: num('c7D') });
  function sync() {
    const P = read(), K = M.couples(P), R = M.couples({ sd: P.sd, s: 0 }), d = K.gini / R.gini - 1;
    put('#c7So', (P.s > 0 ? '+' : P.s < 0 ? '−' : '') + fmt(Math.abs(P.s) * 100, 0) + '%'); put('#c7Do', fmt(P.sd, 2));
    put('#c7O', fmt(K.own, 3)); put('#c7G', fmt(K.gini, 3)); put('#c7T', pct(K.top10, 0)); put('#c7X', (d > 0.0005 ? '+' : d < -0.0005 ? '−' : '') + fmt(Math.abs(d) * 100, 0) + '%');
    putHTML('#c7Say', t('ch7.say.' + (P.s > 0.99 ? 'full' : P.s > 0.001 ? 'like' : P.s < -0.001 ? 'opp' : 'rand'), { p: fmt(Math.abs(P.s) * 100, 0) + '%', own: fmt(K.own, 3), g: fmt(K.gini, 3), g0: fmt(R.gini, 3) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), f = frame(w, h, MG, -1, 1, 0, 0.6), K = M.couples(P), xs = Array.from({ length: 41 }, (_, i) => -1 + i / 20);
    grid(c, f, [], [0, 0.2, 0.4, 0.6], String, v => fmt(v, 1)); axes(c, f);
    c.fillStyle = C.mute; [['l', 'left', f.L], ['m', 'center', f.X(0)], ['r', 'right', f.R]].forEach(([k, al, x]) => { c.textAlign = al; c.fillText(t('ch7.cv.' + k), x, f.B + 14); });
    curve(c, f, [-1, 1], x => x, () => K.own, C.mute, 1.8, [5, 4]); curve(c, f, xs, x => x, s => M.couples({ s, sd: P.sd }).gini, C.gold, 2.6); dot(c, f.X(P.s), f.Y(K.gini), C.red);
    key(c, f, [[C.gold, t('ch7.cv.hh')], [C.mute, t('ch7.cv.own')], [C.red, t('ch7.cv.now')]]);
  } });
  onIn(['c7S', 'c7D'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch8: mobility ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const read = () => ({ from: Number(radio('c8from') || 0), gens: num('c8N'), k: num('c8K') });
  function sync() {
    const P = read(), R = M.mobility(P);
    put('#c8No', u(P.gens === 1 ? 'gen1' : 'gen', P.gens)); put('#c8Ko', fmt(P.k, 1)); put('#c8T', pct(R.now[4], 1)); put('#c8B', pct(R.now[0], 1)); put('#c8F', R.fade < 0 ? '300+' : u(R.fade === 1 ? 'gen1' : 'gen', R.fade));
    putHTML('#c8Say', t('ch8.say.' + (P.k < 0.05 ? 'lot' : Math.abs(P.k - 1) < 0.05 ? 'us' : P.k < 1 ? 'loose' : 'stick'), { n: P.gens, f: t('ch8.f' + P.from), top: pct(R.now[4], 1), bot: pct(R.now[0], 1), fade: R.fade }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), R = M.mobility(P), hi = Math.max(...R.now) > 0.5 ? 1 : 0.5, f = frame(w, h, MG, 0, 5, 0, hi);
    grid(c, f, [], [0, hi / 2, hi], String, v => fmt(v * 100, 0) + '%'); axes(c, f); const bw = (f.R - f.L) / 5;
    curve(c, f, [0, 5], x => x, () => 0.2, C.red, 1.8, [5, 4]);
    R.now.forEach((v, i) => { c.fillStyle = i === P.from ? C.gold : C.cyan; c.fillRect(f.X(i) + bw * 0.18, f.Y(v), bw * 0.64, f.B - f.Y(v)); const ty = Math.max(f.Y(v) - 10, f.T + 8), tw = c.measureText(pct(v, 1)).width + 6; c.fillStyle = '#0c0e13'; c.fillRect(f.X(i + 0.5) - tw / 2, ty - 8, tw, 16); c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(pct(v, 1), f.X(i + 0.5), ty); c.fillStyle = C.mute; c.fillText(t('ch8.f' + i), f.X(i + 0.5), f.B + 14); });
    key(c, f, [[C.gold, t('ch8.cv.own')], [C.cyan, t('ch8.cv.oth')], [C.red, t('ch8.cv.even')]]);
  } });
  onIn(['c8N', 'c8K'], () => { sync(); S.dirty = true; }); onRadio('c8from', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
