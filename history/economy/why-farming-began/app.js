/* Why farming began: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.FarmingModels;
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

/* ───────── ch2: which foods are worth a stop ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  let S;
  function sync() {
    const x = num('c2X'), D = M.diet(x), R = fmt(D.R), m = D.rows.filter(r => r.near).length, v = D.rows.filter(r => r.take && !r.near).length;
    put('#c2Xo', pct(x)); put('#c2R', u('kcal', R)); put('#c2N', t(m ? 'u.ofnear' : 'u.of', { v, m, n: D.rows.length })); put('#c2G', t(D.grain ? 'u.yes' : 'u.no'));
    putHTML('#c2Say', t('ch2.say.' + (D.grain ? 'yes' : 'no'), { R }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), D = M.diet(num('c2X')), rows = D.rows.concat({ k: 'grain', v: M.GRAIN, take: D.grain, own: true });
    c.font = FONT; const lw = Math.max(...rows.map(r => c.measureText(t('ch2.food.' + r.k)).width)), L = lw + 18, R = w - 14, T = w < 420 ? 70 : 42, B = h - 28, lo = Math.log(500), hi = Math.log(30000);
    const X = v => L + (R - L) * (Math.log(v) - lo) / (hi - lo), step = (B - T) / rows.length;
    for (const v of [1000, 3000, 10000]) { c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(X(v), T); c.lineTo(X(v), B); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(fmt(v), X(v), B + 14); }
    rows.forEach((r, i) => { const y = T + step * (i + 0.5); c.textAlign = 'right'; c.fillStyle = r.take ? C.ink : C.mute; c.fillText(t('ch2.food.' + r.k), L - 8, y); c.fillStyle = r.own ? C.gold : r.near ? C.violet : r.take ? C.green : C.dimfill; c.globalAlpha = r.own && !r.take ? 0.5 : 1; c.fillRect(L, y - step * 0.3, X(r.v) - L, step * 0.6); c.globalAlpha = 1; });
    c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath(); c.moveTo(X(D.R), T - 4); c.lineTo(X(D.R), B); c.stroke();
    key(c, { R: w - 26 }, [[C.cyan, t('ch2.cv.total')], [C.green, t('ch2.cv.take')], [C.dimfill, t('ch2.cv.skip')], [C.violet, t('ch2.cv.near')], [C.gold, t('ch2.cv.grain')]]);
  } });
  onIn(['c2X'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch4: ears that hold their grain ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const opt = () => ({ way: radio('c4way'), wild: num('c4W') }), yrs = v => (isFinite(v) ? u('yrs', fmt(v)) : t('u.never'));
  let S;
  function sync() {
    const o = opt(), E = M.ears(o);
    put('#c4Wo', pct(o.wild, 1)); put('#c4H', yrs(E.half)); put('#c4M', yrs(E.most)); put('#c4T', pct(M.tian(o), 1));
    putHTML('#c4Say', t('ch4.say.' + (o.way === 'sickle' ? (o.wild > 0 ? 'mixed' : 'sickle') : o.way === 'slight' && !isFinite(E.half) ? 'stuck' : o.way), { half: yrs(E.half), tian: pct(M.tian(o), 1) }));
    if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), E = M.ears(opt()), f = frame(w, h, [54, 20, 40, 50], 0, 4000, 0, 1);
    grid(c, f, [0, 1000, 2000, 3000, 4000], [0, 0.5, 1], v => fmt(v), v => pct(v));
    c.fillStyle = C.mute; c.globalAlpha = 0.28; c.fillRect(f.X(2000), f.T, f.X(2500) - f.X(2000), f.B - f.T); c.globalAlpha = 1;
    axes(c, f, t('ch4.cv.x')); curve(c, f, E.p, (p => { let i = -1; return () => ++i; })(), p => p, C.gold);
    key(c, f, [[C.gold, t('ch4.cv.y')], [C.mute, t('ch4.cv.rec')]]);
  } });
  onRadio('c4way', sync); onIn(['c4W'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch7: what a cemetery shows ───────── */
