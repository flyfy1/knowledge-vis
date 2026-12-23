/* What causes ocean currents: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.OceanModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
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

const TW = 2 * Math.PI, REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
const latName = v => v === 0 ? u('deg', 0) : u(v > 0 ? 'degN' : 'degS', Math.abs(v));
function arrow(c, x0, y0, x1, y1, col, w) {
  const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1.5) return; const a = (x1 - x0) / L, b = (y1 - y0) / L, k = Math.min(Math.max(7, (w || 2) * 2.4), L * 0.6);
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w || 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - a * k, y1 - b * k); c.stroke();
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - a * k - b * k * 0.55, y1 - b * k + a * k * 0.55); c.lineTo(x1 - a * k + b * k * 0.55, y1 - b * k - a * k * 0.55); c.fill();
}
const say = (sel, key, vars) => putHTML(sel, t(key, vars));
const text = (c, s, x, y, col, al) => { c.fillStyle = col || C.mute; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k))})`;

/* ───────── ch1: Ekman's spiral from above ───────── */
(() => {
  const cv = $('#c1Cv'); let E = null, lastLat = 35;
  const read = () => { let la = num('c1L'); if (Math.abs(la) < 10) la = lastLat > 0 ? -10 : 10; lastLat = la; if (la !== num('c1L')) setv('c1L', la); return { wind: num('c1W'), lat: la, A: num('c1A') }; };
  function sync() {
    const p = read(); E = M.ekman(p); const [x, y] = E.at(0);
    put('#c1Wo', u('ms', p.wind)); put('#c1Lo', latName(p.lat)); put('#c1Ao', u('mix', fmt(p.A, 3)));
    put('#c1V', u('cms', fmt(Math.hypot(x, y) * 100, 1))); put('#c1An', u('deg', fmt(Math.atan2(Math.abs(x), y) / M.RAD, 0))); put('#c1Z', u('m', fmt(E.reverse, 0))); put('#c1T', u('m3', fmt(E.transport * 1000, 0)));
    say('#c1Say', 'ch1.say.' + (p.lat > 0 ? 'n' : 's'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), s = E.side, cx = w / 2 - s * w * 0.12, cy = h * 0.6, k = Math.min(w * 0.42, h * 0.55), top = Math.hypot(...E.at(0));
    c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(cx, 26); c.lineTo(cx, h - 10); c.moveTo(12, cy); c.lineTo(w - 12, cy); c.stroke();
    arrow(c, cx, cy, cx, 34, C.gold, 3); text(c, t('ch1.cv.wind'), cx, 18, C.gold, 'center');
    const net = Math.min(w * 0.5, k * 1.05); arrow(c, cx, cy, cx + s * net, cy, C.red, 7); text(c, t('ch1.cv.net'), cx + s * net, cy + 20, C.red, s > 0 ? 'right' : 'left');
    c.strokeStyle = C.mute; c.setLineDash([3, 3]); c.beginPath(); for (let i = 0; i <= 80; i++) { const [x, y] = E.at(i / 80 * E.reverse * 1.4), X = cx + x / top * k * 0.8, Y = cy - y / top * k * 0.8; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); c.setLineDash([]);
    for (let i = 7; i >= 0; i--) { const [x, y] = E.at(i / 8 * E.reverse); arrow(c, cx, cy, cx + x / top * k * 0.8, cy - y / top * k * 0.8, mix([99, 199, 230], [40, 66, 92], i / 7), i ? 2 : 3); }
    const [x, y] = E.at(0); text(c, t('ch1.cv.top'), cx + x / top * k * 0.8 + s * 6, cy - y / top * k * 0.8 - 10, C.cyan, s > 0 ? 'left' : 'right');
  } });
  onIn(['c1W', 'c1L', 'c1A'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch3: Stommel's gyre ───────── */
(() => {
  const cv = $('#c3Cv'); let G = null, play = false, last = 0, dots = [];
  function sow() { const g = M.rng(7); dots = []; for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) dots.push([(i + 0.5 + M.clamp(g() * 0.2, -0.4, 0.4)) / 12 * 6e6, (j + 0.5 + M.clamp(g() * 0.2, -0.4, 0.4)) / 5 * 3e6]); }
  function sync() {
    G = M.gyre({ beta: num('c3B') / 100, r: num('c3R') * 1e-6 });
    put('#c3Bo', u('pct', num('c3B'))); put('#c3Ro', u('x', fmt(num('c3R'), 2)));
    put('#c3Wv', u('ms', fmt(G.west, 2))); put('#c3Ev', u('ms', fmt(G.east, G.east < 0.1 ? 3 : 2))); put('#c3S', u('sv', fmt(G.max / 1e6, 0))); put('#c3D', u('km', fmt(G.xm / 1e3, 0)));
    put('#c3Play', t(REDUCED.matches ? 'ch3.step' : play ? 'ch3.pause' : 'ch3.play'));
    const r = G.west / G.east; say('#c3Say', 'ch3.say.' + (r < 1.05 ? 'sym' : 'west'), { r: fmt(r, r < 10 ? 1 : 0) });
  }
  function move(days) { const dt = 0.25 * 86400, clampX = x => M.clamp(x, 1e3, G.L - 1e3), clampY = y => M.clamp(y, 1e3, G.B - 1e3); for (const p of dots) for (let i = 0; i < days * 4; i++) { const a = G.u(p[0], p[1]), b = G.v(p[0], p[1]), x = clampX(p[0] + a * dt / 2), y = clampY(p[1] + b * dt / 2); p[0] = clampX(p[0] + G.u(x, y) * dt); p[1] = clampY(p[1] + G.v(x, y) * dt); } }
  const S = reg(cv, {
    step(now) { if (!play) return; const d = Math.min(0.05, (now - last) / 1000) * 100; last = now; move(d); S.dirty = true; },
    draw() {
      const { c, w, h } = fit(cv), mw = Math.min(w - 44, (h - 170) * 2), mh = mw / 2, x0 = (w - mw) / 2, y0 = 24, X = x => x0 + x / G.L * mw, Y = y => y0 + mh - y / G.B * mh;
      c.fillStyle = 'rgba(99,199,230,.07)'; c.fillRect(x0, y0, mw, mh); c.strokeStyle = '#8d7a55'; c.lineWidth = 4; c.strokeRect(x0, y0, mw, mh);
      text(c, t('ch3.cv.w'), x0, 10); text(c, t('ch3.cv.e'), x0 + mw, 10, C.mute, 'right');
      c.save(); c.beginPath(); c.rect(x0, y0, mw, mh); c.clip(); c.strokeStyle = C.cyan; c.lineWidth = 1.4;
      for (let i = 0; i < 7; i++) {
        const lv = G.max * (i + 0.5) / 7, up = [], n = 500; for (let j = 1; j < n; j++) { const q = j / n, x = G.L * q * q, z = G.X(x); if (z >= lv) up.push([x, Math.asin(lv / z) / Math.PI * G.B]); }
        c.beginPath(); up.forEach((p, j) => j ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1]))); for (let j = up.length - 1; j >= 0; j--) c.lineTo(X(up[j][0]), Y(G.B - up[j][1])); c.closePath(); c.stroke();
      }
      for (const p of dots) dot(c, X(p[0]), Y(p[1]), 2.6, C.gold); c.restore();
      const yy = Y(G.B / 2), xx = X(G.L * 0.62); arrow(c, xx + 34, y0 + mh * 0.12, xx + 70, y0 + mh * 0.12, C.ink, 2); arrow(c, xx + 70, y0 + mh * 0.88, xx + 34, y0 + mh * 0.88, C.ink, 2); arrow(c, X(G.L * 0.8), yy - 14, X(G.L * 0.8), yy + 14, C.ink, 2);
      const top = Math.max(20, G.west * 100), f = frame(w, h, [y0 + mh + 34, 14, 42, 46], 0, 6000, -top * 0.25, top * 1.05); grid(c, f, [0, 2000, 4000, 6000], ticks(top, 3).filter(v => v <= top * 1.05), v => String(v), v => fmt(v, 0)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const pts = []; for (let i = 0; i <= 600; i++) { const q = i / 600, x = G.L * q * q; pts.push([x / 1e3, G.v(x, G.B / 2) * 100]); } curve(c, f, pts, C.red, 2.4);
    }
  });
  $('#c3Play').addEventListener('click', () => { if (REDUCED.matches) { play = false; move(100); } else { play = !play; last = performance.now(); } sync(); S.dirty = true; });
  onIn(['c3B', 'c3R'], () => { sync(); S.dirty = true; }); sow(); langHooks.push(sync); sync();
})();

