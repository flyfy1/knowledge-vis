/* Why volcanoes erupt: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.VolcanoModels;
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

const TW = 2 * Math.PI;
function arrow(c, x0, y0, x1, y1, col, w) {
  const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1.5) return; const a = (x1 - x0) / L, b = (y1 - y0) / L, k = Math.min(7, L * 0.6);
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w || 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - a * k, y1 - b * k); c.stroke();
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - a * k - b * k * 0.55, y1 - b * k + a * k * 0.55); c.lineTo(x1 - a * k + b * k * 0.55, y1 - b * k - a * k * 0.55); c.fill();
}


const mag = v => { if (v < 100) return fmt(v, v < 1 ? 3 : v < 10 ? 1 : 0); if (v < 1e5) { const p = Math.pow(10, Math.floor(Math.log10(v)) - 1); return fmt(Math.round(v / p) * p, 0); } const e = Math.floor(Math.log10(v) + 1e-9); return fmt(v / Math.pow(10, e), 1) + ' × 10' + sup(e); };
const sup = e => [...String(e)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const kmT = m => (m < 1000 ? u('m', fmt(m, m < 10 ? 0 : 0)) : u('km', fmt(m / 1000, 1)));
const speed = v => (v < 0.095 ? u('mmd', mag(v * 86400)) : u('ms', fmt(v, v < 10 ? 1 : 0)));
const btn = (id, fn) => $('#' + id).addEventListener('click', fn);
function blobText(c, s, x, y, col, al) { c.textAlign = al || 'left'; c.fillStyle = col; c.fillText(s, x, y); }

/* ───────── ch2: a rising parcel ───────── */
(() => {
  const cv = $('#c2Cv'); let w = 4, z = 2000, A = null;
  const R = M.rng(11), spots = Array.from({ length: 1600 }, () => [R() * 2 - 1, R() * 2 - 1, 0.45 + 0.9 * R()]).filter(p => p[0] * p[0] + p[1] * p[1] < 0.94);
  function sync() {
    w = num('c2W'); z = num('c2Z'); A = M.parcel(w, z); const b = M.firstBubble(w), g = u('pct', fmt(A.phi * 100, A.phi > 0.99 ? 1 : 0)), v = u('x', fmt(A.vol, A.vol < 10 ? 1 : 0));
    put('#c2Wo', u('pct', fmt(w, 1))); put('#c2Zo', kmT(z)); put('#c2P', u('mpa', fmt(A.P / 1e6, A.P < 1e7 ? 1 : 0))); put('#c2D', u('pct', fmt(A.dis, 1))); put('#c2G', g); put('#c2V', v);
    putHTML('#c2Say', t('ch2.say.' + (z === 0 ? 'top' : A.free <= 1e-9 ? 'none' : A.phi > 0.7 ? 'foam' : 'some'), { b: kmT(b), g, v }));
  }
  const S = reg(cv, { draw() {
    const { c, w: W, h } = fit(cv), bw = Math.min(W * 0.34, 210), cx = bw / 2 + 4, cy = h / 2, r = bw / 2 - 2;
    const k = Math.max(0, (A.phi - 0.5) / 0.5), mixc = (a, b) => Math.round(a + (b - a) * k); c.fillStyle = `rgb(${mixc(122, 255)},${mixc(47, 217)},${mixc(34, 176)})`; c.beginPath(); c.arc(cx, cy, r, 0, TW); c.fill(); c.save(); c.beginPath(); c.arc(cx, cy, r, 0, TW); c.clip();
    // bubbles are placed until their area makes up the share of the volume (drawn as area)
    const want = Math.min(0.9, A.phi), size = 1.4 + 9 * Math.pow(A.phi, 1.5); let left = want * Math.PI * r * r; c.fillStyle = '#ffd9b0'; const put2 = [];
    if (A.phi > 0) for (const p of spots) { if (left <= 0) break; const q = Math.max(1, size * p[2]), x = cx + p[0] * r, y = cy + p[1] * r; if (put2.some(o => (o[0] - x) ** 2 + (o[1] - y) ** 2 < (o[2] + q + 0.4) ** 2)) continue; put2.push([x, y, q]); c.beginPath(); c.arc(x, y, q, 0, TW); c.fill(); if (k > 0) { c.strokeStyle = 'rgba(122,47,34,.55)'; c.lineWidth = 0.8; c.stroke(); } left -= Math.PI * q * q; }
    c.restore(); c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, r, 0, TW); c.stroke();
    const x0 = bw + 8, f = frame(W - x0, h, [66, 12, 44, 40], 0, 8, 10, 0); c.save(); c.translate(x0, 0);
    grid(c, f, [0, 2, 4, 6, 8], [0, 2, 4, 6, 8, 10], String, String); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const sat = [], act = []; for (let i = 0; i <= 200; i++) { const d = i * 50, s = M.sol(M.PARCEL.rock * M.G * d + M.ATM, M.PARCEL.T); sat.push([s, d / 1000]); act.push([Math.min(s, w), d / 1000]); }
    curve(c, f, sat, C.gold, 2.5); curve(c, f, act, C.cyan, 2.5, [5, 4]); dot(c, f.X(A.dis), f.Y(z / 1000), 6, C.ink);
    c.restore(); c.lineWidth = 2.5; [[C.gold, 'ch2.cv.sat', 14], [C.cyan, 'ch2.cv.path', 32]].forEach(([col, k, y]) => { c.strokeStyle = col; c.beginPath(); c.moveTo(8, y); c.lineTo(22, y); c.stroke(); blobText(c, t(k), 28, y, C.mute); });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2W', 'c2Z'], go); langHooks.push(sync); sync();
})();

/* ───────── ch3: thickness of a melt ───────── */
(() => {
  const cv = $('#c3Cv'); let s = 50, w = 0.5, T = 1150;
  const lg = h => M.logEta(M.mix(s), h, T + 273.15);
  function sync() {
    s = num('c3S'); w = num('c3W'); T = num('c3T'); const e = lg(w), k = e - lg(0);
    put('#c3So', u('pct', fmt(s, 0))); put('#c3Wo', u('pct', fmt(w, 1))); put('#c3To', u('deg', fmt(T, 0)));
    put('#c3E', u('pas', mag(Math.pow(10, e)))); put('#c3H', u('x', mag(Math.pow(10, e) / M.HONEY))); put('#c3X', u('x', mag(Math.pow(10, -k))));
    putHTML('#c3Say', t('ch3.say.' + (e < 2.5 ? 'thin' : e < 4.5 ? 'mid' : e < 9 ? 'thick' : 'stiff')) + (w === 0 ? ' ' + t('ch3.say.dry') : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w: W, h } = fit(cv), f = frame(W, h, [28, 16, 44, 50], 0, 5, 0, 15);
    grid(c, f, [0, 1, 2, 3, 4, 5], [0, 3, 6, 9, 12, 15], String, v => (v ? '10' + sup(v) : '1')); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    const y = f.Y(Math.log10(M.HONEY)); c.strokeStyle = C.green; c.lineWidth = 1.5; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke(); c.setLineDash([]); blobText(c, t('ch3.cv.honey'), f.R - 4, y - 10, C.green, 'right');
    const p = []; for (let i = 0; i <= 100; i++) p.push([i / 20, lg(i / 20)]); curve(c, f, p, C.gold, 2.8); dot(c, f.X(w), f.Y(lg(w)), 6, C.ink);
    legend(c, { ...f, L: f.R - c.measureText(t('ch3.cv.dry')).width - 46 }, [[C.gold, t('ch3.cv.dry')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3S', 'c3W', 'c3T'], go); langHooks.push(sync); sync();
  const set = (a, b, d) => () => { setv('c3S', a); setv('c3W', b); setv('c3T', d); go(); }; btn('c3B', set(50, 0.5, 1150)); btn('c3A', set(60, 3, 950)); btn('c3R', set(75, 4, 850));
})();

/* ───────── ch4: the conduit ───────── */
const LEAK = [0, 0.5, 0.8, 0.9, 0.95, 0.98, 0.99, 0.995, 0.999, 1];
(() => {
  const cv = $('#c4Cv'); let r = null; const memo = {};
  function sync() {
    const kind = radio('c4k'), water = num('c4W'), leak = LEAK[num('c4L')], id = [kind, water, leak].join(); r = memo[id] || (memo[id] = M.conduit({ kind, water, leak }));
    const out = r.kind === 'puff' && r.u < 1 || r.kind === 'flow' && kind === 'rhyolite' ? 'dome' : r.kind, dep = r.frag ? M.PIPE.L - r.frag.z : 0, us = speed(r.u), ds = kmT(dep);
    put('#c4Wo', u('pct', fmt(water, 1))); put('#c4Lo', u('pct', fmt(leak * 100, leak > 0.99 && leak < 1 ? 1 : 0))); put('#c4U', us); put('#c4R', r.rate < 1000 ? u('kgs', fmt(r.rate, 0)) : u('tkgs', mag(r.rate / 1000))); put('#c4K', r.frag ? ds : t('ch4.none')); put('#c4O', t('ch4.out.' + out));
    putHTML('#c4Say', t('ch4.say.' + out, { u: us, f: ds, h: u('m', mag(r.up)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w: W, h } = fit(cv), T0 = 28, B0 = h - 44, L = M.PIPE.L, pw = Math.min(54, W * 0.13), px = 14, Y = z => B0 - (B0 - T0) * z / L;
    c.fillStyle = '#2a2620'; c.fillRect(0, T0, pw + 28, B0 - T0);
    for (let i = 1; i < r.pts.length; i++) { const a = r.pts[i - 1], b = r.pts[i], q = a[3], y1 = Y(b[0]), y0 = Y(a[0]); c.fillStyle = a[5] ? `rgb(${150 + 60 * q},${150 + 55 * q},${160 + 50 * q})` : `rgb(${120 + 135 * q},${40 + 150 * q},${30 + 90 * q})`; c.fillRect(px, y1, pw, y0 - y1 + 0.8); }
    const x0 = pw + 40, f = frame(W - x0, h, [28, 14, 44, 34], -4, 2.6, 6, 0); c.save(); c.translate(x0, 0);
    grid(c, f, [-4, -2, 0, 2], [0, 2, 4, 6], v => ({ '-4': '0.0001', '-2': '0.01', 0: '1', 2: '100' })[v], String); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    curve(c, f, r.pts.map(p => [Math.log10(Math.max(1e-9, p[2])), (L - p[0]) / 1000]), C.cyan, 2.8); c.restore();
    if (r.frag) { const y = Y(r.frag.z); c.strokeStyle = C.gold; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(4, y); c.lineTo(x0 + f.R, y); c.stroke(); c.setLineDash([]); const lw = Math.log10(r.pts.find(p => p[5]) ? r.pts.find(p => p[5])[2] : 1), left = f.X(lw) > (f.L + f.R) / 2; blobText(c, t('ch4.cv.brk'), x0 + (left ? f.L + 6 : f.R - 4), y > B0 - 20 ? y - 11 : y + 12, C.gold, left ? 'left' : 'right'); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4W', 'c4L'], go); onRadio('c4k', go); langHooks.push(sync); sync();
  const set = (k, w, l) => () => { document.querySelector(`input[name="c4k"][value="${k}"]`).checked = true; setv('c4W', w); setv('c4L', l); go(); };
  btn('c4F', set('basalt', 0.5, 6)); btn('c4N', set('basalt', 1, 0)); btn('c4D', set('rhyolite', 4, 5)); btn('c4B', set('rhyolite', 4, 0));
})();

/* ───────── ch5: build a cone ───────── */
(() => {
  const cv = $('#c5Cv'); let K = null;
  function sync() {
    const n = num('c5N'), a = num('c5A') / 100, tau = num('c5T'); K = M.cone(n, a, tau); const s = u('deg', fmt(K.slope, K.slope < 10 ? 1 : 0)).replace(' °C', '°');
    put('#c5No', u('layer', n)); put('#c5Ao', u('pct', fmt(a * 100, 0))); put('#c5To', t('ch5.' + (tau < 3.8 ? 'soft' : tau < 4.7 ? 'mid' : 'hard'))); put('#c5H', u('m', fmt(K.H, 0))); put('#c5R', kmT(K.foot)); put('#c5L', s); put('#c5V', u('km3', fmt(K.put / 1e9, 2)));
    putHTML('#c5Say', t('ch5.say.' + (n === 1 ? 'one' : K.slope < 10.5 ? 'flat' : a >= 0.5 && K.slope > 31.5 && K.slope < 34.5 ? 'ash' : K.slope > 33.5 ? 'steep' : 'mid'), { s }));
  }
  const S = reg(cv, { draw() {
    const { c, w: W, h } = fit(cv), f = frame(W, h, [44, 14, 44, 14], 0, K.foot * 1.08, 0, 1), sx = (f.R - f.L) / (K.foot * 1.08), ex = Math.max(1, Math.min(20, Math.floor((f.B - f.T) / (K.H * sx)))), sy = sx * Math.min(ex, (f.B - f.T) / (K.H * sx));
    const X = i => f.L + (i + 0.5) * K.dr * sx, N = Math.min(M.CONE.n, Math.ceil(K.foot * 1.08 / K.dr)); let below = new Array(M.CONE.n).fill(0);
    for (const [top, ash] of K.hist) { c.fillStyle = ash ? '#7d8596' : '#c2503f'; c.strokeStyle = C.bg; c.lineWidth = K.hist.length > 15 ? 0.5 : 1; c.beginPath(); c.moveTo(f.L, f.B - top[0] * sy); for (let i = 0; i < N; i++) c.lineTo(X(i), f.B - top[i] * sy); for (let i = N - 1; i >= 0; i--) c.lineTo(X(i), f.B - below[i] * sy); c.lineTo(f.L, f.B - below[0] * sy); c.closePath(); c.fill(); c.stroke(); below = top; }
    grid(c, f, ticks(K.foot * 1.08, 4), [], v => fmt(v / 1000, K.foot < 1200 ? 2 : 1), String); axes(c, f, t('ch5.cv.x'));
    c.textAlign = 'left'; let x = f.L; for (const [col, k] of [['#c2503f', 'ch5.cv.lava'], ['#7d8596', 'ch5.cv.ash']]) { c.fillStyle = col; c.fillRect(x, 9, 12, 12); blobText(c, t(k), x + 17, 15, C.mute); x += c.measureText(t(k)).width + 32; } blobText(c, ex > 1 ? t('ch5.cv.ex', { v: ex }) : t('ch5.cv.true'), f.R, 33, C.gold, 'right');
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5N', 'c5A', 'c5T'], go); langHooks.push(sync); sync();
  const set = (n, a, tt) => () => { setv('c5N', n); setv('c5A', a); setv('c5T', tt); go(); }; btn('c5S', set(40, 0, 3)); btn('c5C', set(40, 50, 5.2)); btn('c5I', set(40, 100, 3)); btn('c5D', set(4, 0, 5.5));
})();

/* ───────── ch6: rate and height ───────── */
(() => {
  const cv = $('#c6Cv'); let m = 6.9;
  const near = () => M.COLUMNS.filter(e => Math.abs(e[2] - m) <= 0.3).map(e => e[3]).sort((a, b) => a - b);
  function sync() {
    m = num('c6M'); const h = M.colLog(m), n = near(), kt = v => u('km', fmt(v, v < 10 ? 1 : 0)), rate = Math.pow(10, m);
    put('#c6Mo', rate < 1000 ? u('kgs', mag(rate)) : u('tkgs', mag(rate / 1000))); put('#c6H', kt(h)); put('#c6B', fmt(h * M.BAND[0], h < 20 ? 1 : 0) + '–' + kt(h * M.BAND[1])); put('#c6N', fmt(n.length, 0)); put('#c6R', n.length ? fmt(n[0], 1) + '–' + kt(n[n.length - 1]) : t('ch6.none'));
    putHTML('#c6Say', t('ch6.say.' + (m < 4.5 ? 'low' : m > 8 || n.length < 3 ? 'top' : 'mid'), { h: kt(h), a: n.length ? kt(n[0]) : '', b: n.length ? kt(n[n.length - 1]) : '' }));
  }
  const S = reg(cv, { draw() {
    const { c, w: W, h } = fit(cv), f = frame(W, h, [28, 20, 44, 34], 1, 9, 0, 40), xs = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    grid(c, f, xs, [0, 10, 20, 30, 40], v => '10' + sup(v), String); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    const p = []; for (let x = 1; x <= 9.001; x += 0.05) p.push(x); c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip(); c.fillStyle = 'rgba(233,185,73,.13)'; c.beginPath(); p.forEach((x, i) => { const y = f.Y(M.colLog(x) * M.BAND[1]); i ? c.lineTo(f.X(x), y) : c.moveTo(f.X(x), y); }); p.slice().reverse().forEach(x => c.lineTo(f.X(x), f.Y(M.colLog(x) * M.BAND[0]))); c.fill(); c.restore();
    for (const e of M.COLUMNS) dot(c, f.X(e[2]), f.Y(e[3]), 2.6, Math.abs(e[2] - m) <= 0.3 ? C.cyan : '#6d7788'); curve(c, f, p.map(x => [x, M.colLog(x)]), C.gold, 2.6);
    c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(m), f.T + 40); c.lineTo(f.X(m), f.B); c.stroke(); c.setLineDash([]); dot(c, f.X(m), f.Y(M.colLog(m)), 6, C.ink);
    const ly = f.T + 12; c.strokeStyle = C.gold; c.lineWidth = 2.6; c.beginPath(); c.moveTo(f.L + 8, ly); c.lineTo(f.L + 22, ly); c.stroke(); blobText(c, t('ch6.cv.fit'), f.L + 27, ly, C.mute); c.fillStyle = 'rgba(233,185,73,.25)'; c.fillRect(f.L + 8, ly + 12, 14, 11); blobText(c, t('ch6.cv.band'), f.L + 27, ly + 18, C.mute);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6M'], go); langHooks.push(sync); sync();
  const set = v => () => { setv('c6M', v); go(); }; btn('c6O', set(4.65)); btn('c6S', set(6.9)); btn('c6P', set(8.25));
})();

/* ───────── ch10: the alarm line ───────── */
(() => {
  const cv = $('#c10Cv'), D = [0.3, 1, 2, 3]; let seed = 5, V = null, line = 1;
  function sync() {
    line = num('c10L'); const d = num('c10D'), st = num('c10S') / 100; V = M.unrest(seed, D[d], st); const a = M.alarm(V, line), q = V.filter(v => v.quiet).length, all = a.hit + a.falseA;
    put('#c10Lo', fmt(line, 1)); put('#c10Do', t('ch10.dv.' + d)); put('#c10So', u('pct', fmt(st * 100, 0))); put('#c10H', a.hit + ' / ' + (a.hit + a.miss)); put('#c10M', fmt(a.miss, 0)); put('#c10F', fmt(a.falseA, 0)); put('#c10P', all ? u('pct', fmt(a.hit / all * 100, 0)) : t('ch10.none'));
    putHTML('#c10Say', t('ch10.say.' + (a.miss <= 5 && a.falseA >= 50 ? 'low' : a.falseA <= 5 && a.miss >= 50 ? 'high' : 'mid'), { m: a.miss, f: a.falseA }) + (q ? ' ' + t('ch10.say.steam', { q }) : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w: W, h } = fit(cv), X = v => 10 + (W - 20) * (Math.max(-3.4, Math.min(6.4, v)) + 3.4) / 9.8, R = M.rng(3); c.font = FONT;
    [[true, 46, 'ch10.cv.e', C.red], [false, 118, 'ch10.cv.n', C.mute]].forEach(([e, y, k, col]) => { for (const v of V) if (v.erupt === e) { const yy = y + (R() - 0.5) * 34; c.globalAlpha = v.x >= line ? 1 : 0.5; if (v.quiet) { c.strokeStyle = C.violet; c.lineWidth = 1.6; c.beginPath(); c.arc(X(v.x), yy, 3.4, 0, TW); c.stroke(); } else dot(c, X(v.x), yy, 3.4, e ? C.red : '#8b93a4'); } c.globalAlpha = 1; blobText(c, t(k), 10, y - 32, col); });
    const x = X(line); c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, 24); c.lineTo(x, 140); c.stroke(); c.font = FONT; const tw = c.measureText(t('ch10.cv.line')).width; blobText(c, t('ch10.cv.line'), Math.max(10, Math.min(W - 10 - tw, x - tw / 2)), 150, C.gold); blobText(c, t('ch10.cv.x'), W - 10, h - 9, C.mute, 'right');
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c10L', 'c10D', 'c10S'], go); btn('c10N', () => { seed = seed % 97 + 7; go(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
