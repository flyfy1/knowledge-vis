/* How attachment works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows why-children-melt-down/app.js. Canvases are static: each redraws only when its inputs
   change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.AttachModels;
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
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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

// a hundred children in two rows: marked ones first
function crowd(cv, rows) {
  const { c, w, h } = fit(cv), H = h / 2, cols = w > 520 ? 25 : 20, n = Math.ceil(100 / cols);
  rows.forEach(([name, val, k, color], i) => {
    const y0 = i * H, top = y0 + 34, sx = (w - 28) / cols, sy = (H - 42) / n, r = Math.min(sx, sy) * 0.36;
    c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(name, 14, y0 + 18); c.fillStyle = color; c.textAlign = 'right'; c.fillText(val, w - 14, y0 + 18);
    for (let j = 0; j < 100; j++) dot(c, 14 + sx * (j % cols + 0.5), top + sy * (Math.floor(j / cols) + 0.5), r, j < Math.round(k) ? color : C.dimfill);
  });
}

/* ───────── ch2: the secure base as a control loop ───────── */
{
  const cv = $('#c2Cv'), st = () => ({ a: num('c2A') / 100, tau: num('c2T') });
  const sim = reg(cv, {
    draw() {
      const P = st(), L = M.LOOP, { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 58, 44], 0, L.end, 0, 1.02);
      yTicks(c, f, [0, 0.5, 1].map(v => [v, fmt(v * 100) + '%'])); xTicks(c, f, [0, 2, 4, 6, 8, 10, 12].map(v => [v, String(v)]));
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      const curve = q => { const a = []; for (let x = 0; x <= L.end; x += 0.04) a.push([f.X(x), f.Y(M.distance(x, q))]); return a; };
      for (const s of L.at) { line(c, [[f.X(s), f.T], [f.X(s), f.B]], C.red, 1.2, [4, 4]); c.fillStyle = C.red; c.textAlign = 'left'; c.fillText(t('ch2.cv.s'), f.X(s) + 5, f.B - 10); }
      line(c, curve({ a: P.a, tau: L.slow }), C.mute, 1.8, [6, 4]); line(c, curve(P), C.gold, 2.8);
      c.textAlign = 'left'; c.fillStyle = C.gold; const s1 = '— ' + t('ch2.cv.fast'); c.fillText(s1, f.L, f.B + 48); c.fillStyle = C.mute; c.fillText('- - ' + t('ch2.cv.slow'), f.L + c.measureText(s1).width + 18, f.B + 48);
    },
  });
  function update() {
    const P = st(), a = M.loopStats(P), b = M.loopStats({ a: P.a, tau: M.LOOP.slow });
    put('#c2Ao', pct(P.a)); put('#c2To', t('u.min', { v: fmt(P.tau, 1) }));
    put('#c2S', pct(a.share)); put('#c2W', pct(b.share)); put('#c2B', a.back === 0 ? t('ch2.none') : isFinite(a.back) ? t('u.min', { v: fmt(a.back, 1) }) : t('ch2.never'));
    putHTML('#c2Say', t(P.tau < M.LOOP.slow ? 'ch2.say.fast' : 'ch2.say.slow', { v: pct(a.share), w: pct(b.share) }));
    sim.dirty = true;
  }
  onIn(['c2A', 'c2T'], update); langHooks.push(update); update();
}

