/* Why planes fly: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.FlightModels;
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
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEG = M.DEG;
function arrow(c, x1, y1, x2, y2, col, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.4;
  if (Math.hypot(x2 - x1, y2 - y1) < 1.5) return;
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.6 * Math.cos(a), y2 - h * 0.6 * Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42)); c.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); c.closePath(); c.fill();
}
/* aerofoil frame → screen, with the oncoming stream level: rotate by the angle of attack about mid-chord */
function view(w, h, F, span) {
  const s = Math.min(w / span, h / 1.35), al = F.p.alpha * DEG, ca = Math.cos(al), sa = Math.sin(al);
  const cx = w * (w > 600 ? 0.46 : 0.45), cy = h * 0.54;
  return { s, at: (X, Y) => { const d = X - 0.5; return [cx + s * (d * ca + Y * sa), cy - s * (-d * sa + Y * ca)]; }, dir: (nx, ny) => [nx * ca + ny * sa, -(-nx * sa + ny * ca)] };
}
function drawFoil(c, F, V) {
  c.beginPath(); F.shape.forEach((p, i) => { if (i % 8 && i !== F.shape.length - 1) return; const q = V.at(p[0], p[1]); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); });
  c.closePath(); c.fillStyle = '#1a1f2b'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 1.8; c.stroke();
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

