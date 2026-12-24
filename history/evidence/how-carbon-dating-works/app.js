/* How carbon dating works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CarbonModels;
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
function loop(now) {
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label, pt] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    if (pt) { c.fillStyle = col; c.beginPath(); c.arc(x + 7, y, 3, 0, 7); c.fill(); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
function ticks(max, n) { const raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12); const out = []; for (let v = 0; v <= max * 1.0001; v += s) out.push(v); return out; }
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const TW = 2 * Math.PI;
const chip = (c, x, y, s, col, align) => { c.font = FONT; c.textAlign = align || 'left'; const w = c.measureText(s).width, l = c.textAlign === 'right' ? x - w : c.textAlign === 'center' ? x - w / 2 : x; c.fillStyle = 'rgba(15,18,25,.85)'; c.fillRect(l - 4, y - 9, w + 8, 18); c.fillStyle = col; c.fillText(s, x, y); };

/* ───────── years as text ───────── */
const yr = bp => { const y = M.year(Math.round(bp)); return t(y < 0 ? 'u.bc' : 'u.ad', { v: Math.abs(y) }); };
const yrS = bp => { const y = M.year(Math.round(bp)); return t(y < 0 ? 'u.bcs' : 'u.ads', { v: Math.abs(y) }); };
const span = r => { const a = M.year(r[0]), b = M.year(r[1]); return t(a < 0 && b < 0 ? 'u.bcr' : a > 0 ? 'u.adr' : 'u.mix', { a: Math.abs(a), b: Math.abs(b) }); };
const spans = (list, pc) => list.map(r => `<span class="nb">${span(r)}${pc && list.length > 1 ? ' (' + u('pct', fmt(r[2] * 100)) + ')' : ''}</span>`).join('<br>');
const step = (w, n) => { const raw = w / n, p = Math.pow(10, Math.floor(Math.log10(raw))); return [1, 2, 5, 10].map(k => k * p).find(k => k >= raw - 1e-9); };
// round calendar years inside a window given in years before 1950 (older on the left)
function calTicks(a, b, n) { const s = step(a - b, n), out = []; for (let y = Math.ceil(M.year(a) / s) * s; y <= M.year(b); y += s) out.push(M.toBP(y === 0 ? 1 : y)); return out; }
// as many round years as fit without their labels touching
const fitTicks = (c, f, a, b) => { c.font = FONT; for (let n = 7; ; n--) { const v = calTicks(a, b, n); if (n === 1 || v.every((k, i) => !i || f.X(-k) - f.X(-v[i - 1]) > (c.measureText(yrS(k)).width + c.measureText(yrS(v[i - 1])).width) / 2 + 10)) return v.map(k => -k); } };
const hill = (c, f, p, lo, a, b, base, high, top) => { c.beginPath(); c.moveTo(f.X(-a), base); const d = Math.max(1, Math.floor((a - b) / 700)); for (let k = a; k >= b; k -= d) c.lineTo(f.X(-k), base - high * (p[k - lo] || 0) / top); c.lineTo(f.X(-b), base); c.closePath(); c.fill(); };

