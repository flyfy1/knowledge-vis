/* How film editing works: i18n runtime, playback, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows tech/home/how-noise-cancelling-works/app.js. */
(() => {
'use strict';
const M = window.FilmModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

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
const ms = (x, d) => t('u.ms', { v: fmt(x, d || 0) });
const sec = (x, d) => t('u.s', { v: fmt(x, d == null ? 1 : d) });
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
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.box === e.target) { s.vis = e.isIntersecting; s.dirty = true; if (!s.vis && s.player && s.player.playing) s.player.stop(); } }), { rootMargin: '60px' });
// o.cv is drawn; the whole figure is watched, so a lab goes quiet only when all of it has left the screen
function reg(cv, o) { o.cv = cv; o.box = cv.closest('figure'); o.vis = false; o.dirty = true; sims.push(o); io.observe(o.box); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) if (s.vis && (s.dirty || (s.player && s.player.playing))) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
function group(ids, onChange) {
  let cur = null;
  const set = id => { cur = document.getElementById(id).dataset.v; ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id))); };
  ids.forEach(id => { const b = document.getElementById(id); if (b.getAttribute('aria-pressed') === 'true') cur = b.dataset.v; b.addEventListener('click', () => { set(id); onChange(); }); });
  return () => cur;
}

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, 6, f.T - 14); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
}
function xTicks(c, f, vals) { c.textAlign = 'center'; c.font = FONT; for (const v of vals) { c.fillStyle = C.mute; c.fillText(fmt(v), f.X(v), f.B + 13); c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.X(v), f.B); c.lineTo(f.X(v), f.B + 4); c.stroke(); } }
function yTicks(c, f, vals, d) { c.textAlign = 'right'; c.font = FONT; for (const v of vals) { c.fillStyle = C.mute; c.fillText(fmt(v, d), f.L - 6, f.Y(v)); c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, f.Y(v)); c.lineTo(f.R, f.Y(v)); c.stroke(); } }
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ring(c, x, y, r, color, w) { c.strokeStyle = color; c.lineWidth = w || 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
function say(c, s, x, y, color, align) { c.font = FONT; c.fillStyle = color; c.textAlign = align || 'left'; c.fillText(s, x, y); }
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

/* ───────── playing: one clock per lab, only after a press; under reduced motion the same button steps by hand ───────── */
const players = [];
function player(id, o) {
  const b = document.getElementById(id);
  const p = {
    t: 0, playing: false, last: 0,
    label() { b.textContent = t(calm.matches ? o.stepKey || 'pl.next' : p.playing ? 'pl.stop' : 'pl.play'); b.setAttribute('aria-pressed', String(p.playing)); },
    start() { players.forEach(q => { if (q !== p) q.stop(); }); patchStop(); if (p.t >= o.dur() - 1e-6) p.t = 0; p.playing = true; p.last = performance.now(); p.label(); if (o.onstart) o.onstart(); o.sim().dirty = true; },
    stop() { if (!p.playing) return; p.playing = false; p.label(); if (o.onstop) o.onstop(); o.sim().dirty = true; },
    tick() { if (!p.playing) return; const n = performance.now(); p.t += Math.min(0.1, (n - p.last) / 1000); p.last = n; if (p.t >= o.dur()) { if (o.loop) p.t %= o.dur(); else { p.t = o.dur(); p.stop(); if (o.onend) o.onend(); } } }
  };
  b.addEventListener('click', () => { if (calm.matches) { o.step(p); o.sim().dirty = true; } else if (p.playing) p.stop(); else p.start(); });
  langHooks.push(p.label); players.push(p); return p;
}
let patchStop = () => {};
calm.addEventListener('change', () => { players.forEach(p => { p.stop(); p.label(); }); patchStop(); langHooks.forEach(f => f()); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { players.forEach(p => p.stop()); patchStop(); } });

/* the screen's own redraw rate, measured from the gaps between animation frames */
let RATE = 60, rateKnown = false;
{
  let last = 0; const gaps = [];
  const probe = now => { if (last) gaps.push(now - last); last = now; if (gaps.length < 45) requestAnimationFrame(probe); else { gaps.sort((a, b) => a - b); const r = 1000 / gaps[22]; if (r > 20 && r < 400) { RATE = Math.round(r); const near = [30, 48, 50, 60, 72, 75, 90, 100, 120, 144, 165, 240].find(v => Math.abs(v - r) < v * 0.03); if (near) RATE = near; rateKnown = true; langHooks.forEach(f => f()); sims.forEach(s => { s.dirty = true; }); } } };
  requestAnimationFrame(probe);
}

/* ───────── the page's own drawings: two people, a street, a room ───────── */
const INK = { street: '#161d2b', wall: '#27314a', ground: '#323b50', room: '#231f2a', floor: '#38313f', wood: '#7a5c43', skin: '#d8c7ad', dark: '#1a1510', near: '#1c2433' };
// cam: x, y the point in the middle, h the height of world (in metres) that fills the picture
function shotBox(c, b, cam, bg, paint) {
  c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip(); c.fillStyle = bg; c.fillRect(b.x, b.y, b.w, b.h);
  const z = b.h / cam.h, X = x => b.x + b.w / 2 + (x - cam.x) * z, Y = y => b.y + b.h / 2 - (y - cam.y) * z;
  const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(X(x), Y(y + h), w * z, h * z); };
  const L = (pts, col, w) => { c.strokeStyle = col; c.lineWidth = Math.max(1, w * z); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1]))); c.stroke(); };
  const D = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(X(x), Y(y), r * z, 0, 7); c.fill(); };
  paint({ R, L, D }); c.restore();
}
// phi: forearm angle, −90 hanging, 0 level, 100 at the mouth
function hand(x, dir, phi) { const u = Math.max(0, phi) * 0.5 * Math.PI / 180, f = phi * Math.PI / 180, ex = 0.33 * Math.sin(u), ey = 1.22 - 0.33 * Math.cos(u); return { e: [x + dir * ex, ey], h: [x + dir * (ex + 0.33 * Math.cos(f)), ey + 0.33 * Math.sin(f)] }; }
function person(g, x, dir, col, o) {
  o = o || {}; const sw = o.walk == null ? 0.07 : 0.3 * Math.sin(o.walk * 5.2);
  if (o.sit) g.L([[x, 0.62], [x + dir * 0.42, 0.6], [x + dir * 0.42, 0.02]], col, 0.13); else { g.L([[x, 0.75], [x + sw, 0.03]], col, 0.13); g.L([[x, 0.75], [x - sw, 0.03]], col, 0.13); }
  g.L([[x, o.sit ? 0.66 : 0.78], [x, 1.24]], col, 0.24); g.D(x, 1.53, 0.17, INK.skin); g.L([[x - dir * 0.09, 1.66], [x + dir * 0.05, 1.69]], INK.dark, 0.09); g.D(x + dir * 0.09, 1.55, 0.022, INK.dark);
  const a = hand(x, dir, o.phi == null ? -84 : o.phi); g.L([[x, 1.22], a.e, a.h], o.arm || C.ink, 0.085); if (o.cup) cup(g, a.h[0] + dir * 0.02, a.h[1] - 0.05); return a;
}
const cup = (g, x, y) => { g.R(x - 0.055, y, 0.11, 0.13, C.red); g.L([[x + 0.055, y + 0.1], [x + 0.1, y + 0.08], [x + 0.055, y + 0.03]], C.red, 0.018); };
function face(c, b, look, up) {
  shotBox(c, b, { x: 0, y: 0, h: 2.5 }, INK.near, g => { g.L([[-0.95, -1.5], [0, -1.05], [0.95, -1.5]], C.gold, 0.5); g.D(0, 0, 0.82, INK.skin); g.L([[-0.62, 0.55], [0, 0.78], [0.62, 0.55]], INK.dark, 0.28); for (const s of [-1, 1]) { g.D(s * 0.3, 0.08, 0.14, '#f4f0e8'); g.D(s * 0.3 + look * 0.06, 0.08 + (up || 0) * 0.06, 0.07, INK.dark); g.L([[s * 0.44, 0.33], [s * 0.18, 0.33]], INK.dark, 0.045); } g.L([[-0.2, -0.42], [0.2, -0.42]], INK.dark, 0.05); g.L([[0, -0.02], [look * 0.06, -0.2]], '#a58f72', 0.04); });
}
function street(g, rain, t) {
  g.R(-3, 0, 24, 5, INK.street); for (const [x, w, h] of [[-2, 3, 3.1], [1.4, 2.6, 2.6], [4.4, 3.4, 3.4], [8.4, 2.2, 2.7]]) { g.R(x, 0, w, h, INK.wall); for (let i = 0.35; i < w - 0.5; i += 0.85) g.R(x + i, 1.75, 0.42, 0.5, '#3f4a66'); }
  g.R(6.35, 0, 0.75, 1.62, INK.wood); g.D(6.44, 0.9, 0.035, C.gold); g.R(-3, -1, 24, 1.02, INK.ground);
  g.L([[11, 0], [11, 1.95]], C.mute, 0.06); g.R(10.72, 1.6, 0.56, 0.42, C.green);
  if (rain) for (let i = 0; i < 70; i++) { const x = 4 + (i * 1.37) % 9, y = 3.3 - ((i * 0.77 + t * 3) % 3.3); g.L([[x, y], [x - 0.05, y - 0.18]], '#7f92ad', 0.012); }
}
function room(g, o) {
  o = o || {}; g.R(-3, 0, 12, 5, INK.room); g.R(4.9, 1.15, 0.9, 0.95, '#4a5c7c'); g.L([[5.35, 1.15], [5.35, 2.1]], INK.dark, 0.04); g.R(-0.6, 0, 0.75, 1.62, INK.wood); g.R(-3, -1, 12, 1.02, INK.floor);
  if (o.sitter !== false) { g.R(3.95, 0, 0.09, 1, INK.wood); g.R(3.75, 0.5, 0.5, 0.08, INK.wood); person(g, 3.9, -1, C.cyan, { sit: true, phi: -20 }); }
  g.R(2.38, 0.72, 1.2, 0.08, '#94714f'); g.R(2.5, 0, 0.08, 0.72, '#94714f'); g.R(3.4, 0, 0.08, 0.72, '#94714f'); if (o.cup !== false) cup(g, 2.57, 0.8);
}
const OBJ = {
  letter(g) { g.R(-0.55, -0.35, 1.1, 0.75, '#e9e4d6'); g.L([[-0.55, 0.4], [0, -0.02], [0.55, 0.4]], '#8f8a7c', 0.03); g.D(0, -0.03, 0.09, C.red); },
  cake(g) { g.R(-0.5, -0.4, 1, 0.42, '#c98f6b'); g.R(-0.5, 0.02, 1, 0.1, '#f0e2d0'); for (const x of [-0.25, 0, 0.25]) { g.R(x - 0.02, 0.12, 0.04, 0.22, C.cyan); g.D(x, 0.39, 0.045, C.gold); } },
  broken(g) { g.L([[-0.5, -0.38], [-0.42, -0.02], [-0.25, -0.16], [-0.1, 0.06], [-0.06, -0.38], [-0.5, -0.38]], C.red, 0.06); g.L([[0.12, -0.38], [0.3, -0.12], [0.52, -0.38], [0.12, -0.38]], C.red, 0.06); g.L([[-0.7, -0.44], [0.75, -0.44]], '#6b8fb8', 0.05); }
};
const objShot = (c, b, k) => shotBox(c, b, { x: 0, y: 0, h: 1.9 }, INK.room, g => { g.R(-4, -1.5, 8, 1.1, '#94714f'); OBJ[k](g); });

