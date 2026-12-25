/* How cancer starts: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CancerModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', card2: '#1a1f2b' };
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
const chk = id => document.getElementById(id).checked;
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const pct = (x, d) => u('pct', fmt(x * 100, d == null ? 0 : d));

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
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 13); }
}
function line(c, pts, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
// y0: where the first row goes (default: inside the plot). Returns the last row used, so a chart can leave room above itself.
function legend(c, f, items, y0) {
  let x = f.L + 8, y = y0 == null ? f.T + 10 : y0;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
  return y;
}

/* ───────── ch3: how many steps draw that curve ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const get = () => M.chain({ k: num('c3K'), u: num('c3U') });
  function sync() {
    const X = get(), rs = M.realSlope(25, 75), r = X.r5080;
    put('#c3Ko', fmt(X.o.k)); put('#c3Uo', fmt(X.o.u * 1000, 1) + ' ‰');
    put('#c3S', fmt(X.slope, 0)); put('#c3RS', fmt(rs, 2)); put('#c3R', '× ' + fmt(r, 1)); put('#c3Risk', pct(X.cum(85), 1));
    const key = X.slope < 3 ? 'flat' : (Math.abs(X.slope - rs) < 0.6 ? 'near' : 'steep');
    putHTML('#c3Say', t('ch3.say.' + key, { k: fmt(X.o.k), s: fmt(X.slope, 0), rs: fmt(rs, 2), r: fmt(r, 1), rr: fmt(M.realRatio(50, 80), 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = get(), lg = chk('c3Log');
    const ages = []; for (let a = 26; a <= 86; a += 0.5) ages.push(a);
    const ys = ages.map(a => X.per100k(a)).concat(M.REAL.rate);
    const top = Math.max(400, Math.min(4000, Math.max.apply(null, ys)));
    const f = lg ? frame(w, h, [46, 14, 34, 50], Math.log(26), Math.log(86), Math.log(1), Math.log(top * 1.6))
                 : frame(w, h, [46, 14, 34, 50], 26, 86, 0, top * 1.1);
    const PX = v => f.X(lg ? Math.log(v) : v), PY = v => f.Y(lg ? Math.log(Math.max(v, 1)) : v);
    axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    const gx = [30, 40, 50, 60, 70, 80], gy = lg ? [1, 10, 100, 1000] : [0, top / 2, top];
    c.strokeStyle = C.grid; c.fillStyle = C.mute; c.font = FONT;
    for (const y of gy) {
      const yy = PY(y);
      if (yy < f.T + 2 || yy > f.B + 1) continue;                              // a label that would be drawn off the top is no label
      c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(fmt(y), f.L - 8, yy);
    }
    for (const x of gx) { c.textAlign = 'center'; c.fillText(fmt(x), PX(x), f.B + 13); }
    line(c, ages.map(a => [PX(a), PY(X.per100k(a))]), C.cyan, 2.4);
    M.REAL.age.forEach((a, i) => dot(c, PX(a), PY(M.REAL.rate[i]), 3.4, C.gold));
    legend(c, f, [[C.gold, t('ch3.cv.real')], [C.cyan, t('ch3.cv.model')]]);
    // few changes put the model far above the data (many, with a small u, far below): say so instead of drawing nothing
    const all = ages.map(a => X.per100k(a)), lo = lg ? 1 : 0, hi = lg ? top * 1.6 : top * 1.1;
    const off = all.every(v => v > hi) ? 'high' : (lg && all.every(v => v < lo) ? 'low' : '');
    if (off) { c.fillStyle = C.cyan; c.textAlign = 'right'; c.fillText(t('ch3.cv.' + off), f.R, f.B - 14); }
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['c3K', 'c3U'], upd); onChk(['c3Log'], upd); langHooks.push(sync); sync();
})();

/* ───────── ch4: a ring of stem cells ───────── */
(() => {
  const cv = $('#c4Cv'), strip = $('#c4Strip'); if (!cv) return;
  let seed = 2, run = null, key = '';
  function get() {
    const k = [num('c4S'), num('c4Mu'), seed].join('|');
    if (k !== key) { run = M.tissue({ s: num('c4S'), mu: num('c4Mu') * 1e-5 }, seed); key = k; }
    return run;
  }
  const hue = id => `hsl(${(id * 47) % 360} 55% 58%)`;
  function sync() {
    const R = get(), y = num('c4Y'), s = R.at(y), fx = M.moranFix(num('c4S'), M.TIS.N);
    put('#c4So', fmt(num('c4S') * 100, 0) + '%'); put('#c4Muo', fmt(num('c4Mu'), 1) + ' × 10⁻⁵'); put('#c4Yo', u('year', fmt(y)));
    put('#c4C', pct(s.covered, 0)); put('#c4N', fmt(s.clones)); put('#c4B', pct(s.biggest, 0)); put('#c4F', pct(fx, 1));
    const key2 = num('c4S') === 0 ? 'none' : (s.covered > 0.45 ? 'many' : 'few');
    putHTML('#c4Say', t('ch4.say.' + key2, { y: fmt(y), c: pct(s.covered, 0), n: fmt(s.clones), b: pct(s.biggest, 0) }));
  }
  const S = reg([cv, strip], { draw() {
    const R = get(), y = num('c4Y'), snap = R.at(y);
    { const { c, w, h } = fit(strip), N = snap.id.length, bw = w / N;
      c.fillStyle = C.card2; c.fillRect(0, 18, w, h - 24);
      for (let i = 0; i < N; i++) { const id = snap.id[i]; c.fillStyle = id ? hue(id) : '#333a4a'; c.fillRect(i * bw, 18, Math.max(bw, 0.6), h - 24); }
      c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'left'; c.fillText(t('ch4.cv.strip'), 2, 9);
    }
    { const { c, w, h } = fit(cv), f = frame(w, h, [26, 14, 32, 44], 0, R.o.years, 0, 1);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      grid(c, f, [0, 20, 40, 60], [0, 0.25, 0.5, 0.75, 1], v => fmt(v), v => pct(v, 0));
      line(c, R.snap.map(s => [f.X(s.year), f.Y(s.covered)]), C.gold, 2.4);
      const at = R.at(y); dot(c, f.X(at.year), f.Y(at.covered), 4.2, C.cyan);
    }
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['c4S', 'c4Mu', 'c4Y'], upd);
  click('c4Seed', () => { seed = (seed % 9) + 1; upd(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: an early step or a late one ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const get = () => M.smoke({ where: radio('c7w'), quit: num('c7Q'), early: num('c7E'), late: num('c7L') });
  function sync() {
    const S0 = get(), q = num('c7Q');
    put('#c7Qo', u('year', fmt(q))); put('#c7Eo', '× ' + fmt(num('c7E'))); put('#c7Lo', '× ' + fmt(num('c7L')));
    put('#c7N', pct(S0.now, 1)); put('#c7V', pct(S0.ever, 1)); put('#c7Z', pct(S0.never, 1));
    put('#c7D', pct(S0.ever - S0.now, 1));
    putHTML('#c7Say', t('ch7.say.' + radio('c7w'), { q: fmt(q), n: pct(S0.now, 1), e: pct(S0.ever, 1), v: pct(S0.never, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = get(), never = M.smoke({ where: radio('c7w'), quit: -1, early: num('c7E'), late: num('c7L') });
    const top = Math.max(0.02, X.ever * 1.15);
    const under = legend(c, { L: 50, R: w - 14 }, [[C.gold, t('ch7.cv.ever')], [C.cyan, t('ch7.cv.quit')], [C.mute, t('ch7.cv.never')]], 12);
    const f = frame(w, h, [under + 32, 14, 34, 50], 20, X.o.T, 0, top);
    axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    grid(c, f, [20, 35, 50, 65, 75], [0, top / 2, top], v => fmt(v), v => pct(v, 0));
    line(c, X.curveEver.filter(p => p.age >= 20).map(p => [f.X(p.age), f.Y(p.risk)]), C.gold, 2.4);
    line(c, never.curve.filter(p => p.age >= 20).map(p => [f.X(p.age), f.Y(p.risk)]), C.mute, 2, [5, 4]);
    line(c, X.curve.filter(p => p.age >= 20).map(p => [f.X(p.age), f.Y(p.risk)]), C.cyan, 2.4);
    const q = num('c7Q');
    if (q > 20 && q < X.o.T) { c.strokeStyle = C.violet; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(f.X(q), f.T); c.lineTo(f.X(q), f.B); c.stroke(); c.setLineDash([]); }
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['c7Q', 'c7E', 'c7L'], upd); onRadio('c7w', upd); langHooks.push(sync); sync();
})();

/* ───────── ch9: one round of screening ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const get = () => M.screen({ sd: num('c9S'), sym: num('c9Y'), slowYears: num('c9W') });
  function sync() {
    const X = get();
    put('#c9So', fmt(num('c9S'), 2)); put('#c9Yo', u('mm', fmt(num('c9Y')))); put('#c9Wo', u('yr', fmt(num('c9W'))));
    put('#c9I', u('yr', fmt(X.meanIncident, 1))); put('#c9F', u('yr', fmt(X.meanFound, 1)));
    put('#c9B', '× ' + fmt(X.bias, 1)); put('#c9L', pct(X.slowShare, 0));
    put('#c9Ws', t('ch9.read.slow', { y: fmt(num('c9W')) }));
    const key = X.bias > 1.6 ? 'wide' : 'narrow';
    putHTML('#c9Say', t('ch9.say.' + key, { f: fmt(X.meanFound, 1), i: fmt(X.meanIncident, 1), b: fmt(X.bias, 1), s: pct(X.slowShare, 0), y: fmt(num('c9W')) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = get();
    // the two curves straight from the distribution: tumours arising, and those one round finds (weighted by their doubling time)
    const bins = 120, lo = Math.log(0.05), hi = Math.log(40), mu = Math.log(X.o.med), sd = X.o.sd;
    const inc = [], found = [];
    for (let i = 0; i < bins; i++) {
      const x = lo + (i + 0.5) / bins * (hi - lo), d = Math.exp(-((x - mu) * (x - mu)) / (2 * sd * sd));
      inc.push(d); found.push(d * Math.exp(x));
    }
    const nrm = a => { const m = Math.max.apply(null, a) || 1; return a.map(v => v / m); };
    const I = nrm(inc), F = nrm(found);
    const under = legend(c, { L: 42, R: w - 14 }, [[C.cyan, t('ch9.cv.inc')], [C.gold, t('ch9.cv.found')]], 12);
    const f = frame(w, h, [under + 32, 14, 34, 42], lo, hi, 0, 1.08);
    axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    c.strokeStyle = C.grid; c.fillStyle = C.mute; c.textAlign = 'center';
    for (const v of [0.1, 0.5, 2, 10, 40]) c.fillText(fmt(v, v < 1 ? 1 : 0), f.X(Math.log(v)), f.B + 13);
    const pts = A => A.map((v, i) => [f.X(lo + (i + 0.5) / bins * (hi - lo)), f.Y(v)]);
    line(c, pts(I), C.cyan, 2.4); line(c, pts(F), C.gold, 2.4);
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['c9S', 'c9Y', 'c9W'], upd); langHooks.push(sync); sync();
})();

/* ───────── ch10: one drug, or two ───────── */
(() => {
  const cv = $('#cACv'); if (!cv) return;
  const get = () => M.resist({ M: Math.pow(10, num('cAM')), n12: radio('cAx') === 'yes' ? 1 : 0, u: Math.pow(10, -num('cAU')) });
  const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '.': '·', '-': '⁻' };
  const sup = x => String(Number.isInteger(x) ? x : x.toFixed(1)).split('').map(ch => SUP[ch] || ch).join('');
  const bars = X => [['mono', X.failMono, C.red], ['seq', X.failSeq, C.violet], ['dual', X.failDual, C.cyan]];
  function sync() {
    const X = get(), m = X.o.M;
    put('#cAMo', '10' + sup(num('cAM'))); put('#cAUo', '10⁻' + sup(num('cAU')).replace('⁻', ''));
    put('#cAL', fmt(X.linesOne, X.linesOne < 10 ? 2 : 0));
    put('#cAMono', pct(X.failMono, 1)); put('#cASeq', pct(X.failSeq, 1)); put('#cADual', X.failDual < 0.001 ? t('none') : pct(X.failDual, 1));
    const v = { m: fmt(m), l: fmt(X.linesOne, X.linesOne < 10 ? 2 : 0), a: pct(X.failMono, 1), b: pct(X.failSeq, 1),
      c: X.failDual < 0.001 ? t('none') : pct(X.failDual, 1) };
    const key = radio('cAx') === 'no' ? 'none' : (X.failMono < 0.9 ? 'small' : 'big');
    putHTML('#cASay', t('ch10.say.' + key, v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = get(), B = bars(X);
    const f = frame(w, h, [26, 14, 40, 44], 0, 3, 0, 1);
    axes(c, f, '', t('ch10.cv.y'));
    grid(c, f, [], [0, 0.5, 1], v => fmt(v), v => pct(v, 0));
    const bw = (f.R - f.L) / 3 * 0.56;
    B.forEach(([k, v, col], i) => {
      const x = f.X(i + 0.5), y = f.Y(Math.max(v, 0.004));
      c.fillStyle = col; c.globalAlpha = 0.55; c.fillRect(x - bw / 2, y, bw, f.B - y); c.globalAlpha = 1;
      c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(x - bw / 2, y, bw, f.B - y);
      c.fillStyle = C.mute; c.textAlign = 'center'; c.font = FONT;
      const lab = t('ch10.cv.' + k), narrow = c.measureText(lab).width > (f.R - f.L) / 3 - 4;
      c.fillText(lab, x, f.B + (narrow && i === 1 ? 32 : 16));                 // stagger the middle label when they would touch
    });
  } });
  const upd = () => { sync(); S.dirty = true; };
  onIn(['cAM', 'cAU'], upd); onRadio('cAx', upd); langHooks.push(sync); sync();
})();

applyLang();
loop();
window.__essayReady = true;
})();
