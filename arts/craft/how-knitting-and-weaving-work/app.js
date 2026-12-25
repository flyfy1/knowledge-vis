/* How knitting and weaving work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TextileModels;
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
function keyRows(c, x0, x1, y, items) { /* legend with dashes, so no line is told by its colour alone */
  let x = x0; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, dash] of items) { const w = c.measureText(label).width + 44; if (x + w > x1 && x > x0) { x = x0; y += 18; } path(c, [[x, y], [x + 24, y]], col, 2.4, dash); c.fillStyle = C.mute; c.fillText(label, x + 29, y); x += w; }
  return y + 18;
}
const DASH = [7, 5], DOT = [2, 4];
const DASHES = [null, DASH, DOT];
const go = (S, sync) => () => { sync(); S.dirty = true; };
const text = (c, s, x, y, col, align = 'left') => { c.font = FONT; c.fillStyle = col; c.textAlign = align; c.fillText(s, x, y); };
/* text on a patch of the background, so no line runs through the letters */
const tag = (c, s, x, y, col, align = 'left') => { c.font = FONT; const w = c.measureText(s).width, X = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x; c.fillStyle = C.bg; c.fillRect(X - 3, y - 8, w + 6, 16); text(c, s, x, y, col, align); };
const arrowH = (c, x0, x1, y, col) => { const d = Math.sign(x1 - x0) * 7; path(c, [[x0, y], [x1, y]], col, 2.4); path(c, [[x1 - d, y - 5], [x1, y], [x1 - d, y + 5]], col, 2.4); };

/* thread pictures: the same stroke lists as the static figures */
const YARN = { warp: '#5b8fc9', weft: '#e6dfcf', even: '#e0ad4b', odd: '#69b4d0' };
function yarn(c, S) {
  c.lineJoin = 'round'; c.lineCap = 'butt';
  const line = (P, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  for (const s of S) { line(s.edge, C.bg, s.w + 2 * s.gap); line(s.pts, YARN[s.kind], s.w); }
}
const range = M.range;

/* ───────── ch3: draw a weave ───────── */
(() => {
  const cv = $('#c3Cv'), COLS = 10, ROWS = 8;
  const read = () => { const o = num('c3O'), un = num('c3U'), s = num('c3S'); return { o, un, s, ...M.weaveInfo(o, un, s) }; };
  function sync() {
    const r = read(); put('#c3Oo', String(r.o)); put('#c3Uo', String(r.un)); put('#c3So', String(r.s));
    put('#c3K', t('ch3.k.' + r.kind)); put('#c3F', r.float === Infinity ? t('ch3.never') : u('cross', r.float)); put('#c3H', String(r.shafts)); put('#c3T', t(r.ok ? 'yes' : 'no'));
    putHTML('#c3Say', t('ch3.say.' + r.kind, { f: r.float, h: r.shafts, n: r.n }));
    $$('#lab3 .btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.w === [r.o, r.un, M.mod(r.s, r.n)].join())));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = read(), d = Math.min((w - 24) / COLS, (h - 24 - 34) / (ROWS + 4.2)), x0 = (w - d * COLS) / 2, y0 = 10, m = M.weave(r.o, r.un, r.s, ROWS, COLS);
    yarn(c, M.weavePicture(m, x0, y0, d, d * 0.78, Math.max(1.2, d * 0.06)));
    /* threading: which frame carries each warp thread; threads that always move together share one frame */
    const kinds = [], of = range(COLS).map(k => { const key = m.map(q => q[k]).join(''); let i = kinds.indexOf(key); if (i < 0) { kinds.push(key); i = kinds.length - 1; } return i; });
    const y1 = y0 + ROWS * d + 40, dh = Math.min(d * 0.5, (h - y1 - 6) / Math.max(1, kinds.length)); text(c, t('ch3.cv.frames'), x0, y1 - 16, C.mute);
    for (let i = 0; i < kinds.length; i++) { path(c, [[x0, y1 + (i + 0.5) * dh], [x0 + COLS * d, y1 + (i + 0.5) * dh]], C.line, 1.5); }
    of.forEach((i, k) => { c.fillStyle = YARN.warp; c.fillRect(x0 + (k + 0.5) * d - 5, y1 + (i + 0.5) * dh - Math.min(5, dh * 0.4), 10, Math.min(10, dh * 0.8)); });
  } });
  const f = go(S, sync); onIn(['c3O', 'c3U', 'c3S'], f);
  $$('#lab3 .btn').forEach(b => b.addEventListener('click', () => { const [o, un, s] = b.dataset.w.split(','); setv('c3O', o); setv('c3U', un); setv('c3S', s); f(); }));
  langHooks.push(sync); sync();
})();

