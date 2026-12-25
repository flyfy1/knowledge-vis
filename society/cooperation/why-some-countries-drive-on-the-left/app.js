/* Why some countries drive on the left: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SideModels;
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

const pct = v => u('pct', fmt(v * 100, 0));
const square = (c, x, y, col) => { c.fillStyle = col; c.fillRect(x, y - 5, 10, 10); };
/* legend that wraps inside the canvas */
function legend(c, w, y, items) { let x = 12; for (const [col, s] of items) { const mw = c.measureText(s).width; if (x > 12 && x + 16 + mw > w - 6) { x = 12; y += 20; } square(c, x, y, col); label(c, s, x + 16, y, C.mute); x += mw + 34; } return y; }

/* ───────── ch4: sixty people in a corridor ───────── */
(() => {
  const cv = $('#c4Cv'), MEM = [1, 3, 5, 7], cache = {}; let seed = 1, R = null, key = '';
  const read = () => ({ s: num('c4S') / 100, m: MEM[num('c4M')], e: num('c4E') / 100 });
  function sync() {
    const { s, m, e } = read(), k = [s, m, e].join('/'); if (k + seed !== key) { key = k + seed; R = M.corridor(s, m, e, seed); }
    const o = cache[k] || (cache[k] = M.crowds(s, m, e)), end = M.outcome(R);
    put('#c4So', pct(s)); put('#c4Mo', String(m)); put('#c4Eo', pct(e)); put('#c4A', t('ch4.of', { v: R.bumps[0] })); put('#c4B', t('ch4.of', { v: R.bumps[M.ROUNDS - 1] })); put('#c4C', t('ch4.end.' + end)); put('#c4D', [o.left, o.right, o.none].join(' / '));
    putHTML('#c4Say', t('ch4.say.' + end) + ' ' + t('ch4.say.split', { l: o.left, r: o.right, n: o.none }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), y = legend(c, w, 14, [[C.gold, t('ch4.cv.l')], [C.cyan, t('ch4.cv.r')]]) + 18, B = h - 38, L = 12, dx = (w - 24) / M.ROUNDS, dy = (B - y) / M.WALKERS;
      R.sides.forEach((s, i) => s.forEach((v, j) => { c.fillStyle = v ? C.gold : C.cyan; c.fillRect(L + i * dx, y + j * dy, Math.max(1, dx - 0.7), Math.max(1, dy - 0.7)); }));
      [1, 20, 40, 60].forEach(q => label(c, String(q), L + (q - 0.5) * dx, B + 12, C.mute, q === 1 ? 'left' : q === 60 ? 'right' : 'center')); label(c, t('ch4.cv.x'), w - 12, B + 28, C.mute, 'right');
    }
  });
  const go = go2(S, sync); onIn(['c4S', 'c4M', 'c4E'], go); $('#c4New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: when to change ───────── */
(() => {
  const cv = $('#c5Cv'), P = () => [num('c5L'), num('c5H') / 100, num('c5G') / 100, num('c5R') / 100];
  function sync() {
    const p = P(), b = M.best(...p), k = b.T === 0 ? 'now' : b.T === M.YEARS ? 'never' : 'wait';
    put('#c5Lo', fmt(p[0], 1)); put('#c5Ho', pct(p[1])); put('#c5Go', pct(p[2])); put('#c5Ro', pct(p[3]));
    put('#c5A', t('ch5.t.' + k, { v: b.T })); put('#c5B', fmt(b.cost, 0)); put('#c5C', '100'); put('#c5D', fmt(M.plan(M.YEARS, ...p), 0)); putHTML('#c5Say', t('ch5.say.' + k, { v: b.T }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p = P(), b = M.best(...p), pts = Array.from({ length: M.YEARS }, (x, T) => [T, M.plan(T, ...p)]), nv = M.plan(M.YEARS, ...p), hi = Math.max(nv, ...pts.map(q => q[1])), top = [150, 200, 300].find(x => x >= hi * 1.03) || 400;
      const y = legend(c, w, 14, [[C.gold, t('ch5.cv.plan')], [C.violet, t('ch5.cv.never')]]), f = frame(w, h, [y + 44, 18, 44, 44], 0, M.YEARS, 0, top);
      grid(c, f, [0, 10, 20, 30, 40], [0, top / 2, top], q => String(q), q => fmt(q, 0)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      curve(c, f, [[0, nv], [M.YEARS, nv]], C.violet, 2, [7, 6]); curve(c, f, pts, C.gold, 3); dot(c, f.X(b.T), f.Y(b.cost), 6, C.ink);
    }
  });
  onIn(['c5L', 'c5H', 'c5G', 'c5R'], go2(S, sync)); langHooks.push(sync); sync();
})();

/* ───────── ch6: Sweden, deaths and a dashed line of your own ───────── */
(() => {
  const cv = $('#c6Cv'), read = () => ({ who: radio('c6w'), how: radio('c6h'), k: num('c6K') });
  const word = g => { const v = Math.round(g * 100); return v === 0 ? t('ch6.same') : t(v > 0 ? 'ch6.more' : 'ch6.less', { v: Math.abs(v) }); };
  function sync() {
    const { who, how, k } = read(), g = [1967, 1968, 1969, 1970].map(y => M.gap(who, k, how, y)), all = g.every(x => Math.round(x * 100) < 0);
    put('#c6Ko', u('yr', k)); ['A', 'B', 'C', 'D'].forEach((x, i) => put('#c6' + x, word(g[i])));
    putHTML('#c6Say', t('ch6.say.' + (all ? 'less' : 'mixed'), { a: word(g[0]), b: fmt(Math.abs(g[2]) * 100, 0), d: word(g[3]) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { who, how, k } = read(), d = M.SWEDEN[who], ex = Array.from({ length: k + 4 }, (x, i) => [1967 - k + i, M.expect(who, k, how, 1967 - k + i)]), hi = Math.max(...d, ...ex.map(p => p[1])), top = [400, 800, 1000, 1600, 2000].find(x => x >= hi * 1.02) || 2400;
      const y = legend(c, w, 14, [[C.gold, t('ch6.cv.real')], [C.mute, t('ch6.cv.exp')]]), f = frame(w, h, [y + 44, 18, 30, 48], 1960, 1979, 0, top), x = f.X(1967);
      grid(c, f, [1960, 1965, 1970, 1975], [0, top / 4, top / 2, top * 3 / 4, top], q => String(q), q => fmt(q, 0)); axes(c, f, '', t('ch6.cv.y'));
      seg(c, [x, f.T], [x, f.B], C.cyan, 1.5, [4, 4]); label(c, t('ch6.cv.h'), x + 6, f.B - 12, C.cyan);
      curve(c, f, d.map((v, i) => [1960 + i, v]), C.gold, 3); curve(c, f, ex, C.mute, 2.5, [7, 5]); d.forEach((v, i) => dot(c, f.X(1960 + i), f.Y(v), i >= 7 && i <= 10 ? 5 : 2.5, C.gold));
    }
  });
  const go = go2(S, sync); onIn(['c6K'], go); onRadio('c6w', go); onRadio('c6h', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: two countries, one border ───────── */
(() => {
  const cv = $('#c8Cv'), SIZE = [1, 2, 3, 5, 10], read = () => ({ o: num('c8O') / 100, s: SIZE[num('c8S')], p: num('c8P') / 100 });
  function sync() {
    const { o, s, p } = read(), f = M.abroad(s, o).a, x = M.tip(f), met = (1 - f) * p + f, tie = Math.abs(met - 0.5) < 1e-9, end = M.border(s, o, p).pop().a;
    const k = tie ? 'tie' : f > 0.5 ? 'self' : p === 0 ? 'stay' : met > 0.5 ? 'moved' : 'back';
    put('#c8Oo', pct(o)); put('#c8So', u('x', s)); put('#c8Po', pct(p)); put('#c8A', u('pct', fmt(f * 100, 1))); put('#c8B', f > 0.5 + 1e-9 ? t('ch8.self') : x < 1e-9 ? t('ch8.any') : u('pct', fmt(x * 100, 1))); put('#c8C', pct(p)); put('#c8D', pct(end)); putHTML('#c8Say', t('ch8.say.' + k));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { o, s, p } = read(), run = M.border(s, o, p), N = 20, bh = 104, g = 14 + o * -8, wa = Math.max(74, (w - 24 - g) / (1 + s)), wb = w - 24 - g - wa, r = 3.2;
      const block = (x, ww, n, right) => { const cols = Math.max(1, Math.floor((ww - 8) / 11)), rows = Math.ceil(n / cols), sy = Math.min(11, 78 / rows); c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(x, 28, ww, bh - 14); for (let i = 0; i < n; i++) dot(c, x + 9 + (i % cols) * 11, 38 + Math.floor(i / cols) * sy, r, i < right ? C.cyan : C.gold); };
      block(12, wa, N, Math.round(p * N)); block(12 + wa + g, wb, N * s, N * s); label(c, t('ch8.cv.a'), 12, 14, C.gold); label(c, t('ch8.cv.b'), w - 12, 14, C.cyan, 'right');
      const f = frame(w, h, [bh + 52, 18, 42, 48], 0, 30, 0, 1); grid(c, f, [0, 10, 20, 30], [0, 0.5, 1], q => String(q), q => fmt(q * 100, 0) + '%'); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y')); curve(c, f, run.map((q, i) => [i, q.a]), C.cyan, 3); dot(c, f.X(0), f.Y(p), 5, C.cyan);
    }
  });
  onIn(['c8O', 'c8S', 'c8P'], go2(S, sync)); langHooks.push(sync); sync();
})();

/* ───────── ch9: which seat can see? ───────── */
(() => {
  const cv = $('#c9Cv'), read = () => ({ road: radio('c9r'), seat: radio('c9s'), d: num('c9D') }), mt = v => u('m', fmt(v, 0));
  function sync() {
    const { road, seat, d } = read(), match = road !== seat, v = M.view(d, match), z = M.view(d, !match);
    put('#c9Do', mt(d)); put('#c9A', mt(v.seen)); put('#c9B', u('m', fmt(v.move, 2))); put('#c9C', t('ch9.c.' + (match ? 'mid' : 'edge'))); put('#c9E', t('ch9.c.same')); putHTML('#c9Say', t('ch9.say.' + (match ? 'match' : 'miss'), { a: mt(v.seen), b: mt(z.seen) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { road, seat, d } = read(), v = M.view(d, road !== seat), sg = road === 'r' ? -1 : 1, k = Math.min(30, (w - 104) / 7), cx = w / 2 + 14, X = q => cx + sg * q * k, B = h - 44, Y = m => B - (B - 12) * m / 160, H = M.ROAD.lane;
      const box = (q, half, y0, y1, col) => { const a = X(q - half), b = X(q + half); c.fillStyle = col; c.fillRect(Math.min(a, b), Y(y1), Math.abs(b - a), Y(y0) - Y(y1)); };
      box(0, H, -20, 160, '#1a1f2b'); c.save(); c.beginPath(); c.rect(X(0) - H * k, Y(160), 2 * H * k, B - Y(160)); c.clip();
      const at = m => v.eye + (v.corner - v.eye) * m / d, end = d * (H - v.eye) / (v.corner - v.eye); c.fillStyle = 'rgba(240,122,109,.24)'; c.beginPath(); c.moveTo(X(v.corner), Y(d)); c.lineTo(X(at(end)), Y(end)); c.lineTo(X(H), Y(400)); c.lineTo(X(v.corner), Y(400)); c.closePath(); c.fill(); c.restore();
      seg(c, [X(0), Y(160)], [X(0), Y(-20)], C.mute, 1.5, [10, 9]); for (const q of [-H, H]) seg(c, [X(q), Y(160)], [X(q), Y(-20)], C.line, 2);
      for (const m of [0, 50, 100, 150]) label(c, mt(m), 6, Y(m), C.mute);
      box(-H / 2, M.ROAD.lorry / 2, d, d + 14, C.dimfill); box(-H / 2, 0.9, -8, 4, C.ink); box(H / 2, 0.9, v.seen, v.seen + 9, C.cyan);
      seg(c, [X(v.eye), Y(0)], [X(v.far), Y(v.seen)], C.gold, 2); dot(c, X(v.eye), Y(0), 5, C.red);
      label(c, t('ch9.cv.lorry'), X(-H / 2), Y(d + 14) - 11, C.ink, 'center'); label(c, t('ch9.cv.me'), X(-H / 2), Y(-8) + 11, C.ink, 'center'); label(c, t('ch9.cv.on'), X(H / 2), Y(v.seen + 9) - 11, C.cyan, 'center');
    }
  });
  const go = go2(S, sync); onIn(['c9D'], go); onRadio('c9r', go); onRadio('c9s', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