/* ───────── ch6: wind along a coast ───────── */
(() => {
  const cv = $('#c6Cv'), P = { peru: { lat: -12, sea: 'west' }, cal: { lat: 36, sea: 'west' }, hai: { lat: 19, sea: 'east' } }; let R = null, p = null;
  function sync() {
    const W = num('c6W'); p = P[radio('c6p')]; R = M.coast({ wind: W, lat: p.lat, sea: p.sea }); const d = Math.round(R.off) === 0 ? 'no' : R.off > 0 ? 'off' : 'on', q = { no: 'no', off: 'up', on: 'down' }[d];
    put('#c6Wo', u('ms', W < 0 ? '−' + -W : W)); put('#c6T', u('m3', fmt(Math.abs(R.off), 0))); put('#c6D', t('ch6.dir.' + d)); put('#c6R', t('ch6.res.' + q)); say('#c6Say', 'ch6.say.' + q);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), W = num('c6W'), left = p.sea === 'west', ph = h * 0.46, k = M.clamp(R.off / 300, -1, 1), cold = Math.max(0, k), xc = left ? w * 0.7 : w * 0.3, dir = left ? -1 : 1;
    // plan
    const sea = c.createLinearGradient(xc, 0, xc + dir * w * 0.6, 0); sea.addColorStop(0, mix([150, 92, 80], [50, 120, 200], 0.35 + 0.65 * Math.sqrt(cold))); sea.addColorStop(1, 'rgb(120,84,80)');
    c.fillStyle = sea; c.fillRect(0, 0, w, ph); c.fillStyle = '#4a3c28'; left ? c.fillRect(xc, 0, w - xc, ph) : c.fillRect(0, 0, xc, ph);
    c.font = FONT; text(c, t('ch6.cv.plan'), left ? 10 : w - 10, 14, C.ink, left ? 'left' : 'right'); text(c, t('ch6.cv.land'), xc - dir * 12, ph / 2, C.ink, left ? 'left' : 'right');
    const xw = xc + dir * w * 0.1; if (W) { const a = Math.sign(W) * (10 + Math.abs(W) * 3.6); arrow(c, xw, ph / 2 + a, xw, ph / 2 - a, C.gold, 3.5); text(c, t('ch6.cv.wind'), xw + dir * 10, ph - 14, C.gold, left ? 'right' : 'left'); }
    if (R.off) { const L = Math.sign(k) * (18 + Math.abs(k) * w * 0.2), xs = xc + dir * w * (k > 0 ? 0.22 : 0.44); for (const q of [0.34, 0.52, 0.7]) arrow(c, xs, ph * q, xs + dir * L, ph * q, C.ink, 2.5); text(c, t('ch6.cv.move'), xc + dir * w * 0.33, ph * 0.2, C.ink, 'center'); }
    // section
    const y0 = ph + 34, yb = h - 10, slope = y => xc + dir * (y - y0) / (yb - y0) * w * 0.3, dw = yb - y0; text(c, t('ch6.cv.sect'), left ? 10 : w - 10, ph + 16, C.ink, left ? 'left' : 'right');
    c.fillStyle = '#17426b'; c.fillRect(0, y0, w, dw); const far = left ? 0 : w, th = q => y0 + dw * (0.34 - k * 0.34 * Math.exp(-q * 3.2)); c.fillStyle = 'rgb(140,84,80)'; c.beginPath(); c.moveTo(far, y0); c.lineTo(xc, y0); for (let i = 0; i <= 40; i++) { const q = i / 40; c.lineTo(xc + (far - xc) * q, Math.max(y0, th(q))); } c.closePath(); c.fill();
    c.fillStyle = '#4a3c28'; c.beginPath(); c.moveTo(left ? w : 0, y0); c.lineTo(xc, y0); c.lineTo(slope(yb), yb); c.lineTo(left ? w : 0, yb); c.fill();
    if (R.off) { const a = Math.sign(k), x = q => xc + dir * w * q; arrow(c, x(a > 0 ? 0.1 : 0.42), y0 + 9, x(a > 0 ? 0.42 : 0.1), y0 + 9, C.ink, 2.5); const p0 = [slope(y0 + dw * 0.78) + dir * 20, y0 + dw * 0.78], p1 = [slope(y0 + dw * 0.26) + dir * 14, y0 + dw * 0.26]; a > 0 ? arrow(c, ...p0, ...p1, C.cyan, 3) : arrow(c, ...p1, ...p0, C.red, 3); arrow(c, x(a > 0 ? 0.62 : 0.36), yb - 12, x(a > 0 ? 0.36 : 0.62), yb - 12, a > 0 ? C.cyan : C.red, 2.5); }
  } });
  onIn(['c6W'], () => { sync(); S.dirty = true; }); onRadio('c6p', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch8: the recharge oscillator ───────── */
(() => {
  const cv = $('#c8Cv'), YEARS = 30; let seed = 3, A = null;
  function sync() {
    const m = num('c8M'), n = num('c8N'); A = M.recharge({ mu: 2 / 3 * m / 100, noise: n, seed, years: 300 }); const cut = YEARS * 12, T = A.T.slice(0, cut + 1), alive = n > 0 || m >= 100;
    const s = M.oscStats(A);
    put('#c8Mo', u('pct', m)); put('#c8No', fmt(n, 2)); put('#c8P', alive && s.period ? u('yr', fmt(s.period, 1)) : t('none')); put('#c8L', alive ? u('mon', s.lead) : t('none')); put('#c8X', u('c', '+' + fmt(Math.max(...T), 1))); put('#c8S', t('ch8.st.' + (m > 100 ? 'grow' : m === 100 ? 'edge' : 'die')));
    say('#c8Say', 'ch8.say.' + (n ? 'noise' : m > 100 ? 'reg' : m === 100 ? 'edge' : 'die'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = YEARS * 12, xs = [0, 5, 10, 15, 20, 25, 30], hh = (h - 96) / 2;
    [['T', C.red, 'ch8.cv.t', 26], ['W', C.cyan, 'ch8.cv.h', 26 + hh + 36]].forEach(([k, col, lab, y], i) => {
      const s = A[k].slice(0, n + 1), top = Math.max(k === 'T' ? 2 : 10, ...s.map(Math.abs)) * 1.1, st = ticks(top, 2)[1], f = frame(w, y + hh, [y, 12, 0, 44], 0, YEARS, -top, top);
      grid(c, f, i ? xs : [], [-st, 0, st], v => String(v), v => fmt(v, st < 1 ? 1 : 0)); axes(c, f, i ? t('ch8.cv.x') : '', t(lab)); curve(c, f, s.map((v, j) => [j / 12, v]), col, 2.2);
    });
  } });
  onIn(['c8M', 'c8N'], () => { sync(); S.dirty = true; }); $('#c8Seed').addEventListener('click', () => { seed += 1; if (!num('c8N')) setv('c8N', 1); sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: two boxes, two states. The state is kept: where you are depends on how you got there. ───────── */
(() => {
  const cv = $('#c9Cv'), B = M.box; let y = 0, trail = [], fell = false;
  function go() { const F = num('c9F'); y = B.settle(y, F); trail.push([F, 1 - y]); if (trail.length > 400) trail.shift(); }
  function sync() {
    const F = num('c9F'), q = 1 - y, on = q > 0.01, two = F > 0 && F <= B.FOLD;
    put('#c9Fo', fmt(F, 2)); put('#c9Q', u('pct', fmt(q * 100, 0))); put('#c9S', t('ch9.st.' + (on ? 'on' : 'off'))); put('#c9N', t(two ? 'ch9.n2' : 'ch9.n1'));
    say('#c9Say', 'ch9.say.' + (on ? (two ? 'on' : 'on1') : F > B.FOLD ? 'fall' : 'stuck'), { q: fmt(q * 100, 0) });
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [28, 16, 44, 44], -0.06, 0.4, -0.4, 1.12); grid(c, f, [0, 0.1, 0.2, 0.3, 0.4], [0, 0.5, 1], v => fmt(v, 1), v => fmt(v, 1)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    const br = (fn, a, b) => { const o = []; for (let i = 0; i <= 200; i++) { const F = a + (b - a) * i / 200; o.push([F, fn(F)]); } return o; };
    curve(c, f, br(B.strong, -0.06, 0.25), C.cyan, 3); curve(c, f, br(B.middle, 0, 0.25), C.mute, 1.6, [5, 5]); curve(c, f, br(B.weak, 1e-6, 0.4), C.violet, 3);
    curve(c, f, trail, C.gold, 1.2); dot(c, f.X(num('c9F')), f.Y(1 - y), 7, C.gold);
    text(c, t('ch9.cv.on'), f.X(0.13), f.Y(0.98), C.cyan, 'left'); text(c, t('ch9.cv.off'), f.X(0.2), f.Y(-0.3), C.violet, 'left');
  } });
  const all = () => { go(); sync(); S.dirty = true; }; onIn(['c9F'], all);
  $('#c9Push').addEventListener('click', () => { trail.push([num('c9F'), 1 - y]); y += 0.9; all(); }); $('#c9Reset').addEventListener('click', () => { y = 0; trail = []; setv('c9F', 0); all(); });
  langHooks.push(sync); go(); sync();
})();

/* ───────── ch11: does that winter count? ───────── */
(() => {
  const cv = $('#c11Cv'), RULE = { roni: [0.5, 5], oni: [0.5, 5], rel: [0.8, 3] }; let W = null, all = null;
  function sync() {
    const k = radio('c11r'), Y = num('c11Y'), [thr, len] = RULE[k]; W = M.winter(k, thr, len, Y); all = M.tally(k, thr, len);
    put('#c11Yo', String(Y)); put('#c11V', t('ch11.v.' + W.kind)); put('#c11L', W.len ? String(W.len) : t('none')); put('#c11Wn', u('per', all.warm.length)); put('#c11Cn', u('per', all.cold.length)); say('#c11Say', 'ch11.say.' + W.kind, { y: Y });
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), thr = RULE[radio('c11r')][0], v = W.near.map(z => z / 100), top = Math.max(1.5, ...v.map(Math.abs)) * 1.12, f = frame(w, h, [28, 12, 100, 42], 0, 11, -top, top), st = top > 2 ? 1 : 0.5, ys = []; for (let y = -Math.floor(top / st) * st; y <= top; y += st) ys.push(y);
    grid(c, f, [], ys, String, z => fmt(z, st < 1 ? 1 : 0)); axes(c, f, '', t('ch11.cv.y'));
    v.forEach((z, i) => { const x0 = f.X(i + 0.14), x1 = f.X(i + 0.86); c.fillStyle = z >= thr - 1e-9 ? C.red : z <= -thr + 1e-9 ? C.cyan : C.dimfill; c.fillRect(x0, Math.min(f.Y(0), f.Y(z)), x1 - x0, Math.max(1.5, Math.abs(f.Y(z) - f.Y(0)))); text(c, String((5 + i) % 12 + 1), (x0 + x1) / 2, f.B + 12, C.mute, 'center'); });
    c.setLineDash([5, 4]); c.lineWidth = 1.5; for (const [s, col] of [[1, C.red], [-1, C.cyan]]) { c.strokeStyle = col; c.beginPath(); c.moveTo(f.L, f.Y(s * thr)); c.lineTo(f.R, f.Y(s * thr)); c.stroke(); } c.setLineDash([]);
    text(c, t('ch11.cv.x'), f.R, f.B + 29, C.mute, 'right'); const y0 = h - 28, n = M.LAST - M.FIRST + 1, bw = (f.R - f.L) / n; text(c, t('ch11.cv.strip'), f.L, h - 42);
    for (let i = 0; i < n; i++) { const Y = M.FIRST + i; c.fillStyle = all.warm.includes(Y) ? C.red : all.cold.includes(Y) ? C.cyan : C.dimfill; c.fillRect(f.L + i * bw, y0, Math.max(1, bw - 0.8), 16); }
    const i = num('c11Y') - M.FIRST; c.strokeStyle = C.gold; c.lineWidth = 2; c.strokeRect(f.L + i * bw - 1.5, y0 - 3, bw + 2.2, 22);
  } });
  onIn(['c11Y'], () => { sync(); S.dirty = true; }); onRadio('c11r', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
