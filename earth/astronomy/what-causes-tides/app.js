/* What causes tides: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TideModels;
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
  const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1.5) return; const a = (x1 - x0) / L, b = (y1 - y0) / L, k = Math.min(7, L * 0.6);
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w || 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - a * k, y1 - b * k); c.stroke();
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - a * k - b * k * 0.55, y1 - b * k + a * k * 0.55); c.lineTo(x1 - a * k + b * k * 0.55, y1 - b * k - a * k * 0.55); c.fill();
}

/* ───────── ch1: the pull, and the pull minus the centre's share ───────── */
(() => {
  const cv = $('#c1Cv'); let F = null;
  const read = () => ({ diff: radio('c1m') === 'diff', sun: radio('c1b') === 'sun', d: num('c1D') });
  function sync() {
    const p = read(), b = p.sun ? M.SUN : M.MOON; F = M.field(b, b.d * p.d / M.E.R);
    const g = x => x / M.G9 * 1e6, T = M.field(M.MOON, M.MOON.d / M.E.R).cube, small = x => fmt(x, x < 1 ? 3 : x < 100 ? 1 : 0);
    put('#c1Do', fmt(p.d, 2)); put('#c1C', u('ug', small(g(F.c)))); put('#c1N', u('ug', small(g(F.dn)))); put('#c1F', u('ug', small(-g(F.df)))); put('#c1X', u('x', fmt(F.cube / T, F.cube / T < 10 ? 2 : 0)));
    putHTML('#c1Say', t('ch1.say.' + (p.diff ? 'diff' : 'pull'), { p: fmt((F.near / F.far - 1) * 100, p.sun ? 3 : 1), n: small(g(F.dn)), f: small(-g(F.df)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = read(), R = Math.min(h * 0.27, w * 0.2), cx = w * 0.44, cy = h / 2;
    c.fillStyle = '#1d3a52'; c.beginPath(); c.arc(cx, cy, R, 0, TW); c.fill(); c.strokeStyle = C.line; c.lineWidth = 1.5; c.stroke();
    const mx = Math.max(...F.pts.map(q => p.diff ? Math.hypot(q.dx, q.dy) : Math.hypot(q.px, q.py))), k = R * 0.62 / mx;
    for (const q of F.pts) { const x = cx + R * q.x, y = cy - R * q.y; arrow(c, x, y, x + k * (p.diff ? q.dx : q.px), y - k * (p.diff ? q.dy : q.py), p.diff ? C.red : C.gold, 2); }
    if (!p.diff) arrow(c, cx, cy, cx + k * F.c, cy, C.ink, 2.5); dot(c, cx, cy, 4, C.ink);
    c.fillStyle = C.gold; c.textAlign = 'right'; c.fillText(t(p.sun ? 'ch1.cv.sun' : 'ch1.cv.moon'), w - 12, 18);
  } });
  onIn(['c1D'], () => { sync(); S.dirty = true; }); onRadio('c1m', () => { sync(); S.dirty = true; }); onRadio('c1b', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch2: a ring of falling stones ───────── */
(() => {
  const cv = $('#c2Cv'), R = { rest: M.ring(false), orbit: M.ring(true) }; let A = null;
  function sync() {
    const m = radio('c2m'), d = num('c2T'); A = R[m].at(d);
    put('#c2To', u('day', d)); put('#c2N', fmt(A.near, 3)); put('#c2F', fmt(A.far, 3)); put('#c2S', fmt(A.side, 3)); put('#c2D', u('km', fmt(A.dist / 1e3, 0)));
    putHTML('#c2Say', t('ch2.say.' + (d ? m : 'zero'), { d, n: fmt((A.near - 1) * 100, 1), f: fmt((A.far - 1) * 100, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), k = Math.min(h * 0.4, w * 0.23), cx = w / 2, cy = h / 2 + 8;
    c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, k, 0, TW); c.stroke(); c.setLineDash([]);
    c.strokeStyle = C.dimfill; c.lineWidth = 1.5; c.beginPath(); A.rel.forEach((p, i) => { const x = cx + k * p[0], y = cy - k * p[1]; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.stroke();
    A.rel.forEach((p, i) => dot(c, cx + k * p[0], cy - k * p[1], 5, i === 0 || i === 8 ? C.red : i === 4 || i === 12 ? C.cyan : C.ink)); dot(c, cx, cy, 6, C.gold);
    c.fillStyle = C.gold; c.textAlign = 'right'; c.fillText(t('ch2.cv.moon'), w - 12, 16);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(12, 16); c.lineTo(32, 16); c.stroke(); c.setLineDash([]); c.fillText(t('ch2.cv.start'), 38, 16);
  } });
  onIn(['c2T'], () => { sync(); S.dirty = true; }); onRadio('c2m', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: the ideal tide on a turning Earth ───────── */
(() => {
  const cv = $('#c3Cv'); let P = null;
  function sync() {
    const la = num('c3L'), de = num('c3M'); P = M.spin(la, de); const cm = x => u('cm', fmt(x * 100, 0)), gap = (P.high - P.second) * 100;
    put('#c3Lo', latName(la)); put('#c3Mo', u('deg', de < 0 ? '−' + -de : de)); put('#c3N', t(P.two ? 'ch3.n2' : 'ch3.n1')); put('#c3H', cm(P.high)); put('#c3K', P.two ? cm(P.second) : t('none')); put('#c3R', cm(P.range));
    putHTML('#c3Say', t('ch3.say.' + (!P.two ? 'one' : gap < 0.5 ? 'same' : 'uneven'), { d: fmt(gap, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), wide = w > 560, la = num('c3L') * M.RAD, de = num('c3M') * M.RAD, bw = wide ? w * 0.38 : w, bh = wide ? h : h * 0.46;
    const cx = bw * 0.46, cy = bh / 2 + 4, R = Math.min(bw * 0.27, bh * 0.3), wat = a => R * (1.12 + 0.2 * (1.5 * Math.cos(a) ** 2 - 0.5));
    c.fillStyle = 'rgba(99,199,230,.2)'; c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * TW; c.lineTo(cx + wat(a) * Math.cos(a), cy - wat(a) * Math.sin(a)); } c.fill(); c.stroke();
    c.fillStyle = '#1d3a52'; c.beginPath(); c.arc(cx, cy, R, 0, TW); c.fill();
    const s = Math.sin(de), q = Math.cos(de); c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(cx - 1.28 * R * s, cy + 1.28 * R * q); c.lineTo(cx + 1.28 * R * s, cy - 1.28 * R * q); c.stroke();
    const A = [cx + R * Math.cos(la - de), cy - R * Math.sin(la - de)], B = [cx - R * Math.cos(la + de), cy - R * Math.sin(la + de)];
    c.setLineDash([3, 3]); c.strokeStyle = C.gold; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.setLineDash([]); dot(c, ...A, 5.5, C.gold); dot(c, ...B, 5.5, C.red);
    c.fillStyle = C.ink; c.textAlign = 'right'; c.fillText(t('ch3.cv.moon'), bw - 6, 14);
    const f = wide ? frame(w, h, [64, 14, 42, bw + 46], 0, 50, -20, 40) : frame(w, h, [bh + 58, 12, 40, 40], 0, 50, -20, 40);
    grid(c, f, [0, 12, 24, 36, 48], [-20, 0, 20, 40], v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    const pts = []; for (let i = 0; i <= 200; i++) pts.push([i / 4, P.h(i / 4) * 100]); curve(c, f, pts, C.cyan, 2.6);
    [0, 0.5, 1, 1.5, 2].forEach((k, i) => { const x = k * M.LUNAR_DAY; if (x <= 50) dot(c, f.X(x), f.Y(P.h(x) * 100), 5, i % 2 ? C.red : C.gold); });
    const y0 = f.T - (wide ? 46 : 44); c.textAlign = 'left'; [[C.gold, 'ch3.cv.a'], [C.red, 'ch3.cv.b']].forEach(([col, k], i) => { dot(c, f.L + 6, y0 + i * 17, 4.5, col); c.fillStyle = C.mute; c.fillText(t(k), f.L + 16, y0 + i * 17); });
  } });
  onIn(['c3L', 'c3M'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: two Kelvin waves and the point between them ───────── */
(() => {
  const cv = $('#c5Cv'), HALF = M.LUNAR_DAY / 2; let B = null, play = false, last = 0, hr = num('c5T');
  const seen = () => B.nodes.filter(n => n[1] !== null && Math.abs(n[1]) < B.W / 2);
  function sync() {
    const lat = num('c5L'), g = num('c5G'); B = M.basin({ lat, depth: num('c5D'), r: num('c5R') });
    const [x, y] = M.shore(B, g), n = lat === 0 ? 0 : seen().length, dir = lat === 0 ? 'no' : lat > 0 ? 'ccw' : 'cw';
    put('#c5Lo', latName(lat)); put('#c5Do', u('m', num('c5D'))); put('#c5Ro', u('pct', fmt(B.r * 100, 0))); put('#c5Go', u('pct', fmt(g * 100, 0))); put('#c5To', u('hr', fmt(num('c5T'), 1)));
    put('#c5A', u('pct', fmt(B.amp(x, y) * 100, 0))); put('#c5H', u('hr', fmt(B.highAt(x, y), 1))); put('#c5N', n ? String(n) : t('none')); put('#c5W', n || lat === 0 ? t('ch5.dir.' + dir) : t('ch5.dir.no')); put('#c5Play', t(REDUCED.matches ? 'ch5.step' : play ? 'ch5.pause' : 'ch5.play'));
    putHTML('#c5Say', t('ch5.say.' + (lat === 0 ? 'zero' : n ? 'point' : 'out'), { dir: t('ch5.dir.' + dir) }));
  }
  const S = reg(cv, {
    step(now) {
      if (!play) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;                  // 2.5 tidal hours per second, whatever the frame rate
      hr = (hr + dt * 2.5) % HALF; setv('c5T', Math.min(12.4, hr).toFixed(1)); put('#c5To', u('hr', fmt(num('c5T'), 1))); S.dirty = true;
    },
    draw() {
      const { c, w, h } = fit(cv), hrs = play ? hr : num('c5T'), mw = Math.min(w - 20, (h - 130) * B.L / B.W), mh = mw * B.W / B.L, x0 = (w - mw) / 2, y0 = 12;
      const X = x => x0 + x / B.L * mw, Y = y => y0 + mh / 2 - y / B.W * mh, nx = 72, ny = 40, top = B.amp(0, B.W / 2) + 0.2;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const v = M.clamp(B.level((i + 0.5) / nx * B.L, (0.5 - (j + 0.5) / ny) * B.W, hrs) / top, -1, 1), a = Math.abs(v), to = v > 0 ? [240, 122, 109] : [70, 140, 215];
        c.fillStyle = `rgb(${[26, 31, 43].map((z, k) => Math.round(z + (to[k] - z) * a))})`; c.fillRect(x0 + i * mw / nx, y0 + j * mh / ny, mw / nx + 1, mh / ny + 1);
      }
      // where it is high tide right now
      c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); const im = (i, j) => { const Z = B.z(i / nx * B.L, (0.5 - j / ny) * B.W), a = M.W_M2 * hrs * 3600; return [Z[0] * Math.sin(a) + Z[1] * Math.cos(a), Z[0] * Math.cos(a) - Z[1] * Math.sin(a)]; };
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(p => [...p, ...im(...p)]); if (q.reduce((s, p) => s + p[3], 0) <= 0) continue; const hit = [];
        for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1) % 4]; if (a[2] * b[2] < 0) { const s = a[2] / (a[2] - b[2]); hit.push([a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1])]); } }
        if (hit.length === 2) { c.moveTo(x0 + hit[0][0] * mw / nx, y0 + hit[0][1] * mh / ny); c.lineTo(x0 + hit[1][0] * mw / nx, y0 + hit[1][1] * mh / ny); }
      }
      c.stroke();
      c.strokeStyle = '#8d7a55'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0 + mw, y0); c.lineTo(x0, y0); c.lineTo(x0, y0 + mh); c.lineTo(x0 + mw, y0 + mh); c.stroke();
      if (num('c5L') !== 0) for (const p of seen()) { dot(c, X(p[0]), Y(p[1]), 7, '#0f1219'); dot(c, X(p[0]), Y(p[1]), 5, '#ffd23f'); }
      const [gx, gy] = M.shore(B, num('c5G')); dot(c, X(gx), Y(gy), 7, '#0f1219'); dot(c, X(gx), Y(gy), 5.5, '#ffffff');
      const f = frame(w, h, [y0 + mh + 34, 14, 40, 16], 0, 24.8, -top, top); c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
      c.textAlign = 'center'; c.fillStyle = C.mute; for (const v of [6, 12, 18]) c.fillText(String(v), f.X(v), f.B + 13); axes(c, f, t('ch5.cv.x'), t('ch5.cv.gauge'));
      const pts = []; for (let i = 0; i <= 124; i++) pts.push([i / 5, B.level(gx, gy, i / 5)]); curve(c, f, pts, C.ink, 2.2); dot(c, f.X(hrs), f.Y(B.level(gx, gy, hrs)), 5, C.gold);
    }
  });
    $('#c5Play').addEventListener('click', () => {
    if (REDUCED.matches) { play = false; setv('c5T', num('c5T') + 1 > 12.4 ? 0 : num('c5T') + 1); } else { play = !play; last = performance.now(); }
    hr = num('c5T'); sync(); S.dirty = true;
  });
  onIn(['c5L', 'c5D', 'c5R', 'c5G'], () => { sync(); S.dirty = true; }); onIn(['c5T'], () => { play = false; hr = num('c5T'); sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: a bay with a rhythm of its own ───────── */
(() => {
  const cv = $('#c7Cv'); let B = null;
  const read = () => ({ L: num('c7L') * 1e3, h: num('c7H'), mu: num('c7F') * 1e-5, w: M.W_M2 * (radio('c7p') === 'diur' ? 0.5 : 1) });
  function sync() {
    const p = read(); B = M.bay(p); const T = TW / p.w / 3600;
    put('#c7Lo', u('km', num('c7L'))); put('#c7Ho', u('m', p.h)); put('#c7Fo', String(num('c7F'))); put('#c7G', u('x', fmt(B.gain, 1))); put('#c7P', u('hr', fmt(B.period, 1))); put('#c7T', u('hr', fmt(T, 1))); put('#c7Q', u('km', fmt(B.quarter / 1e3, 0)));
    const q = B.period / T; putHTML('#c7Say', t('ch7.say.' + (q < 0.85 ? 'short' : q > 1.15 ? 'long' : 'near'), { p: fmt(B.period, 1), t: fmt(T, 1), g: fmt(B.gain, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = read(), th = h * 0.36, L0 = 54, R0 = w - 20, mid = th * 0.52, X = x => L0 + (R0 - L0) * x / 800e3, k = Math.min(9, th * 0.4 / Math.max(1, B.gain)), pr = [];
    for (let i = 0; i <= 80; i++) { const x = p.L * i / 80; pr.push([X(x), k * Math.hypot(...B.at(x))]); }
    c.fillStyle = 'rgba(99,199,230,.16)'; c.beginPath(); pr.forEach((q, i) => i ? c.lineTo(q[0], mid - q[1]) : c.moveTo(q[0], mid - q[1])); [...pr].reverse().forEach(q => c.lineTo(q[0], mid + q[1])); c.fill();
    for (const s of [-1, 1]) { c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath(); pr.forEach((q, i) => i ? c.lineTo(q[0], mid + s * q[1]) : c.moveTo(q[0], mid + s * q[1])); c.stroke(); }
    c.strokeStyle = '#8d7a55'; c.lineWidth = 4; c.beginPath(); c.moveTo(L0 - 2, 6); c.lineTo(L0 - 2, th - 8); c.lineTo(X(p.L), th - 8); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.head'), 8, mid); const mxx = X(p.L) + 8, mw = c.measureText(t('ch7.cv.mouth')).width; if (mxx + mw < w - 4) c.fillText(t('ch7.cv.mouth'), mxx, mid);
    const pts = []; let hi = 4; for (let km = 50; km <= 800; km += 4) { const g = M.bay(Object.assign({}, p, { L: km * 1e3 })).gain; pts.push([km, g]); hi = Math.max(hi, g); } hi = Math.max(hi, B.gain) * 1.12;
    const f = frame(w, h, [th + 34, 20, 42, L0], 0, 800, 0, hi); grid(c, f, [200, 400, 600, 800], ticks(hi, 4), v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    if (B.quarter < 800e3) { const xq = f.X(B.quarter / 1e3); c.strokeStyle = C.green; c.setLineDash([4, 4]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(xq, f.T); c.lineTo(xq, f.B); c.stroke(); c.setLineDash([]); }
    curve(c, f, pts, C.red, 2.6); dot(c, f.X(p.L / 1e3), f.Y(B.gain), 6, C.gold);
  } });
  onIn(['c7L', 'c7H', 'c7F'], () => { sync(); S.dirty = true; }); onRadio('c7p', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: a tide-predicting machine ───────── */
(() => {
  const cv = $('#c8Cv'), KEYS = Object.keys(M.GROUP); let names = [], port = 'boston';
  const span = () => ({ d3: 3, d10: 10, d31: 31 }[radio('c8s')]);
  function sync() {
    port = radio('c8p'); names = KEYS.filter(k => $('#c8' + k).checked).flatMap(k => M.GROUP[k]); const n = span(), d = $('#c8D'), top = 32 - n; if (Number(d.max) !== top) d.max = String(top); d.disabled = n === 31;
    const P = M.NOAA.ports[port].pred, s = M.score(port, names), one = s.rms * 100;
    put('#c8Do', u('jan', d.value)); put('#c8N', String(names.length)); put('#c8R', u('cm', fmt(one, 1))); put('#c8M', u('cm', fmt(s.max * 100, 0))); put('#c8T', u('m', fmt((Math.max(...P) - Math.min(...P)) / 1000, 2)));
    putHTML('#c8Say', t('ch8.say.' + (!names.length ? 'none' : s.rms / ((Math.max(...P) - Math.min(...P)) / 1000) < 0.04 ? 'good' : 'some'), { n: names.length, r: fmt(one, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = M.NOAA.ports[port].pred, n = span(), d0 = Number($('#c8D').value), h0 = (d0 - 1) * 24, h1 = h0 + n * 24; let lo = Math.min(...P) / 1000, hi = Math.max(...P) / 1000; const pad = (hi - lo) * 0.08; lo -= pad; hi += pad * 4.4;
    const f = frame(w, h, [26, 14, 42, 48], h0, h1, lo, hi), st = [0.1, 0.2, 0.5, 1, 2].find(s => (hi - lo) / s <= 7), ys = []; for (let v = Math.ceil(lo / st) * st; v <= hi - pad * 3; v += st) ys.push(Math.abs(v) < 1e-9 ? 0 : v);
    const e = n === 3 ? 1 : n === 10 ? 2 : 5, xs = []; for (let d = d0; d < d0 + n; d += e) xs.push((d - 1) * 24); grid(c, f, xs, ys, v => fmt(Math.round(v / 24) + 1, 0), v => fmt(v, st < 1 ? 1 : 0)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    for (let i = h0; i <= Math.min(h1, 743); i++) dot(c, f.X(i), f.Y(P[i] / 1000), n === 3 ? 3 : n === 10 ? 2 : 1.3, C.gold);
    const pts = [], dt = n / 40; for (let x = h0; x <= h1 + 1e-9; x += dt) pts.push([x, M.tide(port, names, x)]); curve(c, f, pts, C.cyan, n === 31 ? 1.2 : 2);
    legend(c, f, [[C.cyan, t('ch8.cv.sum')], [C.gold, t('ch8.cv.noaa'), true]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8D'], go); KEYS.forEach(k => $('#c8' + k).addEventListener('change', go)); onRadio('c8p', go); onRadio('c8s', go);
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
