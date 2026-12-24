/* How buildings withstand earthquakes: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.QuakeModels;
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
/* a long series as one line; each column of pixels keeps its highest and lowest value, so no peak is lost */
function trace(c, a, X, Y, col, wd) {
  c.strokeStyle = col; c.lineWidth = wd || 1.5; c.lineJoin = 'round'; c.beginPath();
  const n = a.length, W = Math.max(1, X(n - 1) - X(0)), step = Math.max(1, Math.floor(n / W / 1.5));
  for (let i = 0; i < n; i += step) { let lo = i, hi = i; for (let j = i; j < Math.min(n, i + step); j++) { if (a[j] < a[lo]) lo = j; if (a[j] > a[hi]) hi = j; } const p = lo < hi ? [lo, hi] : [hi, lo]; if (!i) c.moveTo(X(0), Y(a[0])); c.lineTo(X(p[0]), Y(a[p[0]])); if (p[1] !== p[0]) c.lineTo(X(p[1]), Y(a[p[1]])); }
  c.stroke();
}
const nice = m => { const p = Math.pow(10, Math.floor(Math.log10(m))), q = m / p; return p * (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10); };
const tick = v => (Math.abs(v) < 1e-9 ? '0' : fmt(v, Math.abs(v) < 0.1 ? 2 : Math.abs(v) < 1 ? 1 : 0));

