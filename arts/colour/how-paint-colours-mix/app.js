/* How paint colours mix: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PaintModels;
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
const pctS = x => u('pct', (x > 0 && x < 0.1 ? fmt(x, 2) : x < 10 ? fmt(x, 1) : fmt(x, 0)).replace(/\.0$/, ''));
/* a paint's name inside an English sentence: small first letter, except Prussian blue */
const mid = s => (effLang() === 'en' && !/^Prussian/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const on = id => document.getElementById(id).checked;
const val = id => document.getElementById(id).value;
const onSel = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const name = p => t('p.' + p), word = c => t('w.' + M.word(c));
const L0 = c => fmt(c.L, 0), C0 = c => fmt(c.C, 0), d1 = x => fmt(x, x < 10 ? 1 : 0);
const recipeText = mix => Object.entries(mix).sort((a, b) => b[1] - a[1]).map(([p, v], i) => `${i ? mid(name(p)) : name(p)} ${pctS(100 * v)}`).join(t('sep'));
/* a labelled swatch: the words matter as much as the colour */
function swatch(c, x, y, w, h, fill, lines) {
  c.fillStyle = fill; c.fillRect(x, y, w, h); c.strokeStyle = C.mute; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  c.font = FONT; c.textAlign = 'left'; lines.flatMap((s, i) => (i && /[ -]/.test(s) && c.measureText(s).width > w + 4 ? s.replace('-', '- ').split(' ') : [s])).forEach((s, i) => { c.fillStyle = i ? C.mute : C.ink; let q = s; while (q.length > 3 && c.measureText(q).width > w + 4) q = q.slice(0, -2) + '…'; c.fillText(q, x, y + h + 12 + 16 * i); });
}
/* reflectance curves on one plot */
function curves(c, box, list, dots) {
  const f = { L: box[0], R: box[1], T: box[2], B: box[3], x0: 400, x1: 700, y0: 0, y1: 1 };
  f.X = x => f.L + (f.R - f.L) * (x - 400) / 300; f.Y = y => f.B - (f.B - f.T) * y;
  grid(c, f, [400, 500, 600, 700], [0, 0.25, 0.5, 0.75, 1], String, y => fmt(100 * y)); axes(c, f, t('cv.nm'), t('cv.refl'));
  for (const [R, col, dash, w] of list) path(c, R.map((r, i) => [f.X(M.WL[i]), f.Y(r)]), col, w || 2.4, dash);
  for (const [R, col] of dots || []) for (let i = 0; i < R.length; i += 2) { c.fillStyle = C.bg; c.strokeStyle = col; c.lineWidth = 1.4; c.beginPath(); c.arc(f.X(M.WL[i]), f.Y(R[i]), 3, 0, 7); c.fill(); c.stroke(); }
}
function keyRows(c, x0, x1, y, items) { /* legend with dashes, so no line is told by its colour alone */
  let x = x0; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, dash] of items) { const w = c.measureText(label).width + 44; if (x + w > x1 && x > x0) { x = x0; y += 18; } path(c, [[x, y], [x + 24, y]], col, 2.4, dash); c.fillStyle = C.mute; c.fillText(label, x + 29, y); x += w; }
  return y + 18;
}
const DASH = [7, 5], DOT = [2, 4];
/* ultramarine near its pure state is far from its measured film: say so beside every swatch that shows it */
const ULTRA = 'UltramarineBlue', ultraFilm = window.PAINT_DATA.films.find(f => f.mix[ULTRA] && Object.keys(f.mix).length === 1);
const gap = () => (effLang() === 'zh' ? '' : ' ');
const ultraNote = show => (show ? gap() + t('ultra', { n: fmt(M.dE(M.lab(M.film({ [ULTRA]: 1 }, 100, 'white')), M.lab(ultraFilm.ow))) }) : '');

