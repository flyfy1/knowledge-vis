/* Is time travel possible: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TimeModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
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

const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const go2 = (S, sync) => () => { sync(); S.dirty = true; };
const seg = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };

const pct = (v, d = 0) => u('pct', fmt(v * 100, d));
const vec = (c, x, y, dx, dy, col, w) => { const a = Math.atan2(dy, dx); seg(c, [x, y], [x + dx, y + dy], col, w); c.fillStyle = col; c.beginPath(); c.moveTo(x + dx + 6 * Math.cos(a), y + dy + 6 * Math.sin(a)); for (const s of [2.6, -2.6]) c.lineTo(x + dx + 6 * Math.cos(a + s), y + dy + 6 * Math.sin(a + s)); c.fill(); };

/* ───────── ch3: once round a circle in Gödel's universe ───────── */
(() => {
  const cone = $('#c3Cone'), cv = $('#c3Cv'), read = () => ({ r: num('c3R'), w: num('c3W') / 100 }), STEPS = 24; let path;
  const step = () => { const P = read(); if (Math.abs(P.w) >= 1) return; const g = M.ring(P.r), h = M.heading(g, P.w), last = path[path.length - 1], k = g.round / STEPS / Math.max(Math.abs(h.dx), 0.2); path.push([last[0] + h.dx * k / g.round, last[1] + h.dt * k]); };
  const start = n => { path = [[0, 0]]; for (let i = 0; i < n; i++) step(); };
  function sync() {
    const P = read(), g = M.ring(P.r), L = M.lap(P.r, P.w), fast = Math.abs(P.w) >= 1, still = Math.abs(P.w) < 0.1;
    put('#c3Ro', fmt(P.r, 2)); put('#c3Wo', pct(P.w)); put('#c3At', fmt(path[path.length - 1][1], 2)); put('#c3Lap', fast || !L ? t('na') : fmt(L.dt, 2)); put('#c3Own', fast || !L ? t('na') : fmt(L.own, 2));
    $('#c3One').disabled = $('#c3Many').disabled = fast;
    putHTML('#c3Say', t('ch3.say.' + (fast ? 'fast' : still ? 'stay' : L.dt < 0 ? 'past' : g.right < 0 ? 'turn' : 'future')));
  }
  const S = reg([cone, cv], {
    draw() {
      const P = read(), g = M.ring(P.r);
      { const { c, w, h } = fit(cone), x = w / 2, y = h * 0.62, s = Math.min(h * 0.46, 100), bad = Math.abs(P.w) >= 1, k = m => s / Math.hypot(1, m);
        seg(c, [16, y], [w - 16, y], C.line, 1, [4, 4]); const a = [x + k(g.right), y - k(g.right) * g.right], b = [x - k(g.left), y - k(g.left) * g.left];
        c.fillStyle = 'rgba(233,185,73,.2)'; c.beginPath(); c.moveTo(x, y); c.lineTo(...a); c.lineTo(...b); c.fill(); seg(c, [x, y], a, C.gold, 2.5); seg(c, [x, y], b, C.gold, 2.5);
        const q = M.heading(g, P.w), n = Math.hypot(q.dx, q.dt) || 1; vec(c, x, y, q.dx / n * s * 0.8, -q.dt / n * s * 0.8, bad ? C.red : C.cyan, 3); dot(c, x, y, 4, C.ink);
        label(c, t('ch3.cv.cone'), 12, 16, C.gold); label(c, t('ch3.cv.pick'), w - 12, 16, bad ? C.red : C.cyan, 'right'); label(c, t('ch3.cv.y') + ' ↑', 12, h - 14, C.mute); }
      { const { c, w, h } = fit(cv), ys = path.map(p => p[1]), lo = Math.min(-3, ...ys) * 1.1, hi = Math.max(3, ...ys) * 1.1, f = frame(w, h, [32, 16, 34, 44], 0, 1, lo, hi), st = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].find(v => (hi - lo) / v <= 7) || 5000, yt = []; for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) yt.push(v);
        grid(c, f, [], yt, String, v => fmt(v, 0)); axes(c, f, '', t('ch3.cv.y')); label(c, t('ch3.cv.x'), f.R, f.B + 18, C.mute, 'right'); seg(c, [f.L, f.Y(0)], [f.R, f.Y(0)], C.mute, 1.5, [5, 5]);
        c.strokeStyle = C.gold; c.lineWidth = 2.5; for (let i = 1; i < path.length; i++) { const [a, ya] = path[i - 1], [b, yb] = path[i], lap = Math.floor((a + b) / 2), X = v => f.X(Math.min(1, Math.max(0, v - lap))); c.beginPath(); c.moveTo(X(a), f.Y(ya)); c.lineTo(X(b), f.Y(yb)); c.stroke(); }
        c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(f.X(0), f.Y(0), 6, 0, 7); c.stroke(); label(c, t('ch3.cv.start'), f.X(0) + 12, f.Y(0) + (path.length > 1 && path[1][1] > 0 ? 14 : -13), C.ink);
        const e = path[path.length - 1], n = path.length, up = n > 1 && e[0] < path[n - 2][0], x = e[0] - Math.floor(e[0]); dot(c, f.X(n > 1 && x < 1e-6 && !up ? 1 : x), f.Y(e[1]), 6, C.gold); }
    }
  });
  const go = go2(S, sync); onIn(['c3R', 'c3W'], () => { start(Math.abs(read().w) >= 1 ? 0 : STEPS); go(); });
  $('#c3One').addEventListener('click', () => { step(); go(); }); $('#c3Many').addEventListener('click', () => { for (let i = 0; i < 12; i++) step(); go(); }); $('#c3Clr').addEventListener('click', () => { start(0); go(); });
  start(STEPS); langHooks.push(sync); sync();
})();

