/* How much risk is worth taking: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html,
   written by tools/diagrams.cjs). The runtime head follows investment/rates/what-the-yield-curve-says/app.js.
   Simulated labs start from M.DEFAULTS (the same sizes and seeds as bindings.cjs), so an untouched lab shows the
   numbers in the prose; "再抽一次" moves on to the next seed. */
(() => {
'use strict';
const M = window.RiskModels, A = M.ASSETS, DF = M.DEFAULTS, SIG = M.covFrom(A.sig, A.rho);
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
const pc = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 2 : d) });        // decimal → "4.56%"
const pts = (x, d) => t('u.pt', { v: fmt(x * 100, d == null ? 1 : d) });         // decimal → "2.7 个百分点"
const times = (x, d) => t('u.x', { v: fmt(x, d == null ? (x >= 10 ? 0 : 2) : d) });
const nm = i => [t('a0'), t('a1'), t('a2'), t('a3')][i];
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
const radios = name => $$(`input[name=${name}]`);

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
function ring(c, x, y, col, r) { c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r || 8, 0, 6.283); c.stroke(); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
function vline(c, f, x, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.4; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); }
function hline(c, f, y, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); }
function label(c, s, x, y, col, align) { c.fillStyle = col || C.mute; c.font = FONT; c.textAlign = align || 'left'; c.fillText(s, x, y); }
function hist(arr, lo, hi, bins) { const o = Array(bins).fill(0); arr.forEach(x => { const k = Math.floor((x - lo) / (hi - lo) * bins); o[Math.max(0, Math.min(bins - 1, k))]++; }); return o.map(v => v / Math.max(1, arr.length)); }
function bars(c, f, h, lo, hi, col) { const bw = (f.R - f.L) / h.length; h.forEach((v, k) => { if (!v) return; const y = f.Y(v); c.fillStyle = col; c.fillRect(f.L + k * bw + 1, y, Math.max(1, bw - 2), f.B - y); }); }
const MARG = [28, 14, 40, 50];
const wList = w => w.map((x, i) => t('ch2.w.item', { a: nm(i), w: pc(x, 0) })).join(' · ');

