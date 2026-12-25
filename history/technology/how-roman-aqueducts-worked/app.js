/* How Roman aqueducts worked: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.AqueductModels;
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

const m1 = (x, d = 1) => u('m', fmt(x, d)), day = x => u('day', fmt(Math.round(x / 100) * 100));
const label = (c, s, x, y, col, al) => { c.fillStyle = col || C.mute; c.textAlign = al || 'start'; c.fillText(s, x, y); c.textAlign = 'start'; };

/* ───────── ch2: share out the fall ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return; const COL = [C.gold, C.red, C.cyan, C.violet];
  const get = () => M.budget(Number(radio('c2t')), num('c2A'), num('c2B'), num('c2C'));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = get(), k = (h - 46) / M.VALLEY, x0 = 16, kx = (w - 34) / 50, y0 = 26, X = v => x0 + kx * v, Y = v => y0 + k * v;
    const pts = [[0, 0]]; let x = 0, d = 0; q.drops.forEach((v, i) => { x += M.LEGS[i]; d += v; pts.push([x, d]); });
    const at = v => { for (let i = 1; i < 5; i++) if (v <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); } return d; };
    /* the ground keeps close to the line, except at the valley */
    const land = v => { const top = Y(at(v)) + 7, n = Math.min(1, Math.abs(v - 15) / 5); return top + (Y(M.VALLEY) - top) * (1 - n * n * (3 - 2 * n)); };
    const G = [[0, h], [0, land(0)]]; for (let v = 0; v <= 50; v += 0.5) G.push([X(v), land(v)]); G.push([w, land(50)], [w, h]); poly(c, G, F.dim, C.dimfill, 1);
    for (let v = 11; v <= 19; v++) seg2(c, [X(v), Y(at(v))], [X(v), land(v)], C.gold, 2.5);
    seg2(c, [X(0), Y(0)], [X(50), Y(0)], C.dimfill, 1, [4, 4]);
    pts.slice(1).forEach((p, i) => seg2(c, [X(pts[i][0]), Y(pts[i][1])], [X(p[0]), Y(p[1])], q.drops[i] <= 0 ? '#ff4b3a' : COL[i], q.drops[i] <= 0 ? 6 : 4)); dot(c, X(0), Y(0), 6, C.cyan); dot(c, X(50), Y(d), 6, C.green);
    label(c, t('ch2.cv.spring'), x0 - 6, 11, C.cyan); label(c, t('ch2.cv.city'), w - 8, Y(d) + 28, C.green, 'end'); label(c, t('ch2.cv.valley'), X(19.5), h - 14, C.gold);
  } });
  function sync() {
    const q = get(); ['A', 'B', 'C'].forEach(k => put('#c2' + k + 'o', m1(num('c2' + k)))); put('#c2R', m1(q.drops[3]) + ' · ' + u('cmkm', fmt(q.cmkm[3]))); put('#c2H', m1(q.bridge)); put('#c2F', q.least < 0 ? '—' : u('cmkm', fmt(q.least, q.least < 10 ? 1 : 0))); put('#c2Q', q.cap ? day(q.cap) : t('ch2.none'));
    putHTML('#c2Say', t('ch2.say.' + q.state, { o: m1(-q.drops[3]), b: m1(q.bridge), s: u('cmkm', fmt(q.least, q.least < 10 ? 1 : 0)), q: day(q.cap) })); S.dirty = true;
  }
  ['c2A', 'c2B', 'c2C'].forEach(i => $('#' + i).addEventListener('input', sync)); onRadio('c2t', sync); langHooks.push(sync); sync();
})();

