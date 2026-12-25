/* Discipline: what actually works — i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows psychology/decision/why-we-choose-badly/app.js. */
(() => {
'use strict';
const M = window.DisciplineModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
function loop(now) {
  const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0; lastT = now;
  for (const s of sims) { if (s.vis && s.tick) s.tick(dt); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 12); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ring(c, x, y, r, color) { c.strokeStyle = color; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
// a label kept inside the plot and away from already placed boxes
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h });
  c.fillStyle = 'rgba(15,18,25,.82)'; c.fillRect(lx - 2, ly - h / 2, w + 4, h);
  c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}

/* ───────── ch1: a diary in which nothing works ───────── */
{
  const cv = $('#c1Cv'); let seed = 11; const N = 60;
  const st = () => ({ rho: num('c1R'), c: num('c1C') });
  const sim = reg(cv, {
    draw() {
      const P = st(), z = M.diary(P, N, seed), { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 14, 40, 40], 0, N - 1, -3, 3.2);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      yTicks(c, f, [[-2, '−2'], [0, '0'], [2, '2']]);
      xTicks(c, f, [0, 10, 20, 30, 40, 50].map(v => [v, String(v + 1)]));
      line(c, [[f.L, f.Y(P.c)], [f.R, f.Y(P.c)]], C.red, 1.2, [5, 4]);
      line(c, z.map((v, i) => [f.X(i), f.Y(M.clamp(v, -3, 3.2))]), C.mute, 1.4);
      for (let i = 0; i < N; i++) {
        if (z[i] > P.c) {
          dot(c, f.X(i), f.Y(Math.min(z[i], 3.2)), 4.5, C.red);
          if (i + 1 < N) { const better = z[i + 1] < z[i]; ring(c, f.X(i + 1), f.Y(M.clamp(z[i + 1], -3, 3.2)), 5, better ? C.gold : C.cyan); }
        }
      }
      label(c, t('ch1.cv.c'), f.R - 4, f.Y(P.c) - 10, C.red, [], f, 'right');
    },
  });
  function update() {
    const P = st(), R = M.regress(P);
    put('#c1Ro', fmt(P.rho, 2)); put('#c1Co', t('u.sd', { v: fmt(P.c, 1) }));
    put('#c1Share', pct(R.share)); put('#c1Today', fmt(R.mToday, 2)); put('#c1Next', fmt(R.mNext, 2)); put('#c1Better', pct(R.better));
    putHTML('#c1Say', t('ch1.say', { s: pct(R.share), t: fmt(R.mToday, 2), n: fmt(R.mNext, 2), b: pct(R.better) }));
    sim.dirty = true;
  }
  onIn(['c1R', 'c1C'], update);
  document.getElementById('c1Run').addEventListener('click', () => { seed++; sim.dirty = true; });
  langHooks.push(update); update();
}