/* film for lab 6: what shot number k looks like, u seconds in */
function filmShot(c, b, k, u) {
  const s = M.FILM[k].id, walk = 1 + 0.9 * u, E = M.ease, bx = (cam, bg, f) => shotBox(c, b, cam, bg, f);
  if (s === 's1') bx({ x: 3.2, y: 1.3, h: 3.1 }, INK.street, g => { street(g); person(g, walk, 1, C.gold, { walk: u }); });
  else if (s === 's2') bx({ x: 5.1, y: 1.15, h: 2 }, INK.street, g => { street(g); person(g, 4.06 + 0.8 * u, 1, C.gold, { walk: 3.4 + u }); });
  else if (s === 's3') bx({ x: 6.35, y: 1.1, h: 1.5 }, INK.street, g => { street(g); person(g, 6.08, 1, C.gold, { phi: -84 + 50 * E(u / 2.2) * 1.6 }); });
  else if (s === 's4') bx({ x: 6.35, y: 0.98, h: 0.75 }, INK.street, g => { street(g); person(g, 6.08, 1, C.gold, { phi: -84 + 50 * 1.6 * (E(1.6 / 2.2) + (1 - E(1.6 / 2.2)) * E(u / 0.8)) }); });
  else if (s === 's5') bx({ x: 2.6, y: 1.15, h: 2.5 }, INK.room, g => { room(g); person(g, Math.min(2.2, 0.1 + 0.85 * u), 1, C.gold, { walk: u < 2.47 ? u : null }); });
  else if (s === 's6') face(c, b, -1, -0.6);
  else if (s === 's7') bx({ x: 2.57, y: 0.92, h: 0.6 }, INK.room, g => room(g, { sitter: false }));
  else if (s === 's8') bx({ x: 2.6, y: 1.1, h: 1.6 }, INK.room, g => { const phi = u < 1.2 ? -84 + 84 * E(u / 1.2) : 35 * E((u - 1.2) / 1.6) / E(0.5); room(g, { cup: u < 1.2 }); person(g, 2.2, 1, C.gold, { phi, cup: u >= 1.2 }); });
  else if (s === 's9') bx({ x: 2.45, y: 1.2, h: 0.95 }, INK.room, g => { room(g, { cup: false }); person(g, 2.2, 1, C.gold, { phi: 35 + 65 * E(u / 1.1), cup: true }); });
  else if (s === 's10') face(c, b, 1, 0.2);
  else if (s === 's11') bx({ x: 5.35, y: 1.6, h: 1.2 }, INK.room, g => { room(g, { sitter: false }); for (let i = 0; i < 26; i++) { const x = 4.93 + (i * 0.37) % 0.84, y = 2.06 - ((i * 0.23 + u * 0.8) % 0.82); g.L([[x, y], [x - 0.012, y - 0.07]], '#b9c8de', 0.008); } });
  else if (s === 's12') bx({ x: 8.6, y: 1.3, h: 3.1 }, INK.street, g => { street(g, true, u); person(g, 6.9 + 0.8 * u, 1, C.gold, { walk: u }); });
  else if (s === 's13') bx({ x: 10.3, y: 1.15, h: 1.9 }, INK.street, g => { street(g, true, 3.2 + u); person(g, Math.min(10.6, 9.46 + 0.8 * u), 1, C.gold, { walk: u < 1.42 ? 3.2 + u : null }); });
  else if (s === 's14') face(c, b, 1, 1);
  else if (s === 's15') bx({ x: 11, y: 1.75, h: 0.9 }, INK.street, g => street(g, true, 7 + u));
  else bx({ x: 2.6, y: 1.15, h: 2.5 }, INK.room, g => room(g));
}
// the biggest 16:9 box that fits
const wide = (w, h, x, y) => { const k = Math.min(w, h * 16 / 9); return { x: (x || 0) + (w - k) / 2, y: (y || 0) + (h - k * 9 / 16) / 2, w: k, h: k * 9 / 16 }; };

