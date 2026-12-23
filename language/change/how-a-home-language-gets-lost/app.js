/* How a home language gets lost: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.HomeLanguageModels;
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
const setv = (id, v) => { document.getElementById(id).value = v; };
const pct = (x, d) => fmt(x * 100, d) + '%';

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2], f = { L, R, T, B, x0, x1, y0, y1 };
  f.X = x => L + (R - L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => B - (B - T) * (y - f.y0) / (f.y1 - f.y0);
  return f;
}
function axes(c, f, xLab) { c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke(); c.fillStyle = C.mute; c.font = FONT; if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 32); } }
function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 6, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) { c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => { const xx = f.X(x(p, i)), yy = f.Y(M.clamp(y(p, i), f.y0, f.y1)); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }); c.stroke(); c.setLineDash([]); }
const dot = (c, x, y, r, col, open) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); if (open) { c.fillStyle = C.bg; c.fill(); c.strokeStyle = col; c.lineWidth = 2; c.stroke(); } else { c.fillStyle = col; c.fill(); } };
// legend; each item is [colour, text, kind]; returns the height used
function legend(c, w, items) { let x = 12, y = 14; c.font = FONT; c.textAlign = 'left'; for (const [col, s, kind] of items) { const q = c.measureText(s).width + 34; if (x + q > w - 4 && x > 12) { x = 12; y += 18; } if (kind) dot(c, x + 7, y, 4.5, col, kind === 'open'); else { c.fillStyle = col; c.fillRect(x, y - 1.5, 14, 3); } c.fillStyle = C.mute; c.fillText(s, x + 19, y); x += q; } return y + 16; }
const QUART = [0, 0.25, 0.5, 0.75, 1];

/* ───────── ch3: a ledger of waking hours ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let R;
  function sync() {
    R = M.ledger({ start: num('c3S'), school: num('c3H'), other: num('c3O'), home: num('c3P') }); const P = R.P;
    put('#c3So', t('ch3.unit.age', { n: P.start })); put('#c3Ho', t('ch3.unit.h', { n: fmt(P.school, P.school % 1 ? 1 : 0) })); put('#c3Oo', t('ch3.unit.h', { n: fmt(P.other, P.other % 1 ? 1 : 0) })); put('#c3Po', pct(P.home));
    put('#c3Before', pct(R.now[0])); put('#c3After', pct(R.after)); put('#c3Life', pct(R.at12)); put('#c3Sch', pct(R.schoolOnly));
    putHTML('#c3Say', t('ch3.say.' + (R.after >= 0.5 ? 'most' : P.home > 0.5 || R.after > 0.3 ? 'half' : 'few'), { sch: pct(R.schoolOnly), after: pct(R.after), life: pct(R.at12) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = legend(c, w, [[C.gold, t('ch3.cv.now')], [C.cyan, t('ch3.cv.life')]]), f = frame(w, h, [top + 6, 14, 42, 44], 0, 18, 0, 1); grid(c, f, [0, 3, 6, 9, 12, 15, 18], QUART, String, v => fmt(v * 100) + '%'); axes(c, f, t('ch3.cv.x'));
    const st = []; R.now.forEach((v, a) => st.push([a, v], [a + 1, v])); curve(c, f, R.life, (v, i) => i + 1, v => v, C.cyan, 2.4); curve(c, f, st, p => p[0], p => p[1], C.gold, 2.8);
  } });
  onIn(['c3S', 'c3H', 'c3O', 'c3P'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: a threshold that is not there ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; let R, seed = 1, wait = false; const MID = { use: 0.3, match: 0.6 };
  function sync() {
    R = M.threshold({ n: num('c5N'), w: num('c5W'), mid: MID[radio('c5Q')] }, seed, num('c5N') > 150 ? 200 : 400); const P = R.P, v = { cut: pct(R.one.cut), lo: pct(R.lo), hi: pct(R.hi), below: pct(R.below), above: pct(R.above) };
    put('#c5No', String(P.n)); put('#c5Wo', fmt(P.w, 2)); put('#c5Cut', v.cut); put('#c5Range', v.lo + ' – ' + v.hi); put('#c5Below', v.below); put('#c5Above', v.above);
    putHTML('#c5Say', t('ch5.say.' + (P.w <= 0.03 ? 'cliff' : R.hi - R.lo < 0.2 ? 'many' : 'soft'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = R.P, top = legend(c, w, [[C.mute, t('ch5.cv.true')], [C.gold, t('ch5.cv.cut')], [C.red, t('ch5.cv.band')]]), f = frame(w, h, [top + 26, 16, 42, 44], 0, 1, 0, 1), J = M.rng(3); grid(c, f, QUART, QUART, v => fmt(v * 100) + '%', v => fmt(v * 100) + '%'); axes(c, f, t('ch5.cv.x'));
    c.fillStyle = 'rgba(240,122,109,.16)'; c.fillRect(f.X(R.lo), f.T, f.X(R.hi) - f.X(R.lo), f.B - f.T);
    const xs = []; for (let x = 0; x <= 1.0001; x += 0.01) xs.push(x); curve(c, f, xs, x => x, x => M.chance(x, P), C.mute, 2.2);
    c.strokeStyle = C.gold; c.lineWidth = 2.4; c.beginPath(); c.moveTo(f.X(R.one.cut), f.T); c.lineTo(f.X(R.one.cut), f.B); c.stroke();
    c.globalAlpha = 0.8; R.kids.forEach(([e, y]) => dot(c, f.X(e), y ? f.T - 5 - 11 * J() : f.B - 5 - 11 * J(), P.n > 120 ? 2 : 3.4, y ? C.green : C.violet)); c.globalAlpha = 1;
  } });
  const go = () => { sync(); S.dirty = true; }, soon = () => { if (wait) return; wait = true; requestAnimationFrame(() => { wait = false; go(); }); }; onIn(['c5N', 'c5W'], soon); onRadio('c5Q', go); $('#c5Draw').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: the language of the table ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; let R;
  function sync() {
    R = M.table({ n: num('c6N'), speak: num('c6S'), hear: num('c6H'), clump: num('c6C') }); const P = R.P; if (R.hear < P.hear - 1e-9) setv('c6H', R.hear);
    put('#c6No', String(P.n)); put('#c6So', pct(P.speak)); put('#c6Ho', pct(R.hear)); put('#c6Co', pct(P.clump)); put('#c6Pair', pct(R.pair)); put('#c6Group', pct(R.group)); put('#c6Relaxed', pct(R.relaxed));
    putHTML('#c6Say', t('ch6.say.' + (P.clump >= 0.3 ? 'clump' : R.group < 0.5 ? 'low' : 'high'), { speak: pct(P.speak), n: P.n, group: pct(R.group), relaxed: pct(R.relaxed) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = legend(c, w, [[C.red, t('ch6.cv.all')], [C.green, t('ch6.cv.follow')]]), f = frame(w, h, [top + 8, 16, 42, 44], 1, 10, 0, 1), ns = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; grid(c, f, ns, QUART, String, v => fmt(v * 100) + '%'); axes(c, f, t('ch6.cv.x'));
    [[R.follow, C.green], [R.all, C.red]].forEach(([g, col]) => { curve(c, f, ns, n => n, g, col, 2.2); ns.forEach(n => dot(c, f.X(n), f.Y(g(n)), n === R.P.n ? 6 : 3, col)); });
  } });
  onIn(['c6N', 'c6S', 'c6H', 'c6C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: from one generation to the next ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; let R; const A = M.DATA.alba, US = [['dom', C.green], ['mex', C.cyan], ['chi', C.red]], r2 = x => Math.round(x * 100) / 100;
  function sync() {
    R = M.line({ t2: num('c7A'), t1: num('c7B'), t0: num('c7C'), inside: num('c7I'), pair: num('c7P') }); const P = R.P; [['A', P.t2], ['B', P.t1], ['C', P.t0], ['I', P.inside], ['P', P.pair]].forEach(([k, v]) => put('#c7' + k + 'o', pct(v)));
    const v = { child: pct(R.child), grand: pct(R.grand), great: pct(R.great) }; put('#c7Child', v.child); put('#c7Grand', v.grand); put('#c7Great', v.great); putHTML('#c7Say', t('ch7.say.' + (R.grand >= 0.8 ? 'hold' : R.grand >= 0.5 ? 'slow' : 'fast'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = legend(c, w, [[C.gold, t('ch7.cv.model')]].concat(US.map(([k, col]) => [col, t('ch7.cv.' + k), 'open']))), f = frame(w, h, [top + 8, 16, 42, 44], 0.8, 6.2, 0, 1); grid(c, f, [1, 2, 3, 4, 5, 6], QUART, String, v => fmt(v * 100) + '%'); axes(c, f, t('ch7.cv.x'));
    curve(c, f, R.g, (v, i) => i + 1, v => v, C.gold, 2.6); R.g.forEach((v, i) => dot(c, f.X(i + 1), f.Y(v), 4.5, C.gold)); US.forEach(([k, col], i) => A[k].forEach((v, j) => dot(c, f.X(j + 2) + (i - 1) * 11, f.Y(1 - v / 100), 5, col, true)));
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b, z, i, p) => { [['c7A', a], ['c7B', b], ['c7C', z], ['c7I', i], ['c7P', p]].forEach(([k, v]) => setv(k, v)); go(); }, L = M.LINE, W = M.W4; onIn(['c7A', 'c7B', 'c7C', 'c7I', 'c7P'], go);
  $('#c7W3').addEventListener('click', () => set(L.t2, L.t1, L.t0, 1, L.pair)); $('#c7W4').addEventListener('click', () => set(r2(W.t2), r2(W.t1), r2(W.t0), 1, r2(W.pair))); $('#c7Half').addEventListener('click', () => set(L.t2, L.t1, L.t0, 0.5, L.pair)); $('#c7Full').addEventListener('click', () => set(1, L.t1, L.t0, 0.5, L.pair)); langHooks.push(sync); sync();
})();

/* ───────── ch9: two languages in competition ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; let R, wait = false; const W = M.DATA.welsh, REAL = W[W.length - 1][1];
  function sync() {
    const mode = radio('c9M'); R = M.rival({ mode, s: num('c9S'), k: num('c9K') }); document.getElementById('c9K').disabled = mode === 'two'; put('#c9So', fmt(R.P.s, 2)); put('#c9Ko', mode === 'two' ? t('ch9.unit.none') : fmt(R.P.k, 2));
    put('#c9Now', pct(R.at2021)); put('#c9Real', fmt(REAL, 1) + '%'); put('#c9Later', pct(R.at2101)); put('#c9End', t('ch9.end.' + R.fate)); const d = R.at2021 * 100 - REAL;
    putHTML('#c9Say', t('ch9.say.' + (mode === 'three' ? R.fate : d < -5 ? 'low' : d > 5 ? 'high' : 'near'), { now: pct(R.at2021), real: fmt(REAL, 1) + '%' }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = legend(c, w, [[C.gold, t('ch9.cv.model')], [C.cyan, t('ch9.cv.fit'), 'dot'], [C.cyan, t('ch9.cv.test'), 'open']]), f = frame(w, h, [top + 8, 18, 42, 44], 1900, 2100, 0, 1); grid(c, f, [1900, 1950, 2000, 2050, 2100], QUART, String, v => fmt(v * 100) + '%'); axes(c, f, t('ch9.cv.x'));
    curve(c, f, R.able.slice(0, 200), (v, i) => 1901 + i, v => v, C.gold, 2.6); W.forEach(([y, v]) => dot(c, f.X(y), f.Y(v / 100), 4.2, C.cyan, y > 1971));
  } });
  const go = () => { sync(); S.dirty = true; }, soon = () => { if (wait) return; wait = true; requestAnimationFrame(() => { wait = false; go(); }); }; onIn(['c9S', 'c9K'], soon); onRadio('c9M', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
