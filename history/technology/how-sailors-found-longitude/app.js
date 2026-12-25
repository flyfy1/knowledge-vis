/* How sailors found longitude: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.LongitudeModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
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
const sig = v => String(Number(v.toPrecision(2)));
const lonText = l => (Math.abs(l) < 0.05 ? u('deg', '0') : u(l > 0 ? 'e' : 'w', fmt(Math.abs(l), 1)));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const band = (c, f, a, b, col, al) => { const p = f.Y(Math.min(b, f.y1)), q = f.Y(Math.max(a, f.y0)); c.save(); c.globalAlpha = al; c.fillStyle = col; c.fillRect(f.L, p, f.R - f.L, q - p); c.restore(); };
const hline = (c, f, y, col, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = 1.5; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.restore(); };
const nice = m => { const p = Math.pow(10, Math.floor(Math.log10(m))); return [1, 2, 3, 5, 10].map(k => k * p).find(k => k >= m); };

/* ───────── ch2: noon by folding, and the difference of two times ───────── */
(() => {
  const cv = $('#c2Cv'); let k = 0, at = 0, cor = true, shown = false, P = [], best = null, lon = 0;
  function sync() {
    k = Number(radio('c2ship')); const s = M.SHIPS[k]; at = s.from + num('c2T'); cor = radio('c2cor') === 'y'; P = M.sights(k); best = M.bestFold(P);
    const f = M.fold(P, at), good = f <= Math.max(0.45, best.f * 1.3), e = M.eqt(s.day); lon = M.lonFrom(at, s.day, cor); const m = -4 * lon, zero = Math.abs(lon) < 0.125;
    put('#c2To', M.hm(at)); put('#c2N', M.hm(at)); put('#c2E', cor ? (e < 0 ? '−' : '+') + u('min', fmt(Math.abs(e), 1)) : '–'); put('#c2L', lonText(zero ? 0 : lon)); put('#c2A', good ? u('n', fmt(M.latitudeAt(k, at), 1)) : '–');
    $('#c2show').hidden = shown; $('#c2hide').hidden = !shown;
    let o = t('ch2.say.' + (good ? 'good' : 'off'), { f: u('deg', fmt(f, 1)) }) + ' ' + t('ch2.say.' + (zero ? 'zero' : lon < 0 ? 'west' : 'east'), { m: u('min', fmt(Math.abs(m), 1)), d: fmt(Math.abs(lon), 1) });
    if (!cor) o += ' ' + t('ch2.say.nocor', { m: u('min', fmt(Math.abs(e), 1)), d: fmt(Math.abs(e) / 4, 1) });
    if (shown) o += ' ' + t('ch2.say.truth', { la: u('n', fmt(s.lat)), lo: lonText(s.lon), k: u('km', fmt(Math.abs(lon - s.lon) * M.kmPerDeg(s.lat))) });
    putHTML('#c2Say', o);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), s = M.SHIPS[k], a = s.from, b = a + M.SPAN, ys = P.map(p => p[1]), lo = Math.floor(Math.min(...ys)) - 1, hi = Math.ceil(Math.max(...ys)) + 1, f = frame(w, h, [34, 16, 44, 42], a, b, lo, hi), st = hi - lo > 16 ? 5 : 2, Y = []; for (let y = Math.ceil(lo / st) * st; y <= hi; y += st) Y.push(y);
    grid(c, f, [0, 1, 2, 3, 4].map(i => a + 60 * i), Y, x => M.hm(x), y => fmt(y) + '°'); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    P.forEach(p => { const m = 2 * at - p[0]; if (m >= a && m <= b) dot(c, f.X(m), f.Y(p[1]), 3, C.cyan); }); P.forEach(p => dot(c, f.X(p[0]), f.Y(p[1]), 2.4, C.mute));
    c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.moveTo(f.X(at), f.T); c.lineTo(f.X(at), f.B); c.stroke();
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2T'], go); onRadio('c2cor', go); onRadio('c2ship', () => { shown = false; setv('c2T', 70); go(); });
  click('c2show', () => { shown = true; go(); $('#c2hide').focus(); }); click('c2hide', () => { shown = false; go(); $('#c2show').focus(); }); langHooks.push(sync); sync();
})();

