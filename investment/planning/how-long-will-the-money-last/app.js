/* How long will the money last: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html,
   written by tools/diagrams.cjs). The runtime head follows investment/portfolio/how-much-risk-is-worth-taking/app.js.
   Simulated labs start from M.DEFAULTS (the same sizes and seeds as bindings.cjs), so an untouched lab shows the
   numbers in the prose; the "draw again" button moves on to the next seed. */
(() => {
'use strict';
const M = window.MoneyLastModels, DF = M.DEFAULTS;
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
  const L = effLang();
  let s = (COPY[L] && COPY[L][key] != null) ? COPY[L][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = (x, d) => M.fmt(x, d);
const pc = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 1 : d) });
const pts = (x, d) => t('u.pt', { v: fmt(x * 100, d == null ? 2 : d) });
const yrs = (x, d) => isFinite(x) ? t('u.yr', { v: fmt(x, d == null ? 1 : d) }) : t('u.never');
const age = (x, d) => t('u.age', { v: fmt(x, d == null ? 1 : d) });
const mos = (x, d) => t('u.mo', { v: fmt(x, d == null ? 1 : d) });
const times = (x, d) => t('u.x', { v: fmt(x, d == null ? 1 : d) });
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
  for (const s of sims) { if (s.pending) { s.pending = false; s.compute(); s.dirty = true; } if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const radioVal = name => { const r = document.querySelector(`input[name=${name}]:checked`); return r ? r.value : null; };
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const onAll = (els, ev, fn) => els.forEach(e => e.addEventListener(ev, fn));
const val = id => +$('#' + id).value;
const out = (id, s) => put('#' + id + 'o', s);

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], Bt = h - m[2];
  return { L, R, T, B: Bt, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => Bt - (Bt - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 12); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x); if (px < f.L - 1 || px > f.R + 1) continue; const w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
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
function line(c, P, f, col, lw, dash) { c.strokeStyle = col; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); let first = true; for (const [x, y] of P) { if (y == null || !isFinite(y)) { first = true; continue; } const px = f.X(x), py = f.Y(y); if (first) c.moveTo(px, py); else c.lineTo(px, py); first = false; } c.stroke(); c.setLineDash([]); }
function dot(c, x, y, col, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 4.5, 0, 6.283); c.fill(); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
function vline(c, f, x, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.4; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); }
function hline(c, f, y, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); }
function band(c, f, lo, hi, col) { c.fillStyle = col; c.beginPath(); lo.forEach(([x, y], i) => { const px = f.X(x), py = f.Y(y); if (i) c.lineTo(px, py); else c.moveTo(px, py); }); for (let i = hi.length - 1; i >= 0; i--) c.lineTo(f.X(hi[i][0]), f.Y(hi[i][1])); c.closePath(); c.fill(); }
function hist(arr, lo, hi, bins) { const o = Array(bins).fill(0); arr.forEach(x => { const k = Math.floor((x - lo) / (hi - lo) * bins); o[Math.max(0, Math.min(bins - 1, k))]++; }); return o.map(v => v / Math.max(1, arr.length)); }
const MARG = [28, 14, 40, 50];
const pctTick = (v, d) => fmt(v * 100, Math.max(0, d - 2)) + '%';

