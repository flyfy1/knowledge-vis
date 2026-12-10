/* What volatility is: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html, written by
   tools/diagrams.cjs). The runtime head follows investment/derivatives/what-the-greeks-measure/app.js. Every number is
   computed by models.js from a seeded generator, so untouched labs show the numbers in the prose. Canvases draw only
   while on screen; nothing animates, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.VolModels;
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


const pt = x => t('u.pt', { v: fmt(x * 100, 1) });
const money = (x, d) => { const v = fmt(x, d == null ? 2 : d), neg = /^[−-]/.test(v); return (neg ? '−' : '') + t('u.usd', { v: neg ? v.slice(1) : v }); };
const pm = x => '±' + pc(x);
const times = x => t('u.x', { v: fmt(x, x < 10 ? 2 : 1) });
function btnSeed(id, fn) { const b = $('#' + id); if (b) b.addEventListener('click', fn); }

/* ═════════ ch1: two ways to measure the same volatility ═════════ */
(function ch1() {
  const cv = $('#v1Cv'), D = M.DEFAULTS.est; let S = {}, seed = D.seed;
  function update() {
    const sigma = val('v1Sig') / 100, n = val('v1N'), gap = val('v1Gap') / 100, o = { ...D, sigma, n, gap, seed };
    const e = M.estimators(o); S = { o, e };
    out('v1Sig', pc(sigma, 0)); out('v1N', days(n)); out('v1Gap', pc(gap, 0));
    put('#v1Cc', pc(e.ccMean)); put('#v1CcS', pm(e.ccSpread)); put('#v1Pk', pc(e.pkMean)); put('#v1PkS', pm(e.pkSpread));
    put('#v1Th', pm(M.theory.ccSpread(n)) + ' · ' + pm(M.theory.pkSpread(n)));
    const key = gap > 0.001 ? 'ch1.say.gap' : 'ch1.say.ok';
    putHTML('#v1Say', t(key, { n: days(n), s: pc(sigma, 0), cs: pm(e.ccSpread), ct: pm(M.theory.ccSpread(n)), ps: pm(e.pkSpread), eff: fmt(M.theory.pkEfficiency, 1), g: pc(gap, 0), pk: pc(e.pkMean), cc: pc(e.ccMean) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, e } = S, hi = Math.max(span([ys(e.cc), ys(e.pk)])[1], o.sigma) * 1.1;
    const f = frame(w, h, MARG, 0, o.days, 0, hi * 100);
    xTicks(c, f, tk(0, o.days, 5)); yTicks(c, f, tk(0, f.y1, 5)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    const P = a => a.map(([x, y]) => [x, y * 100]);
    hline(c, f, o.sigma * 100, C.mute, [5, 4], 1.4);
    line(c, P(e.cc), f, C.gold, 1.8); line(c, P(e.pk), f, C.cyan, 1.8);
  } });
  onAll(['v1Sig', 'v1N', 'v1Gap'].map(i => $('#' + i)), 'input', update);
  btnSeed('v1New', () => { seed += 1; update(); }); langHooks.push(update); update();
})();

/* ═════════ ch3: GARCH(1,1) ═════════ */
(function ch3() {
  const cv = $('#v3Cv'), D = M.DEFAULTS.garch; let S = {}, seed = D.seed;
  function update() {
    let a = val('v3A'), b = val('v3B');
    if (a + b > 0.995) { b = Math.max(0, Math.floor((0.995 - a) * 100 + 1e-9) / 100); $('#v3B').value = b; }
    const volL = val('v3L') / 100, o = { ...D, alpha: a, beta: b, volL, seed }, th = M.garchTheory(o), g = M.garchSample(o);
    S = { o, g };
    out('v3A', fmt(a, 2)); out('v3B', fmt(b, 2)); out('v3L', pc(volL, 0));
    put('#v3P', fmt(th.p, 2)); put('#v3H', a === 0 ? '—' : days(th.halfLife)); put('#v3Kt', isFinite(th.kurt) ? fmt(th.kurt, 1) : '∞'); put('#v3Ks', fmt(g.kurt, 1));
    put('#v3N4', fmt(g.n4, 0) + ' · ' + fmt(g.normal4, 1)); put('#v3Ac', fmt(g.acf1, 2));
    const key = a === 0 ? 'ch3.say.calm' : !isFinite(th.kurt) ? 'ch3.say.inf' : 'ch3.say.ok';
    putHTML('#v3Say', t(key, { hl: days(th.halfLife), kt: fmt(th.kurt, 1), ks: fmt(g.kurt, 1), n4: fmt(g.n4, 0), e4: fmt(g.normal4, 1), l: pc(volL, 0), hi: pc(g.maxVol, 0), lo: pc(g.minVol, 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, g } = S, n = g.r.length, yrs = n / M.DAYS, mid = Math.round(h * 0.52);
    const sdL = o.volL / Math.sqrt(M.DAYS) * 100, rmax = Math.max(span([g.r.map(x => Math.abs(x) * 100)])[1], 4.5 * sdL);
    const f1 = frame(w, mid, [26, 14, 8, 54], 0, yrs, -rmax, rmax), f2 = frame(w, h, [mid + 26, 14, 40, 54], 0, yrs, 0, Math.max(g.maxVol * 100 * 1.1, o.volL * 200));
    yTicks(c, f1, tk(-rmax, rmax, 4)); axes(c, f1, '', t('ch3.cv.y1'));
    c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath();
    for (let i = 0; i < n; i++) { const x = f1.X(i / M.DAYS); c.moveTo(x, f1.Y(0)); c.lineTo(x, f1.Y(g.r[i] * 100)); }
    c.stroke();
    hline(c, f1, 4 * sdL, C.red, [4, 4], 1); hline(c, f1, -4 * sdL, C.red, [4, 4], 1);
    xTicks(c, f2, tk(0, yrs, 5)); yTicks(c, f2, tk(0, f2.y1, 3)); axes(c, f2, t('ch3.cv.x'), t('ch3.cv.y2'));
    hline(c, f2, o.volL * 100, C.line, [4, 4], 1);
    line(c, g.vol.map((v, i) => [i / M.DAYS, v * 100]), f2, C.gold, 1.6);
  } });
  onAll(['v3A', 'v3B', 'v3L'].map(i => $('#' + i)), 'input', update);
  btnSeed('v3New', () => { seed += 1; update(); }); langHooks.push(update); update();
})();

/* ═════════ ch4: the VIX formula on a strip ═════════ */
(function ch4() {
  const cv = $('#v4Cv'), D = M.DEFAULTS.strip; let S = {};
  function update() {
    const atm = val('v4Atm') / 100, skew = val('v4Sk'), range = val('v4Rng') / 100, o = { ...D, atm, skew, range }, s = M.strip(o);
    S = { o, s };
    out('v4Atm', pc(atm, 0)); out('v4Sk', fmt(skew, 1)); out('v4Rng', '±' + pc(range, 0));
    put('#v4Ix', pc(s.index)); put('#v4AtmR', pc(s.atmIv)); put('#v4Gap', pt(s.index - s.atmIv)); put('#v4Ps', pc(s.putShare, 0)); put('#v4Far', pc(s.farShare, 0));
    const key = skew < 0.05 ? 'ch4.say.flat' : 'ch4.say.skew';
    putHTML('#v4Say', t(key, { ix: pc(s.index), atm: pc(s.atmIv), gap: pt(s.index - s.atmIv), ps: pc(s.putShare, 0), far: pc(s.farShare, 0), sk: fmt(skew, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, s } = S, tot = s.rows.reduce((a, q) => a + q.c, 0), x0 = 40, x1 = 160;
    const share = s.rows.map(q => [q.K, q.c / tot * 100]), hi = span([ys(share)])[1] * 1.15;
    const f = frame(w, h, MARG, x0, x1, 0, hi), ivHi = Math.max(...s.rows.map(q => q.iv)) * 100 * 1.1, g = frame(w, h, MARG, x0, x1, 0, Math.max(ivHi, 10));
    xTicks(c, f, tk(x0, x1, 6)); yTicks(c, f, tk(0, hi, 4, (v, d) => fmt(v, Math.max(d, 1)))); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    const bw = Math.max(1, (f.X(o.dK) - f.X(0)) * 0.8);
    for (const [K, v] of share) { c.fillStyle = K < s.K0 ? C.gold : K > s.K0 ? C.cyan : C.ink; c.fillRect(f.X(K) - bw / 2, f.Y(v), bw, f.B - f.Y(v)); }
    vline(c, f, o.F, C.line, [4, 4], 1);
    line(c, s.rows.map(q => [q.K, q.iv * 100]), g, C.violet, 2);
    c.fillStyle = C.violet; c.textAlign = 'right'; c.fillText(t('ch4.cv.y2'), f.R, f.T - 14);
  } });
  onAll(['v4Atm', 'v4Sk', 'v4Rng'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch5: a monthly short-straddle book ═════════ */
(function ch5() {
  const cv = $('#v5Cv'), D = M.DEFAULTS.vrp; let S = {}, seed = D.seed;
  function update() {
    const premium = val('v5Pr') / 100, crashes = val('v5Cr'), jump = val('v5J') / 100, o = { ...D, premium, crashes, jump, seed }, b = M.vrpBook(o);
    S = { o, b };
    out('v5Pr', t('u.pt', { v: fmt(premium * 100, 1) })); out('v5Cr', t('u.perdec', { v: fmt(crashes, 1) })); out('v5J', pc(jump, 0));
    put('#v5Imp', pc(b.avgImp)); put('#v5Rv', pc(b.avgSig)); put('#v5Avg', money(b.avg)); put('#v5Win', pc(b.wins, 0)); put('#v5Worst', money(b.worst)); put('#v5Tot', money(b.total, 0)); put('#v5Dd', money(b.maxDD, 0));
    const key = b.avg > 0 ? 'ch5.say.pos' : 'ch5.say.neg';
    putHTML('#v5Say', t(key, { win: pc(b.wins, 0), avg: money(b.avg), worst: money(b.worst), k: fmt(b.worstInWins, 1), n: fmt(b.crashCount, 0), pr: t('u.pt', { v: fmt(premium * 100, 1) }), tot: money(b.total, 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { b } = S, n = b.rows.length, yrs = n / 12, mid = Math.round(h * 0.55);
    const [lo, hi] = span([b.rows.map(q => q.pnl)]);
    const f1 = frame(w, mid, [26, 14, 8, 54], 0, yrs, Math.min(lo * 1.1, -5), Math.max(hi * 1.1, 5));
    yTicks(c, f1, tk(f1.y0, f1.y1, 4)); axes(c, f1, '', t('ch5.cv.y1')); hline(c, f1, 0, C.line, null, 1);
    const bw = Math.max(1, (f1.R - f1.L) / n * 0.7);
    b.rows.forEach((q, i) => { c.fillStyle = q.pnl >= 0 ? C.gold : C.red; const x = f1.X((i + 0.5) / 12), y = f1.Y(q.pnl), y0 = f1.Y(0); c.fillRect(x - bw / 2, Math.min(y, y0), bw, Math.max(1, Math.abs(y - y0))); });
    const [clo, chi] = span([b.cum, [0]]), pad = Math.max((chi - clo) * 0.08, 5);
    const f2 = frame(w, h, [mid + 26, 14, 40, 54], 0, yrs, clo - pad, chi + pad);
    xTicks(c, f2, tk(0, yrs, 5)); yTicks(c, f2, tk(f2.y0, f2.y1, 3)); axes(c, f2, t('ch5.cv.x'), t('ch5.cv.y2')); hline(c, f2, 0, C.line, null, 1);
    line(c, [[0, 0], ...b.cum.map((v, i) => [(i + 1) / 12, v])], f2, C.cyan, 2);
  } });
  onAll(['v5Pr', 'v5Cr', 'v5J'].map(i => $('#' + i)), 'input', update);
  btnSeed('v5New', () => { seed += 1; update(); }); langHooks.push(update); update();
})();

/* ═════════ ch6: term structure, roll and a shock ═════════ */
(function ch6() {
  const cv = $('#v6Cv'), D = M.DEFAULTS.curve; let S = {};
  function update() {
    const o = { ...D, v0: val('v6V0') / 100, volL: val('v6L') / 100, premium: val('v6Pr') / 100, halfLife: val('v6Hl'), shock: val('v6Sh') }, m = M.termModel(o);
    S = { o, m };
    out('v6V0', pc(o.v0, 0)); out('v6L', pc(o.volL, 0)); out('v6Pr', t('u.pt', { v: fmt(o.premium * 100, 1) })); out('v6Hl', days(o.halfLife)); out('v6Sh', times(o.shock));
    put('#v6Vix', pc(m.a.vix)); put('#v6F1', pc(m.a.f1)); put('#v6F2', pc(m.a.f2)); put('#v6Roll', pc(m.roll)); put('#v6RollY', m.roll >= 0 ? pc(m.rollYear, 0) : '—');
    put('#v6Vb', pc(m.b.vix)); put('#v6Fm', '+' + pc(m.futMove, 0)); put('#v6Inv', pc(m.inverse, 0));
    const key = m.inverse <= -1 ? 'ch6.say.wiped' : m.roll >= 0 ? 'ch6.say.contango' : 'ch6.say.back';
    putHTML('#v6Say', t(key, { vix: pc(m.a.vix), f1: pc(m.a.f1), roll: pc(Math.abs(m.roll)), ry: pc(Math.abs(m.rollYear), 0), vm: '+' + pc(m.vixMove, 0), fm: '+' + pc(m.futMove, 0), inv: pc(m.inverse, 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, m } = S, x1 = 126, A = [], B = [];
    for (let d = 0; d <= x1; d += 1) { A.push([d, m.a.fut(d) * 100]); B.push([d, m.b.fut(d) * 100]); }
    const [lo, hi] = span([ys(A), ys(B)]), f = frame(w, h, MARG, 0, x1, Math.max(0, lo - 4), hi + 4);
    xTicks(c, f, tk(0, x1, 6)); yTicks(c, f, tk(f.y0, f.y1, 5)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    hline(c, f, m.a.q * 100, C.line, [4, 4], 1);
    line(c, A, f, C.gold, 2.6); line(c, B, f, C.red, 2, [6, 5]);
    for (const d of [0, o.window, 2 * o.window]) { dot(c, f.X(d), f.Y(m.a.fut(d) * 100), C.ink, 4.5); dot(c, f.X(d), f.Y(m.b.fut(d) * 100), C.red, 4); }
  } });
  onAll(['v6V0', 'v6L', 'v6Pr', 'v6Hl', 'v6Sh'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch8: leverage and volatility drag ═════════ */
(function ch8() {
  const cv = $('#v8Cv'), D = M.DEFAULTS.drag; let S = {};
  function update() {
    const o = { ...D, L: val('v8L'), vol: val('v8Vol') / 100, mu: val('v8Mu') / 100, cluster: radioVal('v8Cl') }, d = M.dragRun(o);
    S = { o, d };
    out('v8L', times(o.L)); out('v8Vol', pc(o.vol, 0)); out('v8Mu', pc(o.mu, 0));
    put('#v8Ar', pc(o.r + o.L * (o.mu - o.r))); put('#v8Fg', pc(d.formulaL)); put('#v8Rv', pc(d.realised)); put('#v8Cg', d.dead ? '−100%' : pc(d.cagrL)); put('#v8C1', pc(d.cagr1)); put('#v8W', times(d.wL));
    const key = d.dead ? 'ch8.say.dead' : d.cagrL >= 0 ? 'ch8.say.pos' : 'ch8.say.neg';
    putHTML('#v8Say', t(key, { l: times(o.L), ar: pc(o.r + o.L * (o.mu - o.r)), fg: pc(d.formulaL), cg: pc(d.cagrL), c1: pc(d.cagr1), pl: pc(d.pathL), rv: pc(d.realised), w: times(d.wL) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, d } = S, F = [[0, 0], [o.years, d.formulaL * o.years]];
    let [lo, hi] = span([ys(d.P1), ys(d.PL), ys(F)]); lo = Math.max(lo, Math.log(1 / 64)); const pad = (hi - lo) * 0.08 + 0.05;
    const f = frame(w, h, MARG, 0, o.years, lo - pad, hi + pad), ticks = [];
    for (let k = -8; k <= 12; k++) ticks.push([k * Math.LN2, k >= 0 ? fmt(Math.pow(2, k), 0) + '×' : '1/' + fmt(Math.pow(2, -k), 0)]);
    xTicks(c, f, tk(0, o.years, 5)); yTicks(c, f, ticks.filter(([v]) => v >= f.y0 && v <= f.y1)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    clip(c, f, () => { line(c, F, f, C.mute, 1.6, [6, 5]); line(c, d.P1, f, C.cyan, 1.8); line(c, d.PL, f, C.gold, 2.2); });
  } });
  onAll(['v8L', 'v8Vol', 'v8Mu'].map(i => $('#' + i)), 'input', update); onAll(radios('v8Cl'), 'change', update); langHooks.push(update); update();
})();

applyLang();
window.__essayReady = true;
requestAnimationFrame(loop);
})();
