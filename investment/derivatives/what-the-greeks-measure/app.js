/* What the option Greeks measure: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html, written
   by tools/diagrams.cjs). The runtime head follows investment/derivatives/what-the-wheel-earns/app.js. Every number is
   computed by models.js (Black–Scholes); untouched labs show the numbers in the prose. Canvases draw only while on
   screen; nothing animates, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.GreeksModels, BS = M.DEFAULTS.bs;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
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
  const Lg = effLang();
  let s = (COPY[Lg] && COPY[Lg][key] != null) ? COPY[Lg][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = (x, d) => M.fmt(x, d);
const pc = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 1 : d) });
// the sign goes in front of the whole amount ("−$1,135"), never between "$" and the digits
const usd = (x, d) => { const v = fmt(x, d == null ? 0 : d), neg = /^[−-]/.test(v); return (neg ? '−' : '') + t('u.usd', { v: neg ? v.slice(1) : v }); };
const days = x => t('u.day', { v: fmt(x, 0) });
const sh = x => { const v = fmt(x, 0), neg = /^[−-]/.test(v); return (neg ? '−' : '') + t('u.sh', { v: neg ? v.slice(1) : v }); };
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
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const radioVal = name => { const r = document.querySelector(`input[name=${name}]:checked`); return r ? r.value : null; };
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const onAll = (els, ev, fn) => els.forEach(e => e.addEventListener(ev, fn));
const val = id => +$('#' + id).value;
const out = (id, s) => put('#' + id + 'o', s);
const radios = name => $$(`input[name=${name}]`);

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const Lf = m[3], R = w - m[1], T = m[0], Bt = h - m[2];
  return { L: Lf, R, T, B: Bt, x0, x1, y0, y1, X: x => Lf + (R - Lf) * (x - x0) / (x1 - x0), Y: y => Bt - (Bt - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 14); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  const its = items.slice().sort((a, b) => f.X(a[0]) - f.X(b[0]));
  for (const [x, s] of its) { const px = f.X(x); if (px < f.L - 1 || px > f.R + 1) continue; const w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 1 || py > f.B + 1) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function nice(lo, hi, n) {
  const span = hi - lo || 1, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, o = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + st * 1e-9; v += st) o.push(Math.abs(v) < st * 1e-9 ? 0 : v);
  return { ticks: o, d: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) };
}
const tk = (lo, hi, n, f) => { const k = nice(lo, hi, n); return k.ticks.map(v => [v, f ? f(v, k.d) : fmt(v, k.d)]); };
const kTick = v => Math.abs(v) >= 1000 ? fmt(v / 1000, Math.abs(v) % 1000 ? 1 : 0) + 'k' : fmt(v, 0);
function line(c, P, f, col, lw, dash) { c.strokeStyle = col; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); let first = true; for (const [x, y] of P) { if (y == null || !isFinite(y)) { first = true; continue; } const px = f.X(x), py = f.Y(y); if (first) c.moveTo(px, py); else c.lineTo(px, py); first = false; } c.stroke(); c.setLineDash([]); }
function dot(c, x, y, col, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 4.5, 0, 6.283); c.fill(); }
function vline(c, f, x, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.4; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); }
function hline(c, f, y, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
const MARG = [30, 14, 40, 54];
const span = arrs => { let lo = Infinity, hi = -Infinity; for (const a of arrs) for (const v of a) { if (v == null || !isFinite(v)) continue; if (v < lo) lo = v; if (v > hi) hi = v; } return [lo, hi]; };
const ys = P => P.map(p => p[1]);

/* ═════════ ch1: price against payoff ═════════ */
(function ch1() {
  const cv = $('#g1Cv'); let S = {};
  function update() {
    const right = radioVal('g1Side'), s = val('g1S'), d = val('g1D'), sigma = val('g1Sig') / 100, o = { ...BS, S: s, T: d / 365, sigma, right };
    const b = M.bs(o), tv = b.price - b.intrinsic;
    S = { o, b };
    out('g1S', usd(s)); out('g1D', days(d)); out('g1Sig', pc(sigma, 0));
    put('#g1Px', usd(b.price, 2)); put('#g1In', usd(b.intrinsic, 2)); put('#g1Tv', usd(tv, 2)); put('#g1Pr', pc(b.pItm));
    const near = Math.abs(s - BS.K) < 3, itm = right === 'C' ? s > BS.K : s < BS.K;
    const key = near ? 'ch1.say.atm' : tv < -0.005 ? 'ch1.say.neg' : itm ? 'ch1.say.itm' : 'ch1.say.otm';
    putHTML('#g1Say', t(key, { s: usd(s), px: usd(b.price, 2), inn: usd(b.intrinsic, 2), tv: usd(key === 'ch1.say.neg' ? -tv : tv, 2) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 400, x1 = 600, P = [], Q = [];
    for (let s = x0; s <= x1; s += 1) { P.push([s, M.bs({ ...S.o, S: s }).price]); Q.push([s, Math.max(S.o.right === 'C' ? s - S.o.K : S.o.K - s, 0)]); }
    const [, hi] = span([ys(P), ys(Q)]), f = frame(w, h, MARG, x0, x1, 0, hi * 1.1);
    xTicks(c, f, tk(x0, x1, 5)); yTicks(c, f, tk(0, f.y1, 5)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    vline(c, f, S.o.K, C.line, [4, 4], 1);
    line(c, Q, f, C.mute, 1.8); line(c, P, f, C.gold, 2.8);
    vline(c, f, S.o.S, C.red, [4, 4], 1.2); dot(c, f.X(S.o.S), f.Y(S.b.price), C.gold, 5.5);
  } });
  onAll(['g1S', 'g1D', 'g1Sig'].map(i => $('#' + i)), 'input', update); onAll(radios('g1Side'), 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch3: the Greeks dashboard ═════════ */
(function ch3() {
  const cv = $('#g3Cv'); let S = {};
  function update() {
    const right = radioVal('g3Side'), s = val('g3S'), d = val('g3D'), sigma = val('g3Sig') / 100, o = { ...BS, S: s, T: d / 365, sigma, right };
    const b = M.bs(o), b10 = M.bs({ ...o, S: s + 10 });
    S = { o, b };
    out('g3S', usd(s)); out('g3D', days(d)); out('g3Sig', pc(sigma, 0));
    put('#g3Delta', fmt(b.delta, 3)); put('#g3Pitm', pc(b.pItm)); put('#g3Gamma', fmt(b.gamma, 4)); put('#g3Theta', usd(b.thetaDay, 3)); put('#g3Vega', usd(b.vegaPt, 3)); put('#g3Rho', usd(b.rhoPt, 3));
    putHTML('#g3Say', t('ch3.say', { d: fmt(b.delta, 3), d1: usd(b.delta, 2), sh: sh(b.delta * 100), d10: fmt(b10.delta, 3), p: pc(b.pItm), gap: t('u.pt', { v: fmt(Math.abs(Math.abs(b.delta) - b.pItm) * 100, 1) }) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 400, x1 = 600, D = [], Pr = [], E = [];
    for (let s = x0; s <= x1; s += 1) { const b = M.bs({ ...S.o, S: s }); D.push([s, Math.abs(b.delta)]); Pr.push([s, b.pItm]); E.push([s, (S.o.right === 'C' ? s > S.o.K : s < S.o.K) ? 1 : 0]); }
    const f = frame(w, h, MARG, x0, x1, 0, 1.08);
    xTicks(c, f, tk(x0, x1, 5)); yTicks(c, f, tk(0, 1, 4, (v, d) => fmt(v, Math.max(1, d)))); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    vline(c, f, S.o.K, C.line, [4, 4], 1);
    line(c, E, f, C.mute, 1.4); line(c, Pr, f, C.cyan, 2, [6, 5]); line(c, D, f, C.gold, 2.8);
    vline(c, f, S.o.S, C.red, [4, 4], 1.2); dot(c, f.X(S.o.S), f.Y(Math.abs(S.b.delta)), C.gold, 5.5); dot(c, f.X(S.o.S), f.Y(S.b.pItm), C.cyan, 4);
  } });
  onAll(['g3S', 'g3D', 'g3Sig'].map(i => $('#' + i)), 'input', update); onAll(radios('g3Side'), 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch4: P&L explain ═════════ */
(function ch4() {
  const cv = $('#g4Cv'); let S = {};
  function update() {
    const q = radioVal('g4Pos') === 'S' ? -1 : 1, dS = val('g4dS'), dd = val('g4Days'), dv = val('g4dV') / 100;
    const e = M.explain(BS, dS, dd, dv, q), k = x => x * 100;
    S = { q, dS, e };
    out('g4dS', (dS > 0 ? '+' : '') + usd(dS)); out('g4Days', days(dd)); out('g4dV', t('u.pt', { v: (dv > 0 ? '+' : '') + fmt(dv * 100, 0) }));
    put('#g4Full', usd(k(e.full))); put('#g4Dl', usd(k(e.delta))); put('#g4Gm', usd(k(e.gamma))); put('#g4Th', usd(k(e.theta))); put('#g4Vg', usd(k(e.vega))); put('#g4Res', usd(k(e.resid), 1));
    const big = Math.abs(e.resid) > 0.05 * Math.max(Math.abs(e.full), 1);
    putHTML('#g4Say', t(big ? 'ch4.say.big' : 'ch4.say.small', { sum: usd(k(e.approx)), full: usd(k(e.full)), res: usd(k(e.resid), 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 440, x1 = 560, a = S.e.now, q = S.q, P = [], T1 = [], Q2 = [];
    for (let s = x0; s <= x1; s += 1) { const ds = s - BS.S; P.push([s, q * M.bs({ ...BS, S: s }).price]); T1.push([s, q * (a.price + a.delta * ds)]); Q2.push([s, q * (a.price + a.delta * ds + 0.5 * a.gamma * ds * ds)]); }
    const [lo, hi] = span([ys(P), ys(T1)]), pad = (hi - lo) * 0.1, f = frame(w, h, MARG, x0, x1, lo - pad, hi + pad);
    xTicks(c, f, tk(x0, x1, 6)); yTicks(c, f, tk(f.y0, f.y1, 5)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    clip(c, f, () => { line(c, T1, f, C.cyan, 1.8, [6, 5]); line(c, Q2, f, C.violet, 2, [2, 4]); line(c, P, f, C.gold, 2.8); });
    const s1 = BS.S + S.dS; vline(c, f, BS.S, C.line, [4, 4], 1); vline(c, f, s1, C.red, [4, 4], 1.2);
    dot(c, f.X(BS.S), f.Y(q * a.price), C.ink, 4); dot(c, f.X(s1), f.Y(q * M.bs({ ...BS, S: s1 }).price), C.gold, 5.5);
  } });
  onAll(['g4dS', 'g4Days', 'g4dV'].map(i => $('#' + i)), 'input', update); onAll(radios('g4Pos'), 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch5: gamma and theta over days to expiry ═════════ */
(function ch5() {
  const cv = $('#g5Cv'); let S = {};
  function update() {
    const K = val('g5K'), d = val('g5D'), sR = val('g5R') / 100, o = { ...BS, K, T: d / 365 }, b = M.bs(o), be = M.breakeven(o), pl = M.hedgedDay(o, sR) * 100;
    S = { K, d };
    out('g5K', usd(K)); out('g5D', days(d)); out('g5R', pc(sR, 0));
    put('#g5Th', usd(b.thetaDay * 100, 2)); put('#g5Gm', fmt(b.gamma, 4)); put('#g5Be', isFinite(be) ? usd(be, 2) + ' · ' + pc(be / BS.S, 2) : '—'); put('#g5Pl', usd(pl, 2));
    const key = Math.abs(sR - BS.sigma) < 0.005 ? 'ch5.say.even' : sR > BS.sigma ? 'ch5.say.long' : 'ch5.say.short';
    putHTML('#g5Say', t(key, { r: pc(sR, 0), pl: usd(Math.abs(pl), 2), be: isFinite(be) ? usd(be, 2) : '—' }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), A = [], G = [];
    for (let d = 60; d >= 1; d -= 0.25) { const b = M.bs({ ...BS, K: S.K, T: d / 365 }); A.push([d, -b.thetaDay * 100]); G.push([d, 0.5 * BS.sigma * BS.sigma * BS.S * BS.S * b.gamma / 365 * 100]); }
    const [, hi] = span([ys(A), ys(G)]), f = frame(w, h, MARG, 60, 1, 0, Math.max(hi, 1) * 1.1);
    xTicks(c, f, [[60, '60'], [45, '45'], [30, '30'], [15, '15'], [7, '7'], [1, '1']]); yTicks(c, f, tk(0, f.y1, 5)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    line(c, A, f, C.gold, 2.8); line(c, G, f, C.cyan, 2, [6, 5]);
    vline(c, f, S.d, C.red, [4, 4], 1.2);
    const b = M.bs({ ...BS, K: S.K, T: S.d / 365 }); dot(c, f.X(S.d), f.Y(-b.thetaDay * 100), C.gold, 5.5);
  } });
  onAll(['g5K', 'g5D', 'g5R'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch6: the straddle through earnings ═════════ */
(function ch6() {
  const cv = $('#g6Cv'), E = M.DEFAULTS.event; let S = {};
  const run = (o, mv) => M.earnings({ ...o, move: mv });
  function update() {
    const o = { ...E, sigB: val('g6Base') / 100, e: val('g6E') / 100, dte: val('g6Dte') }, mv = val('g6Mv') / 100, r = run(o, mv);
    S = { o, r, mv };
    out('g6Base', pc(o.sigB, 0)); out('g6E', pc(o.e)); out('g6Dte', days(o.dte)); out('g6Mv', (mv > 0 ? '+' : '') + pc(mv));
    put('#g6IvPre', pc(r.ivPre)); put('#g6IvPost', pc(r.ivPost)); put('#g6Strad', usd(r.strad0 * 100)); put('#g6Imp', '±' + pc(r.implied)); put('#g6Need', '±' + pc(r.need)); put('#g6Pnl', usd(r.pnl * 100));
    putHTML('#g6Say', t(r.pnl >= 0 ? 'ch6.say.win' : 'ch6.say.lose', { mv: (mv > 0 ? '+' : '') + pc(mv), need: '±' + pc(r.need), pnl: usd(Math.abs(r.pnl * 100)), pre: pc(r.ivPre), post: pc(r.ivPost) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), A = [], B = [], o = S.o, T1 = Math.max(o.dte - 1, 0) / 365;
    for (let m = -0.2; m <= 0.2001; m += 0.005) {
      A.push([m * 100, run(o, m).pnl * 100]);
      const S1 = o.S * (1 + m), q = { S: S1, K: o.K, T: T1, r: o.r, sigma: S.r.ivPre };
      B.push([m * 100, (M.bs({ ...q, right: 'C' }).price + M.bs({ ...q, right: 'P' }).price - S.r.strad0) * 100]);
    }
    const [lo, hi] = span([ys(A), ys(B)]), pad = (hi - lo) * 0.08, f = frame(w, h, MARG, -20, 20, lo - pad, hi + pad);
    xTicks(c, f, tk(-20, 20, 8, v => fmt(v, 0) + '%')); yTicks(c, f, tk(f.y0, f.y1, 5, kTick)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    hline(c, f, 0, C.mute, [3, 4], 1);
    for (const s of [-1, 1]) vline(c, f, s * S.r.implied * 100, C.mute, [2, 4], 1.2);
    line(c, B, f, C.cyan, 2, [6, 5]); line(c, A, f, C.gold, 2.8);
    vline(c, f, S.mv * 100, C.red, [4, 4], 1.2); dot(c, f.X(S.mv * 100), f.Y(S.r.pnl * 100), C.gold, 5.5);
  } });
  onAll(['g6Base', 'g6E', 'g6Dte', 'g6Mv'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch8: position Greeks ═════════ */
(function ch8() {
  const cv = $('#g8Cv'), O = M.DEFAULTS.book; let S = {};
  function update() {
    const id = radioVal('g8Str'), legs = M.STRATS[id], s = val('g8S'), d = val('g8D'), T = d / 365, g = M.book(legs, { ...O, S: s, T }), pnl = M.bookPnl(legs, O, s, T);
    S = { legs, s, T };
    out('g8S', usd(s)); out('g8D', days(d));
    put('#g8Delta', sh(g.delta)); put('#g8Gamma', fmt(g.gamma, 2)); put('#g8Theta', usd(g.thetaDay, 1)); put('#g8Vega', usd(g.vegaPt, 1)); put('#g8Pnl', usd(pnl));
    const key = Math.abs(g.gamma) < 0.005 ? 'ch8.say.flat' : g.gamma < 0 ? 'ch8.say.short' : 'ch8.say.long';
    putHTML('#g8Say', t(key, { g: fmt(g.gamma, 2), th: usd(g.thetaDay, 1), ga: fmt(Math.abs(g.gamma), 2) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 420, x1 = 580, A = [], B = [];
    for (let s = x0; s <= x1; s += 1) { A.push([s, M.bookPnl(S.legs, O, s, 0)]); B.push([s, M.bookPnl(S.legs, O, s, S.T)]); }
    const [lo, hi] = span([ys(A), ys(B)]), pad = Math.max((hi - lo) * 0.08, 20), f = frame(w, h, MARG, x0, x1, lo - pad, hi + pad);
    xTicks(c, f, tk(x0, x1, 6)); yTicks(c, f, tk(f.y0, f.y1, 5, kTick)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    hline(c, f, 0, C.mute, [3, 4], 1);
    line(c, A, f, C.mute, 1.8); line(c, B, f, C.gold, 2.8);
    vline(c, f, S.s, C.red, [4, 4], 1.2); dot(c, f.X(S.s), f.Y(M.bookPnl(S.legs, O, S.s, S.T)), C.gold, 5.5);
  } });
  onAll(['g8S', 'g8D'].map(i => $('#' + i)), 'input', update); onAll(radios('g8Str'), 'change', update); langHooks.push(update); update();
})();

applyLang();
window.__essayReady = true;
requestAnimationFrame(loop);
})();