/* ───────── ch4: pull a woven cloth ───────── */
(() => {
  const cv = $('#c4Cv'), read = () => { const q = num('c4Q'), a = 90 - num('c4A'); return { q, a, ...M.bias(q, a) }; };
  function sync() {
    const o = read(), long = 100 * (o.long - 1), wide = 100 * (1 - o.wide); put('#c4Qo', u('deg', o.q)); put('#c4Ao', u('deg', 90 - o.a));
    put('#c4L', '+' + u('pct', fmt(long, 1))); put('#c4W', (wide < 0.05 ? '' : '−') + u('pct', fmt(Math.abs(wide), 1))); put('#c4T', u('deg', o.a)); put('#c4N', u('pct', '0'));
    putHTML('#c4Say', t('ch4.say.' + (o.a === 90 ? 'rest' : o.q === 0 ? 'straight' : o.q === 45 ? 'bias' : 'between'), { l: fmt(long), w: fmt(wide), q: o.q }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), map = M.biasMap(o.q, o.a), A = 1.0, B = 0.46, k = (h - 78) / (2 * A * Math.SQRT2), cx = w / 2, cy = h / 2 + 4, at = (s, v) => { const [x, y] = map(s, v); return [cx + x * k, cy - y * k]; };
    const q = o.q * Math.PI / 180, box = [[-A, -B], [A, -B], [A, B], [-A, B]];
    path(c, [...box, box[0]].map(([s, v]) => [cx + v * k, cy - s * k]), C.mute, 1.4, DASH);
    const clip = (dir, off) => { /* a thread is the line {off·normal + z·dir}; keep the part inside the strip */
      const n = [-dir[1], dir[0]], P = [off * n[0], off * n[1]]; let lo = -9, hi = 9; for (const [i, lim] of [[0, A], [1, B]]) { if (Math.abs(dir[i]) < 1e-9) { if (Math.abs(P[i]) > lim) return null; continue; } const a = (-lim - P[i]) / dir[i], b = (lim - P[i]) / dir[i]; lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b)); } return hi - lo > 0.02 ? [[P[0] + lo * dir[0], P[1] + lo * dir[1]], [P[0] + hi * dir[0], P[1] + hi * dir[1]]] : null; };
    /* in strip coordinates (along the pull, across it) the warp runs at −θ and the weft at 90° − θ */
    for (const [dir, col] of [[[Math.cos(-q), Math.sin(-q)], YARN.warp], [[Math.sin(q), Math.cos(q)], YARN.weft]]) for (let i = -12; i <= 12; i++) { const s = clip(dir, i * 0.115); if (s) path(c, s.map(p => at(...p)), col, 3); }
    path(c, [...box, box[0]].map(p => at(...p)), C.gold, 1.8); const top = at(A, 0), bot = at(-A, 0), arrowV = (y0, y1) => { const s = Math.sign(y1 - y0) * 7; path(c, [[cx, y0], [cx, y1]], C.gold, 2.6); path(c, [[cx - 5, y1 - s], [cx, y1], [cx + 5, y1 - s]], C.gold, 2.6); };
    if (o.a < 90) { arrowV(top[1] - 6, top[1] - 28); arrowV(bot[1] + 6, bot[1] + 28); }
    tag(c, t('ch4.cv.before'), 10, 14, C.mute); 
  } });
  onIn(['c4Q', 'c4A'], go(S, sync)); langHooks.push(sync); sync();
})();