/* ───────── ch3: how many are left, how well can they be counted ───────── */
(() => {
  const cv = $('#c3Cv'); let seed = 4, D = null, T = 0; const LEFT = 1000;
  function sync() {
    T = num('c3T'); const mg = Math.pow(10, num('c3M')); D = M.count({ t: T, mg, how: radio('c3h'), seed });
    put('#c3To', u('y', fmt(T))); put('#c3Mo', mg < 1000 ? u('mg', fmt(mg, mg < 10 ? 1 : 0)) : u('g', fmt(mg / 1000, 1)));
    put('#c3L', u('pct', fmt(M.left(T) * 100, T > 25000 ? 2 : 1))); put('#c3N', fmt(D.n)); put('#c3A', D.beyond ? t('ch3.over', { v: fmt(Math.floor(D.lim / 100) * 100) }) : u('bp', fmt(D.age) + ' ± ' + fmt(D.err))); put('#c3B', D.beyond ? '—' : u('y', fmt(D.age5700)));
    putHTML('#c3Say', t('ch3.say.' + (D.beyond ? 'beyond' : T < 200 ? 'fresh' : D.err > 250 ? 'few' : 'fine'), { n: fmt(D.n), e: fmt(D.err || 0), d: fmt(Math.abs((D.age5700 || 0) - (D.age || 0))) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), cut = Math.round(h * 0.38), cols = 50, rows = LEFT / cols, g = Math.min((w - 20) / cols, (cut - 30) / rows), x0 = (w - g * cols) / 2, n = Math.round(M.left(T) * LEFT);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.dots', { n: fmt(n) }), 10, 13);
    for (let i = 0; i < LEFT; i++) { const k = (i * 617) % LEFT; dot(c, x0 + g * (i % cols + 0.5), 28 + g * (Math.floor(i / cols) + 0.5), g * 0.34, k < n ? C.cyan : '#232a38'); }
    const f = frame(w, h, [cut + 30, 26, 44, 46], 0, 60000, 0, 1); grid(c, f, [0, 10000, 20000, 30000, 40000, 50000, 60000].filter((v, i) => w > 420 || i % 2 === 0), [0, 0.25, 0.5, 0.75, 1], v => fmt(v), v => fmt(v * 100) + '%'); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    if (!D.beyond) { const a = f.X(M.clamp(D.age5700 - 2 * D.err, 0, 60000)), b = f.X(M.clamp(D.age5700 + 2 * D.err, 0, 60000)); c.fillStyle = 'rgba(122,214,160,.28)'; c.fillRect(a, f.T, Math.max(2, b - a), f.B - f.T); }
    const pts = []; for (let k = 0; k <= 120; k++) pts.push([k * 500, M.left(k * 500)]); curve(c, f, pts, C.gold, 2.6); dot(c, f.X(T), f.Y(M.left(T)), 6, C.cyan);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3T', 'c3M'], go); onRadio('c3h', go); $('#c3New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: one measured age on the curve ───────── */
(() => {
  const cv = $('#c5Cv'); let m = 4550, s = 27, R = null; const lev = () => (radio('c5p') === '95' ? 0.954 : 0.683);
  function sync() {
    s = num('c5S'); R = M.calibrate({ m, s, lev: lev() }); const y = 1950 - m;
    put('#c5Mo', u('bp', fmt(m))); put('#c5So', '± ' + s); put('#c5R', y > 0 ? t('u.ad', { v: y }) : t('u.bc', { v: 1 - y })); put('#c5N', fmt(R.list.length)); put('#c5W', u('y', fmt(R.width))); putHTML('#c5Q', spans(R.list, true) || '—');
    const st = R.none || m < 200 || R.young ? 'young' : R.old || R.list[0][0] > 53000 ? 'old' : M.curveAt((R.list[0][0] + R.list[R.list.length - 1][1]) / 2).sig > 1.5 * s ? 'coarse' : R.list.length > 1 ? 'many' : R.width > 6 * s ? 'wide' : 'one';
    putHTML('#c5Say', t('ch5.say.' + st, { n: fmt(R.list.length), w: fmt(R.width), p: lev() > 0.9 ? 95 : 68, s: fmt(s) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv); if (!R.list.length) return; const old = R.list[0][0], young = R.list[R.list.length - 1][1], pad = Math.max(80, (old - young) * 0.3), a = Math.min(M.END, Math.round(old + pad)), b = Math.max(0, Math.round(young - pad));
    let lo = m - 4 * s, hi = m + 4 * s; const d = Math.max(1, Math.floor((a - b) / 500)); for (let k = a; k >= b; k -= d) { const q = M.curveAt(k); lo = Math.min(lo, q.age - q.sig); hi = Math.max(hi, q.age + q.sig); }
    const f = frame(w, h, [50, 24, 44, 58], -a, -b, Math.max(0, lo), hi), sy = step(hi - lo, 5), ys = []; for (let v = Math.ceil(f.y0 / sy) * sy; v <= hi; v += sy) ys.push(v);
    grid(c, f, fitTicks(c, f, a, b), ys, v => yrS(-v), v => fmt(v)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip();
    c.fillStyle = 'rgba(240,122,109,.14)'; c.fillRect(f.L, f.Y(m + 2 * s), f.R - f.L, f.Y(m - 2 * s) - f.Y(m + 2 * s));
    let top = 0; for (let k = b; k <= a; k++) top = Math.max(top, R.p[k]); const H = (f.B - f.T) * 0.3; c.fillStyle = 'rgba(233,185,73,.35)'; hill(c, f, R.p, 0, a, b, f.B, H, top); c.fillStyle = C.gold; for (const r of R.list) hill(c, f, R.p, 0, r[0], r[1], f.B, H, top);
    c.fillStyle = 'rgba(99,199,230,.35)'; c.beginPath(); for (let k = a; k >= b; k -= d) { const q = M.curveAt(k); c.lineTo(f.X(-k), f.Y(q.age + q.sig)); } for (let k = b; k <= a; k += d) { const q = M.curveAt(k); c.lineTo(f.X(-k), f.Y(q.age - q.sig)); } c.closePath(); c.fill();
    c.fillStyle = 'rgba(240,122,109,.75)'; c.beginPath(); c.moveTo(f.L, f.Y(m - 4 * s)); for (let i = -40; i <= 40; i++) c.lineTo(f.L + (f.R - f.L) * 0.13 * Math.exp(-i * i / 200), f.Y(m + s * i / 10)); c.closePath(); c.fill(); c.restore();
    const pts = []; for (let k = a; k >= b; k -= d) pts.push([-k, M.curveAt(k).age]); curve(c, f, pts, C.cyan, 2);
    let x = f.R - 6; for (const [col, k] of [[C.gold, 'post'], [C.cyan, 'curve'], [C.red, 'meas']]) { const l = t('ch5.cv.' + k); c.font = FONT; const W = c.measureText(l).width; chip(c, x - W, 15, l, col); x -= W + 14; }
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b) => { m = M.clamp(Math.round(a), 0, 50000); setv('c5M', Math.min(m, 12000)); setv('c5T', m); if (b) setv('c5S', b); go(); };
  onIn(['c5S'], go); onIn(['c5M'], () => set(num('c5M'))); $('#c5T').addEventListener('input', () => { const e = $('#c5T'); if (e.value === '') return; m = M.clamp(Math.round(Number(e.value)) || 0, 0, 50000); setv('c5M', Math.min(m, 12000)); go(); }); $('#c5T').addEventListener('change', () => set(m)); onRadio('c5p', go);
  $('#c5O').addEventListener('click', () => set(4550, 27)); $('#c5H').addEventListener('click', () => set(2650, 27)); $('#c5F').addEventListener('click', () => set(2450, 27)); $('#c5L').addEventListener('click', () => set(150, 27)); langHooks.push(sync); sync();
})();

/* ───────── ch6: several samples in a known order ───────── */
(() => {
  const cv = $('#c6Cv'); let seed = 2, A = null, B = null;
  function sync() {
    const o = { from: M.ERA[radio('c6e')], k: num('c6K'), gap: num('c6G'), s: num('c6S'), seed }, mode = radio('c6m'); A = M.ordered(o, 'single'); B = mode === 'single' ? A : M.ordered(o, mode);
    put('#c6Ko', u('n', o.k)); put('#c6Go', u('y', o.gap)); put('#c6So', '± ' + o.s); put('#c6A', u('y', fmt(A.mean))); put('#c6W', u('y', fmt(B.mean))); put('#c6H', `${B.hit} / ${o.k}`);
    putHTML('#c6Say', t('ch6.say.' + mode, { a: fmt(A.mean), b: fmt(B.mean), g: o.gap }) + (B.hit < o.k ? ' ' + t(mode === 'order' && o.gap * (o.k - 1) < 80 ? 'ch6.say.push' : 'ch6.say.miss', { x: o.k - B.hit }) : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), k = B.m.length; let a = 0, b = M.END; for (const l of A.list) for (const r of l) { a = Math.max(a, r[0]); b = Math.min(b, r[1]); } a += 25; b = Math.max(0, b - 25);
    const f = frame(w, h, [30, 26, 44, 34], -a, -b, 0, 1), rh = (f.B - f.T) / k; grid(c, f, fitTicks(c, f, a, b), [], v => yrS(-v), String); axes(c, f, t('ch6.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; dot(c, 12, 13, 4, C.green); c.fillStyle = C.ink; c.fillText(t('ch6.cv.true'), 22, 13); const tw = c.measureText(t('ch6.cv.true')).width + 40; c.fillStyle = C.gold; c.fillRect(tw, 11, 16, 4); c.fillStyle = C.ink; c.fillText(t('ch6.cv.range'), tw + 22, 13);
    let top = 0; for (const p of B.post) for (const q of p) top = Math.max(top, q); let own = 0; for (const p of A.post) for (const q of p) own = Math.max(own, q);
    for (let i = 0; i < k; i++) { const base = f.T + rh * (i + 1) - 6; if (B !== A) { c.fillStyle = 'rgba(99,199,230,.22)'; hill(c, f, A.post[i], A.lo, a, b, base, rh - 14, own); } c.fillStyle = B === A ? 'rgba(99,199,230,.5)' : 'rgba(233,185,73,.5)'; hill(c, f, B.post[i], B.lo, a, b, base, rh - 14, Math.max(own, ...B.post[i])); c.fillStyle = C.gold; for (const r of B.list[i]) c.fillRect(f.X(-r[0]), base + 1, Math.max(2, f.X(-r[1]) - f.X(-r[0])), 3); dot(c, f.X(-B.truth[i]), base, 4, C.green); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(String(i + 1), f.L - 10, base - 8); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6K', 'c6G', 'c6S'], go); onRadio('c6m', go); onRadio('c6e', go); $('#c6New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: a warrior who ate fish ───────── */
(() => {
  const cv = $('#c7Cv'); let D = null; const TRUE = 873, inside = l => { const b = M.toBP(TRUE); return l.some(r => r[0] >= b && r[1] <= b); };
  function sync() {
    D = M.seafood({ part: num('c7P') / 100, R: num('c7R'), s: 27, truth: TRUE }); put('#c7Po', u('pct', num('c7P'))); put('#c7Ro', u('y', fmt(num('c7R')))); put('#c7S', u('y', fmt(D.shift))); putHTML('#c7X', spans(D.raw.list)); putHTML('#c7Y', spans(D.fixed.list));
    putHTML('#c7Say', t('ch7.say.' + (D.shift < 10 ? 'none' : inside(D.raw.list) ? 'in' : 'out'), { s: fmt(D.shift) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv); let a = M.toBP(650), b = M.toBP(1000); for (const l of [D.raw.list, D.fixed.list]) for (const r of l) { a = Math.max(a, r[0] + 20); b = Math.min(b, r[1] - 20); }
    const f = frame(w, h, [30, 26, 44, 26], -a, -b, 0, 1), rh = (f.B - f.T) / 2; grid(c, f, fitTicks(c, f, a, b), [], v => yrS(-v), String); axes(c, f, t('ch7.cv.x'), '');
    [[D.raw, C.red, 'raw'], [D.fixed, C.green, 'fixed']].forEach(([q, col, k], i) => { const base = f.T + rh * (i + 1) - 10; let top = 0; for (let j = b; j <= a; j++) top = Math.max(top, q.p[j]); c.globalAlpha = 0.45; c.fillStyle = col; hill(c, f, q.p, 0, a, b, base, rh - 44, top); c.globalAlpha = 1; for (const r of q.list) c.fillRect(f.X(-r[0]), base + 1, Math.max(2, f.X(-r[1]) - f.X(-r[0])), 4); chip(c, f.L + 8, f.T + rh * i + 14, t('ch7.cv.' + k), col); });
    const x = f.X(-M.toBP(TRUE)); c.strokeStyle = C.ink; c.lineWidth = 1.5; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.setLineDash([]); c.font = FONT; const l = t('ch7.cv.true'), tw = c.measureText(l).width; c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(l, M.clamp(x - tw / 2, 4, w - tw - 4), 15);
  } });
  const go = () => { sync(); S.dirty = true; }, set = (p, r) => { setv('c7P', p); setv('c7R', r); go(); }; onIn(['c7P', 'c7R'], go);
  $('#c7A').addEventListener('click', () => set(0, 400)); $('#c7B').addEventListener('click', () => set(32, 400)); $('#c7C').addEventListener('click', () => set(100, 400)); $('#c7D').addEventListener('click', () => set(30, 2000)); langHooks.push(sync); sync();
})();

/* ───────── ch8: a little foreign carbon ───────── */
(() => {
  const cv = $('#c8Cv'); let real = 50000, p = 0.01, seen = 0; const kind = () => radio('c8k'), show = v => (v < 0 ? t('ch8.post') : u('bp', fmt(v)));
  function sync() {
    real = num('c8T'); p = Math.pow(10, num('c8P')) / 100; seen = M.dirty(real, p, kind()); const off = seen - real, P = p * 100;
    put('#c8To', u('bp', fmt(real))); put('#c8Po', u('pct', fmt(P, P < 0.095 ? 2 : P < 9.95 ? 1 : 0))); put('#c8X', u('bp', fmt(real))); put('#c8Y', show(seen)); put('#c8Z', (off > 0 ? '+' : '') + u('y', fmt(off)));
    putHTML('#c8Say', t('ch8.say.' + (kind() === 'dead' ? 'dead' : seen < 0 ? 'post' : Math.abs(off) < 100 ? 'tiny' : 'pull'), { o: fmt(Math.abs(off)), a: fmt(real), b: fmt(seen) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [30, 26, 44, 56], 0, 60000, 0, 72000), v = [0, 20000, 40000, 60000]; grid(c, f, v, v, x => fmt(x), x => fmt(x)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    curve(c, f, [[0, 0], [60000, 60000]], C.mute, 1.5, [5, 4]); const pts = []; for (let k = 0; k <= 240; k++) pts.push([k * 250, M.dirty(k * 250, p, kind())]); curve(c, f, pts, C.gold, 2.8);
    const x = f.X(real), y0 = f.Y(real), y1 = f.Y(M.clamp(seen, 0, 72000)); c.strokeStyle = C.red; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke(); dot(c, x, y0, 4, C.cyan); dot(c, x, y1, 6, C.gold);
    legend(c, f, [[C.mute, t('ch8.cv.clean')], [C.gold, t('ch8.cv.dirty')]]);
  } });
  const go = () => { sync(); S.dirty = true; }, set = (k, a, b) => { document.querySelector(`input[name="c8k"][value="${k}"]`).checked = true; setv('c8T', a); setv('c8P', Math.log10(b).toFixed(2)); go(); };
  onIn(['c8T', 'c8P'], go); onRadio('c8k', go); $('#c8A').addEventListener('click', () => set('modern', 50000, 1)); $('#c8B').addEventListener('click', () => set('modern', 5000, 1)); $('#c8C').addEventListener('click', () => set('dead', 0, 1)); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
