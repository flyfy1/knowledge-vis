/* How water treatment and water towers work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.WaterModels;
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
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label, pt] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    if (pt) { c.fillStyle = col; c.beginPath(); c.arc(x + 7, y, 3, 0, 7); c.fill(); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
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
function ticks(max, n) { const raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12); const out = []; for (let v = 0; v <= max * 1.0001; v += s) out.push(v); return out; }
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const say = (sel, key, vars) => putHTML(sel, t(key, vars));
const text = (c, s, x, y, col, al) => { c.fillStyle = col || C.mute; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const bind = (S, sync, ids, names) => { const f = () => { sync(); S.dirty = true; }; onIn(ids, f); (names || []).forEach(n => onRadio(n, f)); langHooks.push(sync); sync(); };
const hline = (c, f, y, col, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = 1.6; c.setLineDash(dash || [6, 5]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.restore(); };
const trim = v => String(Number(v.toPrecision(4)));
/* a span of seconds in words */
const span = s => s < 90 ? u('sec', M.sig(s, 2)) : s < 5400 ? u('min', fmt(s / 60, 0)) : s < 172800 ? u('hour', fmt(s / 3600, 0)) : u('day', fmt(s / 86400, 0));

/* ───────── ch2: settling speed ───────── */
(() => {
  const cv = $('#c2Cv'), dr = (k, d) => k === 'one' ? M.CLAY : M.flocDrho(d);
  function now() { const d = Math.pow(10, num('c2D')) * 1e-6, T = num('c2T'), k = radio('c2k'), rate = num('c2R') / 3600; return { d, T, k, rate, v: M.settle(d, dr(k, d), T) }; }
  function sync() {
    const p = now(), q = M.caught(p.v, p.rate); put('#c2Do', u('um', M.sig(p.d * 1e6, 2))); put('#c2To', u('c', p.T)); put('#c2Ro', u('mh', fmt(num('c2R'), 1)));
    put('#c2V', u('mms', M.sig(p.v * 1e3, 2))); put('#c2S', span(2 / p.v)); put('#c2C', u('pct', q < 0.01 ? '< 1' : fmt(q * 100, 0))); say('#c2Say', 'ch2.say.' + (q >= 1 ? 'all' : q < 0.05 ? 'none' : 'part'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = now(), f = frame(w, h, [28, 20, 44, 54], 0, 3, -4, 2.3); grid(c, f, [0, 1, 2, 3], [-4, -3, -2, -1, 0, 1, 2], v => fmt(Math.pow(10, v)), v => trim(Math.pow(10, v))); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const pts = k => { const o = []; for (let i = 0; i <= 90; i++) { const x = i / 30, d = Math.pow(10, x) * 1e-6; o.push([x, Math.log10(M.settle(d, dr(k, d), p.T) * 1e3)]); } return o; };
    curve(c, f, pts('one'), C.red, p.k === 'one' ? 3 : 1.6); curve(c, f, pts('floc'), C.gold, p.k === 'floc' ? 3 : 1.6); hline(c, f, Math.log10(p.rate * 1e3), C.cyan);
    dot(c, f.X(num('c2D')), f.Y(Math.log10(p.v * 1e3)), 6, p.k === 'one' ? C.red : C.gold); legend(c, f, [[C.red, t('ch2.cv.one')], [C.gold, t('ch2.cv.floc')], [C.cyan, t('ch2.cv.tank')]]);
  } });
  bind(S, sync, ['c2D', 'c2T', 'c2R'], ['c2k']);
})();

/* ───────── ch3: the sand bed ───────── */
(() => {
  const cv = $('#c3Cv'), now = () => ({ stick: num('c3S') / 100, dc: num('c3G') / 1000, L: num('c3L'), U: num('c3U') / 3600 });
  const pc = v => u('pct', v > 0 && v < 0.01 ? '< 1' : fmt(v * 100, 0));
  function sync() {
    const p = now(), b = M.pass({ ...p, dp: 1e-6 }), W = M.weakest(p); put('#c3So', u('pct', num('c3S'))); put('#c3Go', u('mm', fmt(num('c3G'), 1))); put('#c3Lo', u('m', fmt(num('c3L'), 1))); put('#c3Uo', u('mh', num('c3U')));
    put('#c3A', pc(M.pass({ ...p, dp: 2e-8 }))); put('#c3B', pc(b)); put('#c3C', pc(M.pass({ ...p, dp: 2e-5 }))); put('#c3W', u('um', fmt(W.dp * 1e6, 1))); say('#c3Say', 'ch3.say.' + (p.stick < 0.3 ? 'stick' : b < 0.5 ? 'good' : 'weak'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = now(), f = frame(w, h, [28, 16, 44, 44], -2, 1.5, 0, 100), pts = []; grid(c, f, [-2, -1, 0, 1], [0, 25, 50, 75, 100], v => trim(Math.pow(10, v)), String); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    for (let i = 0; i <= 140; i++) { const x = -2 + 3.5 * i / 140; pts.push([x, M.pass({ ...p, dp: Math.pow(10, x) * 1e-6 }) * 100]); } curve(c, f, pts, C.gold, 3);
    for (const [d, col] of [[2e-8, C.cyan], [1e-6, C.red], [2e-5, C.green]]) dot(c, f.X(Math.log10(d * 1e6)), f.Y(M.pass({ ...p, dp: d }) * 100), 6, col);
  } });
  bind(S, sync, ['c3S', 'c3G', 'c3L', 'c3U']);
})();

