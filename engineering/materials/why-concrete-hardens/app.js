/* Why concrete hardens and cracks: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ConcreteModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#3a4254', soil: '#4a4033' };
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
  cv.__n = (cv.__n || 0) + 1; // redraw counter, read by the browser test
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
const calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const disc = (c, p, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], r, 0, Math.PI * 2); c.fill(); };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const G = { cement: '#8a8f9c', gel: '#c99a34', cap: '#2b6484', conc: '#4a4f5c' };
/* a label on a dark backing, kept inside the canvas */
function tag(c, w, s, x, y, col, al) { c.font = FONT; const tw = c.measureText(s).width; let l = al === 'center' ? x - tw / 2 : al === 'right' ? x - tw : x; l = Math.max(3, Math.min(w - tw - 3, l)); c.fillStyle = 'rgba(15,18,25,.86)'; c.fillRect(l - 3, y - 9, tw + 6, 18); label(c, s, l, y, col); }
function curveLine(c, f, a, b, X, Y, col, w, n) { c.strokeStyle = col; c.lineWidth = w || 2; c.lineJoin = 'round'; c.beginPath(); n = n || 120; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, p = [X(x), Y(f(x))]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); }
const wobble = (c, x, y0, y1, col, w, amp) => { const n = Math.max(3, Math.round(Math.abs(y1 - y0) / 9)); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= n; i++) { const p = [x + (i && i < n ? (i % 2 ? amp : -amp) : 0), y0 + (y1 - y0) * i / n]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); };

