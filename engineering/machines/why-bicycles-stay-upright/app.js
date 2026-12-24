/* Why bicycles stay upright: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.BikeModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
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
function ticks(max, n) { const raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12); const out = []; for (let v = 0; v <= max * 1.0001; v += s) out.push(v); return out; }
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const vline = (c, f, x, col) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
const GREY = '#5b647a';

const memo = fn => { let k = null, v = null; return P => { const q = JSON.stringify(P); if (q !== k) { k = q; v = fn(P); } return v; }; };
function arrow(c, x1, y1, x2, y2, col, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1); if (l < 3) return; const h = Math.min(12, l * 0.7);
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.7 * Math.cos(a), y2 - h * 0.7 * Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); for (const d of [0.45, -0.45]) c.lineTo(x2 - h * Math.cos(a + d), y2 - h * Math.sin(a + d)); c.closePath(); c.fill();
}
const hline = (c, f, y, col, dash) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash(dash || [5, 5]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const DEG = M.DEG, band = (c, f, a, b, col) => { const x = Math.max(f.L, f.X(a)), y = Math.min(f.R, f.X(b)); if (y > x) { c.fillStyle = col; c.fillRect(x, f.T, y - x, f.B - f.T); } }, GREEN = 'rgba(122,214,160,.16)';
const zero = (c, f) => { c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke(); };
const growthLine = m => { const p = []; for (let k = 0; k <= 36; k += 0.25) p.push([k, M.mode(m, k / 3.6).rate]); return p; };
const step5 = max => ticks(max, 4), dec = a => (a.some(x => Math.abs(x - Math.round(x)) > 1e-9) ? 1 : 0);

/* ───────── ch1: push a bicycle ───────── */
(() => {
  const a = $('#c1Cv'), b = $('#c1Ch'), STD = M.matrices(), base = growthLine(STD), rg = M.ranges(STD)[0].map(v => v * 3.6);
  const read = () => { const coast = radio('c1w') === 'coast'; return { v: num('c1V') / 3.6, dphi0: num('c1P') * DEG, dec: coast ? 0.1 : 0, T: coast ? 40 : 10 }; }, run = memo(M.roll);
  function sync() {
    const P = read(), X = run(P), g = M.mode(STD, P.v);
    put('#c1Vo', u('kmh', num('c1V'))); put('#c1Po', u('dps', num('c1P')));
    put('#c1R', u('ps', fmt(g.rate, 2))); put('#c1K', u('deg', fmt(Math.min(X.peak / DEG, 20), 1))); put('#c1H', X.fell == null ? u('deg', fmt(X.heading / DEG, 0)) : '—'); put('#c1E', X.fell == null ? t('ch1.up') : t('ch1.fellat', { v: fmt(X.fell, 1) }));
    putHTML('#c1Say', t('ch1.say.' + M.told(P, X, g), { t: fmt(X.fell, 1), v: fmt(X.vEnd * 3.6, 0), d: fmt(Math.LN2 / g.rate, 0) }));
  }
  const S = reg([a, b], { draw() {
    const P = read(), X = run(P);
    { const { c, w, h } = fit(a), f = frame(w, h, [44, 16, 42, 40], 0, P.T, -20, 20); grid(c, f, P.T > 10 ? [0, 10, 20, 30, 40] : [0, 2, 4, 6, 8, 10], [-20, -10, 0, 10, 20], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch1.cv.x'), ''); label(c, t('ch1.cv.y'), f.L, 12, C.mute); zero(c, f);
      curve(c, f, X.pts.map(p => [p[0], p[2] / DEG]), C.cyan, 2); curve(c, f, X.pts.map(p => [p[0], p[1] / DEG]), C.gold, 3);
      label(c, t('ch1.cv.lean'), f.L + 8, 32, C.gold); label(c, t('ch1.cv.steer'), f.R - 8, 32, C.cyan, 'right');
      if (X.fell != null) { const e = X.pts[X.pts.length - 1], x = f.X(e[0]), r = x > f.R - 60; dot(c, x, f.Y(Math.max(-20, Math.min(20, e[1] / DEG))), 6, C.red); label(c, t('ch1.cv.fell'), x + (r ? -12 : 12), f.Y(e[1] > 0 ? 15 : -15), C.red, r ? 'right' : 'left'); } }
    { const { c, w, h } = fit(b), f = frame(w, h, [28, 16, 42, 40], 0, 36, -2, 4); band(c, f, rg[0], rg[1], GREEN); grid(c, f, [0, 9, 18, 27, 36], [-2, 0, 2, 4], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch1.cv.x2'), t('ch1.cv.y2')); zero(c, f); curve(c, f, base, C.gold, 3);
      label(c, t('ch1.cv.ok'), f.X((rg[0] + rg[1]) / 2), f.B - 12, C.green, 'center'); const k = P.v * 3.6, r = M.mode(STD, P.v).rate;
      if (P.dec) { c.strokeStyle = C.cyan; c.lineWidth = 3; const e = X.vEnd * 3.6; arrow(c, f.X(k), f.Y(3.4), f.X(e), f.Y(3.4), C.cyan, 3); }
      vline(c, f, k, C.mute); dot(c, f.X(k), f.Y(Math.max(-2, Math.min(4, r))), 6, r > 0 ? C.red : C.green); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c1V', 'c1P'], go); onRadio('c1w', go); langHooks.push(sync); sync();
})();

/* ───────── ch2: take the effects away ───────── */
(() => {
  const cv = $('#c2Cv'), STD = M.matrices(), base = growthLine(STD), r0 = M.ranges(STD)[0].map(v => v * 3.6);
  const read = () => (radio('c2b') === 'tms' ? { tms: true } : { spin: num('c2S') / 100, c: num('c2C') / 100, xH: num('c2X') });
  const calc = memo(P => { const m = P.tms ? M.TMSM : M.altered(P), r = M.ranges(m)[0]; return { line: growthLine(m), r: r ? r.map(v => (v == null ? null : v * 3.6)) : null }; });
  function sync() {
    const P = read(), X = calc(P), a = X.r && fmt(X.r[0], 1), b = X.r && X.r[1] != null && fmt(X.r[1], 1);
    put('#c2So', u('pct', num('c2S'))); put('#c2Co', u('cm', fmt(num('c2C'), 0))); put('#c2Xo', u('m', fmt(num('c2X'), 2)));
    put('#c2R', !X.r ? t('ch2.none') : b ? t('ch2.range', { a, b }) : t('ch2.from', { a })); put('#c2G', P.tms ? t('ch2.cancel') : u('pct', num('c2S'))); put('#c2T', u('cm', P.tms ? fmt(-0.4, 1) : fmt(num('c2C'), 0)));
    const std = !P.tms && P.spin === 1 && Math.abs(P.c - 0.08) < 1e-9 && Math.abs(P.xH - 0.9) < 1e-9;
    putHTML('#c2Say', t('ch2.say.' + (P.tms ? 'tms' : std ? 'base' : !X.r ? 'none' : b ? 'some' : 'open'), { a, b, a0: fmt(r0[0], 1), b0: fmt(r0[1], 1) }));
    for (const id of ['c2S', 'c2C', 'c2X']) document.getElementById(id).disabled = !!P.tms;
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = calc(read()), f = frame(w, h, [28, 16, 42, 40], 0, 36, -3, 7), hi = X.r && (X.r[1] == null ? 36 : X.r[1]); if (X.r) band(c, f, X.r[0], hi, GREEN);
    grid(c, f, [0, 9, 18, 27, 36], [-2, 0, 2, 4, 6], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y')); zero(c, f); curve(c, f, base, GREY, 3); curve(c, f, X.line, C.gold, 3);
    label(c, t('ch2.cv.std'), f.R - 8, f.T + 14, C.mute, 'right'); c.strokeStyle = GREY; c.lineWidth = 3; const tw = c.measureText(t('ch2.cv.std')).width; c.beginPath(); c.moveTo(f.R - tw - 40, f.T + 14); c.lineTo(f.R - tw - 14, f.T + 14); c.stroke();
    if (X.r) { const hw = c.measureText(t('ch2.cv.ok')).width / 2 + 4; label(c, t('ch2.cv.ok'), Math.max(f.L + hw, Math.min(f.R - hw, f.X((X.r[0] + hi) / 2))), f.B - 12, C.green, 'center'); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2S', 'c2C', 'c2X'], go); onRadio('c2b', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: start a right turn ───────── */
(() => {
  const a = $('#c4Cv'), b = $('#c4Ch'), read = () => ({ v: num('c4V') / 3.6, R: num('c4R'), T: num('c4T'), way: radio('c4w') }), run = memo(M.turn);
  function sync() {
    const P = read(), X = run(P), st = P.way === 'straight', L = fmt(X.lean / DEG, 0);
    put('#c4Vo', u('kmh', num('c4V'))); put('#c4Ro', u('m', num('c4R'))); put('#c4To', u('s', fmt(P.T, 1))); document.getElementById('c4T').disabled = st;
    put('#c4L', u('deg', fmt(X.lean / DEG, 1))); put('#c4W', u('cm', fmt(X.wrong * 100, 1))); put('#c4S', u('deg', fmt(X.wrongSteer / DEG, 1))); put('#c4G', u('pct', fmt(X.grip * 100, 0)));
    putHTML('#c4Say', t('ch4.say.' + M.turnTold(X), { w: fmt(X.wrong * 100, 1), s: fmt(X.wrongSteer / DEG, 1), l: L, g: fmt(X.grip * 100, 0), t: fmt(X.fell, 1) }));
  }
  const S = reg([a, b], { draw() {
    const P = read(), X = run(P), st = P.way === 'straight', pts = X.pts;
    { const { c, w, h } = fit(a), lo = Math.max(12, X.wrong * 100 * 1.5), top = st ? 100 : lo * 3, xm = st ? Math.min(20, pts[pts.length - 1][5] * 1.15) : (() => { const q = pts.find(p => p[6] * 100 > top) || pts[pts.length - 1]; return q[5] * 1.05; })();
      const f = frame(w, h, [28, 16, 42, 48], 1, Math.max(xm, 3), top, -lo), g = step5(top), xs = ticks(Math.max(xm, 3) - 1, 4), cut = st ? -1 : pts.findIndex(p => p[6] * 100 > top * 1.1); f.X = x => f.L + (f.R - f.L) * (x - 1) / (Math.max(xm, 3) - 1);
      grid(c, f, xs.map(x => x + 1), [...g.slice(1).filter(y => y < lo * 0.95).map(y => -y), ...g], x => fmt(x - 1, dec(xs)), y => fmt(y, dec(g))); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y')); zero(c, f);
      curve(c, f, (cut < 0 ? pts : pts.slice(0, cut + 1)).map(p => [p[5], p[6] * 100]), C.cyan, 3); if (X.fell != null) { const e = pts[pts.length - 1], x = f.X(e[5]), y = Math.min(f.B - 6, f.Y(e[6] * 100)); dot(c, x, y, 6, C.red); label(c, t('ch4.cv.fell'), x - 12, Math.min(f.B - 14, y + 2), C.red, 'right'); } }
    { const { c, w, h } = fit(b), L = X.lean / DEG, end = st ? Math.min(5, X.fell == null ? 5 : X.fell * 1.2) : Math.min(5, P.T + 1), hi = st ? 20 : Math.max(5, L * 1.15), lo = st ? -45 : -Math.max(2, hi * 0.25), f = frame(w, h, [44, 16, 42, 40], 0, end, lo, hi), ys = st ? [-45, -30, -15, 0, 15] : [...step5(hi).slice(1).filter(y => y < -lo).map(y => -y), ...step5(hi)];
      grid(c, f, ticks(end, 4), ys, x => fmt(x, dec(ticks(end, 4))), y => fmt(y, dec(ys))); axes(c, f, t('ch4.cv.x2'), ''); label(c, t('ch4.cv.y2'), f.L, 12, C.mute); label(c, t('ch4.cv.lean'), f.L + 8, 32, C.gold); label(c, t('ch4.cv.steer'), f.R - 8, 32, C.cyan, 'right'); zero(c, f);
      curve(c, f, pts.map(p => [p[0], p[2] / DEG]), C.cyan, 2.5); curve(c, f, pts.map(p => [p[0], p[1] / DEG]), C.gold, 3); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4V', 'c4R', 'c4T'], go); onRadio('c4w', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: gears ───────── */
(() => {
  const a = $('#c7Cv'), b = $('#c7Ch'), read = () => ({ ring: num('c7A'), cog: num('c7B'), v: num('c7V') / 3.6, slope: num('c7Q') / 100 });
  function sync() {
    const X = M.gear(read()); put('#c7Ao', u('teeth', num('c7A'))); put('#c7Bo', u('teeth', num('c7B'))); put('#c7Vo', u('kmh', num('c7V'))); put('#c7Qo', u('pct', num('c7Q')));
    put('#c7D', u('m', fmt(X.dev, 1))); put('#c7R', u('rpm', fmt(X.rpm, 0))); put('#c7F', u('n', fmt(X.pedal, 0))); put('#c7P', u('w', fmt(X.power, 0)));
    putHTML('#c7Say', t('ch7.say.' + M.gearTold(X), { r: fmt(X.rpm, 0), f: fmt(X.pedal, 0), k: fmt(X.pedal / M.G, 0) }));
  }
  const S = reg([a, b], { draw() {
    const P = read(), X = M.gear(P);
    { const { c, w, h } = fit(a), s = (h - 56) / 104, y = (h - 28) / 2, x1 = w / 2 - Math.min(110, w * 0.26), x2 = Math.min(w / 2 + Math.min(110, w * 0.26), w - 12 - P.ring * s), r1 = P.cog * s, r2 = P.ring * s, al = Math.asin((r2 - r1) / (x2 - x1));
      c.strokeStyle = C.mute; c.lineWidth = 3; for (const m of [1, -1]) { const nx = -Math.sin(al), ny = -m * Math.cos(al); c.beginPath(); c.moveTo(x1 + r1 * nx, y + r1 * ny); c.lineTo(x2 + r2 * nx, y + r2 * ny); c.stroke(); }
      for (const [x, r, n, col] of [[x1, r1, P.cog, C.cyan], [x2, r2, P.ring, C.gold]]) { c.fillStyle = C.bg; c.beginPath(); for (let i = 0; i < n * 2; i++) { const q = i / n * Math.PI, R = r + (i % 2 ? 2.5 : -1.5); i ? c.lineTo(x + R * Math.cos(q), y + R * Math.sin(q)) : c.moveTo(x + R, y); } c.closePath(); c.fill(); c.strokeStyle = col; c.lineWidth = 2; c.stroke(); dot(c, x, y, 3, col); }
      label(c, t('ch7.cv.rear', { v: P.cog }), x1, h - 14, C.cyan, 'center'); label(c, t('ch7.cv.front', { v: P.ring }), x2, h - 14, C.gold, 'center'); }
    { const { c, w, h } = fit(b), foot = 2 * Math.PI * M.CRANK, top = Math.max(100, X.pedal, X.F) * 1.2, f = frame(w, h, [28, 16, 42, 48], 0, 10.5, 0, top); grid(c, f, [0, 2, 4, 6, 8, 10], ticks(top, 4), x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      const box = (x, y, col, bg) => { c.fillStyle = bg; c.fillRect(f.L, f.Y(y), f.X(x) - f.L, f.B - f.Y(y)); c.strokeStyle = col; c.lineWidth = 2.5; c.strokeRect(f.L, f.Y(y), f.X(x) - f.L, f.B - f.Y(y)); };
      box(foot, X.pedal, C.cyan, 'rgba(99,199,230,.18)'); box(X.dev, X.F, C.gold, 'rgba(233,185,73,.18)');
      const yf = f.Y(X.pedal), yr = f.Y(X.F); label(c, t('ch7.cv.foot'), f.X(foot) + 8, X.pedal > X.F ? Math.min(yf + 10, yr - 12) : yf + 10, C.cyan); const rx = f.X(X.dev), out = rx + 8 + c.measureText(t('ch7.cv.road')).width > w - 4;
      if (out) label(c, t('ch7.cv.road'), rx, yr - 10, C.gold, 'right'); else label(c, t('ch7.cv.road'), rx + 8, yr < f.B - 24 ? (yr + f.B) / 2 : f.B - 12, C.gold); }
  } });
  onIn(['c7A', 'c7B', 'c7V', 'c7Q'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch8: where the power goes ───────── */
(() => {
  const a = $('#c8Cv'), b = $('#c8Ch'), read = () => ({ P: num('c8P'), slope: num('c8Q') / 100, wind: num('c8W'), who: radio('c8w') === 'race' ? M.SPORT : M.CITY }), KEYS = [['air', C.cyan], ['tyre', C.violet], ['hill', C.red], ['drive', C.mute]];
  function sync() {
    const P = read(), X = M.speedFor(P), k = M.powerTold(X), two = M.speedFor(Object.assign({}, P, { P: 2 * P.P }));
    put('#c8Po', u('w', P.P)); put('#c8Qo', u('pct', fmt(num('c8Q'), 1))); put('#c8Wo', u('mps', P.wind));
    put('#c8V', u('kmh', fmt(X.v * 3.6, 1))); put('#c8A', u('w', fmt(X.air, 0))); put('#c8T', u('w', fmt(X.tyre, 0))); put('#c8H', u('w', fmt(X.hill, 0)));
    putHTML('#c8Say', t('ch8.say.' + k, { s: fmt(X[k] / P.P * 100, 0), v: fmt(two.v * 3.6, 0) }));
  }
  const S = reg([a, b], { draw() {
    const P = read(), X = M.speedFor(P);
    { const { c, w, h } = fit(a), L = 14, W = w - 28; let x = L; for (const [k, col] of KEYS) { const q = X[k] / P.P * W; c.fillStyle = col; c.fillRect(x, 16, q, 40); x += q; }
      const tw = KEYS.map(([k]) => c.measureText(t('ch8.cv.' + k)).width + 14), gap = Math.min(28, (W - tw.reduce((p, q) => p + q, 0)) / 3); let lx = L; KEYS.forEach(([k, col], i) => { c.fillStyle = col; c.fillRect(lx, h - 34, 10, 10); label(c, t('ch8.cv.' + k), lx + 14, h - 29, C.ink); lx += tw[i] + gap; }); }
    { const { c, w, h } = fit(b), top = Math.max(200, P.P * 1.25), f = frame(w, h, [44, 16, 42, 48], 0, 50, 0, top), r = v => M.resist(v / 3.6, 0, 0, P.who), A = [], B = [], D = []; for (let v = 0; v <= 50; v++) { const q = r(v), s = v / 3.6 / M.DRIVE; A.push([v, q.air * s]); B.push([v, q.tyre * s]); D.push([v, (q.air + q.tyre) * s]); }
      grid(c, f, [0, 10, 20, 30, 40, 50], ticks(top, 4), x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch8.cv.x'), ''); label(c, t('ch8.cv.y'), f.L, 12, C.mute); label(c, t('ch8.cv.flat'), f.R, 12, C.mute, 'right');
      label(c, t('ch8.cv.sum'), f.L + 8, 32, C.gold); label(c, t('ch8.cv.air'), f.L + (f.R - f.L) / 2, 32, C.cyan, 'center'); label(c, t('ch8.cv.tyre'), f.R - 8, 32, C.violet, 'right');
      curve(c, f, B, C.violet, 2.5); curve(c, f, A, C.cyan, 2.5); curve(c, f, D, C.gold, 3); hline(c, f, P.P, C.mute); if (X.v * 3.6 < 50) dot(c, f.X(X.v * 3.6), f.Y(P.P), 6, C.gold); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8P', 'c8Q', 'c8W'], go); onRadio('c8w', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: brakes ───────── */
(() => {
  const a = $('#c9Cv'), b = $('#c9Ch'), read = () => ({ front: num('c9F') / 100, rear: num('c9R') / 100, mu: num('c9M') });
  function sync() {
    const P = read(), X = M.brake(P), k = M.brakeTold(X);
    put('#c9Fo', u('pct', num('c9F'))); put('#c9Ro', u('pct', num('c9R'))); put('#c9Mo', fmt(P.mu, 2));
    put('#c9A', u('g', fmt(X.a, 2))); put('#c9N', u('pct', fmt(X.Nr * 100, 0))); put('#c9X', u('g', fmt(M.rearOnly({ mu: P.mu }), 2)));
    putHTML('#c9Say', t('ch9.say.' + k, { f: fmt(X.Nf * 100, 0), n: fmt(X.Nr * 100, 0), a: fmt(X.a, 2) }));
  }
  const S = reg([a, b], { draw() {
    const P = read(), X = M.brake(P), k = M.brakeTold(X);
    { const { c, w, h } = fit(a), gy = h - 84, s = Math.min((gy - 24) / 1.35, (w - 60) / 1.75), xr = w / 2 - s / 2, xf = w / 2 + s / 2, r = 0.33 * s, Y = m => gy - m * s;
      c.strokeStyle = C.line; c.lineWidth = 2; c.beginPath(); c.moveTo(12, gy); c.lineTo(w - 12, gy); c.stroke(); c.save(); c.translate(xf, gy); if (X.flips) c.rotate(0.2); c.translate(-xf, -gy);
      const ln = (p, col, q) => { c.strokeStyle = col; c.lineWidth = q; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); p.forEach((z, i) => (i ? c.lineTo(xr + z[0] * s, Y(z[1])) : c.moveTo(xr + z[0] * s, Y(z[1])))); c.stroke(); };
      for (const [x, bad] of [[xr, X.skidR], [xf, X.skidF]]) { c.strokeStyle = bad ? C.red : C.mute; c.lineWidth = 4; c.beginPath(); c.arc(x, gy - r - 2, r, 0, Math.PI * 2); c.stroke(); }
      ln([[0, 0.33], [0.42, 0.3], [0.27, 0.8], [0, 0.33]], C.dimfill, 4); ln([[0.42, 0.3], [0.8, 0.78], [0.29, 0.72]], C.dimfill, 4); ln([[1, 0.33], [0.78, 0.92], [0.86, 0.96]], C.dimfill, 4);
      ln([[0.27, 0.86], [0.5, 0.62], [0.45, 0.2]], GREY, 7); ln([[0.27, 0.88], [0.5, 1.2], [0.84, 0.97]], GREY, 7); dot(c, xr + 0.56 * s, Y(1.33), 0.09 * s, GREY); dot(c, xr + 0.4 * s, Y(0.85), 6, C.gold); c.restore(); c.lineCap = 'butt';
      const U = 44; if (X.Nr > 0.02) arrow(c, xr, gy + 6 + U * X.Nr + 2, xr, gy + 5, C.cyan, 4); arrow(c, xf, gy + 6 + U * X.Nf + 2, xf, gy + 5, C.gold, 4); label(c, t('ch9.cv.rear', { v: fmt(X.Nr * 100, 0) }), xr, h - 14, C.cyan, 'center'); label(c, t('ch9.cv.front', { v: fmt(X.Nf * 100, 0) }), xf, h - 14, C.gold, 'center'); }
    { const { c, w, h } = fit(b), f = frame(w, h, [28, 16, 42, 40], 0, 100, 0, 1), p = []; for (let q = 0; q <= 100; q++) p.push([q, M.brake({ front: q / 100, rear: P.rear, mu: P.mu }).a]);
      grid(c, f, [0, 25, 50, 75, 100], [0, 0.2, 0.4, 0.6, 0.8, 1], x => fmt(x, 0), y => fmt(y, 1)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y')); hline(c, f, X.over, C.red); { const left = P.front >= 0.5; label(c, t('ch9.cv.over'), left ? f.L + 8 : f.R - 4, f.Y(X.over) - 11, C.red, left ? 'left' : 'right'); } curve(c, f, p, C.gold, 3);
      vline(c, f, P.front * 100, C.mute); dot(c, f.X(P.front * 100), f.Y(X.a), 6, k === 'grip' || k === 'none' ? C.gold : C.red); }
  } });
  onIn(['c9F', 'c9R', 'c9M'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