/* ───────── lab 1 (ch1): a dot that jumps ───────── */
{
  const cv = $('#l1Cv'); let angle, pl; const f = () => num('l1F'), cross = () => num('l1V');
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), F = f(), T = cross(), W = w - 56, at = s => 28 + W * ((s / T) % 1), a = Number(angle()), y1 = h * 0.36, y2 = h * 0.8, step = W / (F * T);
      say(c, t('ch1.cv.mine'), 12, y1 - 42, C.gold); say(c, t('ch1.cv.full'), 12, y2 - 30, C.cyan);
      if (step > 5) for (let i = 0; i < F * T; i++) { c.fillStyle = C.line; c.fillRect(28 + i * step - 1, y1 + 20, 2, 7); }
      const n = Math.floor(pl.t * F + 1e-6), x = at(n / F), s = M.smear(step, a); if (s > 1) { c.save(); c.beginPath(); c.rect(12, 0, w - 24, h); c.clip(); c.strokeStyle = rgba(C.gold, 0.45); c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - s, y1); c.lineTo(x, y1); c.stroke(); c.restore(); } else dot(c, x, y1, 12, C.gold); if (s > 1) dot(c, x, y1, 5, C.gold);
      dot(c, at(pl.t), y2, 12, C.cyan);
    },
    text() {
      const F = f(), k = M.cadence(RATE, F), w = Math.max(200, cv.clientWidth) - 56;
      put('#l1Fo', t('u.ps', { v: F })); put('#l1Vo', sec(cross(), 1)); put('#l1R', t('u.hz', { v: RATE })); put('#l1K', k.min === k.max ? String(k.min) : k.min + '–' + k.max); put('#l1G', ms(1000 / Math.min(F, RATE))); put('#l1D', t('u.px', { v: fmt(w / (F * cross()), 0) }));
      putHTML('#l1Say', t('ch1.say.' + (F > RATE ? 'over' : M.motionKind(F)), { r: RATE }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; };
  angle = group(['l1a0', 'l1a180', 'l1a360'], go);
  pl = sim.player = player('l1Play', { dur: () => cross(), loop: true, sim: () => sim, stepKey: 'pl.pic', step(p) { p.t = (Math.floor(p.t * f() + 1e-6) + 1) / f(); if (p.t >= cross()) p.t = 0; } });
  onIn(['l1F', 'l1V'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 2 (ch2): flashes per picture, and one small faint patch that really blinks ───────── */
{
  const cv = $('#l2Cv'); let blades; const f = () => num('l2F');
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), F = f(), n = Number(blades()), L = 14, W = w - 28, T = 0.25, X = s => L + W * s / T, y = 22, hh = h - 58;
      for (let i = 0; i / F < T; i++) { const x0 = X(i / F), x1 = Math.min(L + W, X((i + 1) / F)); c.fillStyle = i % 2 ? '#22304a' : '#2d2940'; c.fillRect(x0, y, x1 - x0, 26); for (let j = 0; j < n; j++) { const a = X((i + j / n) / F), b = Math.min(L + W, X((i + (j + 0.5) / n) / F)); if (a < L + W) { c.fillStyle = i % 2 ? C.cyan : C.violet; c.fillRect(a, y + 36, b - a, hh - 36); } } }
      c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, h - 26); c.lineTo(L + W, h - 26); c.stroke(); say(c, '0', L, h - 12, C.mute); say(c, ms(T * 1000), L + W, h - 12, C.mute, 'right');
    },
    text() {
      const F = f(), n = Number(blades()), v = M.flashes(F, n); put('#l2Fo', t('u.ps', { v: F })); put('#l2N', String(v)); put('#l2P', String(F)); put('#l2D', ms(M.darkGap(F, n), 1)); putHTML('#l2Say', t('ch2.say.' + (v < 48 ? 'low' : v < 72 ? 'mid' : 'high'), { v }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; }; blades = group(['l2b1', 'l2b2', 'l2b3'], go); onIn(['l2F'], go);
  // the patch: off at load, unlocked by the warning's own button, stops by itself, on leaving the screen, on hiding the tab, and never runs under reduced motion
  const el = $('#l2Patch'), arm = $('#l2Arm'), slow = $('#l2Slow'), fast = $('#l2Fast'), stop = $('#l2Stop'); let mode = null, t0 = 0, n = 0, armed = false, raf = 0; el.style.background = M.PATCH.mid;
  const note = () => { const c = calm.matches; arm.disabled = c || armed; slow.disabled = fast.disabled = c || !armed; stop.disabled = !mode; put('#l2PSay', c ? t('ch2.patch.calm') : mode === 'slow' ? t('ch2.patch.slow') : mode === 'fast' ? t('ch2.patch.fast', { r: RATE, v: fmt(RATE / 2) }) : armed ? t('ch2.patch.ready') : t('ch2.patch.locked')); };
  patchStop = () => { cancelAnimationFrame(raf); if (!mode) return; mode = null; el.style.background = M.PATCH.mid; note(); };
  const run = now => { if (!mode) return; if (!sim.vis || now - t0 > M.PATCH.maxSec * 1000) { patchStop(); return; } const up = mode === 'slow' ? Math.floor((now - t0) / 1000 * M.PATCH.slowHz * 2) % 2 : n++ % 2; el.style.background = up ? M.PATCH.hi : M.PATCH.lo; raf = requestAnimationFrame(run); };
  const begin = m => { if (calm.matches || !armed) return; players.forEach(p => p.stop()); cancelAnimationFrame(raf); mode = m; t0 = performance.now(); n = 0; note(); raf = requestAnimationFrame(run); };
  arm.addEventListener('click', () => { if (!calm.matches) { armed = true; note(); } }); slow.addEventListener('click', () => begin('slow')); fast.addEventListener('click', () => begin('fast')); stop.addEventListener('click', () => patchStop()); document.addEventListener('keydown', e => { if (e.key === 'Escape') patchStop(); });
  window.__filmPatch = () => ({ mode, armed, bg: el.style.background }); langHooks.push(() => { sim.text(); note(); });
}

/* ───────── lab 3 (ch3): three shots, your order, your lengths ───────── */
{
  const cv = $('#l3Cv'), len = { p: () => num('l3P'), f: () => num('l3Fa'), o: () => num('l3O') }; let ord, obj, pl;
  const shots = () => [...ord()], lens = () => shots().map(k => len[k]()), plan = () => M.cutPlan(lens());
  const paint = (c, b, k) => k === 'f' ? face(c, b, 1, -0.7) : k === 'o' ? objShot(c, b, obj()) : shotBox(c, b, { x: 2.6, y: 1.15, h: 2.5 }, INK.room, g => { room(g, { sitter: false, cup: false }); person(g, 2, 1, C.gold); const q = obj(); if (q === 'letter') g.R(2.75, 0.8, 0.3, 0.03, '#e9e4d6'); else if (q === 'cake') { g.R(2.75, 0.8, 0.3, 0.14, '#c98f6b'); g.R(2.75, 0.93, 0.3, 0.03, '#f0e2d0'); } else { g.R(2.78, 0.8, 0.08, 0.09, C.red); g.R(2.95, 0.8, 0.1, 0.04, C.red); } });
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), s = shots(), L = lens(), T = plan().total, sh = Math.min(64, w * 0.17), b = wide(w - 16, h - sh - 34, 8, 8); let a = 0, k = 0, acc = 0; L.forEach((d, i) => { if (pl.t >= acc - 1e-9) k = i; acc += d; }); paint(c, b, s[k]);
      const y = h - sh - 14, x0 = 10, W = w - 20; s.forEach((q, i) => { const x = x0 + W * a / T, ww = W * L[i] / T - 3; c.save(); c.beginPath(); c.rect(x, y, ww, sh); c.clip(); c.fillStyle = C.line; c.fillRect(x, y, ww, sh); paint(c, wide(Math.min(ww, sh * 16 / 9), sh, x, y), q); c.restore(); c.strokeStyle = i === k ? C.gold : C.line; c.lineWidth = 2; c.strokeRect(x, y, ww, sh); a += L[i]; });
      const px = x0 + W * Math.min(1, pl.t / T); line(c, [[px, y - 5], [px, y + sh + 5]], C.ink, 2);
    },
    text() {
      for (const [o, k] of [['l3Po', 'p'], ['l3Fo', 'f'], ['l3Oo', 'o']]) put('#' + o, sec(len[k](), 1)); const q = plan(), r = M.readOrder(ord()); put('#l3T', sec(q.total, 1)); put('#l3A', sec(q.asl, 1)); put('#l3C', String(q.cuts)); const L = Math.min(...lens());
      putHTML('#l3Say', t('ch3.say.' + r.link, { x: t('ch3.x.' + obj()) }) + ' ' + t('ch3.say.p' + r.where) + (L < 1 ? ' ' + t('ch3.say.short') : ''));
    }
  });
  const go = () => { pl && (pl.t = Math.min(pl.t, plan().total)); sim.text(); sim.dirty = true; };
  ord = group(M.ORDERS.map(o => 'l3' + o), () => { pl.t = 0; go(); }); obj = group(['l3letter', 'l3cake', 'l3broken'], go);
  pl = sim.player = player('l3Play', { dur: () => plan().total, sim: () => sim, step(p) { let a = 0; const L = lens(), st = L.map(d => { const v = a; a += d; return v; }), n = st.find(v => v > p.t + 1e-6); p.t = n == null ? 0 : n; } });
  onIn(['l3P', 'l3Fa', 'l3O'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 4 (ch4): where the second camera stands ───────── */
{
  const cv = $('#l4Cv'), CAM1 = -65, deg2 = () => CAM1 + num('l4D');
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), big = w >= 560, vw = big ? Math.min(w * 0.42, (h - 44) / 2 * 16 / 9) : (w - 26) / 2, vh = vw * 9 / 16, box = i => big ? { x: w - vw - 12, y: h / 2 + (i ? 10 : -vh - 10), w: vw, h: vh } : { x: 8 + i * (vw + 10), y: 10, w: vw, h: vh };
      const mw = big ? w - vw - 30 : w, my = big ? 0 : vh + 20, mh = h - my, cx = mw / 2, cy = my + mh / 2, s = Math.min(mw / 2 - 26, mh / 2 - 26) / 3.75;
      const sd = Math.sin(deg2() * Math.PI / 180); c.save(); c.beginPath(); c.rect(4, my + 4, mw - 8, mh - 8); c.clip(); c.fillStyle = 'rgba(122,214,160,.10)'; c.fillRect(4, cy, mw - 8, mh); c.fillStyle = 'rgba(240,122,109,.08)'; c.fillRect(4, my, mw - 8, cy - my); c.restore();
      line(c, [[8, cy], [mw - 8, cy]], C.mute, 1.5, [6, 5]); dot(c, cx - s, cy, 10, C.gold); dot(c, cx + s, cy, 10, C.cyan);
      [[CAM1, 3.2, C.ink], [deg2(), 3.75, sd < -0.01 ? C.green : sd > 0.01 ? C.red : C.violet]].forEach(([d, r, col], i) => { const a = d * Math.PI / 180, x = cx + r * s * Math.cos(a), y = cy - r * s * Math.sin(a), q = Math.atan2(cy - y, cx - x); for (const e of [-0.28, 0.28]) line(c, [[x, y], [x + 44 * Math.cos(q + e), y + 44 * Math.sin(q + e)]], rgba(col, 0.6), 1.5); dot(c, x, y, 12, col); c.font = FONT; c.fillStyle = '#0c0e13'; c.textAlign = 'center'; c.fillText(String(i + 1), x, y + 0.5); });
      [CAM1, deg2()].forEach((d, i) => { const b = box(i), v = M.view(d), K = b.w * 1.15; c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip(); c.fillStyle = INK.near; c.fillRect(b.x, b.y, b.w, b.h); c.fillStyle = INK.floor; c.fillRect(b.x, b.y + b.h * 0.62, b.w, b.h);
        [[v.A, C.gold, v.faceA], [v.B, C.cyan, -v.faceA]].sort((p, q) => q[0].dep - p[0].dep).forEach(([p, col, fc]) => { const H = p.k * K * 0.62, x = b.x + b.w / 2 + p.x * K, top = b.y + b.h * 0.66 - H * 0.55, r = H * 0.2; c.fillStyle = col; c.beginPath(); c.ellipse(x, top + r * 4.2, r * 1.5, r * 2.6, 0, 0, 7); c.fill(); dot(c, x, top + r, r, INK.skin); if (Math.abs(fc) > 0.08) { c.fillStyle = INK.skin; c.beginPath(); c.moveTo(x + Math.sign(fc) * r * 0.7, top + r * 0.6); c.lineTo(x + Math.sign(fc) * r * (1 + 0.45 * Math.abs(fc)), top + r * 1.15); c.lineTo(x + Math.sign(fc) * r * 0.7, top + r * 1.4); c.fill(); dot(c, x + fc * r * 0.5, top + r * 0.8, r * 0.13, INK.dark); } });
        c.restore(); const col = i ? (sd < -0.01 ? C.green : sd > 0.01 ? C.red : C.violet) : C.ink; c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(b.x, b.y, b.w, b.h); dot(c, b.x + 14, b.y + 14, 9, col); c.fillStyle = '#0c0e13'; c.textAlign = 'center'; c.font = FONT; c.fillText(String(i + 1), b.x + 14, b.y + 14.5); });
    },
    text() {
      const d = deg2(), a = M.view(CAM1), b = M.view(d), k = M.sameSide(CAM1, d), side = v => t('ch4.side.' + v.left); put('#l4Do', t('u.deg', { v: num('l4D') })); put('#l4L1', side(a)); put('#l4L2', side(b)); put('#l4T', t('u.deg', { v: fmt(M.turn(d, CAM1)) })); putHTML('#l4Say', t('ch4.say.' + (num('l4D') === 0 ? 'none' : k)));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; }; onIn(['l4D'], go);
  for (const [id, v] of [['l4a', 50], ['l4b', 65], ['l4c', 180]]) document.getElementById(id).addEventListener('click', () => { $('#l4D').value = v; go(); }); langHooks.push(() => sim.text());
}

