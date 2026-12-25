/* How babies learn to walk: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows how-attachment-works/app.js. Canvases are static: each redraws only when its inputs
   change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.WalkModels;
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

/* ───────── ch1: an hour of free play ───────── */
{
  const cv = $('#c1Cv'), ROW = 5; let seed = M.HOUR.seed, D;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), L = 34, R = w - 10, T = 26, B = h - 44, rh = (B - T) / 12, X = s => L + (R - L) * s / (ROW * 60), rows = num('c1M') / ROW;
      c.textAlign = 'left'; c.fillStyle = C.cyan; const a = '■ ' + t('ch1.cv.walk'); c.fillText(a, L, 12); c.fillStyle = C.red; c.fillText('● ' + t('ch1.cv.fall'), L + c.measureText(a).width + 16, 12);
      for (let i = 0; i < 12; i++) { const y = T + i * rh; c.fillStyle = i < rows ? C.grid : '#141821'; c.fillRect(L, y + 2, R - L, rh - 4); if (i % 2 === 0) { c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(String(i * ROW), L - 6, y + rh / 2 + 1); } }
      const piece = (s, d, f) => { const i = Math.floor(s / (ROW * 60)); f(i, s - i * ROW * 60, d); };
      c.fillStyle = C.cyan; for (const b of D.bouts) { let s = b.t, left = b.d; while (left > 1e-6) { const room = (Math.floor(s / 300 + 1e-9) + 1) * 300 - s, d = Math.min(left, room); piece(s + 1e-9, d, (i, x, k) => { if (i < 12) c.fillRect(X(x), T + i * rh + 3, Math.max(1, X(x + k) - X(x)), rh - 6); }); s += d; left -= d; } }
      for (const s of D.falls) piece(s, 0, (i, x) => { if (i < 12) dot(c, X(x), T + (i + 0.5) * rh, 3.6, C.red); });
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch1.cv.y'), L, h - 28); c.fillText(t('ch1.cv.own'), L, h - 10);
    },
  });
  function update() {
    const m = num('c1M'), s = num('c1S'), f = num('c1F'); D = M.play(m, s, f, seed);
    put('#c1Mo', t('ch1.u.min', { v: m })); put('#c1So', fmt(s)); put('#c1Fo', fmt(f, f % 1 ? 1 : 0)); put('#c1N', fmt(D.steps)); put('#c1D', t('ch1.u.m', { v: fmt(D.metres) })); put('#c1B', fmt(D.bouts.length)); put('#c1X', fmt(D.falls.length));
    putHTML('#c1Say', t(f ? 'ch1.say.falls' : 'ch1.say.none', { p: fmt(D.short * 100), k: fmt(M.perFall(s, f)) })); sim.dirty = true;
  }
  $('#c1Again').addEventListener('click', () => { seed++; update(); });
  onIn(['c1M', 'c1S', 'c1F'], update); langHooks.push(update); update();
}

/* ───────── ch3: crawl or get up and walk ───────── */
{
  const cv = $('#c3Cv'), END = 6, TRIP = 3, st = () => ({ by: radio('c3by'), u: num('c3U'), r: num('c3R') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), top = P.by === 'time' ? 45 : 72, f = frame(w, h, [30, 14, 62, 34], 0, END, 0, top), x = M.crossover(P.by, P.u, P.r);
      yTicks(c, f, [0, 20, 40, 60].filter(v => v < top).map(v => [v, String(v)])); xTicks(c, f, [0, 1, 2, 3, 4, 5, 6].map(v => [v, String(v)])); axes(c, f, t('ch3.cv.x'), t(P.by === 'time' ? 'ch3.cv.yt' : 'ch3.cv.ye'));
      line(c, [[f.X(0), f.Y(0)], [f.X(END), f.Y(M.crawlCost(END))]], C.cyan, 2.6); line(c, [[f.X(0), f.Y(M.walkCost(0, P.by, P.u, P.r))], [f.X(END), f.Y(M.walkCost(END, P.by, P.u, P.r))]], C.gold, 2.6);
      if (x > 0 && x <= END) { line(c, [[f.X(x), f.T], [f.X(x), f.B]], C.mute, 1.2, [4, 4]); dot(c, f.X(x), f.Y(M.crawlCost(x)), 5.5, C.ink); }
      c.textAlign = 'left'; c.fillStyle = C.cyan; const s = '— ' + t('ch3.cv.c'); c.fillText(s, f.L, f.B + 48); c.fillStyle = C.gold; c.fillText('— ' + t('ch3.cv.w'), f.L + c.measureText(s).width + 18, f.B + 48);
    },
  });
  function update() {
    const P = st(), x = M.crossover(P.by, P.u, P.r), time = P.by === 'time', u = v => (time ? t('ch3.u.s', { v: fmt(v, 1) }) : fmt(v, 1));
    $('#c3R').disabled = time; put('#c3Uo', t('ch3.u.s', { v: fmt(P.u, 1) })); put('#c3Ro', '×' + fmt(P.r, 1));
    put('#c3X', x === Infinity ? t('ch3.x.never') : x === 0 ? t('ch3.x.zero') : t('ch3.u.m', { v: fmt(x, 1) })); put('#c3C', u(M.crawlCost(TRIP))); put('#c3W', u(M.walkCost(TRIP, P.by, P.u, P.r)));
    putHTML('#c3Say', t('ch3.say.' + (x === Infinity ? 'never' : x === 0 ? 'always' : P.by), { x: fmt(x, 1) })); sim.dirty = true;
  }
  onIn(['c3U', 'c3R'], update); onRadio('c3by', update); langHooks.push(update); update();
}