/* ───────── ch4: laps through a wormhole ───────── */
(() => {
  const cv = $('#c4Cv'), read = () => ({ d: num('c4D'), b: num('c4B') / 100, L: num('c4L'), v: num('c4V') / 100 }); let T0, laps;
  const start = () => { T0 = read().L + 4; laps = []; }, y1 = v => fmt(v, 1);
  const top = P => P.L + 4 + 3 * Math.max(0, M.worm(P).cross - M.worm(P).lag);
  function sync() {
    const P = read(), W = M.worm(P), n = laps.length, now = n ? laps[n - 1].back : T0, even = Math.abs(W.gain) < 0.05, vars = { c: y1(W.cross), l: y1(W.lag), g: y1(W.gain), s: y1(T0), n, t: y1(now), f: W.open ? y1(W.firstOut) : '' };
    put('#c4Do', u('ly', fmt(P.d, 1))); put('#c4Bo', pct(P.b)); put('#c4Lo', u('yr', fmt(P.L, 0))); put('#c4Vo', pct(P.v));
    put('#c4Lag', u('yr', y1(W.lag))); put('#c4Cross', u('yr', y1(W.cross))); put('#c4Gain', W.open && !even ? u('yr', y1(W.gain)) : t('na')); put('#c4Now', u('year', y1(now))); put('#c4First', W.open && !even ? u('year', y1(W.firstOut)) : t('na'));
    $('#c4Lap').disabled = n >= 14 || (!W.open && n >= 3);
    putHTML('#c4Say', t('ch4.say.' + (even ? 'even' : !W.open ? 'no' : !n ? 'start' : n > 2 && laps[n - 1].enter - now < W.gain * 0.4 ? 'limit' : 'on'), vars));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), W = M.worm(P), hi = Math.max(top(P), ...laps.map(l => l.back)) + 1, xm = P.d + P.b * P.L / 2, f = frame(w, h, [36, 18, 44, 44], 0, xm * 1.08, 0, hi), st = hi > 30 ? 10 : hi > 14 ? 5 : 2, yt = []; for (let v = 0; v <= hi; v += st) yt.push(v);
      grid(c, f, ticks5(xm), yt, v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch4.cv.x'), '');
      label(c, t('ch4.cv.a'), f.L, 16, C.cyan); label(c, t('ch4.cv.b'), f.R, 16, C.violet, 'right');
      seg(c, [f.X(0), f.Y(0)], [f.X(0), f.T], C.cyan, 3); curve(c, f, [[P.d, 0], [xm, P.L / 2], [P.d, P.L], [P.d, hi]], C.violet, 3);
      if (W.open && W.gain > 0.05) { seg(c, [f.L, f.Y(W.firstOut)], [f.R, f.Y(W.firstOut)], C.red, 1.5, [6, 4]);  }
      let T = T0; dot(c, f.X(M.mouthB(P, T).x), f.Y(T), 5, C.ink);
      if (W.open && W.gain > 0.05) { const m = t('ch4.cv.lim'), y = f.Y(W.firstOut) + 13; c.fillStyle = C.bg; c.fillRect(f.L + 5, y - 8, c.measureText(m).width + 6, 16); label(c, m, f.L + 8, y, C.red); }
      laps.forEach((l, i) => { const last = i === laps.length - 1; c.globalAlpha = last ? 1 : 0.55; seg(c, [f.X(M.mouthB(P, l.enter).x), f.Y(l.enter)], [f.X(0), f.Y(l.out)], C.ink, 1.3, [3, 4]); seg(c, [f.X(0), f.Y(l.out)], [f.X(M.mouthB(P, l.back).x), f.Y(l.back)], C.gold, 2.5); dot(c, f.X(0), f.Y(l.out), 3.5, C.gold); dot(c, f.X(M.mouthB(P, l.back).x), f.Y(l.back), last ? 6 : 3.5, C.gold); c.globalAlpha = 1; T = l.back; });
    }
  });
  function ticks5(m) { const s = [1, 2, 5].find(k => m / k <= 6) || 5, o = []; for (let v = 0; v <= m * 1.08; v += s) o.push(v); return o; }
  const go = go2(S, sync); onIn(['c4D', 'c4B', 'c4L', 'c4V'], () => { start(); go(); });
  $('#c4Lap').addEventListener('click', () => { laps.push(M.wormLap(read(), laps.length ? laps[laps.length - 1].back : T0)); go(); }); $('#c4Clr').addEventListener('click', () => { start(); go(); });
  start(); langHooks.push(sync); sync();
})();