/* ───────── lab 5 (ch5): cutting while the arm is moving ───────── */
{
  const cv = $('#l5Cv'); let pl; const cut = () => num('l5C'), off = () => num('l5O') / 24, dur = () => cut() + Math.max(0.5, M.ARM.t0 + M.ARM.dur + 0.5 - (cut() + off()));
  const aim = T => T < cut() ? T : T + off();
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), gh = 96, b = wide(w - 16, h - gh - 16, 8, 8), T = pl.t, two = T >= cut(), phi = M.arm(aim(T));
      shotBox(c, b, two ? { x: 2.45, y: 1.2, h: 1 } : { x: 2.7, y: 1.12, h: 1.9 }, INK.room, g => { room(g, { sitter: false, cup: false }); person(g, 2.2, 1, C.gold, { phi, cup: true }); });
      const f = frame(0, h - gh, w, gh, [8, 12, 10, 12], 0, dur(), 0, M.ARM.deg), pts = (a, z) => { const o = []; for (let i = 0; i <= 60; i++) { const x = a + (z - a) * i / 60; o.push([f.X(x), f.Y(M.arm(x < cut() || z <= cut() ? Math.min(x, z) : x + off()))]); } return o; };
      c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(f.L, f.T, f.R - f.L, f.B - f.T); line(c, pts(0, cut()), C.gold, 2.5); { const o = []; for (let i = 0; i <= 60; i++) { const x = cut() + (dur() - cut()) * i / 60; o.push([f.X(x), f.Y(M.arm(x + off()))]); } line(c, o, C.cyan, 2.5); }
      const j = M.joint(cut(), off()); line(c, [[f.X(cut()), f.Y(j.out)], [f.X(cut()), f.Y(j.in)]], C.red, 3); line(c, [[f.X(cut()), f.T], [f.X(cut()), f.B]], C.mute, 1, [3, 4]); dot(c, f.X(T), f.Y(phi), 5, C.ink);
    },
    text() {
      const j = M.joint(cut(), off()); put('#l5Co', sec(cut(), 2)); put('#l5Oo', t('u.fr', { v: fmt(num('l5O')) })); put('#l5J', t('u.deg', { v: fmt(j.jump) })); put('#l5M', ms(off() * 1000)); put('#l5W', t(cut() <= M.ARM.t0 ? 'ch5.when.before' : cut() >= M.ARM.t0 + M.ARM.dur ? 'ch5.when.after' : 'ch5.when.during'));
      const hid = Math.abs(j.jump) < 1, n = num('l5O'); putHTML('#l5Say', t('ch5.say.' + (n === 0 ? 'match' : hid ? 'still' : n > 0 ? 'skip' : 'twice') + (Math.abs(n) > 12 && !hid ? 'Big' : ''), { d: fmt(Math.abs(j.jump)), s: fmt(Math.abs(off()), 2) }));
    }
  });
  const go = () => { if (pl) pl.t = Math.min(pl.t, dur()); sim.text(); sim.dirty = true; };
  pl = sim.player = player('l5Play', { dur, sim: () => sim, step(p) { const s = [0, cut() - 1 / 24, cut(), dur() - 0.01], n = s.find(v => v > p.t + 1e-6); p.t = n == null ? 0 : n; }, stepKey: 'pl.still' });
  onIn(['l5C', 'l5O'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 6 (ch7): count the cuts in the page's own film ───────── */
{
  const cv = $('#l6Cv'), P = M.filmPlan(), mark = $('#l6Mark'), show = $('#l6Show'); let presses = [], res = null, named = false, lastK = -1, pl;
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), bar = 46, b = wide(w - 16, h - bar - 12, 8, 8), k = M.shotAt(Math.min(pl.t, P.total - 0.01)); filmShot(c, b, k, pl.t - P.at[k]);
      const X = s => 12 + (w - 24) * s / P.total, y = h - bar + 8; c.fillStyle = C.line; c.fillRect(12, y + 10, w - 24, 3);
      if (res || named) P.cuts.forEach((s, i) => { c.fillStyle = !res ? C.mute : res.took[i] == null ? C.red : C.green; c.fillRect(X(s) - 1.5, y, 3, 23); }); if (res) presses.forEach(s => dot(c, X(s), y + 30, 3, C.gold));
      dot(c, X(pl.t), y + 11.5, 5, C.ink); if (named && k !== lastK) { lastK = k; tell(); }
    },
    text() { tell(); const n = v => res ? String(v) : '—'; put('#l6H', res ? res.hits + ' / ' + P.cuts.length : '—'); put('#l6X', n(res && res.missed)); put('#l6E', n(res && res.extra)); put('#l6L', res && res.lag != null ? ms(res.lag * 1000) : '—'); mark.disabled = calm.matches || !pl || !pl.playing || named; show.setAttribute('aria-pressed', String(named)); }
  });
  function tell() {
    if (calm.matches || named) { const k = M.shotAt(Math.min(pl ? pl.t : 0, P.total - 0.01)); putHTML('#l6Say', (calm.matches ? t('ch7.say.calm') + ' ' : '') + (k ? t('ch7.say.named', { n: k, k: t('ch7.type.' + M.FILM[k].type) }) : t('ch7.say.first'))); return; }
    if (!res) { putHTML('#l6Say', t(pl && pl.playing ? 'ch7.say.run' : 'ch7.say.wait')); return; }
    const miss = M.TYPES.map(ty => { let a = 0, n = 0; M.FILM.slice(1).forEach((s, i) => { if (s.type === ty) { n++; if (res.took[i] == null) a++; } }); return t('ch7.type.' + ty) + ' ' + a + '/' + n; }).join(t('ch7.join') + (effLang() === 'en' ? ' ' : '')); putHTML('#l6Say', t('ch7.say.' + (res.hits === 0 ? 'zero' : res.missed ? 'some' : 'all'), { m: miss, p: fmt(100 * res.missed / P.cuts.length) }));
  }
  pl = sim.player = player('l6Play', { dur: () => P.total, sim: () => sim, onstart() { if (pl.t === 0) { presses = []; res = null; } lastK = -1; sim.text(); }, onstop() { sim.text(); }, onend() { if (!named) res = M.score(P.cuts, presses); sim.text(); }, step(p) { const n = P.at.find(v => v > p.t + 1e-6); p.t = n == null ? 0 : n; sim.text(); } });
  const press = e => { if (e.type === 'pointerdown') e.preventDefault(); if (!pl.playing || named) return; pl.tick(); presses.push(pl.t); mark.classList.add('on'); setTimeout(() => mark.classList.remove('on'), 90); };
  mark.addEventListener('pointerdown', press); mark.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(e); } });
  show.addEventListener('click', () => { pl.stop(); named = !named; pl.t = 0; res = null; presses = []; sim.text(); sim.dirty = true; });
  window.__filmTime = () => pl.t; window.__filmStill = k => { pl.stop(); pl.t = P.at[k] + M.FILM[k].d * 0.6; sim.dirty = true; }; // for tests
  langHooks.push(() => sim.text());
}

