/* What plastic is: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PlasticModels;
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

const chk = id => document.getElementById(id).checked;
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const pct = (x, d) => u('pct', fmt(x * 100, d));
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 13); }
}
function line(c, pts, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const round2 = x => Number(M.sig(x, 2).replace(/,/g, ''));
function nice(x) { const e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }

/* ───────── ch2: chains that stop at random ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const COUNT = 400, BINS = 24; let seed = 14, X = null, key = '';
  const N = () => round2(Math.pow(10, num('c2N')));
  const run = () => { const k = N() + '/' + seed; if (k !== key) { key = k; X = M.grow(N(), COUNT, seed); } return X; };
  function sync() {
    const n = N(), x = run(), s = pct(M.chain.below(n, Math.ceil(n / 2) - 1), 0), m = pct(M.chain.massAbove(n, n), 0);
    put('#c2No', fmt(n)); put('#c2M', fmt(x.mean, n < 100 ? 1 : 0)); put('#c2X', fmt(x.max)); put('#c2S', s); put('#c2W', m);
    putHTML('#c2Say', t('ch2.say', { s, m, x: fmt(x.max / x.mean, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = N(), x = run(), top = 6 * n, bw = Math.max(1, Math.round(top / BINS)), nb = Math.floor(top / bw), cnt = new Array(nb).fill(0);
    x.L.forEach(v => { const b = Math.floor((v - 1) / bw); if (b < nb) cnt[b]++; });
    const calc = b => COUNT * (M.chain.below(n, (b + 1) * bw) - M.chain.below(n, b * bw)), ym = Math.max(20, ...cnt, calc(0)) * 1.08, f = frame(w, h, [56, 18, 40, 46], 0, nb * bw, 0, ym);
    grid(c, f, [0, 1, 2, 3, 4, 5, 6].filter(k => w > 420 || k % 2 === 0).map(k => k * n).filter(v => v <= nb * bw), [0, 20, 40, 60, 80, 100].filter(v => v < ym), v => fmt(v), v => fmt(v)); axes(c, f, t('ch2.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch2.cv.y'), 10, 14);
    c.fillStyle = 'rgba(233,185,73,.55)'; cnt.forEach((v, b) => { const a = f.X(b * bw), e = f.X((b + 1) * bw); c.fillRect(a + 1, f.Y(v), Math.max(1, e - a - 2), f.B - f.Y(v)); });
    line(c, cnt.map((_, b) => [f.X((b + .5) * bw), f.Y(calc(b))]), C.cyan, 2.4);
    const xm = f.X(n); line(c, [[xm, f.T], [xm, f.B]], C.red, 1.6, [5, 4]);
    legend(c, Object.assign({}, f, { T: 22, L: 2 }), [[C.gold, t('ch2.cv.sim')], [C.cyan, t('ch2.cv.calc')], [C.red, t('ch2.cv.mean')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2N'], go); click('c2Run', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch3: one polyethylene chain ───────── */