/* ───────── ch2: matching, round by round ───────── */
{
  const cv = $('#c2Cv'); const R = 20;
  const st = () => ({ pW: num('c2W') / 10, pA: num('c2A') / 10, s0: num('c2S') });
  const rounds = v => isFinite(v) ? t('ch2.rounds', { v: fmt(Math.max(0, Math.ceil(v - 1e-9)), 0) }) : t('ch2.never');
  const sim = reg(cv, {
    draw() {
      const P = st(), path = M.matchPath(P, R), { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 16, 40, 48], 0, R, 0, 1);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      yTicks(c, f, [0, 0.5, 1].map(v => [v, pct(v)]));
      xTicks(c, f, [0, 5, 10, 15, 20].map(v => [v, String(v)]));
      line(c, [[f.L, f.Y(0.5)], [f.R, f.Y(0.5)]], C.line, 1, [4, 4]);
      const bw = Math.max(3, (f.R - f.L) / (R + 1) * 0.55);
      path.forEach((s, i) => {
        const x = f.X(i);
        c.fillStyle = 'rgba(240,122,109,.75)'; c.fillRect(x - bw / 2, f.Y(s), bw, f.B - f.Y(s));
        c.fillStyle = 'rgba(99,199,230,.45)'; c.fillRect(x - bw / 2, f.T, bw, f.Y(s) - f.T);
      });
      const placed = [];
      label(c, t('ch2.cv.w'), f.X(R) - 4, f.Y(Math.max(0.08, path[R] / 2)), C.red, placed, f, 'right');
      label(c, t('ch2.cv.a'), f.X(0) + 4, f.Y(Math.min(0.92, (1 + path[0]) / 2)), C.cyan, placed, f);
    },
  });
  function update() {
    const P = st(), r50 = M.matchRounds(P, 0.5), r90 = M.matchRounds(P, 0.9), s10 = M.matchPath(P, 10)[10];
    put('#c2Wo', t('ch2.of10', { v: fmt(P.pW * 10, 0) })); put('#c2Ao', t('ch2.of10', { v: fmt(P.pA * 10, 0) })); put('#c2So', pct(P.s0));
    put('#c2Half', P.s0 >= 0.5 && P.pW >= P.pA ? t('ch2.already') : rounds(r50)); put('#c2R90', rounds(r90)); put('#c2S10', pct(s10));
    put('#c2Ratio', P.pA > 0 ? t('u.x', { v: fmt(P.pW / P.pA, 2) }) : t('na'));
    const key = P.pW > P.pA ? 'up' : P.pW < P.pA ? 'down' : 'flat';
    putHTML('#c2Say', t('ch2.say.' + key, { w: fmt(P.pW * 10, 0), a: fmt(P.pA * 10, 0), h: rounds(r50), s: pct(s10) }));
    sim.dirty = true;
  }
  onIn(['c2W', 'c2A', 'c2S'], update);
  langHooks.push(update); update();
}