/* ───────── ch1: the race ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  let R = null, T = 0, last = null, hold = 0;
  const END = 3.1;
  const read = () => ({ alpha: num('c1Al'), kap: num('c1Ka') });
  // the moment worth freezing on: the first of the two inner parcels has just reached the back edge
  const first = () => Math.min(R.up, R.lo);
  function sync() {
    const P = read(); R = M.race(P); const cl = R.F.cl;
    put('#c1Alo', u('deg', fmt(P.alpha, 1))); put('#c1Kao', fmt(P.kap, 2));
    put('#c1Up', fmt(R.up, 2)); put('#c1Lo', fmt(R.lo, 2)); put('#c1Cl', fmt(cl, 2)); put('#c1Eq', fmt(R.eq.cl, 2));
    const rows = R.rows, up = rows.find(r => r.side === 1 && r.i === 0), lo = rows.find(r => r.side === -1 && r.i === 0);
    const d = R.up <= R.lo ? 1 - R.at(lo, R.up)[0] : 1 - R.at(up, R.lo)[0];
    putHTML('#c1Say', t('ch1.say.' + (d < 0.02 ? 'none' : cl > 0 ? 'lead' : 'neg'), { d: fmt(d * 100, 0) }));
  }
  const S = reg(cv, {
    step(now) {
      if (last == null) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (still) return;
      if (hold > 0) { hold -= dt; if (hold <= 0) T = 0; return; }
      T += dt * 0.62; if (T >= END) { T = END; hold = 1.6; } S.dirty = true;
    },
    draw() {
      const { c, w, h } = fit(cv), F = R.F, V = view(w, h, F, w < 600 ? 1.9 : 2.75);
      const now = still ? first() : T;
      for (const side of [1, -1]) {
        const col = side > 0 ? C.cyan : C.gold, rows = R.rows.filter(r => r.side === side);
        c.globalAlpha = 0.22; c.strokeStyle = col; c.lineWidth = 1;
        for (const r of rows) { c.beginPath(); r.path.forEach((p, i) => { const q = V.at(p[0], p[1]); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); }
        c.globalAlpha = 1;
        const pos = rows.map(r => { const p = R.at(r, now); return V.at(p[0], p[1]); });
        c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); pos.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke();
        pos.forEach((q, i) => dot(c, q[0], q[1], i ? 3.4 : 5, col));
      }
      drawFoil(c, F, V);
      const e = V.at(1, 0); c.strokeStyle = C.mute; c.setLineDash([3, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(e[0], 30); c.lineTo(e[0], h - 10); c.stroke(); c.setLineDash([]);
      c.fillStyle = C.bg; c.fillRect(0, 0, w, 26);
      legend(c, { L: 4, R: w - 4, T: 4 }, [[C.cyan, t('ch1.cv.up')], [C.gold, t('ch1.cv.lo')]]);
    }
  });
  const restart = () => { T = 0; hold = 0; S.dirty = true; };
  onIn(['c1Al', 'c1Ka'], () => { sync(); restart(); });
  $('#c1Play').addEventListener('click', restart);
  langHooks.push(sync); sync();
})();

/* ───────── ch2: the box ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const read = () => ({ X: num('c2X'), H: num('c2H') });
  function sync() {
    const P = read(), B = M.box(P), m = Math.round(B.mom * 100);
    put('#c2Xo', u('chord', P.X)); put('#c2Ho', u('chord', P.H));
    put('#c2Mom', m + '%'); put('#c2Prs', (100 - m) + '%'); put('#c2Sum', '100%');
    putHTML('#c2Say', t('ch2.say.' + (m >= 65 ? 'mom' : m <= 35 ? 'prs' : 'even'), { m, p: 100 - m }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), cx = w / 2, cy = h / 2 + 8, s = Math.min((w - 90) / (2 * P.X), (h - 116) / (2 * P.H));
      const X = P.X * s, H = P.H * s;
      c.strokeStyle = C.mute; c.lineWidth = 1.5; c.setLineDash([6, 5]); c.strokeRect(cx - X, cy - H, 2 * X, 2 * H); c.setLineDash([]);
      // vertical speed on the side faces ∝ X/(X² + y²); pressure on the top and bottom faces ∝ H/(x² + H²)
      const k = 5.2 * Math.pow(P.X * P.H, 0.375) * 3, n = Math.max(3, Math.min(9, Math.floor(2 * X / 26))), ns = Math.max(2, Math.min(7, Math.floor(2 * H / 34)));
      for (let i = 0; i < ns; i++) {
        const y = P.H * (-1 + (2 * i + 1) / ns), L = Math.min(32, 2 * H / ns - 4, k * Math.pow(P.X / (P.X * P.X + y * y) * 2, 0.75)), yy = cy - y * s;
        arrow(c, cx - X - 9, yy + L / 2, cx - X - 9, yy - L / 2, C.cyan, 1.8);
        arrow(c, cx + X + 9, yy - L / 2, cx + X + 9, yy + L / 2, C.cyan, 1.8);
      }
      for (let i = 0; i < n; i++) {
        const x = P.X * (-1 + (2 * i + 1) / n), q = Math.min(32, k * Math.pow(P.H / (P.H * P.H + x * x) * 2, 0.75)), xx = cx + x * s;
        arrow(c, xx, cy - H - 4, xx, cy - H - 4 - q, C.red, 1.8);
        arrow(c, xx, cy + H + 5 + q, xx, cy + H + 5, C.red, 1.8);
      }
      const F = M.flow({ alpha: 8 }), ww = M.clamp(s * 3, 22, 80), a = 8 * DEG;
      c.beginPath(); F.shape.forEach((p, i) => { if (i % 12) return; const d = p[0] - 0.5, q = [cx + ww * (d * Math.cos(a) + p[1] * Math.sin(a)), cy - ww * (-d * Math.sin(a) + p[1] * Math.cos(a))]; i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); });
      c.closePath(); c.fillStyle = C.gold; c.fill();
      legend(c, { L: 4, R: w * 0.45, T: 4 }, [[C.cyan, t('ch2.cv.mom')], [C.red, t('ch2.cv.prs')]]);
    }
  });
  onIn(['c2X', 'c2H'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: choose the circulation ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  let F = null, lines = [];
  const read = () => ({ gk: num('c3Gk'), alpha: num('c3Al') });
  function sync() {
    const P = read(); F = M.flow(P);
    const smooth = Math.abs(P.gk - 1) < 1e-9;
    put('#c3Gko', fmt(P.gk * 100, 0) + '%'); put('#c3Alo', u('deg', fmt(P.alpha, 1)));
    put('#c3Cl', fmt(F.cl, 2)); put('#c3G', fmt(P.gk * 100, 0) + '%');
    put('#c3Rear', u('chord', fmt(Math.hypot(F.rear.x - 1, F.rear.y), 3)));
    put('#c3Edge', smooth ? fmt(F.speed(-F.beta + 0.002), 2) + ' × V' : t('inf'));
    putHTML('#c3Say', t('ch3.say.' + (P.gk === 0 ? 'zero' : smooth ? 'kutta' : P.gk < 1 ? 'low' : 'high'), { cl: fmt(F.cl, 2) }));
    lines = [];
    for (let i = -9; i <= 9; i++) lines.push(F.trace(-9, F.start((i * 0.085 + 0.012) * F.chord, -9), { xEnd: 2.7, h: 0.05 }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), V = view(w, h, F, w < 600 ? 1.7 : 2.3);
      c.strokeStyle = C.ink; c.globalAlpha = 0.45; c.lineWidth = 1.1;
      for (const l of lines) { c.beginPath(); l.forEach((p, i) => { const q = V.at(p[0], p[1]); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); }
      c.globalAlpha = 1;
      // pressure whiskers, normal to the surface, spaced evenly along it
      const tb = F.table(240); let prev = null;
      for (let i = 1; i < tb.length - 1; i++) {
        const a = V.at(tb[i - 1].x, tb[i - 1].y), b = V.at(tb[i + 1].x, tb[i + 1].y), q = V.at(tb[i].x, tb[i].y);
        if (prev && Math.hypot(q[0] - prev[0], q[1] - prev[1]) < 9) continue; prev = q;
        const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, nx = -dy / n, ny = dx / n; // outward on screen
        const L = Math.min(h * 0.24, Math.abs(tb[i].cp) * h * 0.085);
        c.strokeStyle = tb[i].cp < 0 ? C.cyan : C.red; c.lineWidth = 2; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[0] + nx * L, q[1] + ny * L); c.stroke();
      }
      drawFoil(c, F, V);
      const r = V.at(F.rear.x, F.rear.y), f = V.at(F.front.x, F.front.y);
      dot(c, f[0], f[1], 4, C.mute); dot(c, r[0], r[1], 6, C.gold);
      c.fillStyle = C.bg; c.fillRect(0, 0, w, 26);
      legend(c, { L: 4, R: w - 4, T: 4 }, [[C.cyan, t('ch3.cv.suc')], [C.red, t('ch3.cv.push')]]);
    }
  });
  onIn(['c3Gk', 'c3Al'], () => { sync(); S.dirty = true; });
  $('#c3K').addEventListener('click', () => { setv('c3Gk', 1); sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch4: stall ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const K = M.CURVE, read = () => ({ V: num('c4V'), bank: num('c4B'), h: num('c4H') });
  function sync() {
    const P = read(), L = M.level(P);
    put('#c4Vo', u('ms', P.V)); put('#c4Bo', u('deg', P.bank)); put('#c4Ho', u('m', fmt(P.h, 0)));
    put('#c4Cl', fmt(L.cl, 2)); put('#c4A', L.alpha == null ? t('na') : u('deg', fmt(L.alpha, 1)));
    put('#c4N', u('g', fmt(L.n, 2))); put('#c4Vs', u('ms', fmt(L.vs, 1)));
    putHTML('#c4Say', t('ch4.say.' + (L.alpha == null ? 'stall' : L.cl > 0.8 * K.cMax ? 'near' : 'ok'), { a: L.alpha == null ? '' : fmt(L.alpha, 1), cl: fmt(L.cl, 2), max: fmt(K.cMax, 2) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), L = M.level(read()), f = frame(w, h, [28, 18, 42, 44], -4, 26, 0, 2.4);
      grid(c, f, [0, 5, 10, 15, 20, 25], [0, 0.5, 1, 1.5, 2], x => x + '°', y => fmt(y, 1));
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      c.fillStyle = 'rgba(240,122,109,.10)'; c.fillRect(f.X(K.aMax), f.T, f.R - f.X(K.aMax), f.B - f.T);
      const pts = fn => { const o = []; for (let a = -3; a <= 26; a += 0.25) o.push([a, fn(a)]); return o; };
      curve(c, f, pts(K.inv), C.mute, 1.6, [5, 5]); curve(c, f, pts(K.real), C.cyan, 2.6);
      const y = f.Y(Math.min(2.4, L.cl)); c.strokeStyle = L.alpha == null ? C.red : C.gold; c.lineWidth = 1.2; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(f.L, y); c.lineTo(L.alpha == null ? f.R : f.X(L.alpha), y); c.stroke(); c.setLineDash([]);
      if (L.alpha != null) dot(c, f.X(L.alpha), y, 6, C.gold);
      legend(c, f, [[C.cyan, t('ch4.cv.real')], [C.mute, t('ch4.cv.inv')]]);
    }
  });
  onIn(['c4V', 'c4B', 'c4H'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: polar and glide ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const LIM = { liner: { V: [110, 290], m: [40000, 80000, 1000] }, light: { V: [24, 80], m: [750, 1200, 10] }, glider: { V: [18, 60], m: [300, 600, 10] } };
  const plane = () => radio('c5p') || 'liner';
  const read = () => Object.assign({}, M.PLANES[plane()], { V: num('c5V'), AR: num('c5Ar'), m: num('c5M'), h: num('c5H') });
  const force = N => (plane() === 'liner' ? u('kn', fmt(N / 1000, 1)) : u('n', fmt(N, 0)));
  function preset() {
    const p = M.PLANES[plane()], L = LIM[plane()], v = $('#c5V'), m = $('#c5M');
    v.min = L.V[0]; v.max = L.V[1]; v.value = p.V; m.min = L.m[0]; m.max = L.m[1]; m.step = L.m[2]; m.value = p.m; setv('c5Ar', p.AR); setv('c5H', p.h);
  }
  function sync() {
    const P = read(), R = M.polar(P), N = R.now;
    put('#c5Vo', u('ms', P.V)); put('#c5Aro', fmt(P.AR, 1)); put('#c5Mo', P.m >= 10000 ? u('t', fmt(P.m / 1000, 0)) : u('kg', fmt(P.m, 0))); put('#c5Ho', u('m', fmt(P.h, 0)));
    put('#c5Dp', force(N.Dp)); put('#c5Di', force(N.Di)); put('#c5Ld', fmt(N.ld, 1)); put('#c5Vb', u('ms', fmt(R.vBest, 0))); put('#c5Max', fmt(R.ldMax, 1)); put('#c5Dist', u('km', fmt(N.ld * P.h / 1000, 0)));
    const k = P.V < R.vStall ? 'stall' : N.ld > 0.985 * R.ldMax ? 'best' : P.V < R.vBest ? 'slow' : 'fast';
    putHTML('#c5Say', t('ch5.say.' + k, { ld: fmt(N.ld, 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), R = M.polar(P), V = LIM[plane()].V, big = plane() === 'liner';
      const top = 2.6 * R.W / R.ldMax, f = frame(w, h, [28, 18, 42, 52], V[0], V[1], 0, top);
      const xs = []; const st = big ? 40 : 10; for (let x = Math.ceil(V[0] / st) * st; x <= V[1]; x += st) xs.push(x);
      grid(c, f, xs, ticks(top, 5), String, y => fmt(big ? y / 1000 : y, 0));
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y') + (big ? ' (kN)' : ' (N)'));
      if (R.vStall > V[0]) { c.fillStyle = 'rgba(240,122,109,.10)'; c.fillRect(f.L, f.T, Math.min(f.R, f.X(R.vStall)) - f.L, f.B - f.T); }
      const pts = key => { const o = []; for (let i = 0; i <= 120; i++) { const v = V[0] + (V[1] - V[0]) * i / 120; o.push([v, R.at(v)[key]]); } return o; };
      curve(c, f, pts('Dp'), C.cyan, 2); curve(c, f, pts('Di'), C.violet, 2); curve(c, f, pts('D'), C.gold, 2.8);
      if (R.vBest >= V[0] && R.vBest <= V[1]) dot(c, f.X(R.vBest), f.Y(R.at(R.vBest).D), 5.5, C.green);
      c.strokeStyle = C.ink; c.lineWidth = 1.2; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(f.X(P.V), f.T + 26); c.lineTo(f.X(P.V), f.B); c.stroke(); c.setLineDash([]);
      if (R.now.D < top) { c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(f.X(P.V), f.Y(R.now.D), 6, 0, Math.PI * 2); c.stroke(); }
      legend(c, f, [[C.gold, t('ch5.cv.d')], [C.cyan, t('ch5.cv.dp')], [C.violet, t('ch5.cv.di')]]);
    }
  });
  onIn(['c5V', 'c5Ar', 'c5M', 'c5H'], () => { sync(); S.dirty = true; });
  onRadio('c5p', () => { preset(); sync(); S.dirty = true; });
  langHooks.push(sync); preset(); sync();
})();

/* ───────── ch9: range ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const mode = () => radio('c9m') || 'jet';
  const read = m => ({ mode: m || mode(), frac: num('c9F'), ld: num('c9L'), eb: num('c9E') * 3600 });
  function sync() {
    const P = read(), R = M.range(P); $('#c9E').disabled = P.mode === 'jet';
    put('#c9Fo', fmt(P.frac * 100, 0) + '%'); put('#c9Lo', fmt(P.ld, 1)); put('#c9Eo', u('whkg', fmt(num('c9E'), 0)));
    put('#c9R', u('km', fmt(R.R / 1000, 0))); put('#c9T', u('hour', fmt(R.hours, 1))); put('#c9N', u('km', fmt(R.naive / 1000, 0))); put('#c9La', fmt(R.last / R.first * 100, 0) + '%');
    putHTML('#c9Say', t('ch9.say.' + P.mode, { r: fmt(R.R / 1000, 0), x: fmt((R.R / R.naive - 1) * 100, 0) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), m = mode(), J = M.range(read('jet')), B = M.range(read('batt'));
      const xm = Math.max(J.R, B.R) / 1000 * 1.06, f = frame(w, h, [28, 24, 42, 52], 0, xm, 0.4, 1.12);
      grid(c, f, ticks(xm, w < 500 ? 3 : 6), [0.4, 0.6, 0.8, 1], x => fmt(x, 0), y => fmt(y * 100, 0) + '%');
      axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      const tr = R => R.track.map(q => [q[0] / 1000, q[1]]);
      curve(c, f, [[0, 1], [J.naive / 1000, 1]], C.mute, 1.6, [5, 5]);
      const one = (R, col, on) => { c.globalAlpha = on ? 1 : 0.4; curve(c, f, tr(R), col, on ? 3 : 2); const e = R.track[R.track.length - 1]; dot(c, f.X(e[0] / 1000), f.Y(e[1]), on ? 6 : 4, col); c.globalAlpha = 1; };
      one(J, C.gold, m === 'jet'); one(B, C.green, m === 'batt');
      legend(c, f, [[C.gold, t('ch9.cv.jet')], [C.green, t('ch9.cv.batt')], [C.mute, t('ch9.cv.naive')]]);
    }
  });
  onIn(['c9F', 'c9L', 'c9E'], () => { sync(); S.dirty = true; });
  onRadio('c9m', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
