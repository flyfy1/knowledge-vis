/* Why an hour has sixty minutes: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.HourModels;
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
const TW = 2 * Math.PI;

/* ───────── ch2: cut a number into parts ───────── */
(() => {
  const cv = $('#c2Cv'), ALL = Array.from({ length: 144 }, (_, i) => M.divisors(i + 1).length); let n = 60, k = 3, D = null;
  function sync() {
    n = num('c2N'); k = num('c2K'); D = M.cut(n, k); const w = M.wholeCuts(n);
    put('#c2No', fmt(n)); put('#c2Ko', u('parts', fmt(k))); put('#c2E', M.trim(D.each, 2)); put('#c2R', fmt(D.r)); put('#c2D', fmt(ALL[n - 1])); put('#c2C', w.length ? w.join(' · ') : t('ch2.none'));
    putHTML('#c2Say', t('ch2.say.' + (D.whole ? 'whole' : 'rest'), { n: fmt(n), k: fmt(k), q: fmt(D.q), r: fmt(D.r) }) + ' ' + t('ch2.say.' + (M.fewer(n) ? 'top' : 'not'), { n: fmt(n) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 12, W = w - 24, cw = W / n, y = 18, bh = 56;
    for (let i = 0; i < n; i++) { const p = Math.floor(i / Math.max(1, D.q)), left = i >= D.q * k; c.fillStyle = left ? C.red : p % 2 ? C.cyan : C.gold; c.fillRect(x0 + i * cw, y, Math.max(0.8, cw - (cw > 3 ? 1 : 0.4)), bh); }
    c.strokeStyle = C.bg; c.lineWidth = 3; for (let p = 1; p <= k; p++) { const x = x0 + p * D.q * cw; if (x < x0 + W - 1) { c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x, y + bh + 4); c.stroke(); } }
    const f = { ...frame(w, h, [116, 16, 44, 34], 0, 148, 0, 17) }; grid(c, f, [0, 12, 24, 36, 48, 60, 72, 84, 96, 108, 120, 132, 144].filter(v => w > 460 || v % 24 === 0), [0, 5, 10, 15], v => fmt(v), v => fmt(v)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    ALL.forEach((d, i) => { if (i + 1 !== n) dot(c, f.X(i + 1), f.Y(d), 2.3, C.mute); }); c.strokeStyle = C.gold; c.lineWidth = 1.5; c.beginPath(); c.moveTo(f.X(n), f.B); c.lineTo(f.X(n), f.Y(ALL[n - 1])); c.stroke(); dot(c, f.X(n), f.Y(ALL[n - 1]), 6, C.gold);
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b) => { setv('c2N', a); setv('c2K', b); go(); }; onIn(['c2N', 'c2K'], go);
  $('#c2ba').addEventListener('click', () => set(60, 3)); $('#c2bb').addEventListener('click', () => set(100, 3)); $('#c2bc').addEventListener('click', () => set(12, 3)); $('#c2bd').addEventListener('click', () => set(100, 12)); langHooks.push(sync); sync();
})();

/* ───────── ch3: what number do these wedges mean ───────── */
(() => {
  const cv = $('#c3Cv'); let d = [1, 0, 1], how = 'spaced', R = [], v = 0;
  function sync() {
    d = [num('c3A'), num('c3B'), num('c3C')]; how = radio('c3h'); v = M.value(d); R = M.readings(d, how);
    put('#c3Ao', fmt(d[0])); put('#c3Bo', fmt(d[1])); put('#c3Co', fmt(d[2])); put('#c3N', fmt(v)); put('#c3M', d.join(' ; ')); put('#c3K', fmt(R.length));
    put('#c3L', R.length === 0 ? '–' : R.length > 6 ? R.slice(0, 5).map(x => fmt(x)).join(' / ') + ' ' + t('ch3.more', { v: fmt(R[R.length - 1]) }) : R.map(x => fmt(x)).join(' / '));
    putHTML('#c3Say', t('ch3.say.' + (v === 0 ? 'zero' : R.length === 1 ? 'one' : 'many'), { n: fmt(R.length) }));
  }
  const shape = (c, p, col) => { c.fillStyle = col; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill(); };
  const one = (c, x, y, s) => shape(c, [[x, y], [x + s * 0.8, y], [x + s * 0.5, y + s * 0.45], [x + s * 0.4, y + s * 1.25], [x + s * 0.3, y + s * 0.45]], C.ink);
  const ten = (c, x, y, s) => shape(c, [[x, y + s * 0.6], [x + s * 0.85, y], [x + s * 0.5, y + s * 0.6], [x + s * 0.85, y + s * 1.2]], C.gold);
  const gap = (c, x, y, s) => { for (const q of [0, 0.7]) shape(c, [[x + q * s, y], [x + q * s + s * 0.7, y - s * 0.1], [x + q * s + s * 0.5, y + s * 0.4], [x + q * s + s, y + s * 1.2], [x + q * s + s * 0.25, y + s * 0.5]], C.green); };
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), bh = Math.round(h * 0.5); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.clay'), 12, 14); c.fillStyle = '#2c2719'; c.fillRect(12, 28, w - 24, bh - 28);
    const parts = M.written(d, how).split(' ').filter(Boolean), mid = 28 + (bh - 28) / 2;
    if (how === 'crammed') { const m = parts.join(''), rows = Math.max(1, Math.ceil(m.length * 14 / (w - 48))), per = Math.max(1, Math.ceil(m.length / rows)), s = Math.min(20, (w - 48) / per, (bh - 40) / (rows * 1.6)); [...m].forEach((q, i) => (q === 'T' ? ten : one)(c, 24 + (i % per) * s, mid + (Math.floor(i / per) - rows / 2) * s * 1.6 + s * 0.2, s)); }   // long rows wrap, so a wedge stays readable on a phone
    else { const units = parts.reduce((a, p) => { if (p === '/') return a + 3; const q = (p.match(/T/g) || []).length; return a + Math.min(3, q) + Math.min(3, p.length - q) + (q ? 0.3 : 0) + 1.3; }, 0), s = Math.min(20, (w - 40) / Math.max(1, units), (bh - 44) / 4.6); let x = 24; for (const p of parts) { if (p === '/') { gap(c, x, mid - s * 0.6, s); x += s * 3; continue; } const tn = (p.match(/T/g) || []).length, on = p.length - tn, tc = Math.min(3, tn), oc = Math.min(3, on), y = (m, i) => mid - Math.ceil(m / 3) * s * 0.75 + Math.floor(i / 3) * s * 1.5; for (let i = 0; i < tn; i++) ten(c, x + (i % 3) * s, y(tn, i), s); x += tc * s + (tn ? s * 0.3 : 0); for (let i = 0; i < on; i++) one(c, x + (i % 3) * s, y(on, i), s); x += oc * s + s * 1.3; } }
    const f = frame(w, h, [bh + 14, 34, 44, 18], 0, 3, 0, 1), lg = x => Math.log(x) / Math.log(60); grid(c, f, [0, 1, 2, 3], [], x => fmt(Math.pow(60, x)), String); c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch3.cv.x'), w - 12, f.B + 31);
    const y = (f.T + f.B) / 2, put1 = v ? [[f.X(lg(v)), y]] : [], free = (a, b) => put1.every(q => Math.hypot(q[0] - a, q[1] - b) > 12); R.forEach(x => { if (x === v) return; const a = f.X(lg(x)), b = [0, -14, 14, -26, 26].map(k => y + k).find(b => free(a, b)); put1.push([a, b == null ? y : b]); dot(c, a, b == null ? y : b, 4.5, C.cyan); }); if (v) dot(c, f.X(lg(v)), y, 7, C.gold);   // readings close together are stacked, not hidden
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b, e) => { setv('c3A', a); setv('c3B', b); setv('c3C', e); go(); }; onIn(['c3A', 'c3B', 'c3C'], go); onRadio('c3h', go);
  $('#c3ba').addEventListener('click', () => set(0, 0, 1)); $('#c3bb').addEventListener('click', () => set(1, 0, 1)); $('#c3bc').addEventListener('click', () => set(1, 1, 0)); $('#c3bd').addEventListener('click', () => set(1, 24, 30)); langHooks.push(sync); sync();
})();

/* ───────── ch5: hours that stretch with the season ───────── */
(() => {
  const cv = $('#c5Cv'); let lat = 30, day = 171, n = 6, D = null;
  function sync() {
    lat = num('c5L'); day = num('c5D'); n = num('c5N'); D = M.season(lat, day, n); const q = M.date(day), diff = D.day - D.night;
    put('#c5Lo', u('deg', M.trim(lat, 1))); put('#c5Do', t('date', { m: t('mon.' + q.m), d: q.d })); put('#c5No', u('nth', n));
    put('#c5A', u('min', fmt(D.day, 1))); put('#c5B', u('min', fmt(D.night, 1))); put('#c5T', M.hm(D.from) + '–' + M.hm(D.to)); put('#c5S', M.hm(D.rise) + '–' + M.hm(D.set));
    putHTML('#c5Say', t('ch5.say.' + (Math.abs(diff) < 1 ? 'same' : diff > 0 ? 'long' : 'short'), { d: fmt(Math.abs(diff), 1) }) + (n === 6 ? ' ' + t('ch5.say.noon') : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), L = 12, X = q => L + (w - 24) * q / 24, bh = 26;
    const band = (y, a, b, col, on) => { c.fillStyle = col; c.globalAlpha = on ? 1 : 0.5; c.fillRect(X(a) + 0.5, y, Math.max(1, X(b) - X(a) - 1), bh); c.globalAlpha = 1; };
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.eq'), L, 13); for (let i = 0; i < 24; i++) band(24, i, i + 1, C.dimfill, true);
    c.fillStyle = C.mute; c.fillText(t('ch5.cv.se'), L, 66); const y = 78, nt = D.night / 60, dy = D.day / 60;
    for (let i = 0; i < 6; i++) { band(y, i * nt, (i + 1) * nt, C.cyan); band(y, D.set + i * nt, D.set + (i + 1) * nt, C.cyan); } for (let i = 0; i < 12; i++) band(y, D.rise + i * dy, D.rise + (i + 1) * dy, C.gold, i + 1 === n);
    c.fillStyle = C.mute; [0, 6, 12, 18, 24].forEach((q, i) => { c.textAlign = i === 0 ? 'left' : i === 4 ? 'right' : 'center'; c.fillText(q + ':00', X(q), y + bh + 13); });
    const f = frame(w, h, [158, 16, 44, 34], 1, 365, 20, 100), P = [], N = []; for (let i = 1; i <= 365; i += 4) { const s = M.season(lat, i); P.push([i, s.day]); N.push([i, s.night]); }
    grid(c, f, [1, 91, 182, 274], [20, 40, 60, 80, 100], q => t('mon.' + M.date(q).m), q => fmt(q)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y')); curve(c, f, P, C.gold, 2.5); curve(c, f, N, C.cyan, 2.5);
    dot(c, f.X(day), f.Y(D.day), 6, C.gold); dot(c, f.X(day), f.Y(D.night), 6, C.cyan);
    c.textAlign = 'right'; const lw = c.measureText(t('ch5.cv.night')).width; c.fillStyle = C.cyan; c.fillText(t('ch5.cv.night'), f.R, f.T - 10); c.fillStyle = C.gold; c.fillText(t('ch5.cv.day'), f.R - lw - 12, f.T - 10);
  } });
  const go = () => { sync(); S.dirty = true; }, set = q => { setv('c5D', q); go(); }; onIn(['c5L', 'c5D', 'c5N'], go);
  $('#c5ba').addEventListener('click', () => set(171)); $('#c5bb').addEventListener('click', () => set(354)); $('#c5bc').addEventListener('click', () => set(80)); langHooks.push(sync); sync();
})();

/* ───────── ch8: a clock with ten hours ───────── */
(() => {
  const cv = $('#c8Cv'), two = x => String(x).padStart(2, '0'); let m = 720, D = null;
  function sync() {
    m = num('c8T'); const len = num('c8N'), a = M.hm(m / 60); D = M.toDecimal(m * 60); put('#c8To', a); put('#c8No', u('min', fmt(len)));
    put('#c8D', D.h + ' : ' + two(D.m) + ' : ' + two(D.s)); put('#c8P', fmt(D.t / 1000, 1) + '%'); put('#c8L', t('ch8.dmin', { v: fmt(len * 60 / M.DEC.minute, 1) }));
    putHTML('#c8Say', t('ch8.say', { a, h: D.h, m: two(D.m), s: two(D.s), f: String(D.t).padStart(5, '0') }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = Math.min(w / 4 - 10, (h - 56) / 2), cy = 14 + r;
    const face = (cx, N, hourAt, minAt, col, label) => {
      c.strokeStyle = C.line; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, r, 0, TW); c.stroke(); const at = (q, k) => [cx + Math.sin(q * TW) * r * k, cy - Math.cos(q * TW) * r * k];
      c.fillStyle = C.mute; c.textAlign = 'center'; for (let i = 1; i <= N; i++) { const [x, y] = at(i / N, 0.83); c.fillText(String(i), x, y); }
      c.lineCap = 'round'; for (const [q, k, W, cl] of [[hourAt, 0.45, 5, col], [minAt, 0.66, 2.5, C.ink]]) { const [x, y] = at(q, k); c.strokeStyle = cl; c.lineWidth = W; c.beginPath(); c.moveTo(cx, cy); c.lineTo(x, y); c.stroke(); } c.lineCap = 'butt'; dot(c, cx, cy, 4, col); c.fillStyle = col; c.fillText(label, cx, cy + r + 22);
    };
    face(w / 4, 12, m / 720, m / 60, C.cyan, t('ch8.cv.old')); face(w * 3 / 4, 10, D.t / 1e5, D.t / 1e4, C.gold, t('ch8.cv.new'));
  } });
  const go = () => { sync(); S.dirty = true; }, set = q => { setv('c8T', q); go(); }; onIn(['c8T', 'c8N'], go);
  $('#c8ba').addEventListener('click', () => set(720)); $('#c8bb').addEventListener('click', () => set(480)); $('#c8bc').addEventListener('click', () => set(1080)); langHooks.push(sync); sync();
})();

