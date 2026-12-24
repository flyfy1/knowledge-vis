/* How are underwater tunnels built: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TunnelModels;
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

function arrow(c, x1, y1, x2, y2, col, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1); if (l < 3) return; const h = Math.min(12, l * 0.7);
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.7 * Math.cos(a), y2 - h * 0.7 * Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); for (const d of [0.45, -0.45]) c.lineTo(x2 - h * Math.cos(a + d), y2 - h * Math.sin(a + d)); c.closePath(); c.fill();
}
const poly = (c, P, fill, line, w) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = w || 1.5; c.stroke(); } };
const hline = (c, f, y, col, dash) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash(dash || [5, 5]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

/* ───────── ch4: hold the face ───────── */
(() => {
  const a = $('#c4Cv'), b = $('#c4Ch'), read = () => ({ hw: num('c4H'), c: num('c4C'), D: num('c4D'), p: num('c4P') }), MAXP = 1300;
  function sync() {
    const X = M.face(read()), P = X.p, k = v => u('kpa', fmt(v, 0));
    put('#c4Ho', u('m', fmt(P.hw, 0))); put('#c4Co', u('m', fmt(P.c, 0))); put('#c4Do', u('m', fmt(P.D, 0))); put('#c4Po', k(P.p));
    put('#c4L', k(X.lo)); put('#c4U', k(X.hi)); put('#c4R', k(X.room)); put('#c4Y', k(P.p - X.lo));
    putHTML('#c4Say', t('ch4.say.' + X.out, { v: fmt(X.out === 'in' ? X.lo - P.p : X.out === 'up' ? P.p - X.hi : P.p - X.lo, 1) }));
  }
  const S = reg([a, b], { draw() {
    const X = M.face(read()), P = X.p, bad = X.out === 'in' || X.out === 'open' || X.out === 'up';
    { const { c, w, h } = fit(a), bed = 56, s = Math.min((h - bed - 10) / (P.c + P.D + 2), 11), top = bed + P.c * s, d = P.D * s, fx = w * 0.5, mid = top + d / 2;
      c.fillStyle = 'rgba(99,199,230,.16)'; c.fillRect(0, 0, w, bed); c.fillStyle = '#2a2620'; c.fillRect(0, bed, w, h - bed);
      c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, bed); if (X.out === 'up') c.quadraticCurveTo(fx + 20, bed - 18, w, bed); else if (X.out === 'open' || X.out === 'in') c.quadraticCurveTo(fx + 20, bed + Math.min(18, P.c * s * 0.6), w, bed); else c.lineTo(w, bed); c.stroke();
      c.fillStyle = C.bg; c.fillRect(0, top, fx - 16, d); c.fillStyle = P.p === 0 ? C.bg : 'rgba(233,185,73,.35)'; c.fillRect(fx - 16, top, 16, d);
      c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(0, top); c.lineTo(fx, top); c.moveTo(0, top + d); c.lineTo(fx, top + d); c.moveTo(fx - 16, top); c.lineTo(fx - 16, top + d); c.stroke();
      c.strokeStyle = X.out === 'ok' ? C.green : X.out === 'near' ? C.gold : C.red; c.lineWidth = 4; c.beginPath(); c.moveTo(fx, top); c.lineTo(fx, top + d); c.stroke();
      const L = v => 14 + Math.max(0, v) / MAXP * (w * 0.5 - 60);
      for (const q of [0.1, 0.5, 0.9]) { const y = q * P.D, yy = top + q * d; arrow(c, fx + 6 + L(X.waterAt(y)), yy, fx + 6, yy, C.cyan, 2.5); if (P.p > 0) arrow(c, fx - 20 - L(X.supportAt(y)), yy, fx - 20, yy, C.gold, 2.5); }
      if (X.out === 'in' || X.out === 'open') dot(c, fx, top + 3, 5, C.cyan);
      label(c, t('ch4.cv.sea') + ' ' + u('m', fmt(P.hw, 0)), 12, 16, C.cyan); label(c, t('ch4.cv.s'), 12, 38, C.gold); label(c, t('ch4.cv.w'), w - 12, 16, C.cyan, 'right');
      if (P.c * s > 46) label(c, t('ch4.cv.soil') + ' ' + u('m', fmt(P.c, 0)), 12, bed + P.c * s / 2, C.mute); }
    { const { c, w, h } = fit(b), f = frame(w, h, [30, 16, 42, 16], 0, MAXP, 0, 1), y = f.T + 6, H = f.B - y; c.font = FONT;
      const zone = (x0, x1, col) => { c.fillStyle = col; c.fillRect(f.X(x0), y, f.X(Math.min(MAXP, x1)) - f.X(x0), H); };
      zone(0, X.lo, 'rgba(99,199,230,.28)'); zone(X.lo, X.hi, 'rgba(122,214,160,.65)'); zone(X.hi, MAXP, 'rgba(240,122,109,.4)');
      label(c, t('ch4.cv.lo'), f.L, 16, C.cyan); label(c, t('ch4.cv.ok'), w / 2, 16, C.green, 'center'); label(c, t('ch4.cv.hi'), f.R, 16, C.red, 'right');
      for (const v of w < 420 ? [0, 400, 800, 1200] : [0, 200, 400, 600, 800, 1000, 1200]) label(c, fmt(v, 0), f.X(v), f.B + 12, C.mute, v ? 'center' : 'left');
      label(c, t('ch4.cv.x'), f.R, f.B + 30, C.mute, 'right');
      c.strokeStyle = bad ? '#fff' : C.gold; c.lineWidth = 3; c.beginPath(); c.moveTo(f.X(P.p), y - 6); c.lineTo(f.X(P.p), f.B + 2); c.stroke(); }
  } });
  onIn(['c4H', 'c4C', 'c4D', 'c4P'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch6: pump out the joint ───────── */
(() => {
  const cv = $('#c6Cv'), read = () => ({ tube: radio('c6t'), jack: radio('c6j') === 'on', d: num('c6D'), pump: num('c6P') / 100 });
  function sync() {
    const X = M.joint(read()), n = fmt(X.push / 1000, X.push < 1e4 ? 1 : 0);
    put('#c6Do', u('m', fmt(X.p.d, 0))); put('#c6Po', u('pct', fmt(X.p.pump * 100, 0)));
    put('#c6O', u('kpa', fmt(X.out, 0))); put('#c6I', u('kpa', fmt(X.inside, 0))); put('#c6F', u('mn', n)); put('#c6T', u('t', fmt(X.tonnes, 0))); put('#c6S', u('mm', fmt(X.squeeze * 1000, 0)));
    putHTML('#c6Say', t('ch6.say.' + X.state, { n, s: fmt(100 * X.share, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = M.joint(read()), on = X.p.jack, T = 62, B = h - 62, mid = (T + B) / 2, g0 = on ? 26 - X.squeeze * 100 : 44, x0 = w * 0.36, x1 = x0 + g0, xr = w - 74, wet = X.inside / X.out;
    c.fillStyle = 'rgba(99,199,230,.12)'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2620'; c.fillRect(0, B + 6, w, h - B - 6);
    const tube = (l, r, wall) => { c.fillStyle = C.dimfill; c.fillRect(l, T, r - l, B - T); c.fillStyle = C.bg; c.fillRect(l, T + 12, r - l, B - T - 24); c.fillStyle = C.mute; c.fillRect(wall - 3, T + 12, 6, B - T - 24); };
    tube(0, x0, x0 - 10); tube(x1, xr, x1 + 10); c.fillStyle = C.mute; c.fillRect(xr - 13, T + 12, 6, B - T - 24);
    // the chamber between the two bulkheads
    c.fillStyle = C.bg; c.fillRect(x0 - 7, T + 12, g0 + 14, B - T - 24); c.fillStyle = `rgba(99,199,230,${(0.08 + 0.4 * wet).toFixed(2)})`; c.fillRect(x0 - 7, T + 12, g0 + 14, B - T - 24);
    c.fillStyle = C.gold; const gw = on ? g0 : 26; for (const y of [T, B - 12]) c.fillRect(x0, y, gw, 12);
    if (!on) { c.fillStyle = 'rgba(99,199,230,.48)'; for (const y of [T, B - 12]) c.fillRect(x0 + gw, y, g0 - gw, 12); }
    const L = v => v / 515 * 56;
    for (const q of [0.2, 0.4, 0.6, 0.8]) { const y = T + q * (B - T); arrow(c, xr + 6 + 8 + L(X.out), y, xr + 6, y, C.cyan, 3); if (X.inside > 1) arrow(c, x1 + 16, y, x1 + 16 + 8 + L(X.inside), y, C.red, 3); }
    label(c, t('ch6.cv.sea'), w - 10, T - 16, C.cyan, 'right'); label(c, t('ch6.cv.gap'), x0 + g0 / 2, B + 24, C.gold, 'center'); if (X.inside > 1) label(c, t('ch6.cv.mid'), x0 - 10, 20, C.red);
    if (X.push > 0) { const y = mid, l = (xr - x1 - 44) * (0.25 + 0.75 * Math.min(1, X.push / 225000)); arrow(c, xr - 24, y, xr - 24 - l, y, C.green, 6); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6D', 'c6P'], go); onRadio('c6t', go); onRadio('c6j', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: water leaking in ───────── */
(() => {
  const a = $('#c7Cv'), b = $('#c7Ch'), SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', kOf = i => [1, 3][i % 2] * Math.pow(10, -9 + Math.floor(i / 2)), kTxt = i => (i % 2 ? '3×' : '') + '10⁻' + SUP[9 - Math.floor(i / 2)];
  const read = () => ({ K: kOf(num('c7K')), hw: num('c7H'), z: num('c7Z'), grout: radio('c7g') === 'yes' }), dq = v => fmt(v, v < 0.1 ? 2 : v < 10 ? 1 : 0);
  const word = K => t('ch7.k.' + (K < 5e-9 ? 'tight' : K < 5e-8 ? 'joint' : K < 5e-7 ? 'crack' : 'loose'));
  function sync() {
    const P = read(), X = M.inflow(P);
    put('#c7Ko', u('ms', kTxt(num('c7K')))); put('#c7Ho', u('m', fmt(P.hw, 0))); put('#c7Zo', u('m', fmt(P.z, 0)));
    put('#c7Q', u('lps', dq(X.lps))); put('#c7D', u('m3', fmt(X.day, 0))); put('#c7W', u('kw', dq(X.power / 1000))); put('#c7M', u('m', fmt(X.H, 0)));
    putHTML('#c7Say', t('ch7.say.' + X.out, { q: dq(X.lps), n: fmt(X.lps / M.LIMIT, X.lps < 5.5 ? 2 : X.lps < 50 ? 1 : 0) }));
  }
  const S = reg([a, b], { draw() {
    const P = read(), X = M.inflow(P);
    { const { c, w, h } = fit(a), bed = 48, s = (h - bed - 8) / (P.z + 14), cx = w / 2, cy = bed + P.z * s, foc = Math.sqrt(P.z * P.z - M.R * M.R), t1 = Math.acosh(P.z / M.R), n = Math.round(Math.max(2, Math.min(30, 10 + 5 * Math.log10(X.lps / 5))));
      c.fillStyle = 'rgba(99,199,230,.18)'; c.fillRect(0, 0, w, bed); c.fillStyle = '#23211d'; c.fillRect(0, bed, w, h - bed); c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, bed); c.lineTo(w, bed); c.stroke();
      c.save(); c.beginPath(); c.rect(0, bed, w, h - bed); c.clip(); c.strokeStyle = C.cyan; c.lineWidth = 1.5;
      for (let i = 0; i < n; i++) { const sg = -Math.PI + 2 * Math.PI * (i + 0.5) / n; c.beginPath(); for (let j = 0; j <= 60; j++) { const q = t1 * j / 60, dn = Math.cosh(q) - Math.cos(sg), x = cx + foc * Math.sin(sg) / dn * s, y = bed + foc * Math.sinh(q) / dn * s; j ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      c.restore(); if (P.grout) { c.fillStyle = 'rgba(179,157,251,.4)'; c.beginPath(); c.arc(cx, cy, (M.R + M.RING) * s, 0, 7); c.fill(); }
      c.fillStyle = C.bg; c.strokeStyle = X.out === 'ok' ? C.green : X.out === 'pump' ? C.gold : C.red; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, Math.max(4, M.R * s), 0, 7); c.fill(); c.stroke();
      label(c, u('m', fmt(P.hw, 0)), 12, 24, C.cyan); label(c, word(P.K), w - 12, 24, C.ink, 'right'); }
    { const { c, w, h } = fit(b), p = []; for (let z = 10; z <= 100; z++) p.push([z, M.inflow(Object.assign({}, P, { z })).lps]); const top = Math.max(...p.map(q => q[1])) * 1.2, f = frame(w, h, [30, 16, 42, 52], 10, 100, 0, top), ys = ticks(top, 4), st = ys[1], d = Math.max(0, Math.min(3, -Math.floor(Math.log10(st) + 1e-9) + (/[1-9]5/.test(st.toPrecision(2)) ? 1 : 0)));
      grid(c, f, [20, 40, 60, 80, 100], ys, x => fmt(x, 0), y => fmt(y, d)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      if (M.LIMIT < top) { hline(c, f, M.LIMIT, C.green); const y = f.Y(M.LIMIT); if (y > f.T + 20 && y < f.B - 4) label(c, t('ch7.cv.lim'), f.R - 6, y - 9, C.green, 'right'); }
      curve(c, f, p, C.gold, 3); vline(c, f, P.z, C.mute); dot(c, f.X(P.z), f.Y(X.lps), 6, C.gold); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7K', 'c7H', 'c7Z'], go); onRadio('c7g', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: the ground above ───────── */
(() => {
  const cv = $('#c8Cv'), read = () => ({ D: num('c8D'), z: num('c8Z'), loss: num('c8V'), x: num('c8X'), K: radio('c8s') === 'sand' ? 0.25 : 0.5 }), dm = v => fmt(v, v < 10 ? 1 : 0);
  function sync() {
    const X = M.trough(read()), P = X.p, s = dm(X.here * 1000);
    put('#c8Do', u('m', fmt(P.D, 0))); put('#c8Zo', u('m', fmt(P.z, 0))); put('#c8Vo', u('pct', fmt(P.loss, 1))); put('#c8Xo', u('m', fmt(P.x, 0)));
    put('#c8S', u('mm', dm(X.S * 1000))); put('#c8I', u('m', fmt(X.i, 1))); put('#c8H', u('mm', s)); put('#c8T', X.tilt < 1e-5 ? t('ch8.flat') : u('one', fmt(1 / X.tilt, 0)));
    putHTML('#c8Say', t('ch8.say.' + X.out, { s }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = M.trough(read()), P = X.p, top = X.S * 1000 * 1.25, f = frame(w, h, [46, 16, h * 0.52, 48], -60, 60, top, 0);
    // positive settlement points down: 0 sits at the top of the frame
    grid(c, f, w < 420 ? [-40, 0, 40] : [-60, -40, -20, 0, 20, 40, 60], ticks(top, 3), x => fmt(x, 0), y => fmt(y, top < 4 ? 1 : 0)); label(c, t('ch8.cv.y'), 10, 12, C.mute);
    const p = []; for (let x = -60; x <= 60; x++) p.push([x, X.at(x) * 1000]); curve(c, f, p, C.gold, 3);
    for (const m of [-1, 1]) if (X.i <= 60) dot(c, f.X(m * X.i), f.Y(X.at(X.i) * 1000), 4, C.red);
    const hx = f.X(P.x), hy = f.Y(X.here * 1000), an = Math.max(-0.5, Math.atan2(f.Y(X.at(P.x + 1) * 1000) - f.Y(X.at(P.x - 1) * 1000), f.X(2) - f.X(0)));
    c.save(); c.translate(hx, hy); c.rotate(an); poly(c, [[-9, 0], [-9, -13], [0, -22], [9, -13], [9, 0]], C.dimfill, C.ink, 1.5); c.restore();
    label(c, t('ch8.cv.x'), f.R, f.B + 32, C.mute, 'right');
    const g0 = f.B + 48, s = Math.min((f.R - f.L) / 120, (h - g0 - 8) / (P.z + P.D / 2 + 1)); c.fillStyle = '#2a2620'; c.fillRect(f.L, g0, f.R - f.L, h - g0); c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.moveTo(f.L, g0); c.lineTo(f.R, g0); c.stroke();
    c.fillStyle = C.bg; c.strokeStyle = C.cyan; c.lineWidth = 2.5; c.beginPath(); c.arc(f.X(0), g0 + P.z * s, P.D / 2 * s, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = C.mute; c.setLineDash([3, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(f.X(0), g0); c.lineTo(f.X(0), g0 + (P.z - P.D / 2) * s); c.stroke(); c.setLineDash([]); label(c, u('m', fmt(P.z, 0)), f.L + 10, g0 + 16, C.mute);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8D', 'c8Z', 'c8V', 'c8X'], go); onRadio('c8s', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: deeper means longer ───────── */
(() => {
  const cv = $('#c9Cv'), read = () => ({ w: num('c9W') * 1000, hw: num('c9H'), g: num('c9G') / 100 }), WAY = [['sink', C.gold], ['bore', C.cyan], ['rock', C.violet]], all = P => WAY.map(([k]) => M.route(Object.assign({ c: M.WAYS[k] }, P)));
  function sync() {
    const P = read(), X = M.compare(P), km = v => fmt(v, 1);
    put('#c9Wo', u('km', fmt(P.w / 1000, 0))); put('#c9Ho', u('m', fmt(P.hw, 0))); put('#c9Go', u('pct', fmt(P.g * 100, 2)));
    put('#c9S', u('km', km(X.s))); put('#c9B', u('km', km(X.b))); put('#c9R', u('km', km(X.r)));
    putHTML('#c9Say', t('ch9.say.' + X.out, { d: km(X.d), r: fmt(X.q, 1), p: fmt(100 * (X.q - 1), 0), h: fmt(P.hw, 0), b: km(X.b), k: km(X.r) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), R = all(P), half = Math.max(R[2].half, P.w / 2) * 1.04, deep = P.hw + 74, f = frame(w, h, [36, 12, 42, 40], -half, half, -deep, 12), tk = ticks(half / 1000, 2).filter(v => v * 1000 <= half * 0.97);
    c.fillStyle = '#2a2620'; c.fillRect(f.L, f.Y(0), f.R - f.L, f.B - f.Y(0));
    const bed = []; for (let i = 0; i <= 120; i++) { const x = -P.w / 2 + P.w * i / 120; bed.push([x, R[0].bed(x)]); }
    c.fillStyle = '#17394a'; c.beginPath(); c.moveTo(f.X(-P.w / 2), f.Y(0)); bed.forEach(q => c.lineTo(f.X(q[0]), f.Y(q[1]))); c.lineTo(f.X(P.w / 2), f.Y(0)); c.closePath(); c.fill();
    c.font = FONT; for (const y of ticks(deep, 4)) label(c, fmt(-y, 0), f.L - 6, f.Y(-y), C.mute, 'right');
    for (const v of tk) for (const m of v ? [-1, 1] : [1]) label(c, fmt(v, half < 4000 ? 1 : 0), f.X(m * v * 1000), f.B + 12, C.mute, 'center'); label(c, t('ch9.cv.x'), f.R, f.B + 30, C.mute, 'right');
    R.forEach((r, i) => { const p = []; for (let j = 0; j <= 160; j++) { const x = -r.half + 2 * r.half * j / 160; p.push([x, r.road(x)]); } curve(c, f, p, WAY[i][1], 3); });
    // names in a fixed row above the drawing, clear of the lines
    let x = f.L; WAY.forEach(([k, col]) => { const s = t('ch9.way.' + k); c.fillStyle = col; c.fillRect(x, 13, 12, 4); label(c, s, x + 16, 15, col); x += 16 + c.measureText(s).width + 12; });
  } });
  onIn(['c9W', 'c9H', 'c9G'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
