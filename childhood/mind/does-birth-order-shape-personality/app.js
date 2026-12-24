/* Does birth order shape personality: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows how-attachment-works/app.js. Canvases are static: each redraws only when its inputs
   change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.OrderModels;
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


function legend(c, x, y, items, max) { // coloured labels in a row, wrapping when the row is full
  const x0 = x; c.textAlign = 'left'; for (const [s, col] of items) { const q = c.measureText(s).width; if (x > x0 && x + q > max) { x = x0; y += 18; } c.fillStyle = col; c.fillText(s, x, y); x += q + 14; }
}

/* ───────── ch2: a hundred families of coin tosses ───────── */
{
  const cv = $('#c2Cv'), st = () => ({ k: num('c2K'), r: radio('c2r') });
  const sim = reg(cv, {
    draw() {
      const P = st(), fit100 = M.fitting(P.k, P.r), { c, w, h } = fit(cv), s = Math.min((w - 12) / 10, (h - 12) / 10), x0 = (w - 10 * s) / 2, y0 = (h - 10 * s) / 2;
      const cols = P.k > 4 ? 3 : P.k > 1 ? 2 : 1, rows = Math.ceil(P.k / cols), a = s - 5, step = a / 3.4;
      M.FLIPS.forEach((f, i) => {
        const x = x0 + (i % 10) * s + 2.5, y = y0 + Math.floor(i / 10) * s + 2.5, on = fit100[i];
        c.fillStyle = on ? 'rgba(233,185,73,.13)' : '#141821'; c.fillRect(x, y, a, a); c.strokeStyle = on ? C.gold : C.line; c.lineWidth = on ? 1.6 : 1; c.strokeRect(x, y, a, a);
        for (let j = 0; j < P.k; j++) dot(c, x + a / 2 + (j % cols - (cols - 1) / 2) * step, y + a / 2 + (Math.floor(j / cols) - (rows - 1) / 2) * step, Math.min(3.4, a / 9), f[j] ? C.gold : '#56607a');
      });
    },
  });
  function update() {
    const P = st(), n = M.fitting(P.k, P.r).filter(Boolean).length;
    put('#c2Ko', String(P.k)); put('#c2E', pct(M.fitChance(P.k, P.r))); put('#c2N', t('u.fam', { v: n }));
    putHTML('#c2Say', t('ch2.say.' + P.r, { n })); sim.dirty = true;
  }
  onIn(['c2K'], update); onRadio('c2r', update); langHooks.push(update); update();
}

/* ───────── ch3: one growth curve, two children ───────── */
{
  const cv = $('#c3Cv'), st = () => { const a = num('c3A'), g = num('c3G'), same = radio('c3m') === 'age'; return { a, g, same, s: M.siblings(a, g, same) }; };
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(w, h, [34, 14, 42, 34], 0, 62, 0, 112), pts = [];
      yTicks(c, f, [0, 25, 50, 75, 100].map(v => [v, String(v)])); xTicks(c, f, [0, 10, 20, 30, 40, 50, 60].map(v => [v, String(v)])); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      for (let x = 0; x <= 62; x += 0.5) pts.push([f.X(x), f.Y(M.ripe(x))]); line(c, pts, C.mute, 2);
      const ye = f.Y(P.s.elder), yy = f.Y(P.s.younger), xe = f.X(P.same ? P.s.young : P.a), xy = f.X(P.s.young);
      if (P.same) { c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); c.arc(xy, yy, 10, 0, 7); c.stroke(); dot(c, xy, yy, 5.5, C.cyan); c.fillStyle = C.ink; const q = t('ch3.cv.b'), right = xy + 20 + c.measureText(q).width < f.R; c.textAlign = right ? 'left' : 'right'; c.fillText(q, right ? xy + 16 : f.R, yy + 22); return; }
      line(c, [[xe, ye], [xe, f.B]], C.gold, 1.2, [3, 4]); line(c, [[xy, yy], [xy, f.B]], C.cyan, 1.2, [3, 4]); dot(c, xe, ye, 7, C.gold); dot(c, xy, yy, 7, C.cyan);
      const eq = t('ch3.cv.e'), room = xe - 8 - c.measureText(eq).width > f.L + 4; c.textAlign = room ? 'right' : 'left'; c.fillStyle = C.gold; c.fillText(eq, room ? xe - 8 : xe + 13, room ? ye - 15 : ye + 3);
      const q = t('ch3.cv.s'), fits = xe + 10 + c.measureText(q).width < f.R; c.textAlign = fits ? 'left' : 'right'; c.fillStyle = C.cyan; c.fillText(q, fits ? xe + 10 : xy - 10, Math.min(yy + 19, f.B - 12));
    },
  });
  function update() {
    const P = st(), y = P.s.young, v = fmt(P.s.lead, 1), k = P.same ? 'age' : P.s.chance < 0.55 ? 'flat' : 'day';
    put('#c3Ao', t('u.yr', { v: P.a })); put('#c3Go', String(P.g)); put('#c3L', t('u.pt', { v })); put('#c3P', P.s.chance > 0.995 ? '>' + pct(0.99) : pct(P.s.chance));
    putHTML('#c3Say', t('ch3.say.' + k, { a: P.a, y, g: P.g, v })); sim.dirty = true;
  }
  onIn(['c3A', 'c3G'], update); onRadio('c3m', update); langHooks.push(update); update();
}

