/* How canal locks work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.LockModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const F = { gold: '#6d5a2b', cyan: '#2c5666', green: '#335a48', violet: '#4d4570', red: '#6b3d3a', dim: '#262d3b' };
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
function loop() {
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cvs.forEach(cv => { if (cv.__vis) cv.dataset.drawn = String(1 + Number(cv.dataset.drawn || 0)); }); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const poly = (c, P, fill, stroke, w) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 1; c.lineJoin = 'round'; c.stroke(); } };
const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const m = (x, d = 0) => u('m', fmt(x, d)), tn = x => u('t', fmt(Math.abs(x) >= 1000 ? Math.round(x / 10) * 10 : x)), pct = x => u('pct', fmt(100 * x)), times = x => u('x', fmt(x, 1));
const mins = s => (s < 100 ? u('sec', fmt(s)) : u('min', fmt(s / 60, 1)));
const label = (c, s, x, y, col, al) => { c.fillStyle = col || C.mute; c.textAlign = al || 'start'; c.fillText(s, x, y); c.textAlign = 'start'; };
const box = (c, x, y, w, h, fill, stroke, lw) => poly(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, stroke, lw);
const arrow = (c, a, b, col, w = 2) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, p = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = Math.min(9, l * 0.6), e = [b[0] - k * p[0], b[1] - k * p[1]]; seg2(c, a, e, col, w); poly(c, [b, [e[0] - k * 0.55 * p[1], e[1] + k * 0.55 * p[0]], [e[0] + k * 0.55 * p[1], e[1] - k * 0.55 * p[0]]], col); };

/* ───────── ch1: one chamber ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return; const get = () => M.chamber(num('c1H'), num('c1P') / 100, Number(radio('c1s')));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = get(), H = num('c1H'), k = (h - 74) / 16, bed = h - 14, a = w * 0.27, b = w * 0.73, Y = d => bed - k * d, low = M.ONE.low;
    box(c, 0, Y(low), a, k * low, F.cyan); box(c, a, Y(q.deep), b - a, k * q.deep, F.cyan); box(c, b, Y(H + low), w - b, k * low, F.cyan);
    box(c, b, Y(H), w - b, k * H + 14, F.dim, C.dimfill, 1); box(c, 0, bed, w, 14, F.dim);
    [[0, a, low], [a, b, q.deep], [b, w, H + low]].forEach(([x, z, d]) => seg2(c, [x, Y(d)], [z, Y(d)], C.cyan, 2));
    const D = Number(radio('c1s')); if (D) { const sw = (b - a) * M.ONE.shipL / M.ONE.L, x = (a + b - sw) / 2, y = Y(q.deep - q.draught), t = Y(q.deep - q.draught + 4.2); poly(c, [[x + 8, y], [x + sw - 14, y], [x + sw, t], [x, t]], '#565d70', C.ink, 1.5); box(c, x + 8, t - 1.6 * k, sw * 0.14, 1.6 * k, C.ink); seg2(c, [x + 3, Y(q.deep)], [x + sw - 5, Y(q.deep)], C.gold, 2); }
    const gate = (x, foot, free) => seg2(c, [x, Y(foot)], [x, free ? Y(foot + 0.8) : Y(H + low) - 8], free ? C.green : C.gold, 6); gate(a, 0, q.state === 'low'); gate(b, H, q.state === 'high');
    label(c, t('ch1.cv.low'), 4, Y(low) - 14, C.cyan); label(c, t('ch1.cv.high'), w - 4, Y(H + low) - 18, C.cyan, 'end');
  } });
  function sync() {
    const q = get(), D = Number(radio('c1s')); put('#c1Ho', m(num('c1H'))); put('#c1Po', m(q.rise, 1)); put('#c1D', D ? m(q.draught, 1) : t('ch1.none')); put('#c1T', u('m3', fmt(q.through))); put('#c1G', tn(q.lower)); put('#c1U', tn(q.upper)); putHTML('#c1Say', t('ch1.say.' + q.state)); S.dirty = true;
  }
  ['c1H', 'c1P'].forEach(i => $('#' + i).addEventListener('input', sync)); onRadio('c1s', sync); langHooks.push(sync); sync();
})();

/* ───────── ch4: two leaves, from above ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return; const get = () => M.mitre(num('c4A'), num('c4H'), radio('c4r') === 'up');
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = get(), up = radio('c4r') === 'up', a = num('c4A') * Math.PI / 180, B = Math.min(w * 0.56, h * 0.95), x0 = (w - B) / 2, x1 = x0 + B, y0 = h * 0.56, s = up ? -1 : 1, open = q.state === 'wrong', cx = w / 2;
    box(c, x0, 0, B, h, open ? F.cyan : '#1d3a45'); if (!open) poly(c, [[x0, 0], [x1, 0], [x1, y0], [cx, y0 + s * B / 2 * Math.tan(a)], [x0, y0]], F.cyan);
    box(c, 0, 0, x0, h, F.dim, C.dimfill, 1); box(c, x1, 0, w - x1, h, F.dim, C.dimfill, 1);
    const L = B / 2 / Math.cos(a), turn = open ? a + 0.7 : a, tip = [x0 + L * Math.cos(turn), y0 + s * L * Math.sin(turn)], tip2 = [x1 - L * Math.cos(turn), tip[1]];
    seg2(c, [x0, y0], tip, C.gold, 9); seg2(c, [x1, y0], tip2, C.gold, 9); dot(c, x0, y0, 7, C.ink); dot(c, x1, y0, 7, C.ink);
    const len = q.state === 'level' ? 0 : 14 + 34 * num('c4H') / 15;
    if (len) for (const f of open ? [0.5] : [0.14, 0.32, 0.68, 0.86]) { const x = x0 + B * f, y = open ? y0 + 20 : y0 + s * (B / 2 - Math.abs(x - cx)) * Math.tan(a) - 8; arrow(c, [x, y - len], [x, y], C.cyan, 3); }
    if (len && !open) { const r = Math.min(B * 0.3, 10 + 14 * q.thrust / q.all), y = tip[1] + 16 + (r + 4) * Math.tan(a); arrow(c, [cx - 4 - r, y], [cx - 4, y], C.red, 4); arrow(c, [cx + 4 + r, y], [cx + 4, y], C.red, 4); arrow(c, [x0 - 6, y0], [x0 - 6 - Math.min(r, x0 - 14), y0 + 8], C.red, 4); arrow(c, [x1 + 6, y0], [x1 + 6 + Math.min(r, x0 - 14), y0 + 8], C.red, 4); }
    label(c, t('ch4.cv.high'), cx, 13, C.ink, 'center'); label(c, t('ch4.cv.low'), cx, h - 13, C.ink, 'center');
  } });
  function sync() {
    const q = get(), bad = q.state === 'wrong', none = t('ch4.none'); put('#c4Ao', u('deg', num('c4A'))); put('#c4Ho', m(num('c4H'))); put('#c4W', tn(q.all)); put('#c4N', bad ? none : tn(q.thrust)); put('#c4B', bad ? none : pct(q.bend)); put('#c4L', m(q.leaf, 1));
    putHTML('#c4Say', t('ch4.say.' + q.state, { x: times(q.all ? q.thrust / q.all : 0) })); S.dirty = true;
  }
  ['c4A', 'c4H'].forEach(i => $('#' + i).addEventListener('input', sync)); onRadio('c4r', sync); langHooks.push(sync); sync();
})();

/* ───────── ch5: the level against time ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; const get = () => M.fill(num('c5H'), num('c5V'), 60 * num('c5O'));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = get(), H = num('c5H'), x0 = 14, x1 = w - 14, y0 = h - 34, y1 = 42, span = Math.max(20, Math.ceil(q.T / 600) * 10) * 60, X = s => x0 + (x1 - x0) * s / span, Y = r => y0 - (y0 - y1) * r / H;
    for (let i = 5; i * 60 < span; i += 5) seg2(c, [X(i * 60), y1], [X(i * 60), y0], C.grid, 1); seg2(c, [x0, y0], [x1, y0], C.mute, 1.5); seg2(c, [x0, Y(H)], [x1, Y(H)], C.cyan, 1.5, [5, 5]);
    const line = (a, b, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= 120; i++) { const s = a + (b - a) * i / 120; c[i ? 'lineTo' : 'moveTo'](X(s), Y(H - q.left(s))); } c.stroke(); };
    line(0, q.T - q.tail, C.cyan, 4); line(q.T - q.tail, q.T, C.red, 6); dot(c, X(q.T), Y(H), 5, C.green);
    label(c, t('ch5.cv.top'), x0, 14, C.cyan); seg2(c, [X(q.T - q.tail / 2), Y(H) + 9], [Math.min(X(q.T - q.tail / 2) + 6, x1 - 12), y0 - 26], C.red, 1); label(c, t('ch5.cv.tail'), Math.min(x1 - 4, X(q.T) + 40), y0 - 14, C.red, 'end'); label(c, t('ch5.cv.time'), x0, h - 14); label(c, u('min', fmt(span / 60)), x1, h - 14, C.mute, 'end');
  } });
  function sync() {
    const q = get(), end = radio('c5w') === 'end'; put('#c5Ho', m(num('c5H'))); put('#c5Vo', u('m2', num('c5V'))); put('#c5Oo', u('min', num('c5O'))); put('#c5T', mins(q.T)); put('#c5L', mins(q.tail)); put('#c5Q', u('cms', fmt(q.peak))); const r = Number(q.pull.toPrecision(1)), p = u('t', fmt(r, r < 1 ? 1 : 0)); /* an estimate: one figure */ put('#c5P', end ? p : t('ch5.near0'));
    putHTML('#c5Say', t('ch5.say.' + (end ? 'end' : 'floor'), { p, x: mins(q.slower), s: pct(q.share) })); S.dirty = true;
  }
  ['c5H', 'c5V', 'c5O'].forEach(i => $('#' + i).addEventListener('input', sync)); onRadio('c5w', sync); langHooks.push(sync); sync();
})();