/* ───────── ch6: pull a loop ───────── */
(() => {
  const cv = $('#c6Cv'), ch = $('#c6Ch'), KN = ['stockinette', 'garter', 'seed', 'rib'], DS = [null, DASH, DOT, [12, 4, 2, 4]], COL = [C.gold, C.cyan, C.green, C.violet];
  const read = () => { const d = radio('c6d'), N = num('c6F'); return { d, N, stress: N / M.STRIP, ...M.loopUnder(d, N / M.STRIP) }; };
  function sync() {
    const o = read(), v = { e: fmt(100 * o.e), s: fmt(-100 * o.side), n: fmt(o.N, 1), k: fmt(M.harder('stockinette', o.d, o.stress), 1) };
    put('#c6Fo', u('n', v.n)); put('#c6E', '+' + u('pct', v.e)); put('#c6S', (o.N ? '−' : '') + u('pct', v.s)); put('#c6L', fmt(100 * o.length, 1)); put('#c6R', '+' + u('pct', fmt(100 * M.stretch('rib', o.d, o.stress).e)));
    putHTML('#c6Say', t('ch6.say.' + (!o.N ? 'rest' : Number(v.k) < 2 ? 'soft' : 'stiff'), v));
  }
  const S = reg([cv, ch], { draw() {
    { const { c, w, h } = fit(cv), o = read(), cols = 5, rows = 5, k = Math.min((w - 30) / (cols * M.LOOP.W * 1.66), (h - 24) / ((rows - 1) * M.LOOP.p * 1.3 + 2 * 0.2)), W = o.W * cols * k, H = ((rows - 1) * o.p + 2 * o.h) * k, th = Math.max(4, 0.036 * k);
      yarn(c, M.knitPicture({ g: o, rows, cols, sign: () => 1, x0: (w - W) / 2, y0: (h - H) / 2 - th / 2, H: H + th, k, w: th, gap: 1.6 })); }
    { const { c, w, h } = fit(ch), o = read(), y = keyRows(c, 14, w - 8, 14, KN.map((n, i) => [COL[i], t('ch6.p.' + n), DS[i]])), top = o.d === 'x' ? 250 : 125, f = frame(w, h, [y + 22, 16, 42, 40], 0, top, 0, 10);
      grid(c, f, o.d === 'x' ? [0, 50, 100, 150, 200, 250] : [0, 25, 50, 75, 100, 125], [0, 2, 4, 6, 8, 10]); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      KN.forEach((n, i) => { const P = []; for (let N = 0; N <= 10; N += 0.1) P.push([f.X(100 * M.stretch(n, o.d, N / M.STRIP).e), f.Y(N)]); path(c, P, COL[i], i ? 2 : 3.2, DS[i]); }); dot(c, f.X(100 * o.e), f.Y(o.N), C.ink); }
  } });
  const f = go(S, sync); onIn(['c6F'], f); onRadio('c6d', f); langHooks.push(sync); sync();
})();