/* ───────── ch3: a table that leans ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; const get = () => M.level(num('c3K'), Number(radio('c3s')), num('c3E'), $('#c3T').checked);
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = get(), x0 = 20, x1 = w - 20, y0 = h * 0.42, k = h * 0.36 / q.want, end = v => Math.max(16, y0 + k * v);
    seg2(c, [x0, y0], [x1, y0], C.dimfill, 1, [4, 4]);
    seg2(c, [x0, y0], [x1, y0 + k * q.want], C.cyan, 4); const g = y0 + k * q.got, x = g < 16 ? x0 + (x1 - x0) * (y0 - 16) / (y0 - g) : x1; seg2(c, [x0, y0], [x, end(q.got)], C.red, 3, q.off ? [] : [8, 8]); dot(c, x0, y0, 6, C.ink);
    /* a few tables, tilted as far as can be drawn */
    const tilt = $('#c3T').checked ? 1 : 0, a = num('c3E') * 0.16; for (let i = 0; i < 4; i++) { const X = x0 + 24 + i * 46, s = tilt && i % 2 ? -1 : 1, e = 15 * Math.sin(a) * s; seg2(c, [X - 15, h - 34 + e], [X + 15, h - 34 - e], C.gold, 4); seg2(c, [X - 12, h - 34 + e], [X - 12, h - 18], C.gold, 2); seg2(c, [X + 12, h - 34 - e], [X + 12, h - 18], C.gold, 2); }
  } });
  function sync() {
    const q = get(), mm = x => (Math.abs(x) >= 1 ? u('m', fmt(x, 2)) : u('mm', fmt(x * 1000, Math.abs(x * 1000 - Math.round(x * 1000)) > 0.04 ? 1 : 0))); put('#c3Eo', u('mm', fmt(num('c3E'), 2))); put('#c3Ko', u('km', fmt(num('c3K')))); put('#c3N', fmt(q.sets)); put('#c3W', mm(q.want)); put('#c3O', mm(q.off)); put('#c3G', q.got < 0 ? t('ch3.up', { v: mm(-q.got) }) : mm(q.got));
    putHTML('#c3Say', t('ch3.say.' + q.state, { g: mm(Math.abs(q.got)), w: mm(q.want), o: mm(q.off), p: fmt(100 * q.off / q.want) })); S.dirty = true;
  }
  ['c3E', 'c3K'].forEach(i => $('#' + i).addEventListener('input', sync)); $('#c3T').addEventListener('change', sync); onRadio('c3s', sync); langHooks.push(sync); sync();
})();