/* ───────── ch3: two learners ───────── */
{
  const cv = $('#c3Cv'); let start = [M.CH3.x0, M.CH3.y0], path = null, k = 0, seedN = 0, grid = null, gridKey = '';
  const st = () => ({ p: num('c3P'), r: num('c3R'), g: num('c3G') });
  const N = 21;
  function classify(P) {
    const key = P.p + '|' + P.r + '|' + P.g; if (key === gridKey) return grid;
    grid = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) grid.push(M.coEnd((i + 0.5) / N, (j + 0.5) / N, P));
    gridKey = key; return grid;
  }
  function restart() { path = M.coPath(start[0], start[1], st(), 400, 0.25); k = REDUCED ? path.length - 1 : 0; }
  let F = null;
  const sim = reg(cv, {
    tick(dt) { if (path && k < path.length - 1) { k = Math.min(path.length - 1, k + Math.max(1, Math.round(dt * 160))); this.dirty = true; } },
    draw() {
      const P = st(), G = classify(P), { c, w, h } = fit(cv);
      const side = Math.min(w - 70, h - 60);
      const f = frame(w, h, [24, w - 52 - side, h - 24 - side, 52], 0, 1, 0, 1); F = f;
      const cw = (f.R - f.L) / N, ch = (f.B - f.T) / N;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        c.fillStyle = G[i * N + j] === 'co' ? 'rgba(240,122,109,.20)' : 'rgba(122,214,160,.14)';
        c.fillRect(f.L + i * cw, f.B - (j + 1) * ch, cw + 0.5, ch + 0.5);
      }
      // a light vector field
      c.strokeStyle = 'rgba(163,170,184,.55)'; c.lineWidth = 1;
      for (let i = 1; i < 10; i += 2) for (let j = 1; j < 10; j += 2) {
        const x = i / 10, y = j / 10, [dx, dy] = M.coField(x, y, P), L = Math.hypot(dx, dy) || 1, s = 0.035;
        const x2 = x + dx / L * s, y2 = y + dy / L * s;
        c.beginPath(); c.moveTo(f.X(x), f.Y(y)); c.lineTo(f.X(x2), f.Y(y2)); c.stroke(); dot(c, f.X(x2), f.Y(y2), 1.6, 'rgba(163,170,184,.8)');
      }
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      xTicks(c, f, [0, 0.5, 1].map(v => [v, pct(v)]));
      yTicks(c, f, [0, 0.5, 1].map(v => [v, pct(v)]));
      const placed = [];
      label(c, t('ch3.cv.co'), f.R - 4, f.T + 10, C.red, placed, f, 'right');
      label(c, t('ch3.cv.calm'), f.L + 6, f.B - 12, C.green, placed, f);
      const S = M.coSaddle(P);
      if (S && S.x > 0 && S.x < 1) { ring(c, f.X(S.x), f.Y(S.y), 6, C.cyan); label(c, t('ch3.cv.saddle'), f.X(S.x) + 9, f.Y(S.y) - 4, C.cyan, placed, f); }
      if (path) {
        line(c, path.slice(0, k + 1).map(([x, y]) => [f.X(x), f.Y(y)]), C.gold, 2.2);
        dot(c, f.X(start[0]), f.Y(start[1]), 4, C.ink);
        const [x, y] = path[k]; dot(c, f.X(x), f.Y(y), 6, C.gold);
      }
    },
  });
  function update(re) {
    const P = st(), b = M.coBasin(P, N), S = M.coSaddle(P), thr = M.coHoldThreshold(P), end = M.coEnd(start[0], start[1], P);
    put('#c3Po', pct(P.p)); put('#c3Ro', pct(P.r)); put('#c3Go', fmt(P.g, 2));
    put('#c3Basin', pct(b)); put('#c3End', t('ch3.end.' + end)); put('#c3Thr', t('ch3.thr', { v: pct(thr) }));
    put('#c3Sad', S && S.x > 0 && S.x < 1 ? t('ch3.sad', { x: pct(S.x), y: pct(S.y) }) : t('na'));
    putHTML('#c3Say', P.p > thr + 1e-9 ? t('ch3.say.hold', { p: pct(P.p), t: pct(thr) }) : t('ch3.say.' + end, { b: pct(b), x: pct(start[0]), y: pct(start[1]) }));
    if (re !== false) restart();
    sim.dirty = true;
  }
  onIn(['c3P', 'c3R', 'c3G'], update);
  cv.addEventListener('click', e => {
    if (!F) return; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left - F.L) / (F.R - F.L), y = (F.B - (e.clientY - r.top)) / (F.B - F.T);
    if (x < 0 || x > 1 || y < 0 || y > 1) return; start = [M.clamp(x, 0.02, 0.98), M.clamp(y, 0.02, 0.98)]; update();
  });
  document.getElementById('c3Run').addEventListener('click', () => { const r = M.rng(101 + seedN++); start = [0.05 + 0.9 * r(), 0.05 + 0.9 * r()]; update(); });
  langHooks.push(() => update(false)); update();
}