/* ───────── ch4: water and cement ───────── */
(() => {
  const cv1 = $('#c4Cv1'), cv2 = $('#c4Cv2'); if (!cv1) return; let R = null;
  function sync() {
    const w = num('c4W'), ask = num('c4M') / 100; R = M.paste(w, ask); const pc = v => u('pct', fmt(100 * v));
    put('#c4Wo', fmt(w, 2)); put('#c4Mo', pc(ask)); put('#c4Ce', pc(R.cement)); put('#c4Ge', pc(R.gel)); put('#c4Ca', pc(R.cap)); put('#c4S', pc(R.S));
    const k = R.capped ? 'full' : R.m < 0.02 ? 'start' : R.X > 0.995 ? 'exact' : w > M.WCONT ? 'open' : R.m >= M.mMax(w) - 1e-9 ? 'done' : 'mid';
    putHTML('#c4Say', t('ch4.say.' + k, { m: fmt(100 * R.m), c: fmt(100 * R.cap), s: fmt(100 * R.S), l: fmt(100 * R.cement) }));
  }
  const S = reg([cv1, cv2], { draw() {
    { const { c, w, h } = fit(cv1), q = Math.min((w - 12) / M.GX, (h - 12) / M.GY), x0 = (w - q * M.GX) / 2, y0 = (h - q * M.GY) / 2, a = M.cells(R), col = [G.cement, G.gel, G.cap];
      for (let i = 0; i < a.length; i++) { c.fillStyle = col[a[i]]; c.fillRect(x0 + (i % M.GX) * q, y0 + Math.floor(i / M.GX) * q, q + 0.4, q + 0.4); } }
    { const { c, w, h } = fit(cv2), B = { l: 40, r: w - 14, t: 28, b: h - 40 }, X = v => B.l + (B.r - B.l) * (v - 0.25) / 0.55, Y = v => B.b - (B.b - B.t) * v, ask = num('c4M') / 100, W = num('c4W');
      for (const v of [0.3, 0.4, 0.5, 0.6, 0.7, 0.8]) { seg2(c, [X(v), B.t], [X(v), B.b], C.grid, 1); label(c, fmt(v, 1), X(v), B.b + 12, C.mute, v === 0.8 ? 'right' : 'center'); }
      for (const v of [0, 0.5, 1]) { seg2(c, [B.l, Y(v)], [B.r, Y(v)], C.grid, 1); label(c, fmt(100 * v) + '%', B.l - 5, Y(v), C.mute, 'right'); }
      label(c, t('ch4.cv.y'), 8, 12, C.mute); label(c, t('ch4.cv.x'), B.r, h - 10, C.mute, 'right');
      curveLine(c, v => M.paste(v, 1).S, 0.25, 0.8, X, Y, C.dim, 2, 200); curveLine(c, v => M.paste(v, ask).S, 0.25, 0.8, X, Y, C.green, 2.4, 200); disc(c, [X(W), Y(R.S)], 6, C.red); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4W', 'c4M'], go); langHooks.push(sync); sync();
})();

/* ───────── ch5: heat and strength ───────── */
(() => {
  const cv1 = $('#c5Cv1'), cv2 = $('#c5Cv2'); if (!cv1) return; let R = null, key = null; const ref = M.hydrate(23, 999);
  const wetName = v => (v === 999 ? t('ch5.wet.always') : v === 0 ? t('ch5.wet.never') : t(v === 1 ? 'ch5.wet.one' : 'ch5.wet.n', { n: v }));
  function sync() {
    const T = num('c5T'), wet = M.WETS[num('c5W')], k = T + '|' + wet; if (k !== key) { key = k; R = M.hydrate(T, wet); }
    const s = d => R.S[M.at(R, d)] / M.REF28, p = v => u('pct', fmt(100 * v));
    put('#c5To', u('deg', fmt(T))); put('#c5Wo', wetName(wet)); put('#c5H', u('jg', fmt(R.m[M.at(R, 28)] * M.HYD.H))); put('#c5M', p(R.m[M.at(R, 28)])); put('#c5A', p(s(28))); put('#c5B', p(s(180)));
    putHTML('#c5Say', t('ch5.say.' + (wet === 999 ? (T < 23 ? 'cold' : T > 23 ? 'hot' : 'ref') : s(180) < 0.95 ? 'stop' : 'near'), { s: fmt(100 * s(28)), e: fmt(100 * s(180)), m: fmt(100 * R.m[M.at(R, 180)]), one: fmt(100 * s(1)), x: fmt(M.speed(T), 1) }));
  }
  const S = reg([cv1, cv2], { draw() {
    { const { c, w, h } = fit(cv1), B = { l: 34, r: w - 12, t: 28, b: h - 40 }, top = 8, H = 48, X = v => B.l + (B.r - B.l) * v / H, Y = v => B.b - (B.b - B.t) * Math.min(1, v / top);
      for (const v of [0, 12, 24, 36, 48]) { seg2(c, [X(v), B.t], [X(v), B.b], C.grid, 1); label(c, String(v), X(v), B.b + 12, C.mute, v === 48 ? 'right' : 'center'); }
      for (const v of [0, 4, 8]) { seg2(c, [B.l, Y(v)], [B.r, Y(v)], C.grid, 1); label(c, String(v), B.l - 5, Y(v), C.mute, 'right'); }
      label(c, t('ch5.cv.hy'), 8, 12, C.mute); label(c, t('ch5.cv.hx'), B.r, h - 10, C.mute, 'right');
      for (const [q, col, wd] of [[ref, C.dim, 2], [R, C.red, 2.4]]) { c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); for (let i = 0; i < H / q.dt; i++) { const p = [X((i + 0.5) * q.dt), Y(q.rate[i])]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); } }
    { const { c, w, h } = fit(cv2), B = { l: 44, r: w - 12, t: 28, b: h - 40 }, top = 1.4, X = v => B.l + (B.r - B.l) * Math.sqrt(v / 180), Y = v => B.b - (B.b - B.t) * v / top;
      for (const v of [3, 7, 14, 28, 90, 180]) { seg2(c, [X(v), B.t], [X(v), B.b], C.grid, 1); label(c, String(v), X(v), B.b + 12, C.mute, v === 180 ? 'right' : 'center'); }
      for (const v of [0, 0.5, 1]) { seg2(c, [B.l, Y(v)], [B.r, Y(v)], C.grid, 1); label(c, fmt(100 * v) + '%', B.l - 5, Y(v), C.mute, 'right'); }
      label(c, t('ch5.cv.sy'), 8, 12, C.mute); label(c, t('ch5.cv.sx'), B.r, h - 10, C.mute, 'right');
      for (const [q, col, wd] of [[ref, C.dim, 2], [R, C.green, 2.4]]) { c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); for (let i = 0; i < q.t.length; i += i < 400 ? 4 : 24) { const p = [X(q.t[i]), Y(q.S[i] / M.REF28)]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); }
      if (num('c5T') === 23) for (const [d, v] of M.PRICE[M.WETS[num('c5W')]] || []) { const p = [X(d), Y(v / M.PRICE28)]; disc(c, p, 5, C.gold); disc(c, p, 2.2, '#0f1219'); } }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5T', 'c5W'], go); langHooks.push(sync); sync();
})();

/* ───────── ch6: a beam ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; let R = null;
  const broken = s => s === 'snap' || s === 'thin' || s === 'over';
  function sync() {
    const P = num('c6P'), k = radio('c6s'), pc = v => u('pct', fmt(100 * v)); R = Object.assign(M.atLoad(P, k), { kind: k }); const lim = M.loadFor(R.As && !R.weak ? R.Mu : R.Mcr) / M.FIRST, dead = broken(R.state);
    put('#c6Po', u('times', fmt(P, 1))); put('#c6C', R.state === 'whole' ? pc(R.fct / M.BEAM.fr) : t('ch6.word.gone')); put('#c6S', !R.As ? t('ch6.word.none') : dead ? t('ch6.word.broken') : pc(R.fs / M.BEAM.fy));
    put('#c6Z', dead ? t('ch6.word.broken') : R.xc == null ? t('ch6.word.nocrack') : pc(1 - 2 * R.xc / M.BEAM.L)); put('#c6F', u('times', fmt(lim, 1)));
    putHTML('#c6Say', t('ch6.say.' + R.state, { l: fmt(lim, 1), s: fmt(100 * R.fs / M.BEAM.fy) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = Math.max(18, w * 0.06), x1 = w - x0, L = x1 - x0, dead = broken(R.state), th = Math.min(74, L * 0.17), y0 = Math.max(64, h / 2 - th / 2 - 4), X = q => x0 + L * q;
    const drop = dead ? 34 : R.state === 'yield' ? 26 : Math.min(18, M.sag(R.P, R.kind) * 2.2), off = q => (dead ? drop * (1 - Math.abs(2 * q - 1)) : drop * (1 - Math.pow(2 * q - 1, 2)));
    const y = q => y0 + off(q), gap = dead && !R.As ? 0.006 : 0;
    const part = (a, b) => { c.beginPath(); for (let i = 0; i <= 30; i++) { const q = a + (b - a) * i / 30; i ? c.lineTo(X(q), y(q)) : c.moveTo(X(q), y(q)); } for (let i = 30; i >= 0; i--) { const q = a + (b - a) * i / 30; c.lineTo(X(q), y(q) + th); } c.closePath(); c.fillStyle = G.conc; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 1; c.stroke(); };
    if (dead) { part(0, 0.5 - gap); part(0.5 + gap, 1); } else part(0, 1);
    for (const q of [0.012, 0.988]) { c.fillStyle = C.mute; c.beginPath(); c.moveTo(X(q), y(q) + th + 1); c.lineTo(X(q) - 9, y(q) + th + 17); c.lineTo(X(q) + 9, y(q) + th + 17); c.fill(); }
    if (R.As && !(dead && R.weak)) { c.strokeStyle = C.gold; c.lineWidth = Math.max(2, M.STEEL[R.kind].dia / 4); c.beginPath(); for (let i = 0; i <= 40; i++) { const q = 0.015 + 0.97 * i / 40; i ? c.lineTo(X(q), y(q) + th * 0.867) : c.moveTo(X(q), y(q) + th * 0.867); } c.stroke(); }
    else if (R.As) for (const [a, b] of [[0.015, 0.47], [0.53, 0.985]]) seg2(c, [X(a), y(a) + th * 0.867], [X(b), y(b) + th * 0.867], C.gold, 2);
    if (dead) wobble(c, X(0.5), y(0.5) + (R.state === 'over' ? th * 0.2 : 2), y(0.5) + th, C.red, 3, 3);
    if (R.xc != null && !(dead && (!R.As || R.weak))) { const a = R.xc / M.BEAM.L, n = 1 + 2 * Math.floor((0.5 - a) / 0.05); for (let i = 0; i < n; i++) { const q = 0.5 + (i - (n - 1) / 2) * 0.05; if (dead && Math.abs(q - 0.5) < 0.01) continue; const grow = 0.35 + 0.35 * Math.min(1, (0.5 - Math.abs(q - 0.5) - a) / 0.2); wobble(c, X(q), y(q) + th, y(q) + th * (1 - grow), C.red, 1.6, 1.8); } }
    const yt = y(0.5) - 6; if (R.P > 0) { const len = 14 + 26 * R.P / 90; seg2(c, [X(0.5), yt - len], [X(0.5), yt - 7], C.ink, 3); c.fillStyle = C.ink; c.beginPath(); c.moveTo(X(0.5), yt); c.lineTo(X(0.5) - 6, yt - 9); c.lineTo(X(0.5) + 6, yt - 9); c.fill(); }
    tag(c, w, t('ch6.cv.top'), X(0.02), y0 - 14, C.cyan); tag(c, w, t('ch6.cv.bot'), X(0.5), Math.min(h - 12, y0 + th + drop + 26), C.gold, 'center');
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6P'], go); onRadio('c6s', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: shrinkage and cuts ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; let R = null;
  function sync() {
    const e = num('c7E'), n = num('c7C'); R = Object.assign(M.shrink(e, n), { e, n });
    put('#c7Eo', u('mil', fmt(e))); put('#c7Co', fmt(n)); put('#c7F', u('mpa', fmt(R.free, 1))); put('#c7M', u('mpa', fmt(R.max, 1))); put('#c7W', fmt(R.wild.length)); put('#c7N', fmt(R.panels.length));
    putHTML('#c7Say', t('ch7.say.' + (R.wild.length ? (n ? 'some' : 'wild') : n ? 'held' : 'none'), { w: fmt(R.wild.length), n: fmt(n), x: fmt(R.max, 1), f: fmt(R.free, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 40, x1 = w - 14, X = v => x0 + (x1 - x0) * v / M.SLAB.L, ys = 26, th = 46;
    c.fillStyle = G.conc; c.fillRect(X(0), ys, x1 - x0, th); c.fillStyle = C.soil; c.fillRect(X(0), ys + th, x1 - x0, 9);
    for (const q of R.cuts) { c.fillStyle = '#0f1219'; c.fillRect(X(q) - 1.5, ys, 3, th * 0.3); seg2(c, [X(q), ys + th * 0.3], [X(q), ys + th], C.cyan, 1.8); }
    for (const q of R.wild) wobble(c, X(q), ys, ys + th, C.red, 2.4, 3);
    label(c, t('ch7.cv.top'), 8, 11, C.mute);
    const B = { t: ys + th + 40, b: h - 14 }, Y = v => B.b - (B.b - B.t) * v / 4;
    label(c, t('ch7.cv.y'), 8, B.t - 16, C.mute);
    for (const v of [0, 1, 2, 3, 4]) { seg2(c, [x0, Y(v)], [x1, Y(v)], v === 3 ? C.red : C.grid, v === 3 ? 1.4 : 1, v === 3 ? [5, 4] : null); label(c, String(v), x0 - 6, Y(v), v === 3 ? C.red : C.mute, 'right'); }
    for (const p of R.panels) { const m = (p.a + p.b) / 2, len = p.b - p.a; curveLine(c, v => M.pull(R.e, len, v - m), p.a, p.b, X, Y, C.gold, 2.4, 60); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7E', 'c7C'], go); langHooks.push(sync); sync();
})();

/* ───────── ch8: carbonation ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; let R = null;
  function sync() {
    const p = radio('c8p'), y = num('c8Y'), d = num('c8C'), k = M.CARB[p], q = M.reached(p, d, y); R = { p, y, d, k, q }; const mm = v => fmt(v, 0), D = f => M.depth(f, y);
    put('#c8Yo', u('yr', fmt(y))); put('#c8Co', u('mm', fmt(d))); put('#c8D', u('mm', mm(D(k.k)))); put('#c8B', t('ch8.word.band', { a: mm(D(k.k - k.sd)), b: mm(D(k.k + k.sd)) })); put('#c8Q', u('pct', fmt(100 * q)));
    putHTML('#c8Say', t('ch8.say.' + (y === 0 ? 'zero' : q < 0.05 ? 'few' : q < 0.5 ? 'part' : 'most'), { d: mm(D(k.k)), c: fmt(d), q: fmt(100 * q), y: fmt(y) }) + (y > M.TESTED ? (effLang() === 'zh' ? '' : ' ') + t('ch8.word.ext') : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), B = { l: 36, r: w - 14, t: 30, b: h - 38 }, X = v => B.l + (B.r - B.l) * v / 100, Y = v => B.t + (B.b - B.t) * v / 60, k = R.k;
    for (const v of [0, 25, 50, 75, 100]) { seg2(c, [X(v), B.t], [X(v), B.b], C.grid, 1); label(c, String(v), X(v), B.b + 12, C.mute, v === 100 ? 'right' : 'center'); }
    for (const v of [0, 20, 40, 60]) { seg2(c, [B.l, Y(v)], [B.r, Y(v)], C.grid, 1); label(c, String(v), B.l - 6, Y(v), C.mute, 'right'); }
    c.fillStyle = 'rgba(240,122,109,.2)'; c.beginPath(); for (let i = 0; i <= 100; i++) { const p = [X(i), Y(M.depth(k.k - k.sd, i))]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } for (let i = 100; i >= 0; i--) c.lineTo(X(i), Y(M.depth(k.k + k.sd, i))); c.fill();
    curveLine(c, v => M.depth(k.k, v), 0, M.TESTED, X, Y, C.red, 3.2, 30); c.setLineDash([6, 5]); curveLine(c, v => M.depth(k.k, v), M.TESTED, 100, X, Y, C.red, 2.2); c.setLineDash([]); seg2(c, [X(M.TESTED), B.t], [X(M.TESTED), B.b], C.red, 1); seg2(c, [B.l, Y(R.d)], [B.r, Y(R.d)], C.gold, 5); seg2(c, [X(R.y), B.t], [X(R.y), B.b], C.mute, 1.2, [4, 4]); disc(c, [X(R.y), Y(M.depth(k.k, R.y))], 6, C.red);
    tag(c, w, t('ch8.cv.ext'), X(M.TESTED) + 8, Y(0) + 11, C.red); label(c, t('ch8.cv.y'), 8, 12, C.mute); label(c, t('ch8.cv.x'), B.r, h - 10, C.mute, 'right'); tag(c, w, t('ch8.cv.bar'), B.r - 4, Y(R.d) + (R.d > 50 ? -13 : 14), C.gold, 'right');
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8Y', 'c8C'], go); onRadio('c8p', go); langHooks.push(sync); sync();
})();

/* ───────── ch10: carbon ledger ───────── */
(() => {
  const cv = $('#c10Cv'); if (!cv) return; let R = null;
  function sync() {
    const k = num('c10K') / 100, f = radio('c10f'), q = num('c10C') / 100; R = Object.assign(M.ledger(k, f, q), { q }); const kg = v => u('kg', fmt(v));
    put('#c10Ko', u('pct', fmt(100 * k))); put('#c10Co', u('pct', fmt(100 * q))); put('#c10S', kg(R.stone)); put('#c10F', kg(R.fire)); put('#c10X', kg(R.caught)); put('#c10O', kg(R.out));
    putHTML('#c10Say', t('ch10.say.' + (q > 0 ? 'catch' : f === 'none' ? 'nofire' : k < 0.75 ? 'less' : 'plain'), { a: fmt(R.all), o: fmt(R.out), s: fmt(100 * R.stone / R.all), k: fmt(R.stone), c: fmt(R.caught) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 12, x1 = w - 12, X = v => x0 + (x1 - x0) * v / 800, y = 40, H = Math.min(54, h - 104);
    for (const v of [0, 200, 400, 600, 800]) { seg2(c, [X(v), y - 8], [X(v), y + H + 14], C.grid, 1); label(c, String(v), X(v), y + H + 26, C.mute, v === 0 ? 'left' : v === 800 ? 'right' : 'center'); }
    const s = R.stone * (1 - R.q), f = R.fire * (1 - R.q); c.fillStyle = C.red; c.fillRect(X(0), y, X(s) - X(0), H); c.fillStyle = C.gold; c.fillRect(X(s), y, X(f) - X(0), H);
    if (R.caught > 0) { c.strokeStyle = C.green; c.lineWidth = 1.6; c.setLineDash([5, 4]); c.strokeRect(X(s + f), y + 1, X(R.caught) - X(0), H - 2); c.setLineDash([]); }
    label(c, t('ch10.cv.stone'), x0, 14, C.red); label(c, t('ch10.cv.fire'), x1, 14, C.gold, 'right'); label(c, t('ch10.cv.x'), x1, h - 12, C.mute, 'right');
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c10K', 'c10C'], go); onRadio('c10f', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