/* ───────── ch11: a day of your own ───────── */
(() => {
  const cv = $('#c11Cv'); let D = null;
  function sync() {
    const d = num('c11D'), h = num('c11H'), s = num('c11S'); D = M.design(d, h, s); put('#c11Do', fmt(d)); put('#c11Ho', fmt(h)); put('#c11So', fmt(s));
    put('#c11A', u('min', M.trim(D.hour, 1))); put('#c11B', u('sec', M.trim(D.minute, 1))); put('#c11C', u('sec', M.trim(D.second, 3))); put('#c11W', t('ch11.of', { v: D.whole }));
    putHTML('#c11Say', t('ch11.say.' + (D.easy ? 'easy' : 'mult'), { w: D.whole, x: fmt(D.step) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), lab = Math.max(...[0, 1, 2].map(i => c.measureText(t('ch11.row.' + i)).width)) + 24, cw = (w - lab - 10) / 8, y0 = 46, rh = (h - y0 - 10) / 3;
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch11.cv.top'), 12, 14); c.textAlign = 'center'; M.FRACS.forEach((k, i) => c.fillText(String(k), lab + cw * (i + 0.5), 34));
    D.grid.forEach((row, r) => { c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch11.row.' + r), 12, y0 + rh * (r + 0.5)); row.forEach((on, i) => { const x = lab + cw * i + 2, y = y0 + rh * r + 2; if (on) { c.fillStyle = C.green; c.fillRect(x, y, cw - 4, rh - 4); } else { c.strokeStyle = C.line; c.lineWidth = 1.5; c.strokeRect(x + 1, y + 1, cw - 6, rh - 6); } }); });
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b, e) => { setv('c11D', a); setv('c11H', b); setv('c11S', e); go(); }; onIn(['c11D', 'c11H', 'c11S'], go);
  $('#c11ba').addEventListener('click', () => set(24, 60, 60)); $('#c11bb').addEventListener('click', () => set(10, 100, 100)); $('#c11bc').addEventListener('click', () => set(12, 8, 15)); $('#c11bd').addEventListener('click', () => set(60, 60, 60)); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
