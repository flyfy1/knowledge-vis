/* How do hurricanes form: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.HurricaneModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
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
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const sig = x => (x >= 100 ? fmt(Number(x.toPrecision(3)), 0) : x >= 10 ? fmt(x, 0) : x >= 1 ? fmt(x, 1) : x >= 0.1 ? fmt(x, 2) : fmt(x, 3));

const hline = (c, f, y, col) => { c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.font = FONT; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const RM = window.matchMedia('(prefers-reduced-motion: reduce)');
const say = (id, key, v) => putHTML(id, t(key, v));
const band = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const poly = (c, pts, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.setLineDash([]); };

/* arrow head at the end of a stroke */
const tip = (c, x, y, a, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.lineTo(x - s * Math.cos(a - 0.45), y - s * Math.sin(a - 0.45)); c.lineTo(x - s * Math.cos(a + 0.45), y - s * Math.sin(a + 0.45)); c.closePath(); c.fill(); };

/* ───────── ch4: draw in a ring of air ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  let A = null, F = null, D = null, now = 0;
  function sync() {
    const lat = num('c4L'), r0 = num('c4R'), r1 = num('c4E'), drag = radio('c4m') === 'drag';
    F = M.ring({ lat, r0, r1 }); D = M.ring({ lat, r0, r1, drag: true }); A = Object.assign({ lat, r0, r1, drag }, drag ? D : F);
    put('#c4Lo', u('deg', fmt(lat, 0))); put('#c4Ro', u('km', fmt(r0, 0))); put('#c4Eo', u('km', fmt(r1, 0)));
    const v = A.v; put('#c4V', u('ms', fmt(v, 0))); put('#c4K', u('kmh', fmt(v * 3.6, 0))); put('#c4M', lat ? u('pct', fmt(A.kept * 100, 0)) : '—');
    const min = 2 * Math.PI * r1 * 1e3 / v / 60; put('#c4T', v < 0.5 ? '—' : min < 120 ? u('min', fmt(min, 0)) : u('hour', fmt(min / 60, 1)));
    say('#c4Say', 'ch4.say.' + (!lat ? 'eq' : v > 100 ? 'huge' : drag ? 'drag' : 'free'), { v: fmt(v, 0), f: fmt(F.v, 0), l: fmt(100 - Math.round(A.kept * 100), 0) });
  }
  const S = reg(cv, {
    step(t) { const dt = Math.min(60, t - (S.last || t)); S.last = t; if (RM.matches || !A.lat) return; now += dt; S.dirty = true; },
    draw() {
      const { c, w, h } = fit(cv), wide = w > 560, bw = wide ? w * 0.42 : w, bh = wide ? h : h * 0.5, cx = bw / 2, cy = bh / 2, R = Math.min(bw, bh) / 2 - 14, k = R / 600;
      c.setLineDash([5, 5]); c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, A.r0 * k, 0, 7); c.stroke(); c.setLineDash([]);
      const r = Math.max(4, A.r1 * k); c.strokeStyle = C.cyan; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); dot(c, cx, cy, 2, C.red);
      const n = 3, turn = A.lat ? -(RM.matches ? 0.4 : now * 0.00004 * Math.sqrt(A.v)) : 0;                   // counterclockwise seen from above; slow on purpose
      for (let j = 0; j < n; j++) {                                                                          // spiral paths of three pieces of the ring
        const a0 = turn + j * 2 * Math.PI / n, pts = []; let a = a0, last = A.r0;
        for (let i = 0; i <= 60; i++) { const q = A.r0 + (A.r1 - A.r0) * i / 60; if (A.lat) a -= 0.9 * (last - q) / q * Math.min(1, A.v / 60); last = q; pts.push([cx + q * k * Math.cos(a), cy + q * k * Math.sin(a)]); }
        poly(c, pts, C.gold, 1.6); const e = pts[60], b = pts[57]; tip(c, e[0], e[1], Math.atan2(e[1] - b[1], e[0] - b[0]), 9, C.gold);
      }
      const top = Math.max(20, F.v * 1.12), ox = wide ? bw : 0, st = [10, 20, 50, 100, 200, 500].find(s => top / s <= 5), ys = []; for (let v = 0; v <= top; v += st) ys.push(v);
      const f = { L: ox + 44, R: w - 14, T: wide ? 34 : bh + 30, B: h - 42, x0: A.r0, x1: 0, y0: 0, y1: top }; f.X = x => f.L + (f.R - f.L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => f.B - (f.B - f.T) * y / top;
      grid(c, f, [0, 0.25, 0.5, 0.75].map(q => A.r0 * q), ys, x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      curve(c, f, F.pts, C.mute, A.drag ? 1.6 : 3, A.drag ? [6, 5] : null); if (A.drag) curve(c, f, D.pts, C.cyan, 3); dot(c, f.X(A.r1), f.Y(Math.max(0, A.v)), 5, C.cyan);
      legend(c, f, A.drag ? [[C.mute, t('ch4.cv.free')], [C.cyan, t('ch4.cv.drag')]] : [[C.mute, t('ch4.cv.free')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4L', 'c4R', 'c4E'], go); onRadio('c4m', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: income and spending ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  let E = null, W = 0;
  function sync() {
    W = num('c6W'); const sst = num('c6S'), to = num('c6O'); E = M.engine({ sst, to });
    put('#c6Wo', u('ms', fmt(W, 0))); put('#c6So', u('c', fmt(sst, 1))); put('#c6Oo', u('c', fmt(to, 0)));
    put('#c6I', u('wm2', fmt(E.income(W), 0))); put('#c6X', u('wm2', fmt(E.spend(W), 0))); put('#c6V', u('ms', fmt(E.V, 0))); put('#c6K', u('kmh', fmt(E.V * 3.6, 0)));
    say('#c6Say', 'ch6.say.' + (Math.abs(W - E.V) < 1.5 ? 'even' : W < E.V ? 'up' : 'down'), { c: fmt(E.V, 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), top = 2200, f = frame(w, h, [30, 14, 42, 50], 0, 110, 0, top);
      grid(c, f, [0, 20, 40, 60, 80, 100], [0, 500, 1000, 1500, 2000], v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      const a = [], b = []; for (let v = 0; v <= 110; v++) { a.push([v, E.income(v)]); b.push([v, E.spend(v)]); }
      curve(c, f, a, C.gold, 3); curve(c, f, b, C.red, 3);
      const x = f.X(E.V), y = f.Y(E.spend(E.V)); c.strokeStyle = C.cyan; c.lineWidth = 1.4; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x, y); c.lineTo(x, f.B); c.stroke(); c.setLineDash([]); dot(c, x, y, 5, C.cyan);
      c.strokeStyle = C.ink; c.lineWidth = 1.2; c.beginPath(); c.moveTo(f.X(W), f.T + 42); c.lineTo(f.X(W), f.B); c.stroke(); dot(c, f.X(W), f.Y(Math.min(top, E.income(W))), 5, C.gold); dot(c, f.X(W), f.Y(Math.min(top, E.spend(W))), 5, C.red);
      c.font = FONT; band(c, x + 6, f.B - 20, c.measureText(t('ch6.cv.cap')).width + 4, 16, C.bg); label(c, t('ch6.cv.cap'), x + 8, f.B - 12, C.cyan);
      legend(c, { L: f.L, R: f.L + 150, T: f.T + 2 }, [[C.gold, t('ch6.cv.in')], [C.red, t('ch6.cv.out')]]);
    }
  });
  onIn(['c6W', 'c6S', 'c6O'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: a storm stirs the sea ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  let q = null, layer = 40, bed = 400;
  const two = x => fmt(x, x < 0.095 ? 2 : 1);
  function sync() {
    layer = num('c7L'); const speed = num('c7U'), shelf = radio('c7m') === 'shelf'; bed = shelf ? M.SEA.shelf : 400; q = M.stir({ layer, speed, bottom: bed });
    const o = Math.round(M.offerShare(q.T) * 100);
    put('#c7Lo', u('m', fmt(layer, 0))); put('#c7Uo', u('ms', fmt(speed, 1))); put('#c7D', u('m', fmt(q.d, 0))); put('#c7M', u('c', q.mix < 0.005 ? '0' : two(q.mix))); put('#c7Q', u('c', two(q.drink))); put('#c7O', u('pct', fmt(o, 0)));
    say('#c7Say', 'ch7.say.' + (shelf && q.mix < 0.3 ? 'shelf' : q.cool >= 1.5 ? 'cold' : 'mild'), { c: two(q.cool), o: fmt(o, 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 42, 46], 16, 31, 160, 0); f.Y = z => f.T + (f.B - f.T) * z / 160;
      grid(c, f, [16, 20, 24, 28], [0, 40, 80, 120, 160], v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      const end = Math.min(160, bed), a = [], b = []; for (let z = 0; z <= end; z += 0.5) { a.push([M.profile(z, layer), z]); b.push([z <= q.d ? q.T : M.profile(z, layer), z]); }
      curve(c, f, a, C.gold, 2.6, [7, 5]); curve(c, f, b, C.cyan, 3);
      if (bed < 160) { band(c, f.L, f.Y(bed), f.R - f.L, f.B - f.Y(bed), '#2a2420'); label(c, t('ch7.cv.bed'), f.L + 12, f.Y(bed) + 18, C.mute); }
      legend(c, { L: f.L, R: f.L + 170, T: f.T + (bed < 160 ? (f.B - f.T) * 0.55 : 6) }, [[C.gold, t('ch7.cv.before')], [C.cyan, t('ch7.cv.after')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7L', 'c7U'], go); onRadio('c7m', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: a hundred tracks and the cone ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  let q = null, seed = 1, hour = 72, reach = 150, nine = false; const HH = M.HOURS.slice(1);
  function sync() {
    hour = HH[num('c8H')]; reach = num('c8W'); nine = radio('c8m') === 'b'; q = M.cone({ seed, hour, ninety: nine });
    const R = M.radius(hour, nine), out = Math.round(reach - R);
    put('#c8Ho', u('hour', fmt(hour, 0))); put('#c8Wo', u('km', fmt(reach, 0))); put('#c8R', u('km', fmt(R, 0))); put('#c8A', u('of', q.at)); put('#c8B', u('of', q.all)); put('#c8X', u('km', fmt(Math.max(0, out), 0)));
    putHTML('#c8Say', t('ch8.say.' + (nine ? 'b' : 'a'), { h: hour, a: q.at, b: q.all }) + ' ' + (out > 0 ? t('ch8.say.wind', { x: fmt(out, 0) }) : t('ch8.say.small')));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), box = { x0: -2150, x1: 300, y0: -420, y1: 2300 }, k = Math.min((w - 12) / (box.x1 - box.x0), (h - 12) / (box.y1 - box.y0)), ox = w / 2 - (box.x0 + box.x1) / 2 * k, oy = h / 2 + (box.y0 + box.y1) / 2 * k, P = p => [ox + p[0] * k, oy - p[1] * k];
      c.fillStyle = 'rgba(235,232,224,.16)'; c.beginPath(); for (let i = 1; i <= 120; i++) { const p = P(M.centre(i)), r = M.radius(i, nine) * k; c.moveTo(p[0] + r, p[1]); c.arc(p[0], p[1], r, 0, 7); } c.fill();
      q.tracks.forEach((tr, i) => poly(c, tr.map(P), q.whole[i] ? 'rgba(99,199,230,.45)' : 'rgba(240,122,109,.8)', 1));
      const line = []; for (let i = 0; i <= 120; i += 3) line.push(P(M.centre(i))); poly(c, line, C.gold, 3);
      const p = P(M.centre(hour)); c.strokeStyle = C.ink; c.lineWidth = 1.6; c.beginPath(); c.arc(p[0], p[1], M.radius(hour, nine) * k, 0, 7); c.stroke();
      if (reach > 0) { c.fillStyle = 'rgba(179,157,251,.22)'; c.strokeStyle = C.violet; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.arc(p[0], p[1], reach * k, 0, 7); c.fill(); c.stroke(); c.setLineDash([]); }
      dot(c, p[0], p[1], 5, C.gold); dot(c, ...P([0, 0]), 5, C.ink);
      legend(c, { L: 4, R: 160, T: h - 26 }, reach > 0 ? [[C.violet, t('ch8.cv.wind')]] : []);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8H', 'c8W'], go); onRadio('c8m', go); $('#c8Again').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch9: wind and low pressure raise the sea ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  let q = null, L = 100;
  function sync() {
    const wind = num('c9W'), depth = num('c9D'), drop = num('c9P'); L = num('c9L'); q = M.surge({ wind, depth, width: L, drop });
    put('#c9Wo', u('ms', fmt(wind, 0))); put('#c9Do', u('m', fmt(depth, 0))); put('#c9Lo', u('km', fmt(L, 0))); put('#c9Po', u('hpa', fmt(drop, 0)));
    const p = fmt(q.push, 1), l = fmt(q.lift, 1); put('#c9A', u('m', p)); put('#c9B', u('m', l)); put('#c9S', u('m', fmt(q.total, 1)));
    say('#c9Say', 'ch9.say.' + (q.total > 8.5 ? 'huge' : p === l ? 'even' : q.push > q.lift ? 'push' : 'lift'), { p, l, s: fmt(q.total, 1) }); S && (S.wind = wind);
  }
  let S = null;
  S = reg(cv, {
    wind: num('c9W'),
    draw() {
      const { c, w, h } = fit(cv), top = Math.max(3, q.total * 1.25), st = [0.5, 1, 2, 5, 10, 20].find(s => top / s <= 5), ys = []; for (let v = 0; v <= top; v += st) ys.push(v);
      const f = frame(w, h, [34, 14, 54, 44], 0, 1, 0, top), sea = f.L + (f.R - f.L) * 0.86, X = a => f.L + (sea - f.L) * a;
      grid(c, f, [], ys, String, v => fmt(v, st < 1 ? 1 : 0)); band(c, f.L, f.B, f.R - f.L, 16, '#1d3a52'); band(c, sea, f.T, f.R - sea, f.B - f.T + 16, '#2a2420');
      const area = (lo, hi, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i <= 60; i++) c.lineTo(X(i / 60), f.Y(hi(i / 60))); for (let i = 60; i >= 0; i--) c.lineTo(X(i / 60), f.Y(lo(i / 60))); c.fill(); };
      const lift = a => q.lift * a, all = a => q.lift * a + q.at(L * a);                                   // the low is over the shore, so its lift fades out to sea
      area(() => 0, lift, 'rgba(179,157,251,.55)'); area(lift, all, 'rgba(99,199,230,.6)'); poly(c, Array.from({ length: 61 }, (_, i) => [X(i / 60), f.Y(all(i / 60))]), C.ink, 2);
      poly(c, [[f.L, f.Y(0)], [sea, f.Y(0)]], C.gold, 1.5, [5, 4]);
      const n = Math.round(S.wind / 13), y = f.T + 34; for (let i = 0; i < n; i++) { const x = f.L + 14 + i * 26; poly(c, [[x, y], [x + 16, y]], C.gold, 2); tip(c, x + 21, y, 0, 8, C.gold); }
      label(c, t('ch9.cv.off'), f.L, f.B + 30, C.mute); label(c, t('ch9.cv.shore'), f.R, f.B + 30, C.mute, 'right');
      legend(c, { L: f.L - 8, R: f.R, T: 4 }, [[C.cyan, t('ch9.cv.push')], [C.violet, t('ch9.cv.lift')], [C.gold, t('ch9.cv.calm')]]);
    }
  });
  onIn(['c9W', 'c9D', 'c9L', 'c9P'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
