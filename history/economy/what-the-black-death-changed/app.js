/* What the Black Death changed: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PlagueModels;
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
function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); let on = false;
  for (const p of pts) { const v = y(p); if (v == null) { on = false; continue; } const xx = f.X(x(p)), yy = f.Y(M.clamp(v, f.y0, f.y1)); on ? c.lineTo(xx, yy) : c.moveTo(xx, yy); on = true; }
  c.stroke(); c.setLineDash([]);
}
const pct = (x, d) => fmt(x * 100, d) + '%';
const MG = [46, 18, 40, 50];
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }

/* ───────── ch2: three routes ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const SET = { lice: [5, 40, 1, 15], rats: [2, 100, 2, 20], lungs: [0.8, 2, 0.05, 1.1] }, keep = { lice: 15, rats: 20, lungs: 1.1 };
  const el = $('#c2X'), route = () => radio('c2route') || 'lice', cache = {};
  const run = () => { const k = route() + ':' + num('c2X'); return cache[k] || (cache[k] = M.town(route(), num('c2X'))); };
  let S;
  function sync() {
    const r = route(), x = num('c2X'), R = run(), grow = R.peak >= R.daily.length - 1, on = r === 'rats' || (r === 'lice' ? M.licePass(x) > 1.05 : x > 1);
    $('#c2Xl').dataset.i18n = 'ch2.ctl.x' + r; put('#c2Xl', t('ch2.ctl.x' + r));
    put('#c2Xo', r === 'lice' ? u('lice', fmt(x)) : r === 'rats' ? fmt(x) : u('r0', fmt(x, 2)));
    const dead = pct(R.dead, R.dead < 0.1 ? 1 : 0);
    put('#c2Dead', dead); put('#c2Peak', !on ? t('u.nospread') : grow ? t('u.growing') : u('day', fmt(R.peak))); put('#c2Top', u('perday', fmt(R.top)));
    putHTML('#c2Say', t('ch2.say.' + r + (!on ? 'No' : grow && r === 'lice' ? 'Grow' : ''), { dead, peak: fmt(R.peak) }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = run(), step = [10, 25, 50, 100, 200, 400, 800, 1200].find(s => s * 1.02 >= R.top) || 1600, f = frame(w, h, MG, 0, 360, 0, step);
    grid(c, f, [0, 120, 240, 360], [0, step / 2, step], String, v => fmt(v, v % 1 ? 1 : 0)); axes(c, f, t('ch2.cv.x'));
    c.fillStyle = C.red; c.globalAlpha = 0.18; c.beginPath(); c.moveTo(f.X(0), f.Y(0)); R.daily.slice(0, 360).forEach((v, i) => c.lineTo(f.X(i + 1), f.Y(v))); c.lineTo(f.X(360), f.Y(0)); c.fill(); c.globalAlpha = 1;
    curve(c, f, R.daily.slice(0, 360).map((v, i) => [i + 1, v]), p => p[0], p => p[1], C.red);
    key(c, f, [[C.red, t('ch2.cv.y')]]);
  } });
  onRadio('c2route', () => { const [a, b, s] = SET[route()]; el.min = a; el.max = b; el.step = s; el.value = keep[route()]; sync(); });
  onIn(['c2X'], () => { keep[route()] = num('c2X'); sync(); }); langHooks.push(sync); sync();
})();

/* ───────── ch3: network of towns ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const NORTH = ['vienna', 'strasbourg', 'bergen', 'cologne', 'lubeck', 'stockholm', 'moscow'];
  const run = () => M.spread({ land: num('c3L'), sea: num('c3W'), ships: $('#c3S').checked });
  let S;
  function sync() {
    const R = run(), P = R.p, avg = north => { const a = R.rows.filter(r => r.k !== 'constantinople' && isFinite(r.t) && NORTH.includes(r.k) === north); return a.length ? a.reduce((s, r) => s + Math.abs(r.miss), 0) / a.length : NaN; };
    put('#c3Lo', u('kmd', fmt(P.land, 1))); put('#c3Wo', u('kmd', fmt(P.sea)));
    const of = v => t('u.of', { v: fmt(v), n: R.n });
    put('#c3Hit', of(R.hits)); put('#c3So', u('months', fmt(avg(false), 1))); put('#c3No', u('months', fmt(avg(true), 1))); put('#c3Re', of(R.reached));
    const g = R.at.genoa, base = P.land === 3.5 && P.sea === 10;
    putHTML('#c3Say', t('ch3.say.' + (!base ? 'other' : P.ships ? 'sea' : 'land'), { hit: R.hits, reach: R.reached, n: R.n, genoa: 1347 + Math.floor(g / 12), gm: Math.floor(g % 12) + 1 }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = run(), wide = Math.max(...R.rows.map(r => c.measureText(t('ch3.town.' + r.k)).width)), f = frame(w, h, [34, 14, 26, wide + 16], 0, 84, 0, 1), rowH = (f.B - f.T) / R.rows.length;
    c.strokeStyle = C.grid; c.textAlign = 'center';
    for (let y = 0; y <= 7; y++) { const x = f.X(y * 12); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); if (y % 2 === 0) { c.fillStyle = C.mute; c.fillText(String(1347 + y), x, f.B + 14); } }
    R.rows.forEach((r, i) => { const y = f.T + rowH * (i + 0.5); c.textAlign = 'right'; c.fillStyle = C.ink; c.fillText(t('ch3.town.' + r.k), f.L - 8, y);
      c.fillStyle = C.gold; c.globalAlpha = 0.75; c.fillRect(f.X(r.a), y - 7, Math.max(4, f.X(r.b) - f.X(r.a)), 14); c.globalAlpha = 1;
      if (!isFinite(r.t) || r.t > 84) return; const m = f.X(M.clamp((r.a + r.b) / 2, 0, 84)), x = f.X(r.t);
      if (r.miss) { c.strokeStyle = C.dimfill; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(m, y); c.stroke(); c.lineWidth = 1; }
      c.fillStyle = C.cyan; c.beginPath(); c.arc(x, y, 3.8, 0, 7); c.fill(); });
    key(c, f, [[C.gold, t('ch3.cv.rec')], [C.cyan, t('ch3.cv.mod')]]);
  } });
  onIn(['c3L', 'c3W'], sync); $('#c3S').addEventListener('change', sync); langHooks.push(sync); sync();
})();

/* ───────── ch4: counting the dead ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const PRE = { mix: [80, 0.5, 0.5, 0.3], clement: [75, 0.5, 0.31, 0.31], bened: [80, 0.5, 0.6, 0.6] };
  // Chinese counts people in units of ten thousand, English in millions
  const zh = () => effLang() === 'zh', mil = (v, d) => (zh() ? String(Math.round(v * 100)) : fmt(v, d));
  const run = () => M.count({ pop: num('c4P'), cover: num('c4C'), rec: num('c4R'), rest: num('c4E') });
  let S;
  function sync() {
    const R = run(), P = R.p, same = Math.abs(R.naive - R.dead) < 0.05;
    put('#c4Po', u('mil', mil(P.pop))); put('#c4Co', pct(P.cover)); put('#c4Ro', pct(P.rec)); put('#c4Eo', pct(P.rest));
    put('#c4Dead', u('mil', mil(R.dead, 1))); put('#c4Rate', pct(R.rate)); put('#c4Nv', u('mil', mil(R.naive, 1)));
    putHTML('#c4Say', t('ch4.say.' + (same ? 'same' : 'gap'), { dead: mil(R.dead, 1), rate: pct(R.rate), naive: mil(R.naive, 1), gap: mil(Math.abs(R.naive - R.dead), 1) }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = run().p, f = frame(w, h, MG, 0, 90, 0, 1);
    grid(c, f, [0, 30, 60, 90], [0, 0.5, 1], v => mil(v), v => pct(v)); axes(c, f, u('mil', '').trim());
    const box = (a, b, r, col) => { if (b <= a) return; const x = f.X(a), W = f.X(b) - x; c.strokeStyle = col; c.lineWidth = 1.5; c.strokeRect(x + 1, f.Y(1), W - 2, f.Y(0) - f.Y(1)); c.fillStyle = col; c.globalAlpha = 0.55; c.fillRect(x + 1, f.Y(r), W - 2, f.Y(0) - f.Y(r)); c.globalAlpha = 1; };
    const m = P.pop * P.cover; box(0, m, P.rec, C.red); box(m, P.pop, P.rest, C.violet);
    key(c, f, [[C.red, t('ch4.cv.rec')], [C.violet, t('ch4.cv.rest')]]);
  } });
  onRadio('c4set', () => { const v = PRE[radio('c4set')]; ['c4P', 'c4C', 'c4R', 'c4E'].forEach((id, i) => setv(id, v[i])); sync(); });
  onIn(['c4P', 'c4C', 'c4R', 'c4E'], () => { $$('input[name="c4set"]').forEach(e => { e.checked = false; }); sync(); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: land and wages ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const run = () => M.land({ path: radio('c6path') || 'england', phi: num('c6F') });
  let S;
  function sync() {
    const L = run(), a = L.at(1450), real = M.REAL.find(r => r.y === 1455).w, w = u('x', fmt(a.w, 2)), q = (a.w - 1) / (real - 1);
    put('#c6Fo', fmt(L.p.phi, 2)); put('#c6Pop', pct(a.l)); put('#c6W', w); put('#c6Real', u('x', fmt(real, 2))); put('#c6Rent', u('x', fmt(a.rent, 2)));
    putHTML('#c6Say', t('ch6.say.' + L.p.path, { w, real: u('x', fmt(real, 2)), fit: t('ch6.fit.' + (q < 0.85 ? 'low' : q > 1.15 ? 'high' : 'ok')) }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), L = run(), f = frame(w, h, [62, 18, 40, 50], 1300, 1600, 0, 2.5);
    grid(c, f, [1300, 1400, 1500, 1600], [0, 1, 2], String, v => fmt(v) + '×'); axes(c, f);
    curve(c, f, L.pts, p => p.y, p => p.rent, C.red); curve(c, f, L.pts, p => p.y, p => p.w, C.cyan);
    c.fillStyle = C.gold; for (const r of M.REAL) { c.beginPath(); c.arc(f.X(r.y), f.Y(r.w), 3.4, 0, 7); c.fill(); }
    key(c, f, [[C.cyan, t('ch6.cv.w')], [C.red, t('ch6.cv.rent')], [C.gold, t('ch6.cv.real')]]);
  } });
  onRadio('c6path', sync); onIn(['c6F'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch7: a legal ceiling ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const run = () => M.ceiling({ m: num('c7M'), risk: num('c7R') });
  let S;
  function sync() {
    const R = run(), paid = u('x', fmt(R.paid, 2));
    put('#c7Mo', u('x', fmt(R.p.m, 2))); put('#c7Ro', pct(R.p.risk)); put('#c7Out', pct(R.out)); put('#c7Paid', paid); put('#c7Need', pct(R.need, 0));
    putHTML('#c7Say', t('ch7.say.' + (R.p.m <= 1 ? 'none' : R.out >= 1 ? 'all' : 'some'), { out: pct(R.out), paid }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = run(), top = 2 * R.p.risk, f = frame(w, h, MG, 0, top, 0.5, 2.75);
    grid(c, f, [0, top / 2, top], [1, 2], v => pct(v), v => fmt(v) + '×'); axes(c, f, t('ch7.cv.x'));
    const ps = Array.from({ length: 201 }, (_, i) => top * i / 200);
    if (R.p.m > 1) { c.fillStyle = C.cyan; c.globalAlpha = 0.14; c.fillRect(f.L, f.T, f.X(Math.min(R.cut, top)) - f.L, f.B - f.T); c.globalAlpha = 1; }
    curve(c, f, ps, x => x, () => R.p.m, C.red, 1.6, [2, 4]); curve(c, f, ps, x => x, () => 1, C.gold, 2, [6, 4]); curve(c, f, ps, x => x, x => R.pay(x), C.cyan, 2.6);
    key(c, f, [[C.cyan, t('ch7.cv.paid')], [C.gold, t('ch7.cv.legal')], [C.red, t('ch7.cv.worth')]]);
  } });
  onIn(['c7M', 'c7R'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch8: lords hold together or compete ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const PRE = { west: [0.6, 0.5, 0.2], east: [0.6, 0.2, 0.5] };
  const run = () => M.lords({ s: num('c8S'), t: num('c8T'), p: num('c8P') });
  const tipText = x => pct(M.clamp(x, 0, 1));
  let S;
  function sync() {
    const R = run(), end = pct(R.pts[100]), tip = tipText(R.tip);
    put('#c8So', fmt(R.p.s, 2)); put('#c8To', fmt(R.p.t, 2)); put('#c8Po', fmt(R.p.p, 2)); put('#c8Tip', tip); put('#c8End', end); put('#c8Calm', tipText(R.calm));
    putHTML('#c8Say', t('ch8.say.' + (Math.abs(R.tip - 0.5) < 0.02 ? 'mid' : R.tip > 0.5 ? 'free' : 'hard'), { tip, end }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = run(), f = frame(w, h, MG, 0, 150, 0, 1);
    grid(c, f, [0, 50, 100, 150], [0, 0.5, 1], String, v => pct(v)); axes(c, f, t('ch8.cv.x'));
    const pts = R.pts.slice(0, 151).map((v, i) => [i, v]);
    curve(c, f, pts, p => p[0], () => M.clamp(R.tip, 0, 1), C.gold, 2, [6, 4]); curve(c, f, pts, p => p[0], p => p[1], C.cyan, 2.6);
    key(c, f, [[C.cyan, t('ch8.cv.h')], [C.gold, t('ch8.cv.tip')]]);
  } });
  onRadio('c8set', () => { const v = PRE[radio('c8set')]; ['c8S', 'c8T', 'c8P'].forEach((id, i) => setv(id, v[i])); sync(); });
  onIn(['c8S', 'c8T', 'c8P'], () => { $$('input[name="c8set"]').forEach(e => { e.checked = false; }); sync(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