/* ───────── ch1: mix two or three paints ───────── */
(() => {
  const cv = $('#c1Cv'), bend = x => 100 * Math.pow(x / 100, 2.5);
  const read = () => {
    const A = val('c1A'), B = val('c1B'), X = val('c1C'), b = bend(num('c1S')) / 100, x = num('c1T') / 100, m = {};
    for (const [p, w] of [[A, (1 - b) * (1 - x)], [B, b * (1 - x)], [X, x]]) if (w > 0) m[p] = (m[p] || 0) + w;
    const R = M.thick(m), D = M.dots(m), col = Object.keys(m).filter(p => p !== 'ZincWhite' && p !== 'BoneBlack');
    return { A, B, X, b, x, m, R, D, r: M.col(R), d: M.col(D), kind: Object.keys(m).length === 1 ? 'one' : col.length > 1 || Object.keys(m).length > 2 ? 'pred' : 'grey' };
  };
  function sync() {
    const o = read(); put('#c1So', pctS(100 * o.b)); put('#c1To', pctS(100 * o.x));
    put('#c1M', word(o.r)); put('#c1D', word(o.d)); put('#c1L', `${L0(o.r)} / ${L0(o.d)}`); put('#c1K', t('ch1.kind.' + (o.kind === 'one' && o.m.BoneBlack ? 'fit' : o.kind))); /* no film of pure bone black exists */
    putHTML('#c1Say', t('ch1.say.' + o.kind, { m: recipeText(o.m), w: word(o.r), l: L0(o.r), v: word(o.d), k: L0(o.d), p: mid(name(Object.keys(o.m)[0])) }) + ultraNote(o.A === ULTRA || o.B === ULTRA || o.m[ULTRA] > 0.2));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), n = 4, g = 10, sw = (w - 28 - g * (n - 1)) / n;
    [[M.thick({ [o.A]: 1 }), t('ch1.cv.a')], [M.thick({ [o.B]: 1 }), t('ch1.cv.b')], [o.R, t('ch1.cv.mix')], [o.D, t('ch1.cv.dots')]].forEach(([R, s], i) => swatch(c, 14 + i * (sw + g), 10, sw, 54, M.paint(R), [s, word(M.col(R))]));
    const y = keyRows(c, 14, w - 10, w < 420 ? 130 : 114, [[C.gold, t('ch1.cv.a'), DASH], [C.cyan, t('ch1.cv.b'), DOT], [C.ink, t('ch1.cv.mix')], [C.violet, t('ch1.cv.dots'), [10, 4, 2, 4]]]);
    curves(c, [44, w - 14, y + 18, h - 42], [[M.thick({ [o.A]: 1 }), C.gold, DASH], [M.thick({ [o.B]: 1 }), C.cyan, DOT], [o.D, C.violet, [10, 4, 2, 4], 1.8], [o.R, C.ink, null, 3]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c1S', 'c1T'], go); onSel(['c1A', 'c1B', 'c1C'], go); langHooks.push(sync); sync();
})();

/* ───────── ch3: find a recipe ───────── */
(() => {
  const cv = $('#c3Cv'), RED = ['Vermillion', 'Cochineal', 'Minium'], memo = {};
  const read = () => { const k = radio('c3t'), n = num('c3N'), r = on('c3R'), id = [k, n, r].join(); if (!memo[id]) { const T = M.thick(M.TARGET[k]); memo[id] = { T, ...M.recipe(T, n, M.IDS.filter(p => !r || !RED.includes(p))) }; } return { k, n, r, o: memo[id] }; };
  function sync() {
    const { k, n, r, o } = read(), kind = o.miss < 1 ? 'hit' : o.miss < 5 ? 'near' : 'far', used = Object.keys(o.mix).length;
    put('#c3No', fmt(n)); put('#c3X', recipeText(o.mix)); put('#c3E', fmt(o.miss, 1)); put('#c3P', fmt(o.lamp, 1));
    putHTML('#c3Say', t('ch3.say.' + kind, { t: t('w.' + k), n: fmt(n), u: fmt(used), e: fmt(o.miss, 1), w: word(M.col(o.R)), s: t(r ? 'ch3.nored' : 'ch3.all') }) + ultraNote(o.mix[ULTRA] > 0.2));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o } = read(), sw = (w - 28) / 2;
    [[o.T, t('ch3.cv.target')], [o.R, t('ch3.cv.found')]].forEach(([R, s], i) => swatch(c, 14 + i * sw, 10, sw, 74, M.paint(R), [s, word(M.col(R)) + ' · ' + L0(M.col(R))]));
    const y = keyRows(c, 14, w - 10, 134, [[C.gold, t('ch3.cv.target')], [C.ink, t('ch3.cv.found'), DASH]]);
    curves(c, [44, w - 14, y + 18, h - 42], [[o.T, C.gold, null, 4], [o.R, C.ink, DASH, 2]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3N'], go); onSel(['c3R'], go); onRadio('c3t', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: one spot, any surround ───────── */
(() => {
  const cv = $('#c4Cv');
  function sync() {
    const g = num('c4G'), o = M.spot(g / 100);
    put('#c4Go', pctS(g)); put('#c4Y', pctS(100 * o.Y)); put('#c4L', L0(o.c)); put('#c4C', C0(o.c)); put('#c4W', t('ch4.w.' + o.seen));
    putHTML('#c4Say', t('ch4.say.' + o.seen, { g: pctS(g), l: L0(o.c), y: pctS(100 * o.Y) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = M.spot(num('c4G') / 100); c.fillStyle = M.css(o.ring); c.fillRect(0, 0, w, h);
    c.fillStyle = M.css(o.spot); c.beginPath(); c.arc(w / 2, h / 2, Math.min(w, h) * 0.24, 0, 7); c.fill();
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4G'], go); langHooks.push(sync); sync();
})();

/* ───────── ch6: a little colour in a lot of white ───────── */
(() => {
  const cv = $('#c6Cv'), parts = x => Math.pow(10, x), film = (p, q) => M.film({ [p]: q, ZincWhite: 100 - q }, 100, 'white');
  const avg = (p, q) => { const a = M.film({ [p]: 1 }, 100, 'white'), b = M.film({ ZincWhite: 1 }, 100, 'white'); return a.map((v, i) => (v * q + b[i] * (100 - q)) / 100); };
  function sync() {
    const p = val('c6P'), q = parts(num('c6X')), a = M.col(film(p, q)), b = M.col(avg(p, q)), need = M.partsTo(p, 70);
    put('#c6Xo', pctS(q)); put('#c6L', L0(a)); put('#c6C', word(a)); put('#c6A', L0(b)); put('#c6Q', need == null ? t('never') : pctS(need));
    putHTML('#c6Say', t('ch6.say.' + (b.L - a.L < 1 ? 'same' : 'more'), { p: name(p), q: pctS(q), l: L0(a), w: word(a), a: L0(b) }) + ultraNote(p === ULTRA && q > 20));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = val('c6P'), x = num('c6X'); const n = 5, g = 8, sw = (w - 28 - g * (n - 1)) / n;
    [0.1, 0.5, 2, 10, 50].forEach((q, i) => swatch(c, 14 + i * (sw + g), 10, sw, 34, M.paint(film(p, q)), [pctS(q), L0(M.col(film(p, q)))]));
    const y = keyRows(c, 14, w - 10, 94, [[C.gold, t('ch6.cv.model')], [C.mute, t('ch6.cv.avg'), DASH]]);
    c.font = FONT; const lab = [[1, t('ch6.cv.used')], [0, t('ch6.cv.held')]]; let xx = 20, yy = y;
    for (const [full, s] of lab) { const ww = c.measureText(s).width + 34; if (xx + ww > w - 6 && xx > 20) { xx = 20; yy += 18; } c.strokeStyle = C.ink; c.fillStyle = full ? C.ink : C.bg; c.lineWidth = 2; c.beginPath(); c.arc(xx, yy, 5, 0, 7); c.fill(); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(s, xx + 12, yy); xx += ww; }
    const f = frame(w, h, [yy + 40, 18, 42, 44], -1.3, 2, 20, 100);
    grid(c, f, [-1, 0, 1, 2], [20, 40, 60, 80, 100], v => pctS(Math.pow(10, v))); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    const A = [], B = []; for (let i = 0; i <= 60; i++) { const v = -1.3 + 3.3 * i / 60, q = Math.min(100, parts(v)); A.push([f.X(v), f.Y(M.col(film(p, q)).L)]); B.push([f.X(v), f.Y(M.col(avg(p, q)).L)]); }
    path(c, B, C.mute, 1.8, DASH); path(c, A, C.gold, 2.8); path(c, [[f.X(x), f.T], [f.X(x), f.B]], C.mute, 1.2, [4, 4]);
    for (const m of window.PAINT_DATA.films) if (m.mix[p]) { const q = 100 * m.mix[p] / (m.mix[p] + (m.mix.ZincWhite || 0)); c.strokeStyle = C.ink; c.fillStyle = m.held ? C.bg : C.ink; c.lineWidth = 2; c.beginPath(); c.arc(f.X(Math.log10(q)), f.Y(M.col(m.ow).L), 5, 0, 7); c.fill(); c.stroke(); }
    dot(c, f.X(x), f.Y(M.col(film(p, parts(x))).L), C.gold);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6X'], go); onSel(['c6P'], go); langHooks.push(sync); sync();
})();

/* ───────── ch8: how far three paints reach ───────── */
(() => {
  const cv = $('#c8Cv'), memo = {}, OLD = ['Vermillion', 'ChromeYellow', 'UltramarineBlue'];
  const get = (ids, w) => { const k = ids.join() + w; return memo[k] || (memo[k] = M.outline(window.PAINT_REACH[[...ids, w ? 1 : 0].join()])); };
  const best = (r, a, b) => { let v = 0; for (let h = a + 2.5; h < b; h += 5) v = Math.max(v, r.at(h)); return v; };
  const read = () => { const ids = [radio('c8r'), radio('c8y'), radio('c8b')], w = on('c8w'); return { ids, w, now: get(ids, w), old: get(OLD, w), same: ids.join() === OLD.join() }; };
  function sync() {
    const o = read(), k = o.now.area / o.old.area, G = best(o.now, 120, 170), P = best(o.now, 320, 345), O = best(o.now, 50, 72);
    put('#c8A', pctS(100 * k)); put('#c8G', fmt(G)); put('#c8P', fmt(P)); put('#c8O', fmt(O));
    putHTML('#c8Say', t('ch8.say.' + (o.same ? 'same' : k > 1.02 ? 'more' : k < 0.98 ? 'less' : 'even'), { a: pctS(100 * k), g: fmt(G), h: fmt(best(o.old, 120, 170)), p: fmt(P), q: fmt(best(o.old, 320, 345)), v: fmt(best(o.now, 290, 320)), b: fmt(best(o.old, 290, 320)) }) + gap() + t(o.w ? 'ch8.white' : 'ch8.nowhite') + ultraNote(o.ids.includes(ULTRA)));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), y0 = keyRows(c, 14, w - 10, 14, [[C.gold, t('ch8.cv.now')], [C.mute, t('ch8.cv.old'), DASH]]) + 12, r = Math.min((h - y0 - 24) / 2, w / 2 - 14), cx = w / 2, cy = y0 + r + 4, k = r / 92;
    const at = (a, b) => [cx + k * a, cy - k * b], poly = R => { const p = []; R.r.forEach((v, i) => { const a = (i + 0.5) * M.BIN * Math.PI / 180; p.push(at(v * Math.cos(a), v * Math.sin(a))); }); p.push(p[0]); return p; };
    c.strokeStyle = C.grid; c.lineWidth = 1; for (const q of [20, 40, 60, 80]) { c.beginPath(); c.arc(cx, cy, k * q, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(cx - r, cy); c.lineTo(cx + r, cy); c.moveTo(cx, cy - r); c.lineTo(cx, cy + r); c.stroke();
    const P = poly(o.now); c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.fillStyle = 'rgba(233,185,73,.18)'; c.fill(); path(c, P, C.gold, 2.6); path(c, poly(o.old), C.mute, 2, DASH);
    c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.yel'), cx + 6, cy - r + 4); c.fillText(t('ch8.cv.blu'), cx + 6, cy + r - 4); c.textAlign = 'right'; c.fillText(t('ch8.cv.red'), cx + r, cy + 14); c.textAlign = 'left'; c.fillText(t('ch8.cv.grn'), cx - r, cy + 14);
    o.ids.forEach((p, i) => { const q = M.col(M.thick({ [p]: 1 })), [x, y] = at(q.a, q.b); c.fillStyle = M.paint(M.thick({ [p]: 1 })); c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.stroke(); c.fillStyle = q.L > 55 ? '#0c0e13' : '#fff'; c.textAlign = 'center'; c.fillText(String(i + 1), x, y + 0.5); });
  } });
  const go = () => { sync(); S.dirty = true; }; ['c8r', 'c8y', 'c8b'].forEach(k => onRadio(k, go)); onSel(['c8w'], go); langHooks.push(sync); sync();
})();

/* ───────── ch9: a layer over black and white ───────── */
(() => {
  const cv = $('#c9Cv'), um = () => Math.pow(10, num('c9X'));
  const len = x => (x === Infinity ? t('never') : u('um', d1(x)));
  function sync() {
    const p = val('c9P'), x = um(), W = M.col(M.film({ [p]: 1 }, x, 'white')), B = M.col(M.film({ [p]: 1 }, x, 'black')), d = M.contrast({ [p]: 1 }, x), H = M.hides({ [p]: 1 }, 2), f = window.PAINT_DATA.films.find(q => Object.keys(q.mix).length === 1 && q.mix[p]), real = M.dE(M.lab(f.ow), M.lab(f.ob));
    put('#c9M', fmt(real, 1));
    put('#c9Xo', len(x)); put('#c9W', `${word(W)} · ${L0(W)}`); put('#c9B', `${word(B)} · ${L0(B)}`); put('#c9D', fmt(d, 1)); put('#c9H', len(H));
    putHTML('#c9Say', t('ch9.say.' + (d < 2 ? 'hide' : d < 10 ? 'near' : 'thin'), { p: d < 2 ? name(p) : mid(name(p)), x: len(x), d: fmt(d, 1), h: len(H) }) + (d < 2 && real > 4 ? gap() + t('ch9.say.ultra', { n: fmt(real) }) : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = val('c9P'), x = um(), W = M.film({ [p]: 1 }, x, 'white'), B = M.film({ [p]: 1 }, x, 'black'), sw = (w - 28) / 2;
    [['black', B, 'ch9.cv.black'], ['white', W, 'ch9.cv.white']].forEach(([k, R, s], i) => { const X = 14 + i * sw; c.fillStyle = M.paint(M.SUB[k]); c.fillRect(X, 10, sw, 76); c.fillStyle = M.paint(R); c.fillRect(X, 26, sw, 44); c.strokeStyle = C.mute; c.lineWidth = 1; c.strokeRect(X + 0.5, 10.5, sw - 1, 75); c.font = FONT; c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(t(s), X + sw / 2, 100); });
    const m = window.PAINT_DATA.films.find(f => Object.keys(f.mix).length === 1 && f.mix[p]);
    const y = keyRows(c, 14, w - 10, 122, [[C.gold, t('ch9.cv.kw')], [C.cyan, t('ch9.cv.kb'), DASH]]); c.fillStyle = C.mute; c.textAlign = 'left'; c.strokeStyle = C.ink; c.lineWidth = 1.4; c.beginPath(); c.arc(26, y, 3, 0, 7); c.stroke(); c.fillText(t('ch9.cv.dots'), 43, y);
    curves(c, [44, w - 14, y + 40, h - 42], [[W, C.gold, null, 2.8], [B, C.cyan, DASH, 2.4]], [[m.ow, C.gold], [m.ob, C.cyan]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9X'], go); onSel(['c9P'], go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