/* ───────── ch4: giving in sometimes ───────── */
{
  const cv = $('#c4Cv'); let seed = 5, run = null, shown = 0;
  const st = () => ({ p: num('c4P'), k: num('c4K') });
  function remake() { const P = st(); run = M.extinctRun(P.p, { k: P.k, n: M.CH4.n }, seed); shown = REDUCED ? 1e9 : 0; }
  const sim = reg(cv, {
    tick(dt) { if (run && shown < run.tries.length + run.quit) { shown += dt * 40; this.dirty = true; } },
    draw() {
      const { c, w, h } = fit(cv); if (!run) return;
      const total = run.tries.length + run.quit, cols = Math.max(20, Math.floor((w - 20) / 14));
      const cell = Math.min(14, (w - 20) / cols), rowsN = Math.ceil(total / cols);
      c.font = FONT; const two = c.measureText(t('ch4.cv.a')).width + c.measureText(t('ch4.cv.b')).width + 32 > w, top = two ? 47 : 30; // two headings on one line only if both fit
      const s = Math.max(4, cell - 3);
      for (let i = 0; i < Math.min(total, Math.floor(shown)); i++) {
        const x = 10 + (i % cols) * cell, y = top + Math.floor(i / cols) * (cell + 4);
        if (i < run.tries.length) { if (run.tries[i]) { c.fillStyle = C.gold; c.fillRect(x, y, s, s); } else { c.strokeStyle = C.gold; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1); } }
        else { c.strokeStyle = C.cyan; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1); }
      }
      c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.gold; c.fillText(t('ch4.cv.a'), 10, 14);
      c.fillStyle = C.cyan; const tx = t('ch4.cv.b'); c.textAlign = 'right'; c.fillText(tx, w - 10, two ? 31 : 14);
      if (shown >= total) { c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch4.cv.quit', { v: String(run.quit) }), 10, Math.min(h - 10, top + rowsN * (cell + 4) + 12)); }
    },
  });
  function update(re) {
    const P = st(); if (re !== false) remake();
    put('#c4Po', pct(P.p)); put('#c4Ko', fmt(P.k, 1));
    put('#c4Exp', t('u.n', { v: fmt(M.extinctTries(P.p, P.k), 1) })); put('#c4Run2', t('u.n', { v: String(run.quit) }));
    put('#c4All', t('u.n', { v: fmt(M.extinctTries(1, P.k), 1) })); put('#c4Omit', fmt(P.k, 1));
    putHTML('#c4Say', t('ch4.say', { p: pct(P.p), e: fmt(M.extinctTries(P.p, P.k), 1), x: fmt(1 / P.p, 1), a: fmt(P.k, 1) }));
    sim.dirty = true;
  }
  onIn(['c4P', 'c4K'], update);
  document.getElementById('c4Run').addEventListener('click', () => { seed++; update(); });
  langHooks.push(() => update(false)); update();
}

/* ───────── ch5: what an effect size means ───────── */
{
  const cv = $('#c5Cv');
  const sim = reg(cv, {
    draw() {
      const d = num('c5D'), { c, w, h } = fit(cv);
      const f = frame(w, h, [24, 16, 40, 16], -3.4, 3.4 + Math.max(0, d - 0.4), 0, 0.45);
      const xs = []; for (let x = f.x0; x <= f.x1 + 1e-9; x += (f.x1 - f.x0) / 240) xs.push(x);
      // shaded overlap
      c.fillStyle = 'rgba(179,157,251,.22)'; c.beginPath(); c.moveTo(f.X(xs[0]), f.Y(0));
      xs.forEach(x => c.lineTo(f.X(x), f.Y(Math.min(M.phi(x), M.phi(x - d))))); c.lineTo(f.X(xs[xs.length - 1]), f.Y(0)); c.closePath(); c.fill();
      line(c, xs.map(x => [f.X(x), f.Y(M.phi(x))]), C.cyan, 2.2);
      line(c, xs.map(x => [f.X(x), f.Y(M.phi(x - d))]), C.gold, 2.2);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      line(c, [[f.X(0), f.Y(0.42)], [f.X(0), f.B]], C.cyan, 1, [4, 4]);
      line(c, [[f.X(d), f.Y(0.42)], [f.X(d), f.B]], C.gold, 1, [4, 4]);
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch5.cv.x'), f.R, f.B + 26);
      const placed = [];
      label(c, t('ch5.cv.a'), f.X(0) - 8, f.Y(0.43), C.cyan, placed, f, 'right');
      label(c, t('ch5.cv.b'), f.X(d) + 8, f.Y(0.43), C.gold, placed, f);
      label(c, 'd = ' + fmt(d, 2), f.X(d / 2), f.Y(0.06), C.violet, placed, f, 'center');
    },
  });
  const PRE = { sp: () => M.CH5.sp, adj: () => M.rToD(M.CH5.fergAdj), uni: () => M.CH5.uni, cli: () => M.CH5.cli, big: () => 0.8 };
  function update() {
    const d = num('c5D'), O = M.overlap(d);
    put('#c5Do', fmt(d, 2));
    put('#c5U3', pct(O.u3)); put('#c5Ps', pct(O.ps)); put('#c5Ovl', pct(O.ovl)); put('#c5Per', t('ch5.per', { v: fmt(O.per100, 0) }));
    putHTML('#c5Say', t('ch5.say', { d: fmt(d, 2), u: pct(O.u3), p: pct(O.ps), o: pct(O.ovl), n: fmt(O.per100, 0) }));
    sim.dirty = true;
  }
  onRadio('c5pre', () => { const v = radio('c5pre'); const el = document.getElementById('c5D'); el.value = String(Math.round(PRE[v]() * 100) / 100); update(); });
  onIn(['c5D'], update);
  langHooks.push(update); update();
}

