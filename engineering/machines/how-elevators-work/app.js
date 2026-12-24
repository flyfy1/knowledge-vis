/* How elevators work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.LiftModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#3a4254', soil: '#4a4033' };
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
  cv.__n = (cv.__n || 0) + 1; // redraw counter, read by the browser test
  return { c, w: r.width, h: r.height };
}
const sims = [];
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cvs.includes(e.target)) { e.target.__vis = e.isIntersecting; s.vis = s.cvs.some(cv => cv.__vis); s.dirty = true; } }), { rootMargin: '60px' });
function reg(cvs, o) { o.cvs = [].concat(cvs); o.vis = false; o.dirty = true; sims.push(o); o.cvs.forEach(cv => io.observe(cv)); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop(now) {
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const disc = (c, p, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], r, 0, Math.PI * 2); c.fill(); };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const roundBox = (c, x, y, w, h, fill, st) => { c.fillStyle = fill; c.fillRect(x, y, w, h); if (st) { c.strokeStyle = st; c.lineWidth = 1.5; c.strokeRect(x, y, w, h); } };
const curve = (c, pts, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w || 2; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); if (dash) c.setLineDash([]); };
/* grid with numbers; o = { x:[min,max,step], y:[min,max,step], dx, dy } ; returns the box and the two scales */
function axes(c, w, h, o) {
  const B = { l: 44, r: w - 22, t: 28, b: h - 40 }, X = v => B.l + (B.r - B.l) * (v - o.x[0]) / (o.x[1] - o.x[0]), Y = v => B.b - (B.b - B.t) * (v - o.y[0]) / (o.y[1] - o.y[0]);
  for (let v = o.x[0]; v <= o.x[1] + 1e-9; v += o.x[2]) { seg2(c, [X(v), B.t], [X(v), B.b], C.grid, 1); label(c, fmt(v, o.dx || 0), X(v), B.b + 12, C.mute, 'center'); }
  for (let v = o.y[0]; v <= o.y[1] + 1e-9; v += o.y[2]) { seg2(c, [B.l, Y(v)], [B.r, Y(v)], C.grid, 1); label(c, fmt(v, o.dy || 0), B.l - 6, Y(v), C.mute, 'right'); }
  label(c, o.ly, 8, 12, C.mute); label(c, o.lx, B.r, h - 10, C.mute, 'right');
  return { B, X, Y };
}
/* horizontal bars with a label above each: rows = [[text, value, colour, shown]] */
function bars(cv, rows, top) {
  const { c, w, h } = fit(cv), H = (h - 12) / rows.length, W = w - 24;
  rows.forEach(([s, v, col, shown], i) => { const y = 8 + H * i; label(c, s, 12, y + 10, C.mute); label(c, shown, w - 12, y + 10, C.ink, 'right'); c.fillStyle = C.grid; c.fillRect(12, y + 22, W, Math.min(26, H - 32)); c.fillStyle = col; c.fillRect(12, y + 22, Math.max(1, W * Math.min(1, v / top)), Math.min(26, H - 32)); });
}

