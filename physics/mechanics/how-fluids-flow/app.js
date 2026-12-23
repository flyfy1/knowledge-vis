/* How fluids flow: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.FluidModels;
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
function arrow(c, x1, y1, x2, y2, col, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.4;
  if (Math.hypot(x2 - x1, y2 - y1) < 1.5) return;
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.6 * Math.cos(a), y2 - h * 0.6 * Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42)); c.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); c.closePath(); c.fill();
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

const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const pow = e => (e >= -2 && e <= 3 ? fmt(Math.pow(10, e), Math.max(0, -e)) : '10' + String(e).split('').map(q => SUP[q]).join(''));
const len = m => (m < 1e-3 ? u('um', M.sig(m * 1e6, 2)) : m < 0.0995 ? u('mm', M.sig(m * 1e3, 2)) : m < 0.995 ? u('cm', M.sig(m * 100, 2)) : u('m', M.sig(m, 2)));
const vel = v => (v < 0.995e-3 ? u('ums', M.sig(v * 1e6, 2)) : v < 0.0995 ? u('mms', M.sig(v * 1e3, 2)) : u('ms', M.sig(v, 2)));
const dur = s => (s < 0.995 ? u('msec', M.sig(s * 1e3, 2)) : s < 600 ? u('s', M.sig(s, 2)) : u('min', M.sig(s / 60, 2)));
const prs = (p, k) => (Math.abs(p) >= 1000 ? u('kpa', M.sig(p / 1000, k || 2)) : u('pa', M.sig(p, k || 2)));
const range = (a, b) => { const o = []; for (let i = Math.ceil(a - 1e-9); i <= b + 1e-9; i++) o.push(i); return o; };

/* ───────── ch1: four fluids, one clock ───────── */
(() => {
  const cv = $('#c1Cv'), KS = ['honey', 'oil', 'air', 'water'], COL = { honey: C.gold, oil: C.green, air: C.violet, water: C.cyan };
  let play = 0, last = null;
  const time = () => Math.pow(10, num('c1T'));
  function sync() {
    const T = time(), done = KS.filter(k => T >= M.shear(k, T).t90), rest = KS.filter(k => !done.includes(k));
    put('#c1To', dur(T));
    for (const k of KS) { const S = M.shear(k, T); put('#c1t' + k, dur(S.t90)); put('#c1f' + k, t('ch1.read.tau', { v: S.tau >= 0.001 ? prs(S.tau) : u('pa', fmt(S.tau, 6)) })); }
    const zh = effLang() === 'zh', names = a => a.map(k => (zh ? t('fl.' + k) : t('fl.' + k).toLowerCase())).join(zh ? '、' : ', ');
    putHTML('#c1Say', t('ch1.say.' + (!done.length ? 'none' : rest.length ? 'some' : 'all'), { t: dur(T), a: names(done), b: names(rest) }));
  }
  const S = reg(cv, {
    step(now) { if (last == null) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!play) return; const e = Math.min(2, num('c1T') + dt * 0.7); setv('c1T', e); if (e >= 2) play = 0; sync(); S.dirty = true; },
    draw() {
      const { c, w, h } = fit(cv), T = time(), cw = (w - 12) / 4, top = 52, bot = h - 18, H = bot - top;
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch1.cv.top'), 10, 14);
      KS.forEach((k, i) => {
        const x = 6 + i * cw + 6, W = cw - 12, Q = M.shear(k, T), X = v => x + 3 + v * (W - 8), Y = y => bot - y * H;
        c.fillStyle = COL[k]; c.textAlign = 'center'; c.fillText(t('fl.' + k), x + W / 2, 34);
        c.fillStyle = '#141a25'; c.fillRect(x, top, W, H); c.fillStyle = C.gold; c.fillRect(x, top - 5, W, 5); c.fillStyle = C.dimfill; c.fillRect(x, bot, W, 5);
        c.strokeStyle = C.line; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(X(0), Y(0)); c.lineTo(X(1), Y(1)); c.stroke(); c.setLineDash([]);
        for (let j = 1; j <= 9; j++) arrow(c, X(0), Y(j / 10), X(M.couette(j / 10, Q.s)), Y(j / 10), COL[k], 1.5);
        c.strokeStyle = COL[k]; c.lineWidth = 2.2; c.beginPath(); for (let j = 0; j <= 80; j++) { const y = j / 80; c.lineTo(X(M.couette(y, Q.s)), Y(y)); } c.stroke();
      });
    }
  });
  onIn(['c1T'], () => { play = 0; sync(); S.dirty = true; });
  $('#c1Play').addEventListener('click', () => { if (still) { setv('c1T', 2); sync(); } else { setv('c1T', -4); play = 1; } S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: the narrow pipe ───────── */
(() => {
  const cv = $('#c3Cv'), kpa = p => (p - M.VENT.patm) / 1000; let R = null, tt = [], clock = 0, last = null;
  function sync() {
    const Q = num('c3Q') / 1000, D2 = num('c3D') / 1000, fric = $('#c3F').checked; R = M.venturi({ Q, D2, fric });
    tt = [0]; for (let i = 1; i < R.pts.length; i++) tt.push(tt[i - 1] + (R.pts[i].x - R.pts[i - 1].x) * 2 / (R.pts[i].v + R.pts[i - 1].v));
    put('#c3Qo', u('lps', fmt(num('c3Q'), 2))); put('#c3Do', u('mm', fmt(num('c3D'), 1)));
    put('#c3v1', u('ms', fmt(R.in.v, 2))); put('#c3v2', u('ms', fmt(R.thr.v, 2))); put('#c3pt', R.boil ? t('na') : u('kpa', fmt(kpa(R.thr.p), 1))); put('#c3lo', R.boil ? t('na') : u('kpa', fmt(R.lost / 1000, 1)));
    const k = R.boil ? 'boil' : D2 >= 0.024 ? 'same' : R.thr.p < M.VENT.patm ? 'suck' : fric ? 'main' : 'ideal';
    putHTML('#c3Say', t('ch3.say.' + k, { r: fmt(R.thr.v / R.in.v, 1), dp: u('kpa', fmt(R.drop / 1000, 1)), lost: u('kpa', fmt(R.lost / 1000, 1)) }));
  }
  const S = reg(cv, {
    step(now) { if (last == null) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (still) return; clock += dt * 0.12; S.dirty = true; },
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [h * 0.4, 14, 14, 46], 0, M.VENT.L, -110, 115), mid = h * 0.17, r = d => d / M.VENT.D1 * h * 0.115;
      c.beginPath(); R.pts.forEach((p, i) => (i ? c.lineTo(f.X(p.x), mid - r(p.D)) : c.moveTo(f.X(p.x), mid - r(p.D)))); for (let i = R.pts.length - 1; i >= 0; i--) c.lineTo(f.X(R.pts[i].x), mid + r(R.pts[i].D)); c.closePath();
      c.fillStyle = 'rgba(99,199,230,.13)'; c.fill(); c.strokeStyle = C.mute; c.lineWidth = 2; for (const s of [1, -1]) { c.beginPath(); R.pts.forEach((p, i) => (i ? c.lineTo(f.X(p.x), mid + s * r(p.D)) : c.moveTo(f.X(p.x), mid + s * r(p.D)))); c.stroke(); }
      const total = tt[tt.length - 1], gap = 0.03 / R.in.v, n = Math.ceil(total / gap), off = (clock * num('c3Q') / 0.5 / R.in.v) % gap; let j = 0; // beads enter evenly in time; shown about eight times slower than life at 0.5 L/s
      for (let i = 0; i < n; i++) { const q = i * gap + off; if (q > total) break; while (j < tt.length - 2 && tt[j + 1] < q) j++; const x = R.pts[j].x + (R.pts[j + 1].x - R.pts[j].x) * (q - tt[j]) / (tt[j + 1] - tt[j]), D = M.ventD(x, num('c3D') / 1000); for (const s of [-0.62, 0, 0.62]) dot(c, f.X(x), mid + s * r(D), 2.4, C.cyan); }
      grid(c, f, [], [-100, -50, 50, 100], null, y => (y < 0 ? '−' : '') + Math.abs(y)); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText('0', f.L - 8, f.Y(0));
      c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
      const yv = f.Y(kpa(M.VENT.pvap)); c.strokeStyle = C.red; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, yv); c.lineTo(f.R, yv); c.stroke(); c.setLineDash([]);
      c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch3.cv.p'), 6, f.T - 12); c.fillText(t('ch3.cv.atm'), f.L + 6, f.Y(0) + 11); c.fillStyle = C.red; c.fillText(t('ch3.cv.vap'), f.L + 6, yv - 10);
      curve(c, f, R.pts.map(p => [p.x, kpa(p.p)]), R.boil ? C.red : C.gold, 3, R.boil ? [6, 5] : null);
    }
  });
  onIn(['c3Q', 'c3D'], () => { sync(); S.dirty = true; }); $('#c3F').addEventListener('change', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: laminar or turbulent ───────── */
(() => {
  const cv = $('#c6Cv'), cv2 = $('#c6Cv2'); let P = null, rey = false, clock = 0, last = null;
  const read = () => (rey ? M.REY : Object.assign({}, M.FLUID[radio('c6f')], { D: Math.pow(10, num('c6D')), V: Math.pow(10, num('c6V')) }));
  function sync() {
    const o = read(); P = M.pipe(o);
    put('#c6Do', rey ? u('mm', fmt(o.D * 1000, 1)) : len(o.D)); put('#c6Vo', rey ? u('ms', fmt(o.V, 2)) : vel(o.V));
    put('#c6re', M.sig(P.Re, rey ? 3 : 2)); put('#c6st', t('ch6.state.' + P.regime)); put('#c6dp', P.dp >= 1000 ? u('kpa', M.sig(P.dp / 1000, 2)) : u('pa', M.sig(P.dp, 2)));
    put('#c6ra', P.regime === 'turb' ? u('x', M.sig(P.f / P.lam, 2)) : P.regime === 'lam' ? u('x', '1') : t('na'));
    const k = M.pipe(Object.assign({}, o, { V: o.V * 2 })).dp / P.dp;
    putHTML('#c6Say', t('ch6.say.' + (rey ? 'rey' : P.regime), { r: M.sig(P.f / P.lam, 2), k: fmt(k, 1), re: M.sig(P.Re, 3) }));
  }
  const A = reg(cv, {
    step(now) { if (last == null) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (still) return; clock += dt; A.dirty = true; },
    draw() {
      const { c, w, h } = fit(cv), m = h / 2 + 6, r = h / 2 - 16, s = P.regime; c.fillStyle = 'rgba(163,170,184,.08)'; c.fillRect(8, m - r, w - 16, 2 * r); c.strokeStyle = C.mute; c.lineWidth = 1.5; for (const q of [-r, r]) { c.beginPath(); c.moveTo(8, m + q); c.lineTo(w - 8, m + q); c.stroke(); }
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch6.cv2.toy'), w - 8, 7);
      const wob = (x, n) => Math.sin(x * 0.071 * (1 + n * 0.37) - clock * (3 + n) + n * 2.1) * 0.5 + Math.sin(x * 0.043 * (1 + n * 0.21) - clock * (2.1 + n * 0.6) + n) * 0.5;
      const env = x => (s === 'lam' ? 0 : s === 'turb' ? M.clamp((x - w * 0.22) / (w * 0.18), 0, 1) : M.clamp(1.6 * Math.sin((x - clock * 40) * 2 * Math.PI / Math.max(260, w * 0.6)) - 0.7, 0, 0.8));
      const N = s === 'lam' ? 1 : 9; for (let n = 0; n < N; n++) { c.strokeStyle = C.red; c.globalAlpha = N === 1 ? 1 : 0.55; c.lineWidth = N === 1 ? 3 : 1.4; c.beginPath(); for (let x = 8; x <= w - 8; x += 3) { const y = m + M.clamp(env(x) * (wob(x, n) * 0.95 + (n - 4) * 0.12), -0.94, 0.94) * r; x === 8 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } c.globalAlpha = 1;
    }
  });
  const B = reg(cv2, {
    draw() {
      const { c, w, h } = fit(cv2), L = Math.log10, x0 = Math.min(2, Math.floor(L(P.Re))), x1 = Math.max(6, Math.ceil(L(P.Re))), y1 = Math.max(0, Math.ceil(L(64 / Math.pow(10, x0)) * 2) / 2), f = frame(w, h, [30, 18, 44, 52], x0, x1, -2.3, y1);
      const every = Math.ceil((x1 - x0) / (w < 420 ? 4 : 9)), ye = Math.ceil((y1 + 2) / 5); grid(c, f, range(x0, x1).filter(e => (e - x0) % every === 0), range(-2, y1).filter(e => (e + 2) % ye === 0), pow, pow); axes(c, f, t('ch6.cv2.x'), t('ch6.cv2.y'));
      c.fillStyle = 'rgba(163,170,184,.16)'; c.fillRect(f.X(L(2000)), f.T, f.X(L(4000)) - f.X(L(2000)), f.B - f.T);
      curve(c, f, [[x0, L(64) - x0], [L(2000), L(64 / 2000)]], C.green, 2.5); const p = []; for (let e = L(4000); e <= x1 + 0.01; e += 0.05) p.push([e, L(M.colebrook(Math.pow(10, e), 0))]); curve(c, f, p, C.red, 2.5);
      legend(c, { L: f.L + (f.R - f.L) * 0.36, R: f.R + 4, T: f.T }, [[C.green, t('ch6.cv2.lam')], [C.dimfill, t('ch6.cv2.mid')], [C.red, t('ch6.cv2.turb')]]);
      const X = f.X(L(P.Re)); if (P.regime === 'mid') { c.strokeStyle = C.gold; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(X, f.Y(L(P.lam))); c.lineTo(X, f.Y(L(P.turb))); c.stroke(); c.setLineDash([]); dot(c, X, f.Y(L(P.lam)), 4, C.gold); dot(c, X, f.Y(L(P.turb)), 4, C.gold); } else dot(c, X, f.Y(L(P.f)), 6, C.gold);
    }
  });
  const go = () => { sync(); A.dirty = B.dirty = true; };
  const set = (k, d, v) => { $(`input[name="c6f"][value="${k}"]`).checked = true; setv('c6D', Math.log10(d)); setv('c6V', Math.log10(v)); };
  onIn(['c6D', 'c6V'], () => { rey = false; go(); }); onRadio('c6f', () => { rey = false; go(); });
  $('#c6Tap').addEventListener('click', () => { rey = false; set('water', 0.0151, 1); go(); }); $('#c6Hon').addEventListener('click', () => { rey = false; set('honey', 0.0151, 0.01); go(); });
  $('#c6Rey').addEventListener('click', () => { set('water', M.REY.D, M.REY.V); rey = true; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: the solver, live ───────── */
(() => {
  const cv = $('#c7Cv'), cv2 = $('#c7Cv2'); let W = null, run = true, H = [], T0 = 0, goal = 25, D = [], img = null, off = null, state = 'start', A = null, seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, per = () => W.D / W.Um; // steps per unit of time
  function begin(rest) { // the page opens on a flow computed beforehand by this same solver (start.js, tools/start.cjs); "Start again" runs it from rest
    const Re = num('c7Re'), G = window.FluidStart; if (!W) W = M.wake({ Re, kick: 0.5 }); D = []; state = 'start';
    if (rest || !G) { W.setRe(Re); W.reset(0.5); H = []; T0 = 0; goal = 25; return; }
    W.setRe(G.Re); W.load(Uint8Array.from(atob(G.cells), x => x.charCodeAt(0)), G.steps); W.step(120); H = G.H.slice(); // the join settles within these steps, and the saved force curve covers them
    W.setRe(Re); T0 = Re === G.Re ? G.H[0][0] : W.T(); goal = W.T() + 14;
  }
  function stats(a, b) { // over the time window a..b: mean drag, swing, zero crossings (start-up pressure waves cross far too often: see the limits on st in sync)
    let lo = 1e9, hi = -1e9, cd = 0, n = 0, first = null, lastX = null, k = 0; for (let i = 1; i < H.length; i++) { const q = H[i]; if (q[0] < a || q[0] > b) continue; lo = Math.min(lo, q[1]); hi = Math.max(hi, q[1]); cd += q[2]; n++; }
    const mean = (lo + hi) / 2; for (let i = 1; i < H.length; i++) { const p = H[i - 1], q = H[i]; if (p[0] < a || q[0] > b) continue; if (p[1] < mean && q[1] >= mean) { const x = p[0] + (mean - p[1]) / (q[1] - p[1]) * (q[0] - p[0]); if (first == null) first = x; else k++; lastX = x; } }
    return n ? { amp: (hi - lo) / 2, cd: cd / n, st: k ? k / (lastX - first) : 0 } : null;
  }
  function sync() {
    const Re = num('c7Re'); put('#c7Reo', String(Re)); put('#c7Go', t('ch7.btn.' + (run ? 'pause' : 'run')));
    const now = W ? W.T() : 0, age = now - T0; let st = 'start', N = null;
    if (W && age > 9) { N = stats(now - 9, now); const O = stats(now - 13.5, now - 4.5), Q = stats(now - 4.5, now); st = N.amp < 0.01 ? 'steady' : Q && O && age > 14 && Q.amp < O.amp * 0.93 && Re < 50 ? 'fade' : age > 14 && N.st > 0.15 && N.st < 0.4 && Q.amp > 0.05 && Q.amp < O.amp * 1.1 ? 'shed' : 'start'; }
    state = st;
    put('#c7t', t('ch7.read.tv', { v: fmt(now, 0) })); put('#c7cd', N ? fmt(N.cd, 2) : t('na')); put('#c7am', N ? fmt(N.amp, 2) : t('na')); put('#c7st', N && st === 'shed' ? fmt(N.st, 2) : t('na'));
    putHTML('#c7Say', t('ch7.say.' + (still ? 'still' : st), { n: N && N.st ? fmt(1 / N.st, 1) : t('na'), d: fmt(age, 0) }));
  }
  function advance(ms) { // as many steps as fit in the time given to this frame
    const t1 = performance.now() + ms, cap = still ? 400 : 14; let n = 0;
    while (n < cap && performance.now() < t1) { W.step(2); n += 2; if (W.steps % 10 === 0) { H.push([W.T(), W.cl(), W.cd()]); if (H.length > 1400) H.shift(); } }
    dyeMove(n); return n;
  }
  function dyeMove(n) {
    for (let k = 0; k < n; k += 20) { for (const p of D) { const i = Math.floor(p[0] + 0.5), j = Math.floor(p[1] + 0.5); if (i < 1 || i >= W.nx || j < 1 || j >= W.ny) { p[2] = 1; continue; } const a = p[0] + 0.5 - i, b = p[1] + 0.5 - j, q = W.id(i, j), s = W.sx, L = F => (F[q] * (1 - a) + F[q + 1] * a) * (1 - b) + (F[q + s] * (1 - a) + F[q + s + 1] * a) * b, m = Math.min(20, n - k); p[0] += L(W.ux) * m; p[1] += L(W.uy) * m; } }
    D = D.filter(p => !p[2]); acc += n; while (acc >= 14) { acc -= 14; D.push([W.D * 0.9, W.yc + (rnd() - 0.5) * W.D * 1.7]); } if (D.length > 900) D.splice(0, D.length - 900);
  }
  let acc = 0, tick = 0;
  const S = reg(cv, {
    step() {
      if (!W) { begin(); sync(); }
      if (!run) return;
      if (still) { if (W.T() >= goal) return; advance(12); if (W.T() >= goal) { run = false; sync(); S.dirty = Z.dirty = true; } else if (++tick % 15 === 0) sync(); return; }
      advance(8); S.dirty = Z.dirty = true; if (++tick % 12 === 0) sync();
    },
    draw() {
      const { c, w, h } = fit(cv); if (!W) return; const k = h / W.ny, nx = Math.min(W.nx, Math.ceil(w / k)), ny = W.ny;
      if (!off || off.width !== nx) { off = document.createElement('canvas'); off.width = nx; off.height = ny; img = off.getContext('2d').createImageData(nx, ny); }
      const d = img.data, s = W.sx, g = W.D / W.Um / 3.2; // spin in units of speed over diameter; full colour at 3.2
      for (let j = 1; j <= ny; j++) for (let i = 1; i <= nx; i++) {
        const q = W.id(i, j), o = ((ny - j) * nx + i - 1) * 4; let v = 0; if (!W.solid[q]) { const l = i > 1 && !W.solid[q - 1] ? q - 1 : q, r = i < W.nx && !W.solid[q + 1] ? q + 1 : q, b = j > 1 && !W.solid[q - s] ? q - s : q, a = j < ny && !W.solid[q + s] ? q + s : q; v = ((r > l ? (W.uy[r] - W.uy[l]) / (r - l) : 0) - (a > b ? (W.ux[a] - W.ux[b]) / ((a - b) / s) : 0)) * g; }
        const m = Math.min(1, Math.abs(v)), z = v > 0 ? [233, 185, 73] : [99, 199, 230]; d[o] = 15 + (z[0] - 15) * m * 0.85; d[o + 1] = 18 + (z[1] - 18) * m * 0.85; d[o + 2] = 25 + (z[2] - 25) * m * 0.85; d[o + 3] = 255;
      }
      off.getContext('2d').putImageData(img, 0, 0); c.imageSmoothingEnabled = true; const vw = nx * k; c.drawImage(off, 0, 0, vw, h);
      for (const p of D) if (p[0] < nx) dot(c, p[0] * k, h - p[1] * k, w < 500 ? 1.1 : 1.5, 'rgba(235,232,224,.8)');
      dot(c, W.xc * k, h - W.yc * k, W.D / 2 * k, '#2b3242'); c.strokeStyle = C.ink; c.lineWidth = 1.5; c.beginPath(); c.arc(W.xc * k, h - W.yc * k, W.D / 2 * k, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = C.mute; c.lineWidth = 2; for (const y of [1, h - 1]) { c.beginPath(); c.moveTo(0, y); c.lineTo(vw, y); c.stroke(); }
    }
  });
  const Z = reg(cv2, {
    draw() {
      const { c, w, h } = fit(cv2); if (!W) return; const now = W.T(), f = frame(w, h, [26, 10, 22, 40], Math.max(0, now - 36), Math.max(36, now), -1.3, 1.3);
      grid(c, f, [], [-1, 0, 1], null, y => (y < 0 ? '−1' : String(y))); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv2.y'), 6, 11); c.textAlign = 'right'; c.fillText(t('ch7.cv2.x'), f.R, h - 9);
      curve(c, f, H.map(q => [q[0], q[1]]), C.cyan, 2);
    }
  });
  onIn(['c7Re'], () => { if (W) { W.setRe(num('c7Re')); T0 = W.T(); goal = T0 + 25; run = true; } sync(); });
  $('#c7Go').addEventListener('click', () => { run = !run; if (run && still && W) goal = W.T() + 10; sync(); });
  $('#c7Rst').addEventListener('click', () => { begin(true); run = true; sync(); S.dirty = Z.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: falling balls ───────── */
(() => {
  const cv = $('#c8Cv'), RG = { rain: [1e-5, 6e-3], sand: [2e-5, 5e-3], honey: [5e-4, 2e-2] }, L = Math.log10; let key = '', cache = null;
  const dia = () => { const g = RG[radio('c8k')]; return g[0] * Math.pow(g[1] / g[0], num('c8D')); };
  function sync() {
    const k = radio('c8k'), d = dia(), E = M.fall(k, d), Q = M.drop(k, d); put('#c8Do', len(d)); put('#c8v', vel(E.v)); put('#c8re', M.sig(E.Re, 2)); put('#c8cd', E.cd >= 1000 ? fmt(Number(E.cd.toPrecision(2)), 0) : M.sig(E.cd, 2)); put('#c8t', dur(Q.t95));
    const s = k === 'rain' && d >= 2.8e-3 ? 'flat' : E.share > 0.93 ? 'stokes' : E.Re > 700 ? 'newton' : 'mid';
    putHTML('#c8Say', t('ch8.say.' + s, { k: M.sig(E.stokes / E.v, 2), m: fmt(M.fall(k, 2 * d).v / E.v, 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), k = radio('c8k'), g = RG[k]; if (key !== k) { key = k; cache = []; for (let i = 0; i <= 80; i++) { const d = g[0] * Math.pow(g[1] / g[0], i / 80), E = M.fall(k, d); cache.push([L(d * 1e3), L(E.v), L(E.stokes), L(E.newton)]); } }
      const x0 = cache[0][0], x1 = cache[80][0], y0 = Math.floor(cache[0][1]), y1 = Math.ceil(cache[80][1] + 0.25), f = frame(w, h, [w < 420 ? 86 : 70, 18, 44, 56], x0, x1, y0, y1);
      const ye = y1 - y0 > 5 ? 2 : 1; grid(c, f, range(x0, x1), range(y0, y1).filter(e => (e - y0) % ye === 0), pow, pow); axes(c, f, t('ch8.cv.x'), '');
      curve(c, f, cache.map(p => [p[0], p[2]]), C.cyan, 1.8, [6, 5]); curve(c, f, cache.map(p => [p[0], p[3]]), C.red, 1.8, [6, 5]); curve(c, f, cache.map(p => [p[0], p[1]]), C.ink, 3);
      if (k === 'rain') for (const [d, v] of M.GK) { c.strokeStyle = C.green; c.lineWidth = 2; c.beginPath(); c.arc(f.X(L(d)), f.Y(L(v)), 4, 0, Math.PI * 2); c.stroke(); }
      const d = dia(), E = M.fall(k, d); dot(c, f.X(L(d * 1e3)), f.Y(L(E.v)), 6, C.gold);
      const items = [[C.ink, t('ch8.cv.v')], [C.cyan, t('ch8.cv.st')], [C.red, t('ch8.cv.nw')]]; if (k === 'rain') items.push([C.green, t('ch8.cv.gk')]);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), 8, 12); legend(c, { L: 0, R: w - 4, T: 20 }, items);
    }
  });
  onIn(['c8D'], () => { sync(); S.dirty = true; }); onRadio('c8k', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: the layer on a plate ───────── */
(() => {
  const cv = $('#c9Cv'); let P = null, o = null;
  function sync() {
    o = { k: radio('c9f'), U: Math.pow(10, num('c9U')), L: Math.pow(10, num('c9L')) }; P = M.plate(o.k, o.U, o.L); const lam = P.regime === 'lam';
    put('#c9Uo', vel(o.U)); put('#c9Lo', len(o.L)); put('#c9re', M.sig(P.Re, 2)); put('#c9d', lam ? len(P.d99) : t('na'));
    put('#c9fl', prs(P.fLam)); put('#c9ft', lam ? t('na') : prs(P.fTur));
    putHTML('#c9Say', t('ch9.say.' + P.regime, { d: len(P.d99), x: len(P.x), r: P.fTur ? M.sig(P.fTur / P.fLam, 2) : '' }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), x0 = 22, x1 = w - (w < 500 ? 58 : 96), base = h - 34, H = (h - 110) * 0.92, lam = P.regime === 'lam', tr = lam ? 1 : M.clamp(P.x / o.L, 0, 1), X = q => x0 + q * (x1 - x0), Y = q => base - Math.sqrt(q) * H;
      c.fillStyle = C.dimfill; c.fillRect(x0, base, x1 - x0, 8); c.fillStyle = C.mute; c.textAlign = 'left';
      for (let i = 0; i < 5; i++) arrow(c, 4, base - 10 - i * (H / 4.2), x0 - 3, base - 10 - i * (H / 4.2), C.cyan, 1.4);
      c.beginPath(); c.moveTo(X(0), base); for (let i = 1; i <= 80; i++) { const q = tr * (i / 80) ** 2; c.lineTo(X(q), Y(q)); } c.lineTo(X(tr), base); c.closePath(); c.fillStyle = 'rgba(233,185,73,.10)'; c.fill();
      const seg = (a, b, dash) => { c.strokeStyle = C.gold; c.lineWidth = 2.6; c.setLineDash(dash); c.beginPath(); for (let i = 0; i <= 60; i++) { const q = a + (b - a) * (a ? i / 60 : (i / 60) ** 2); i ? c.lineTo(X(q), Y(q)) : c.moveTo(X(q), Y(q)); } c.stroke(); c.setLineDash([]); };
      seg(0, tr, []); if (tr < 1) seg(tr, 1, [6, 6]);
      if (lam) { const W = w - x1 - 14, eta = y => y * M.BL.e99; for (let i = 1; i <= 8; i++) { const q = i / 7; arrow(c, x1 + 2, base - q * H, x1 + 2 + W * M.BL.at(eta(q)), base - q * H, C.cyan, 1.5); } c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i <= 50; i++) { const q = i / 50 * 8 / 7; c.lineTo(x1 + 2 + W * M.BL.at(eta(q)), base - q * H); } c.stroke(); }
      c.textAlign = 'left'; const items = [[C.gold, t('ch9.cv.edge')]]; legend(c, { L: 0, R: w, T: 2 }, items); c.fillStyle = C.mute;
      if (lam) c.fillText(t('ch9.cv.scale', { v: M.sig(Math.max(1, (H / P.d99) / ((x1 - x0) / o.L)), 2) }), 8, 32);
      c.textAlign = 'center'; c.fillStyle = C.ink; if (tr > 0.3) c.fillText(t('ch9.cv.lam'), X(tr / 2), base + 20); if (tr < 0.7) c.fillText(t('ch9.cv.turb'), X((1 + tr) / 2), base + 20);
      if (tr < 1 && tr > 0.03) { c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(X(tr), base); c.lineTo(X(tr), Y(1) - 6); c.stroke(); c.setLineDash([]); }
    }
  });
  const go = () => { sync(); S.dirty = true; }, set = (k, U, Lx) => { $(`input[name="c9f"][value="${k}"]`).checked = true; setv('c9U', Math.log10(U)); setv('c9L', Math.log10(Lx)); go(); };
  onIn(['c9U', 'c9L'], go); onRadio('c9f', go); $('#c9Fan').addEventListener('click', () => set('air', 2, 0.6)); $('#c9Ship').addEventListener('click', () => set('water', 7, 300));
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
