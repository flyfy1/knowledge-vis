/* Why people are taller than before: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TallerModels;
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
const GREY = '#7b8598';

const pct = (x, d = 0) => u('pct', fmt(x, d)), cm = (x, d = 1) => u('cm', fmt(x, d));
const wire = (ids, radios, sync, S) => { const go = () => { sync(); S.dirty = true; }; onIn(ids, go); radios.forEach(n => onRadio(n, go)); langHooks.push(sync); sync(); };
/* plots share these margins; the legend may take a second row on a phone */
const plot = (cv, items, x0, x1, y0, y1) => { const { c, w, h } = fit(cv), rows = legend(c, 14, w - 10, 14, items); return { c, w, h, f: frame(w, h, [32 + rows * 18, 18, 42, 46], x0, x1, y0, y1) }; };
const range = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));

/* a filled area under the curve y(x) from a to b */
const area = (c, f, a, b, y, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(f.X(a), f.B); range(a, b, 60, x => c.lineTo(f.X(x), f.Y(y(x)))); c.lineTo(f.X(b), f.B); c.fill(); };
const curve = (c, f, a, b, y, col, w, dash) => path(c, range(a, b, 160, x => [f.X(x), f.Y(y(x))]), col, w, dash);
const vline = (c, f, x, col, dash) => path(c, [[f.X(x), f.T], [f.X(x), f.B]], col, 1.6, dash);
const bell = (m, s) => x => M.phi((x - m) / s) / s;
const share = x => { const p = 100 * x; return p > 0 && p < 0.05 ? '<0.1' : fmt(p, 1); };

/* ───────── ch1: one country, one century ───────── */
(() => {
  const cv = $('#c1Cv'), cur = () => ({ c: radio('c1c'), s: radio('c1s'), y: num('c1y') });
  function sync() {
    const { c, s, y } = cur(), r = M.century(c, s, y);
    put('#c1yo', String(y)); put('#c1M', cm(r.m)); put('#c1B', t('u.band', { a: fmt(r.lo, 1), b: fmt(r.hi, 1) })); put('#c1G', cm(r.gain));
    putHTML('#c1Say', t('ch1.say.' + r.kind, { c: t('ch1.set.' + c), s: t('ch1.set.' + s), y, m: fmt(r.m, 1), p: fmt(Math.abs(r.pace), 1) }));
  }
  const S = reg(cv, { draw() {
    const { c: k, s, y } = cur(), D = M.DATA[k][s], yr = i => M.FIRST + i * M.STEP, { c, f } = plot(cv, [[C.gold, t('ch1.cv.line')], ['rgba(233,185,73,.3)', t('ch1.cv.band'), 1]], 1896, 1996, 135, 190);
    grid(c, f, [1900, 1920, 1940, 1960, 1980], [140, 150, 160, 170, 180, 190]); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    c.fillStyle = 'rgba(233,185,73,.25)'; c.beginPath(); D.forEach((d, i) => (i ? c.lineTo(f.X(yr(i)), f.Y(d[2])) : c.moveTo(f.X(yr(i)), f.Y(d[2])))); for (let i = D.length - 1; i >= 0; i--) c.lineTo(f.X(yr(i)), f.Y(D[i][1])); c.fill();
    path(c, D.map((d, i) => [f.X(yr(i)), f.Y(d[0])]), C.gold, 2.6); dot(c, f.X(y), f.Y(M.at(k, s, y)[0]), C.ink);
  } });
  wire(['c1y'], ['c1c', 'c1s'], sync, S);
})();

