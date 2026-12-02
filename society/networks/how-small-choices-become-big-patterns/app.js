/* How small choices become big patterns: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html). The runtime head follows physics/modern/how-a-reactor-stays-critical/app.js. */
(() => {
'use strict';
const M = window.NetModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254', edge: '#3d4658' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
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
let lastT = 0;
function loop(ts) {
  const dt = lastT ? Math.min(0.1, (ts - lastT) / 1000) : 0; lastT = ts;
  for (const s of sims) { if (s.vis && s.tick) s.tick(dt); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
function group(ids, fn) {
  ids.forEach(id => document.getElementById(id).addEventListener('click', e => {
    ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id)));
    fn(e.currentTarget.dataset.m);
  }));
}

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h }); c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
const pTick = v => v <= -4 ? '10⁻⁴' : v === -3 ? '10⁻³' : v === -2 ? '0.01' : v === -1 ? '0.1' : v === 0 ? '1' : '';
const pStr = p => p < 0.001 ? fmt(p * 100, 2) + '%' : p < 0.01 ? fmt(p * 100, 1) + '%' : fmt(p * 100, 0) + '%';
// split a canvas into a square-ish network panel and a chart panel, side by side on wide screens
function split(w, h) { const side = w >= 560; return side ? { side, a: [0, 0, Math.min(h, w * 0.46), h], b: [Math.min(h, w * 0.46) + 8, 0, w - Math.min(h, w * 0.46) - 8, h] } : { side, a: [0, 0, w, h * 0.55], b: [0, h * 0.55, w, h * 0.45] }; }
function ringPos(n, i, cx, cy, R) { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; }