/* ───────── lab 7 (ch9): how long shots last ───────── */
{
  const cv = $('#l7Cv'), eras = ['silent', 'early', 'mid', 'late', 'short']; let era; const mean = () => M.ASL[era()], sg = () => num('l7S') / 100;
  // one minute of cutting: draws from the same lognormal, fixed seed so the strip does not jitter
  const minute = (m, s) => { const q = M.lengths(m, s); let seed = 11, a = 0; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647, out = []; while (a < 60 && out.length < 400) { const z = Math.sqrt(-2 * Math.log(r())) * Math.cos(2 * Math.PI * r()); a += Math.exp(q.mu + s * z); if (a < 60) out.push(a); } return out; };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), s = sg(), f = frame(0, 0, w, h - 58, [34, 14, 40, 14], 0, 25, 0, 0.42), curve = k => { const q = M.lengths(M.ASL[k], s), o = []; for (let x = 0.05; x <= 25; x += 0.1) o.push([f.X(x), Math.max(f.T, f.Y(q.pdf(x)))]); return o; };
      axes(c, f, t('ch9.cv.x'), t('ch9.cv.y')); xTicks(c, f, [0, 5, 10, 15, 20, 25]); eras.forEach(k => { if (k !== era()) line(c, curve(k), C.dimfill, 1.2); }); const m = mean(), q = M.lengths(m, s); line(c, curve(era()), C.ink, 2.5); line(c, [[f.X(m), f.T + 4], [f.X(m), f.B]], C.gold, 2); line(c, [[f.X(q.median), f.T + 4], [f.X(q.median), f.B]], C.cyan, 2, [5, 4]);
      const y = h - 44, X = v => 14 + (w - 28) * v / 60; let a = 0; [...minute(m, s), 60].forEach((v, i) => { c.fillStyle = i % 2 ? C.dimfill : '#59657f'; c.fillRect(X(a), y, Math.max(0.5, X(v) - X(a) - 1), 18); a = v; }); say(c, t('ch9.cv.min'), 14, h - 12, C.mute);
    },
    text() { const m = mean(), q = M.lengths(m, sg()); put('#l7So', fmt(sg(), 2)); put('#l7M', sec(m, m < 3 ? 2 : 1)); put('#l7D', sec(q.median, 1)); put('#l7U', fmt(100 * q.cdf(2)) + '%'); put('#l7H', fmt(M.perHour(m))); putHTML('#l7Say', t('ch9.say.' + era())); }
  });
  const go = () => { sim.text(); sim.dirty = true; }; era = group(eras.map(k => 'l7' + k), go); onIn(['l7S'], go); langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
