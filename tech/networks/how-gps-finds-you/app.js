/* How GPS finds you: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.GpsModels;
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
const press = (sel, key, val) => $$(sel).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[key] === val)));
const on = id => document.getElementById(id).checked;
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const len = m => { const a = Math.abs(m); return a >= 1000 ? u('km', fmt(a / 1000, a >= 1e5 ? 0 : 1)) : a >= 1 ? u('m', fmt(a, a >= 100 ? 0 : 1)) : u('cm', fmt(a * 100, a >= 0.1 || a === 0 ? 0 : 1)); };
const nice = (v, steps) => steps.find(s => s >= v) || steps[steps.length - 1];

/* ───────── ch3: correlation ───────── */
(() => {
  const cv = $('#c3Cv'), MS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000], read = () => ({ ms: MS[num('c3M')], loss: num('c3L'), delay: num('c3D'), replica: radio('c3r') === 'other' ? 24 : 12 });
  let key = '', K = null; const run = () => { const P = read(), k = JSON.stringify(P); if (k !== key) { key = k; K = M.correlate(P); } return K; };
  function sync() {
    const P = read(), R = run();
    put('#c3Mo', u('ms', fmt(P.ms, 0))); put('#c3Lo', u('db', fmt(P.loss, 0))); put('#c3Do', u('chip', fmt(P.delay, 0)));
    put('#c3B', u('chip', fmt(R.best, 0))); put('#c3T', u('chip', fmt(P.delay, 0))); put('#c3R', u('x', fmt(R.peak / R.rival, 2))); put('#c3N', u('x', fmt(R.chipSd, R.chipSd < 10 ? 1 : 0)));
    putHTML('#c3Say', t('ch3.say.' + (P.replica !== 12 ? 'wrong' : R.found ? 'found' : R.best === P.delay ? 'weak' : 'lost'), { d: fmt(R.best, 0), us: fmt(R.best / 1.023, 0) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), R = run(), P = R.P, n = 120, mid = Math.round(h * 0.38);
      { const f = frame(w, mid, [26, 14, 6, 34], 0, n, -1, 1); let mx = 1.4; for (let i = 0; i < n; i++) mx = Math.max(mx, Math.abs(R.got[i])); f.y0 = -mx; f.y1 = mx; const code = M.code(12);
        c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
        const a = [], b = []; for (let i = 0; i < n; i++) { a.push([i, R.got[i]], [i + 1, R.got[i]]); const v = code[(i - P.delay + 1023) % 1023]; b.push([i, v], [i + 1, v]); }
        curve(c, f, a, C.cyan, 1.2); curve(c, f, b, C.gold, 2); legend(c, { L: f.L - 8, R: f.R, T: 0 }, [[C.cyan, t('ch3.cv.raw')], [C.gold, t('ch3.cv.code')]]); }
      { c.save(); c.translate(0, mid); let lo = -0.3, hi = 1.1; for (const v of R.c) { if (v < lo) lo = v; if (v > hi) hi = v; } const f = frame(w, h - mid, [28, 14, 38, 34], 0, 1022, lo * 1.05, hi * 1.08), q = hi > 3 ? Math.ceil(hi / 3) : 1, ys = []; for (let v = 0; v <= hi; v += q) ys.push(v);
        grid(c, f, [0, 250, 500, 750, 1000], ys, x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
        curve(c, f, Array.from(R.c, (v, i) => [i, v]), C.cyan, 1); dot(c, f.X(R.best), f.Y(R.peak), 5, R.found ? C.green : C.red); c.restore(); }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3M', 'c3L', 'c3D'], go); onRadio('c3r', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: geometry ───────── */
(() => {
  const a = $('#c4Sky'), b = $('#c4Cv'); let sky = M.SKIES.open.map(s => s.slice()), pre = 'open', sel = 0;
  const dirOf = E => { const d = ((E.th / Math.PI * 180) % 180 + 180) % 180; return d < 22.5 || d >= 157.5 ? 2 : d < 67.5 ? 1 : d < 112.5 ? 0 : 3; };
  const disc = r => { const w = r.width, h = r.height; return { x: w / 2, y: h / 2 + 6, R: Math.min(w, h) / 2 - 24 }; };
  const at = (g, s) => { const q = g.R * (90 - s[1]) / 90, z = s[0] * Math.PI / 180; return [g.x + q * Math.sin(z), g.y - q * Math.cos(z)]; };
  function sync() {
    const s = num('c4S'), D = M.dop(sky), E = D && M.ellipse(D.Q, s), bad = !D || D.h > 100, d = bad ? '' : t('ch4.dir.' + dirOf(E));
    setv('c4A', sky[sel][0]); setv('c4E', sky[sel][1]); $$('input[name="c4p"]').forEach(e => { e.checked = Number(e.value) === sel; });
    put('#c4Ao', u('deg', fmt(sky[sel][0], 0))); put('#c4Eo', u('deg', fmt(sky[sel][1], 0))); put('#c4So', u('m', fmt(s, 1))); press('#lab4 .btn', 'pre', pre);
    put('#c4H', bad ? t('na') : u('x', fmt(D.h, 1))); put('#c4V', bad ? t('na') : u('x', fmt(D.v, 1))); put('#c4L', bad ? t('na') : u('m', fmt(E.a * M.K95, E.a * M.K95 < 10 ? 1 : 0))); put('#c4D', bad ? t('na') : d);
    putHTML('#c4Say', t('ch4.say.' + (bad ? 'none' : D.h < 1.5 ? 'good' : D.h < 5 ? 'mid' : 'bad'), { h: bad ? '' : fmt(D.h, 1), dir: d }));
  }
  const S = reg([a, b], {
    draw() {
      { const { c, w, h } = fit(a), g = disc({ width: w, height: h }); c.lineWidth = 1; for (const e of [0, 30, 60]) { c.strokeStyle = e ? C.grid : C.mute; c.beginPath(); c.arc(g.x, g.y, g.R * (90 - e) / 90, 0, 7); c.stroke(); }
        c.strokeStyle = C.grid; c.beginPath(); c.moveTo(g.x - g.R, g.y); c.lineTo(g.x + g.R, g.y); c.moveTo(g.x, g.y - g.R); c.lineTo(g.x, g.y + g.R); c.stroke(); label(c, t('ch4.cv.n'), g.x, g.y - g.R - 11, C.mute, 'center'); label(c, t('ch4.cv.e'), g.x + g.R + 6, g.y, C.mute);
        sky.forEach((s, i) => { const [x, y] = at(g, s); dot(c, x, y, 13, i === sel ? C.gold : C.cyan); c.font = '600 ' + FONT; label(c, String(i + 1), x, y + 0.5, '#0c0e13', 'center'); c.font = FONT; }); }
      { const { c, w, h } = fit(b), s = num('c4S'), D = M.dop(sky), x0 = w / 2, y0 = h / 2; if (!D || D.h > 100) { label(c, t('na'), x0, y0, C.mute, 'center'); return; }
        const E = M.ellipse(D.Q, s), R = nice(E.a * M.K95 * 1.08, [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000]), k = (Math.min(w, h) / 2 - 12) / R;
        for (const q of [0.5, 1]) { c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.arc(x0, y0, R * q * k, 0, 7); c.stroke(); }
        for (const p of M.fixes(sky, s, 300)) { c.globalAlpha = 0.6; dot(c, x0 + p[0] * k, y0 - p[1] * k, 1.8, C.cyan); } c.globalAlpha = 1;
        c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.ellipse(x0, y0, E.a * M.K95 * k, Math.max(0.5, E.b * M.K95 * k), -E.th, 0, 7); c.stroke();
        c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x0 - 8, y0); c.lineTo(x0 + 8, y0); c.moveTo(x0, y0 - 8); c.lineTo(x0, y0 + 8); c.stroke();
        c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(12, h - 12); c.lineTo(12 + R / 2 * k, h - 12); c.stroke(); label(c, t('ch4.cv.scale', { v: fmt(R / 2, R < 10 ? 1 : 0) }), 12, h - 24, C.mute); label(c, t('ch4.cv.n') + ' ↑', w - 10, 16, C.mute, 'right'); }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  $$('#lab4 .btn').forEach(q => q.addEventListener('click', () => { pre = q.dataset.pre; sky = M.SKIES[pre].map(s => s.slice()); go(); }));
  onRadio('c4p', () => { sel = Number(radio('c4p')); go(); }); onIn(['c4S'], go);
  onIn(['c4A', 'c4E'], () => { sky[sel] = [num('c4A'), num('c4E')]; pre = ''; go(); });
  let drag = false; const spot = e => { const r = a.getBoundingClientRect(); return { g: disc(r), x: e.clientX - r.left, y: e.clientY - r.top }; };
  const move = q => { const dx = q.x - q.g.x, dy = q.g.y - q.y, el = 90 - Math.hypot(dx, dy) / q.g.R * 90; sky[sel] = [Math.round((Math.atan2(dx, dy) / Math.PI * 180 + 360) % 360) % 360, Math.round(Math.min(90, Math.max(5, el)))]; pre = ''; go(); };
  a.addEventListener('click', e => { const q = spot(e); if (drag === 'done') { drag = false; return; } const d = sky.map(s => { const p = at(q.g, s); return Math.hypot(p[0] - q.x, p[1] - q.y); }), i = d.indexOf(Math.min(...d)); if (d[i] < 22) { sel = i; go(); } else move(q); });
  a.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; const q = spot(e), i = sky.findIndex(s => { const p = at(q.g, s); return Math.hypot(p[0] - q.x, p[1] - q.y) < 16; }); drag = false; if (i >= 0) { sel = i; drag = 'down'; a.setPointerCapture(e.pointerId); go(); } });
  a.addEventListener('pointermove', e => { if (drag === 'down' || drag === 'moved') { drag = 'moved'; move(spot(e)); } });
  a.addEventListener('pointerup', () => { drag = drag === 'moved' ? 'done' : false; });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: error budget ───────── */
(() => {
  const a = $('#c5Bar'), b = $('#c5Cv'), read = () => ({ tec: num('c5T'), noise: num('c5N'), hdop: num('c5H'), rx: radio('c5r') });
  function sync() {
    const P = read(), X = M.budget(P), top = ['sat', 'iono', 'noise'].reduce((q, k) => (X[k] > X[q] ? k : q));
    put('#c5To', u('tecu', fmt(P.tec, 0))); put('#c5No', u('m', fmt(P.noise, 1))); put('#c5Ho', fmt(P.hdop, 1));
    put('#c5A', u('m', fmt(X.r50, 1))); put('#c5B', u('m', fmt(X.r68, 1))); put('#c5C', u('m', fmt(X.r95, 1))); put('#c5O', u('m', fmt(X.sig, 1)));
    putHTML('#c5Say', t('ch5.say.' + (P.rx === 'dual' && top === 'noise' ? 'dual' : top), { k: fmt(M.IF.k, 1), d: fmt(X.r95, 1), m: fmt(M.budget(Object.assign({}, P, { rx: 'model' })).r95, 1) }));
  }
  const S = reg([a, b], {
    draw() {
      const X = M.budget(read());
      { const { c, w } = fit(a), rows = [['sat', X.sat, C.green], ['iono', X.iono, C.violet], ['noise', X.noise, C.red], ['air', X.air, C.cyan], ['all', X.sig, C.gold]]; c.font = FONT; const lw = Math.max(...rows.map(r => c.measureText(t('ch5.bar.' + r[0])).width)) + 22, mx = Math.max(6, X.sig) , W = w - lw - 62;
        rows.forEach(([k, v, col], i) => { const y = 22 + i * 37; label(c, t('ch5.bar.' + k), lw - 8, y, C.mute, 'right'); c.fillStyle = col; c.fillRect(lw, y - 11, Math.max(1, v / mx * W), 22); label(c, u('m', fmt(v, 1)), lw + v / mx * W + 6, y, C.ink); }); }
      { const { c, w, h } = fit(b), R = nice(X.r95 * 1.05, [5, 10, 20, 50, 100, 200, 500, 1000]), k = (h / 2 - 10) / R, x0 = w / 2, y0 = h / 2, g = M.gauss(M.rng(4)); c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
        for (let i = 0; i < 300; i++) { c.globalAlpha = 0.45; dot(c, x0 + g() * X.rms / Math.SQRT2 * k, y0 + g() * X.rms / Math.SQRT2 * k, 1.7, C.mute); } c.globalAlpha = 1;
        [[X.r95, C.gold], [X.r68, C.cyan], [X.r50, C.green]].forEach(([r, col]) => { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.arc(x0, y0, r * k, 0, 7); c.stroke(); }); dot(c, x0, y0, 4, C.ink); c.restore();
        c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(12, h - 12); c.lineTo(12 + R / 2 * k, h - 12); c.stroke(); label(c, t('ch5.cv.scale', { v: fmt(R / 2, R < 10 ? 1 : 0) }), 12, h - 24, C.mute);
        [['50%', C.green], ['68%', C.cyan], ['95%', C.gold]].forEach(([s, col], i) => label(c, s, 12, 16 + i * 18, col)); }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5T', 'c5N', 'c5H'], go); onRadio('c5r', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: street ───────── */
(() => {
  const a = $('#c6Cv'), b = $('#c6Er'), read = () => ({ p: num('c6P'), H: num('c6H'), W: num('c6W'), clean: on('c6C') });
  const view = (w, h, P) => { const k = Math.min(w / (P.W + 56), (h - 40) / (Math.max(P.H, 18) + 10)); return { k, X: x => w / 2 + (x - P.W / 2) * k, Y: z => h - 30 - z * k }; };
  function sync() {
    $('#c6P').max = String(num('c6W') - 1); const P = read(), X = M.street(P), no = !isFinite(X.across), m = Math.abs(X.across), ex = Math.max(...X.R.map(r => r.extra));
    put('#c6Po', u('m', fmt(P.p, 1))); put('#c6Ho', u('m', fmt(P.H, 0))); put('#c6Wo', u('m', fmt(P.W, 0)));
    put('#c6X', no ? t('na') : u('m', fmt(m, 1))); put('#c6Y', no ? t('na') : u('m', fmt(Math.abs(X.along), 1))); put('#c6N', `${X.direct} / ${X.echo} / ${X.blocked}`); put('#c6E', ex ? u('m', fmt(ex, 0)) : t('na')); put('#c6S', no ? t('na') : u('m', fmt(X.sdx, 1)));
    const k = no ? 'block' : P.clean ? 'clean' : !X.echo ? (X.blocked ? 'lucky' : 'open') : m >= 15 ? 'wrong' : 'echo';
    putHTML('#c6Say', t('ch6.say.' + k, { n: X.echo, x: fmt(m, 0), s: fmt(X.sdx, 1), dir: t('ch6.dir.' + (X.across < 0 ? 'l' : 'r')) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = read(), Z = M.street(P);
      { const { c, w, h } = fit(a), v = view(w, h, P), y0 = v.Y(0), xl = v.X(0), xr = v.X(P.W), px = v.X(P.p), py = y0 - 5;
        const beam = (x, y, side, el, col, dash) => { const e = el * Math.PI / 180, L = 2000; c.strokeStyle = col; c.lineWidth = 2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x, y); c.lineTo(x + side * L * Math.cos(e), y - L * Math.sin(e)); c.stroke(); c.setLineDash([]); };
        Z.R.forEach(r => { const e = r.el * Math.PI / 180, near = r.side > 0 ? P.W - P.p : P.p; if (r.kind === 'direct') beam(px, py, r.side, r.el, C.green);
          else if (r.kind === 'echo') { const hx = r.side > 0 ? xl : xr, hy = v.Y(r.hit); c.strokeStyle = P.clean ? GREY : C.red; c.lineWidth = 2; c.beginPath(); c.moveTo(px, py); c.lineTo(hx, hy); c.stroke(); beam(hx, hy, r.side, r.el, P.clean ? GREY : C.red); }
          else { const q = near * Math.tan(e); c.strokeStyle = GREY; c.lineWidth = 1.5; c.setLineDash([4, 5]); c.beginPath(); c.moveTo(px, py); c.lineTo(r.side > 0 ? xr : xl, v.Y(q)); c.stroke(); c.setLineDash([]); } });
        c.fillStyle = '#232a39'; c.strokeStyle = C.line; c.lineWidth = 1.5; for (const [x, q] of [[-5, xl + 5], [xr, w - xr + 5]]) { c.fillRect(x, v.Y(P.H), q, y0 - v.Y(P.H)); c.strokeRect(x, v.Y(P.H), q, y0 - v.Y(P.H)); }
        c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y0); c.lineTo(w, y0); c.stroke();
        dot(c, px, py, 7, C.ink); let near = false; if (isFinite(Z.across)) { const fx = Math.min(w - 10, Math.max(10, v.X(P.p + Z.across))); near = Math.abs(fx - px) < 70; dot(c, fx, py, 6, C.gold); label(c, t('ch6.cv.fix'), Math.min(w - 34, Math.max(34, fx)), y0 + 19, C.gold, 'center'); }
        if (!near) label(c, t('ch6.cv.you'), px, y0 + 19, C.ink, 'center'); }
      { const { c, w, h } = fit(b), f = frame(w, h, [28, 14, 40, 40], 0, P.W, -40, 40); grid(c, f, ticks(P.W, 5), [-40, -20, 0, 20, 40], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
        let run = [], prev = null; for (let p = 0.5; p <= P.W - 0.5; p += 0.1) { const e = M.street(Object.assign({}, P, { p })).across; if (!isFinite(e) || (prev !== null && Math.abs(e - prev) > 3)) { if (run.length) curve(c, f, run, C.gold, 2.5); run = []; } if (isFinite(e)) run.push([p, e]); prev = isFinite(e) ? e : null; } if (run.length) curve(c, f, run, C.gold, 2.5);
        vline(c, f, P.p, C.mute); if (isFinite(Z.across)) dot(c, f.X(P.p), f.Y(Math.max(-40, Math.min(40, Z.across))), 6, C.gold); }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6P', 'c6H', 'c6W'], go); $('#c6C').addEventListener('change', go);
  let held = false; const drag = e => { const r = a.getBoundingClientRect(), P = read(), v = view(r.width, r.height, P); setv('c6P', Math.min(P.W - 1, Math.max(1, (e.clientX - r.left - r.width / 2) / v.k + P.W / 2))); go(); };
  a.addEventListener('pointerdown', e => { held = true; if (e.pointerType === 'mouse') a.setPointerCapture(e.pointerId); drag(e); }); a.addEventListener('pointermove', e => { if (held) drag(e); }); for (const k of ['pointerup', 'pointercancel']) a.addEventListener(k, () => { held = false; });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: relativity ───────── */
(() => {
  const a = $('#c7Bar'), read = () => ({ mode: radio('c7m'), days: num('c7D'), e: num('c7E') });
  function sync() {
    const P = read(), X = M.relFix(P), z = P.mode !== 'ecc' && P.days === 0, us = Math.abs(X.late) * 1e6, tm = us >= 1 ? u('us', fmt(us, 1)) : u('ns', fmt(us * 1000, 0)), zero = u('m', '0');
    $('#c7D').disabled = P.mode === 'ecc'; $('#c7E').disabled = P.mode !== 'ecc'; $('#c7D').closest('label').classList.toggle('off', P.mode === 'ecc'); $('#c7E').closest('label').classList.toggle('off', P.mode !== 'ecc');
    put('#c7Do', u('day', fmt(P.days, 0))); put('#c7Eo', fmt(P.e, 3));
    put('#c7R', z ? zero : len(X.shift)); put('#c7P', z ? zero : len(X.err)); put('#c7C', z ? zero : len(X.clock)); put('#c7T', z ? u('us', '0') : tm);
    putHTML('#c7Say', t('ch7.say.' + (z ? 'zero' : P.mode), { r: len(X.shift), p: len(X.err), t: tm }));
  }
  const S = reg(a, {
    draw() {
      const { c, w, h } = fit(a), P = read(), X = M.relFix(P), z = P.mode !== 'ecc' && P.days === 0, x0 = 14, W = w - 34, lo = -3, hi = 6, fx = m => x0 + W * Math.max(0, (Math.log10(Math.max(1e-9, m)) - lo) / (hi - lo));
      const step = w < 460 ? 3 : 1, tag = { '-3': u('cm', '0.1'), '-2': u('cm', '1'), '-1': u('cm', '10'), 0: u('m', '1'), 1: u('m', '10'), 2: u('m', '100'), 3: u('km', '1'), 4: u('km', '10'), 5: u('km', '100'), 6: u('km', '1,000') };
      for (let k = lo; k <= hi; k++) { const x = x0 + W * (k - lo) / (hi - lo); c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(x, 8); c.lineTo(x, h - 28); c.stroke(); if ((k - lo) % step === 0) label(c, tag[k], k === lo ? x - 6 : k === hi ? x + 14 : x, h - 14, C.mute, k === lo ? 'left' : k === hi ? 'right' : 'center'); }
      [['rho', X.shift, C.cyan], ['pos', X.err, C.gold]].forEach(([k, m, col], i) => { const y = 20 + i * 74; label(c, t('ch7.bar.' + k) + (z ? '' : '  ' + len(m)), x0 + 2, y, C.ink); c.fillStyle = col; c.fillRect(x0, y + 14, z ? 1 : Math.max(1, fx(m) - x0), 28); });
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c7D', 'c7E'], go); onRadio('c7m', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: tunnel ───────── */
(() => {
  const a = $('#c8Top'), b = $('#c8Cv'), read = () => ({ len: num('c8L'), bias: num('c8S'), imu: on('c8I'), map: on('c8M'), beacon: on('c8B') });
  let key = '', K = null; const run = () => { const P = read(), k = JSON.stringify(P); if (k !== key) { key = k; K = M.tunnel(P); } return K; };
  const m1 = v => u('m', fmt(v, v < 10 ? 1 : 0));
  function sync() {
    const P = read(), X = run(); $('#c8S').disabled = !P.imu; $('#c8S').closest('label').classList.toggle('off', !P.imu);
    put('#c8Lo', u('m', fmt(P.len, 0))); put('#c8So', u('acc', fmt(P.bias, 3))); put('#c8T', u('s', fmt(X.secs, 0))); put('#c8A', m1(X.worst[0])); put('#c8C', m1(X.worst[1])); put('#c8E', m1(Math.abs(X.last.ex)));
    putHTML('#c8Say', t('ch8.say.' + (!P.imu ? 'off' : P.beacon ? 'beacon' : P.map ? 'map' : 'imu'), { a: fmt(X.worst[0], 0), c: fmt(X.worst[1], 1) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = read(), X = run(), D0 = 900, D1 = D0 + P.len, vis = X.tr.filter(r => r.X > D0 - 250);
      { const { c, w, h } = fit(a), my = nice(X.worst[1] * 1.15, [15, 30, 60, 120, 250, 500, 1000]), f = frame(w, h, [30, 16, 40, 40], D0 - 250, D1 + 250, -my, my); c.fillStyle = '#232a39'; c.fillRect(f.X(D0), f.T, f.X(D1) - f.X(D0), f.B - f.T);
        grid(c, f, ticks(P.len, 3).map(v => v + D0), [-my, 0, my], x => fmt(x - D0, 0), y => fmt(Math.abs(y), 0)); axes(c, f, t('ch8.cv.xs')); label(c, t('ch8.cv.tun'), (f.X(D0) + f.X(D1)) / 2, f.B - 12, C.mute, 'center');
        curve(c, f, [[f.x0, 0], [f.x1, 0]], C.ink, 2.5); curve(c, f, vis.map(r => [r.X + r.ex, r.ey]), C.gold, 2.5); if (P.beacon) dot(c, f.X(X.tr.reduce((q, r) => (Math.abs(r.t - (X.t0 + X.t1) / 2) < Math.abs(q.t - (X.t0 + X.t1) / 2) ? r : q)).X), f.Y(0), 6, C.violet);
        legend(c, { L: f.L - 8, R: f.R, T: 4 }, [[C.ink, t('ch8.cv.true')], [C.gold, t('ch8.cv.est')]]); }
      { const { c, w, h } = fit(b), T0 = 40, T1 = X.tr[X.tr.length - 1].t, q = X.tr.filter(r => r.t >= T0), my = nice(Math.max(...q.map(r => Math.abs(r.ex)), P.imu ? Math.max(...q.map(r => 1.96 * r.sx)) : 0) * 1.1, [25, 50, 100, 200, 400, 800, 1600, 4000]), f = frame(w, h, [30, 14, 40, 46], T0, T1, -my, my);
        c.fillStyle = '#232a39'; c.fillRect(f.X(X.t0), f.T, f.X(X.t1) - f.X(X.t0), f.B - f.T); c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip(); c.fillStyle = 'rgba(179,157,251,.28)'; c.beginPath(); q.forEach((r, i) => { const x = f.X(r.t), y = f.Y(1.96 * r.sx); i ? c.lineTo(x, y) : c.moveTo(x, y); }); q.slice().reverse().forEach(r => c.lineTo(f.X(r.t), f.Y(-1.96 * r.sx))); c.fill(); c.restore();
        grid(c, f, ticks(T1 - T0, 5).map(v => v + T0).filter(v => v <= T1), [-my, -my / 2, 0, my / 2, my], x => fmt(x - T0, 0), y => fmt(y, 0)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y')); curve(c, f, q.map(r => [r.t, r.ex]), C.gold, 2.5); legend(c, { L: f.L, R: f.R, T: f.B - 22 }, [[C.violet, t('ch8.cv.band')]]); }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8L', 'c8S'], go); ['c8I', 'c8M', 'c8B'].forEach(id => document.getElementById(id).addEventListener('change', go)); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