/* ───────── ch4: a new slope, twice ───────── */
{
  const cv = $('#c4Cv'), S = M.SLOPE; let seed = 1; const st = () => ({ k: num('c4L') / 100, c: num('c4K') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), W = S.weeks, f = frame(w, h, [30, 14, 84, 40], 0, 2 * W, 0, S.top), a = M.slopes(P.k, P.c, seed);
      yTicks(c, f, [0, 12, 24, 36].map(v => [v, v + '°'])); axes(c, f, '', t('ch4.cv.y'));
      line(c, [[f.X(W), f.T], [f.X(W), f.B]], C.line, 1.5); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch4.cv.c'), f.X(W / 2), f.B + 14); c.fillText(t('ch4.cv.w'), f.X(1.5 * W), f.B + 14);
      for (const o of a) { const x = f.X(o.x), y = f.Y(o.s); if (o.res === 'no') { c.strokeStyle = C.dimfill; c.lineWidth = 1.4; c.beginPath(); c.arc(x, y, 3, 0, 7); c.stroke(); } else dot(c, x, y, 3.4, o.res === 'ok' ? C.green : C.red); }
      [0, 1].forEach(side => { const lim = side ? S.walk : S.crawl, gap = side ? M.firstGap.walk(P.c) : M.firstGap.crawl, b = []; for (let i = 0; i < W; i++) { const y = f.Y(M.belief(lim, gap, P.k, i)); b.push([f.X(side * W + i), y], [f.X(side * W + i + 1), y]); } line(c, [[f.X(side * W), f.Y(lim)], [f.X((side + 1) * W), f.Y(lim)]], C.cyan, 2, [6, 5]); line(c, b, C.gold, 2.4); });
      c.textAlign = 'left'; c.fillStyle = C.gold; const s1 = '— ' + t('ch4.cv.b'); c.fillText(s1, f.L, f.B + 38); c.fillStyle = C.cyan; c.fillText('- - ' + t('ch4.cv.l'), f.L + c.measureText(s1).width + 14, f.B + 38);
      let x = f.L; [['ok', C.green, '● '], ['fell', C.red, '● '], ['no', C.mute, '○ ']].forEach(([k, col, m]) => { c.fillStyle = col; const s = m + t('ch4.cv.' + k); c.fillText(s, x, f.B + 62); x += c.measureText(s).width + 14; });
    },
  });
  function update() {
    const P = st(), a = M.slopes(P.k, P.c, seed), n = side => a.filter(o => o.side === side && o.res === 'fell').length, ec = M.fallsCrawling(P.k), ew = M.fallsWalking(P.k, P.c);
    put('#c4Lo', pct(P.k)); put('#c4Ko', pct(P.c)); put('#c4C', fmt(n(0))); put('#c4W', fmt(n(1))); put('#c4Ec', fmt(ec, 1)); put('#c4Ew', fmt(ew, 1));
    putHTML('#c4Say', t('ch4.say.' + (P.c === 0 ? 'fresh' : P.c === 1 ? 'full' : 'some'), { c: fmt(ec, 1), w: fmt(ew, 1), p: fmt(P.c * 100) })); sim.dirty = true;
  }
  $('#c4Again').addEventListener('click', () => { seed++; update(); });
  onIn(['c4L', 'c4K'], update); langHooks.push(update); update();
}

/* ───────── ch5: a longer leg swings more slowly ───────── */
{
  const cv = $('#c5Cv'), END = 16, st = () => ({ len: num('c5L'), g: num('c5G') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), L = 14, R = w - 14, X = v => L + (R - L) * v / END, n = M.outOfStep(P.g), q = M.stretch(P.g), rows = [[C.cyan, 1, h * 0.27, 'ch5.cv.a'], [C.gold, q, h * 0.68, 'ch5.cv.b']], amp = Math.min(30, h * 0.12);
      rows.forEach(([col, T, y, k]) => { c.textAlign = 'left'; c.fillStyle = col; c.fillText(t(k), L, y - amp - 14); line(c, [[L, y], [R, y]], C.grid, 1); const a = []; for (let v = 0; v <= END + 1e-9; v += 0.02) a.push([X(v), y - amp * Math.cos(2 * Math.PI * v / T)]); line(c, a, col, 2); });
      if (n <= END) { rows.forEach(([, , y]) => line(c, [[X(n), y - amp], [X(n), y + amp]], C.red, 1.6, [4, 4])); rows.forEach(([, T, y]) => dot(c, X(n), y - amp * Math.cos(2 * Math.PI * n / T), 5, C.red)); }
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch5.cv.x') + ' →', R, h - 12);
    },
  });
  function update() {
    const P = st(), a = M.swing(P.len), b = M.swing(P.len * (1 + P.g)), n = M.outOfStep(P.g);
    put('#c5Lo', t('ch5.u.cm', { v: fmt(P.len) })); put('#c5Go', pct(P.g)); put('#c5A', t('ch3.u.s', { v: fmt(a, 2) })); put('#c5B', t('ch3.u.s', { v: fmt(b, 2) })); put('#c5N', n === Infinity ? t('ch5.never') : t('ch5.u.n', { v: fmt(n) }));
    putHTML('#c5Say', t(P.g === 0 ? 'ch5.say.same' : 'ch5.say.off', { g: fmt(P.g * 100), p: fmt((M.stretch(P.g) - 1) * 100, 1), n: fmt(n) })); sim.dirty = true;
  }
  onIn(['c5L', 'c5G'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