/* ───────── ch4: concentration times time ───────── */
(() => {
  const cv = $('#c4Cv'), now = () => ({ C: num('c4C'), time: num('c4M'), bf: Number(radio('c4b')), T: num('c4T'), pH: num('c4P') }), top = (v, m) => v >= m ? t('ch4.over', { v: m }) : fmt(v, 1);
  function sync() {
    const p = now(), K = M.kill(p); put('#c4Co', u('mgl', fmt(p.C, 1))); put('#c4Mo', u('min', p.time)); put('#c4To', u('c', p.T)); put('#c4Po', fmt(p.pH, 1));
    put('#c4X', u('ct', fmt(K.ct, K.ct < 10 ? 1 : 0))); put('#c4V', top(K.v, 4)); put('#c4G', top(K.g, 3)); say('#c4Say', 'ch4.say.' + (K.v < 4 ? 'low' : K.g < 3 ? 'mid' : 'high'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = now(), f = frame(w, h, [28, 14, 44, 58], 0, 240, -4.6, 1.1); grid(c, f, [0, 60, 120, 180, 240], [0, -1, -2, -3, -4], String, v => ['100%', '10%', '1%', '0.1%', '0.01%'][-v]); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    const g = M.kill({ ...p, time: 1 }), cut = (r, m) => { const e = Math.min(240, m / r); return [[0, 0], [e, -r * e]]; };
    curve(c, f, [[0, 0], [240, 0]], C.violet, 2.5); curve(c, f, cut(g.v, 4), C.cyan, 3); curve(c, f, cut(g.g, 3), C.red, 3); curve(c, f, [[p.time, 0.2], [p.time, -4.6]], C.gold, 1.6, [4, 4]);
    dot(c, f.X(p.time), f.Y(-Math.min(4, g.v * p.time)), 5, C.cyan); dot(c, f.X(p.time), f.Y(-Math.min(3, g.g * p.time)), 5, C.red); legend(c, f, [[C.cyan, t('ch4.cv.v')], [C.red, t('ch4.cv.g')], [C.violet, t('ch4.cv.k')]]);
  } });
  bind(S, sync, ['c4C', 'c4M', 'c4T', 'c4P'], ['c4b']);
})();