/* ───────── ch2: counterweight ───────── */
(() => {
  const cv1 = $('#c2Cv1'), cv2 = $('#c2Cv2'); if (!cv1) return;
  function sync() {
    const q = num('c2Load'), m = num('c2Cw'), d = M.imbalance(q, m), w = M.worst(m);
    put('#c2Lo', u('kg', fmt(q))); put('#c2Co', u('kg', fmt(m))); put('#c2I', u('kg', fmt(Math.abs(d)))); put('#c2W', u('kg', fmt(w))); put('#c2N', u('kg', fmt(M.CAR + q))); put('#c2E', u('kj', (d < 0 ? '−' : '') + fmt(Math.abs(M.liftWork(d, 30)) / 1000)));
    putHTML('#c2Say', t('ch2.say.' + (d > 0 ? 'car' : d < 0 ? 'cw' : 'even'), { d: fmt(Math.abs(d)), w: fmt(w) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const q = num('c2Load'), m = num('c2Cw');
    { const { c, w, h } = fit(cv1), cx = w / 2, r = Math.min(46, w * 0.16), y0 = 24 + r, size = kg => 26 + 46 * Math.sqrt(kg / 2000), a = size(M.CAR + q), b = size(m), y = h * 0.6;
      seg2(c, [cx - r, y0], [cx - r, y - a / 2], C.mute, 3); if (m) seg2(c, [cx + r, y0], [cx + r, y - b / 2], C.mute, 3);
      c.strokeStyle = C.mute; c.lineWidth = 3; c.beginPath(); c.arc(cx, y0, r, Math.PI, 2 * Math.PI); c.stroke(); disc(c, [cx, y0], r - 7, C.dim); disc(c, [cx, y0], 4, C.ink);
      roundBox(c, cx - r - a / 2, y - a / 2, a, a, '#242834', C.cyan); if (m) roundBox(c, cx + r - b / 2, y - b / 2, b, b, C.dim, C.gold);
      label(c, t('ch2.cv.car'), cx - r - 8, h - 34, C.cyan, 'center'); label(c, u('kg', fmt(M.CAR + q)), cx - r - 8, h - 16, C.ink, 'center'); label(c, t('ch2.cv.cw'), cx + r + 8, h - 34, C.gold, 'center'); label(c, u('kg', fmt(m)), cx + r + 8, h - 16, C.ink, 'center'); }
    { const { c, w, h } = fit(cv2), A = axes(c, w, h, { x: [0, 1000, 250], y: [0, 2000, 500], lx: t('ch2.cv.x'), ly: t('ch2.cv.y') }), pts = [];
      for (let k = 0; k <= 1000; k += 10) pts.push([A.X(k), A.Y(Math.abs(M.imbalance(k, m)))]);
      curve(c, [[A.X(0), A.Y(1000)], [A.X(1000), A.Y(2000)]], C.mute, 1.5, [5, 4]); curve(c, pts, C.gold, 2.4); disc(c, [A.X(q), A.Y(Math.abs(M.imbalance(q, m)))], 5.5, C.red); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2Load', 'c2Cw'], go); langHooks.push(sync); sync();
})();

/* ───────── ch3: grip ───────── */
(() => {
  const cv1 = $('#c3Cv1'), cv2 = $('#c3Cv2'); if (!cv1) return;
  const read = () => { const q = num('c3Load'), al = num('c3Wrap'), mu = num('c3Mu') / 100, sh = radio('c3shape'), a = radio('c3move') === 'stop' ? 1 : 0; return { q, al, mu, sh, a, r: M.tensionRatio(q, 1450, a), lim: M.gripLimit(mu, sh, al) }; };
  function sync() {
    const s = read(), k = s.r <= s.lim ? 'hold' : 'slip', dg = fmt(s.r, 3) === fmt(s.lim, 3) ? 4 : 3;
    put('#c3Lo', u('kg', fmt(s.q))); put('#c3Wo', u('deg', fmt(s.al))); put('#c3Mo', fmt(s.mu, 2)); put('#c3R', fmt(s.r, 2)); put('#c3L', fmt(s.lim, 2)); put('#c3F', fmt(s.mu * M.SHAPE[s.sh], 2)); put('#c3S', t('ch3.state.' + k)); $('#c3S').className = k === 'hold' ? 'n' : 'r';
    putHTML('#c3Say', t('ch3.say.' + k, { r: fmt(s.r, dg), l: fmt(s.lim, dg) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const s = read(), ok = s.r <= s.lim;
    { const { c, w, h } = fit(cv1), cx = w / 2, R = Math.min(70, h * 0.27), cy = 30 + R, half = M.rad(s.al) / 2, a0 = -Math.PI / 2 - half, a1 = -Math.PI / 2 + half, L = h - cy - 46;
      disc(c, [cx, cy], R - 4, '#242834'); disc(c, [cx, cy], 5, C.mute); c.fillStyle = 'rgba(233,185,73,.16)'; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R - 4, a0, a1); c.fill();
      const M1 = M.CAR + s.q, carHeavy = M1 >= 1450; c.strokeStyle = ok ? C.gold : C.red; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, R, a0, a1); c.stroke();
      for (const [a, sg, col, wd] of [[a0, -1, C.cyan, carHeavy ? 7 : 4], [a1, 1, C.gold, carHeavy ? 4 : 7]]) { const p = [cx + R * Math.cos(a), cy + R * Math.sin(a)], d = sg < 0 ? [Math.sin(a), -Math.cos(a)] : [-Math.sin(a), Math.cos(a)]; const k = L / Math.max(0.5, d[1]) * 0.8; seg2(c, p, [p[0] + d[0] * k, p[1] + d[1] * k], col, wd); }
      label(c, u('deg', fmt(s.al)), cx, cy + 20, C.gold, 'center'); label(c, t('ch3.cv.car'), 10, h - 14, C.cyan); label(c, t('ch3.cv.cw'), w - 10, h - 14, C.gold, 'right'); }
    { const { c, w, h } = fit(cv2), top = Math.max(2, Math.ceil(4 * Math.max(s.r, M.gripLimit(s.mu, 'cut', 200))) / 4), A = axes(c, w, h, { x: [120, 200, 20], y: [1, top, (top - 1) / 4], dy: 2, lx: t('ch3.cv.x'), ly: t('ch3.cv.y') });
      for (const [sh, col] of [['flat', C.mute], ['round', C.violet], ['cut', C.green]]) { const p = []; for (let al = 120; al <= 200; al += 4) p.push([A.X(al), A.Y(M.gripLimit(s.mu, sh, al))]); curve(c, p, col, sh === s.sh ? 3.2 : 1.3); }
      seg2(c, [A.B.l, A.Y(s.r)], [A.B.r, A.Y(s.r)], C.red, 1.6, [6, 4]); disc(c, [A.X(s.al), A.Y(s.lim)], 5.5, C.gold); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3Load', 'c3Wrap', 'c3Mu'], go); onRadio('c3shape', go); onRadio('c3move', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: ropes, governor, safety gear ───────── */
(() => {
  const cv1 = $('#c5Cv1'), cv2 = $('#c5Cv2'); if (!cv1) return;
  const read = () => { const cls = radio('c5cls'), n = Number(radio('c5n')), e = $('#c5Cut'); if (Number(e.max) !== n) { const v = Math.min(Number(e.value), n); e.max = n; e.value = v; } const cut = num('c5Cut'), F = M.CLASS[cls].factor, rest = M.left(F, n, cut), falls = rest < 1, gear = radio('c5gear') === 'on', b = num('c5B') / 100; return { cls, n, cut, F, rest, falls, gear, b, r: M.fall(cls, b, gear) }; };
  function sync() {
    const s = read(), r = s.r, k = !s.cut ? 'whole' : !s.falls ? 'hold' : (s.gear ? 'stop' : 'pit') + (s.cut < s.n ? 'few' : ''), dash = '—';
    put('#c5Co', t('ch5.cutof', { k: s.cut, n: s.n })); put('#c5Bo', u('gee', fmt(s.b, 2))); put('#c5F', u('x', fmt(s.rest, 1))); put('#c5V', s.falls ? u('ms', fmt(s.gear ? r.vp : r.v, 1)) : dash); put('#c5D', s.falls ? u('m', fmt(r.d, 1)) : dash); put('#c5T', s.falls ? u('s', fmt(r.t, 1)) : dash);
    putHTML('#c5Say', t('ch5.say.' + k, { l: s.n - s.cut, f: fmt(s.rest, 1), d: fmt(r.d, 1), v: fmt(s.gear ? r.vp : r.v, 1), v0: fmt(r.v0, 1), p: s.gear ? fmt(100 * r.kin / r.work) : '', q: s.gear ? fmt(100 - Math.round(100 * r.kin / r.work)) : '', x: fmt(s.rest, 2) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const s = read(), r = s.r;
    { const { c, w, h } = fit(cv1), cx = w / 2, cw = 74, ch = 40, top = 16, y0 = 66, base = h - 14, px = (base - y0 - ch) / M.PIT;
      seg2(c, [cx - cw / 2 - 12, 8], [cx - cw / 2 - 12, base], C.dim, 4); seg2(c, [cx + cw / 2 + 12, 8], [cx + cw / 2 + 12, base], C.dim, 4); seg2(c, [cx - cw / 2 - 26, base], [cx + cw / 2 + 26, base], C.mute, 3);
      const y = s.falls ? y0 + r.d * px : y0;
      for (let i = 0; i < s.n; i++) { const x = cx - cw / 2 + 6 + (cw - 12) * i / (s.n - 1), out = i < s.cut || s.falls; seg2(c, [x, top - 8], [x, out ? top + 14 + 4 * (i % 3) : y], out ? C.red : C.gold, 2.4); }
      if (s.falls) { c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.lineWidth = 1.2; c.strokeRect(cx - cw / 2, y0, cw, ch); c.setLineDash([]); }
      roundBox(c, cx - cw / 2, y, cw, ch, '#242834', C.cyan);
      if (s.falls && s.gear) for (const e of [-1, 1]) roundBox(c, cx + e * (cw / 2 + 6) - 6, y + ch - 14, 12, 14, C.green);
      if (s.falls) { const x = cx + cw / 2 + 30; seg2(c, [x, y0 + ch], [x, y + ch], C.gold, 2); for (const q of [y0 + ch, y + ch]) seg2(c, [x - 5, q], [x + 5, q], C.gold, 2); label(c, u('m', fmt(r.d, 1)), x + 9, Math.min(base - 10, Math.max(y0 + ch + 6, (y0 + y) / 2 + ch)), C.gold); }
      label(c, t('ch5.cv.' + (!s.falls ? 'hangs' : s.gear ? 'gripped' : 'pit')), 8, base - 14, !s.falls ? C.mute : s.gear ? C.green : C.red); }
    { const { c, w, h } = fit(cv2), far = s.falls && !s.gear, xm = far ? 30 : 10, ym = far ? 30 : 8, A = axes(c, w, h, { x: [0, xm, xm / 5], y: [0, ym, ym / 4], lx: t('ch5.cv.x'), ly: t('ch5.cv.y') });
      seg2(c, [A.B.l, A.Y(r.vt)], [A.B.r, A.Y(r.vt)], C.violet, 1.3, [5, 4]);
      if (s.falls) { const p = []; for (let i = 0; i <= 200; i++) { const x = r.d * i / 200; p.push([A.X(x), A.Y(M.speedAt(r, x))]); } curve(c, p, s.gear ? C.green : C.red, 2.6); disc(c, p[200], 5, s.gear ? C.green : C.red); }
      else curve(c, [[A.X(0), A.Y(r.v0)], [A.X(xm), A.Y(r.v0)]], C.gold, 2.6); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5Cut', 'c5B'], go); ['c5cls', 'c5n', 'c5gear'].forEach(n => onRadio(n, go)); langHooks.push(sync); sync();
})();

/* ───────── ch6: a jump at the last moment ───────── */
(() => {
  const cv1 = $('#c6Cv1'), cv2 = $('#c6Cv2'); if (!cv1) return;
  const read = () => { const H = num('c6H'), j = num('c6J') / 100, s = num('c6T') / 100; return { H, j, s, r: M.jump(H, j, s) }; };
  function sync() {
    const { H, j, s, r } = read();
    put('#c6Ho', u('m', fmt(H))); put('#c6Jo', u('cm', fmt(100 * j))); put('#c6To', u('s', fmt(s, 2))); put('#c6V', u('ms', fmt(r.v, 1))); put('#c6L', u('ms', fmt(r.land, 1))); put('#c6S', u('m', fmt(r.same, 1))); put('#c6W', j ? u('s', fmt(r.window, 2)) : '—');
    putHTML('#c6Say', t('ch6.say.' + (!j ? 'none' : r.hit ? 'early' : 'timed'), { h: fmt(H), v: fmt(r.v, 1), l: fmt(r.land, 1), s: fmt(r.same, 1), w: fmt(r.window, 2), x: fmt(s, 2) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const { s, r } = read();
    { const { c, w, h } = fit(cv1), T = 0.5, ym = r.v * T + 2.6, st = ym > 16 ? 5 : ym > 7 ? 3 : 1, top = Math.ceil(ym / st) * st, A = axes(c, w, h, { x: [0, 0.5, 0.1], y: [0, top, st], dx: 1, lx: t('ch6.cv.x'), ly: t('ch6.cv.y') });
      const X = b => A.X(T - b), floor = b => r.v * b - M.G * b * b / 2, feet = b => floor(b) + (b < s ? Math.min(M.ROOM, r.u * (s - b)) : 0), P = f => Array.from({ length: 61 }, (_, i) => { const b = T * (1 - i / 60); return [X(b), A.Y(f(b))]; });
      const lo = P(floor), hi = P(b => floor(b) + 2.3); c.fillStyle = 'rgba(99,199,230,.13)'; c.beginPath(); lo.concat(hi.slice().reverse()).forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.fill(); curve(c, lo, C.cyan, 2); curve(c, hi, C.cyan, 1.2);
      const a = P(feet), z = P(b => feet(b) + 1.7); c.fillStyle = 'rgba(233,185,73,.4)'; c.beginPath(); a.concat(z.slice().reverse()).forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.fill(); curve(c, a, C.gold, 2);
      if (r.u) seg2(c, [X(s), A.B.t], [X(s), A.B.b], C.red, 1.2, [4, 4]); }
    bars(cv2, [[t('ch6.cv.car'), r.v, C.cyan, u('ms', fmt(r.v, 1))], [t('ch6.cv.you'), r.land, C.gold, u('ms', fmt(r.land, 1))], [t('ch6.cv.jump'), r.u, C.red, u('ms', fmt(r.u, 1))]], Math.max(10, r.v));
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6H', 'c6J', 'c6T'], go); langHooks.push(sync); sync();
})();

/* ───────── ch8: how tall can a rope hang ───────── */
(() => {
  const cv1 = $('#c8Cv1'), cv2 = $('#c8Cv2'); if (!cv1) return;
  const read = () => { const H = num('c8H'), F = num('c8F'), k = radio('c8k'); return { H, F, k, r: M.hoist(k, H, F) }; };
  function sync() {
    const { H, F, r } = read(), kind = !r.ok ? 'over' : r.mass > 2000 ? 'heavy' : 'light';
    put('#c8Ho', u('m', fmt(H))); put('#c8Fo', fmt(F)); put('#c8N', r.ok ? fmt(r.n) : '—'); put('#c8M', r.ok ? u('kg', fmt(r.mass)) : '—'); put('#c8P', r.ok ? u('pct', fmt(100 * r.of)) : '—'); put('#c8X', u('m', fmt(Math.floor(r.max))));
    putHTML('#c8Say', t('ch8.say.' + kind, { h: fmt(H), n: r.ok ? fmt(r.n) : '', m: r.ok ? fmt(r.mass) : '', x: fmt(Math.floor(r.max)) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const { H, F, k, r } = read();
    { const { c, w, h } = fit(cv1), A = axes(c, w, h, { x: [0, 1500, 500], y: [0, 10, 2], lx: t('ch8.cv.x'), ly: t('ch8.cv.y') });
      c.save(); c.beginPath(); c.rect(A.B.l, A.B.t, A.B.r - A.B.l, A.B.b - A.B.t); c.clip();
      for (const [q, col] of [['rope', C.gold], ['wire', C.violet], ['carbon', C.green]]) { const p = []; for (let x = 0; x <= 1500; x += 10) { const y = M.idealMass(q, x, F) / 1000; if (y > 14) { p.push([A.X(x), A.Y(14)]); break; } p.push([A.X(x), A.Y(y)]); } curve(c, p, col, q === k ? 3.2 : 1.4); }
      seg2(c, [A.X(0), A.Y(2)], [A.X(1500), A.Y(2)], C.cyan, 1.3, [5, 4]); c.restore();
      const y = M.idealMass(k, H, F) / 1000; if (y <= 10) disc(c, [A.X(H), A.Y(y)], 5.5, C.red); else { c.fillStyle = C.red; c.beginPath(); c.moveTo(A.X(H), A.B.t + 1); c.lineTo(A.X(H) - 6, A.B.t + 12); c.lineTo(A.X(H) + 6, A.B.t + 12); c.fill(); } }
    bars(cv2, [[t('ch8.cv.car'), 2000, C.cyan, u('kg', fmt(2000))], [t('ch8.cv.ropes'), r.ok ? r.mass : 1e9, r.ok ? C.gold : C.red, r.ok ? u('kg', fmt(r.mass)) : t('ch8.cv.none')]], r.ok ? Math.max(4000, r.mass) : 4000);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8H', 'c8F'], go); onRadio('c8k', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: the morning rush ───────── */
(() => {
  const cv1 = $('#c9Cv1'), cv2 = $('#c9Cv2'); if (!cv1) return; const COL = [C.gold, C.cyan, C.green, C.violet, C.red, C.ink]; let a, g;
  const cmp = (x, y) => (Math.abs(x - y) < Math.max(2, 0.05 * x) ? 'same' : y < x ? 'less' : 'more'), time = v => (v < 199.5 ? u('s', fmt(v)) : u('min', fmt(v / 60, 1)));
  function sync() {
    const L = num('c9L'), q = num('c9Q'), cap = M.capacity5(L, M.B.N, M.B.PC), sp = effLang() === 'en' ? ' ' : ''; a = M.peak(q, L, 'all'); g = M.peak(q, L, 'group');
    put('#c9Lo', fmt(L)); put('#c9Qo', fmt(q)); put('#c9W1', time(a.wait)); put('#c9W2', time(g.wait)); put('#c9J1', time(a.journey)); put('#c9J2', time(g.journey)); put('#c9S1', fmt(a.stops, 1)); put('#c9S2', fmt(g.stops, 1)); put('#c9C', fmt(cap));
    putHTML('#c9Say', (q > cap ? t('ch9.say.over', { c: fmt(cap), q: fmt(q) }) : t('ch9.say.under', { c: fmt(cap), q: fmt(q) })) + sp + t('ch9.say.w' + cmp(a.wait, g.wait)) + sp + t('ch9.say.j' + cmp(a.journey, g.journey)));
  }
  const S = reg([cv1, cv2], { draw() {
    { const { c, w, h } = fit(cv1), A = axes(c, w, h, { x: [0, 10, 2], y: [0, 13, 13], lx: t('ch9.cv.x'), ly: t('ch9.cv.y') }), r = (radio('c9rule') === 'group' ? g : a).first;
      c.save(); c.beginPath(); c.rect(A.B.l, A.B.t - 3, A.B.r - A.B.l, A.B.b - A.B.t + 6); c.clip(); for (const p of r.trips) if (p.T < 600) curve(c, p.path.map(([x, f]) => [A.X(x / 60), A.Y(f)]), COL[p.c], 1.8); c.restore(); }
    { const { c, w, h } = fit(cv2), top = Math.max(60, a.journey, g.journey), W = w - 24, H = (h - 34) / 2; [[a, 'all'], [g, 'group']].forEach(([r, k], i) => { const y = 6 + H * i, x1 = W * r.wait / top, x2 = W * r.journey / top; label(c, t('ch9.cv.' + k), 12, y + 12, C.ink); c.fillStyle = C.grid; c.fillRect(12, y + 26, W, 26); c.fillStyle = C.red; c.fillRect(12, y + 26, x1, 26); c.fillStyle = C.cyan; c.fillRect(12 + x1, y + 26, x2 - x1, 26); });
      disc(c, [18, h - 14], 5, C.red); label(c, t('ch9.cv.wait'), 28, h - 14, C.mute); disc(c, [w / 2 + 6, h - 14], 5, C.cyan); label(c, t('ch9.cv.ride'), w / 2 + 16, h - 14, C.mute); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c9L', 'c9Q'], go); onRadio('c9rule', () => { S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