(() => {
  const cv = $('#c3Cv'), ct = $('#c3T'); if (!cv) return;
  let seed = 3;
  const N = () => round2(Math.pow(10, num('c3N')));
  const dist = v => (v >= 1000 ? u('um', fmt(v / 1000, 1)) : u('nm', fmt(v, v < 100 ? 1 : 0)));
  const few = k => fmt(k, k < 10 ? 1 : 0);
  function sync() {
    const X = M.coil(N());
    put('#c3No', fmt(X.n)); put('#c3M', u('deg', fmt(X.tm))); put('#c3K', few(X.knots)); put('#c3R', dist(X.R)); put('#c3L', dist(X.L)); put('#c3G', few(X.guests));
    putHTML('#c3Say', t('ch3.say.' + (X.knots < 1 ? 'wax' : X.knots < 20 ? 'mid' : 'long'), { k: few(X.knots) }));
  }
  const S = reg([cv, ct], { draw() {
    const X = M.coil(N());
    { const { c, w, h } = fit(cv), k = Math.max(3, Math.round(X.nK)), W = M.walk(k, seed * 7919 + k), P = W.P;
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const sc = Math.min((w - 40) / Math.max(1, x1 - x0), (h - 74) / Math.max(1, y1 - y0), 60), ox = w / 2 - sc * (x0 + x1) / 2, oy = (h - 34) / 2 + 4 - sc * (y0 + y1) / 2;
      const seg = M.PE.lK / 10, px = [P[0]].concat(P.slice(1)).map(([x, y]) => [ox + x * sc, oy + y * sc]);
      c.lineJoin = 'round'; line(c, px, C.cyan, k > 3000 ? .7 : k > 300 ? 1.2 : 2.6);
      dot(c, px[0][0], px[0][1], 4.5, C.gold); dot(c, px[px.length - 1][0], px[px.length - 1][1], 4.5, C.gold);
      const perNm = sc / seg, opts = [1, 2, 5, 10, 20, 50, 100, 200, 500], bar = opts.filter(v => v * perNm <= w * .4).pop() || 1, y = h - 16;
      line(c, [[14, y], [14 + bar * perNm, y]], C.ink, 2.4); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch3.cv.bar', { v: fmt(bar) }), 14 + bar * perNm + 8, y); }
    { const { c, w, h } = fit(ct), f = frame(w, h, [34, 18, 40, 46], Math.log10(25), 5.3, 40, 150);
      grid(c, f, [], [60, 100, 140], x => x, y => fmt(y)); c.textAlign = 'center'; [[2, '100'], [3, '1,000'], [4, '10,000'], [5, '100,000']].forEach(([e, s]) => { c.fillStyle = C.mute; c.fillText(s, f.X(e), f.B + 13); });
      axes(c, f, t('ch3.tm.x'), ''); c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch3.tm.y'), 10, 14);
      const p = []; for (let i = 0; i <= 160; i++) { const l = f.x0 + (f.x1 - f.x0) * i / 160; p.push([f.X(l), f.Y(M.melt(Math.pow(10, l)))]); } line(c, p, C.red, 2.5);
      c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch3.tm.lim'), f.R - 2, f.Y(80)); dot(c, f.X(Math.log10(X.n)), f.Y(X.tm), 5.5, C.gold); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3N'], go); click('c3Run', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch4: stiffness against temperature ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const read = () => ({ mat: radio('c4m'), oil: radio('c4m') === 'pvc' ? num('c4O') : 0, net: chk('c4X') });
  const stiff = e => (e >= 1e9 ? u('gpa', M.sig(e / 1e9, 2)) : e >= 1e6 ? u('mpa', M.sig(e / 1e6, 2)) : u('kpa', M.sig(e / 1e3, 2)));
  function sync() {
    const o = read(), T = num('c4T'), m = M.MAT[o.mat], g = u('deg', fmt(M.tgOf(o))), mm = m.tm == null ? t('none') : u('deg', fmt(m.tm)); let p = M.phase(o, T); if (o.net && p === 'rubber') p = 'net';
    $('#c4O').disabled = o.mat !== 'pvc';
    put('#c4To', u('deg', fmt(T))); put('#c4Oo', o.mat === 'pvc' ? pct(o.oil, 0) : t('na')); put('#c4E', stiff(M.stiffness(o, T))); put('#c4G', g); put('#c4M', m.tm == null ? t('ch4.none') : mm); put('#c4S', t('ch4.st.' + p));
    putHTML('#c4Say', t('ch4.say.' + (p === 'edge' && m.tm != null ? 'edgeX' : p), { g, m: mm }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), T = num('c4T'), f = frame(w, h, [38, 18, 40, 62], -150, 300, 3, 10), Y = e => f.Y(Math.max(3, Math.min(10, Math.log10(e))));
    c.strokeStyle = C.grid; c.lineWidth = 1; c.fillStyle = C.mute; for (let e = 3; e <= 10; e++) { c.beginPath(); c.moveTo(f.L, f.Y(e)); c.lineTo(f.R, f.Y(e)); c.stroke(); }
    c.textAlign = 'right'; [[3, 'kpa'], [6, 'mpa'], [9, 'gpa']].forEach(([e, k]) => c.fillText(u(k, '1'), f.L - 6, f.Y(e))); c.textAlign = 'center'; [-100, 0, 100, 200, 300].forEach(x => c.fillText(fmt(x), f.X(x), f.B + 13));
    axes(c, f, t('ch4.cv.x'), ''); c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch4.cv.y'), 10, 14);
    line(c, [[f.X(20), f.T], [f.X(20), f.B]], C.mute, 1.2, [4, 4]); c.textAlign = 'right'; c.fillText(t('ch4.cv.room'), f.X(20) - 6, f.B - 12);
    const p = []; for (let x = -150; x <= 300; x += 1.5) p.push([f.X(x), Y(M.stiffness(o, x))]); line(c, p, C.cyan, 2.8); dot(c, f.X(T), Y(M.stiffness(o, T)), 6.5, C.gold);
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c4m', go); onIn(['c4T', 'c4O'], go); onChk(['c4X'], go); langHooks.push(sync); sync();
})();

/* ───────── ch7: wearing away ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const read = () => { const k = M.WEAR[radio('c7k')], h = round2(Math.pow(10, num('c7H'))), s = radio('c7s'); const W = r => M.wear({ h, k: r, shape: s === 'ball' ? 'ball' : 'sheet', sides: s === 'both' ? 2 : 1 }); return { k, h, W, mid: W(k[0]), fast: k[2] == null ? null : W(k[2]), slow: k[1] == null ? null : W(k[1]) }; };
  const yr = v => (isFinite(v) ? u('year', M.sig(v, 2)) : t('never')), bare = v => M.sig(v, 2);
  function sync() {
    const X = read(), k = X.k[0] === 0 ? 'none' : X.k[1] == null ? 'single' : X.k[1] === 0 ? 'wide' : 'band';
    const r = k === 'none' ? t('na') : k === 'single' ? t('ch7.noband') : k === 'wide' ? t('ch7.upto', { a: yr(X.fast.half) }) : t('ch7.from', { a: bare(X.fast.half), b: yr(X.slow.half) });
    put('#c7Ho', X.h >= 1000 ? u('mm', M.sig(X.h / 1000, 2)) : u('um', fmt(X.h))); put('#c7R', X.k[0] === 0 ? t('never') : u('um', fmt(X.k[0], X.k[0] < 10 ? 1 : 0))); put('#c7Hf', yr(X.mid.half)); put('#c7Rg', r); put('#c7A', yr(X.mid.all));
    putHTML('#c7Say', t('ch7.say.' + k, { h: yr(X.mid.half), r }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = read(), tm = nice(isFinite(X.mid.all) ? X.mid.all * 1.4 : 1000), f = frame(w, h, [48, 18, 40, 46], 0, tm, 0, 1), P = o => { const p = []; for (let i = 0; i <= 200; i++) p.push([f.X(tm * i / 200), f.Y(o.left(tm * i / 200))]); return p; };
    grid(c, f, [0, .5, 1].map(v => v * tm), [0, .5, 1], v => (v < 5 ? M.sig(v, 2) : fmt(v)), y => Math.round(y * 100) + '%'); axes(c, f, t('ch7.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch7.cv.y'), 10, 14);
    if (X.fast && X.k[0] > 0) { const a = P(X.fast), b = P(X.slow).reverse(); c.fillStyle = 'rgba(99,199,230,.18)'; c.beginPath(); a.concat(b).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); }
    line(c, P(X.mid), C.gold, 2.8);
    c.fillStyle = C.violet; c.textAlign = 'left';
    if (tm >= 450) { const x = f.X(450); line(c, [[x, f.T], [x, f.B]], C.violet, 1.8, [6, 4]); const s = u('year', '450'), ww = c.measureText(s).width; c.textAlign = x + ww / 2 > f.R ? 'right' : x - ww / 2 < 10 ? 'left' : 'center'; c.fillText(s, c.textAlign === 'center' ? x : c.textAlign === 'right' ? f.R : 10, f.T - 13); }
    else { c.textAlign = 'right'; c.fillText(t('ch7.cv.more') + ' →', f.R, f.T - 13); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c7k', go); onRadio('c7s', go); onIn(['c7H'], go); langHooks.push(sync); sync();
})();

/* ───────── ch10: the loop ───────── */
(() => {
  const cv = $('#c10Cv'); if (!cv) return;
  const read = () => M.loop({ c: num('c10C'), y: num('c10Y'), cap: num('c10N') });
  function sync() {
    const X = read(), kg = v => u('kg', fmt(v, 2)), r = pct(X.r, X.r < .1 ? 1 : 0);
    put('#c10Co', pct(num('c10C'), 0)); put('#c10Yo', pct(num('c10Y'), 0)); put('#c10No', fmt(num('c10N')));
    put('#c10R', r); put('#c10S', kg(X.total)); put('#c10V', kg(1 / X.total)); put('#c10U', kg(X.noCap));
    const k = X.r < .15 ? 'low' : X.total < .97 * X.noCap ? 'cap' : X.r < .7 ? 'mid' : 'high';
    putHTML('#c10Say', t('ch10.say.' + k, { r, s: kg(X.total), n: kg(X.noCap) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = read(), n = 20, f = frame(w, h, [38, 18, 40, 40], -.5, n + .5, 0, 1.05);
    grid(c, f, [0, 5, 10, 15, 20], [0, .5, 1], v => fmt(v), y => fmt(y, 1)); axes(c, f, t('ch10.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch10.cv.y'), 10, 14);
    X.uses.forEach((v, i) => { if (i > n) return; const a = f.X(i - .4), b = f.X(i + .4); c.fillStyle = i ? C.green : C.gold; c.fillRect(a, f.Y(v), b - a, Math.max(v > .004 ? 1.5 : 0, f.B - f.Y(v))); });
    if (num('c10N') < n) line(c, [[f.X(num('c10N') + .5), f.T], [f.X(num('c10N') + .5), f.B]], C.violet, 1.6, [5, 4]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c10C', 'c10Y', 'c10N'], go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
