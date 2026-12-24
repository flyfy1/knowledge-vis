/* How cells divide: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.DivideModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', card2: '#1a1f2b' };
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
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const chk = id => document.getElementById(id).checked;
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const pct = (x, d) => u('pct', fmt(x * 100, d == null ? 0 : d));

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
// y0: where the first row goes (default: inside the plot). Returns the last row used, so a chart can leave room above itself.
function legend(c, f, items, y0) {
  let x = f.L + 8, y = y0 == null ? f.T + 10 : y0;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
  return y;
}

/* ───────── ch1: grow or divide ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const get = () => M.grow({ a: num('c1A') / 1000, m: num('c1M') });
  const DIG = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const big = x => { if (x < 1e6) return fmt(x, x < 100 ? 1 : 0); const k = Math.floor(Math.log10(x)); return fmt(x / Math.pow(10, k), 1) + ' × 10' + String(k).split('').map(d => DIG[+d]).join(''); };
  function sync() {
    const G = get(), h = num('c1D') * 24, s = G.split(h), r = G.r(h);
    put('#c1Ao', u('umh', fmt(G.o.a, 2))); put('#c1Mo', '× ' + fmt(G.o.m)); put('#c1Do', u('day', fmt(num('c1D'))));
    put('#c1S', '× ' + fmt(G.single(h), 1)); put('#c1T', '× ' + big(s.total)); put('#c1N', s.cells < 1e6 ? fmt(s.cells) : big(s.cells));
    put('#c1Sv', fmt(G.sv(r), 2)); put('#c1X', u('sec', fmt(G.cross(r))));
    const key = !isFinite(G.first) ? 'never' : (s.cells === 1 ? 'before' : (s.total > 1.5 * G.single(h) ? 'ahead' : 'even'));
    putHTML('#c1Say', t('ch1.say.' + key, { d: fmt(num('c1D')), s: fmt(G.single(h), 1), t: big(s.total), max: fmt(M.vol(G.rStar) / G.V0, 1), m: fmt(G.o.m), f: fmt(G.first / 24, 1), v: fmt(G.sv(G.o.r0) / G.sv(r), 1), x: fmt(G.cross(r)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), G = get(), D = Math.max(num('c1D'), 1);
    const one = [], many = [];
    for (let i = 0; i <= 240; i++) { const d = D * i / 240; one.push([d, G.single(d * 24)]); many.push([d, G.split(d * 24).total]); }
    const top = Math.max(10, many[240][1], one[240][1]) * 1.4;
    const under = legend(c, { L: 52, R: w - 14 }, [[C.gold, t('ch1.cv.one')], [C.cyan, t('ch1.cv.many')]], 12);
    const f = frame(w, h, [under + 34, 16, 36, 52], 0, D, 0, Math.log10(top));
    axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    const ticks = []; for (let k = 0; k <= Math.log10(top); k += Math.max(1, Math.ceil(Math.log10(top) / 5))) ticks.push(k);
    const SUP = ['', '', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹', '¹⁰', '¹¹', '¹²'];
    grid(c, f, [0, D / 2], ticks, v => fmt(v, v % 1 ? 1 : 0), k => (k === 0 ? '1' : '10' + (SUP[k] || '')));
    line(c, many.map(p => [f.X(p[0]), f.Y(Math.log10(p[1]))]), C.cyan, 2.4, [7, 3]);
    line(c, one.map(p => [f.X(p[0]), f.Y(Math.log10(p[1]))]), C.gold, 2.4);
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['c1A', 'c1M', 'c1D'], upd); langHooks.push(sync); sync();
})();

/* ───────── ch4: search and capture ───────── */
(() => {
  const cv = $('#c4Cv'), ball = $('#c4Ball'); if (!cv) return;
  let seed = 1, run = null, key = '';
  function get() {
    const k = [num('c4N'), num('c4R'), chk('c4B'), chk('c4V'), seed].join('|');
    if (k !== key) { run = M.search({ n: num('c4N'), rho: num('c4R') / 1000, bias: chk('c4B'), move: chk('c4V') }, seed); key = k; }
    return run;
  }
  const span = m => (m >= 120 ? u('hour', fmt(m / 60, m < 600 ? 1 : 0)) : u('min', fmt(m, m < 10 ? 1 : 0)));
  function sync() {
    const X = get(), T = num('c4T'), got = X.caughtAt(T), all = X.k.length;
    put('#c4No', fmt(num('c4N'))); put('#c4Ro', u('nm', fmt(num('c4R')))); put('#c4To', u('min', fmt(T)));
    put('#c4C', fmt(got) + ' / ' + fmt(all)); put('#c4H', span(X.half)); put('#c4L', span(X.last)); put('#c4Q', '× ' + fmt(X.last / X.half, 1));
    const k = X.last > 120 ? 'hours' : (X.last > 20 ? 'slow' : (X.last >= 10 ? 'right' : 'fast'));
    putHTML('#c4Say', t('ch4.say.' + k, { l: span(X.last), h: span(X.half), t: fmt(T), g: fmt(got), a: fmt(all) }));
  }
  const S = reg([cv, ball], { draw() {
    const X = get(), T = num('c4T');
    { const { c, w, h } = fit(ball), cx = w / 2, cy = h / 2, s = Math.min(w / 13, (h - 20) / 11), R = X.o.R;
      c.strokeStyle = C.line; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, R * s, 0, Math.PI * 2); c.stroke();
      for (const q of X.k) if (q.t <= T) { c.strokeStyle = q.side < 0 ? 'rgba(99,199,230,.45)' : 'rgba(233,185,73,.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx + q.side * R * s, cy); c.lineTo(cx + q.x * s + q.side * 3, cy + q.y * s); c.stroke(); }
      const both = {}; for (const q of X.k) both[q.c] = (both[q.c] || 0) + (q.t <= T ? 1 : 0);
      for (const q of X.k) if (q.side < 0) { const n = both[q.c]; dot(c, cx + q.x * s, cy + q.y * s, 4.4, n === 2 ? C.green : (n === 1 ? C.violet : C.red)); }
      dot(c, cx - R * s, cy, 6, C.cyan); dot(c, cx + R * s, cy, 6, C.gold);
    }
    { const { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 36, 48], 0, 60, 0, 1), pts = [];
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y')); grid(c, f, [0, 20, 40], [0, 0.5, 1], v => fmt(v), v => pct(v, 0));
      c.fillStyle = 'rgba(122,214,160,.12)'; c.fillRect(f.X(10), f.T, f.X(20) - f.X(10), f.B - f.T);
      for (let i = 0; i <= 240; i++) pts.push([f.X(i / 4), f.Y(X.share(i / 4))]);
      line(c, pts, C.cyan, 2.4);
      dot(c, f.X(T), f.Y(X.caughtAt(T) / X.k.length), 4.5, C.gold);
    }
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['c4N', 'c4R', 'c4T'], upd); onChk(['c4B', 'c4V'], upd); click('c4Seed', () => { seed = (seed % 9) + 1; upd(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: waiting for the last one ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const get = () => M.wait({ n: num('c5N'), tau: num('c5T'), timer: num('c5C') });
  function sync() {
    const X = get(), w = radio('c5m') === 'wait';
    put('#c5No', fmt(X.o.n)); put('#c5To', u('min', fmt(X.o.tau, 1))); put('#c5Co', u('min', fmt(X.o.timer)));
    put('#c5L', u('min', fmt(X.meanLast, 1))); put('#c5M', '× ' + fmt(X.meanLast / X.o.tau, 1));
    put('#c5D', u('min', fmt(w ? X.meanCut : X.o.timer, 1)));
    put('#c5E', w ? pct(0) : (X.early < 0.0005 ? t('lt') : pct(X.early, 1)));
    const k = w ? 'wait' : (X.early > 0.5 ? 'most' : (X.early >= 0.001 ? 'some' : 'rare'));
    putHTML('#c5Say', t('ch5.say.' + k, { l: fmt(X.meanLast, 1), d: fmt(X.meanCut, 1), c: fmt(X.o.timer), e: pct(X.early, 1), need: fmt(X.need(0.001)), tau: fmt(X.o.tau, 1), n: fmt(X.o.n) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = get(), waitOn = radio('c5m') === 'wait', bins = 60, top = 120, H = new Array(bins).fill(0), P = new Array(bins).fill(0);
    X.last.forEach(v => { H[Math.min(bins - 1, Math.floor(v / 2))]++; P[Math.min(bins - 1, Math.floor((v + 23) / 2))]++; });
    const mx = Math.max.apply(null, H.concat(P)) * 1.1;
    const under = legend(c, { L: 48, R: w - 14 }, waitOn ? [[C.violet, t('ch5.cv.last')], [C.green, t('ch5.cv.cut')]] : [[C.violet, t('ch5.cv.last')], [C.red, t('ch5.cv.bad')]], 12);
    const f = frame(w, h, [under + 34, 16, 36, 48], 0, top, 0, mx);
    axes(c, f, t('ch5.cv.x'), t('ch5.cv.y')); grid(c, f, [0, 40, 80], [0, Math.round(mx / 2)], v => fmt(v), v => fmt(v));
    const bw = (f.R - f.L) / bins;
    H.forEach((v, i) => { if (!v) return; c.fillStyle = !waitOn && (i + 1) * 2 > X.o.timer ? C.red : C.violet; c.globalAlpha = 0.75; c.fillRect(f.L + i * bw + 0.5, f.Y(v), bw - 1, f.B - f.Y(v)); c.globalAlpha = 1; });
    if (waitOn) { c.strokeStyle = C.green; c.lineWidth = 1.6; P.forEach((v, i) => { if (v) c.strokeRect(f.L + i * bw + 1, f.Y(v), bw - 2, f.B - f.Y(v)); }); }
    else { const x = f.X(X.o.timer); c.strokeStyle = C.gold; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.setLineDash([]); }
  } });
  const upd = () => { sync(); document.getElementById('c5C').disabled = radio('c5m') === 'wait'; S.dirty = true; };
  onIn(['c5N', 'c5T', 'c5C'], upd); onRadio('c5m', upd); langHooks.push(sync); upd();
})();

/* ───────── ch6: from a snapshot to a clock ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  let seed = 5;
  const get = () => M.snap({ T: num('c6T'), d: num('c6D') / 4, grow: radio('c6m') === 'grow' }, seed);
  function sync() {
    const X = get(), d = X.o.d;
    put('#c6To', u('hour', fmt(X.o.T))); put('#c6Do', u('hour', fmt(d, 2)));
    put('#c6C', fmt(X.count) + ' / ' + fmt(X.o.N)); put('#c6E', pct(X.share, 1)); put('#c6N', u('hour', fmt(X.naive, 2))); put('#c6R', u('hour', fmt(X.naiveRun, 2)));
    putHTML('#c6Say', t('ch6.say.' + (X.o.grow ? 'grow' : 'keep'), { p: pct(X.share, 1), n: fmt(X.naive, 2), d: fmt(d, 2), low: fmt((1 - X.naive / d) * 100), c: fmt(X.count), run: fmt(X.naiveRun, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = get(), cols = Math.max(20, Math.round(Math.sqrt(X.o.N * w / h))), rows = Math.ceil(X.o.N / cols), sx = w / cols, sy = h / rows, r = Math.min(sx, sy) * 0.4;
    X.hit.forEach((on, i) => {
      const x = (i % cols + 0.5) * sx, y = (Math.floor(i / cols) + 0.5) * sy;
      if (on) { c.fillStyle = C.gold; c.beginPath(); c.arc(x - r * 0.55, y, r * 0.75, 0, 7); c.arc(x + r * 0.55, y, r * 0.75, 0, 7); c.fill(); }
      else dot(c, x, y, r * 0.8, '#3d5f78');
    });
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['c6T', 'c6D'], upd); onRadio('c6m', upd); click('c6Seed', () => { seed = seed % 97 + 1; upd(); }); langHooks.push(sync); sync();
})();

/* ───────── ch10: a tissue that stays the same size ───────── */
(() => {
  const cv = $('#cACv'), strip = $('#cAStrip'); if (!cv) return;
  let seed = 11, run = null, key = '';
  function get() { const k = [num('cAR'), num('cAE'), seed].join('|'); if (k !== key) { run = M.tissue({ r: num('cAR') / 100, e: num('cAE') / 100 }, seed); key = k; } return run; }
  function sync() {
    const X = get(), w = num('cAW'), a = X.at(w), e = X.exact(w), E = num('cAE');
    put('#cARo', pct(X.o.r, 0)); put('#cAEo', (E > 0 ? '+' : '') + pct(X.o.e, 0)); put('#cAWo', u('week', fmt(w)));
    put('#cAT', fmt(a.total)); put('#cAF', fmt(a.alive) + ' / ' + fmt(X.o.fam)); put('#cAS', fmt(a.size, 1)); put('#cAX', fmt(e.mean * X.o.fam) + ' · ' + fmt(e.alive * X.o.fam));
    putHTML('#cASay', t('ch10.say.' + (w === 0 ? 'start' : E === 0 ? 'even' : E > 0 ? 'up' : 'down'), { w: fmt(w), t: fmt(a.total), a: fmt(a.alive), s: fmt(a.size, 1), g: fmt(X.o.fam - a.alive), m: fmt(e.mean * X.o.fam), es: fmt(e.size, 1), ea: fmt(e.alive * X.o.fam) }));
  }
  const S = reg([cv, strip], { draw() {
    const X = get(), W = num('cAW');
    { const { c, w, h } = fit(strip), a = X.at(W), tot = Math.max(a.total, 1); let x = 0;
      a.s.forEach((k, i) => { if (!k) return; const bw = k / tot * w; c.fillStyle = `hsl(${(i * 47) % 360} 50% ${50 + (i % 3) * 8}%)`; c.fillRect(x, 0, Math.max(bw, 0.5), h); x += bw; });
    }
    { const { c, w, h } = fit(cv), A = []; for (let k = 0; k <= X.o.weeks; k++) A.push(X.at(k));
      const top = Math.max(500, Math.max.apply(null, A.map(a => a.total)) * 1.1);
      const under = legend(c, { L: 52, R: w - 14 }, [[C.gold, t('ch10.cv.total')], [C.cyan, t('ch10.cv.fam')]], 12);
      const f = frame(w, h, [under + 34, 16, 36, 52], 0, X.o.weeks, 0, top);
      axes(c, f, t('ch10.cv.x'), t('ch10.cv.y')); grid(c, f, [0, 26, 52], [0, top / 2], v => fmt(v), v => fmt(v));
      line(c, A.map((a, k) => [f.X(k), f.Y(a.total)]), C.gold, 2.4);
      line(c, A.map((a, k) => [f.X(k), f.Y(a.alive)]), C.cyan, 2.4);
      const p = []; for (let k = 0; k <= 104; k += 2) p.push([f.X(k), f.Y(X.exact(k).alive * X.o.fam)]); line(c, p, C.ink, 1.2, [3, 4]);
      c.strokeStyle = C.violet; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(f.X(W), f.T); c.lineTo(f.X(W), f.B); c.stroke(); c.setLineDash([]);
    }
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['cAR', 'cAE', 'cAW'], upd); click('cASeed', () => { seed = seed % 97 + 1; upd(); }); langHooks.push(sync); sync();
})();

applyLang();
loop();
window.__essayReady = true;
})();
