/* How religions spread: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ReligionModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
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
/* people in the reader's own units: ten thousands and hundred millions in Chinese, millions and billions in English */
function big(x, d) {
  const [a, b] = effLang() === 'zh' ? [1e8, 1e4] : [1e9, 1e6];
  if (x >= a) return t('u.large', { v: fmt(x / a, d == null ? (x / a < 100 ? 2 : 0) : d) });
  if (x >= b) return t('u.mid', { v: fmt(x / b, d == null ? (x / b < 10 ? 1 : 0) : d) });
  return fmt(x);
}
const yrs = v => (isFinite(v) ? u('yrs', fmt(v)) : t('u.never'));
const WHO = { christian: C.gold, muslim: C.green, none: '#7d8698', hindu: C.red, buddhist: C.violet, other: '#e59ac0', jewish: C.cyan };

/* ───────── ch3: a steady percentage ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const START = [100, 250, 500, 1000, 2000, 4000, 8000];
  const run = () => { const n = START[num('c3N')], g = num('c3G') / 100, slow = radio('c3mode') === 'slow'; return { n, g, slow, f: (y, k = 1) => (slow ? M.slowed(n * k, g, y) : M.grow(n * k, g, y)) }; };
  let S;
  function sync() {
    const o = run(), a = o.f(300), b = o.f(350), full = o.slow ? Infinity : M.fills(o.n, o.g);
    put('#c3No', fmt(o.n)); put('#c3Go', pct(o.g)); put('#c3A', big(a)); put('#c3B', big(b)); put('#c3D', u('yrs', fmt(10 * Math.LN2 / Math.log(1 + o.g)))); put('#c3F', isFinite(full) ? u('year', fmt(full)) : t('u.never'));
    putHTML('#c3Say', t('ch3.say.' + (a < 1.8e6 ? 'low' : a <= 7e6 ? 'fit' : a <= M.EMPIRE ? 'high' : 'over'), { a: big(a) })); if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = run(), f = frame(w, h, [66, 16, 40, effLang() === 'zh' ? 56 : 84], 40, 400, 2, 9), L = Math.log10, ys = []; for (let y = 40; y <= 400; y += 5) ys.push(y);
    grid(c, f, [100, 200, 300, 400], [2, 4, 6, 8], String, v => big(10 ** v, 0)); axes(c, f, t('ch3.cv.x'));
    c.fillStyle = C.gold; c.globalAlpha = 0.16; c.beginPath(); ys.forEach((y, i) => { const p = [f.X(y), f.Y(M.clamp(L(o.f(y, 2)), 2, 9))]; i ? c.lineTo(...p) : c.moveTo(...p); }); ys.slice().reverse().forEach(y => c.lineTo(f.X(y), f.Y(M.clamp(L(o.f(y, 0.5)), 2, 9)))); c.fill(); c.globalAlpha = 1;
    curve(c, f, [40, 400], y => y, () => L(M.EMPIRE), C.red, 1.5, [6, 4]); curve(c, f, ys, y => y, y => L(o.f(y)), C.gold);
    c.strokeStyle = C.cyan; c.lineWidth = 6; c.lineCap = 'round'; for (const [y, a, b] of [[300, 2e6, 6.3e6], [350, 5.47e6, 33.9e6]]) { c.beginPath(); c.moveTo(f.X(y), f.Y(L(a))); c.lineTo(f.X(y), f.Y(L(b))); c.stroke(); } c.lineCap = 'butt';
    key(c, f, [[C.gold, t('ch3.cv.y')], [C.cyan, t('ch3.cv.est')], [C.red, t('ch3.cv.emp')]]);
  } });
  onRadio('c3mode', sync); onIn(['c3N', 'c3G'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch4: thirty circles ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const CALL = [0, 0.0005, 0.001, 0.002, 0.005], runs = {};
  const one = () => { const k = num('c4K'), s = CALL[num('c4S')], id = k + ':' + s; return runs[id] || (runs[id] = M.ties({ keep: k, call: s, seed: 1 })); };
  let S;
  function sync() {
    const k = num('c4K'), s = CALL[num('c4S')], R = one(), y = num('c4Y'), A = M.tiesMean(k, s);
    put('#c4Ko', pct(k)); put('#c4So', u('per10k', fmt(s * 10000))); put('#c4Yo', u('year', fmt(y))); put('#c4N', u('people', fmt(R.count[y]))); put('#c4E', u('people', fmt(A.end))); put('#c4T', pct(A.tieShare));
    putHTML('#c4Say', t('ch4.say.' + (A.end > 500 ? 'open' : A.end < 40 ? 'stuck' : 'part'), { n: fmt(A.end), tie: pct(A.tieShare) })); if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = one(), y = num('c4Y'), cols = w < 480 ? 5 : 6, rows = 30 / cols, top = 26, cw = w / cols, ch = (h - top - 6) / rows, r = Math.min(cw, ch) * 0.42;
    for (let g = 0; g < 30; g++) { const x0 = cw * (g % cols + 0.5), y0 = top + ch * (Math.floor(g / cols) + 0.5); c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.arc(x0, y0, r, 0, 7); c.stroke();
      for (let i = 0; i < 20; i++) { const a = i * 2.39996, d = r * 0.86 * Math.sqrt((i + 0.5) / 20), on = R.on[g * 20 + i]; c.fillStyle = on < 0 || on > y ? C.dimfill : on === 0 ? C.ink : C.gold; c.beginPath(); c.arc(x0 + d * Math.cos(a), y0 + d * Math.sin(a), Math.max(1.8, r * 0.13), 0, 7); c.fill(); } }
    key(c, { R: w - 26 }, [[C.gold, t('ch4.cv.in')], [C.dimfill, t('ch4.cv.out')]]);
  } });
  onIn(['c4K', 'c4S', 'c4Y'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch5: creeping and jumping ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const cache = {}, run = () => { const use = radio('c5use'), land = num('c5L'), k = use + land; return cache[k] || (cache[k] = M.arrive({ use, land })); };
  let S;
  function sync() {
    const R = run(), y = num('c5Y'), A = R.at(y), use = radio('c5use');
    put('#c5Lo', u('kmy', fmt(num('c5L'), 1))); put('#c5Yo', u('yrs', fmt(y))); put('#c5T', t('u.of', { v: A.towns, n: M.LAND.towns.length })); put('#c5A', pct(A.land)); put('#c5F', yrs(R.last));
    putHTML('#c5Say', t('ch5.say.' + (use === 'both' && A.towns === 8 && A.land > 0.9 ? 'full' : use), { v: A.towns, a: pct(A.land), last: yrs(R.last) })); if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = run(), y = num('c5Y'), D = M.LAND, top = w < 420 ? 64 : 44, k = Math.min((w - 8) / D.w, (h - top - 6) / D.h), x0 = (w - k * D.w) / 2, P = ([a, b]) => [x0 + k * (a + 0.5), top + k * (b + 0.5)];
    for (let i = 0; i < D.w * D.h; i++) { c.fillStyle = R.d[i] <= y ? '#3f7f62' : '#1b2130'; c.fillRect(x0 + k * (i % D.w), top + k * Math.floor(i / D.w), k - 0.6, k - 0.6); }
    c.strokeStyle = C.mute; c.lineWidth = 1.5; c.setLineDash([4, 4]); for (const [a, b] of D.roads) { c.beginPath(); c.moveTo(...P(D.towns[a])); c.lineTo(...P(D.towns[b])); c.stroke(); } c.setLineDash([]);
    D.towns.forEach((p, i) => { c.fillStyle = R.town[i] <= y ? C.gold : C.bg; c.strokeStyle = C.ink; c.lineWidth = 1.5; c.beginPath(); c.arc(...P(p), Math.max(4, k * 0.5), 0, 7); c.fill(); c.stroke(); });
    key(c, { R: w - 26 }, [[C.gold, t('ch5.cv.town')], ['#3f7f62', t('ch5.cv.land')], [C.mute, t('ch5.cv.road')]]);
  } });
  onRadio('c5use', sync); onIn(['c5L', 'c5Y'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch7: a share of the children, every generation ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const run = () => M.shift({ mode: radio('c7mode'), rate: num('c7R'), kids: num('c7K') });
  let S;
  function sync() {
    const R = run(), r = num('c7R');
    put('#c7Ro', pct(r)); put('#c7Ko', t('u.times', { v: fmt(num('c7K'), 2) })); put('#c7H', yrs(R.half)); put('#c7M', yrs(R.most)); put('#c7C', pct(R.p[4]));
    putHTML('#c7Say', t('ch7.say.' + (!isFinite(R.half) ? 'never' : r === 0 ? 'births' : radio('c7mode')), { half: yrs(R.half), most: yrs(R.most) })); if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = run(), f = frame(w, h, MG, 0, 1500, 0, 1);
    grid(c, f, [0, 500, 1000, 1500], [0, 0.5, 1], v => fmt(v), v => pct(v)); axes(c, f, t('ch7.cv.x')); curve(c, f, R.p.map((v, i) => [i * M.GEN, v]), p => p[0], p => p[1], C.gold); key(c, f, [[C.gold, t('ch7.cv.y')]]);
  } });
  onRadio('c7mode', () => { setv('c7R', radio('c7mode') === 'snow' ? 0.3 : 0.05); sync(); }); onIn(['c7R', 'c7K'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch9: fifty years, five at a time ───────── */