/* ───────── ch4: forty families ───────── */
{
  const cv = $('#c4Cv'), st = () => ({ home: radio('c4m') === 'home', p: num('c4P'), o: num('c4O') });
  const COL = { 2: C.gold, 3: C.cyan, 4: C.violet };
  const sim = reg(cv, {
    draw() {
      const P = st(), V = M.village(P.p, P.o), { c, w, h } = fit(cv), f = frame(w, h, [48, 12, 30, 36], 0, 1, 74, 116), xa = f.L + (f.R - f.L) * 0.27, xb = f.L + (f.R - f.L) * 0.73;
      yTicks(c, f, [80, 90, 100, 110].map(v => [v, String(v)])); line(c, [[f.L, f.T], [f.L, f.B], [f.R, f.B]], C.line, 1);
      legend(c, f.L, 14, [2, 3, 4].map(k => ['● ' + t('ch4.cv.k', { k }), COL[k]]), w - 4);
      c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(t('ch4.cv.a'), xa, f.B + 15); c.fillText(t('ch4.cv.b'), xb, f.B + 15);
      V.homes.forEach((x, i) => {
        const j = ((i * 7) % 11 - 5) * 3.2; c.globalAlpha = P.home ? 0.75 : 0.9;
        if (P.home) { line(c, [[xa, f.Y(x.first)], [xb, f.Y(x.later)]], COL[x.k], 1.3); dot(c, xa, f.Y(x.first), 3.2, COL[x.k]); dot(c, xb, f.Y(x.later), 3.2, COL[x.k]); }
        else { dot(c, xa + j, f.Y(x.first), 3.4, COL[x.k]); for (let q = 1; q < x.k; q++) dot(c, xb + j + (q - 2) * 7, f.Y(x.later), 3.4, COL[x.k]); }
      }); c.globalAlpha = 1;
      if (!P.home) { line(c, [[xa - 30, f.Y(V.first)], [xa + 30, f.Y(V.first)]], C.ink, 3); line(c, [[xb - 36, f.Y(V.later)], [xb + 36, f.Y(V.later)]], C.ink, 3); line(c, [[xa + 30, f.Y(V.first)], [xb - 36, f.Y(V.later)]], C.ink, 1.2, [4, 4]); }
    },
  });
  function update() {
    const P = st(), V = M.village(P.p, P.o), p = fmt(V.pooled, 1), o = fmt(P.o), w = fmt(V.within, 1);
    put('#c4Po', t('u.pt', { v: fmt(P.p) })); put('#c4Oo', t('u.pt', { v: o })); put('#c4A', t('u.pt', { v: p })); put('#c4B', t('u.pt', { v: w })); put('#c4T', t('u.pt', { v: o }));
    putHTML('#c4Say', t('ch4.say.' + (P.p === 0 ? 'none' : P.home ? 'home' : V.pooled < -0.05 ? 'low' : 'pool'), { p: !P.home && V.pooled < -0.05 ? fmt(-V.pooled, 1) : p, o, w })); sim.dirty = true;
  }
  onIn(['c4P', 'c4O'], update); onRadio('c4m', update); langHooks.push(update); update();
}