/* ═════════ ch1: the risk floor ═════════ */
(function ch1() {
  const cv = $('#c1Cv'); let S = {};
  function update() {
    const N = val('c1N'), r = val('c1R'), s = val('c1S') / 100, F = M.floor1(N, s, r), k = M.nToFloor(s, r, 0.1);
    S = { N, r, s, F };
    out('c1N', t('u.n', { v: N })); out('c1R', fmt(r, 2)); out('c1S', pc(s, 0));
    const sh = r > 0 ? (1 - 1 / N) * r * s * s / F.var : 0;
    put('#c1V', pc(F.vol, 1)); put('#c1F', pc(F.floor, 1)); put('#c1Sh', pc(sh, 0)); put('#c1K', isFinite(k) ? t('u.n', { v: k }) : '—');
    const cls = r === 0 ? 'zero' : F.vol <= F.floor * 1.1 ? 'near' : 'far';
    putHTML('#c1Say', t('ch1.say.' + cls, { v: pc(F.vol, 1), n: N, f: pc(F.floor, 1), g: pts(F.vol - F.floor), sh: pc(sh, 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, MARG, 1, 100, 0, S.s * 100 * 1.08);
    xTicks(c, f, [1, 10, 20, 40, 60, 80, 100].map(x => [x, String(x)])); yTicks(c, f, tk(0, S.s * 108, 5));
    axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    if (S.r > 0) hline(c, f, S.F.floor * 100, C.cyan, [6, 4], 1.6);
    const P = []; for (let n = 1; n <= 100; n++) P.push([n, M.floor1(n, S.s, S.r).vol * 100]);
    line(c, P, f, C.gold, 2.4);
    dot(c, f.X(S.N), f.Y(S.F.vol * 100), C.gold, 6);
  } });
  onAll(['c1N', 'c1R', 'c1S'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch2: the efficient frontier of four assets ═════════ */
(function ch2() {
  const cv = $('#c2Cv'), P = { mu: A.mu.slice(), sig: A.sig.slice() }; let S = {};
  function pick() { const i = +radioVal('c2A'); $('#c2Mu').value = P.mu[i] * 100; $('#c2Sig').value = P.sig[i] * 100; update(); }
  function edit() { const i = +radioVal('c2A'); P.mu[i] = val('c2Mu') / 100; P.sig[i] = val('c2Sig') / 100; update(); }
  function update() {
    const i = +radioVal('c2A'), m = val('c2M') / 100, Sg = M.covFrom(P.sig, A.rho), ns = M.minVarNS(P.mu, Sg, m), g = M.gmvNS(Sg), U = M.frontierU(P.mu, Sg);
    S = { i, m, Sg, ns, g, gm: M.dot(g.w, P.mu), U, curve: M.frontierCurve(P.mu, Sg, true, 60) };
    out('c2Mu', pc(P.mu[i], 1)); out('c2Sig', pc(P.sig[i], 0)); out('c2M', pc(m, 1));
    put('#c2V', ns ? pc(ns.vol) : '—'); put('#c2W', ns ? wList(ns.w) : '—');
    put('#c2G', pc(g.vol) + ' / ' + pc(S.gm)); put('#c2U', U ? pc(U.vol(m)) : '—');
    if (!ns) putHTML('#c2Say', t('ch2.say.out', { u: U ? pc(U.vol(m)) : '—' }));
    else {
      let j = 0; P.mu.forEach((v, k) => { if (Math.abs(v - m) < Math.abs(P.mu[j] - m)) j = k; });
      const d = P.sig[j] - ns.vol;
      putHTML('#c2Say', d > 0.005 ? t('ch2.say.ok', { m: pc(m, 1), v: pc(ns.vol), a: nm(j), av: pc(P.sig[j], 0), d: pts(d) }) : t('ch2.say.worse', { m: pc(m, 1), v: pc(ns.vol), a: nm(j) }));
    }
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x1 = Math.max(...P.sig) * 100 + 6, y1 = Math.max(...P.mu) * 100 + 3, f = frame(w, h, MARG, 0, x1, 0, y1);
    xTicks(c, f, tk(0, x1, 6)); yTicks(c, f, tk(0, y1, 5));
    axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    clip(c, f, () => {
      hline(c, f, S.m * 100, 'rgba(179,157,251,.35)', [3, 4], 1);
      if (S.U) { const Q = []; for (let k = 0; k <= 120; k++) { const m = -0.02 + (y1 / 100 + 0.04) * k / 120; Q.push([S.U.vol(m) * 100, m * 100]); } line(c, Q, f, C.cyan, 1.8, [6, 4]); }
      line(c, S.curve.map(p => [p[0] * 100, p[1] * 100]), f, C.gold, 2.6);
    });
    P.mu.forEach((m, k) => { const x = f.X(P.sig[k] * 100), y = f.Y(m * 100); dot(c, x, y, C.ink, 5); if (k === S.i) ring(c, x, y, C.gold, 9); label(c, nm(k), x + 13, y - 12, C.ink); });
    dot(c, f.X(S.g.vol * 100), f.Y(S.gm * 100), C.gold, 4);
    if (S.ns) dot(c, f.X(S.ns.vol * 100), f.Y(S.m * 100), C.violet, 6.5);
  } });
  onAll(radios('c2A'), 'input', pick); onAll(radios('c2A'), 'change', pick); onAll([$('#c2Mu'), $('#c2Sig')], 'input', edit); $('#c2M').addEventListener('input', update);
  langHooks.push(update); pick();
})();

/* ═════════ ch3: the capital market line ═════════ */
(function ch3() {
  const cv = $('#c3Cv'), U = M.frontierU(A.mu, SIG); let S = {};
  function update() {
    const rf = val('c3Rf') / 100, a = val('c3A') / 100, T = M.tangencyU(A.mu, SIG, rf);
    out('c3Rf', pc(rf, 1)); out('c3A', pc(a, 0));
    S = { rf, a, T };
    if (!T) { put('#c3Sr', '—'); put('#c3W', '—'); put('#c3You', '—'); putHTML('#c3Say', ''); sim.dirty = true; return; }
    const you = M.cml(T, rf, a); S.you = you;
    let j = 0; const sr = A.mu.map((m, k) => (m - rf) / A.sig[k]); sr.forEach((v, k) => { if (v > sr[j]) j = k; });
    put('#c3Sr', fmt(T.sr, 2)); put('#c3W', wList(T.w)); put('#c3Best', nm(j) + ' ' + fmt(sr[j], 2)); put('#c3You', pc(you.m) + ' / ' + pc(you.s));
    const cls = a < 0.999 ? 'lend' : a > 1.001 ? 'borrow' : 'all';
    putHTML('#c3Say', t('ch3.say.' + cls, { a: pc(a, 0), b: pc(a - 1, 0), m: pc(you.m), s: pc(you.s), sr: fmt(T.sr, 2) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, MARG, 0, 30, 0, 12);
    xTicks(c, f, tk(0, 30, 6)); yTicks(c, f, tk(0, 12, 6));
    axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    clip(c, f, () => {
      const Q = []; for (let k = 0; k <= 120; k++) { const m = U.mMin - 0.06 + 0.2 * k / 120; Q.push([U.vol(m) * 100, m * 100]); } line(c, Q, f, C.cyan, 2);
      if (S.T) line(c, [[0, S.rf * 100], [30, (S.rf + S.T.sr * 0.3) * 100]], f, C.gold, 2.2);
    });
    A.mu.forEach((m, k) => { const x = f.X(A.sig[k] * 100), y = f.Y(m * 100); dot(c, x, y, C.ink, 4.5); label(c, nm(k), x + 9, y + 12, C.mute); });
    dot(c, f.X(0), f.Y(S.rf * 100), C.gold, 5);
    if (S.T) { dot(c, f.X(S.T.s * 100), f.Y(S.T.m * 100), C.gold, 6.5); if (S.you.s <= 0.3) dot(c, f.X(S.you.s * 100), f.Y(S.you.m * 100), C.violet, 6); }
  } });
  onAll([$('#c3Rf'), $('#c3A')], 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch4: how noisy a measured Sharpe ratio is ═════════ */
(function ch4() {
  const cv = $('#c4Cv'), d = DF.ch4; let draws = 0, S = {};
  const sim = reg(cv, {
    compute() {
      const s = val('c4S'), T = val('c4T'), K = val('c4K'), r = M.sharpeTrials(s, T, K, d.trials, d.seed + draws), se = M.sharpeSE(s, T);
      const med = M.median(r), lo = s - 1.96 * se, hi = s + 1.96 * se, neg = r.filter(x => x < 0).length / r.length, gt1 = r.filter(x => x > 1).length / r.length;
      S = { s, T, K, r, se, med };
      put('#c4Se', fmt(se, 2)); put('#c4Band', fmt(lo, 2) + ' … ' + fmt(hi, 2)); put('#c4Med', fmt(med, 2)); put('#c4Gt1', pc(gt1, 0));
      putHTML('#c4Say', K === 1 ? t('ch4.say.one', { s: fmt(s, 2), t: T, lo: fmt(lo, 2), hi: fmt(hi, 2), neg: pc(neg, 0), gt1: pc(gt1, 0) })
        : t('ch4.say.many', { k: K, s: fmt(s, 2), med: fmt(med, 2), d: M.signed(med - s, 2) }));
    },
    draw() {
      const { c, w, h } = fit(cv), lo = Math.min(-1, M.quant(S.r, 0.005)), hi = Math.max(2, M.quant(S.r, 0.995)), hs = hist(S.r, lo, hi, 40), top = Math.max(0.05, ...hs) * 1.15;
      const f = frame(w, h, MARG, lo, hi, 0, top);
      xTicks(c, f, tk(lo, hi, 6)); yTicks(c, f, tk(0, top, 4, (v, dd) => fmt(v * 100, Math.max(0, dd - 2)) + '%'));
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      bars(c, f, hs, lo, hi, 'rgba(99,199,230,.6)');
      vline(c, f, S.s, C.ink, [], 2); vline(c, f, S.med, C.gold, [5, 3], 2);
    }
  });
  function recompute() { out('c4S', fmt(val('c4S'), 2)); out('c4T', t('u.yr', { v: val('c4T') })); out('c4K', String(val('c4K'))); sim.pending = true; }
  onAll(['c4S', 'c4T', 'c4K'].map(i => $('#' + i)), 'input', recompute);
  $('#c4Go').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); recompute(); sim.compute(); sim.pending = false;
})();

/* ═════════ ch6: estimation error ═════════ */
(function ch6() {
  const cv = $('#c6Cv'), bv = $('#c6Bv'), d = DF.ch6, YRS = [5, 10, 20, 50, 100]; let draws = 0, S = {};
  const sim = reg([cv, bv], {
    compute() {
      const y = YRS[val('c6Y')], know = radioVal('c6K') === 'cov', e = M.resample(A, y, d.trials, d.seed + draws, know);
      S = { y, know, e };
      put('#c6Se', pc(A.sig[1] / Math.sqrt(y), 1)); put('#c6Est', fmt(e.srMean, 3)); put('#c6Eq', fmt(e.srEq, 3)); put('#c6Opt', fmt(e.srOpt, 3));
      const v = { y, e: fmt(e.srMean, 3), o: fmt(e.srOpt, 3), q: fmt(e.srEq, 3), lo: pc(e.wRange[1][0], 0), hi: pc(e.wRange[1][1], 0) };
      putHTML('#c6Say', t('ch6.say.' + (know ? 'cov' : 'both'), v));
    },
    draw() {
      { const { c, w, h } = fit(cv), f = frame(w, h, [16, 14, 40, 50], 0, 100, 0, 4), R = M.rng(99);
        xTicks(c, f, [0, 20, 40, 60, 80, 100].map(x => [x, x + '%'])); axes(c, f, t('ch6.cv.x'), '');
        for (let i = 0; i < 4; i++) {
          const yc = 3.5 - i; label(c, nm(i), f.L - 10, f.Y(yc), C.ink, 'right');
          c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L, f.Y(yc)); c.lineTo(f.R, f.Y(yc)); c.stroke();
          c.fillStyle = 'rgba(99,199,230,.45)';
          S.e.trials.forEach(o => { c.beginPath(); c.arc(f.X(o.w[i] * 100), f.Y(yc + (R() - 0.5) * 0.6), 2.6, 0, 6.283); c.fill(); });
          const xo = f.X(S.e.opt.w[i] * 100); c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); c.moveTo(xo, f.Y(yc + 0.42)); c.lineTo(xo, f.Y(yc - 0.42)); c.stroke();
        } }
      { const { c, w, h } = fit(bv), vals = [S.e.srOpt, S.e.srMean, S.e.srEq, S.e.srIV, S.e.srGMV], keys = ['opt', 'est', 'eq', 'iv', 'gmv'], cols = [C.ink, C.gold, C.cyan, C.cyan, C.cyan];
        const f = frame(w, h, [22, 10, 30, 50], 0, 5, 0, 0.36); yTicks(c, f, tk(0, 0.36, 3)); axes(c, f, '', '');
        const bw = (f.R - f.L) / 5;
        vals.forEach((v, k) => { const x = f.L + k * bw + bw * 0.2, y = f.Y(v); c.fillStyle = cols[k]; c.globalAlpha = k ? 0.75 : 0.9; c.fillRect(x, y, bw * 0.6, f.B - y); c.globalAlpha = 1;
          label(c, fmt(v, 3), x + bw * 0.3, y - 9, C.ink, 'center'); label(c, t(['ch6.bar.opt', 'ch6.bar.est', 'ch6.bar.eq', 'ch6.bar.iv', 'ch6.bar.gmv'][k]), x + bw * 0.3, f.B + 14, C.mute, 'center'); });
        void keys; }
    }
  });
  function recompute() { out('c6Y', t('u.yr', { v: YRS[val('c6Y')] })); sim.pending = true; }
  onAll([$('#c6Y'), ...radios('c6K')], 'input', recompute); onAll(radios('c6K'), 'change', recompute);
  $('#c6Go').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); recompute(); sim.compute(); sim.pending = false;
})();

/* ═════════ ch7: volatility drag and leveraged products ═════════ */
(function ch7() {
  const cv = $('#c7Cv'), d = DF.ch7; let draws = 0, S = {};
  const LBL = () => ({ 1: t('ch7.l.1'), 2: t('ch7.l.2'), 3: t('ch7.l.3') });
  const sim = reg(cv, {
    compute() {
      const L = +radioVal('c7L'), mu = val('c7Mu') / 100, sg = val('c7Sig') / 100, y = val('c7Y'), p = M.pathsL(mu, sg, d.r, L, y, d.paths, d.seed + draws), g = M.growthL(mu, sg, d.r, L);
      S = { L, mu, sg, y, p, g, a: d.r + L * (mu - d.r) };
      put('#c7G', pc(g)); put('#c7Mean', times(p.mean)); put('#c7Med', times(p.med)); put('#c7Below', pc(p.below, 0));
      putHTML('#c7Say', t('ch7.say.' + (g >= 0 ? 'ok' : 'neg'), { L: LBL()[L], g: pc(g), y, mean: times(p.mean), med: times(p.med), below: pc(p.below, 0) }));
    },
    draw() {
      const { c, w, h } = fit(cv), all = [];
      S.p.show.forEach(pt => pt.forEach(q => { if (q[1] > 0) all.push(q[1]); })); all.push(Math.exp(S.a * S.y), Math.exp(S.g * S.y), 1);
      const lo = Math.max(-3, Math.log10(Math.min(...all)) - 0.1), hi = Math.min(4, Math.log10(Math.max(...all)) + 0.1), f = frame(w, h, MARG, 0, S.y, lo, hi);
      xTicks(c, f, tk(0, S.y, 6).map(([v, s]) => [v, s]));
      const yt = []; [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].forEach(v => { const l = Math.log10(v); if (l >= lo && l <= hi) yt.push([l, String(v)]); });
      yTicks(c, f, yt); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      clip(c, f, () => {
        hline(c, f, 0, C.mute, [3, 4], 1);
        S.p.show.forEach(pt => line(c, pt.map(q => [q[0], q[1] > 0 ? Math.log10(q[1]) : null]), f, 'rgba(163,170,184,.35)', 1));
        const P = n => { const o = []; for (let k = 0; k <= 60; k++) { const tt = S.y * k / 60; o.push([tt, n * tt / Math.LN10]); } return o; };
        line(c, P(S.a), f, C.cyan, 2.4); line(c, P(S.g), f, C.gold, 2.8);
      });
    }
  });
  function recompute() { out('c7Mu', pc(val('c7Mu') / 100, 1)); out('c7Sig', pc(val('c7Sig') / 100, 0)); out('c7Y', t('u.yr', { v: val('c7Y') })); sim.pending = true; }
  onAll([...radios('c7L'), $('#c7Mu'), $('#c7Sig'), $('#c7Y')], 'input', recompute); onAll(radios('c7L'), 'change', recompute);
  $('#c7Go').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); recompute(); sim.compute(); sim.pending = false;
})();

/* ═════════ ch8: rebalancing against buy-and-hold ═════════ */
(function ch8() {
  const cv = $('#c8Cv'), d = DF.ch8; let draws = 0, S = {};
  const sim = reg(cv, {
    compute() {
      const rho = val('c8Rho'), dd = val('c8D') / 100, mu = [d.mu, d.mu + dd], sg = [d.sig, d.sig], r = M.rebalSim(mu, sg, rho, d.years, d.paths, d.seed + draws), dv = M.divReturn([0.5, 0.5], sg, rho);
      const th = [mu[0] - sg[0] * sg[0] / 2, mu[1] - sg[1] * sg[1] / 2, null, (mu[0] + mu[1]) / 2 - dv.volP * dv.volP / 2];
      S = { rho, dd, r, dv, th };
      put('#c8Dr', t('u.pt', { v: fmt(dv.dr * 100, 2) })); put('#c8Vol', pc(dv.volP, 1)); put('#c8Rb', pc(r.gRB)); put('#c8Win', pc(r.winRB, 0));
      putHTML('#c8Say', r.gBH > r.gRB ? t('ch8.say.trend', { d: pc(dd, 1), win: pc(r.winRB, 0) }) : t('ch8.say.ok', { rho: fmt(rho, 2), dr: t('u.pt', { v: fmt(dv.dr * 100, 2) }), win: pc(r.winRB, 0) }));
    },
    draw() {
      const { c, w, h } = fit(cv), v = [S.r.gA, S.r.gB, S.r.gBH, S.r.gRB], top = Math.max(0.02, ...v, ...S.th.filter(x => x != null)) * 100 * 1.2, f = frame(w, h, [28, 14, 34, 50], 0, 4, 0, top);
      yTicks(c, f, tk(0, top, 5)); axes(c, f, '', t('ch8.cv.y'));
      const bw = (f.R - f.L) / 4, keys = ['ch8.bar.a', 'ch8.bar.b', 'ch8.bar.bh', 'ch8.bar.rb'], cols = [C.cyan, C.cyan, C.violet, C.gold];
      v.forEach((g, k) => { const x = f.L + k * bw + bw * 0.2, y = f.Y(Math.max(0, g) * 100); c.fillStyle = cols[k]; c.globalAlpha = 0.8; c.fillRect(x, y, bw * 0.6, f.B - y); c.globalAlpha = 1;
        label(c, fmt(g * 100, 2), x + bw * 0.3, Math.min(y, S.th[k] != null ? f.Y(S.th[k] * 100) : y) - 11, C.ink, 'center'); label(c, t(keys[k]), x + bw * 0.3, f.B + 14, C.mute, 'center');
        if (S.th[k] != null) { const ty = f.Y(S.th[k] * 100); c.strokeStyle = C.ink; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 4, ty); c.lineTo(x + bw * 0.6 + 4, ty); c.stroke(); } });
    }
  });
  function recompute() { out('c8Rho', fmt(val('c8Rho'), 2)); out('c8D', pc(val('c8D') / 100, 1)); sim.pending = true; }
  onAll([$('#c8Rho'), $('#c8D')], 'input', recompute);
  $('#c8Go').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); recompute(); sim.compute(); sim.pending = false;
})();