/* ───────── ch5: chlorine along a pipe ───────── */
(() => {
  const cv = $('#c5Cv'), now = () => ({ C0: num('c5C'), o: { k20: num('c5K'), T: num('c5T'), v: num('c5V'), d: num('c5D') / 1000, kw: radio('c5w') === 'old' ? 0.3 : 0 } });
  function sync() {
    const { C0, o } = now(), ten = M.residual(C0, o, 1e4), far = M.reach(C0, o, 0.2) / 1000; put('#c5Co', u('mgl', fmt(C0, 2))); put('#c5To', u('c', o.T)); put('#c5Vo', u('ms', fmt(o.v, 2))); put('#c5Do', u('mm', num('c5D'))); put('#c5Ko', u('pd', fmt(o.k20, 1)));
    put('#c5H', span(1e4 / o.v)); put('#c5L', u('mgl', ten < 0.01 ? '< 0.01' : fmt(ten, 2))); put('#c5R', far > 40 ? t('ch5.far') : u('km', fmt(far, 1))); say('#c5Say', 'ch5.say.' + (ten >= 0.2 ? 'ok' : ten >= 0.05 ? 'mid' : 'low'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { C0, o } = now(), top = Math.max(0.8, Math.ceil(C0 * 5 + 0.5) / 5), f = frame(w, h, [28, 40, 44, 44], 0, 40, 0, top), pts = []; grid(c, f, [0, 10, 20, 30, 40], ticks(top, 4), String, v => fmt(v, 1)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    hline(c, f, 0.2, C.gold); hline(c, f, 0.05, C.red); text(c, t('ch5.cv.who'), f.R + 6, f.Y(0.2) - 2, C.gold); text(c, t('ch5.cv.gb'), f.R + 6, f.Y(0.05) + 1, C.red);
    for (let i = 0; i <= 120; i++) pts.push([i / 3, M.residual(C0, o, i / 3 * 1000)]); curve(c, f, pts, C.cyan, 3); dot(c, f.X(10), f.Y(M.residual(C0, o, 1e4)), 6, C.cyan);
  } });
  bind(S, sync, ['c5C', 'c5T', 'c5V', 'c5D', 'c5K'], ['c5w']);
})();

/* ───────── ch6: one day of a tower ───────── */
(() => {
  const cv = $('#c6Cv'); let R = null, vol = 0;
  function sync() {
    const o = { pump: num('c6P') / 100, vol: num('c6V'), H: num('c6H'), d: num('c6D') / 1000 }; vol = o.vol; R = M.tower(o); const lo = Math.max(0, R.low), s = R.short > 0 ? 'short' : R.floors < M.topFloor(o.H) - (vol ? 1 : 2) ? 'pipe' : vol === 0 ? 'none' : 'ok';
    put('#c6Po', u('pct', num('c6P'))); put('#c6Vo', u('m3', fmt(vol))); put('#c6Ho', u('m', o.H)); put('#c6Do', u('mm', num('c6D')));
    put('#c6L', t('u.kpa', { v: fmt(lo, 0), k: fmt(M.kPa(lo), 0) })); put('#c6F', R.floors ? u('floor', R.floors) : t('none')); put('#c6M', vol ? u('pct', fmt(R.minV / vol * 100, 0)) : t('none')); put('#c6S', R.short ? u('hour', fmt(R.short, 1)) : t('none')); say('#c6Say', 'ch6.say.' + s);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), xs = [0, 6, 12, 18, 24], half = (h - 116) / 2, hr = i => i / 60, every = R.out.filter((_, i) => i % 6 === 0);
    const f = frame(w, 28 + half, [28, 12, 0, 40], 0, 24, 0, 90); grid(c, f, [], [0, 30, 60], String, String); axes(c, f, '', t('ch6.cv.q'));
    curve(c, f, every.map(p => [p.h, p.q * 1000]), C.cyan, 2.6); curve(c, f, every.map(p => [p.h, p.inn * 1000]), C.gold, 2.6); legend(c, f, [[C.cyan, t('ch6.cv.use')], [C.gold, t('ch6.cv.pump')]]);
    const top = Math.max(40, Math.ceil(R.high / 20) * 20), y0 = 28 + half + 44, g = frame(w, y0 + half, [y0, 12, 0, 40], 0, 24, 0, top);
    let from = null; const red = e => { c.fillStyle = 'rgba(240,122,109,.35)'; c.fillRect(g.X(from), g.T, g.X(e) - g.X(from), g.B - g.T); }; R.out.forEach((p, i) => { if (p.lack && from == null) from = hr(i); if (!p.lack && from != null) { red(hr(i)); from = null; } }); if (from != null) red(24);
    grid(c, g, xs, [0, top / 2, top], String, String); axes(c, g, t('ch6.cv.x'), t('ch6.cv.h'));
    let seg = []; const flush = () => { if (seg.length > 1) curve(c, g, seg, C.violet, 3); seg = []; }; for (const p of every) p.lack ? flush() : seg.push([p.h, p.head]); flush();
    if (R.short) { legend(c, g, [[C.red, t('ch6.cv.short')]]); }
  } });
  bind(S, sync, ['c6P', 'c6V', 'c6H', 'c6D']);
})();

/* ───────── ch7: closing a valve ───────── */
(() => {
  const cv = $('#c7Cv'); let R = null; const bars = m => u('bar', fmt(M.kPa(m) / 100, 1));
  function sync() {
    const o = { mat: radio('c7m'), Tc: num('c7T'), v0: num('c7V'), L: num('c7L') }; R = M.hammer(o); put('#c7To', u('sec', fmt(o.Tc, 2))); put('#c7Vo', u('ms', fmt(o.v0, 1))); put('#c7Lo', u('m', o.L));
    put('#c7P', u('sec', fmt(R.period, 1))); put('#c7R', bars(R.rise)); put('#c7F', bars(R.full)); put('#c7N', R.lo < -10 ? t('ch7.vac') : u('m', fmt(R.lo, 0))); say('#c7Say', 'ch7.say.' + (o.Tc <= R.period ? 'slam' : R.rise > 0.25 * R.full ? 'some' : 'calm'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = Math.max(80, R.hi * 1.36), f = frame(w, h, [28, 14, 44, 46], 0, R.end, -20, top); grid(c, f, ticks(R.end, 5).filter(x => x <= R.end * 0.97), ticks(top, 4).filter(v => v <= top), v => trim(v), v => fmt(v)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    hline(c, f, R.H0, C.mute, [2, 4]); hline(c, f, -10, C.red); curve(c, f, R.trace.map(p => [p[0], Math.max(-10, p[1])]), C.gold, 2.6); legend(c, f, [[C.mute, t('ch7.cv.h0')], [C.red, t('ch7.cv.vac')]]);
  } });
  bind(S, sync, ['c7T', 'c7V', 'c7L'], ['c7m']);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