(() => {
  const cv = $('#c9Cv'), cv2 = $('#c9Cv2'); if (!cv) return;
  const chk = $('#c9S'), cache = {}, run = () => { const k = radio('c9who'), tf = num('c9T'), a = num('c9A'), s = chk.checked, id = [k, tf, a, s].join(); return cache[id] || (cache[id] = M.project(k, { tfr: tf, age: a, sw: s })); };
  let S;
  function sync() {
    const k = radio('c9who'), P = M.PEW[k], R = run(), own = num('c9T') !== P.tfr[1] || num('c9A') !== P.age || !chk.checked, off = R.end / P.n1 - 1, sg = v => (v > 0 ? '+' : '') + pct(v);
    put('#c9To', fmt(num('c9T'), 1)); put('#c9Ao', u('age', fmt(num('c9A')))); put('#c9M', big(R.end * 1e6)); put('#c9P', big(P.n1 * 1e6)); put('#c9C', sg(R.end / P.n0 - 1)); put('#c9G', u('age', fmt(M.medianAge(R.last))));
    putHTML('#c9Say', t('ch9.say.' + (own ? 'own' : 'pew'), { m: big(R.end * 1e6), d: sg(off), base: big(M.project(k).end * 1e6) })); if (S) S.dirty = true;
  }
  S = reg([cv, cv2], { draw() {
    const k = radio('c9who'), P = M.PEW[k], R = run(), col = WHO[k];
    { const { c, w, h } = fit(cv), hi = Math.max(...R.N, P.n1) * 1.12, f = frame(w, h, [54, 22, 40, 76], 2020, 2070, 0, hi), step = 10 ** Math.floor(Math.log10(hi)), s = hi / step > 5 ? step * 2 : hi / step > 2 ? step : step / 2, ys = []; for (let v = 0; v <= hi; v += s) ys.push(v);
      grid(c, f, [2020, 2045, 2070], ys, String, v => (v ? big(v * 1e6, effLang() === 'zh' ? (v >= 100 && s % 100 ? 1 : 0) : v >= 1000 ? 1 : 0) : '0')); axes(c, f, ''); curve(c, f, R.N.map((v, i) => [2020 + 5 * i, v]), p => p[0], p => p[1], col);
      c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(f.X(2070), f.Y(P.n1), 6, 0, 7); c.stroke(); key(c, f, [[col, t('ch9.cv.y')], [C.ink, t('ch9.cv.pew')]]); }
    { const { c, w, h } = fit(cv2), n = 20, top = Math.max(...R.first, ...R.last) * 1.05, f = frame(w, h, [38, 14, 40, 44], 0, 100, 0, 1), s = (f.R - f.L) / n; grid(c, f, [0, 25, 50, 75, 100], [], String, String); axes(c, f, t('ch9.cv.x2'));
      for (let i = 0; i < n; i++) { const a = (f.B - f.T) * R.first[i] / top, b = (f.B - f.T) * R.last[i] / top; c.fillStyle = '#6b7488'; c.fillRect(f.L + s * (i + 0.1), f.B - a, s * 0.38, a); c.fillStyle = col; c.fillRect(f.L + s * (i + 0.52), f.B - b, s * 0.38, b); } key(c, f, [['#6b7488', '2020'], [col, '2070']]); }
  } });
  onRadio('c9who', () => { const P = M.PEW[radio('c9who')]; setv('c9T', P.tfr[1]); setv('c9A', P.age); chk.checked = true; sync(); });
  onIn(['c9T', 'c9A'], sync); chk.addEventListener('change', sync); langHooks.push(sync); sync();
})();