/* ───────── ch6: a flight and its queue ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; const get = () => M.flight(num('c6N'), Number(radio('c6g')));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = num('c6N'), q = get(), top = 22, foot = h * 0.44, rise = (foot - top) / n, cw = w * 0.72 / n, x0 = w * 0.14;
    box(c, 0, foot, x0, 12, F.cyan); box(c, w - x0, top, x0, 12, F.cyan); poly(c, [[0, foot + 12], ...Array.from({ length: n }, (_, i) => [[x0 + cw * i, foot + 12 - rise * i], [x0 + cw * (i + 1), foot + 12 - rise * i]]).flat(), [w - x0, top + 12], [w, top + 12], [w, foot + 26], [0, foot + 26]], F.dim, C.dimfill, 1);
    for (let i = 0; i < n; i++) { const x = x0 + cw * i, y = foot - rise * (i + 1); box(c, x + 3, y, cw - 6, rise + 12, F.cyan, C.cyan, 1); } for (let i = 0; i <= n; i++) seg2(c, [x0 + cw * i, foot - rise * Math.min(n, i + 1) - 6], [x0 + cw * i, foot + 12 - rise * i], C.gold, 4);
    const base = h - 34, bw = (w - 28) / 12, room = base - foot - 58, k = Math.min(16, room / Math.max(2, ...q.take.map(s => s.d)));
    label(c, t('ch6.cv.take'), 14, foot + 42); seg2(c, [14, base], [w - 14, base], C.dimfill, 1);
    q.take.forEach((s, i) => { const x = 14 + bw * (i + 0.5); for (let j = 0; j < s.d; j++) box(c, x - bw * 0.32, base - k * (j + 1) + 1, bw * 0.64, k - 2, C.cyan); arrow(c, [x, s.up ? h - 8 : h - 28], [x, s.up ? h - 28 : h - 8], s.up ? C.gold : C.violet, 3); });
  } });
  function sync() {
    const q = get(); put('#c6No', fmt(num('c6N'))); put('#c6H', m(q.step, 1)); put('#c6U', t('ch6.units', { v: fmt(q.units) })); put('#c6W', u('m3', fmt(Math.round(q.water / 1000) * 1000))); put('#c6A', pct(q.against)); putHTML('#c6Say', t('ch6.say.' + q.state, { p: pct(q.against) })); S.dirty = true;
  }
  $('#c6N').addEventListener('input', sync); onRadio('c6g', sync); langHooks.push(sync); sync();
})();

/* ───────── ch7: side basins ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; const get = () => M.basins(num('c7N'), Number(radio('c7m')));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = get(), n = num('c7N'), size = Number(radio('c7m')), top = 34, bot = h - 34, Y = z => bot - (bot - top) * z / M.SIDE.H, cw = w * 0.2, x0 = 12, bx = x0 + cw + 22, slot = (w - bx - 10) / Math.max(3, n), bw = Math.min(slot - 6, 26 * size + 8);
    box(c, x0, Y(q.rest), cw, bot - Y(q.rest), F.red, C.red, 1.5); for (let i = 0; i < n; i++) box(c, x0, Y(M.SIDE.H - i * q.d), cw, Y(0) - Y(q.d), F.green, C.green, 1.5);
    q.list.forEach((b, i) => { const x = bx + slot * i; seg2(c, [x0 + cw, Y(b.top)], [x, Y(b.top)], C.dimfill, 1, [3, 4]); box(c, x, Y(b.top), bw, Y(b.bottom) - Y(b.top), C.green, C.green, 1); seg2(c, [x - 2, Y(b.top) - 8], [x - 2, Y(b.bottom) + 2], C.mute, 3); seg2(c, [x - 2, Y(b.bottom) + 2], [x + bw + 2, Y(b.bottom) + 2], C.mute, 3); seg2(c, [x + bw + 2, Y(b.top) - 8], [x + bw + 2, Y(b.bottom) + 2], C.mute, 3); });
    label(c, t('ch7.cv.room'), x0, 14); if (n) label(c, t('ch7.cv.keep'), w - 10, 14, C.green, 'end'); label(c, t('ch7.cv.lose'), x0, h - 13, C.red);
  } });
  function sync() {
    const q = get(); put('#c7No', fmt(num('c7N'))); put('#c7S', pct(q.saved)); put('#c7U', u('m3', fmt(Math.round(q.use / 100) * 100))); put('#c7D', m(q.d, 1)); put('#c7X', pct(q.more)); putHTML('#c7Say', t('ch7.say.' + q.state, { s: pct(q.saved), x: pct(q.more) })); S.dirty = true;
  }
  $('#c7N').addEventListener('input', sync); onRadio('c7m', sync); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