/* ───────── ch1: Schelling ───────── */
{
  const cv = $('#c1Cv');
  let seed = 1, S = null, hist = [], running = false, acc = 0;
  const tol = () => num('c1Tol');
  function reset() { S = M.schellingInit({ seed }); hist = [M.schellingStats(S, tol()).like]; running = false; }
  reset();
  const done = () => S.moved === 0 || S.round >= M.CH1.maxRounds;
  function step() { M.schellingStep(S, tol()); hist.push(M.schellingStats(S, tol()).like); if (done()) running = false; }
  const sim = reg(cv, {
    tick(dt) { if (!running) return; acc += dt; if (acc > 0.28) { acc = 0; step(); sim.text(); sim.dirty = true; } },
    draw() {
      const { c, w, h } = fit(cv), L = split(w, h), n = S.n;
      const [ax, ay, aw, ah] = L.a, cs = Math.floor(Math.min(aw - 8, ah - 8) / n), gx = ax + (aw - cs * n) / 2, gy = ay + (ah - cs * n) / 2;
      for (let i = 0; i < S.N; i++) { const v = S.g[i]; c.fillStyle = v === 1 ? C.cyan : v === 2 ? C.gold : '#1a1f2b'; c.fillRect(gx + (i % n) * cs, gy + Math.floor(i / n) * cs, cs - (cs > 4 ? 1 : 0), cs - (cs > 4 ? 1 : 0)); }
      const [bx, by, bw, bh] = L.b, R = Math.max(10, hist.length - 1);
      const f = frame(bx, by, bw, bh, [26, 14, 38, 44], 0, R, 0.4, 1);
      axes(c, f, t('ch1.cv.round'), t('ch1.cv.like'));
      const xt = []; const st = R > 40 ? 20 : R > 20 ? 10 : 2; for (let x = 0; x <= R; x += st) xt.push([x, String(x)]); xTicks(c, f, xt);
      yTicks(c, f, [[0.4, '40%'], [0.5, '50%'], [0.6, '60%'], [0.7, '70%'], [0.8, '80%'], [0.9, '90%'], [1, '100%']]);
      line(c, hist.map((v, i) => [f.X(i), f.Y(v)]), C.gold, 2.2);
      dot(c, f.X(hist.length - 1), f.Y(hist[hist.length - 1]), 4, C.gold);
    },
    text() {
      const st = M.schellingStats(S, tol()), v = { tol: pct(tol()), un: pct(st.unhappy), like: pct(st.like), r: S.round };
      put('#c1Tolo', pct(tol())); put('#c1Like', pct(st.like)); put('#c1Un', pct(st.unhappy)); put('#c1Rd', t('u.r', { v: S.round }));
      put('#c1Run', t(running ? 'ui.pause' : 'ui.run'));
      const key = S.round === 0 ? 'mix' : running ? 'run' : st.unhappy === 0 ? 'done' : S.round >= M.CH1.maxRounds ? 'stuck' : 'run';
      putHTML('#c1Say', t('ch1.say.' + key, v));
    }
  });
  $('#c1Run').addEventListener('click', () => {
    if (running) running = false;
    else {
      if (S.round >= M.CH1.maxRounds) reset();
      S.moved = -1;
      if (reduce) { do step(); while (!done()); } else running = true;
    }
    sim.text(); sim.dirty = true;
  });
  $('#c1Seed').addEventListener('click', () => { seed++; reset(); sim.text(); sim.dirty = true; });
  onIn(['c1Tol'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: thresholds ───────── */
{
  const cv = $('#c2Cv');
  let mode = 'nrm';
  const critCache = {};
  const crit = mu => (critCache[mu] = critCache[mu] || M.criticalSigma(mu));
  function state() {
    const mu = num('c2Mu'), sd = num('c2Sd');
    if (mode === 'nrm') { const r = M.normalCascade(mu, sd); return { mu, sd, F: x => 100 * M.Phi((x - mu) / sd), hist: r.hist, final: r.final }; }
    const th = mode === 'uni' ? M.uniformTh(100) : M.brokenTh(100), r = M.cascade(th);
    return { mu, sd, F: x => th.filter(v => v <= x).length, hist: r.hist, final: r.final, step: true };
  }
  const sim = reg(cv, {
    draw() {
      const P = state(), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [26, 16, 40, 46], 0, 100, 0, 100);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      const tk = []; for (let x = 0; x <= 100; x += 20) tk.push([x, String(x)]); xTicks(c, f, tk); yTicks(c, f, tk);
      line(c, [[f.X(0), f.Y(0)], [f.X(100), f.Y(100)]], C.mute, 1, [4, 4]);
      const pts = []; for (let x = 0; x <= 100; x += P.step ? 1 : 0.5) { if (P.step && x > 0) pts.push([f.X(x), f.Y(P.F(x - 1))]); pts.push([f.X(x), f.Y(P.F(x))]); }
      line(c, pts, C.gold, 2.2);
      const cw = []; let r = 0; cw.push([f.X(0), f.Y(0)]);
      const hs = P.hist.length > 400 ? P.hist.filter((v, i) => i < 200 || i % 10 === 0 || i === P.hist.length - 1) : P.hist;
      for (let i = 1; i < hs.length; i++) { const nx = hs[i]; cw.push([f.X(r), f.Y(nx)]); cw.push([f.X(nx), f.Y(nx)]); r = nx; }
      line(c, cw, C.cyan, 1.4);
      dot(c, f.X(P.final), f.Y(P.final), 5, C.cyan);
    },
    text() {
      const P = state(), cr = crit(P.mu);
      put('#c2Muo', fmt(P.mu, 0)); put('#c2Sdo', fmt(P.sd, 1));
      put('#c2Fin', t('u.n', { v: fmt(P.final, 0) })); put('#c2Rd', t('u.r', { v: P.hist.length - 1 })); put('#c2Crit', fmt(cr, 1));
      const key = mode === 'uni' ? 'full' : mode === 'brk' ? 'one' : P.final < 50 ? 'small' : 'big';
      putHTML('#c2Say', t('ch2.say.' + key, { r: P.hist.length - 1, n: fmt(P.final, 0), c: fmt(cr, 1) }));
    }
  });
  group(['c2U', 'c2B', 'c2N'], m => { mode = m; sim.text(); sim.dirty = true; });
  onIn(['c2Mu', 'c2Sd'], () => { if (mode !== 'nrm') { mode = 'nrm'; ['c2U', 'c2B', 'c2N'].forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === 'c2N'))); } sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: small world ───────── */
{
  const cv = $('#c3Cv');
  let curve = null, cache = { key: null };
  const pv = () => Math.pow(10, num('c3P'));
  function cur() {
    const p = pv(); if (cache.key === p) return cache;
    const adj = M.ws({ p, seed: 1 }), pl = M.pathLength(adj);
    cache = { key: p, adj, L: pl.L, C: M.clustering(adj) }; return cache;
  }
  const base = M.wsStats({ p: 0 });
  const sim = reg(cv, {
    draw() {
      const G = cur(), { c, w, h } = fit(cv), L = split(w, h), n = M.CH3.n;
      const [ax, ay, aw, ah] = L.a, R = Math.min(aw, ah) / 2 - 12, cx = ax + aw / 2, cy = ay + ah / 2;
      const pos = []; for (let i = 0; i < n; i++) pos.push(ringPos(n, i, cx, cy, R));
      c.lineWidth = 0.6; c.strokeStyle = C.edge; c.beginPath();
      const far = [];
      G.adj.forEach((nb, i) => nb.forEach(j => { if (j < i) return; const d = Math.min(Math.abs(i - j), n - Math.abs(i - j)); if (d <= M.CH3.k / 2) { c.moveTo(...pos[i]); c.lineTo(...pos[j]); } else far.push([i, j]); }));
      c.stroke();
      c.strokeStyle = C.gold; c.lineWidth = 0.9; c.globalAlpha = far.length > 300 ? 0.35 : 0.8; c.beginPath(); far.forEach(([i, j]) => { c.moveTo(...pos[i]); c.lineTo(...pos[j]); }); c.stroke(); c.globalAlpha = 1;
      for (let i = 0; i < n; i++) dot(c, pos[i][0], pos[i][1], 1.6, C.cyan);
      if (!curve) curve = M.wsCurve({}, 3).filter(q => q.p > 0);
      const [bx, by, bw, bh] = L.b;
      const f = frame(bx, by, bw, bh, [26, 14, 38, 44], -4, 0, 0, 1.05);
      axes(c, f, t('ch3.cv.p'), '');
      xTicks(c, f, [-4, -3, -2, -1, 0].map(v => [v, pTick(v)]));
      yTicks(c, f, [[0, '0'], [0.25, '25%'], [0.5, '50%'], [0.75, '75%'], [1, '100%']]);
      const lp = q => f.X(Math.log10(q.p));
      line(c, curve.map(q => [lp(q), f.Y(q.l)]), C.cyan, 2); line(c, curve.map(q => [lp(q), f.Y(q.c)]), C.gold, 2);
      curve.forEach(q => { dot(c, lp(q), f.Y(q.l), 2.5, C.cyan); dot(c, lp(q), f.Y(q.c), 2.5, C.gold); });
      const x = f.X(Math.log10(pv())); line(c, [[x, f.T], [x, f.B]], C.ink, 1, [3, 3]);
      const placed = []; const q1 = curve[1];
      label(c, t('ch3.cv.C'), f.X(-3.9), f.Y(q1.c) - 14, C.gold, placed, f);
      label(c, t('ch3.cv.L'), f.X(-1.2), f.Y(curve[curve.length - 2].l) - 16, C.cyan, placed, f);
    },
    text() {
      const G = cur(), p = pv(), lr = G.L / base.L, cr = G.C / base.C;
      put('#c3Po', pStr(p)); put('#c3L', t('u.steps', { v: fmt(G.L, 1) })); put('#c3C', fmt(G.C, 2)); put('#c3Lr', pct(lr)); put('#c3Cr', pct(cr));
      const key = lr > 0.8 ? 'ring' : cr < 0.3 ? 'random' : 'small';
      putHTML('#c3Say', t('ch3.say.' + key, { L: fmt(G.L, 1), p: pStr(p), lr: pct(lr), cr: pct(cr) }));
    }
  });
  onIn(['c3P'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: preferential attachment ───────── */
{
  const cv = $('#c4Cv');
  let seed = 1, cache = { key: '' };
  function cur() { const a = num('c4A'), k = a + '/' + seed; if (cache.key !== k) cache = { key: k, a, D: M.degreeStats(M.grow({ a, seed })) }; return cache; }
  const ccdfTheory = pk => { const out = []; let tail = 0; const vals = []; for (let k = 2000; k >= 2; k--) { tail += pk(k, 2); vals[k] = tail; } for (let k = 2; k <= 400; k = Math.ceil(k * 1.15)) out.push([k, vals[k]]); return out; };
  const thBA = ccdfTheory(M.baPk), thU = ccdfTheory(M.uniPk);
  const sim = reg(cv, {
    draw() {
      const G = cur(), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [26, 16, 40, 50], Math.log10(2), Math.log10(400), -3.5, 0);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, [2, 5, 10, 20, 50, 100, 200, 400].map(k => [Math.log10(k), String(k)]));
      yTicks(c, f, [[0, '1'], [-1, '0.1'], [-2, '0.01'], [-3, '0.001']]);
      const P = ([k, p]) => [f.X(Math.log10(k)), f.Y(Math.max(-3.5, Math.log10(p)))];
      line(c, thBA.filter(q => q[1] > 3e-4).map(P), C.gold, 1.2, [5, 4]); line(c, thU.filter(q => q[1] > 3e-4).map(P), C.cyan, 1.2, [5, 4]);
      G.D.ccdf.forEach(q => { const [x, y] = P(q); dot(c, x, y, 2.6, C.gold); });
      const placed = [];
      label(c, t('ch4.cv.ba'), f.X(Math.log10(60)), f.Y(Math.log10(M.baPk(60, 2) * 30)) - 10, C.gold, placed, f);
      label(c, t('ch4.cv.uni'), f.X(Math.log10(4)), f.Y(-2.9), C.cyan, placed, f);
    },
    text() {
      const G = cur(), D = G.D;
      put('#c4Ao', fmt(G.a, 1)); put('#c4Max', fmt(D.max, 0)); put('#c4Top', pct(D.topShare, 1)); put('#c4Mean', fmt(D.mean, 1)); put('#c4Med', fmt(D.median, 0));
      const key = G.a >= 0.95 ? 'pa' : G.a <= 0.05 ? 'uni' : 'mix';
      putHTML('#c4Say', t('ch4.say.' + key, { max: fmt(D.max, 0), top: pct(D.topShare, 1) }));
    }
  });
  onIn(['c4A'], () => { sim.text(); sim.dirty = true; });
  $('#c4Seed').addEventListener('click', () => { seed++; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch5: friendship paradox ───────── */
{
  const cv = $('#c5Cv');
  let kind = 'ba', draws = 0, samples = [];
  const nets = {}, stats = {};
  const net = k => (nets[k] = nets[k] || M.grow({ a: k === 'ba' ? 1 : 0 }));
  const st = k => (stats[k] = stats[k] || M.friendship(net(k)));
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [26, 16, 26, 46], 0, 2, 0, Math.log10(200));
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.stroke();
      yTicks(c, f, [1, 2, 5, 10, 20, 50, 100, 200].map(k => [Math.log10(k), String(k)]));
      const cx = [f.X(0.5), f.X(1.5)];
      c.fillStyle = C.mute; c.textAlign = 'center'; c.font = FONT; c.fillText(t('ch5.cv.p'), cx[0], f.B + 14); c.fillText(t('ch5.cv.f'), cx[1], f.B + 14);
      const r = M.rng(7), Y = k => f.Y(Math.log10(Math.max(1, Math.min(200, k))));
      samples.forEach(([a, b]) => { const j = (r() - 0.5) * (f.R - f.L) * 0.28; dot(c, cx[0] + j, Y(a), 3, C.cyan); dot(c, cx[1] + j, Y(b), 3, C.gold); });
      if (samples.length) {
        const mp = M.mean(samples.map(s => s[0])), mf = M.mean(samples.map(s => s[1])), hw = (f.R - f.L) * 0.2;
        line(c, [[cx[0] - hw, Y(mp)], [cx[0] + hw, Y(mp)]], C.ink, 2); line(c, [[cx[1] - hw, Y(mf)], [cx[1] + hw, Y(mf)]], C.ink, 2);
      }
    },
    text() {
      const F = st(kind), n = samples.length;
      const mp = n ? M.mean(samples.map(s => s[0])) : 0, mf = n ? M.mean(samples.map(s => s[1])) : 0;
      put('#c5N', t('u.n', { v: n })); put('#c5P', n ? fmt(mp, 1) : '—'); put('#c5F', n ? fmt(mf, 1) : '—'); put('#c5Th', fmt(F.friendLocal, 1)); // the sampler (person, then one of their friends) converges to friendLocal
      putHTML('#c5Say', n ? t('ch5.say.some', { n, p: fmt(mp, 1), f: fmt(mf, 1), few: pct(F.fewer) }) : t('ch5.say.none', { m: fmt(F.mean, 1), th: fmt(F.friendLocal, 1) }));
    }
  });
  group(['c5BA', 'c5Uni'], m => { kind = m; samples = []; sim.text(); sim.dirty = true; });
  $('#c5Draw').addEventListener('click', () => { draws++; samples = samples.concat(M.sampleFriends(net(kind), 20, draws)); sim.text(); sim.dirty = true; });
  $('#c5Reset').addEventListener('click', () => { samples = []; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: SIR on two networks ───────── */
{
  const cv = $('#c6Cv');
  let strategy = 'none';
  const curves = {}, TS = []; for (let x = 0.05; x <= 0.601; x += 0.05) TS.push(Math.round(x * 100) / 100);
  const opts = () => ({ strategy, v: num('c6V'), runs: 40 }); // same runs and seed as the prose bindings
  function curveFor(kind) {
    const o = opts(), key = kind + '/' + o.strategy + '/' + (o.strategy === 'none' ? 0 : o.v);
    if (!curves[key]) curves[key] = TS.map(T => [T, M.attack(M.net(kind), T, o)]);
    return curves[key];
  }
  let curCache = { key: '' };
  function cur() { const T = num('c6T'), o = opts(), key = T + '/' + o.strategy + '/' + o.v; if (curCache.key !== key) curCache = { key, T, er: M.attack(M.net('er'), T, o), ba: M.attack(M.net('ba'), T, o) }; return curCache; }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = cur();
      const f = frame(0, 0, w, h, [26, 16, 40, 46], 0.05, 0.6, 0, 1);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      xTicks(c, f, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map(x => [x, fmt(x, 1)]));
      yTicks(c, f, [[0, '0'], [0.25, '25%'], [0.5, '50%'], [0.75, '75%'], [1, '100%']]);
      const tE = M.tc(M.net('er')), tB = M.tc(M.net('ba'));
      line(c, [[f.X(tE), f.T], [f.X(tE), f.B]], C.cyan, 1, [4, 4]); line(c, [[f.X(Math.max(0.05, tB)), f.T], [f.X(Math.max(0.05, tB)), f.B]], C.gold, 1, [4, 4]);
      const E = curveFor('er'), B = curveFor('ba');
      line(c, E.map(([x, y]) => [f.X(x), f.Y(y)]), C.cyan, 2.2); line(c, B.map(([x, y]) => [f.X(x), f.Y(y)]), C.gold, 2.2);
      line(c, [[f.X(P.T), f.T], [f.X(P.T), f.B]], C.ink, 1);
      dot(c, f.X(P.T), f.Y(P.er), 4.5, C.cyan); dot(c, f.X(P.T), f.Y(P.ba), 4.5, C.gold);
      const placed = [];
      label(c, t('ch6.cv.ba'), f.X(0.12), f.Y(0.9), C.gold, placed, f);
      label(c, t('ch6.cv.er'), f.X(0.12), f.Y(0.9), C.cyan, placed, f);
    },
    text() {
      const P = cur();
      put('#c6To', fmt(P.T, 2)); put('#c6Vo', strategy === 'none' ? '—' : pct(num('c6V')));
      put('#c6Er', pct(P.er, P.er < 0.1 ? 1 : 0)); put('#c6Ba', pct(P.ba, P.ba < 0.1 ? 1 : 0));
      put('#c6Rer', fmt(M.rNet(M.net('er'), P.T), 2)); put('#c6Rba', fmt(M.rNet(M.net('ba'), P.T), 2));
      const key = P.ba < 0.02 && P.er < 0.02 ? 'below' : P.er < 0.02 ? 'between' : P.ba < 0.02 ? 'hubsafe' : 'above';
      putHTML('#c6Say', t('ch6.say.' + key, { er: pct(P.er, P.er < 0.1 ? 1 : 0), ba: pct(P.ba, P.ba < 0.1 ? 1 : 0) }));
    }
  });
  group(['c6None', 'c6Rand', 'c6Fr'], m => { strategy = m; sim.text(); sim.dirty = true; });
  onIn(['c6T', 'c6V'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6 (second lab): simple against complex contagion ───────── */
{
  const cv = $('#c6xCv');
  let need = 2, curves = null, cache = { key: '' };
  const pv = () => Math.pow(10, num('c6xP'));
  function cur() { const p = pv(), key = p + '/' + need; if (cache.key !== key) { const adj = M.ws({ p, seed: 1 }), r = M.complexSpread({ p, need, seed: 1 }); cache = { key, adj, r, p }; } return cache; }
  const sim = reg(cv, {
    draw() {
      const G = cur(), { c, w, h } = fit(cv), L = split(w, h), n = M.CH3.n;
      const [ax, ay, aw, ah] = L.a, R = Math.min(aw, ah) / 2 - 12, cx = ax + aw / 2, cy = ay + ah / 2;
      const pos = []; for (let i = 0; i < n; i++) pos.push(ringPos(n, i, cx, cy, R));
      c.lineWidth = 0.5; c.strokeStyle = C.edge; c.globalAlpha = 0.7; c.beginPath();
      G.adj.forEach((nb, i) => nb.forEach(j => { if (j > i) { c.moveTo(...pos[i]); c.lineTo(...pos[j]); } })); c.stroke(); c.globalAlpha = 1;
      for (let i = 0; i < n; i++) dot(c, pos[i][0], pos[i][1], G.r.on[i] ? 2.6 : 1.6, G.r.on[i] ? C.gold : C.dimfill);
      if (!curves) curves = { s: M.complexCurve(1, 10).filter(q => q.p > 0), c: M.complexCurve(2, 10).filter(q => q.p > 0) };
      const [bx, by, bw, bh] = L.b;
      const f = frame(bx, by, bw, bh, [26, 14, 38, 44], -4, 0, 0, 1.05);
      axes(c, f, t('ch6.x.cv.p'), t('ch6.x.cv.y'));
      xTicks(c, f, [-4, -3, -2, -1, 0].map(v => [v, pTick(v)]));
      yTicks(c, f, [[0, '0'], [0.5, '50%'], [1, '100%']]);
      const X = q => f.X(Math.log10(q.p));
      line(c, curves.s.map(q => [X(q), f.Y(q.share)]), C.red, 2, [6, 3]); line(c, curves.c.map(q => [X(q), f.Y(q.share)]), C.gold, 2.2);
      const x = f.X(Math.log10(pv())); line(c, [[x, f.T], [x, f.B]], C.ink, 1, [3, 3]);
      const placed = [];
      label(c, t('ch6.x.cv.s'), f.X(-3.9), f.Y(1) + 14, C.red, placed, f);
      label(c, t('ch6.x.cv.c'), f.X(-1.4), f.Y(0.2), C.gold, placed, f);
    },
    text() {
      const G = cur();
      put('#c6xPo', pStr(G.p)); put('#c6xSh', pct(G.r.share)); put('#c6xRd', t('u.r', { v: G.r.rounds }));
      putHTML('#c6xSay', t('ch6.x.say.' + (G.r.share > 0.99 ? 'spread' : 'stall'), { sh: pct(G.r.share), r: G.r.rounds }));
    }
  });
  group(['c6xS', 'c6xC'], m => { need = Number(m); sim.text(); sim.dirty = true; });
  onIn(['c6xP'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch7: parallel worlds ───────── */
{
  const cv = $('#c7Cv');
  let seed = M.CH7.seed, cache = { key: '' };
  const WC = [C.gold, C.cyan, C.red, C.green, C.violet, '#f0a35e', '#e58fc0', '#c9d36a'];
  function cur() { const w = num('c7W'), key = w + '/' + seed; if (cache.key !== key) cache = { key, w, K: M.market({ w, seed }) }; return cache; }
  const sim = reg(cv, {
    draw() {
      const G = cur(), K = G.K, { c, w, h } = fit(cv);
      let top = 0; K.worlds.forEach(sh => sh.forEach(v => { top = Math.max(top, v); }));
      top = Math.max(0.06, Math.ceil(top * 50) / 50);
      const f = frame(0, 0, w, h, [26, 16, 40, 46], 0, K.P.S + 1, 0, top);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      xTicks(c, f, [1, 10, 20, 30, 40, 48].map(x => [x, String(x)]));
      const yt = []; const st = top > 0.2 ? 0.05 : 0.02; for (let y = 0; y <= top + 1e-9; y += st) yt.push([y, fmt(y * 100, 0) + '%']); yTicks(c, f, yt);
      K.worlds.forEach((sh, wi) => sh.forEach((v, i) => { const x = f.X(K.qRank[i] + (wi - 3.5) * 0.06); dot(c, x, f.Y(v), 2.6, WC[wi]); }));
    },
    text() {
      const G = cur(), K = G.K, lo = Math.min(...K.bestRanks), hi = Math.max(...K.bestRanks);
      const best = lo === hi ? String(lo) : t('u.of', { a: lo, b: hi });
      put('#c7Wo', fmt(G.w, 2)); put('#c7G', fmt(K.gini, 2)); put('#c7U', pct(K.U * K.P.S)); put('#c7Win', String(K.winners)); put('#c7Best', best);
      const key = G.w < 0.2 ? 'low' : G.w < 0.7 ? 'mid' : 'high';
      putHTML('#c7Say', t('ch7.say.' + key, { win: K.winners, best }));
    }
  });
  onIn(['c7W'], () => { sim.text(); sim.dirty = true; });
  $('#c7Seed').addEventListener('click', () => { seed++; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