/* ───────── ch6: who drives whom ───────── */
{
  const cv = $('#c6Cv');
  const st = () => ({ s: num('c6S'), rel: num('c6Rel') });
  const sim = reg(cv, {
    draw() {
      const P = st(), A = M.adjust(P), pts = M.cohort(P, 360, 21), { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 16, 40, 44], -3, 3, -3, 3);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      xTicks(c, f, [-2, 0, 2].map(v => [v, v < 0 ? '−' + Math.abs(v) : String(v)]));
      yTicks(c, f, [-2, 0, 2].map(v => [v, v < 0 ? '−' + Math.abs(v) : String(v)]));
      for (const q of pts) { const col = q.d0 > 0.43 ? 'rgba(240,122,109,.6)' : q.d0 < -0.43 ? 'rgba(122,214,160,.55)' : 'rgba(163,170,184,.5)'; dot(c, f.X(M.clamp(q.s, -3, 3)), f.Y(M.clamp(q.d1, -3, 3)), 2.2, col); }
      if (A.ok) {
        line(c, [[f.X(-3), f.Y(-3 * A.rRaw)], [f.X(3), f.Y(3 * A.rRaw)]], C.red, 2.2);
        line(c, [[f.X(-3), f.Y(-3 * A.beta)], [f.X(3), f.Y(3 * A.beta)]], C.gold, 2.2, [6, 4]);
        const placed = [];
        label(c, t('ch6.cv.raw'), f.X(2.9), f.Y(3 * A.rRaw) - 12, C.red, placed, f, 'right');
        label(c, t('ch6.cv.adj'), f.X(2.9), f.Y(3 * A.beta) + 12, C.gold, placed, f, 'right');
        label(c, t('ch6.cv.hi'), f.L + 6, f.T + 8, C.red, placed, f);
        label(c, t('ch6.cv.lo'), f.L + 6, f.T + 26, C.green, placed, f);
      }
    },
  });
  function update() {
    const P = st(), A = M.adjust(P);
    put('#c6So', fmt(P.s, 2)); put('#c6Relo', fmt(P.rel, 2));
    put('#c6Raw', fmt(A.rRaw, 2)); put('#c6Adj', A.ok ? fmt(A.partTrue, 3) : t('na')); put('#c6Lam', fmt(A.lam, 2));
    put('#c6D', A.ok ? fmt(M.rToD(A.partTrue), 2) : t('na'));
    putHTML('#c6Say', A.ok ? t(P.rel < 1 ? 'ch6.say.rel' : 'ch6.say', { r: fmt(A.rRaw, 2), a: fmt(A.partTrue, 3), k: pct(A.shrinkTrue), l: fmt(A.lam, 2), q: fmt(P.rel, 2) }) : t('ch6.say.bad'));
    sim.dirty = true;
  }
  onIn(['c6S', 'c6Rel'], update);
  langHooks.push(update); update();
}

/*@@LABS@@*/

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