/* ───────── ch7: a film that photographs itself ───────── */
(() => {
  const cv = $('#c7Cv'), read = () => ({ rule: radio('c7r'), k: num('c7K'), c: num('c7C') / 100, x: num('c7X') / 100 }); let range = null, x = null;
  const at = () => (x == null ? read().x : x), F = (P, v) => M.FILMS[P.rule](v, P.k, P.c);
  function sync() {
    const P = read(), v = at(), y = F(P, v), all = M.fixed(P.rule, P.k, P.c), miss = Math.abs(y - v), hit = miss < 0.01;
    put('#c7Xo', pct(v, x == null ? 0 : 1)); put('#c7Co', pct(P.c)); put('#c7Ko', fmt(P.k, 0)); put('#c7Out', pct(v, 1)); put('#c7In', pct(y, 1)); put('#c7Miss', pct(miss, 1)); put('#c7N', fmt(all.length, 0));
    const snap = P.rule === 'snap'; $('#c7K').disabled = snap; $('#c7Kl').classList.toggle('off', snap); $('#c7Half').disabled = snap || (range && range[1] - range[0] < 1e-3);
    putHTML('#c7Say', t('ch7.say.' + (hit ? 'hit' : 'off'), { a: pct(v, 1), b: pct(y, 1) }) + ' ' + t('ch7.say.' + (!all.length ? 'none' : all.length === 1 ? 'one' : 'many'), { n: all.length }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), side = Math.min(h - 84, w - 70), L = Math.max(50, (w - side) / 2), f = frame(w, h, [30, w - L - side, h - 30 - side, L], 0, 1, 0, 1), q = [0, 0.5, 1];
      grid(c, f, q, q, v => fmt(v * 100, 0) + '%', v => fmt(v * 100, 0) + '%'); label(c, t('ch7.cv.x'), f.L + side / 2, f.B + 34, C.mute, 'center'); label(c, t('ch7.cv.y'), Math.max(8, f.L - 40), 14, C.mute);
      if (range) { c.fillStyle = 'rgba(99,199,230,.14)'; c.fillRect(f.X(range[0]), f.T, Math.max(2, f.X(range[1]) - f.X(range[0])), side); }
      seg(c, [f.X(0), f.Y(0)], [f.X(1), f.Y(1)], C.mute, 1.5, [5, 5]);
      if (P.rule === 'snap') { seg(c, [f.X(0), f.Y(1)], [f.X(P.c), f.Y(1)], C.gold, 3); seg(c, [f.X(P.c), f.Y(0)], [f.X(1), f.Y(0)], C.gold, 3); } else { const o = []; for (let i = 0; i <= 200; i++) o.push([i / 200, F(P, i / 200)]); curve(c, f, o, C.gold, 3); }
      for (const v of M.fixed(P.rule, P.k, P.c)) { c.strokeStyle = C.green; c.lineWidth = 2.5; c.beginPath(); c.arc(f.X(v), f.Y(v), 8, 0, 7); c.stroke(); }
      const v = at(), y = F(P, v); seg(c, [f.X(v), f.Y(v)], [f.X(v), f.Y(y)], C.red, 2); dot(c, f.X(v), f.Y(y), 6, C.ink);
      /* the two pictures, side by side, when there is room */
      const s = 40; if (w - f.R > 150) [[v, 'out', 0], [y, 'in', 1]].forEach(([b, k, i]) => { const g = Math.round(b * 235 + 10), X = f.R + 60, Y = f.T + 30 + i * 100; label(c, t('ch7.read.' + k), X, Y - 12, C.mute); c.fillStyle = `rgb(${g},${g},${g})`; c.fillRect(X, Y, s, s); c.strokeStyle = C.mute; c.lineWidth = 1; c.strokeRect(X, Y, s, s); });
    }
  });
  const go = go2(S, sync), reset = () => { range = null; x = null; }; onRadio('c7r', () => { reset(); go(); }); onIn(['c7K', 'c7C', 'c7X'], () => { reset(); go(); });
  $('#c7Half').addEventListener('click', () => { const P = read(); range = M.halve(P.rule, P.k, P.c, range || [0, 1]); x = (range[0] + range[1]) / 2; go(); });
  $('#c7Clr').addEventListener('click', () => { reset(); go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: a ball that hits its later self ───────── */
(() => {
  const cv = $('#c7bCv'), read = () => ({ y: num('c7bY') / 10, back: num('c7bB'), t: num('c7bT') / 10 }); let i = 0, H, key = '';
  const get = () => { const P = read(), k = P.y + '|' + P.back; if (k !== key) { key = k; H = M.histories(P.y, P.back); i = 0; } return P; };
  const s1 = v => u('sec', fmt(v, 1));
  function sync() {
    const P = get(), n = H.all.length, h = H.all[i], kind = H.plain.kind;
    put('#c7bTo', s1(P.t)); put('#c7bYo', fmt(P.y, 1)); put('#c7bBo', s1(P.back)); put('#c7bN', fmt(n, 0)); put('#c7bI', n ? t('u.of', { k: i + 1, n }) : t('na'));
    put('#c7bH', h && h.kind === 'knock' ? s1(h.t1) : t('na')); put('#c7bP', h && h.te != null ? s1(h.te) + ' → ' + s1(h.T) : t('na')); $('#c7bNext').disabled = n < 2;
    const extra = kind === 'clash' ? '' : ' ' + (n > 1 ? t('ch7.b.say.more', { n: n - 1 }) : t('ch7.b.say.only'));
    putHTML('#c7bSay', t('ch7.b.say.' + (kind === 'clash' && !n ? 'clash0' : kind), { n }) + extra);
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = get(), q = H.all[i], N = H.plain;
      let x = 10, ly = 12; [[C.gold, 'young'], [C.cyan, 'old']].concat(N.kind === 'clash' ? [[C.red, 'naive']] : []).forEach(([col, k]) => { const m = t('ch7.b.cv.' + k); if (x + 16 + c.measureText(m).width > w - 4) { x = 10; ly += 18; } if (k === 'naive') seg(c, [x, ly], [x + 12, ly], col, 2, [4, 3]); else dot(c, x + 5, ly, 5, col); label(c, m, x + 16, ly, C.mute); x += c.measureText(m).width + 26; });
      const x0 = -0.5, x1 = 10, y0 = -5, y1 = 2.4, s = Math.min((w - 12) / (x1 - x0), (h - ly - 22) / (y1 - y0)), ox = (w - s * (x1 - x0)) / 2, oy = ly + 14, X = p => ox + (p[0] - x0) * s, Y = p => oy + (y1 - p[1]) * s, at = p => [X(p), Y(p)], R = Math.max(3, M.TABLE.rb * s), Tb = M.TABLE;
      const door = (p, a, col, name, above) => { const e = [-Math.sin(a) * Tb.w, Math.cos(a) * Tb.w]; seg(c, at([p[0] - e[0], p[1] - e[1]]), at([p[0] + e[0], p[1] + e[1]]), col, 4); label(c, name, X(p) + (above ? 0 : 12), above ? Y([0, p[1] + Tb.w]) - 10 : Y(p) + 20, col, above ? 'center' : 'left'); };
      door(Tb.A, 0, C.violet, t('ch7.b.cv.in'), true); door(Tb.B, Tb.turn, C.violet, t('ch7.b.cv.out'), false);
      c.save(); c.beginPath(); c.rect(0, ly + 12, w, h - ly - 12); c.clip(); const far = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
      if (N.kind === 'clash') { seg(c, at(N.s), at(N.e), C.red, 1.5, [4, 5]); seg(c, at(N.o), at(far(N.o, N.ov, 9)), C.red, 1.5, [4, 5]); }
      if (q) {
        if (q.kind === 'knock') { seg(c, at(q.s), at(q.p1), C.gold, 2); seg(c, at(q.p1), at(q.e), C.gold, 2); seg(c, at(q.o), at(q.o1), C.cyan, 2); seg(c, at(q.o1), at(far(q.o1, q.v3, 14)), C.cyan, 2); }
        else { seg(c, at(q.s), at(q.te != null ? q.e : far(q.s, Tb.v, 14)), C.gold, 2); if (q.te != null) seg(c, at(q.o), at(far(q.o, q.ov, 14)), C.cyan, 2); }
        const a = M.young(q, P.t), b = M.old(q, P.t); if (a) dot(c, X(a), Y(a), R, C.gold); if (b) dot(c, X(b), Y(b), R, C.cyan);
      }
      c.restore(); 
    }
  });
  const go = go2(S, sync); onIn(['c7bT', 'c7bY', 'c7bB'], go); $('#c7bNext').addEventListener('click', () => { i = (i + 1) % H.all.length; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch8: the grandfather switch ───────── */
(() => {
  const cv = $('#c8Cv'), N = 200, read = () => ({ rule: radio('c8r'), q: num('c8Q') / 100, p: num('c8P') / 100 }); let exact = null;
  const share = P => (exact == null ? P.p : exact);
  function sync() {
    const P = read(), many = P.rule === 'worlds', p = share(P), d = M.leave(p, P.q), s = M.sieve(P.q, N, 5), same = Math.abs(p - d) < 0.0051;
    put('#c8Qo', pct(P.q)); put('#c8Po', pct(p)); $('#c8P').disabled = !many; $('#c8Pl').classList.toggle('off', !many); $('#c8Bal').disabled = !many;
    put('#c8A', many ? pct(p) : t('na')); put('#c8D', many ? pct(d) : t('na')); put('#c8K', many ? pct(p * P.q) : t('na')); put('#c8S', P.rule === 'sieve' ? t('u.of', { k: s.kept, n: N }) : t('na'));
    const k = P.rule === 'one' ? (P.q === 1 ? 'one0' : 'one1') : P.rule === 'sieve' ? (s.kept ? 'sieve' : 'none') : !same ? 'off' : P.q === 0 ? 'miss' : 'same';
    putHTML('#c8Say', t('ch8.say.' + k, { a: pct(p), b: pct(d), k: P.rule === 'sieve' ? s.kept : pct(p * P.q) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read();
      if (P.rule === 'one') { [['hit', P.q > 0, false], ['miss', P.q < 1, true], ['none', true, false]].forEach(([k, live, ok], i) => { const H = (h - 32) / 3, y = 8 + i * (H + 8), col = !live ? C.dimfill : ok ? C.green : C.red; c.fillStyle = '#171c27'; c.fillRect(8, y, w - 16, H); c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(8, y, w - 16, H); label(c, t('ch8.cv.' + k), 20, y + H * 0.33, live ? C.ink : C.mute); label(c, t('ch8.cv.' + (!live ? 'zero' : ok ? 'ok' : 'bad')), 20, y + H * 0.7, live ? col : C.mute); }); return; }
      if (P.rule === 'sieve') { const s = M.sieve(P.q, N, 5), cols = w < 420 ? 20 : 25, rows = N / cols, dx = (w - 20) / cols, dy = (h - 42) / rows, r = Math.min(dx, dy) * 0.34; s.hit.forEach((hit, i) => { const x = 10 + dx * (i % cols + 0.5), y = 36 + dy * (Math.floor(i / cols) + 0.5); if (hit) { c.strokeStyle = '#6d768a'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } else dot(c, x, y, r, C.green); });
        dot(c, 17, 16, 5, C.green); label(c, t('ch8.cv.kept'), 28, 16, C.mute); const x = 28 + c.measureText(t('ch8.cv.kept')).width + 24; c.strokeStyle = '#8a92a3'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, 16, 5, 0, 7); c.stroke(); label(c, t('ch8.cv.drop'), x + 11, 16, C.mute); return; }
      const p = share(P), d = M.leave(p, P.q), wide = (w - 48) / 2; [['arr', p, C.violet, 0], ['dep', d, C.cyan, 1]].forEach(([k, v, col, i]) => { const x0 = 14 + i * (wide + 20), s = Math.min(wide, h - 62) / 10, ox = x0 + (wide - 10 * s) / 2; label(c, t('ch8.cv.' + k), x0 + wide / 2, 16, col, 'center'); for (let j = 0; j < 100; j++) { c.fillStyle = j < Math.round(v * 100) ? col : '#232a38'; c.fillRect(ox + (j % 10) * s + 1, 32 + Math.floor(j / 10) * s + 1, s - 2, s - 2); } label(c, pct(v), x0 + wide / 2, 32 + 10 * s + 15, col, 'center'); });
    }
  });
  const go = go2(S, sync); onRadio('c8r', go); onIn(['c8Q', 'c8P'], () => { exact = null; go(); }); $('#c8Bal').addEventListener('click', () => { exact = M.balance(read().q); setv('c8P', Math.round(exact * 100)); go(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
