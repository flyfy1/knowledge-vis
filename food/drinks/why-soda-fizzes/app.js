/* Why soda fizzes: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SodaModels;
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
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));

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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L - 34, f.T - 14); }
}
function grid(c, f, xs, ys, fx = String, fy = String) {
  c.font = FONT; c.lineWidth = 1; c.fillStyle = C.mute; c.strokeStyle = C.grid;
  for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.textAlign = 'right'; c.fillText(fy(y), f.L - 6, f.Y(y)); }
  for (const x of xs) { c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.textAlign = 'center'; c.fillText(fx(x), f.X(x), f.B + 13); }
}
/* legend rows sit above the plot; returns how many rows it used, so the plot can start below them */
function legend(c, x0, x1, y, items) {
  let x = x0, rows = 1; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, sq] of items) {
    const w = c.measureText(label).width + 34;
    if (x + w > x1 && x > x0) { x = x0; y += 18; rows++; }
    if (sq) { c.fillStyle = col; c.fillRect(x, y - 5, 12, 10); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
  return rows;
}
function path(c, pts, col, w = 2.4, dash) {
  c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); };
const GREY = '#7b8598';

const pct = (x, d = 0) => u('pct', fmt(x, d));
const wire = (ids, sync, S) => { const go = () => { sync(); S.dirty = true; }; onIn(ids, go); langHooks.push(sync); sync(); };
/* plots share these margins; the legend may take a second row on a phone */
const plot = (cv, items, x0, x1, y0, y1) => { const { c, w, h } = fit(cv), rows = legend(c, 14, w - 10, 14, items); return { c, w, h, f: frame(w, h, [32 + rows * 18, 18, 42, 46], x0, x1, y0, y1) }; };
const range = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));

const level = (c, f, y, col, dash) => path(c, [[f.L, f.Y(y)], [f.R, f.Y(y)]], col, 1.8, dash);

/* ───────── ch2: a closed bottle, cold and warm ───────── */
(() => {
  const cv = $('#c2Cv'), cur = () => ({ v: num('c2v'), T: num('c2t') });
  function sync() {
    const { v, T } = cur(), b = M.bottle(v, T);
    put('#c2vo', u('vol', fmt(v, 1))); put('#c2to', u('c', T)); put('#c2Rp', u('bar', fmt(b.P, 1))); put('#c2Rd', u('gl', fmt(b.inDrink, 1))); put('#c2Rs', pct(100 * b.share));
    putHTML('#c2Say', t('ch2.say.' + b.kind, { p: fmt(b.P, 1), x: fmt(b.times, 1), d: fmt(b.inDrink, 1), h: fmt(Math.min(b.inDrink, M.hold(T)), 1) }));
  }
  const S = reg(cv, { draw() {
    const { v, T } = cur(), { c, f } = plot(cv, [[C.gold, t('ch2.cv.now')], [GREY, t('ch2.cv.lager')], [C.cyan, t('ch2.cv.cola')], [C.red, t('ch2.cv.air')]], 0, 30, 0, 7);
    grid(c, f, [0, 10, 20, 30], [0, 2, 4, 6]); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const L = q => range(0, 30, 60, x => [f.X(x), f.Y(M.bottle(q, x).P)]);
    level(c, f, M.ATM, C.red); path(c, L(v), C.gold, 3); path(c, L(2.5), GREY, 1.8, [5, 4]); path(c, L(3.5), C.cyan, 1.8, [5, 4]); dot(c, f.X(T), f.Y(M.bottle(v, T).P), C.ink);
  } });
  wire(['c2v', 'c2t'], sync, S);
})();

/* ───────── ch4: does this bubble live ───────── */
(() => {
  const cv = $('#c4Cv'), cur = () => ({ r: Math.pow(10, num('c4r')), T: num('c4t'), g: num('c4c') }), ur = r => fmt(r, r < 1.995 ? 2 : 1);
  const ms = x => (x < 0.1 ? fmt(x, 3) : x < 10 ? fmt(x, 1) : fmt(x));
  function sync() {
    const { r, T, g } = cur(), q = M.survive(r, T, g);
    put('#c4ro', u('um', ur(r))); put('#c4to', u('c', T)); put('#c4co', u('gl', fmt(g, 1)));
    put('#c4Rrc', q.rc === Infinity ? t('ch4.inf') : u('um', ur(q.rc))); put('#c4Rneed', u('bar', fmt(q.need, 1))); put('#c4Rhave', u('bar', fmt(q.have, 1)));
    // two decimals when one would show the same number on both sides
    const d = q.kind !== 'edge' && fmt(q.need, 1) === fmt(q.have, 1) || q.kind === 'flat' && fmt(q.have, 1) === '1.0' ? 2 : 1;
    putHTML('#c4Say', t('ch4.say.' + q.kind, { n: fmt(q.need, d), h: fmt(q.have, d), ms: ms(q.ms) }));
  }
  const S = reg(cv, { draw() {
    const { r, T, g } = cur(), q = M.survive(r, T, g), { c, f } = plot(cv, [[C.cyan, t('ch4.cv.need')], [C.gold, t('ch4.cv.have')]], -1, 1, 0, 8);
    grid(c, f, [-1, 0, 1], [0, 2, 4, 6, 8], x => String(Math.pow(10, x))); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip(); path(c, range(-1, 1, 160, x => [f.X(x), f.Y(M.ATM + M.lap(Math.pow(10, x)))]), C.cyan, 2.8); c.restore();
    level(c, f, q.have, C.gold); const y = Math.max(f.T + 6, f.Y(q.need)); path(c, [[f.X(Math.log10(r)), y], [f.X(Math.log10(r)), f.B]], GREY, 1.2, [3, 4]); dot(c, f.X(Math.log10(r)), y, C.ink);
  } });
  wire(['c4r', 'c4t', 'c4c'], sync, S);
})();

