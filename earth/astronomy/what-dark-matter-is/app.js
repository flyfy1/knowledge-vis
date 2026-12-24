/* What dark matter is: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.DarkModels;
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
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.clearRect(x - 3, y - 9, w - 4, 18);                                     // a curve passing behind the key must not strike through it
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const sig = x => (x >= 100 ? fmt(Number(x.toPrecision(3)), 0) : x >= 10 ? fmt(x, 0) : x >= 1 ? fmt(x, 1) : x >= 0.1 ? fmt(x, 2) : fmt(x, 3));

const hline = (c, f, y, col) => { c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.font = FONT; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const RM = window.matchMedia('(prefers-reduced-motion: reduce)');
const say = (id, key, v) => putHTML(id, t(key, v));
const band = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const poly = (c, pts, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.setLineDash([]); };

const KLY = 3.26156;                                                          // thousand light-years in a kiloparsec, million in a megaparsec
const tell = x => (x >= 100 ? fmt(Number(x.toPrecision(3)), 0) : fmt(x, x >= 10 ? 0 : 1));
const gy = t => u('gyr', yrs(t)), yrs = t => (effLang() === 'zh' ? fmt(t * 10, t < 1 ? 1 : 0) : fmt(t, t < 1 ? 2 : 1));                  // t in billion years
const suns = m => u('gsun', effLang() === 'zh' ? tell(m / 1e8) : tell(m / 1e9));
const spin = (c, f, rows, col) => rows.forEach(q => { const x = f.X(q.r * KLY), a = f.Y(q.v - q.e), b = f.Y(q.v + q.e); c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(x, Math.max(f.T, b)); c.lineTo(x, Math.min(f.B, a)); c.stroke(); dot(c, x, f.Y(q.v), 2.8, col); });
const SPIN = { ngc3198: [150, 50, 240, 50], ngc6503: [80, 20, 250, 50], ddo154: [20, 5, 80, 20] };
function spinChart(cv, id, rows, ch, colB) {
  const { c, w, h } = fit(cv), a = SPIN[id], f = frame(w, h, [30, 14, 42, 40], 0, a[0], 0, a[2]), xs = [], ys = []; for (let x = 0; x <= a[0]; x += a[1]) xs.push(x); for (let y = 0; y <= a[2]; y += a[3]) ys.push(y);
  grid(c, f, xs, ys, v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t(ch + '.cv.x'), t(ch + '.cv.y'));
  spin(c, f, rows, C.ink); curve(c, f, rows.map(q => [q.r * KLY, q.all]), colB, 2.8); curve(c, f, rows.map(q => [q.r * KLY, q.bar]), C.green, 2.4, [7, 4]);
  legend(c, f, [[C.ink, t(ch + '.cv.m')], [C.green, t(ch + '.cv.b')], [colB, t(ch + '.cv.a')]]);
}

/* ───────── ch2: a galaxy and its halo ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  let q = null, id = 'ngc3198';
  function sync() {
    id = radio('c2g'); const ups = num('c2U'), v = num('c2V'), rc = num('c2C'); q = M.curve(id, ups, v, rc);
    put('#c2Uo', fmt(ups, 2)); put('#c2Vo', u('kms', fmt(v, 0))); put('#c2Co', u('kly', fmt(rc * KLY, 1))); put('#c2M', u('kms', fmt(q.end.v, 0))); put('#c2P', u('kms', fmt(q.end.all, 0)));
    put('#c2I', suns(q.inside)); put('#c2S', suns(q.vis)); put('#c2K', u('x', fmt(q.ratio, 1)));
    say('#c2Say', 'ch2.say.' + (v < 5 ? 'bare' : q.miss < 0.07 * M.D.GAL[id].vflat ? 'good' : 'poor'), { m: fmt(q.miss, q.miss < 10 ? 1 : 0) });
  }
  const S = reg(cv, { draw() { spinChart(cv, id, q.rows, 'ch2', C.gold); } }), go = () => { sync(); S.dirty = true; };
  onIn(['c2U', 'c2V', 'c2C'], go); onRadio('c2g', go); $('#c2Fit').addEventListener('click', () => { const b = M.fitHalo(radio('c2g'), num('c2U')); setv('c2V', b.vinf); setv('c2C', b.rc); go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch3: does the cluster hold ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  let R = null, was = -1, k = 0;
  function sync() {
    const f = num('c3F') / 100, tt = num('c3T'); if (f !== was) { R = M.cluster(f); was = f; } k = Math.min(R.frames.length - 1, Math.round(tt / 0.2)); const g = R.frames[k].half / R.frames[0].half;
    put('#c3Fo', u('pct', fmt(f * 100, 0))); put('#c3To', gy(tt)); put('#c3S', u('kms', fmt(Math.round(R.sigma / 10) * 10, 0))); put('#c3H', u('mly', fmt(R.frames[k].half * KLY, 1))); put('#c3X', u('x', fmt(g, 1)));
    say('#c3Say', 'ch3.say.' + (tt < 1 ? 'zero' : f < 0.5 ? 'fly' : f < 0.65 ? 'edge' : f < 0.9 ? 'swell' : 'hold'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w > 560, s = wide ? Math.min(h - 16, w * 0.46) : Math.min(w, h * 0.56), cx = wide ? s / 2 + 8 : w / 2, cy = wide ? h / 2 : s / 2 + 2, R0 = R.frames[0].half, scale = (s / 2 - 4) / (6 * R0), F = R.frames[k];
      c.save(); c.beginPath(); c.rect(wide ? 0 : 0, 0, wide ? s + 16 : w, wide ? h : s + 4); c.clip();
      F.r.forEach((r, i) => { const a = F.ang[i], [n, inc] = R.tilt[i], x = r * (Math.cos(a) * Math.cos(n) - Math.sin(a) * Math.sin(n) * Math.cos(inc)), y = r * (Math.cos(a) * Math.sin(n) + Math.sin(a) * Math.cos(n) * Math.cos(inc)); dot(c, cx + x * scale, cy + y * scale, 1.8, C.ink); });
      c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.lineWidth = 1.2; c.beginPath(); c.arc(cx, cy, R0 * scale, 0, 7); c.stroke(); c.strokeStyle = C.gold; c.setLineDash([]); c.lineWidth = 1.8; c.beginPath(); c.arc(cx, cy, F.half * scale, 0, 7); c.stroke(); c.restore();
      const L = wide ? s + 60 : 34, top = Math.max(10, R.frames[R.frames.length - 1].half * KLY * 1.12), st = top > 24 ? 10 : top > 12 ? 5 : 2, ys = []; for (let v = 0; v <= top; v += st) ys.push(v);
      const f = frame(w, h, [wide ? 30 : s + 30, 14, 40, L], 0, 10, 0, top); grid(c, f, [0, 5, 10], ys, v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      curve(c, f, R.frames.map(q => [q.t, R0 * KLY]), C.mute, 1.4, [4, 4]); curve(c, f, R.frames.map(q => [q.t, q.half * KLY]), C.gold, 2.6); dot(c, f.X(F.t), f.Y(F.half * KLY), 6, C.gold);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3F', 'c3T'], go); langHooks.push(sync); sync();
})();

/* ───────── ch5: where is the mass ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let S0 = null, W = null, map = null, seed = 9, key = ''; const NX = 44, NY = 24, B = M.lensDist(0.296, 1), K = M.crit(B.l, B.s, B.ls) * Math.PI * 0.01 / 1e12;
  const pm = (k, e) => u('tsun', fmt(k * K, 0) + ' ± ' + fmt(e * K, 0));
  function sync() {
    const w = radio('c5w'), n = num('c5N'), id = [w, n, seed].join(); if (id !== key) { key = id; S0 = M.sky(w, n, seed); W = M.weighSky(S0); map = null; }
    put('#c5No', u('gals', fmt(n, 0))); put('#c5A', pm(W.gal, W.eGal)); put('#c5B', pm(W.gas, W.eGas)); const st = M.STR; put('#c5C', u('tsun', fmt((st.stars[0] + st.stars[1]) / 2 * K, 1) + ' / ' + fmt((st.gas[0] + st.gas[1]) / 2 * K, 1)));
    say('#c5Say', 'ch5.say.' + (n < 800 ? 'noisy' : w));
  }
  const S = reg(cv, {
    draw() {
      if (!map) { map = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) map.push(M.massAt(S0, ((i + 0.5) / NX - 0.5) * M.BUL.w, ((j + 0.5) / NY - 0.5) * M.BUL.h)); }
      const { c, w, h } = fit(cv), k = Math.min(w / M.BUL.w, (h - 26) / M.BUL.h), ox = w / 2, oy = (h - 26) / 2, X = x => ox + x * k, Y = y => oy + y * k, cw = M.BUL.w * k / NX, ch = M.BUL.h * k / NY;
      map.forEach((v, q) => { const a = M.clamp((v - 0.04) / 0.32, 0, 1); if (a > 0) { c.fillStyle = `rgba(70,140,255,${(a * 0.85).toFixed(3)})`; const i = q % NX, j = Math.floor(q / NX), x0 = Math.round(X(-M.BUL.w / 2) + i * cw), y0 = Math.round(Y(-M.BUL.h / 2) + j * ch); c.fillRect(x0, y0, Math.round(X(-M.BUL.w / 2) + (i + 1) * cw) - x0, Math.round(Y(-M.BUL.h / 2) + (j + 1) * ch) - y0); } });
      const cl = M.BUL.clumps; cl.slice(2).forEach(p => { const g = c.createRadialGradient(X(p[1]), Y(p[2]), 0, X(p[1]), Y(p[2]), 0.17 * k); g.addColorStop(0, 'rgba(240,122,109,.62)'); g.addColorStop(1, 'rgba(240,122,109,0)'); c.fillStyle = g; c.beginPath(); c.arc(X(p[1]), Y(p[2]), 0.17 * k, 0, 7); c.fill(); });
      const every = Math.max(1, Math.round(S0.pts.length / 700)); c.strokeStyle = 'rgba(235,232,224,.42)'; c.lineWidth = 1; c.beginPath();
      S0.pts.forEach(([x, y, a, b], i) => { if (i % every || X(x) < 6 || X(x) > w - 6 || Y(y) < 6 || Y(y) > h - 28) return; const e = Math.min(0.6, Math.hypot(a, b)), th = Math.atan2(b, a) / 2, l = 2 + e * 9; c.moveTo(X(x) - Math.cos(th) * l / 2, Y(y) - Math.sin(th) * l / 2); c.lineTo(X(x) + Math.cos(th) * l / 2, Y(y) + Math.sin(th) * l / 2); }); c.stroke();
      const U = M.rng(9); cl.slice(0, 2).forEach((p, j) => { for (let i = 0; i < (j ? 14 : 24); i++) dot(c, X(p[1] + 0.07 * M.gauss(U)), Y(p[2] + 0.07 * M.gauss(U)), 2.4, C.gold); });
      const yT = Math.max(12, Y(-0.33)); label(c, t('ch5.cv.gal'), X(cl[0][1]), yT, C.gold, 'center'); label(c, t('ch5.cv.gal'), X(cl[1][1]), yT, C.gold, 'center'); label(c, t('ch5.cv.gas'), X(0), Y(0.33), C.red, 'center');
      const z = k / KLY; poly(c, [[12, h - 12], [12 + z, h - 12]], C.ink, 2); label(c, t('ch5.cv.scale'), 20 + z, h - 12, C.mute);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5N'], go); onRadio('c5w', go); $('#c5New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: growth ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  let q = null, base = null; const lg = Math.log10, TT = 1e-3;
  function sync() {
    const s = num('c7C') / 100, k = num('c7K'); q = M.grow(s, k); base = M.grow(0, k);
    put('#c7Co', u('pct', fmt(s * 100, 0))); put('#c7Ko', u('x', fmt(k, 1))); put('#c7T', q.hit ? gy(q.hit.t) : t('ch7.none')); put('#c7G', u('x', tell(q.times))); put('#c7D', q.today >= 1 ? u('x', '> 1') : u('pct', fmt(q.today * 100, 0)));
    say('#c7Say', 'ch7.say.' + (!q.hit ? 'never' : q.hit.t <= 1 ? 'ok' : 'late'), { t: q.hit ? yrs(q.hit.t) : '', d: fmt(q.today * 100, 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 42, 48], lg(TT), lg(13.8), -4.3, 1), P = (R, k) => R.rows.filter((_, i) => i % 6 === 0).map(r => [lg(r.t), lg(Math.max(1e-6, Math.abs(r[k])))]);
      grid(c, f, [], [-4, -3, -2, -1, 0, 1], String, v => (v < 0 ? u('pct', String(Number((Math.pow(10, v + 2)).toPrecision(1)))) : u('x', fmt(Math.pow(10, v), 0)))); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      [[1e-3, 't1'], [1e-2, 't2'], [1e-1, 't3'], [1, 't4']].forEach(([x, k]) => { const xx = f.X(lg(x)); c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); label(c, t('ch7.cv.' + k), xx, f.B + 14, C.mute, 'center'); });
      hline(c, f, 0, C.cyan); label(c, t('ch7.cv.line'), f.L + 6, f.Y(0) - 10, C.cyan);
      if (num('c7C') > 0) curve(c, f, P(q, 'c').filter(p => p[1] < 0.6), C.gold, 2.4); curve(c, f, P(base, 'd'), C.red, 2, [6, 4]); curve(c, f, P(q, 'd').filter(p => p[1] < 0.6), C.green, 2.8);
      legend(c, { L: f.L + (f.R - f.L) * 0.3, R: f.R, T: f.B - 66 }, [[C.gold, t('ch7.cv.c')], [C.green, t('ch7.cv.b')], [C.red, t('ch7.cv.n')]]);
      if (q.hit) dot(c, f.X(lg(q.hit.t)), f.Y(0), 6, C.green);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7C', 'c7K'], go); langHooks.push(sync); sync();
})();

/* ───────── ch9: a detector ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  let q = null, line = [], was = 0; const lg = Math.log10, sup = p => String(p).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const sci = x => { const e = Math.floor(lg(x) + 1e-9), m = x / Math.pow(10, e); return fmt(m, 1) + ' × 10' + sup(e); }, cnt = n => (n >= 100 ? fmt(Number(n.toPrecision(2)), 0) : n >= 10 ? fmt(n, 0) : n >= 0.1 ? fmt(n, 1) : '< 0.1');
  function sync() {
    const m = Math.pow(10, num('c9M')), s = Math.pow(10, num('c9S')), e = Math.pow(10, num('c9E')), n = M.events(m, s, e), p = Math.exp(-n), r = M.reach(m, e); q = { m, s, n };
    if (e !== was) { was = e; line = []; for (let x = 0.7; x <= 3.35; x += 0.03) { const y = M.reach(Math.pow(10, x), e); if (isFinite(y)) line.push([x, lg(y)]); } }
    put('#c9Mo', u('gev', fmt(m, m < 10 ? 1 : 0))); put('#c9So', u('cm2', sci(s))); put('#c9Eo', u('ty', fmt(e, e < 10 ? 1 : 0))); put('#c9N', u('n', cnt(n))); put('#c9P', p < 0.001 ? u('pct', '< 0.1') : u('pct', fmt(p * 100, p < 0.1 ? 1 : 0))); put('#c9R', isFinite(r) ? u('cm2', sci(r)) : '—');
    say('#c9Say', 'ch9.say.' + (n >= 5 ? 'seen' : n >= 2.3 ? 'edge' : 'miss'), { n: n >= 2.3 ? cnt(n) : n >= 1 ? '3' : '1', p: fmt(p * 100, p < 0.1 ? 1 : 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 42, 48], 0.9, 3.3, -49, -43.5);
      c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip(); c.fillStyle = 'rgba(233,185,73,.13)'; c.beginPath(); line.forEach((p, i) => (i ? c.lineTo(f.X(p[0]), f.Y(p[1])) : c.moveTo(f.X(p[0]), f.Y(p[1])))); c.lineTo(f.R + 20, f.T - 40); c.lineTo(f.X(line[0][0]), f.T - 40); c.fill(); c.restore();
      grid(c, f, [1, 2, 3], [-49, -48, -47, -46, -45, -44], v => fmt(Math.pow(10, v), 0), v => '10' + sup(v)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y')); curve(c, f, line, C.gold, 2.6);
      const a = [f.X(lg(40)), f.Y(lg(2.2e-48))], b = [f.X(lg(q.m)), f.Y(lg(q.s))]; c.font = FONT;
      const wOut = c.measureText(t('ch9.cv.out')).width, wIn = c.measureText(t('ch9.cv.in')).width;     // both labels keep clear of the dot and the curve
      label(c, t('ch9.cv.out'), f.R - 8, b[0] > f.R - wOut - 18 && b[1] < f.T + 32 ? f.T + 66 : f.T + 14, C.gold, 'right');
      if (!line.some(p => f.X(p[0]) < f.L + wIn + 14 && f.Y(p[1]) > f.B - 26)) label(c, t('ch9.cv.in'), f.L + 8, f.B - 14, C.mute);
      dot(c, a[0], a[1], 5, C.cyan); label(c, t('ch9.cv.lz'), a[0], a[1] + 16, C.cyan, 'center');
      dot(c, b[0], b[1], 7, C.red); const W = c.measureText(t('ch9.cv.you')).width, end = b[0] - 6 + W > f.R; let x = end ? f.R - 4 : b[0] - 6, y = b[1] - 18; if (y < f.T + 32) y = Math.max(b[1] + 18, f.T + 34); y = Math.min(y, f.B - 30); if (Math.abs(y - a[1] - 16) < 16 && Math.abs(b[0] - a[0]) < 150) { y = f.B - 30; x = end ? x : b[0] + 14; } label(c, t('ch9.cv.you'), x, y, C.red, end ? 'right' : 'left');
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9M', 'c9S', 'c9E'], go); langHooks.push(sync); sync();
})();

/* ───────── ch10: the same galaxies with MOND ───────── */
(() => {
  const cv = $('#c10Cv'); if (!cv) return;
  let q = null, id = 'ngc3198';
  function sync() {
    id = radio('c10g'); const ups = num('c10U'), a = num('c10A'); q = M.mond(id, ups, a * 1e-10);
    put('#c10Uo', fmt(ups, 2)); put('#c10Ao', u('a0', fmt(a, 2))); put('#c10M', u('kms', fmt(q.end.v, 0))); put('#c10P', u('kms', fmt(q.end.all, 0))); put('#c10E', u('kms', fmt(q.miss, q.miss < 10 ? 1 : 0))); put('#c10F', a ? u('kms', fmt(q.flat, 0)) : '—');
    say('#c10Say', 'ch10.say.' + (a < 0.03 ? 'newton' : q.miss < 0.1 * M.D.GAL[id].vflat ? 'good' : 'poor'), { m: fmt(q.miss, q.miss < 10 ? 1 : 0) });
  }
  const S = reg(cv, { draw() { spinChart(cv, id, q.rows, 'ch10', C.violet); } }), go = () => { sync(); S.dirty = true; };
  onIn(['c10U', 'c10A'], go); onRadio('c10g', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
