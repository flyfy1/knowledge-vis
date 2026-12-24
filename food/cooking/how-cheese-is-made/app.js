/* How cheese is made: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CheeseModels;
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
/* deterministic scatter, so drawings are the same every time */
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const pct = (x, d = 0) => u('pct', fmt(x * 100, d));

const CAS = '#e8dcc0', FAT = '#f0cf72', kg = (v, d = 2) => u('kg', fmt(v, d)), cm = v => u('cm', fmt(v, 1)), ph = v => u('ph', fmt(v, 2)), min = v => u('min', fmt(v, 0));
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const word = (c, s, x, y, col = C.mute, al = 'left') => { c.font = FONT; c.textAlign = al; c.fillStyle = col; c.fillText(s, x, y); };

/* ───────── ch2: two ways to set milk ───────── */
(() => {
  const cv = $('#c2Cv'), read = () => { const o = { road: radio('c2r'), t: num('c2T'), E: num('c2E'), pH: num('c2P') }; return { o, r: M.rennet(o), a: M.acid(o.pH) }; };
  const row = id => document.getElementById(id).closest('label');
  function sync() {
    const { o, r, a } = read(), ren = o.road === 'r', s = u('pct', fmt(Math.floor(100 * r.share + 1e-6), 0));
    row('c2T').style.display = row('c2E').style.display = ren ? '' : 'none'; row('c2P').style.display = ren ? 'none' : '';
    put('#c2To', min(o.t)); put('#c2Eo', u('dose', String(o.E))); put('#c2Po', ph(o.pH));
    put('#c2S', ren ? s : t('ch2.val.no')); put('#c2N', ren ? min(r.tNeed) : '–'); put('#c2C', ren ? min(r.tClot) : t('ch2.val.at')); put('#c2K', t(ren ? 'ch2.val.stay' : a === 'milk' ? 'ch2.val.in' : a === 'way' ? 'ch2.val.part' : 'ch2.val.go'));
    putHTML('#c2Say', ren ? t('ch2.say.' + r.state, { t: min(o.t), s, r: min(Math.ceil(r.tClot - o.t)), c: min(r.tClot) }) : t('ch2.say.' + a, { p: ph(o.pH) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, r, a } = read(), ren = o.road === 'r', n = w > 560 ? 9 : 6, gap = (w - 40) / n, R = Math.min(11, gap * 0.24), cy = 34;
    const joined = ren ? (r.state === 'cut' ? 0 : r.state === 'set' ? 1 : (o.t - r.tNeed) / (r.tClot - r.tNeed)) : Math.min(1, Math.max(0, (6.5 - o.pH) / 1.7)) ** 3;
    const step = gap - (gap - 2 * R - (ren ? 5 : 0)) * joined, x0 = w / 2 - step * (n - 1) / 2, cut = ren ? r.share : 0, gone = ren ? 0 : Math.min(1, Math.max(0, (6.5 - o.pH) / 1.7));
    for (let i = 0; i < n; i++) {
      const x = x0 + step * i, y = cy + (i % 2 ? 7 : -7) * (ren && joined === 1 ? 0.5 : 1);
      if (ren && joined === 1 && i) path(c, [[x - step, cy + (i % 2 ? -3.5 : 3.5)], [x, y]], C.red, 4);
      for (let k = 0; k < 14; k++) if (((k * 5 + i * 3) % 14) / 14 >= cut || cut < 0.01) { const q = k * 0.449 + i; path(c, [[x + R * Math.cos(q), y + R * Math.sin(q)], [x + (R + 5) * Math.cos(q), y + (R + 5) * Math.sin(q)]], gone > 0.6 ? C.dimfill : C.cyan, 1.4); }
      disc(c, x, y, R, CAS);
      for (let k = 0; k < 4; k++) { const q = k * 1.57 + 0.5, out = k / 4 < gone * 0.99; disc(c, x + (out ? R + 9 : R * 0.5) * Math.cos(q), y + (out ? R + 9 : R * 0.5) * Math.sin(q), 2, C.red); }
    }
    if (ren) {
      const rows = legend(c, 14, w - 10, 78, [[C.cyan, t('ch2.cv.this')], [C.mute, t('ch2.cv.one')], [C.gold, t('ch2.cv.clot')]]), f = frame(w, h, [98 + rows * 18, 18, 42, 46], 0, 60, 0, 100), line = E => { const p = []; for (let x = 0; x <= 60; x += 0.5) p.push([f.X(x), f.Y(100 * M.cut(x, E))]); return p; };
      grid(c, f, [0, 15, 30, 45, 60], [0, 50, 100]); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      path(c, [[f.L, f.Y(85)], [f.R, f.Y(85)]], C.line, 1.5, [5, 4]);
      path(c, line(1), C.mute, 1.8); path(c, line(o.E), C.cyan); path(c, [[f.X(r.tClot), f.T], [f.X(r.tClot), f.B]], C.gold, 2.2);
      dot(c, f.X(r.tNeed), f.Y(85), C.cyan); path(c, [[f.X(o.t), f.T], [f.X(o.t), f.B]], C.ink, 1.2, [3, 4]); dot(c, f.X(o.t), f.Y(100 * r.share), C.ink);
    } else {
      const L = 20, X = v => L + (w - 40) * (6.8 - v) / 2.5, y = h * 0.6;
      for (const [k, q, col] of [['milk', M.ACID.milk, C.cyan], ['curd', M.ACID.curd, C.gold]]) { const m = (X(q[0]) + X(q[1])) / 2; c.globalAlpha = 0.3; c.fillStyle = col; c.fillRect(X(q[1]), y - 26, X(q[0]) - X(q[1]), 52); c.globalAlpha = 1; const s = t('ch2.cv.' + k), z = c.measureText(s).width / 2; word(c, s, Math.min(w - 8 - z, Math.max(8 + z, m)), y - 40, col, 'center'); }
      path(c, [[L, y], [w - 20, y]], C.mute, 2); for (const v of [6.5, 6, 5.5, 5, 4.5]) { path(c, [[X(v), y - 5], [X(v), y + 5]], C.mute, 1.5); word(c, fmt(v, 1), X(v), y + 40, C.mute, 'center'); }
      word(c, t('ch2.cv.px'), w - 18, y + 62, C.mute, 'right'); dot(c, X(o.pH), y, C.ink);
    }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2T', 'c2E', 'c2P'], go); onRadio('c2r', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: milk in, cheese and whey out ───────── */
(() => {
  const cv = $('#c4Cv'), read = () => { const o = { fat: num('c4F'), protein: num('c4P'), moist: num('c4M') }; return { o, k: M.cheese(o), z: M.cheese({ ...o, moist: 38 }) }; };
  function sync() {
    const { o, k, z } = read();
    put('#c4Fo', u('pct', fmt(o.fat, 1))); put('#c4Po', u('pct', fmt(o.protein, 1))); put('#c4Mo', u('pct', fmt(o.moist, 0)));
    put('#c4Y', kg(k.y)); put('#c4W', kg(k.whey)); put('#c4R', kg(k.per, 1)); put('#c4B', u('pct', fmt(100 * k.fatShare, 0)));
    putHTML('#c4Say', t('ch4.say.' + (o.moist < 38 ? 'dry' : o.moist > 38 ? 'wet' : 'mid'), { y: kg(k.y), w: kg(k.whey), p: kg(k.per, 1), d: kg(Math.abs(k.y - z.y)) }));
  }
  const WAT = '#3b6f8f', OTH = C.violet, WH = '#8fa36a';
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, k } = read(), rows = legend(c, 14, w - 10, 14, [[WAT, t('ch4.water'), 1], [FAT, t('ch4.fat'), 1], [CAS, t('ch4.cas'), 1], [OTH, t('ch4.rest'), 1], [WH, t('ch4.whey'), 1]]);
    const L = 14, W = w - 28, T = 18 + rows * 18, gap = (h - T) / 3, bh = Math.min(34, gap - 26);
    const bar = (y, parts, total) => { let x = L; for (const [v, col] of parts) { c.fillStyle = col; c.fillRect(x, y, W * v / total, bh); x += W * v / total; } };
    const f = o.fat / 10, cas = M.VS.casein * o.protein / 10, rest = o.protein / 10 - cas + (M.VS.sugar + M.VS.ash) / 10;
    bar(T + 20, [[f, FAT], [cas, CAS], [rest, OTH], [10 - f - cas - rest, WAT]], 10);
    bar(T + gap + 20, [[k.y, C.gold], [k.whey, WH]], 10);
    bar(T + 2 * gap + 20, [[k.fat, FAT], [k.casein, CAS], [k.other, OTH], [k.water, WAT]], k.y);
    path(c, [[L, T + gap + 20 + bh], [L, T + 2 * gap + 20]], C.gold, 1, [3, 3]); path(c, [[L + W * k.y / 10, T + gap + 20 + bh], [L + W, T + 2 * gap + 20]], C.gold, 1, [3, 3]);
    ['milk', 'split', 'zoom'].forEach((n, i) => { const s = t('ch4.cv.' + n), y = T + gap * i + 10; c.font = FONT; c.fillStyle = C.bg; c.fillRect(L - 2, y - 8, c.measureText(s).width + 6, 16); word(c, s, L, y); });
  } });
  onIn(['c4F', 'c4P', 'c4M'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: eight measured cheeses and the published stretching ranges ───────── */
(() => {
  const cv = $('#c5Cv'), read = () => { const pH = num('c5P'), way = radio('c5w'); return { pH, way, s: M.stretch({ pH, way }) }; };
  const span = w => 'pH ' + fmt(w[0], 1) + '–' + fmt(w[1], 1);
  function sync() {
    const { pH, way, s } = read(), h = s.near.left ? u('pct', fmt(100 * s.near.left, 0)) : null;
    put('#c5Po', ph(pH)); put('#c5C', s.ca == null || way === 'direct' ? t('ch5.val.none') : u('ca', fmt(s.ca, 0))); put('#c5W', span(s.w)); put('#c5N', ph(s.near.pH)); put('#c5H', h || t('ch5.val.nonum'));
    putHTML('#c5Say', t('ch5.say.' + s.state, { p: ph(pH), w: span(s.w) }) + (effLang() === 'en' ? ' ' : '') + t('ch5.near.' + (h ? 'h' : 'n'), { q: ph(s.near.pH), h }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { pH, s } = read(), Z = M.ZHAO, rows = legend(c, 14, w - 10, 14, [[C.ink, t('ch5.cv.pt'), 1], [C.gold, t('ch5.cv.best'), 1], [C.red, t('ch5.cv.hold'), 1], [C.green, t('ch5.cv.win'), 1]]);
    const f = frame(w, h, [36 + rows * 18, 18, 42, 46], 4.3, 6.7, 0, 800);
    c.fillStyle = 'rgba(163,170,184,.10)'; c.fillRect(f.X(4.69), f.T, f.X(5.33) - f.X(4.69), f.B - f.T);
    grid(c, f, [4.5, 5, 5.5, 6, 6.5], [0, 200, 400, 600, 800], v => fmt(v, 1)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    word(c, t('ch5.cv.gap'), (f.X(4.69) + f.X(5.33)) / 2, f.T + 12, C.mute, 'center');
    c.fillStyle = C.green; c.fillRect(f.X(s.w[0]), f.B - 12, f.X(s.w[1]) - f.X(s.w[0]), 10);
    const pt = z => [f.X(z.pH), f.Y(z.ca)]; path(c, Z.slice(0, 2).map(pt), C.mute, 1.6); path(c, Z.slice(2).map(pt), C.mute, 1.6);
    for (const z of Z) dot(c, ...pt(z), z.left === 0.55 ? C.gold : z.left ? C.red : C.ink);
    path(c, [[f.X(pH), f.T + 22], [f.X(pH), f.B]], C.ink, 1.4, [3, 4]);
    const q = pt(s.near); c.strokeStyle = C.ink; c.lineWidth = 1.6; c.beginPath(); c.arc(q[0], q[1], 9, 0, 7); c.stroke();
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5P'], go); onRadio('c5w', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: the same gas, few or many starting points ───────── */
(() => {
  const cv = $('#c7Cv'), pts = {}, read = () => { const k = num('c7N'), n = k ? 2 ** (k - 1) : 0, gas = num('c7G'); return { n, gas, e: M.eyes({ n, gas }) }; };
  const kind = e => { if (e.state) return e.state; const d = Math.round(e.d * 10) / 10; return d < M.EYE.good[0] ? 'small' : d <= M.EYE.good[1] ? 'good' : 'big'; };
  function sync() {
    const { n, gas, e } = read();
    put('#c7No', u('n', fmt(n))); put('#c7Go', u('ml', fmt(gas))); put('#c7D', e.d ? cm(e.d) : '–'); put('#c7K', u('n', e.d ? fmt(n) : '0')); put('#c7E', e.d ? u('ml', fmt(e.each, e.each < 10 ? 1 : 0)) : '–'); put('#c7V', u('pct', e.d ? fmt(gas / 10, 0) : '0'));
    putHTML('#c7Say', t('ch7.say.' + kind(e), { n: u('n', fmt(n)), d: cm(e.d) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { n, e } = read(), q = Math.min((w - 36) / 15, (h - 46) / 14), side = 10 * q, sx = 5 * q, sy = 4 * q, x0 = (w - 15 * q) / 2, y0 = 12 + sy;
    const face = (p, col) => { c.fillStyle = col; c.beginPath(); p.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.fill(); };
    face([[x0, y0], [x0 + side, y0], [x0 + side + sx, y0 - sy], [x0 + sx, y0 - sy]], '#e6c468'); face([[x0 + side, y0], [x0 + side + sx, y0 - sy], [x0 + side + sx, y0 + side - sy], [x0 + side, y0 + side]], '#b8923a'); c.fillStyle = '#d9b24a'; c.fillRect(x0, y0, side, side);
    if (e.d) for (const [x, y, z] of [...(pts[n] = pts[n] || M.places(n))].sort((a, b) => b[2] - a[2])) { const X = x0 + x * q + sx * z / 10, Y = y0 + y * q - sy * z / 10, r = e.d / 2 * q; c.globalAlpha = 0.8 - 0.045 * z; disc(c, X, Y, r, '#33260b'); c.globalAlpha = 1; c.strokeStyle = 'rgba(255,240,190,.55)'; c.lineWidth = 1; c.beginPath(); c.arc(X, Y, r, 0, 7); c.stroke(); }
    if (kind(e) === 'blind') for (const [a, b, d] of [[2, 3, 3.4], [4.5, 6.4, 3.8], [1.6, 8, 2.2]]) path(c, [[x0 + a * q, y0 + b * q], [x0 + (a + d * 0.5) * q, y0 + (b - 0.25) * q], [x0 + (a + d) * q, y0 + (b + 0.15) * q]], '#33260b', 3);
    const y = y0 + side + 10; path(c, [[x0, y], [x0 + side, y]], C.mute, 1.4); path(c, [[x0, y - 4], [x0, y + 4]], C.mute, 1.4); path(c, [[x0 + side, y - 4], [x0 + side, y + 4]], C.mute, 1.4); word(c, t('ch7.cv.scale'), x0 + side / 2, y + 14, C.mute, 'center');
  } });
  onIn(['c7N', 'c7G'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