/* ───────── ch2: one mass on two kinds of ground ───────── */
(() => {
  const cv1 = $('#c2Cv1'), cv2 = $('#c2Cv2'); if (!cv1) return;
  let R = null, play = false, last = 0; const g = [M.ground.ktp, M.ground.tvu], pga = Math.max(...g.map(M.peak));
  function sync() {
    const T = num('c2T');
    if (!R || R.T !== T) R = { T, u: ['ktp', 'tvu'].map(s => M.linear(M.ground[s], M.DT, T, M.DAMP, T < 0.4 ? 2 : 1).u), s: ['ktp', 'tvu'].map(s => M.spectrum(s, T)) };
    const [a, b] = R.s, r = b.A / a.A;
    put('#c2To', u('s', fmt(T, 1))); put('#c2Xo', u('s', fmt(num('c2X'), 1))); put('#c2A1', u('g', fmt(100 * a.A))); put('#c2A2', u('g', fmt(100 * b.A))); put('#c2D1', u('cm', fmt(100 * a.D, 1))); put('#c2D2', u('cm', fmt(100 * b.D, 1)));
    putHTML('#c2Say', t('ch2.say.' + (r > 1.15 ? 'lake' : r < 1 / 1.15 ? 'rock' : 'even'), { t: fmt(T, 1), r: fmt(r > 1 ? r : 1 / r, 1) }));
    put('#c2Play', t(play ? 'btn.stop' : 'btn.play'));
  }
  const S = reg([cv1, cv2], {
    step(now) { if (!play) return; const e = $('#c2X'), dt = Math.min(0.1, (now - last) / 1000); last = now; let v = num('c2X') + dt; S.at = (S.at == null ? num('c2X') : S.at) + dt; v = S.at; if (v >= 79.9) { v = 79.9; play = false; S.at = null; put('#c2Play', t('btn.play')); } e.value = v; put('#c2Xo', u('s', fmt(num('c2X'), 1))); S.dirty = true; },
    draw() {
      const { c, w, h } = fit(cv1), x0 = 10, x1 = w - 10, X = i => x0 + (x1 - x0) * i / (g[0].length - 1), um = Math.max(M.peak(R.u[0]), M.peak(R.u[1])), k = Math.min(g[0].length - 1, Math.round(num('c2X') / M.DT)), H = (h - 6) / 4;
      [[g[0], pga, C.mute, 'g1'], [R.u[0], um, C.cyan, 'r1'], [g[1], pga, C.mute, 'g2'], [R.u[1], um, C.gold, 'r2']].forEach(([a, m, col, key], i) => {
        const y = 3 + H * i + H / 2 + 8, q = H / 2 - 10; seg2(c, [x0, y], [x1, y], C.grid, 1); trace(c, a, X, v => y - v / m * q, col, i % 2 ? 1.6 : 1.1); disc(c, [X(k), y - a[k] / m * q], 4, C.red);
        const s = t('ch2.cv.' + key); c.font = FONT; const tw = c.measureText(s).width; c.fillStyle = 'rgba(15,18,25,.8)'; c.fillRect(x0 - 2, 3 + H * i, tw + 6, 16); label(c, s, x0, 3 + H * i + 8, i % 2 ? col : C.mute);
      });
      seg2(c, [X(k), 4], [X(k), h - 4], C.red, 1, [3, 4]);
      const F = fit(cv2), d = F.c, base = F.h - 24, hh = Math.min(130, F.h - 60), gain = Math.min(F.w / 4 - 34, 110) / um;
      [[0.25, 0, C.cyan, 'place.rock'], [0.75, 1, C.gold, 'place.lake']].forEach(([f, j, col, key]) => {
        const x = F.w * f, off = R.u[j][k] * gain; d.fillStyle = j ? C.soil : '#59606e'; d.fillRect(x - F.w / 4 + 8, base, F.w / 2 - 16, 6);
        seg2(d, [x, base], [x, base - hh], C.dim, 1, [3, 4]);
        d.strokeStyle = C.mute; d.lineWidth = 4; d.beginPath(); d.moveTo(x, base); d.bezierCurveTo(x, base - hh / 2, x + off, base - hh / 2, x + off, base - hh); d.stroke();
        d.fillStyle = col; d.fillRect(x + off - 20, base - hh - 14, 40, 26); label(d, t(key), x, F.h - 8, C.mute, 'center');
      });
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2T'], go); onIn(['c2X'], () => { play = false; S.at = null; go(); });
  $('#c2Play').addEventListener('click', () => {
    if (calm.matches) { const i = R.u[1].reduce((q, v, j, A) => (Math.abs(v) > Math.abs(A[q]) ? j : q), 0); $('#c2X').value = i * M.DT; go(); return; } // no motion: jump to the largest swing
    play = !play; last = performance.now(); S.at = null; if (play && num('c2X') >= 79.8) $('#c2X').value = 0; go();
  });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: response spectrum ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  function sync() {
    const T = M.PER[num('c3T')], a = M.spectrum('ktp', T), b = M.spectrum('tvu', T);
    put('#c3To', u('s', fmt(T, T < 1 ? 2 : 1))); put('#c3N', u('fl', fmt(T / M.STOREY))); put('#c3A1', u('g', fmt(100 * a.A))); put('#c3A2', u('g', fmt(100 * b.A))); put('#c3D1', u('cm', fmt(100 * a.D, 1))); put('#c3D2', u('cm', fmt(100 * b.D, 1)));
    putHTML('#c3Say', t('ch3.say.' + (T <= 0.55 ? 'short' : T < 2 ? 'mid' : 'long')));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), k = radio('c3view'), f = k === 'A' ? q => 100 * q.A : q => 100 * q.D, top = k === 'A' ? 100 : 160, B = { l: 36, r: w - 14, t: 30, b: h - 40 };
    const X = T => B.l + (B.r - B.l) * Math.log(T / 0.2) / Math.log(40), Y = v => B.b - (B.b - B.t) * v / top;
    for (const T of [0.2, 0.5, 1, 2, 4, 8]) { seg2(c, [X(T), B.t], [X(T), B.b], C.grid, 1); label(c, String(T), X(T), B.b + 12, C.mute, 'center'); }
    for (let v = 0; v <= top; v += top / 4) { seg2(c, [B.l, Y(v)], [B.r, Y(v)], C.grid, 1); label(c, fmt(v), B.l - 6, Y(v), C.mute, 'right'); }
    label(c, t(k === 'A' ? 'ch3.cv.fy' : 'ch3.cv.dy'), 8, 12, C.mute); label(c, t('ch3.cv.x'), B.r, h - 10, C.mute, 'right');
    for (const [s, col] of [['ktp', C.cyan], ['tvu', C.gold]]) { const q = M.curve(s); c.strokeStyle = col; c.lineWidth = 2.4; c.lineJoin = 'round'; c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(X(M.PER[i]), Y(f(v))) : c.moveTo(X(M.PER[i]), Y(f(v))))); c.stroke(); }
    const i = num('c3T'), T = M.PER[i]; seg2(c, [X(T), B.t], [X(T), B.b], C.red, 1.2, [4, 4]); for (const s of ['ktp', 'tvu']) disc(c, [X(T), Y(f(M.curve(s)[i]))], 5.5, C.red);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3T'], go); onRadio('c3view', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: a spring that yields ───────── */
(() => {
  const cv1 = $('#c4Cv1'), cv2 = $('#c4Cv2'); if (!cv1) return; let R = null;
  function sync() {
    const s = radio('c4site'), T = num('c4T'), q = num('c4Q'), key = [s, T, q].join(); if (!R || R.key !== key) R = Object.assign(M.yielding(s, T, q / 100), { key, q, w2: Math.pow(2 * Math.PI / T, 2) });
    const r = R.dm / R.de;
    put('#c4To', u('s', fmt(T, 1))); put('#c4Qo', u('pct', fmt(q))); put('#c4F', u('g', fmt(100 * R.force))); put('#c4D', u('cm', fmt(100 * R.dm, 1))); put('#c4M', u('x', fmt(R.mu, 1))); put('#c4L', u('cm', fmt(100 * R.left, 1)));
    putHTML('#c4Say', t('ch4.say.' + (q === 100 ? 'full' : r >= 0.8 && r <= 1.25 ? 'same' : r < 0.8 ? 'less' : 'more'), { f: fmt(100 * R.force), q, r: fmt(r, 2), m: fmt(R.mu, 1) }));
  }
  const S = reg([cv1, cv2], { draw() {
    const m = Math.max(R.de, R.dm), xm = nice(100 * m), fe = 100 * R.de * R.w2 / M.G, ym = nice(fe);
    { const { c, w, h } = fit(cv1), B = { l: 40, r: w - 12, t: 26, b: h - 36 }, X = v => (B.l + B.r) / 2 + (B.r - B.l) / 2 * v / xm, Y = v => (B.t + B.b) / 2 - (B.b - B.t) / 2 * v / ym;
      for (const q of [-1, 0, 1]) { seg2(c, [X(q * xm), B.t], [X(q * xm), B.b], C.grid, 1); label(c, tick(q * xm), X(q * xm), B.b + 11, C.mute, q < 0 ? 'left' : q > 0 ? 'right' : 'center'); seg2(c, [B.l, Y(q * ym)], [B.r, Y(q * ym)], C.grid, 1); label(c, tick(q * ym), B.l - 5, Y(q * ym), C.mute, 'right'); }
      label(c, t('ch4.cv.y'), 8, 11, C.mute); label(c, t('ch4.cv.x'), B.r, h - 9, C.mute, 'right');
      seg2(c, [X(-100 * R.de), Y(-fe)], [X(100 * R.de), Y(fe)], C.mute, 1.4, [5, 4]);
      c.strokeStyle = C.gold; c.lineWidth = 1.6; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < R.u.length; i++) { const p = [X(100 * R.u[i]), Y(100 * R.f[i] / M.G)]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); }
    { const { c, w, h } = fit(cv2), B = { l: 40, r: w - 12, t: 26, b: h - 12 }, X = i => B.l + (B.r - B.l) * i / (R.u.length - 1), Y = v => (B.t + B.b) / 2 - (B.b - B.t) / 2 * 100 * v / xm;
      for (const q of [-1, 0, 1]) { seg2(c, [B.l, Y(q * xm / 100)], [B.r, Y(q * xm / 100)], C.grid, 1); label(c, tick(q * xm), B.l - 5, Y(q * xm / 100), C.mute, 'right'); }
      label(c, t('ch4.cv.x'), 8, 11, C.mute); trace(c, R.elastic, X, Y, C.dim, 1.3); trace(c, R.u, X, Y, C.gold, 1.8); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4T', 'c4Q'], go); onRadio('c4site', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: three storeys, one weak ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; let R = null, E = null;
  function sync() {
    const s = radio('c5site'), w = num('c5W'); R = M.frame(s, w / 100); E = M.frame(s, 1);
    put('#c5Wo', u('pct', fmt(w))); ['#c5D1', '#c5D2', '#c5D3'].forEach((q, i) => put(q, u('cm', fmt(100 * R.d[i], 1)))); put('#c5S', u('pct', fmt(100 * R.share)));
    putHTML('#c5Say', t('ch5.say.' + (w === 100 ? 'even' : R.share > 0.8 ? 'pile' : 'some'), { w, s: fmt(100 * R.share) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), base = h - 22, H = (h - 56) / 3, px = H / R.H, bw = Math.min(190, w * 0.42), x0 = w / 2 - bw / 2 - 26;
    c.fillStyle = C.soil; c.fillRect(8, base, w - 16, 7);
    const pts = q => { let x = 0; const o = [0]; const k = Math.sign(q[0]) || 1; for (const d of q) { x += d * k * 10 * px; o.push(x); } return o; };
    const G = pts(E.shape), P = pts(R.shape);
    for (let i = 0; i < 3; i++) for (const e of [0, bw]) seg2(c, [x0 + e + G[i], base - i * H], [x0 + e + G[i + 1], base - (i + 1) * H], C.dim, 1.5, [4, 4]);
    for (let i = 0; i < 3; i++) {
      const y = base - i * H, a = x0 + P[i], b = x0 + P[i + 1], hot = i === 0; if (i) { c.fillStyle = 'rgba(163,170,184,.14)'; c.beginPath(); c.moveTo(a, y); c.lineTo(a + bw, y); c.lineTo(b + bw, y - H); c.lineTo(b, y - H); c.fill(); }
      for (const e of [0, bw]) seg2(c, [a + e, y], [b + e, y - H], hot ? C.red : C.mute, 4);
      seg2(c, [b - 5, y - H], [b + bw + 5, y - H], C.ink, 7); { const s = u('cm', fmt(100 * Math.abs(R.shape[i]), 1)), mx = (a + b + bw) / 2; c.font = FONT; const tw = c.measureText(s).width; c.fillStyle = hot ? '#0f1219' : '#242834'; c.fillRect(mx - tw / 2 - 4, y - H / 2 - 9, tw + 8, 18); label(c, s, mx, y - H / 2, hot ? C.red : C.ink, 'center'); } // backing: the dashed outline passes here
    }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5W'], go); onRadio('c5site', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: base isolation ───────── */
(() => {
  const cv1 = $('#c8Cv1'), cv2 = $('#c8Cv2'); if (!cv1) return; let R = null;
  function sync() {
    const s = radio('c8site'), T = num('c8T'); R = M.isolated(s, T); const r = 100 * R.ratio, d = fmt(100 * R.travel);
    put('#c8To', u('s', fmt(T, 1))); put('#c8F', u('g', fmt(100 * R.fixed))); put('#c8I', u('g', fmt(100 * R.iso))); put('#c8R', u('pct', fmt(r))); put('#c8D', u('cm', d));
    putHTML('#c8Say', t('ch8.say.' + (r < 62 ? 'good' : 'weak'), { r: fmt(r), d }));
  }
  const S = reg([cv1, cv2], { draw() {
    { const { c, w, h } = fit(cv1), B = { l: 36, r: w - 10, t: 24, b: h - 10 }, X = i => B.l + (B.r - B.l) * i / (R.topF.length - 1), m = 0.6 * M.G, Y = v => (B.t + B.b) / 2 - (B.b - B.t) / 2 * v / m;
      for (const q of [-0.6, 0, 0.6]) { seg2(c, [B.l, Y(q * M.G)], [B.r, Y(q * M.G)], C.grid, 1); label(c, tick(q), B.l - 5, Y(q * M.G), C.mute, 'right'); } label(c, t('ch8.cv.y'), 8, 11, C.mute);
      trace(c, R.topF, X, Y, '#7b8496', 1.3); trace(c, R.topI, X, Y, C.green, 1.8); }
    { const { c, w, h } = fit(cv2), px = Math.min((w - 40) / 9.4, (h - 60) / 6.4), bw = 6 * px, bh = 6 * px, base = h - 26, x0 = w / 2 - bw / 2 - 0.4 * px, d = R.travel * px;
      c.fillStyle = C.soil; c.fillRect(10, base, w - 20, 8); c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.lineWidth = 1.2; c.strokeRect(x0, base - 0.5 * px - bh, bw, bh); c.setLineDash([]);
      for (const f of [0.08, 0.36, 0.64, 0.92]) { const x = x0 + f * bw; c.fillStyle = C.gold; c.beginPath(); c.moveTo(x - 5, base); c.lineTo(x + 5, base); c.lineTo(x + 5 + d, base - 0.5 * px); c.lineTo(x - 5 + d, base - 0.5 * px); c.fill(); }
      c.fillStyle = 'rgba(122,214,160,.16)'; c.fillRect(x0 + d, base - 0.5 * px - bh, bw, bh); c.strokeStyle = C.green; c.lineWidth = 2.4; c.strokeRect(x0 + d, base - 0.5 * px - bh, bw, bh); seg2(c, [x0 + d, base - 0.5 * px - bh / 2], [x0 + d + bw, base - 0.5 * px - bh / 2], C.green, 1.6);
      const ty = base - 0.5 * px - bh - 12; seg2(c, [x0 + bw, ty], [x0 + bw + d, ty], C.red, 4); label(c, u('cm', fmt(100 * R.travel)), x0 + bw + d + 8, ty, C.red); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8T'], go); onRadio('c8site', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: the damper in wind and in an earthquake ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; let R = null;
  function sync() {
    const k = radio('c9kind'), T = num('c9T'), key = k + T; if (!R || R.key !== key) R = Object.assign(M.tower(k, T), { key, k });
    const p = fmt(100 * Math.max(0, R.cutPeak)), r = fmt(100 * R.cutRms);
    put('#c9To', u('s', fmt(T, 1))); put('#c9P', u('pct', p)); put('#c9R', u('pct', r)); put('#c9S', u('x', fmt(R.stroke / R.pd, 1)));
    putHTML('#c9Say', t('ch9.say.' + (k === 'wind' ? 'wind' : R.cutPeak < 0.01 ? 'none' : R.cutPeak < 0.12 ? 'little' : 'some'), { p, r }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), B = { l: 12, r: w - 12, t: 12, b: h - 26 }, n = R.u.length, X = i => B.l + (B.r - B.l) * i / (n - 1), y = (B.t + B.b) / 2, Y = v => y - v / R.pb * (B.b - B.t) / 2, end = (n - 1) * R.dt, st = end > 100 ? 120 : 20;
    for (let s = 0; s <= end + 0.1; s += st) { const x = X(s / R.dt); seg2(c, [x, B.t], [x, B.b], C.grid, 1); label(c, fmt(s) + (s === 0 ? ' ' + t('ch9.cv.sec') : ''), x, h - 11, C.mute, s === 0 ? 'left' : s > end - 1 ? 'right' : 'center'); }
    seg2(c, [B.l, y], [B.r, y], C.grid, 1); trace(c, R.bare, X, Y, '#7b8496', 1.3); trace(c, R.u, X, Y, C.green, 1.7);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c9T'], go); onRadio('c9kind', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
