/* What newborns can see: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SeeModels;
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
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L - 34, f.T - 14); }
}
function grid(c, f, xs, ys, fx = String, fy = String) {
  c.font = FONT; c.lineWidth = 1; c.fillStyle = C.mute; c.strokeStyle = C.grid;
  for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.textAlign = 'right'; c.fillText(fy(y), f.L - 6, f.Y(y)); }
  for (const x of xs) { c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.textAlign = 'center'; c.fillText(fx(x), f.X(x), f.B + 13); }
}
/* legend rows sit above the plot; returns how many rows it used, so the plot can start below them */
function legend(c, x0, x1, y, items) {
  let x = x0, rows = 1; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, sq] of items) {
    const w = c.measureText(label).width + 34;
    if (x + w > x1 && x > x0) { x = x0; y += 18; rows++; }
    if (sq) { c.fillStyle = col; c.fillRect(x, y - 5, 12, 10); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
  return rows;
}
function path(c, pts, col, w = 2.4, dash) {
  c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); };
const DASH = [7, 5], DOT = [2, 4];
const on = id => document.getElementById(id).checked;
const pc = (x, d = 0) => u('pct', fmt(100 * x, d));
const mmS = cm => (cm >= 10 ? u('cm', fmt(cm)) : cm >= 1 ? u('cm', fmt(cm, 1)) : u('mm', fmt(10 * cm, 10 * cm < 10 ? 1 : 0)));
const cmS = cm => (cm >= 100 ? u('m', fmt(cm / 100, 1)) : u('cm', fmt(cm)));
const cp = f => fmt(f, f < 10 ? 2 : 0);
const css = c => `rgb(${c.map(v => Math.round(255 * M.toS(v))).join()})`;
/* legend rows with dashes or marks, so nothing is told by colour alone */
function keyRows(c, x0, x1, y, items) {
  let x = x0; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, how] of items) {
    const w = c.measureText(label).width + 44; if (x + w > x1 && x > x0) { x = x0; y += 18; }
    if (typeof how === 'string') mark(c, x + 12, y, col, how); else path(c, [[x, y], [x + 24, y]], col, 2.4, how);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(label, x + 29, y); x += w;
  }
  return y + 18;
}
function mark(c, x, y, col, how) {
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2; c.beginPath();
  if (how === 'card') { c.arc(x, y, 5, 0, 7); c.fill(); } else if (how === 'look') { c.rect(x - 4.5, y - 4.5, 9, 9); c.fillStyle = C.bg; c.fill(); c.stroke(); } else if (how === 'wave') { c.moveTo(x, y - 6); c.lineTo(x + 6, y + 5); c.lineTo(x - 6, y + 5); c.closePath(); c.fill(); } else if (how === 'band') { c.globalAlpha = 0.25; c.fillRect(x - 12, y - 6, 24, 12); c.globalAlpha = 1; } else if (how === 'ring') { c.arc(x, y, 5, 0, 7); c.fillStyle = C.bg; c.fill(); c.stroke(); }
}
/* break a line of text to fit a width: at spaces, or between Chinese characters */
function wrap(c, s, w) { const out = []; let line = ''; for (const p of s.match(/[\u3000-\uffef]|[^\s\u3000-\uffef]+\s*|\s+/g) || []) { if (line && c.measureText((line + p).trimEnd()).width > w && !/^[。，；：、）]/.test(p)) { out.push(line); line = ''; } line += p; } if (line) out.push(line); return out; }
/* log axes */
function logFrame(L, R, T, B, x0, x1, y0, y1) { const lx = Math.log(x1 / x0), ly = Math.log(y1 / y0); return { L, R, T, B, X: x => L + (R - L) * Math.log(x / x0) / lx, Y: y => B - (B - T) * Math.log(y / y0) / ly }; }