/* ───────── ch5: one bubble rising ───────── */
(() => {
  const cv = $('#c5Cv'), cur = () => ({ h: num('c5h'), g: num('c5c'), T: num('c5t') });
  function sync() {
    const { h, g, T } = cur(), q = M.rise(g, T, h), none = g <= M.hold(T), k = none ? 'none' : h === 0 ? 'start' : 'grow';
    put('#c5ho', u('cm', h)); put('#c5co', u('gl', fmt(g, 1))); put('#c5to', u('c', T));
    put('#c5Rd', none ? t('u.none') : u('mm', fmt(k === 'start' ? 2 * M.START : q.d, 2))); put('#c5Rv', none ? t('u.none') : u('x', k === 'start' ? '1' : fmt(Number(q.times.toPrecision(2))))); put('#c5Rl', none ? t('u.none') : pct(q.lift, 1));
    putHTML('#c5Say', t('ch5.say.' + k, { c: fmt(g, 1), t: T, h, d: fmt(q.d, 2) }));
  }
  const S = reg(cv, { draw() {
    const { h, g, T } = cur(), { c, f } = plot(cv, [], 0, 30, 0, 1.4), none = g <= M.hold(T);
    grid(c, f, [0, 10, 20, 30], [0, 0.4, 0.8, 1.2], String, y => fmt(y, 1)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y')); if (none) return;
    const Y = x => f.Y(M.rise(g, T, x).d); path(c, range(0, 30, 200, x => [f.X(x), Y(x)]), GREY, 1.6);
    for (const x of [1, 4, 8, 13, 19, 26]) { c.strokeStyle = C.cyan; c.lineWidth = 1.6; c.fillStyle = 'rgba(99,199,230,.16)'; c.beginPath(); c.arc(f.X(x), Y(x), M.rise(g, T, x).d * 14, 0, Math.PI * 2); c.fill(); c.stroke(); }
    dot(c, f.X(h), h ? Y(h) : f.B, C.gold);
  } });
  wire(['c5h', 'c5c', 'c5t'], sync, S);
})();

/* ───────── ch6: how many places to start ───────── */
(() => {
  const cv = $('#c6Cv'), memo = {}, run = (n, w) => memo[n + '|' + w] || (memo[n + '|' + w] = M.opened(Math.pow(10, n), w)), cur = () => run(num('c6n'), num('c6w'));
  const ml = x => (x < 0.1 ? '&lt;0.1' : x < 10 ? fmt(x, 1) : fmt(Number(x.toPrecision(2))));
  function sync() {
    const o = cur(), k = ml(o.peak); put('#c6no', t('ch6.n.' + num('c6n'))); put('#c6wo', u('min', num('c6w')));
    put('#c6Rp', u('bar', fmt(o.P, 1))); putHTML('#c6Rk', u('ml', k)); putHTML('#c6Rf', pct(o.pct5, o.pct5 < 10 ? 1 : 0)); putHTML('#c6Say', t('ch6.say.' + o.kind, { k, p: fmt(o.P, 1) }) + (num('c6w') ? ' ' + t('ch6.say.wait') : ''));
  }
  const S = reg(cv, { draw() {
    const o = cur(), top = [50, 100, 250, 500, 1000].find(y => y >= o.peak * 1.05), { c, f } = plot(cv, [[C.gold, t('ch6.cv.now')], [C.red, t('ch6.cv.room')], [GREY, t('ch6.cv.still')]], 0, 12, 0, top);
    grid(c, f, [0, 3, 6, 9, 12], [0, 0.2, 0.4, 0.6, 0.8, 1].map(y => y * top)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    const L = q => q.pts.map(([x, y]) => [f.X(x), f.Y(y)]); path(c, L(run(2, 0)), GREY, 1.8); level(c, f, M.SHK.space, C.red); path(c, L(o), C.gold, 3);
  } });
  wire(['c6n', 'c6w'], sync, S);
})();

/* ───────── ch11: going flat ───────── */
(() => {
  const cv = $('#c11Cv'), cur = () => ({ l: num('c11l'), T: num('c11t'), n: num('c11n') });
  function sync() {
    const { l, T, n } = cur(), q = M.flat(l, T, n), k = q.keep < 1 ? '&lt;1' : fmt(q.keep);
    put('#c11lo', pct(l)); put('#c11to', u('c', T)); put('#c11no', u('times', n)); put('#c11Rc', u('gl', fmt(q.c, 1))); putHTML('#c11Rk', pct(q.keep).replace(fmt(q.keep), k)); put('#c11Rp', u('bar', fmt(q.P, 1)));
    putHTML('#c11Say', t('ch11.say.' + q.kind, { k, o: fmt(100 - q.each) }));
  }
  const S = reg(cv, { draw() {
    const { l, T, n } = cur(), q = M.flat(l, T, n), { c, f } = plot(cv, [[C.gold, t('ch11.cv.bar'), 1], [C.red, t('ch11.cv.floor')]], -0.6, 6.6, 0, 8);
    grid(c, f, [], [0, 2, 4, 6, 8]); axes(c, f, t('ch11.cv.x'), t('ch11.cv.y'));
    const w = Math.min(34, (f.R - f.L) / 7 * 0.7); c.textAlign = 'center';
    for (let i = 0; i <= 6; i++) { if (i <= n) { c.fillStyle = C.gold; c.fillRect(f.X(i) - w / 2, f.Y(q.bars[i]), w, f.B - f.Y(q.bars[i])); } c.fillStyle = C.mute; c.fillText(String(i), f.X(i), f.B + 13); }
    level(c, f, q.floor, C.red);
  } });
  wire(['c11l', 'c11t', 'c11n'], sync, S);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