/* ───────── ch5: tunnel, trench or arch ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; const COL = { tunnel: C.violet, trench: C.cyan, wall: C.green, arch: C.gold }; const get = () => M.route(num('c5Z'), num('c5T'), num('c5A'), num('c5R'));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), z = num('c5Z'), X = x => w * x / M.SPAN, Y = v => h - 14 - (v - 58) * (h - 36) / 88, P = [[0, h]]; for (let x = 0; x <= M.SPAN; x += 20) P.push([X(x), Y(M.ground(x))]); P.push([w, h]); poly(c, P, F.dim, C.mute, 1.5);
    for (let x = M.CELL / 2; x < M.SPAN; x += M.CELL) { const b = M.bed(z, x), k = M.kindOf(M.ground(x) - b); if (k === 'arch' && Math.round(x - 10) % 80 === 0) seg2(c, [X(x), Y(b)], [X(x), Y(M.ground(x))], C.gold, 2); seg2(c, [X(x - 10), Y(M.bed(z, x - 10))], [X(x + 10) + 0.5, Y(M.bed(z, x + 10))], COL[k], 5); }
  } });
  function sync() {
    const q = get(); put('#c5Zo', u('m', fmt(num('c5Z')))); put('#c5To', t('ch5.times', { v: num('c5T') })); put('#c5Ao', t('ch5.times', { v: num('c5A') })); put('#c5Ro', u('km', fmt(num('c5R')))); put('#c5Lt', u('m', fmt(q.len.tunnel))); put('#c5Lr', u('m', fmt(q.len.trench + q.len.wall))); put('#c5La', u('m', fmt(q.len.arch))); put('#c5H', q.len.arch ? u('m', fmt(q.high)) : t('ch5.none')); put('#c5C', fmt(q.cost)); put('#c5B', fmt(q.about));
    putHTML('#c5Say', t('ch5.say.' + q.state)); S.dirty = true;
  }
  ['c5Z', 'c5T', 'c5A', 'c5R'].forEach(i => $('#' + i).addEventListener('input', sync)); langHooks.push(sync); sync();
})();

/* ───────── ch6: down and up again ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; const get = () => M.siphon(num('c6V'), num('c6B'), num('c6O'));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), v = num('c6V'), b = num('c6B'), o = num('c6O'), q = get(), k = (h - 52) / 170, y0 = 30 + 20 * k, Y = d => y0 + k * d, xa = 34, xb = w - 34, l = w * 0.4, r = w * 0.6;
    poly(c, [[0, h], [0, Y(3)], [xa, Y(3)], [l, Y(v)], [r, Y(v)], [xb, Y(-o + 3)], [w, Y(-o + 3)], [w, h]], F.dim, C.dimfill, 1); if (b) for (let i = 0; i <= 5; i++) { const x = l + (r - l) * i / 5; seg2(c, [x, Y(v - b)], [x, Y(v)], C.gold, 3); }
    const L = [xa, Y(0)], A = [l - (l - xa) * b / (v - 3 + 0.001) * 0.98, Y(v - b) - 3], B = [r + (xb - r) * b / Math.max(1, v + o - 3) * 0.98, Y(v - b) - 3], R = [xb, Y(-o)]; const pipe = (P, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); };
    pipe([L, A, B, R], C.mute, 8); const top = o > 0 ? [B[0] + (R[0] - B[0]) * (B[1] - Y(0)) / (B[1] - R[1]), Y(0)] : R; pipe([L, A, B, top], C.cyan, 4); seg2(c, [0, Y(0)], [w, Y(0)], C.cyan, 1, [4, 4]); poly(c, [[xa - 12, Y(0) - 5], [xa + 4, Y(0) - 5], [xa + 4, Y(0) + 7], [xa - 12, Y(0) + 7]], F.cyan, C.cyan, 2); poly(c, [[xb - 4, Y(-o) - 5], [xb + 12, Y(-o) - 5], [xb + 12, Y(-o) + 7], [xb - 4, Y(-o) + 7]], o > 0 ? F.red : F.cyan, o > 0 ? C.red : C.cyan, 2);
    label(c, t('ch6.cv.in'), 10, 12, C.cyan); label(c, t('ch6.cv.out'), w - 10, 12, o > 0 ? C.red : C.cyan, 'end'); label(c, u('bar', fmt(q.bar, 1)), w / 2, Y(v - b) - 20, C.red, 'center');
  } });
  function sync() {
    const q = get(), o = num('c6O'); put('#c6Vo', u('m', fmt(num('c6V')))); put('#c6Bo', u('m', fmt(num('c6B')))); put('#c6Oo', u('m', (o > 0 ? '+' : '') + fmt(o))); put('#c6D', u('m', fmt(q.depth))); put('#c6P', u('bar', fmt(q.bar, 1))); put('#c6S', u('t', fmt(q.split, 1))); put('#c6R', o < 0 ? u('m', fmt(-o)) : t('ch6.none'));
    putHTML('#c6Say', t('ch6.say.' + q.state, { o: u('m', fmt(Math.abs(o))) })); S.dirty = true;
  }
  $('#c6Lyon').addEventListener('click', () => { $('#c6V').value = 140; $('#c6B').value = 18; $('#c6O').value = -8; sync(); }); ['c6V', 'c6B', 'c6O'].forEach(i => $('#' + i).addEventListener('input', sync)); langHooks.push(sync); sync();
})();

/* ───────── ch8: crust in the channel ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; const get = () => M.crust(num('c8W'), Number(radio('c8s')), num('c8Y'), Number(radio('c8n')));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = get(), W = num('c8W'), base = h - 92, k = Math.min((w - 60) / 2, (base - 14) / 1.25), x = w / 2, box = (hw, top, bot, f, s) => poly(c, [[x - hw * k, base - top * k], [x + hw * k, base - top * k], [x + hw * k, base - bot * k], [x - hw * k, base - bot * k]], f, s, 1.5);
    box(W / 2 + 0.12, 1.2, -0.1, '#4a5162', C.mute); box(W / 2, 1.2, 0, C.gold, C.gold); box(q.width / 2, 1.2, q.c, C.bg, C.bg); box(q.width / 2, 1, q.c, F.cyan, C.cyan);
    const x0 = 14, bw = w - 28, B = v => x0 + bw * Math.min(1, v / 200000), y = h - 34; poly(c, [[B(20000), y - 14], [B(40000), y - 14], [B(40000), y + 22], [B(20000), y + 22]], F.green, C.green, 1); poly(c, [[x0, y], [B(q.day), y], [B(q.day), y + 12], [x0, y + 12]], C.cyan); label(c, t('ch8.cv.band'), B(20000), y - 27, C.green);
  } });
  function sync() {
    const q = get(); put('#c8Wo', m1(num('c8W'))); put('#c8Yo', u('yr', fmt(num('c8Y')))); put('#c8C', u('cm', fmt(100 * q.c))); put('#c8V', u('ms', fmt(q.v, 2))); put('#c8Q', day(q.day)); put('#c8L', u('pct', fmt(100 * q.left)));
    putHTML('#c8Say', t('ch8.say.' + q.state, { q: day(q.day) })); S.dirty = true;
  }
  ['c8W', 'c8Y'].forEach(i => $('#' + i).addEventListener('input', sync)); ['c8s', 'c8n'].forEach(n => onRadio(n, sync)); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
