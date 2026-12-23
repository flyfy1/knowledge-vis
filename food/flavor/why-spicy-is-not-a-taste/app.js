/* Why spicy is not a taste: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SpicyModels;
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
const logGrid = (c, f, ps, lab) => { c.font = FONT; for (const p of ps) { c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(f.X(p), f.T); c.lineTo(f.X(p), f.B); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(lab(p), f.X(p), f.B + 13); } };
const vline = (c, f, x, col, w = 1.4, dash = [4, 4]) => path(c, [[f.X(x), f.T], [f.X(x), f.B]], col, w, dash);

/* ───────── ch2: the TRPV1 gate ───────── */
(() => {
  const cv = $('#c2Cv'), CAP = [0, 0.01, 0.02, 0.05, 0.07, 0.1, 0.2, 0.5, 1], P = () => ({ T: num('c2T'), cap: CAP[num('c2C')] });
  const deg = v => (v == null ? null : u('c', fmt(v, 0)));
  function sync() {
    const p = P(), o = M.openShare(p.T, p.cap), t50 = M.tempFor(0.5, p.cap), fl = p.cap ? M.feelsLike(p.T, p.cap) : p.T, pc = v => fmt(v * 100, 0);
    put('#c2To', u('c', p.T)); put('#c2Co', u('um', p.cap));
    put('#c2Open', u('pct', pc(o))); put('#c2Base', u('pct', pc(M.openShare(p.T)))); put('#c2T50', t50 == null || t50 < 0 ? t('ch2.below') : deg(t50)); put('#c2Feel', deg(fl) || t('ch2.above'));
    putHTML('#c2Say', t('ch2.say.' + (!p.cap ? 'none' : o > 0.9 || fl == null ? 'high' : 'low'), { t: p.T, o: pc(o), f: fl == null ? '' : fmt(fl, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), rows = legend(c, 14, w - 10, 14, [['#7b8598', t('ch2.cv.none')], [C.red, t('ch2.cv.with')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 10, 60, 0, 100);
    grid(c, f, [10, 20, 30, 40, 50, 60], [0, 25, 50, 75, 100]); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const curve = cap => Array.from({ length: 101 }, (_, i) => { const T = 10 + i / 2; return [f.X(T), f.Y(100 * M.openShare(T, cap))]; });
    vline(c, f, p.T, C.mute); path(c, curve(0), '#7b8598', 2); if (p.cap) path(c, curve(p.cap), C.red);
    dot(c, f.X(p.T), f.Y(100 * M.openShare(p.T)), '#7b8598'); if (p.cap) dot(c, f.X(p.T), f.Y(100 * M.openShare(p.T, p.cap)), C.red);
  } });
  onIn(['c2T', 'c2C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: a tasting panel against the instrument ───────── */
(() => {
  const cv = $('#c4Cv'); let seed = 2;
  const get = () => M.panel({ mgkg: num('c4M'), spread: +radio('c4g'), seed }), r3 = v => { const k = Math.pow(10, Math.floor(Math.log10(v)) - 1); return fmt(Math.round(v / k) * k, 0); };
  function sync() {
    const p = get(); put('#c4Mo', u('mgkg', fmt(num('c4M'), 0))); put('#c4H', u('shu', fmt(p.exact, 0))); put('#c4P', u('shu', r3(p.result))); put('#c4Lo', u('shu', r3(p.each[0]))); put('#c4Hi', u('shu', r3(p.each[4])));
    const q = p.result / p.exact; putHTML('#c4Say', t('ch4.say.' + (q > 0.8 && q < 1.25 ? 'near' : 'far'), { p: r3(p.result), h: fmt(p.exact, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = get(), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch4.cv.taster'), 1], [C.ink, t('ch4.cv.mid')], [C.green, t('ch4.cv.hplc')]]), f = frame(w, h, [18 + rows * 18, 34, 42, 24], 1, 6, 0, 1), lx = v => clamp6(Math.log10(v));
    logGrid(c, f, w < 520 ? [1, 3, 5] : [1, 2, 3, 4, 5, 6], q => fmt(Math.pow(10, q), 0)); axes(c, f, t('ch4.cv.x'));
    path(c, [[f.X(lx(p.exact)), f.T], [f.X(lx(p.exact)), f.B]], C.green, 3); path(c, [[f.X(lx(p.result)), f.T], [f.X(lx(p.result)), f.B]], C.ink, 2, [5, 4]);
    p.each.forEach((v, i) => dot(c, f.X(lx(v)), f.T + (f.B - f.T) * (i + 1) / 6, C.gold));
  } });
  const clamp6 = v => M.clamp(v, 1, 6), go = () => { sync(); S.dirty = true; };
  onIn(['c4M'], go); onRadio('c4g', go); $('#c4New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: grams of chilli to a burn rating ───────── */
(() => {
  const cv = $('#c5Cv'), HEATS = [500, 700, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 7000, 10000, 15000, 20000, 25000, 30000, 40000, 50000, 70000, 100000];
  const P = k => M.dish({ grams: num('c5G') * k, heat: HEATS[num('c5S')], total: num('c5M') });
  const pp = v => u('ppm', fmt(v, v < 1 ? 2 : v < 100 ? 1 : 0)), pt = d => (d.inRange ? u('pt', fmt(d.burn, 0)) : t('ch5.out'));
  function sync() {
    const d = P(1), e = P(2); put('#c5Go', u('g', num('c5G'))); put('#c5So', u('shu', fmt(HEATS[num('c5S')], 0))); put('#c5Mo', u('g', fmt(num('c5M'), 0)));
    put('#c5Mg', u('mg', fmt(d.mg, d.mg < 10 ? 2 : 0))); put('#c5P', pp(d.ppm)); put('#c5B', pt(d)); put('#c5D', e.inRange && d.inRange ? u('pt', '+' + fmt(M.DOUBLE, 1)) : t('ch5.out'));
    putHTML('#c5Say', t('ch5.say.' + d.state, { b: fmt(d.burn, 0), d: fmt(M.DOUBLE, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), d = P(1), e = P(2), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch5.cv.now'), 1], [C.red, t('ch5.cv.dbl'), 1], [C.violet, t('ch5.cv.later'), 1]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], -1, 1.4, 0, 60);
    logGrid(c, f, [-1, 0, 1], q => String(Math.pow(10, q))); grid(c, f, [], [0, 20, 40, 60]); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    for (const [k, y] of [['weak', 6], ['moderate', 17], ['strong', 35], ['very', 51]]) { path(c, [[f.L, f.Y(y)], [f.R, f.Y(y)]], '#4a5468', 1, [3, 4]); const right = y < 30; c.textAlign = right ? 'right' : 'left'; c.fillStyle = C.mute; c.fillText(t('ch5.word.' + k), right ? f.R - 6 : f.L + 6, f.Y(y) - 8); }
    const lo = Math.log10(M.BURN.lo), hi = Math.log10(M.BURN.hi); path(c, [[f.X(lo), f.Y(M.burn(M.BURN.lo))], [f.X(hi), f.Y(M.burn(M.BURN.hi))]], C.cyan);
    for (const [q, b] of M.LATER) { c.fillStyle = C.violet; c.beginPath(); c.arc(f.X(Math.log10(q)), f.Y(b), 4, 0, Math.PI * 2); c.fill(); }
    if (e.inRange) { c.strokeStyle = C.red; c.lineWidth = 2.5; c.beginPath(); c.arc(f.X(Math.log10(e.ppm)), f.Y(e.burn), 6, 0, Math.PI * 2); c.stroke(); }
    if (d.inRange) dot(c, f.X(Math.log10(d.ppm)), f.Y(d.burn), C.gold);
  } });
  onIn(['c5G', 'c5S', 'c5M'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch6: what the fat-only idea predicts ───────── */
(() => {
  const cv = $('#c6Cv'), SKIM = M.fatOnly(0.3);
  function sync() {
    const v = num('c6F'), r = M.fatOnly(v), gap = Math.max(0, Math.round(r.drop) - Math.round(SKIM.drop)), fat = fmt(v, 2).replace(/0$/, '');
    put('#c6Fo', u('pct', fat)); put('#c6Free', u('pct', fmt(r.free * 100, r.free < 0.1 ? 1 : 0))); put('#c6Drop', u('pt', fmt(r.drop, 0))); put('#c6Gap', u('pt', fmt(gap, 0)));
    putHTML('#c6Say', t('ch6.say.' + (v <= 0.5 ? 'skim' : v < 3.2 ? 'mid' : 'whole'), { f: fat, r: fmt(r.free * 100, 0), d: fmt(r.drop, 0), g: fmt(gap, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), v = num('c6F'), f = frame(w, h, [36, 24, 42, 46], 0, 5, 0, 50);
    grid(c, f, [0, 1, 2, 3, 4, 5], [0, 10, 20, 30, 40, 50]); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    for (const [x, k] of [[0.3, 'skim'], [3.25, 'whole']]) { vline(c, f, x, C.cyan); c.textAlign = 'left'; c.fillStyle = C.cyan; c.fillText(t('ch6.cv.' + k), f.X(x) + 5, f.B - 12); }
    path(c, Array.from({ length: 200 }, (_, i) => { const x = 0.02 + 4.98 * i / 199; return [f.X(x), f.Y(M.fatOnly(x).drop)]; }), C.gold); dot(c, f.X(v), f.Y(M.fatOnly(v).drop), C.gold);
  } });
  onIn(['c6F'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: one meal with a break ───────── */
(() => {
  const cv = $('#c7Cv'), P = () => ({ bites: num('c7N'), pause: num('c7P'), every: +radio('c7g') });
  // the break is never shorter than the time between bites
  const get = () => { const p = P(), a = M.meal({ ...p, pause: Math.max(p.pause, p.every) }); return { a, n: p.bites, p }; }, pc = v => fmt(v * 100, 0);
  function sync() {
    const { a, n, p } = get(), after = a[n].r; put('#c7No', u('n', p.bites)); put('#c7Po', u('min', p.pause));
    put('#c7Peak', u('pct', pc(a[n - 1].r))); put('#c7After', u('pct', pc(after))); put('#c7End', u('pct', pc(a[2 * n - 1].r)));
    putHTML('#c7Say', t('ch7.say.' + (after < 0.995 ? 'numb' : 'hot'), { p: p.pause, a: pc(after), e: pc(a[2 * n - 1].r) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { a, n } = get(), end = a[2 * n - 1].t, max = Math.max(...a.map(o => o.r)) > 1.5 ? 200 : 150, step = [2, 5, 10, 20, 30].find(s => end / s <= 7) || 60;
    const rows = legend(c, 14, w - 10, 14, [[C.red, t('ch7.cv.dot'), 1], [C.gold, t('ch7.cv.again'), 1], ['#7b8598', t('ch7.cv.first')]]), f = frame(w, h, [32 + rows * 18, 18, 42, 46], 0, end * 1.03, 0, max);
    grid(c, f, Array.from({ length: Math.floor(end * 1.03 / step) + 1 }, (_, i) => i * step), max === 200 ? [0, 50, 100, 150, 200] : [0, 50, 100, 150], String, y => y + '%'); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    path(c, [[f.L, f.Y(100)], [f.R, f.Y(100)]], '#7b8598', 1.5, [5, 5]);
    for (const k of [0, 1]) path(c, a.filter(o => o.round === k).map(o => [f.X(o.t), f.Y(o.r * 100)]), 'rgba(240,122,109,.5)', 1.5);
    a.forEach(o => { c.fillStyle = C.red; c.beginPath(); c.arc(f.X(o.t), f.Y(o.r * 100), 3.6, 0, Math.PI * 2); c.fill(); });
    c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath(); c.arc(f.X(a[n].t), f.Y(a[n].r * 100), 7.5, 0, Math.PI * 2); c.stroke();
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7N', 'c7P'], go); onRadio('c7g', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
