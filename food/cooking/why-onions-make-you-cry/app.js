/* Why onions make you cry: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.OnionModels;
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

const pct = (x, d = 0) => u('pct', fmt(x, d));
const wire = (ids, radios, sync, S) => { const go = () => { sync(); S.dirty = true; }; onIn(ids, go); radios.forEach(n => onRadio(n, go)); langHooks.push(sync); sync(); };
/* plots share these margins; the legend may take a second row on a phone */
const plot = (cv, items, x0, x1, y0, y1) => { const { c, w, h } = fit(cv), rows = legend(c, 14, w - 10, 14, items); return { c, w, h, f: frame(w, h, [32 + rows * 18, 18, 42, 46], x0, x1, y0, y1) }; };
const range = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));

const sig = M.sig;

/* ───────── ch2: cells opened by the knife ───────── */
(() => {
  const cv = $('#c2Cv'), cur = () => { const way = Number(radio('c2w')); return { way, size: num('c2Size'), layers: num('c2Lay'), crush: way === 4, r: M.opened({ ways: way, size: num('c2Size'), layers: num('c2Lay'), crush: way === 4 }) }; };
  const P = x => (x > 0.999 ? '100' : sig(x * 100));
  function sync() {
    const d = cur(), p = d.r.share;
    document.getElementById('c2Size').disabled = document.getElementById('c2Lay').disabled = d.crush;
    put('#c2Sizeo', u('mm', d.size)); put('#c2Layo', String(d.layers));
    put('#c2O', u('pct', P(p))); put('#c2K', u('pct', fmt(100 - Number(P(p)), p < 0.1 ? 1 : 0))); put('#c2X', sig(p / M.opened().share));
    putHTML('#c2Say', t('ch2.say.' + d.r.kind, { p: P(p), k: fmt(100 - Number(P(p)), p < 0.1 ? 1 : 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), d = cur(), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch2.cv.open'), 1], [C.dimfill, t('ch2.cv.shut'), 1]]), top = 14 + rows * 18, side = Math.min(h - top - 14, w - 110), x0 = 14, mm = side / 20;
    c.fillStyle = d.crush ? C.gold : C.dimfill; c.fillRect(x0, top, side, side);
    if (!d.crush) {                                                // a 20 mm wide section, to scale; the bright lines are never thinner than one pixel
      c.fillStyle = C.gold; const b = Math.max(1, d.r.w * mm);
      for (let x = d.size; x < 20.01; x += d.size) { const q = Math.min(x * mm, side); c.fillRect(x0 + q - b, top, b, side); if (d.way > 1) c.fillRect(x0, top + q - b, side, b); }
    }
    const bx = x0 + side + 24, bw = 30, bh = side - 18; c.strokeStyle = C.line; c.strokeRect(bx, top, bw, bh); c.fillStyle = C.gold; c.fillRect(bx, top + bh * (1 - d.r.share), bw, bh * d.r.share);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch2.cv.bar'), bx - 8, top + side - 4);
  } });
  wire(['c2Size', 'c2Lay'], ['c2w'], sync, S);
})();

/* ───────── ch4: how high a droplet flies ───────── */
(() => {
  const cv = $('#c4Cv'), cur = () => { const i = num('c4Dia'), um = M.SIZES[i], speed = num('c4Vel'); return { i, um, speed, r: M.toss({ um, speed }) }; };
  const curve = {}, line = v => curve[v] || (curve[v] = M.SIZES.map(um => M.toss({ um, speed: v }).top * 100));
  function sync() {
    const d = cur();
    put('#c4Diao', u('um', d.um)); put('#c4Velo', u('ms', d.speed));
    put('#c4H', u('cm', sig(d.r.top * 100))); put('#c4T', u('s', sig(d.r.time))); put('#c4S', u('cm', sig(d.r.sink * 100)));
    putHTML('#c4Say', t('ch4.say.' + d.r.kind, { h: sig(d.r.top * 100), s: sig(d.r.sink * 100) }));
  }
  const S = reg(cv, { draw() {
    const d = cur(), lg = x => Math.log10(Math.max(x, 0.01)), { c, f } = plot(cv, [[C.gold, t('ch4.cv.now')], [GREY, t('ch4.cv.fast')], [C.green, t('ch4.cv.eye')]], 0, 12, -2, 2.6);
    grid(c, f, [0, 2, 4, 6, 8, 10, 12], [-2, -1, 0, 1, 2], i => String(M.SIZES[i]), e => String(10 ** e)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    path(c, [[f.L, f.Y(lg(M.EYE * 100))], [f.R, f.Y(lg(M.EYE * 100))]], C.green, 1.8);
    path(c, line(40).map((z, i) => [f.X(i), f.Y(lg(z))]), GREY, 1.8, [5, 4]); path(c, line(d.speed).map((z, i) => [f.X(i), f.Y(lg(z))]), C.gold);
    dot(c, f.X(d.i), f.Y(lg(d.r.top * 100)), C.gold);
  } });
  wire(['c4Dia', 'c4Vel'], [], sync, S);
})();

/* ───────── ch6: the draught, seen from above ───────── */
(() => {
  const cv = $('#c6Cv'), cur = () => ({ wind: num('c6Wind'), angle: num('c6Ang'), dist: num('c6Dist'), mix: radio('c6m') });
  const P = x => (x < 0.001 ? '<0.1' : x > 0.995 ? '100' : sig(x * 100));
  function sync() {
    const p = cur(), r = M.plume(p);
    put('#c6Windo', u('ms', fmt(p.wind, 2))); put('#c6Ango', u('deg', p.angle)); put('#c6Disto', u('cm', p.dist));
    put('#c6C', u('pct', P(r.ratio))); put('#c6V', u('pct', r.level < 0.001 ? '<0.1' : sig(r.level * 100)));
    putHTML('#c6Say', t('ch6.say.' + r.kind, { p: r.kind === 'off' ? Math.floor(r.ratio * 100) + 1 : fmt(r.ratio * 100) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = cur(), K = M.MIX[p.mix], a = p.angle * Math.PI / 180, wx = Math.sin(a), wy = Math.cos(a), X = w / 2, Y = h / 2, m = (h / 2 - 16) / 1.02, q = 6;
    for (let x = 0; x < w; x += q) for (let y = 0; y < h; y += q) {
      const dx = (x + q / 2 - X) / m, dy = (y + q / 2 - Y) / m, r = Math.max(0.04, Math.hypot(dx, dy)), v = M.cut(p.wind, r, Math.max(-1, Math.min(1, (dx * wx + dy * wy) / r)), K) * M.REF / r;
      const s = Math.min(1, Math.max(0, (Math.log10(v) + 2) / 3)); if (s > 0) { c.fillStyle = `rgba(99,199,230,${(s * 0.62).toFixed(3)})`; c.fillRect(x, y, q, q); }
    }
    c.fillStyle = '#7a5a34'; c.fillRect(X - 12, Y - 8, 24, 16);
    const yy = Y + p.dist / 100 * m; c.fillStyle = C.gold; c.strokeStyle = C.bg; c.lineWidth = 2; c.beginPath(); c.arc(X, yy, 8, 0, Math.PI * 2); c.fill(); c.stroke();
    const tag = (s, x, y, al, col) => { const n = c.measureText(s).width; c.fillStyle = 'rgba(15,18,25,.82)'; c.fillRect(al === 'left' ? x - 4 : x - n - 4, y - 9, n + 8, 18); c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y); };
    tag(t('ch6.cv.board'), X - 22, Y, 'right', C.ink); tag(t('ch6.cv.you'), X + 18, yy, 'left', C.gold);
    if (p.wind > 0) {
      const cx = 40, cy = 40, L = 22, ex = cx + wx * L, ey = cy + wy * L; path(c, [[cx - wx * L, cy - wy * L], [ex, ey]], C.ink, 3);
      const g = Math.atan2(wy, wx); path(c, [[ex - 10 * Math.cos(g + 0.5), ey - 10 * Math.sin(g + 0.5)], [ex, ey], [ex - 10 * Math.cos(g - 0.5), ey - 10 * Math.sin(g - 0.5)]], C.ink, 3);
      tag(t('ch6.cv.wind'), 76, 16, 'left', C.ink);
    }
  } });
  wire(['c6Wind', 'c6Ang', 'c6Dist'], ['c6m'], sync, S);
})();

/* ───────── ch7: oxygen soaking into mashed fruit ───────── */
(() => {
  const cv = $('#c7Cv'), cur = () => ({ use: num('c7Use'), oxygen: num('c7Oxy'), film: num('c7Film') });
  function sync() {
    const p = cur(), r = M.brown(p);
    put('#c7Useo', u('use', fmt(p.use, 1))); put('#c7Oxyo', u('pct', fmt(p.oxygen, 1))); put('#c7Filmo', u('mm', fmt(p.film, 1)));
    put('#c7D', u('mm', sig(r.depth))); put('#c7B', u('mm', sig(r.bare))); put('#c7F', u('pct', sig(r.flow * 100)));
    putHTML('#c7Say', t('ch7.say.' + r.kind, { d: sig(r.depth), f: fmt(p.film, 1) }));
  }
  const S = reg(cv, { draw() {
    const p = cur(), r = M.brown(p), items = [['#7a4a22', t('ch7.cv.brown'), 1], ['#b9a878', t('ch7.cv.pale'), 1], [C.cyan, t('ch7.cv.o2')]]; if (p.film) items.unshift(['#23435a', t('ch7.cv.water'), 1]);
    const top = p.film || 0.4, { c, f } = plot(cv, items, 0, Math.max(M.O2.sat, r.c0) * 1.08, 5, -top), W = f.R - f.L;
    if (p.film) { c.fillStyle = '#23435a'; c.fillRect(f.L, f.T, W, f.Y(0) - f.T); }
    c.fillStyle = '#b9a878'; c.fillRect(f.L, f.Y(0), W, f.B - f.Y(0));
    grid(c, f, [], [0, 1, 2, 3, 4, 5].filter(y => p.film < 5 || y === 0 || y === 5)); axes(c, f, '', t('ch7.cv.y'));
    c.fillStyle = '#7a4a22'; c.fillRect(f.L, f.Y(0), W, Math.max(2.5, f.Y(Math.min(5, r.depth)) - f.Y(0)));   // never thinner than can be seen
    path(c, range(-top, 5, 300, y => [f.X(r.at(y / 1e3)), f.Y(y)]), C.bg, 5); path(c, range(-top, 5, 300, y => [f.X(r.at(y / 1e3)), f.Y(y)]), C.cyan);
  } });
  wire(['c7Use', 'c7Oxy', 'c7Film'], [], sync, S);
})();

/* ───────── ch8: vitamin C first, then the brown ───────── */
(() => {
  const cv = $('#c8Cv'), cur = () => ({ vitc: num('c8Vit'), enzyme: num('c8Enz') / 100 });
  function sync() {
    const p = cur(), r = M.lag(p);
    put('#c8Vito', u('dose', fmt(p.vitc, 1))); put('#c8Enzo', pct(p.enzyme * 100));
    put('#c8W', u('min', fmt(r.wait))); put('#c8H', u('min', fmt(r.half))); put('#c8N', pct(Math.floor(r.col(60) * 100)));
    putHTML('#c8Say', t('ch8.say.' + r.kind, { w: fmt(r.wait), h: fmt(r.half) }));
  }
  const S = reg(cv, { draw() {
    const p = cur(), r = M.lag(p), z = M.lag(), { c, f } = plot(cv, [[C.gold, t('ch8.cv.now')], [GREY, t('ch8.cv.ref')], [C.cyan, t('ch8.cv.c')]], 0, 180, 0, 100);
    grid(c, f, [0, 30, 60, 90, 120, 150, 180], [0, 25, 50, 75, 100]); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    const line = q => range(0, 180, 180, x => [f.X(x), f.Y(q(x) * 100)]);
    path(c, line(z.col), GREY, 1.8, [4, 4]); if (p.vitc) path(c, line(x => r.left(x) / 5), C.cyan, 2); path(c, line(r.col), C.gold); if (r.half <= 180) dot(c, f.X(r.half), f.Y(50), C.gold);
  } });
  wire(['c8Vit', 'c8Enz'], [], sync, S);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