/* ═════════ ch1: the lifetime budget ═════════ */
(function ch1() {
  const cv = $('#l1Cv'); let S = {};
  function update() {
    const Nw = val('l1Nw'), Nr = val('l1Nr'), r = val('l1R') / 100, L = M.lifetime({ Nw, Nr, r });
    const W = [0]; let w = 0; for (let k = 1; k <= Nw; k++) { w = w * (1 + r) + L.s; W.push(w); } for (let k = 1; k <= Nr; k++) { w = w * (1 + r) - L.spend; W.push(Math.max(0, w)); }
    S = { Nw, Nr, r, L, W };
    out('l1Nw', yrs(Nw, 0)); out('l1Nr', yrs(Nr, 0)); out('l1R', pc(r, 1));
    put('#l1S', pc(L.s)); put('#l1Pot', times(L.pot)); put('#l1Sp', pc(L.spend));
    const paid = L.spend * Nr, own = L.s * Nw;
    putHTML('#l1Say', r === 0 ? t('ch1.say.zero', { s: pc(L.s), nw: Nw, nr: Nr }) : t('ch1.say.pos', { r: pc(r), s: pc(L.s), pot: times(L.pot), g: pc(Math.max(0, 1 - own / paid), 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), N = S.Nw + S.Nr, top = Math.max(...S.W) * 1.12, f = frame(w, h, MARG, 0, N, 0, top);
    xTicks(c, f, tk(0, N, 6)); yTicks(c, f, tk(0, top, 5)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    const bw = (f.R - f.L) / N, sc = (f.B - f.T) * 0.18;
    for (let k = 0; k < N; k++) { const inW = k < S.Nw, v = inW ? S.L.s : S.L.spend; c.fillStyle = inW ? 'rgba(122,214,160,.6)' : 'rgba(99,199,230,.5)'; c.fillRect(f.L + k * bw + 0.5, f.B - v * sc, Math.max(1, bw - 1), v * sc); }
    vline(c, f, S.Nw, C.mute, [3, 4], 1);
    line(c, S.W.map((v, k) => [k, v]), f, C.gold, 2.4);
  } });
  onAll(['l1Nw', 'l1Nr', 'l1R'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch2: years to a target ═════════ */
(function ch2() {
  const cv = $('#l2Cv'); let S = {};
  function update() {
    const s = val('l2S') / 100, r = val('l2R') / 100, w = val('l2W') / 100, n = M.yearsToTarget(s, r, w);
    const ds = n - M.yearsToTarget(Math.min(0.99, s + 0.1), r, w), dr = n - M.yearsToTarget(s, r + 0.01, w);
    S = { s, r, w, n };
    out('l2S', pc(s, 0)); out('l2R', pc(r, 1)); out('l2W', pc(w, 2));
    put('#l2N', yrs(n)); put('#l2T', times((1 - s) / w)); put('#l2Ds', yrs(ds)); put('#l2Dr', yrs(dr));
    putHTML('#l2Say', n > 60 ? t('ch2.say.never', { s: pc(s, 0), r: pc(r), n: yrs(n) }) : t('ch2.say.ok', { s: pc(s, 0), r: pc(r), n: yrs(n), k: fmt((1 - s) / w, 1), ds: yrs(ds), dr: yrs(dr) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, MARG, 0.05, 0.8, 0, 100);
    xTicks(c, f, tk(0.05, 0.8, 6, pctTick)); yTicks(c, f, tk(0, 100, 5)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const curve = r => { const P = []; for (let s = 0.05; s <= 0.8001; s += 0.005) P.push([s, Math.min(100, M.yearsToTarget(s, r, S.w))]); return P; };
    clip(c, f, () => { line(c, curve(Math.max(0, S.r - 0.02)), f, C.red, 1.6, [6, 4]); line(c, curve(S.r + 0.02), f, C.cyan, 1.6, [6, 4]); line(c, curve(S.r), f, C.gold, 2.6); });
    if (S.n <= 100) dot(c, f.X(S.s), f.Y(S.n), C.gold, 6);
  } });
  onAll(['l2S', 'l2R', 'l2W'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch3: real against nominal ═════════ */
(function ch3() {
  const cv = $('#l3Cv'); let S = {};
  function update() {
    const i = val('l3I') / 100, pi = val('l3Pi') / 100, n = val('l3N'), real = M.realRate(i, pi), pp = 100 * M.purchasing(pi, n);
    S = { i, pi, n, real };
    out('l3I', pc(i, 1)); out('l3Pi', pc(pi, 1)); out('l3N', yrs(n, 0));
    put('#l3Real', pc(real, 2)); put('#l3Pp', fmt(pp, 1)); put('#l3Need', fmt(100 * M.nominalNeeded(pi, n), 1));
    putHTML('#l3Say', t('ch3.say.' + (Math.abs(real) < 1e-12 ? 'zero' : real > 0 ? 'pos' : 'neg'), { real: pc(real, 2), n, pp: fmt(pp, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = Math.max(110, 100 * Math.pow(1 + S.real, S.n) * 1.08), f = frame(w, h, MARG, 0, S.n, 0, top);
    xTicks(c, f, tk(0, S.n, 6)); yTicks(c, f, tk(0, top, 5)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    hline(c, f, 100, C.mute, [3, 4], 1);
    const A = [], B = []; for (let k = 0; k <= S.n; k++) { A.push([k, 100 * M.purchasing(S.pi, k)]); B.push([k, 100 * Math.pow(1 + S.real, k)]); }
    line(c, B, f, C.cyan, 2.2); line(c, A, f, C.gold, 2.6);
  } });
  onAll(['l3I', 'l3Pi', 'l3N'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch4: withdrawals, fixed and random ═════════ */
(function ch4() {
  const cv = $('#l4Cv'), d = DF.ch4; let draws = 0, S = {};
  const sim = reg(cv, {
    compute() {
      const K = val('l4K'), m = val('l4M') / 100, s = val('l4S') / 100, det = M.depleteYears(K, m);
      const R = M.withdrawSim({ K, m, s, trials: d.trials, seed: d.seed + draws }), geo = Math.exp(M.lnParams(m, s).mu) - 1, p = R.pRun(d.H);
      S = { K, m, s, det, R, geo, p };
      out('l4K', yrs(K)); out('l4M', pc(m, 1)); out('l4S', pc(s, 0));
      put('#l4W', pc(1 / K, 2)); put('#l4Det', yrs(det)); put('#l4Geo', pc(geo, 2)); put('#l4P', pc(p, 0));
      putHTML('#l4Say', s === 0 ? t('ch4.say.calm', { m: pc(m), w: pc(1 / K, 2), det: yrs(det) }) : t('ch4.say.safe', { w: pc(1 / K, 2), m: pc(m), s: pc(s, 0), det: yrs(det), p: pc(p, 0) }));
    },
    draw() {
      const { c, w, h } = fit(cv), H = 60, top = Math.max(S.K * 1.6, ...S.R.fan.map(q => q[2])) , f = frame(w, h, MARG, 0, H, 0, Math.min(top, S.K * 4));
      xTicks(c, f, tk(0, H, 6)); yTicks(c, f, tk(0, f.y1, 5)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      clip(c, f, () => {
        band(c, f, S.R.fan.map((q, k) => [k, q[0]]), S.R.fan.map((q, k) => [k, q[2]]), 'rgba(233,185,73,.18)');
        S.R.show.forEach(p => line(c, p.map((v, k) => [k, v]), f, 'rgba(233,185,73,.18)', 1));
        line(c, S.R.fan.map((q, k) => [k, q[1]]), f, C.gold, 2.4);
        line(c, M.pathFixed(S.K, S.m, H).map((v, k) => [k, Math.max(0, v)]), f, C.ink, 2);
      });
      vline(c, f, d.H, C.red, [4, 4], 1.2);
    }
  });
  function recompute() { sim.pending = true; }
  onAll(['l4K', 'l4M', 'l4S'].map(i => $('#' + i)), 'input', recompute);
  $('#l4Go').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); sim.compute(); sim.pending = false;
})();

/* ═════════ ch5: sequence risk ═════════ */
(function ch5() {
  const cv = $('#l5Cv'), d = DF.ch5, SEQ = M.SEQ; let draws = 0, S = {}, shK = null, shuf = null;
  const sim = reg(cv, {
    compute() {
      const K = val('l5K'), o = radioVal('l5O');
      if (shK !== K) { shK = K; shuf = M.seqShuffles(SEQ, K, d.trials, d.seed); }
      let rets = SEQ; if (o === 'worst') rets = M.worstFirst(SEQ); else if (o === 'best') rets = M.bestFirst(SEQ); else if (o === 'rand') rets = M.shuffle(SEQ, M.rng(1000 + draws));
      const run = M.runSeq(rets, K, true);
      S = { K, run, shuf };
      out('l5K', yrs(K, 0));
      put('#l5Mean', pc(M.mean(SEQ), 1)); put('#l5Geo', pc(M.geo(SEQ), 2)); put('#l5End', isFinite(run.dep) ? '0' : fmt(run.end, 1)); put('#l5P', pc(shuf.pOut30, 0));
      putHTML('#l5Say', isFinite(run.dep) ? t('ch5.say.out', { d: run.dep }) : t('ch5.say.last', { end: fmt(run.end, 1), p: pc(shuf.pOut30, 0) }));
    },
    draw() {
      const { c, w, h } = fit(cv), top = Math.max(S.K * 2.6, ...S.run.path) * 1.05, f = frame(w, h, MARG, 0, 30, 0, top);
      xTicks(c, f, tk(0, 30, 6)); yTicks(c, f, tk(0, top, 5)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      const hs = hist(S.shuf.years.filter(y => y <= 30), 0.5, 30.5, 30).map(v => v * S.shuf.years.filter(y => y <= 30).length / S.shuf.years.length), hm = Math.max(0.02, ...hs);
      const bw = (f.R - f.L) / 30; hs.forEach((v, k) => { if (!v) return; const bh = (f.B - f.T) * 0.5 * v / hm; c.fillStyle = 'rgba(240,122,109,.35)'; c.fillRect(f.X(k + 0.5) + 1, f.B - bh, Math.max(1, bw - 2), bh); });
      hline(c, f, S.K, C.mute, [3, 4], 1);
      line(c, S.run.path.map((v, k) => [k, v]), f, C.gold, 2.6);
    }
  });
  function recompute() { sim.pending = true; }
  onAll([$('#l5K'), ...$$('input[name=l5O]')], 'input', recompute); onAll($$('input[name=l5O]'), 'change', recompute);
  $('#l5Go').addEventListener('click', () => { draws++; const r = $('input[name=l5O][value=rand]'); r.checked = true; recompute(); });
  langHooks.push(recompute); sim.compute(); sim.pending = false;
})();

/* ═════════ ch6: a survival curve ═════════ */
(function ch6() {
  const cv = $('#l6Cv'), b = DF.ch6.b; let S = {};
  function update() {
    const x = val('l6X'), m = val('l6M'); let H = val('l6H'); if (H <= x) H = x + 1;
    const o = M.surv(x, H - x, m, b);
    S = { x, m, H, o };
    out('l6X', age(x, 0)); out('l6M', age(m, 1)); out('l6H', age(H, 0));
    put('#l6Med', age(x + M.medianLife(x, m, b))); put('#l6E', yrs(M.expLife(x, m, b))); put('#l6O', pc(o)); put('#l6A', age(M.ageAtSurv(x, 0.1, m, b), 0));
    putHTML('#l6Say', t(o >= 0.1 ? 'ch6.say.lo' : 'ch6.say.hi', { h: H, o: pc(o) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, MARG, S.x, 112, 0, 1.05);
    xTicks(c, f, tk(S.x, 112, 6)); yTicks(c, f, tk(0, 1, 5, pctTick)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    const P = []; for (let a = S.x; a <= 112; a += 0.25) P.push([a, M.surv(S.x, a - S.x, S.m, b)]);
    const tail = P.filter(p => p[0] >= S.H); if (tail.length) band(c, f, tail.map(p => [p[0], 0]), tail, 'rgba(240,122,109,.35)');
    line(c, P, f, C.gold, 2.6); vline(c, f, S.H, C.red, [4, 4], 1.2);
  } });
  onAll(['l6X', 'l6M', 'l6H'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch7: annuities and the pool ═════════ */
(function ch7() {
  const cv = $('#l7Cv'), cv2 = $('#l7Cv2'), d = DF.ch7, NS = [10, 30, 100, 300, 1000]; let S = {};
  const sim = reg([cv, cv2], {
    compute() {
      const r = val('l7R') / 100, dm = val('l7Dm'), load = val('l7L') / 100, N = NS[val('l7N')];
      const A = M.annuity({ ...d, r, dm, load }), curve = NS.map(n => [n, M.poolSim({ ...d, r, dm, load, N: n }).pShort]);
      const sh = curve.find(p => p[0] === N)[1];
      S = { A, curve, N, sh };
      out('l7R', pc(r, 1)); out('l7Dm', yrs(dm)); out('l7L', pc(load, 0)); out('l7N', t('u.ppl', { v: fmt(N, 0) }));
      put('#l7Self', pc(A.self, 2)); put('#l7Fair', pc(A.fair, 2)); put('#l7Pr', pc(A.priced, 2)); put('#l7Mwr', fmt(A.mwr, 2)); put('#l7Sh', pc(sh, 0));
      putHTML('#l7Say', A.priced > A.self ? t('ch7.say.ok', { p: pc(A.priced, 2), d: pts(A.priced - A.self), mwr: fmt(A.mwr, 2), n: fmt(N, 0), s: pc(sh, 0) }) : t('ch7.say.bad', { p: pc(A.priced, 2) }));
    },
    draw() {
      { const { c, w, h } = fit(cv), items = [['self', S.A.self, C.mute], ['fair', S.A.fair, C.cyan], ['priced', S.A.priced, C.gold]], top = Math.max(...items.map(i => i[1])) * 1.15;
        const L = Math.min(150, w * 0.36), R = w - 70, rowH = (h - 34) / 3;
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), 8, 12);
        items.forEach(([k, v, col], i) => { const y = 26 + i * rowH + rowH / 2; c.fillStyle = C.ink; c.textAlign = 'right'; c.fillText(t('ch7.bar.' + k), L - 8, y); c.fillStyle = col; c.fillRect(L, y - 9, (R - L) * v / top, 18); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(pc(v, 2), L + (R - L) * v / top + 6, y); }); }
      { const { c, w, h } = fit(cv2), lx = v => Math.log10(v), f = frame(w, h, [28, 14, 40, 50], 1, 3, 0, 0.6);
        xTicks(c, f, NS.map(n => [lx(n), String(n)])); yTicks(c, f, tk(0, 0.6, 3, pctTick)); axes(c, f, t('ch7.cv2.x'), t('ch7.cv2.y'));
        line(c, S.curve.map(([n, p]) => [lx(n), p]), f, C.red, 2.2); S.curve.forEach(([n, p]) => dot(c, f.X(lx(n)), f.Y(p), n === S.N ? C.gold : C.red, n === S.N ? 6 : 3.5)); }
    }
  });
  function recompute() { sim.pending = true; }
  onAll(['l7R', 'l7Dm', 'l7L', 'l7N'].map(i => $('#' + i)), 'input', recompute);
  langHooks.push(recompute); sim.compute(); sim.pending = false;
})();

/* ═════════ ch8: replacement rate ═════════ */
(function ch8() {
  const cv = $('#l8Cv'), d = DF.ch8; let S = {};
  function update() {
    const p = val('l8P') / 100, r = val('l8R') / 100, Nr = val('l8Nr'), L = M.lifetime({ ...d, p, r, Nr }), L0 = M.lifetime({ ...d, p: 0, r, Nr });
    S = { p, r, Nr, L };
    out('l8P', pc(p, 0)); out('l8R', pc(r, 1)); out('l8Nr', yrs(Nr, 0));
    put('#l8S', pc(L.s)); put('#l8G', pc(L.gap)); put('#l8S0', pc(L0.s));
    putHTML('#l8Say', L.s > 1e-9 ? t('ch8.say.ok', { p: pc(p, 0), s: pc(L.s), g: pc(L.gap) }) : t('ch8.say.full', { p: pc(p, 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = Math.max(0.1, M.lifetime({ ...d, p: 0, r: S.r, Nr: S.Nr }).s * 1.15), f = frame(w, h, MARG, 0, 1, 0, top);
    xTicks(c, f, tk(0, 1, 5, pctTick)); yTicks(c, f, tk(0, top, 5, pctTick)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    const P = []; for (let p = 0; p <= 1.0001; p += 0.02) P.push([p, M.lifetime({ ...d, p, r: S.r, Nr: S.Nr }).s]);
    line(c, P, f, C.gold, 2.6); dot(c, f.X(S.p), f.Y(S.L.s), C.gold, 6);
  } });
  onAll(['l8P', 'l8R', 'l8Nr'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch9: the emergency fund ═════════ */
(function ch9() {
  const cv = $('#l9Cv'), d = DF.ch9; let S = {};
  function update() {
    const o = { B: val('l9B'), mu: val('l9Mu'), q: val('l9Q') / 100, k: val('l9K'), delta: d.delta }, R = M.buffer(o);
    S = { o, R };
    out('l9B', mos(o.B)); out('l9Mu', mos(o.mu)); out('l9Q', pc(o.q, 0)); out('l9K', fmt(o.k, 1));
    put('#l9P', pc(R.pOut, 0)); put('#l9U', fmt(R.unc, 2)); put('#l9H', fmt(R.hold, 2)); put('#l9Bs', mos(R.Bstar));
    putHTML('#l9Say', R.Bstar > 0 ? t('ch9.say.in', { b: mos(o.B), p: pc(R.pOut, 0), bs: mos(R.Bstar) }) : t('ch9.say.none'));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X1 = 24, o = S.o, g = B => o.k * o.q * o.mu * Math.exp(-B / o.mu), hc = B => B * o.delta;
    const top = Math.max(g(0), hc(X1) * 0.6, 0.1) * 1.1, f = frame(w, h, MARG, 0, X1, 0, top);
    xTicks(c, f, tk(0, X1, 6)); yTicks(c, f, tk(0, top, 5)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    const G = [], Hh = [], Tt = []; for (let B = 0; B <= X1; B += 0.1) { G.push([B, g(B)]); Hh.push([B, hc(B)]); Tt.push([B, g(B) + hc(B)]); }
    clip(c, f, () => { line(c, G, f, C.gold, 2.2); line(c, Hh, f, C.cyan, 2.2); line(c, Tt, f, C.ink, 2); });
    vline(c, f, o.B, C.red, [4, 4], 1.2); if (S.R.Bstar > 0 && S.R.Bstar < X1) dot(c, f.X(S.R.Bstar), f.Y(g(S.R.Bstar) + hc(S.R.Bstar)), C.ink, 5);
  } });
  onAll(['l9B', 'l9Mu', 'l9Q', 'l9K'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch10: lump sum against instalments ═════════ */
(function ch10() {
  const cv = $('#l10Cv'), d = DF.ch10; let draws = 0, S = {};
  const sim = reg(cv, {
    compute() {
      const mu = val('l10Mu') / 100, sig = val('l10Sig') / 100, n = val('l10N'), R = M.lumpVsDca({ ...d, mu, sig, n, seed: d.seed + draws });
      S = { R };
      out('l10Mu', pc(mu, 1)); out('l10Sig', pc(sig, 0)); out('l10N', mos(n, 0));
      put('#l10P', pc(R.pLump, 0)); put('#l10Med', fmt(R.med, 3)); put('#l10R', fmt(R.lo, 2) + '–' + fmt(R.hi, 2));
      putHTML('#l10Say', t(mu > d.rf ? 'ch10.say.up' : 'ch10.say.flat', { p: pc(R.pLump, 0), lo: fmt(R.lo, 2), hi: fmt(R.hi, 2) }));
    },
    draw() {
      const { c, w, h } = fit(cv), lo = Math.min(0.6, M.quant(S.R.ratio, 0.005)), hi = Math.max(1.4, M.quant(S.R.ratio, 0.995)), hs = hist(S.R.ratio, lo, hi, 50), top = Math.max(0.02, ...hs) * 1.15;
      const f = frame(w, h, MARG, lo, hi, 0, top);
      xTicks(c, f, tk(lo, hi, 6)); yTicks(c, f, tk(0, top, 4, pctTick)); axes(c, f, t('ch10.cv.x'), t('ch10.cv.y'));
      const bw = (f.R - f.L) / hs.length; hs.forEach((v, k) => { if (!v) return; const x0 = lo + (hi - lo) * k / hs.length; c.fillStyle = x0 >= 1 ? 'rgba(233,185,73,.75)' : 'rgba(99,199,230,.6)'; c.fillRect(f.L + k * bw + 1, f.Y(v), Math.max(1, bw - 2), f.B - f.Y(v)); });
      vline(c, f, 1, C.ink, [], 1.6);
    }
  });
  function recompute() { sim.pending = true; }
  onAll(['l10Mu', 'l10Sig', 'l10N'].map(i => $('#' + i)), 'input', recompute);
  $('#l10Go').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); sim.compute(); sim.pending = false;
})();

applyLang();
window.__essayReady = true;
requestAnimationFrame(loop);
})();