/* ═════════ ch9: Kelly with a mis-estimated μ ═════════ */
(function ch9() {
  const cv = $('#c9Cv'), d = DF.ch9; let S = {};
  const g = (f, mu) => M.gK(f, mu, d.r, d.sig);
  function update() {
    const mh = val('c9Mh') / 100, h = +radioVal('c9H'), f = h * M.kellyF(mh, d.r, d.sig), fs = M.kellyF(d.mu, d.r, d.sig);
    const ge = g(f, mh), ga = g(f, d.mu), gs = g(fs, d.mu);
    S = { mh, f, fs, ge, ga, gs };
    out('c9Mh', pc(mh, 2));
    put('#c9F', pc(f, 0)); put('#c9Exp', pc(ge)); put('#c9Act', pc(ga)); put('#c9Vol', pc(f * d.sig, 1));
    putHTML('#c9Say', t('ch9.say.' + (ga >= d.r - 1e-12 ? 'ok' : 'bad'), { mh: pc(mh, 2), f: pc(f, 0), ge: pc(ge), ga: pc(ga), gs: pc(gs), r: pc(d.r, 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x1 = Math.max(3, S.f * 1.15), y1 = Math.max(S.ge, S.gs) * 100 * 1.2, y0 = Math.min(0, S.ga * 100 - 0.5), f = frame(w, h, MARG, 0, x1 * 100, y0, y1);
    xTicks(c, f, tk(0, x1 * 100, 6)); yTicks(c, f, tk(y0, y1, 5)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    clip(c, f, () => {
      hline(c, f, d.r * 100, C.mute, [4, 4], 1);
      const P = mu => { const o = []; for (let k = 0; k <= 160; k++) { const ff = x1 * k / 160; o.push([ff * 100, g(ff, mu) * 100]); } return o; };
      line(c, P(d.mu), f, C.ink, 2.4); line(c, P(S.mh), f, C.gold, 1.8, [6, 4]);
      vline(c, f, S.f * 100, 'rgba(233,185,73,.5)', [3, 3], 1);
    });
    dot(c, f.X(S.fs * 100), f.Y(S.gs * 100), C.ink, 4);
    dot(c, f.X(S.f * 100), f.Y(S.ga * 100), C.gold, 6.5);
  } });
  onAll([$('#c9Mh'), ...radios('c9H')], 'input', update); onAll(radios('c9H'), 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch9: the 60 % coin ═════════ */
(function coin() {
  const cv = $('#c9cCv'), d = DF.coin; let draws = 0, S = {};
  const sim = reg(cv, {
    compute() {
      const f = val('c9cF'), n = val('c9cN'), r = M.coinSim(f, d.p, n, d.players, d.seed + draws), g = M.coinG(f, d.p);
      S = { f, n, r, g, logs: r.ends.map(x => Math.log10(Math.max(x, 1e-12))) };
      put('#c9cG', pc(g)); put('#c9cMed', times(r.med)); put('#c9cBelow', pc(r.below, 0)); put('#c9cRuin', pc(r.ruin, 0));
      putHTML('#c9cSay', t('ch9.c.say.' + (g >= 0 ? 'up' : 'down'), { f: pc(f, 0), g: pc(g), n, med: times(r.med), below: pc(r.below, 0), ruin: pc(r.ruin, 0) }));
    },
    draw() {
      const { c, w, h } = fit(cv), lo = Math.floor(Math.max(-12, Math.min(-1, M.quant(S.logs, 0.005)))), hi = Math.ceil(Math.min(12, Math.max(1, M.quant(S.logs, 0.995)))), hs = hist(S.logs, lo, hi, 40), top = Math.max(0.05, ...hs) * 1.15;
      const f = frame(w, h, MARG, lo, hi, 0, top), xt = [];
      const step = Math.max(1, Math.ceil((hi - lo) / 8)); for (let k = lo; k <= hi; k += step) xt.push([k, k >= 0 ? fmt(Math.pow(10, k), 0) : String(Math.pow(10, k).toPrecision(1))]);
      xTicks(c, f, xt); yTicks(c, f, tk(0, top, 4, (v, dd) => fmt(v * 100, Math.max(0, dd - 2)) + '%'));
      axes(c, f, t('ch9.c.cv.x'), t('ch9.c.cv.y'));
      bars(c, f, hs, lo, hi, 'rgba(233,185,73,.7)');
      vline(c, f, 0, C.ink, [], 1.6);
    }
  });
  function recompute() { out('c9cF', pc(val('c9cF'), 0)); out('c9cN', String(val('c9cN'))); sim.pending = true; }
  onAll([$('#c9cF'), $('#c9cN')], 'input', recompute);
  $('#c9cGo').addEventListener('click', () => { draws++; recompute(); });
  langHooks.push(recompute); recompute(); sim.compute(); sim.pending = false;
})();

applyLang();
requestAnimationFrame(loop);
})();