(() => {
  const cv = $('#c7Cv'), cv2 = $('#c7Cv2'); if (!cv) return;
  const A = 0.3; let S;
  function sync() {
    const B = M.bones(num('c7H'), num('c7K')), r = num('c7G'), G = M.graves(r), v = { seen: pct(B.seen), hit: pct(B.hit), died: pct(B.died) };
    put('#c7Ho', v.hit); put('#c7Ko', pct(num('c7K'))); put('#c7Go', pct(r, 1)); put('#c7S', v.seen); put('#c7T', v.hit); put('#c7M', u('age', fmt(G.mean))); put('#c7E', u('age', fmt(G.e0)));
    const k = B.hit <= A + 1e-9 ? 'fine' : Math.abs(B.seen - A) < 0.005 ? 'same' : B.seen < A ? 'less' : 'more';
    putHTML('#c7Say', t('ch7.say.' + k, v)); if (S) S.dirty = true;
  }
  S = reg([cv, cv2], { draw() {
    { const { c, w, h } = fit(cv), n = [30, Math.round(100 * M.bones(num('c7H'), num('c7K')).seen)], g = Math.min((w / 2 - 20) / 10, (h - 34) / 10);
      n.forEach((k, s) => { const x0 = w * (s ? 0.75 : 0.25) - g * 5; c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(t(s ? 'ch7.cv.b' : 'ch7.cv.a'), x0 + g * 5, 14);
        for (let i = 0; i < 100; i++) { c.fillStyle = (i * 37) % 100 < k ? C.red : '#6b7488'; c.beginPath(); c.arc(x0 + g * (i % 10 + 0.5), 28 + g * (Math.floor(i / 10) + 0.5), g * 0.34, 0, 7); c.fill(); } }); }
    { const { c, w, h } = fit(cv2), bin = r => { const d = M.graves(r).d, o = new Array(9).fill(0); d.forEach((v, i) => { o[Math.floor(i / 10)] += v; }); return o; }, a = bin(0), b = bin(num('c7G')), f = frame(w, h, [34, 14, 38, 44], 0, 90, 0, 0.6);
      grid(c, f, [0, 20, 40, 60, 80], [0, 0.3, 0.6], String, v => pct(v)); axes(c, f, t('ch7.cv.x')); const s = (f.R - f.L) / 9;
      a.forEach((v, i) => { c.fillStyle = '#6b7488'; c.fillRect(f.L + s * (i + 0.12), f.Y(v), s * 0.36, f.B - f.Y(v)); c.fillStyle = C.cyan; c.fillRect(f.L + s * (i + 0.5), f.Y(b[i]), s * 0.36, f.B - f.Y(b[i])); });
      key(c, f, [['#6b7488', t('ch7.cv.still')], [C.cyan, t('ch7.cv.grow')]]); }
  } });
  onIn(['c7H', 'c7K', 'c7G'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch8: the ratchet ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const run = () => M.village({ extra: num('c8E'), surv: num('c8S') });
  let S;
  function sync() {
    const V = run(), s = num('c8S'), over = isFinite(V.over) ? u('yrs', fmt(V.over)) : t('u.never');
    put('#c8Eo', fmt(num('c8E'), 2)); put('#c8So', pct(s)); put('#c8R', u('peryear', pct(V.r, 2))); put('#c8O', over); put('#c8U', u('people', fmt(V.stuck)));
    const k = isFinite(V.over) ? (s < M.VILLAGE.l0 ? 'up' : 'better') : V.end < 0.9 * M.VILLAGE.start ? 'down' : 'slow';
    putHTML('#c8Say', t('ch8.say.' + k, { surv: pct(s), over })); if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), V = run(), top = V.end > 500 ? 1600 : 400, f = frame(w, h, [54, 20, 40, 50], 0, 1000, 0, top);
    grid(c, f, [0, 250, 500, 750, 1000], [0, top / 2, top], v => fmt(v), v => fmt(v)); axes(c, f, t('ch8.cv.x')); const pts = V.N.map((v, i) => [i, v]);
    curve(c, f, [[0, 100], [1000, 100]], p => p[0], p => p[1], C.gold, 2, [6, 4]); curve(c, f, pts, p => p[0], p => p[1], C.cyan);
    key(c, f, [[C.cyan, t('ch8.cv.y')], [C.gold, t('ch8.cv.wild')]]);
  } });
  onIn(['c8E', 'c8S'], sync); langHooks.push(sync); sync();
})();

/* ───────── ch9: the front ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const PER = [0, 1, 2, 3, 5, 10, 20, 50, 100, 300, 1000, 2500], PRE = { people: [37, 3], ideas: [17, 11] }, cache = {};
  const run = () => { const d = num('c9D'), i = num('c9C'), k = d + ':' + i; return cache[k] || (cache[k] = M.wave({ m: d * d, C: PER[i] / 1000 })); };
  let S;
  function sync() {
    const W = run(), v = W.speed, ok = isFinite(v), l = W.local(1500), sv = Math.round(v * 10) / 10, inside = sv >= 0.6 && sv <= 1.1, lp = isFinite(l) ? pct(l) : t('u.stall');
    put('#c9Do', u('km', fmt(num('c9D')))); put('#c9Co', u('perk', fmt(PER[num('c9C')]))); put('#c9Yo', u('year', fmt(num('c9Y'))));
    put('#c9V', ok ? u('kmy', fmt(v, 1)) : t('u.stall')); put('#c9F', t(!ok || sv < 0.6 ? 'u.slow' : inside ? 'u.in' : 'u.fast')); put('#c9L', lp);
    putHTML('#c9Say', t('ch9.say.' + (!ok ? 'never' : !inside ? 'off' : l > 0.5 ? 'ideas' : l < 0.1 ? 'people' : 'mix'), { v: fmt(v, 1), l: lp })); if (S) S.dirty = true;
  }
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), W = run(), z = W.snaps[Math.min(W.snaps.length - 1, Math.round(num('c9Y') / W.p.T))], f = frame(w, h, [54, 20, 40, 50], 0, 4000, 0, 1);
    grid(c, f, [0, 1500, 3000, 4000].slice(0, 3), [0, 0.5, 1], v => fmt(v), v => pct(v));
    const area = (y0, y1, col) => { c.fillStyle = col; c.beginPath(); z.A.forEach((_, i) => { const x = f.X(i * 10), y = f.Y(M.clamp(y1(i), 0, 1)); i ? c.lineTo(x, y) : c.moveTo(x, y); }); for (let i = z.A.length - 1; i >= 0; i--) c.lineTo(f.X(i * 10), f.Y(M.clamp(y0(i), 0, 1))); c.fill(); };
    area(() => 0, i => z.A[i], C.gold); area(i => z.A[i], i => z.A[i] + z.H[i], C.cyan);
    c.strokeStyle = C.ink; c.setLineDash([4, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(f.X(1500), f.T); c.lineTo(f.X(1500), f.B); c.stroke(); c.setLineDash([]); axes(c, f, t('ch9.cv.x'));
    key(c, f, [[C.gold, t('ch9.cv.first')], [C.cyan, t('ch9.cv.local')]]);
  } });
  onRadio('c9way', () => { const v = PRE[radio('c9way')]; setv('c9D', v[0]); setv('c9C', v[1]); sync(); });
  onIn(['c9D', 'c9C'], () => { $$('input[name="c9way"]').forEach(e => { e.checked = false; }); sync(); }); onIn(['c9Y'], sync); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