/* ───────── ch2: same inside, any cause between ───────── */
(() => {
  const cv = $('#c2Cv'), cur = () => M.split(num('c2g'), radio('c2w') === '1');
  function sync() {
    const r = cur();
    put('#c2go', cm(r.g, 0)); put('#c2A', pct(100 * r.h1)); put('#c2B', pct(100 * r.h2)); put('#c2G', cm(r.g, 0)); put('#c2E', cm(r.env, 0));
    putHTML('#c2Say', t('ch2.say.' + r.kind, { a: fmt(100 * r.h1), b: fmt(100 * r.h2), g: fmt(Math.abs(r.g)), e: fmt(Math.abs(r.env)) }));
  }
  const S = reg(cv, { draw() {
    const r = cur(), { c, w, h } = fit(cv), rows = legend(c, 14, w - 10, 14, [[GREY, t('ch2.cv.one')], [C.gold, t('ch2.cv.two')], [C.violet, t('ch2.cv.g'), 1], [C.green, t('ch2.cv.e'), 1]]);
    const f = frame(w, h, [14 + rows * 18, 18, 120, 18], 140, 200, 0, 0.066);
    grid(c, f, [140, 150, 160, 170, 180, 190, 200], []); c.strokeStyle = C.line; path(c, [[f.L, f.B], [f.R, f.B]], C.line, 1);
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch2.cv.x'), f.R, f.B + 30);
    curve(c, f, 140, 200, bell(r.m1, r.sd1), GREY, 2.4); curve(c, f, 140, 200, bell(r.m2, r.sd2), C.gold, 2.6); vline(c, f, r.m1, GREY, [4, 4]); vline(c, f, r.m2, C.gold, [4, 4]);
    /* the gap: genes start at the first average, surroundings carry on from there to the second */
    const y1 = f.B + 50, y2 = f.B + 74, bar = (a, b, y, col) => { c.fillStyle = col; c.fillRect(Math.min(f.X(a), f.X(b)), y, Math.max(1, Math.abs(f.X(b) - f.X(a))), 16); };
    if (r.g) bar(r.m1, r.m1 + r.g, y1, C.violet); if (r.env) bar(r.m1 + r.g, r.m2, y2, C.green);
    path(c, [[f.X(r.m1), f.B], [f.X(r.m1), y2 + 22]], GREY, 1.2, [4, 4]); path(c, [[f.X(r.m2), f.B], [f.X(r.m2), y2 + 22]], C.gold, 1.2, [4, 4]);
  } });
  wire(['c2g'], ['c2w'], sync, S);
})();

/* ───────── ch3: nudge the average, watch the tails ───────── */
(() => {
  const cv = $('#c3Cv'), cur = () => ({ up: num('c3u'), sd: Number(radio('c3s')) });
  function sync() {
    const { up, sd } = cur(), r = M.crowd(up, sd);
    put('#c3uo', cm(up)); put('#c3M', cm(r.m)); put('#c3H', u('pct', share(r.hi))); put('#c3L', u('pct', share(r.lo)));
    putHTML('#c3Say', t('ch3.say.' + r.kind, { u: fmt(up, 1), h: share(r.hi).replace('<', '&lt;'), l: share(r.lo).replace('<', '&lt;'), h0: share(r.hi0), l0: share(r.lo0), x: fmt(r.times, 1) }));
  }
  const S = reg(cv, { draw() {
    const { up, sd } = cur(), m = M.CROWD.mean, { hi, lo } = { hi: M.CROWD.high, lo: M.CROWD.low }, { c, f } = plot(cv, [[GREY, t('ch3.cv.old')], [C.gold, t('ch3.cv.new')]], 145, 210, 0, 0.07);
    grid(c, f, [150, 160, 170, 185, 200], []); axes(c, f, t('ch3.cv.x'), '');
    const a = bell(m, sd), b = bell(m + up, sd);
    area(c, f, hi, 210, b, 'rgba(99,199,230,.5)'); area(c, f, 145, lo, b, 'rgba(240,122,109,.6)');
    curve(c, f, 145, 210, a, GREY, 1.8, [5, 4]); curve(c, f, 145, 210, b, C.gold, 2.6); vline(c, f, hi, C.cyan, [4, 4]); vline(c, f, lo, C.red, [4, 4]);
  } });
  wire(['c3u'], ['c3s'], sync, S);
})();