/* ───────── ch10: what each generation keeps ───────── */
(() => {
  const cv = $('#c10Cv'); if (!cv) return;
  const PRE = { stay: [0.85, 2.5, 0], join: [0.92, 1.3, 0.05], nokids: [1, 0, 0.02] }, run = () => M.generations({ stay: num('c10S'), births: num('c10B'), join: num('c10J') });
  let S;
  function sync() {
    const R = run(), z = R.size[4];
    put('#c10So', pct(num('c10S'))); put('#c10Bo', fmt(num('c10B'), 1)); put('#c10Jo', pct(num('c10J'), 1)); put('#c10M', fmt(100 * R.mult)); put('#c10N', fmt(M.need(num('c10S')), 1)); put('#c10F', fmt(100 * z)); put('#c10T', fmt(100 * R.size[10]));
    putHTML('#c10Say', t('ch10.say.' + (z > 1.05 ? 'up' : z >= 0.95 ? 'flat' : R.mult < 0.2 ? 'gone' : 'down'), { k: fmt(100 * R.mult), z: fmt(100 * z) })); if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = run(), hi = Math.max(1.5, Math.ceil(Math.max(...R.size) * 1.05)), f = frame(w, h, [46, 18, 40, 50], 0, 10, 0, hi);
    grid(c, f, [0, 2, 4, 6, 8, 10], [0, hi / 2, hi], String, v => fmt(100 * v)); axes(c, f, t('ch10.cv.x')); curve(c, f, [0, 10], x => x, () => 1, C.mute, 1.5, [6, 4]); curve(c, f, R.size.map((v, i) => [i, v]), p => p[0], p => p[1], C.gold);
    c.fillStyle = C.gold; R.size.forEach((v, i) => { c.beginPath(); c.arc(f.X(i), f.Y(M.clamp(v, 0, hi)), 3.5, 0, 7); c.fill(); }); key(c, f, [[C.gold, t('ch10.cv.y')], [C.mute, t('ch10.cv.base')]]);
  } });
  onRadio('c10pre', () => { const p = PRE[radio('c10pre')]; setv('c10S', p[0]); setv('c10B', p[1]); setv('c10J', p[2]); sync(); });
  onIn(['c10S', 'c10B', 'c10J'], () => { $$('input[name="c10pre"]').forEach(e => { e.checked = false; }); sync(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