/* ───────── ch1: stripes or grey? ───────── */
(() => {
  const cv = $('#c1Cv'), F = [0.25, 0.35, 0.5, 0.71, 1, 1.41, 2, 2.83], LIM = [0.83, 1.21, 0.62, 1.05, 0.74, 1.48]; let baby = 0, run = 3;   /* an ordinary first run; later ones differ */
  const need = n => { let k = 0; while (M.atLeast(k, n) > 0.05) k++; return k; };
  const read = () => { const n = Number(radio('c1n')), away = Number(radio('c1a')) / 100, r = M.rng(977 * (baby + 1) + 31 * run), lim = LIM[baby % LIM.length], k = F.map(f => M.session(f, lim, away, n, r)), q = need(n), ok = k.map(v => v >= q); return { n, away, lim, k, q, ok, best: ok.lastIndexOf(true), gap: ok.indexOf(false) }; };
  function sync() {
    const o = read(), kind = o.best < 0 ? 'none' : o.gap >= 0 && o.gap < o.best ? 'odd' : 'ok', f = o.best < 0 ? null : F[o.best];
    put('#c1Q', t('ch1.of', { k: o.q, n: o.n })); put('#c1P', pc(M.atLeast(o.q, o.n), 1)); put('#c1B', f == null ? t('na') : u('cpd', cp(f))); put('#c1L', on('c1R') ? u('cpd', cp(o.lim)) : '?');
    putHTML('#c1Say', t('ch1.say.' + kind, { f: f == null ? '' : cp(f), g: o.gap < 0 ? '' : cp(F[o.gap]), q: o.q, n: o.n }) + (on('c1R') ? ' ' + t('ch1.say.lim', { l: cp(o.lim) }) : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), y = keyRows(c, 14, w - 10, 16, [[C.gold, t('ch1.cv.bar'), 'card'], [C.cyan, t('ch1.cv.need'), DASH], [C.mute, t('ch1.cv.half'), DOT], ...(on('c1R') ? [[C.ink, t('ch1.cv.true'), null]] : [])]);
    const f = frame(w, h, [y + 24, 14, 44, 44], -0.6, F.length - 0.4, 0, 100), small = w < 420;
    grid(c, f, [], [0, 25, 50, 75, 100]); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    path(c, [[f.L, f.Y(50)], [f.R, f.Y(50)]], C.mute, 1.6, DOT); path(c, [[f.L, f.Y(100 * o.q / o.n)], [f.R, f.Y(100 * o.q / o.n)]], C.cyan, 1.8, DASH);
    F.forEach((v, i) => { c.fillStyle = C.mute; c.textAlign = 'center'; if (!small || i % 2 === 0) c.fillText(cp(v).replace(/0$/, ''), f.X(i), f.B + 13); const Y = f.Y(100 * o.k[i] / o.n); c.fillStyle = o.ok[i] ? C.gold : C.dimfill; c.fillRect(f.X(i) - 9, Y, 18, f.B - Y); c.strokeStyle = C.gold; c.lineWidth = 1.2; c.strokeRect(f.X(i) - 9, Y, 18, f.B - Y); });
    if (on('c1R')) path(c, Array.from({ length: 60 }, (_, i) => { const x = i / 59 * (F.length - 1); return [f.X(x), f.Y(100 * M.pRight(0.25 * Math.pow(2, x / 2), o.lim, o.away))]; }), C.ink, 2);
  } });
  const go = () => { sync(); S.dirty = true; }; onRadio('c1n', go); onRadio('c1a', go); $('#c1R').addEventListener('change', go);
  $('#c1Run').addEventListener('click', () => { run++; go(); }); $('#c1New').addEventListener('click', () => { baby++; run++; $('#c1R').checked = false; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch2: the filter ───────── drawings by this page; 256 × 256, linear light */
const SCENES = {
  face: { w: 30, draw(g) {
    const e = (x, y, a, b, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
    g.fillStyle = '#c9c3b4'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#4b6b52'; g.beginPath(); g.ellipse(128, 262, 88, 44, 0, 0, 7); g.fill(); g.fillStyle = '#b98a68'; g.fillRect(108, 196, 40, 34);
    e(128, 96, 66, 72, '#2e2622'); e(128, 126, 53, 73, '#cf9f7c'); g.fillStyle = '#2e2622'; g.beginPath(); g.ellipse(128, 74, 56, 30, 0, Math.PI, 7); g.fill();
    for (const s of [-1, 1]) { g.fillStyle = '#3a2d26'; g.fillRect(128 + s * 23 - 13, 101, 26, 4); e(128 + s * 23, 117, 12, 7, '#f3efe8'); e(128 + s * 23, 117, 6.5, 6.5, '#33241c'); e(128 + s * 23 + 2, 115, 1.8, 1.8, '#ffffff'); }
    g.strokeStyle = '#a87857'; g.lineWidth = 3; g.beginPath(); g.moveTo(128, 122); g.lineTo(122, 148); g.lineTo(134, 149); g.stroke(); e(128, 169, 18, 6, '#b2443f'); g.strokeStyle = '#7d2b2a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(111, 169); g.quadraticCurveTo(128, 174, 145, 169); g.stroke();
  } },
  room: { w: 300, draw(g) {
    const r = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    r(0, 0, 256, 256, '#a89f8f'); r(0, 196, 256, 60, '#7d6a55'); r(30, 34, 96, 104, '#5b4a3a'); r(37, 41, 38, 42, '#f7fbff'); r(81, 41, 38, 42, '#f7fbff'); r(37, 89, 38, 42, '#e9f3fb'); r(81, 89, 38, 42, '#e9f3fb');
    r(196, 88, 6, 108, '#3c342d'); g.fillStyle = '#e8c65a'; g.beginPath(); g.moveTo(180, 60); g.lineTo(218, 60); g.lineTo(230, 92); g.lineTo(168, 92); g.fill(); r(186, 192, 26, 6, '#3c342d');
    r(48, 158, 104, 14, '#a03a36'); r(48, 172, 104, 22, '#8a2f2c'); r(38, 150, 14, 50, '#7a2826'); r(148, 150, 14, 50, '#7a2826');
    for (let i = 0; i < 12; i++) r(40 + 14 * i, 214, 7, 22, i % 2 ? '#d8d0bf' : '#3f5f86'); r(146, 48, 26, 34, '#ddd5c4'); r(150, 52, 18, 26, '#8fa58a');
  } },
  blocks: { w: 30, draw(g) {
    g.fillStyle = '#a5a29b'; g.fillRect(0, 0, 256, 256); const A = ['red', 'yellow', 'green', 'blue'];
    A.forEach((h, i) => { [[1, 34], [0.35, 106], [0.12, 178]].forEach(([s, y]) => { g.fillStyle = css(M.tint(h, s).map(v => v * 0.92)); g.fillRect(22 + 56 * i, y, 44, 44); }); });
  } }
};
function loadScene(id) {
  const S = SCENES[id]; if (S.R) return S; const k = document.createElement('canvas'); k.width = k.height = 256; const g = k.getContext('2d', { willReadFrequently: true }); S.draw(g);
  const d = g.getImageData(0, 0, 256, 256).data, N = 65536; S.src = k; S.ch = [0, 1, 2].map(j => { const a = new Float64Array(N); for (let i = 0; i < N; i++) a[i] = M.toLin(d[4 * i + j] / 255); return a; });
  S.Y = new Float64Array(N); for (let i = 0; i < N; i++) S.Y[i] = M.lum([S.ch[0][i], S.ch[1][i], S.ch[2][i]]); S.R = M.spectrum(S.Y, 256); S.C = S.ch.map(a => M.spectrum(a, 256));
  S.col = 0; for (let i = 0; i < N; i += 7) { const q = M.purity([S.ch[0][i], S.ch[1][i], S.ch[2][i]]); if (q.p > 0.2 && M.family(q) !== 'blue') S.col++; } return S;
}
function throughFilter(S, dist, a, o) {
  const N = 65536, scale = M.cpdOfCycles(1, S.w, dist), Y = M.filterLum(S.R, scale, a, o); let ch = S.ch;
  if (o.blur) { const R = M.radius(256), g = new Float64Array(N), cut = M.cutoff(a, 1); for (let i = 0; i < N; i++) g[i] = M.lowGain(R[i] * scale, cut); const [r, gr] = M.back(S.C[0], g, g, S.C[1]), [b] = M.back(S.C[2], g); ch = [r, gr, b]; }
  const im = new ImageData(256, 256), D = im.data, shown = new Float64Array(N); let kept = 0, hatched = 0;
  for (let i = 0; i < N; i++) {
    let c = [Math.max(0, ch[0][i]), Math.max(0, ch[1][i]), Math.max(0, ch[2][i])]; const y = Math.max(1e-6, M.lum(c)), L = shown[i] = Math.min(1, Math.max(0, Y[i]));
    let hatch = false; if (o.colour) { const q = M.purity(c), ok = M.passes(q); if (!ok) { c = [y, y, y]; hatch = q.p > 0.2 && M.family(q) === 'blue'; if (hatch) hatched++; } else if (i % 7 === 0 && q.p > 0.2) kept++; }   /* blue has no strength data: marked as not known */
    let v = c.map(x => x * L / y); const m = Math.max(...v); if (m > 1) { const k = (1 - L) / (m - L || 1); v = L >= 1 ? [1, 1, 1] : v.map(x => L + (x - L) * k); }
    if (hatch && ((i & 255) + (i >> 8)) % 10 < 3) v = v.map(x => x > 0.18 ? x * 0.35 : x + 0.25);
    D[4 * i] = 255 * M.toS(v[0]); D[4 * i + 1] = 255 * M.toS(v[1]); D[4 * i + 2] = 255 * M.toS(v[2]); D[4 * i + 3] = 255;
  }
  return { im, hatched: hatched > 60, left: M.rms(shown) / M.rms(S.Y), colour: S.col ? kept / S.col : 0 };
}
(() => {
  const cv = $('#c2Cv'), out = document.createElement('canvas'); out.width = out.height = 256; let last = '', res = null;
  const dist = () => Number(Math.pow(10, num('c2D')).toPrecision(2));   /* round distances, so the text and the picture agree */
  const read = () => { const g = radio('c2g'), s = radio('c2s'), nb = g === 'nb', o = { blur: on('c2B'), contrast: on('c2C'), colour: nb && on('c2K') }; return { g, s, d: dist(), a: M.GROUPS[g], o }; };
  function calc() { const q = read(), key = JSON.stringify([q.g, q.s, q.d, q.o]); if (key !== last) { last = key; res = throughFilter(loadScene(q.s), q.d, q.a, q.o); out.getContext('2d').putImageData(res.im, 0, 0); } return { ...q, ...res }; }
  function sync() {
    const q = calc(), cut = M.cutoff(q.a, 1); $('#c2K').disabled = q.g !== 'nb'; $('#c2K').closest('label').style.opacity = q.g === 'nb' ? 1 : 0.5;
    put('#c2Do', cmS(q.d)); put('#c2F', u('cpd', cp(cut))); put('#c2W', mmS(M.stripeAt(cut, q.d))); put('#c2L', pc(q.left)); put('#c2H', q.o.colour ? pc(q.colour) : t('ch2.nocol'));
    const none = !q.o.blur && !q.o.contrast && !q.o.colour;
    putHTML('#c2Say', t(none ? 'ch2.say.none' : q.o.blur || q.o.contrast ? 'ch2.say.on' : 'ch2.say.only', { s: t('ch2.s.' + q.s), d: cmS(q.d), l: pc(q.left), w: mmS(M.stripeAt(cut, q.d)), g: t('ch2.g.' + q.g) }) + (none ? '' : ' ' + t(q.o.colour ? 'ch2.say.col' : q.g === 'nb' ? 'ch2.say.coloff' : 'ch2.say.colna', { h: pc(q.colour) })));
  }
  const S = reg(cv, { draw() {
    const { c, w, h: full } = fit(cv), q = calc(), foot = [...(q.hatched ? wrap(c, t('ch2.cv.blue'), w - 20) : []), ...(q.o.blur || q.o.contrast ? wrap(c, t('ch2.cv.own'), w - 20) : [])], h = full - 68; const S0 = loadScene(radio('c2s')), stack = w < 520, a = stack ? Math.min(w - 20, (h - 60) / 2) : Math.min((w - 36) / 2, h - 34);
    c.fillStyle = C.mute; c.textAlign = 'left'; foot.forEach((s, i) => c.fillText(s, 10, h + 12 + 16 * i));
    [[S0.src, t('ch2.cv.a')], [out, t('ch2.cv.b')]].forEach(([k, s], i) => { const x = stack ? (w - a) / 2 : w / 2 + (i ? 8 : -a - 8), y = stack ? 24 + i * (a + 28) : 26; c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(s, x, y - 11); c.imageSmoothingEnabled = true; c.drawImage(k, x, y, a, a); c.strokeStyle = C.line; c.strokeRect(x + 0.5, y + 0.5, a - 1, a - 1); });
  } });
  let wait = 0; const go = () => { if (wait) return; wait = requestAnimationFrame(() => { wait = 0; sync(); S.dirty = true; }); };
  onIn(['c2D'], go); onRadio('c2g', go); onRadio('c2s', go); ['c2B', 'c2C', 'c2K'].forEach(id => document.getElementById(id).addEventListener('change', go)); langHooks.push(sync); sync();
})();

/* ───────── ch3: stripes on the contrast curve ───────── */
(() => {
  const cv = $('#c3Cv'), read = () => { const w = Math.pow(10, num('c3W')) / 10, d = num('c3D'), k = num('c3K') / 100, g = radio('c3g'), a = M.GROUPS[g], f = M.cpd(w, d), th = M.threshold(f, a); return { w, d, k, g, a, f, th, kind: th > 1 ? 'fine' : k >= th ? 'yes' : 'no' }; };
  function sync() {
    const o = read(); put('#c3Wo', mmS(o.w)); put('#c3Do', cmS(o.d)); put('#c3Ko', pc(o.k)); put('#c3F', u('cpd', o.f < 0.1 ? fmt(o.f, 3) : cp(o.f))); put('#c3T', o.th > 1 ? t('ch3.never') : pc(o.th)); put('#c3V', t('ch3.v.' + o.kind));
    putHTML('#c3Say', t('ch3.say.' + o.kind, { w: mmS(o.w), d: cmS(o.d), k: pc(o.k), th: pc(o.th), g: t('ch2.g.' + o.g), m: mmS(M.stripeAt(M.cutoff(o.a, 1), o.d)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), pw = Math.min(150, w * 0.42), ph = 72, wide = 12, px = 1 / Math.min(window.devicePixelRatio || 1, 2);
    const at = u0 => { const m = u0 / (2 * o.w), f = m - Math.floor(m); return Math.floor(m) * 0.5 + Math.min(f, 0.5); };   /* area of light stripe up to u0 */
    for (let x = 0; x < pw; x += px) { const a = wide * x / pw, b = wide * (x + px) / pw, s = (at(b) - at(a)) * 2 * o.w / (b - a), L = 0.42 * (1 + o.k * (2 * s - 1)); c.fillStyle = css([L, L, L]); c.fillRect(14 + x, 10, px + 0.4, ph); }
    c.fillStyle = css([0.42, 0.42, 0.42]); c.fillRect(24 + pw, 10, Math.min(pw, w - pw - 38), ph); c.strokeStyle = o.kind === 'yes' ? C.gold : C.mute; c.lineWidth = o.kind === 'yes' ? 3 : 1; c.strokeRect(14.5, 10.5, pw - 1, ph - 1);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.patch'), 14, 96);
    const y = keyRows(c, 14, w - 10, 118, [['nb', C.gold, null], ['m1', C.cyan, DASH], ['m3', C.green, DOT]].map(([g, col, d]) => [col, t('ch2.g.' + g), d]).concat([[C.ink, t('ch3.cv.meas'), 'ring'], [C.red, t('ch3.cv.you'), 'card']]));
    const f = logFrame(50, w - 14, y + 20, h - 42, 0.03, 12, 1, 40); c.lineWidth = 1; c.strokeStyle = C.grid; c.fillStyle = C.mute;
    for (const v of [1, 2, 5, 10, 20]) { c.beginPath(); c.moveTo(f.L, f.Y(v)); c.lineTo(f.R, f.Y(v)); c.stroke(); c.textAlign = 'right'; c.fillText(pc(1 / v), f.L - 5, f.Y(v)); }
    for (const v of [0.03, 0.1, 0.3, 1, 3, 10]) { c.beginPath(); c.moveTo(f.X(v), f.T); c.lineTo(f.X(v), f.B); c.stroke(); c.textAlign = 'center'; c.fillText(String(v), f.X(v), f.B + 13); }
    axes(c, f, t('ch3.cv.x')); c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch3.cv.y'), 14, f.T - 12);
    for (const [g, col, d] of [['nb', C.gold, null], ['m1', C.cyan, DASH], ['m3', C.green, DOT]]) { const a = M.GROUPS[g], P = [], e = M.cutoff(a, 1); for (let i = 0; i <= 80; i++) { const x = 0.03 * Math.pow(e / 0.03, i / 80); P.push([f.X(x), f.Y(Math.max(1, M.sens(x, a)))]); } path(c, P, col, g === o.g ? 3.4 : 1.6, d); }
    for (const p of M.NBPTS) mark(c, f.X(p.f), f.Y(1 / p.c), C.ink, 'ring');
    mark(c, f.X(M.clamp(o.f, 0.03, 12)), f.Y(1 / o.k), C.red, 'card');
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3W', 'c3D', 'c3K'], go); onRadio('c3g', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: a coloured patch on grey ───────── */
(() => {
  const cv = $('#c4Cv'), read = () => { const h = radio('c4h'), s = num('c4S') / 100, c = M.tint(h, s), q = M.purity(c); return { h, s, c, q, need: M.NEED[h], kind: M.NEED[h] == null ? 'blue' : q.p >= M.NEED[h] ? 'yes' : 'no' }; };
  function sync() {
    const o = read(); put('#c4So', pc(o.s)); put('#c4P', pc(o.q.p)); put('#c4N', o.need == null ? t('ch4.untested') : pc(o.need)); put('#c4T', pc(M.TURNED[o.h]));
    putHTML('#c4Say', t('ch4.say.' + o.kind, { h: t('ch4.h.' + o.h), p: pc(o.q.p), n: o.need == null ? '' : pc(o.need), t: pc(M.TURNED[o.h]) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), y = M.lum(o.c), ph = h - 66; c.fillStyle = css([y, y, y]); c.fillRect(0, 0, w, ph); const s = ph * 0.62; c.fillStyle = css(o.c); c.fillRect((w - s * 1.3) / 2, (ph - s) / 2, s * 1.3, s);
    const L = 16, R = w - 16, Y = ph + 24, X = v => L + (R - L) * v; c.fillStyle = C.dimfill; c.fillRect(L, Y - 6, R - L, 12); c.fillStyle = C.gold; c.fillRect(L, Y - 6, (R - L) * o.q.p, 12);
    if (o.need != null) { c.fillStyle = C.ink; c.fillRect(X(o.need) - 1.5, Y - 11, 3, 22); }
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch4.cv.grey'), L, Y + 22); c.textAlign = 'right'; c.fillText(t('ch4.cv.pure'), R, Y + 22);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4S'], go); onRadio('c4h', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: which pattern, by which rule? ───────── */
(() => {
  const cv = $('#c5Cv'), W = 25, RU = ['energy', 'top', 'face', 'dark', 'both'];
  const read = () => { const e = radio('c5e'), d = num('c5D'), [a, b, f] = M.EXPS[e]; return { e, d, a, b, f, p: RU.map(r => M.predict(r, e, W, d)) }; };
  function sync() {
    const o = read(); put('#c5Do', cmS(o.d)); put('#c5F', t('ch5.r.' + o.f)); put('#c5E', `${fmt(M.energy(o.a, W, o.d), 2)} / ${fmt(M.energy(o.b, W, o.d), 2)}`); put('#c5T', `${pc(M.topShare(o.a))} / ${pc(M.topShare(o.b))}`);
    RU.forEach((r, i) => { put('#c5r_' + r, t('ch5.r.' + o.p[i]) + ' ' + (o.p[i] === o.f ? '✓' : '✗')); $('#c5r_' + r).className = o.p[i] === o.f ? 'g' : ''; put('#c5s_' + r, t('ch5.score', { n: M.score(r, W, o.d) })); });
    putHTML('#c5Say', t('ch5.say.' + o.e) + ' ' + t('ch5.say.n', { n: o.p.filter(x => x === o.f).length }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), a = Math.min((w - 36) / 2, h - 30);
    [[o.a, 'ch5.cv.a'], [o.b, 'ch5.cv.b']].forEach(([id, k], i) => { const x = w / 2 + (i ? 8 : -a - 8), y = 24, P = M.PAT[id], g = v => css([v, v, v]); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t(k), x, 11); c.fillStyle = g(0.35); c.fillRect(x, y, a, a); c.fillStyle = g(P.neg ? 0.06 : 0.8); c.beginPath(); c.ellipse(x + a * M.HEAD.cx, y + a * M.HEAD.cy, a * M.HEAD.rx, a * M.HEAD.ry, 0, 0, 7); c.fill(); c.fillStyle = g(P.neg ? 0.8 : 0.06); for (const [ex, ey] of P.els) c.fillRect(x + a * (ex - M.HALF), y + a * (ey - M.HALF), 2 * a * M.HALF, 2 * a * M.HALF); });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5D'], go); onRadio('c5e', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: many studies, one chart ───────── */
(() => {
  const cv = $('#c9Cv'), KIND = { card: C.gold, look: C.cyan, wave: C.violet }, read = () => { const ks = Object.keys(KIND).filter(k => on('c9_' + k)); return { ks, band: on('c9_band'), a: M.inAge(ks, 0, 1), b: M.inAge(ks, 6, 13) }; };
  const span = v => (v.length ? (Math.min(...v) === Math.max(...v) ? cp(v[0]) : t('to', { a: cp(Math.min(...v)), b: cp(Math.max(...v)) })) : t('na')), times = v => (v.length > 1 ? t('times', { x: fmt(Math.max(...v) / Math.min(...v), Math.max(...v) / Math.min(...v) < 10 ? 1 : 0) }) : t('na'));
  function sync() { const o = read(); put('#c9A', span(o.a)); put('#c9Ar', times(o.a)); put('#c9B', span(o.b)); put('#c9Br', times(o.b)); const w = o.ks.includes('wave'), n = o.ks.length; putHTML('#c9Say', t('ch9.say.' + (!n ? 'none' : w && n > 1 ? 'mix' : w ? 'wave' : 'look'), { x: times(o.a), y: times(o.b) })); }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), y = keyRows(c, 14, w - 10, 16, [[C.gold, t('ch9.cv.card'), 'card'], [C.cyan, t('ch9.cv.look'), 'look'], [C.violet, t('ch9.cv.wave'), 'wave'], [C.gold, t('ch9.cv.band'), 'band'], [C.mute, t('ch9.cv.adult'), DASH]]), f = logFrame(44, w - 14, y + 24, h - 42, 0.1, 40, 0.2, 40);
    c.lineWidth = 1; c.strokeStyle = C.grid; for (const v of [0.2, 0.5, 1, 2, 5, 10, 20, 40]) { c.beginPath(); c.moveTo(f.L, f.Y(v)); c.lineTo(f.R, f.Y(v)); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(String(v), f.L - 5, f.Y(v)); }
    for (const v of [0.1, 0.3, 1, 3, 12, 36]) { c.beginPath(); c.moveTo(f.X(v), f.T); c.lineTo(f.X(v), f.B); c.stroke(); c.textAlign = 'center'; c.fillText(String(v), f.X(v), f.B + 13); } axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    if (o.band) { c.fillStyle = C.gold; c.globalAlpha = 0.2; c.beginPath(); M.POOL.forEach((p, i) => (i ? c.lineTo(f.X(p.m), f.Y(p.hi)) : c.moveTo(f.X(p.m), f.Y(p.hi)))); [...M.POOL].reverse().forEach(p => c.lineTo(f.X(p.m), f.Y(p.lo))); c.fill(); c.globalAlpha = 1; path(c, M.POOL.map(p => [f.X(p.m), f.Y(p.mid)]), C.gold, 2.2); }
    path(c, [[f.L, f.Y(30)], [f.R, f.Y(30)]], C.mute, 1.6, DASH);
    for (const s of M.STUDIES) if (o.ks.includes(s.kind)) { if (s.pts.length > 1 && s.id !== 'br18') path(c, s.pts.map(p => [f.X(p[0]), f.Y(p[1])]), KIND[s.kind], 1, DOT); for (const p of s.pts) mark(c, f.X(p[0]), f.Y(p[1]), KIND[s.kind], s.kind); }
  } });
  const go = () => { sync(); S.dirty = true; }; ['card', 'look', 'wave', 'band'].forEach(k => document.getElementById('c9_' + k).addEventListener('change', go)); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