/* ───────── ch5: guess the position ───────── */
{
  const cv = $('#c5Cv'), SIZE = { none: 0, same: M.D.same, six: M.D.six }, TR = ['a', 'b', 'c', 'd', 'e'];
  let next, now, n, k, log, last, byRule, seed = 100;
  const start = () => { next = M.deck(SIZE[radio('c5d')], ++seed); now = next(); n = k = 0; log = []; last = null; byRule = false; };
  const answer = later => { const ok = later === now.later; n++; if (ok) k++; log.push(ok); if (log.length > 20) log.shift(); last = { ok, later: now.later }; now = next(); };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), L = 14, R = w - 14, row = (h - 74) / 5, X = v => (L + R) / 2 + Math.max(-3, Math.min(3, v)) / 3 * (R - L) / 2;
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.lo'), L, 12); c.textAlign = 'right'; c.fillText(t('ch5.cv.hi'), R, 12);
      TR.forEach((q, i) => {
        const y = 24 + row * (i + 0.72); c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch5.tr.' + q), L, y - 17);
        line(c, [[L, y], [R, y]], C.line, 3); line(c, [[X(0), y - 5], [X(0), y + 5]], C.mute, 1); dot(c, X(now.t[i]), y, 7, C.gold);
      });
      const y = h - 14; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch5.cv.log'), L, h - 34);
      log.forEach((ok, i) => { const x = L + 6 + i * Math.min(16, (R - L - 12) / 19); if (ok) dot(c, x, y, 5, C.green); else { c.strokeStyle = C.red; c.lineWidth = 1.8; c.beginPath(); c.arc(x, y, 4.2, 0, 7); c.stroke(); } });
    },
  });
  function update() {
    const b = fmt(M.best(SIZE[radio('c5d')]) * 100);
    put('#c5W', last ? t('ch5.r.' + (last.ok ? 'ok' : 'no'), { w: t('ch5.p.' + (last.later ? 'later' : 'first')) }) : '—'); put('#c5S', k + ' / ' + n); put('#c5B', pct(M.best(SIZE[radio('c5d')])));
    putHTML('#c5Say', t('ch5.say.' + (!n ? 'start' : byRule ? 'rule' : 'run'), { n: fmt(n), k: fmt(k), b })); sim.dirty = true;
  }
  const guess = later => () => { if (byRule) { n = k = 0; log = []; byRule = false; } answer(later); update(); };
  $('#c5F').addEventListener('click', guess(false)); $('#c5L').addEventListener('click', guess(true));
  $('#c5H').addEventListener('click', () => { if (!byRule) { n = k = 0; log = []; byRule = true; } for (let i = 0; i < 100; i++) answer(M.rule(now)); update(); });
  $('#c5R').addEventListener('click', () => { start(); update(); });
  onRadio('c5d', () => { start(); update(); }); start(); langHooks.push(update); update();
}

/* ───────── ch6: a hundred pairs ───────── */
{
  const cv = $('#c6Cv'), st = () => ({ g: num('c6G'), s: num('c6S') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(w, h, [48, 12, 42, 36], 55, 145, 55, 145), clamp = v => Math.max(55, Math.min(145, v));
      yTicks(c, f, [70, 85, 100, 115, 130].map(v => [v, String(v)])); xTicks(c, f, [70, 85, 100, 115, 130].map(v => [v, String(v)])); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      line(c, [[f.X(55), f.Y(55)], [f.X(145), f.Y(145)]], C.mute, 1.4, [5, 4]);
      for (const [e, y] of M.pairs(P.g, P.s)) { c.globalAlpha = 0.9; dot(c, f.X(clamp(y)), f.Y(clamp(e)), 3.6, e > y ? C.gold : C.cyan); } c.globalAlpha = 1;
      legend(c, f.L, 14, [['● ' + t('ch6.cv.up'), C.gold], ['● ' + t('ch6.cv.down'), C.cyan]], w - 4);
    },
  });
  function update() {
    const P = st(), u = M.pairs(P.g, P.s).filter(([e, y]) => e > y).length, d = 100 - u;
    put('#c6Go', t('u.pt', { v: fmt(P.g, 1) })); put('#c6So', pct(P.s)); put('#c6U', t('u.pair', { v: u })); put('#c6D', t('u.pair', { v: d }));
    putHTML('#c6Say', t(P.g === 0 ? 'ch6.say.zero' : 'ch6.say.gap', { g: fmt(P.g, 1), u, d })); sim.dirty = true;
  }
  onIn(['c6G', 'c6S'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