/* ───────── ch4: the 32 samples of 1988 ───────── */
{
  const cv = $('#c4Cv'), st = () => ({ j: Number(radio('c4k')), n: num('c4N') });
  const share = (r, j) => r[j] / M.size(r);
  const sim = reg(cv, {
    draw() {
      const P = st(), b = M.binomRange(P.n, M.P88[P.j]), { c, w, h } = fit(cv), f = frame(w, h, [12, 14, 26, 74], 0, 1, 0, 8);
      c.fillStyle = 'rgba(99,199,230,.16)'; c.fillRect(f.X(b.lo / P.n), f.T, f.X(b.hi / P.n) - f.X(b.lo / P.n), f.B - f.T);
      line(c, [[f.X(M.P88[P.j]), f.T], [f.X(M.P88[P.j]), f.B]], C.cyan, 1.4, [5, 4]);
      xTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v * 100) + '%']));
      M.COUNTRIES.forEach((k, i) => {
        const y = f.Y(7.5 - i); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch4.cv.' + k), f.L - 8, y);
        line(c, [[f.L, y], [f.R, y]], C.grid, 1);
        for (const r of M.SAMPLES[k]) { const x = f.X(share(r, P.j)); c.globalAlpha = 0.75; dot(c, x, y, 2 + Math.sqrt(M.size(r)) * 0.55, C.gold); c.globalAlpha = 1; }
      });
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
    },
  });
  function update() {
    const P = st(), p = M.P88[P.j], b = M.binomRange(P.n, p), all = M.flat.map(r => share(r, P.j)), v = { a: fmt(100 * b.lo / P.n), b: fmt(100 * b.hi / P.n) };
    const lo = fmt(100 * Math.min(...all)), hi = fmt(100 * Math.max(...all)), o = M.outside(P.j);
    put('#c4No', t('u.kids', { v: P.n })); put('#c4B', t('ch4.rng', v)); put('#c4S', t('ch4.rng', { a: lo, b: hi })); put('#c4O', t('ch4.of', { v: o }));
    putHTML('#c4Say', t('ch4.say', Object.assign(v, { p: fmt(p * 100), n: P.n, lo, hi, o })));
    sim.dirty = true;
  }
  onIn(['c4N'], update); onRadio('c4k', update); langHooks.push(update); update();
}

/* ───────── ch5: what r = .25 means ───────── */
{
  const cv = $('#c5Cv'), st = () => ({ r: num('c5R'), base: num('c5B') / 100, cut: radio('c5c') });
  const sim = reg(cv, {
    draw() { const P = st(), g = M.groups(P.r, P.base, P.cut), n = v => t('ch5.cv.n', { v: fmt(v * 100) }); crowd(cv, [[t('ch5.cv.hi'), n(g.hi), g.hi * 100, C.cyan], [t('ch5.cv.lo'), n(g.lo), g.lo * 100, C.cyan]]); },
  });
  function update() {
    const P = st(), g = M.groups(P.r, P.base, P.cut);
    put('#c5Ro', fmt(P.r, 2)); put('#c5Bo', pct(P.base, 1)); put('#c5H', pct(g.hi)); put('#c5L', pct(g.lo)); put('#c5V', pct(g.var));
    putHTML('#c5Say', t('ch5.say', { a: fmt(g.hi * 100), b: fmt(g.lo * 100), v: pct(g.var) }));
    sim.dirty = true;
  }
  onIn(['c5R', 'c5B'], update); onRadio('c5c', update); langHooks.push(update); update();
}

/* ───────── ch6: reading the classification forwards ───────── */
{
  const cv = $('#c6Cv'), st = () => ({ d: M.D[radio('c6k')], line: num('c6L') / 100 });
  const sim = reg(cv, {
    draw() { const P = st(), o = M.outcome(P.d, P.line), n = v => t('ch6.cv.n', { v: fmt(v * 100) }); crowd(cv, [[t('ch6.cv.sec'), n(o.sec), o.sec * 100, C.red], [t('ch6.cv.ins'), n(o.ins), o.ins * 100, C.red]]); },
  });
  function update() {
    const P = st(), o = M.outcome(P.d, P.line);
    put('#c6Lo', t('u.kids', { v: fmt(P.line * 100) })); put('#c6I', t('u.kids', { v: fmt(o.ins * 100) })); put('#c6W', pct(o.wasSecure)); put('#c6G', pct(o.guess));
    putHTML('#c6Say', t('ch6.say', { a: fmt(o.ins * 100), b: fmt(o.sec * 100), w: pct(o.wasSecure), g: pct(o.guess) }));
    sim.dirty = true;
  }
  onIn(['c6L'], update); onRadio('c6k', update); langHooks.push(update); update();
}