/* ───────── ch5: selection alone ───────── */
(() => {
  const cv = $('#c5Cv'), cur = () => M.selection(num('c5g'), num('c5n'), M.SPLIT.h2);
  function sync() {
    const r = cur(), g = num('c5g'), n = num('c5n');
    put('#c5go', cm(g, 0)); put('#c5no', u('gen', n)); put('#c5S', cm(r.S)); put('#c5X', pct(100 * r.none));
    putHTML('#c5Say', t('ch5.say.' + r.kind, { g, n, x: fmt(100 * r.none) }));
  }
  const S = reg(cv, { draw() {
    const r = cur(), sd = M.SEL.sd, { c, f } = plot(cv, [[C.red, t('ch5.cv.out'), 1], [C.gold, t('ch5.cv.in'), 1], [C.ink, t('ch5.cv.all')], [C.green, t('ch5.cv.par')]], -24, 24, 0, 0.062), y = bell(0, sd), k = Math.max(-24, Math.min(24, r.cut * sd));
    grid(c, f, [-20, -10, 0, 10, 20], [], x => fmt(x)); axes(c, f, t('ch5.cv.x'), '');
    area(c, f, -24, k, y, 'rgba(240,122,109,.6)'); area(c, f, k, 24, y, 'rgba(233,185,73,.4)'); curve(c, f, -24, 24, y, C.mute, 1.8);
    vline(c, f, 0, C.ink, [4, 4]); vline(c, f, r.S, C.green);
  } });
  wire(['c5g', 'c5n'], [], sync, S);
})();

/* ───────── ch7: height from a thigh bone ───────── */
(() => {
  const cv = $('#c7Cv'), cur = () => { const n = M.COUNTS[num('c7n')], F = num('c7f'); return { n, F, r: M.bone(F, n) }; };
  function sync() {
    const { n, F, r } = cur(), v = q => t('u.pm', { v: fmt(q.m, 1), w: fmt(q.w, 1) });
    put('#c7fo', cm(F)); put('#c7no', u('n', n)); put('#c7A', v(r.a)); put('#c7B', v(r.b)); put('#c7D', cm(r.apart));
    putHTML('#c7Say', t('ch7.say.' + r.kind, { n, w: fmt((r.a.w + r.b.w) / 2, 1), d: fmt(r.apart, 1) }));
  }
  const S = reg(cv, { draw() {
    const { r } = cur(), { c, f } = plot(cv, [[C.gold, t('ch7.cv.a')], [C.cyan, t('ch7.cv.b')]], 140, 195, 0, 3);
    grid(c, f, [140, 150, 160, 170, 180, 190], []); axes(c, f, t('ch7.cv.x'), '');
    [[r.a, 2, C.gold], [r.b, 1, C.cyan]].forEach(([q, y, col]) => { path(c, [[f.X(q.lo), f.Y(y)], [f.X(q.hi), f.Y(y)]], col, 4); dot(c, f.X(q.m), f.Y(y), col); vline(c, f, q.m, col, [2, 5]); });
  } });
  wire(['c7f', 'c7n'], [], sync, S);
})();

/* ───────── ch8: who gets measured ───────── */
(() => {
  const cv = $('#c8Cv'), cur = () => ({ line: Number(radio('c8l')), p: num('c8p') });
  function sync() {
    const { line, p } = cur(), r = M.army(line, p / 10);
    put('#c8po', String(p)); put('#c8T', cm(M.ARMY.mean)); put('#c8R', cm(r.mean)); put('#c8A', pct(100 * r.away));
    putHTML('#c8Say', t('ch8.say.' + r.kind, { r: fmt(r.mean, 1), e: fmt(Math.abs(r.err), 1) }));
  }
  const S = reg(cv, { draw() {
    const { line, p } = cur(), r = M.army(line, p / 10), sd = M.ARMY.sd, m = M.ARMY.mean, { c, f } = plot(cv, [[GREY, t('ch8.cv.all')], [C.gold, t('ch8.cv.in'), 1], [C.ink, t('ch8.cv.t')], [C.gold, t('ch8.cv.r')]], 140, 195, 0, 0.066);
    grid(c, f, [140, 150, 160, 170, 180, 190], []); axes(c, f, t('ch8.cv.x'), '');
    /* gold shows the shape of the heights of the men who came, cut off at the minimum; it is not a head count */
    const came = bell(r.m, sd);
    area(c, f, line || 140, 195, came, 'rgba(233,185,73,.4)'); curve(c, f, 140, 195, came, C.gold, 1.2); curve(c, f, 140, 195, bell(m, sd), GREY, 2.2);
    vline(c, f, m, C.ink, [4, 4]); vline(c, f, r.mean, C.gold);
  } });
  wire(['c8p'], ['c8l'], sync, S);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