/* ───────── ch3: sixty ships, with and without the noon Sun ───────── */
(() => {
  const cv = $('#c3Cv'); let F = [];
  function sync() {
    const d = num('c3D'), s = num('c3S'), k = num('c3C'), sun = radio('c3noon') === 'y'; F = M.fleet(d, s, k, sun); const ew = M.rms(F.map(q => q[0])), ns = M.rms(F.map(q => q[1])), r = ew / Math.max(ns, 1e-9), q = Math.max(ns, 1e-9) / Math.max(ew, 1e-9);
    put('#c3Do', u('day', d)); put('#c3So', u('pct', s)); put('#c3Co', u('deg', k)); put('#c3N', u('km', fmt(ns))); put('#c3E', u('km', fmt(ew))); put('#c3M', u('km', fmt(Math.max(...F.map(x => Math.abs(x[0])))))); put('#c3G', u('deg', fmt(ew / M.kmPerDeg(45), 1)));
    const big = x => (x > 99 ? '> 99' : fmt(x, 1)), kind = ew < 0.5 && ns < 0.5 ? 'same' : r >= 1.25 ? 'ew' : r <= 0.8 ? 'ns' : 'same';
    putHTML('#c3Say', t('ch3.say.' + kind, { d: u('day', d), r: big(kind === 'ew' ? r : q) }) + ' ' + t('ch3.say.' + (sun ? 'y' : 'n')));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), m = [34, 16, 44, 46], pw = w - m[1] - m[3], ph = h - m[0] - m[2], hx = nice(Math.max(100, ...F.map(q => Math.abs(q[0])), ...F.map(q => Math.abs(q[1]) * pw / ph))), hy = hx * ph / pw, f = frame(w, h, m, -hx, hx, -hy, hy), st = hx / 2, Y = [0]; let sy = st; while (sy > hy) sy /= 2; for (let y = sy; y <= hy; y += sy) Y.push(y, -y);
    grid(c, f, [-hx, -st, 0, st, hx], Y, (x => (w < 420 && Math.abs(x) === hx ? '' : fmt(x))), y => fmt(y)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    F.forEach(q => { c.globalAlpha = 0.85; dot(c, f.X(q[0]), f.Y(q[1]), 3.4, C.cyan); c.globalAlpha = 1; });
    c.strokeStyle = C.gold; c.lineWidth = 2; const x = f.X(0), y = f.Y(0); c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.moveTo(x, y - 9); c.lineTo(x, y + 9); c.stroke();
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3D', 'c3S', 'c3C'], go); onRadio('c3noon', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: the limits of the Act ───────── */
(() => {
  const cv = $('#c5Cv'); let r = 5, d = 42, e = 0;
  function sync() {
    r = M.rate(num('c5R')); d = num('c5D'); const l = num('c5L'); e = r * d; const p = M.prize(e), g = fmt(M.secToDeg(e), 2), last = Math.floor(120 / r + 1e-9) + 1;
    put('#c5Ro', u('sd', sig(r))); put('#c5Do', u('day', d)); put('#c5Lo', u('n', l)); put('#c5O', u('s', fmt(e, e < 10 ? 1 : 0))); put('#c5G', u('deg', g)); put('#c5K', u('km', fmt(M.secToKm(e, l), e < 10 ? 1 : 0))); put('#c5P', p ? u('gbp', fmt(p)) : t('ch5.none')); $('#c5P').className = p ? 'n' : 'r';
    putHTML('#c5Say', t('ch5.say.' + (p ? 'in' : 'out'), { s: u('s', fmt(e, e < 10 ? 1 : 0)), d: g, p: u('gbp', fmt(p)) }) + ' ' + t('ch5.say.' + (last > 365 ? 'never' : 'last'), { n: fmt(last) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [34, 16, 44, 42], 0, 120, 0, 300); band(c, f, 0, 120, C.green, 0.13); band(c, f, 120, 160, C.gold, 0.13); band(c, f, 160, 240, C.cyan, 0.1);
    grid(c, f, [0, 30, 60, 90, 120], [0, 120, 160, 240, 300], x => fmt(x), y => fmt(y)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    const steps = [[120, 20000, C.green], [160, 15000, C.gold], [240, 10000, C.cyan]]; steps.forEach(([y, , col]) => hline(c, f, y, col, [5, 4]));
    curve(c, f, [[0, 0], [120, r * 120]], C.ink, 2.5); const x = f.X(d); c.strokeStyle = C.red; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, f.B); c.lineTo(x, f.Y(Math.min(e, 300))); c.stroke(); if (e <= 300) dot(c, x, f.Y(e), 6, C.red); else { c.fillStyle = C.red; c.beginPath(); c.moveTo(x, f.T - 1); c.lineTo(x - 6, f.T + 9); c.lineTo(x + 6, f.T + 9); c.fill(); }
    c.textAlign = 'right'; steps.forEach(([y, p, col]) => { const s = u('gbp', fmt(p)), q = c.measureText(s).width, yy = f.Y(y) + 11; c.fillStyle = C.bg; c.fillRect(f.R - q - 7, yy - 8, q + 6, 16); c.fillStyle = col; c.fillText(s, f.R - 4, yy); });   // after the lines, on a plate, so that no line runs through a label
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b) => { setv('c5R', a); setv('c5D', b); go(); }; onIn(['c5R', 'c5D', 'c5L'], go);
  click('c5ba', () => set(100, 42)); click('c5bb', () => set(59.1, 42)); click('c5bc', () => set(0, 42)); langHooks.push(sync); sync();
})();

/* ───────── ch7: rate and wobble ───────── */
(() => {
  const cv = $('#c7Cv'); let V = null, d = 81, seed = 4;
  function sync() {
    const r = num('c7R'), w = num('c7W'), known = radio('c7know') === 'y'; d = num('c7D'); V = M.voyage(r, w, d, seed); const raw = V.raw[d], left = V.left[d], use = known ? left : raw, ok = Math.abs(use) <= 120, S1 = x => u('s', fmt(Math.abs(x), Math.abs(x) < 10 ? 1 : 0)), sg = x => (Math.abs(x) < 0.05 ? '' : x > 0 ? '+' : '−') + S1(x), g = fmt(Math.abs(M.secToDeg(use)), 2);
    put('#c7Ro', u('sd', (r > 0 ? '+' : r < 0 ? '−' : '') + fmt(Math.abs(r), 1))); put('#c7Wo', u('s', fmt(w, 1))); put('#c7Do', u('day', d)); put('#c7A', sg(raw)); put('#c7B', known ? sg(left) : '–'); put('#c7G', u('deg', g)); put('#c7Y', t(ok ? 'ch7.yes' : 'ch7.no')); $('#c7Y').className = ok ? 'n' : 'r';
    putHTML('#c7Say', t('ch7.say.' + (known ? 'known' : 'unknown'), { x: sg(r * d), l: S1(use), g }) + ' ' + t('ch7.say.' + (ok ? 'in' : 'out')) + (known ? ' ' + t('ch7.say.' + (w > 0 ? 'steady' : 'none')) : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), known = radio('c7know') === 'y', top = nice(Math.max(150, ...V.raw.map(Math.abs), ...V.left.map(Math.abs))), f = frame(w, h, [34, 16, 44, 50], 0, d, -top, top), P = a => a.map((y, i) => [i, y]); band(c, f, -120, 120, C.mute, 0.16);
    grid(c, f, [0, 0.25, 0.5, 0.75, 1].map(q => Math.round(q * d)), [-top, -top / 2, 0, top / 2, top], x => fmt(x), y => fmt(y)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y')); curve(c, f, P(V.raw), C.red, 2.5); if (known) curve(c, f, P(V.left), C.green, 2.5);
    const ly = V.raw[d] + V.left[d] < 0 ? f.T + 12 : f.B - 12; c.textAlign = 'left'; c.fillStyle = C.red; c.fillText(t('ch7.cv.raw'), f.L + 8, ly); if (known) { const q = c.measureText(t('ch7.cv.raw')).width; c.fillStyle = C.green; c.fillText(t('ch7.cv.left'), f.L + 24 + q, ly); }
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b) => { setv('c7R', a); setv('c7W', b); go(); }; onIn(['c7R', 'c7W', 'c7D'], go); onRadio('c7know', go);
  click('c7ba', () => { seed = seed % 9 + 1; go(); }); click('c7bb', () => set(10, 0.5)); click('c7bc', () => set(0.5, 25)); langHooks.push(sync); sync();
})();

/* ───────── ch8: the Moon as a clock hand ───────── */
(() => {
  const cv = $('#c8Cv'); let D = null, e = 1, clear = true;
  function sync() {
    const a = num('c8T') / 60, l = num('c8L'); e = num('c8E'); clear = radio('c8par') === 'y'; D = M.lunar(a, l, e / 60, clear); const right = M.lunar(a, l, 0, true), gap = Math.round(Math.abs(D.lon) * 4);
    put('#c8To', M.dm(a)); put('#c8Lo', M.hm(l)); put('#c8Eo', u('arc', fmt(e, 1))); put('#c8A', M.dm(D.d)); put('#c8G', M.hm(D.g)); put('#c8N', lonText(D.lon)); put('#c8S', '± ' + u('deg', fmt(D.spread, 2)));
    putHTML('#c8Say', t('ch8.say.find', { g: M.hm(D.g), l: M.hm(l), h: M.hm(gap), p: lonText(D.lon) }) + ' ' + (clear ? (e > 0 ? t('ch8.say.err', { e: u('arc', fmt(e, 1)), s: u('deg', fmt(D.spread, 2)), k: u('km', fmt(D.spread * M.KM)) }) : t('ch8.say.zero')) : t('ch8.say.bad', { x: u('deg', fmt(Math.abs(M.wrap(D.lon - right.lon)), 1)) })));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [34, 16, 44, 42], 0, 24, 33, 49), P = []; for (let i = 0; i <= 24; i += 0.5) P.push([i, M.almanac(i)]);
    grid(c, f, [0, 6, 12, 18, 24], [35, 40, 45], x => M.hm(720 + x * 60), y => fmt(y) + '°'); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y')); if (e > 0) { const p = f.X(M.hourFor(D.d + e / 60)), q = f.X(M.hourFor(D.d - e / 60)); c.save(); c.globalAlpha = 0.35; c.fillStyle = C.red; c.fillRect(p, f.T, Math.max(1, q - p), f.B - f.T); c.restore(); }
    curve(c, f, P, C.cyan, 2.5); M.TABLE.forEach(q => dot(c, f.X(q.h), f.Y(q.d), 4, C.cyan)); c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.moveTo(f.L, f.Y(D.d)); c.lineTo(f.X(D.h), f.Y(D.d)); c.lineTo(f.X(D.h), f.B); c.stroke(); dot(c, f.X(D.h), f.Y(D.d), 6, C.gold);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8T', 'c8L', 'c8E'], go); onRadio('c8par', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