/* ───────── ch7: cut a thread ───────── */
(() => {
  const cv = $('#c7Cv'), COLS = 5, ROWS = 7, R0 = 3, G = { W: 1, p: 0.84, h: 0.70, a: 0.20 };
  const read = () => { const k = radio('c7k'), wide = +radio('c7w'), n = num('c7N'), cut = { r: R0, c0: 2, c1: 1 + wide }; return { k, wide, n, cut, ...(k === 'knit' ? M.run(ROWS, COLS, cut, n) : { free: [], heads: 0, arcs: 0, steps: 0 }) }; };
  function sync() {
    const o = read(); put('#c7No', String(o.n)); put('#c7H', String(o.heads)); put('#c7A', String(o.arcs)); put('#c7T', String(o.k === 'knit' ? o.free.length : 0));
    putHTML('#c7Say', t('ch7.say.' + (o.k === 'woven' ? 'woven' : !o.n ? 'cut' : o.wide === 1 ? 'one' : 'both'), { h: o.heads, a: o.arcs, n: o.n }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read();
    if (o.k === 'woven') { const d = Math.min((w - 24) / 9, (h - 20) / 9); yarn(c, M.weavePicture(M.weave(1, 1, 1, 9, 9), (w - 9 * d) / 2, (h - 9 * d) / 2, d, d * 0.72, 1.8, { r: 4, c: 4, k: o.wide })); return; }
    const k = Math.min((w - 20) / COLS, (h - 24) / ((ROWS - 1) * G.p + 2 * G.h)), th = k * 0.14, H = ((ROWS - 1) * G.p + 2 * G.h) * k + th;
    yarn(c, M.knitPicture({ g: G, rows: ROWS, cols: COLS, sign: () => 1, x0: (w - COLS * k) / 2, y0: (h - H) / 2, H, k, w: th, gap: 1.8, ...M.damage(o.cut, o.free) }));
  } });
  const f = go(S, sync); onIn(['c7N'], f); onRadio('c7k', f); onRadio('c7w', f); langHooks.push(sync); sync();
})();

/* ───────── ch9: punched cards ───────── */
(() => {
  const cv = $('#c9Cv'); let m = M.BOAT.map(r => r.slice());
  const B = $$('#c9Holes button');
  function sync() {
    const r = num('c9R') - 1, n = m[r].reduce((a, b) => a + b, 0), ok = M.holds(m), fl = M.longest(m); put('#c9Ro', String(r + 1));
    B.forEach((b, i) => { b.setAttribute('aria-pressed', String(!!m[r][i])); b.setAttribute('aria-label', t('ch9.hole', { v: i + 1 }) + ': ' + t(m[r][i] ? 'ch9.on' : 'ch9.off')); });
    put('#c9H', `${n} / 8`); put('#c9F', fl === Infinity ? t('ch3.never') : u('cross', fl)); put('#c9T', t(ok ? 'yes' : 'no'));
    putHTML('#c9Say', t('ch9.say.' + (ok ? 'ok' : 'loose'), { r: r + 1, n, f: fl }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = num('c9R') - 1, cw = Math.min(118, w * 0.34), ch = (h - 40) / 8, x0 = 10; text(c, t('ch9.cv.cards'), x0, 12, C.mute);
    for (let i = 0; i < 8; i++) { const y = 26 + (7 - i) * ch; c.fillStyle = i === r ? '#d9c08a' : '#8d8468'; c.fillRect(x0, y, cw, ch - 5); for (let k = 0; k < 8; k++) { const X = x0 + (k + 0.5) * cw / 8, Y = y + (ch - 5) / 2; if (m[i][k]) { c.fillStyle = C.bg; c.beginPath(); c.arc(X, Y, Math.min(4.6, cw / 21), 0, 7); c.fill(); } } if (i === r) { c.strokeStyle = C.gold; c.lineWidth = 2; c.strokeRect(x0 - 2, y - 2, cw + 4, ch - 1); } }
    const X0 = x0 + cw + 18, d = Math.min((w - X0 - 8) / 16, (h - 40) / 16), Y0 = 26; text(c, t('ch9.cv.cloth'), X0, 12, C.mute); yarn(c, M.weavePicture(M.tile(m, 16, 16), X0, Y0, d, d * 0.8, 0.7));
    for (const k of [0, 1]) path(c, [[X0 + 16 * d + 4, Y0 + (15 - r - 8 * k) * d], [X0 + 16 * d + 4, Y0 + (16 - r - 8 * k) * d]], C.gold, 4);
  } });
  const f = go(S, sync); onIn(['c9R'], f); B.forEach((b, i) => b.addEventListener('click', () => { const r = num('c9R') - 1; m[r][i] = 1 - m[r][i]; f(); }));
  $('#c9Reset').addEventListener('click', () => { m = M.BOAT.map(r => r.slice()); f(); }); $('#c9Clear').addEventListener('click', () => { m = M.weave(1, 1, 1, 8, 8); f(); });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