/* ───────── ch7: a chain that forgets, a root that stays ───────── */
{
  const cv = $('#c7Cv'), st = () => ({ R: num('c7R'), s: num('c7S'), f: num('c7F') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 58, 36], 0, 20, 0, 0.6);
      yTicks(c, f, [0, 0.2, 0.4, 0.6].map(v => [v, fmt(v, 1)])); xTicks(c, f, [0, 5, 10, 15, 20].map(v => [v, String(v)])); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      const curve = g => { const a = []; for (let x = 0; x <= 20; x += 0.1) a.push([f.X(x), f.Y(g(x, P))]); return a; };
      c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 2); c.clip(); line(c, curve(M.chain), C.cyan, 2.4); line(c, curve(M.rooted), C.gold, 2.4); c.restore();
      for (const p of M.POINTS) { dot(c, f.X(p.t), f.Y(p.r), 6, C.bg); dot(c, f.X(p.t), f.Y(p.r), 4.5, p.k === 'a' ? C.ink : C.red); }
      c.fillStyle = C.red; c.textAlign = 'right'; const at = k => M.POINTS.find(p => p.k === k);
      c.fillText(t('ch7.cv.p1'), f.X(at('b').t) - 10, f.Y(at('b').r) - 12); c.textAlign = 'left'; c.fillText(t('ch7.cv.p2'), f.X(at('c').t) + 8, f.Y(at('c').r) - 12);
      c.textAlign = 'right'; c.fillText(t('ch7.cv.p3'), f.X(15.6) - 8, f.Y(0.075));
      c.textAlign = 'left'; c.fillStyle = C.cyan; const s = '— ' + t('ch7.cv.chain'); c.fillText(s, f.L, f.B + 48); c.fillStyle = C.gold; c.fillText('— ' + t('ch7.cv.root'), f.L + c.measureText(s).width + 18, f.B + 48);
    },
  });
  function update() {
    const P = st(), a = fmt(M.chain(17, P), 2), b = fmt(M.rooted(17, P), 2);
    put('#c7Ro', fmt(P.R, 2)); put('#c7So', pct(P.s)); put('#c7Fo', pct(P.f));
    put('#c7A', fmt(M.chain(1, P), 2) + ' / ' + fmt(M.rooted(1, P), 2)); put('#c7C', a); put('#c7D', b);
    putHTML('#c7Say', t('ch7.say', { c: a, r: b })); sim.dirty = true;
  }
  onIn(['c7R', 'c7S', 'c7F'], update); langHooks.push(update); update();
}

/* ───────── ch9: what a study of this size would notice ───────── */
{
  const cv = $('#c9Cv'), base = M.POWER.base, st = () => ({ d: num('c9D') / 100, n: num('c9N') }), X = n => Math.log10(n);
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 40, 44], 1, X(500), 0, 1);
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v * 100) + '%'])); xTicks(c, f, [10, 20, 50, 100, 200, 500].map(v => [X(v), String(v)])); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      line(c, [[f.L, f.Y(0.8)], [f.R, f.Y(0.8)]], C.cyan, 1.4, [5, 4]); c.fillStyle = C.cyan; c.textAlign = 'left'; c.fillText(t('ch9.cv.80'), f.L + 6, f.Y(0.8) - 9);
      const a = []; for (let x = 1; x <= X(500) + 1e-9; x += 0.01) { const n = Math.pow(10, x); a.push([f.X(x), f.Y(M.power(base, base - P.d, n, n))]); }
      line(c, a, C.gold, 2.8); const y = f.Y(M.power(base, base - P.d, P.n, P.n)); dot(c, f.X(X(P.n)), y, 6, C.red);
    },
  });
  function update() {
    const P = st(), p = M.power(base, base - P.d, P.n, P.n), k = fmt(M.needed(base, base - P.d));
    put('#c9Do', t('ch9.pts', { v: fmt(P.d * 100) })); put('#c9No', t('u.kids', { v: P.n })); put('#c9P', pct(p)); put('#c9M', pct(1 - p)); put('#c9K', t('u.kids', { v: k }));
    putHTML('#c9Say', t('ch9.say', { d: fmt(P.d * 100), n: P.n, p: pct(p), k })); sim.dirty = true;
  }
  onIn(['c9D', 'c9N'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
