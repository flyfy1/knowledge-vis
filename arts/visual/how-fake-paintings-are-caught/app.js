/* How fake paintings are caught: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.FakeModels;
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
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const TW = 2 * Math.PI;
const chip = (c, x, y, s, col, align) => { c.font = FONT; c.textAlign = align || 'left'; const w = c.measureText(s).width, l = c.textAlign === 'right' ? x - w : c.textAlign === 'center' ? x - w / 2 : x; c.fillStyle = 'rgba(15,18,25,.85)'; c.fillRect(l - 4, y - 9, w + 8, 18); c.fillStyle = col; c.fillText(s, x, y); };

/* ───────── the strip of verdicts ───────── */
const strip = (sel, rows) => putHTML(sel, rows.map(([label, st]) => `<li class="${st}"><span>${label}</span><b>${t('u.' + st)}</b></li>`).join(''));
const ticked = name => $$(`input[name="${name}"]:checked`).map(e => e.value);

/* ───────── ch3: the lead clock ───────── */
(() => {
  const cv = $('#c3Cv'), YEAR = 1967; let r = null, R = 10, e = 0.1, start = 'usual';
  function sync() {
    R = Math.pow(10, num('c3R')); e = num('c3E') / 100; start = radio('c3s'); r = M.lead({ R, e, start }); const top = isFinite(r.max), y = v => fmt(Math.round(v));
    put('#c3Ro', u('x', fmt(R, R < 9.95 ? 1 : 0))); put('#c3Eo', u('pm', num('c3E')));
    put('#c3Min', r.none ? t('ch3.none') : r.min < 0.5 ? t('ch3.zero') : u('y', y(r.min))); put('#c3Max', r.none ? t('ch3.none') : top ? u('y', y(r.max)) : t('ch3.inf')); put('#c3Not', r.none || !top ? t('ch3.none') : u('yr', String(Math.floor(YEAR - r.max))));
    const mute = !r.none && !top && r.min < 30;
    strip('#c3Strip', [300, 150, 30].map(n => [t('ch3.c' + n), M.claim(r, n)]));
    putHTML('#c3Say', t('ch3.say.' + (r.none ? 'odd' : mute ? 'mute' : !top ? 'old' : r.min < 5 ? 'young' : 'mid'), { m: y(r.max), a: y(r.min) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [46, 16, 44, 52], 0, 350, -0.05, 2), lg = Math.log10;
    grid(c, f, w > 420 ? [0, 50, 100, 150, 200, 250, 300, 350] : [0, 100, 200, 300], [0, 1, 2], x => fmt(x), v => u('x', fmt(Math.pow(10, v)))); axes(c, f, t('ch3.cv.x'), '');
    if (!r.none) { const a = f.X(M.clamp(r.min, 0, 350)), b = f.X(M.clamp(r.max, 0, 350)); c.fillStyle = 'rgba(122,214,160,.2)'; c.fillRect(a, f.T, Math.max(3, b - a), f.B - f.T); }
    const y0 = f.Y(lg(Math.max(0.89, r.lo))), y1 = f.Y(Math.min(2, lg(r.hi))); c.fillStyle = 'rgba(99,199,230,.35)'; c.fillRect(f.L, y1, f.R - f.L, Math.max(2, y0 - y1));
    for (const R0 of M.START[start]) { const p = []; for (let k = 0; k <= 175; k++) p.push([k * 2, lg(M.ratio(k * 2, R0))]); curve(c, f, p, C.gold, 2.4); }
    c.font = FONT; let x = 8, yy = 13; for (const [col, k] of [[C.gold, 'fall'], [C.cyan, 'meas'], [C.green, 'ok']]) { const l = t('ch3.cv.' + k), W = c.measureText(l).width; if (k === 'ok') { yy = 32; x = 8 + c.measureText(t('ch3.cv.y')).width + 14; } c.fillStyle = col; c.fillRect(x, yy - 2, 12, 4); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(l, x + 16, yy); x += W + 28; }
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.y'), 8, 32);
  } });
  const go = () => { sync(); S.dirty = true; }, set = v => { setv('c3R', Math.log10(v).toFixed(2)); go(); };
  onIn(['c3R', 'c3E'], go); onRadio('c3s', go); $('#c3A').addEventListener('click', () => { setv('c3E', 10); set(10); }); $('#c3B').addEventListener('click', () => { setv('c3E', 10); set(2); }); $('#c3C').addEventListener('click', () => { setv('c3E', 10); set(1); }); langHooks.push(sync); sync();
})();

/* ───────── ch4: bomb carbon ───────── */
(() => {
  const cv = $('#c4Cv'), CAN = [1675, 1950]; let H = null, Y = 1866, d = 195, s = 18;
  function words() {
    const out = [], L = []; for (const q of H.list) { const p = L[L.length - 1]; if (p && q[0] - p[1] < 0.6) p[1] = q[1]; else L.push(q.slice()); } const fl = Math.floor;
    L.forEach(([a, b]) => { if (a <= 1956 && H.early) out.push(t('ch4.y.before', { b: fl(b) + 1 })); else if (b >= M.AIR1 && H.late) out.push(t('ch4.y.after', { a: fl(a) })); else out.push(fl(a) === fl(b) ? String(fl(a)) : `${fl(a)}–${fl(b)}`); });
    if (H.early && !L.some(q => q[0] <= 1956)) out.unshift(t('ch4.y.before', { b: 1955 })); if (H.late && !L.some(q => q[1] >= M.AIR1)) out.push(t('ch4.y.after', { a: 2015 }));
    return out.length ? out.map(x => `<span class="nb">${x}</span>`).join(effLang() === 'zh' ? '、' : ', ') : t('ch4.y.none');
  }
  function sync() {
    d = num('c4D') * 10; s = num('c4S') * 10; Y = num('c4Y'); H = M.harvest({ d, s }); const oil = M.oil(H, Y), can = Y >= CAN[0];
    put('#c4Do', u('ex', fmt(d / 10, 1))); put('#c4So', u('pm', fmt(s / 10, 1))); put('#c4Yo', String(Y)); putHTML('#c4H', words()); put('#c4K', t('ch4.y.canvas'));
    strip('#c4Strip', [[t('ch4.c.canvas'), can ? 'yes' : 'no'], [t('ch4.c.oil'), oil]]);
    putHTML('#c4Say', t('ch4.say.' + (H.none ? 'none' : !can ? 'nocanvas' : oil === 'no' ? 'no' : oil === 'odd' ? 'off' : Y < 1955 && H.early ? 'pre' : 'yes'), { y: Y }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), cut = Math.round(h * 0.62), f = frame(w, cut, [34, 14, 26, 46], 1950, 2016, -5, 90);
    grid(c, f, [1950, 1960, 1970, 1980, 1990, 2000, 2010].filter((v, i) => w > 420 || i % 2 === 0), [0, 40, 80], String, v => (v ? '+' : '') + v + '%'); axes(c, f, '', ''); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), 8, 14);
    for (const q of H.list) { c.fillStyle = 'rgba(122,214,160,.3)'; c.fillRect(f.X(q[0]), f.T, Math.max(3, f.X(q[1]) - f.X(q[0])), f.B - f.T); }
    const a = f.Y(M.clamp(H.hi / 10, -5, 90)), b = f.Y(M.clamp(H.lo / 10, -5, 90)); c.fillStyle = 'rgba(99,199,230,.35)'; c.fillRect(f.L, a, f.R - f.L, Math.max(2, b - a));
    curve(c, f, M.AIR.map((v, i) => [M.AIR0 + i, v / 10]), C.gold, 2.6);
    const g = frame(w, h, [cut + 20, 14, 26, 14], 1650, 2020, 0, 1), rows = [[g.T + 26, 'canvas', C.gold], [g.T + 60, 'oil', C.green]];
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(g.L, g.B); c.lineTo(g.R, g.B); c.stroke(); for (const y of w > 420 ? [1650, 1700, 1750, 1800, 1850, 1900, 1950, 2000] : [1700, 1800, 1900, 2000]) { c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(String(y), M.clamp(g.X(y), 16, w - 16), g.B + 14); }
    const bar = (y, p, q, col) => { c.fillStyle = col; c.fillRect(g.X(p), y, Math.max(3, g.X(q) - g.X(p)), 8); };
    bar(rows[0][0], CAN[0], CAN[1], C.gold); if (H.early) bar(rows[1][0], 1650, 1955, C.green); for (const q of H.list) bar(rows[1][0], q[0], q[1], C.green); if (H.late) bar(rows[1][0], 2015, 2020, C.green);
    const x = g.X(Y); c.strokeStyle = C.red; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x, g.T + 4); c.lineTo(x, g.B); c.stroke(); c.setLineDash([]);
    rows.forEach(([y, k, col]) => chip(c, 18, y - 10, t('ch4.cv.' + k), col)); const l = `${t('ch4.cv.sign')} ${Y}`; c.font = FONT; const W = c.measureText(l).width; chip(c, M.clamp(x - W / 2, 6, w - W - 6), g.T - 4, l, C.red);
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b, y) => { setv('c4D', a); setv('c4S', b); setv('c4Y', y); go(); };
  onIn(['c4D', 'c4S', 'c4Y'], go); $('#c4A').addEventListener('click', () => set(19.5, 1.8, 1866)); $('#c4B').addEventListener('click', () => set(0, 0.8, 1866)); $('#c4C').addEventListener('click', () => set(80, 1.8, 1866)); langHooks.push(sync); sync();
})();

/* ───────── ch6: the youngest pigment ───────── */
(() => {
  const cv = $('#c6Cv'), ROWS = M.PIG.filter(p => p.first > 0 && document.querySelector(`input[name="c6p"][value="${p.id}"]`)); let D = null, Y = 1665, found = [];
  function sync() {
    found = ticked('c6p'); Y = num('c6Y'); const where = radio('c6w'); D = M.earliest({ found, where, year: Y }); put('#c6Yo', String(Y));
    put('#c6F', D.first == null ? '—' : D.first < 0 ? t('ch6.old') : String(D.first)); put('#c6B', D.by ? t('ch6.' + D.by) : '—');
    strip('#c6Strip', [[`${t('ch6.c.date')} ${Y}`, D.state === 'none' || D.state === 'silent' || D.state === 'patch' ? 'mute' : D.state]]);
    putHTML('#c6Say', t('ch6.say.' + D.state, { p: D.by ? t('ch6.' + (D.state === 'odd' ? D.late : D.by)) : '', f: D.state === 'odd' ? M.PIG.find(p => p.id === D.late).first : D.first, s: D.shop, y: Y }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 28, 16], 1650, 1960, 0, 1), rh = (f.B - f.T) / ROWS.length; grid(c, f, w > 420 ? [1650, 1700, 1750, 1800, 1850, 1900, 1950] : [1700, 1800, 1900], [], String, String);
    const x = f.X(Y); c.strokeStyle = C.red; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x, f.T - 4); c.lineTo(x, f.B); c.stroke(); c.setLineDash([]);
    ROWS.forEach((p, i) => { const y = f.T + rh * i, on = found.includes(p.id), a = f.X(p.first), b = f.X(p.shop); c.globalAlpha = on ? 1 : 0.4; c.fillStyle = on ? C.gold : C.dimfill; c.fillRect(b, y + rh * 0.56, f.R - b, 9); c.strokeStyle = on ? C.gold : C.mute; c.lineWidth = 1.5; if (b > a) c.strokeRect(a, y + rh * 0.56 + 0.75, b - a, 7.5); c.globalAlpha = 1; const l = `${t('ch6.' + p.id)} ${p.first}`; c.font = FONT; const W = c.measureText(l).width; chip(c, Math.min(a, f.R - W - 4), y + rh * 0.28, l, on ? C.ink : C.mute); });
    const l = `${t('ch6.cv.claim')} ${Y}`; c.font = FONT; const W = c.measureText(l).width; chip(c, M.clamp(x - W / 2, 6, w - W - 6), 13, l, C.red);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6Y'], go); onRadio('c6p', go); onRadio('c6w', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: what a pass is worth ───────── */
(() => {
  const cv = $('#c7Cv'); let seed = 1, o = null, P = null, dots = [];
  function sync() {
    o = { g: num('c7G') / 100, q: num('c7Q') / 100, d: num('c7D') / 100, n: num('c7N') }; P = M.passed(o); dots = M.crowd({ ...o, seed });
    for (const [k, v] of [['G', o.g], ['Q', o.q], ['D', o.d]]) put(`#c7${k}o`, u('pct', fmt(v * 100))); put('#c7No', String(o.n));
    const p = fmt(P.good * 100), T = fmt(P.roof * 100); put('#c7L', `${fmt(P.left * 200)} / 200`); put('#c7P', u('pct', p)); put('#c7T', u('pct', T));
    putHTML('#c7Say', t('ch7.say.' + (o.n === 0 ? 'zero' : o.q === 0 ? 'all' : P.roof - P.good < 0.02 ? 'flat' : 'rise'), { n: o.n, g: fmt(o.g * 100), p, t: T }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), COL = { orig: C.gold, old: C.violet, late: C.red }; c.font = FONT; let x = 10, y = 13; for (const k of ['orig', 'old', 'late']) { const l = t('ch7.cv.' + k), W = c.measureText(l).width + 26; if (x + W > w && x > 10) { x = 10; y += 18; } dot(c, x + 4, y, 4, COL[k]); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(l, x + 13, y); x += W; }
    const top = y + 14, cols = w > 420 ? 40 : 25, rows = 200 / cols, g = Math.min((w - 20) / cols, h * 0.36 / rows), x0 = (w - g * cols) / 2;
    dots.forEach((q, i) => { const a = x0 + g * (i % cols + 0.5), b = top + g * (Math.floor(i / cols) + 0.5); if (q.gone) { c.strokeStyle = C.dimfill; c.lineWidth = 1; c.beginPath(); c.arc(a, b, g * 0.3, 0, TW); c.stroke(); } else dot(c, a, b, g * 0.36, COL[q.kind]); });
    const f = frame(w, h, [top + g * rows + 32, 16, 44, 46], 0, 8, 0, 1); grid(c, f, [0, 2, 4, 6, 8], [0, 0.5, 1], String, v => fmt(v * 100) + '%'); axes(c, f, t('ch7.cv.x'), ''); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), 10, f.T - 14);
    curve(c, f, [[0, P.roof], [8, P.roof]], C.violet, 1.8, [6, 4]); const pts = []; for (let k = 0; k <= 8; k++) pts.push([k, M.passed({ ...o, n: k }).good]); curve(c, f, pts, C.gold, 2.4); pts.forEach(p => dot(c, f.X(p[0]), f.Y(p[1]), p[0] === o.n ? 6 : 3, p[0] === o.n ? C.cyan : C.gold));
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7N', 'c7G', 'c7Q', 'c7D'], go); $('#c7New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch8: which histories are left ───────── */
(() => {
  let shown = false; const key = (k, v) => t('ch8.o.' + (k === 'lead' ? 'l' + v : v));
  function sync() {
    const work = Number(radio('c8w')), site = radio('c8s'), tests = ticked('c8t'), left = M.remain({ work, tests, site }), h = M.WORKS[work];
    $$('input[name="c8t"]').forEach(e => { e.disabled = !e.checked && tests.length >= 3; });
    putHTML('#c8Found', tests.map(k => `<li><span>${t('ch8.t.' + k)}</span><b>${key(k, M.says(h, k, site))}</b></li>`).join(''));
    put('#c8N', `${left.length} / ${M.HIST.length}`); putHTML('#c8Strip', M.HIST.map(k => { const on = left.includes(k); return `<li class="${on ? 'yes' : 'no out'}"><span>${t('ch8.h.' + k)}</span><b>${t(on ? 'ch8.in' : 'ch8.out')}</b></li>`; }).join(''));
    const st = !tests.length ? 'none' : left.length === 1 ? 'one' : left.length === 2 && left[0] === 'master' && left[1] === 'pupil' ? 'twin' : 'many', touched = site === 'patch' && tests.some(k => ['pigment', 'lead', 'carbon'].includes(k));
    putHTML('#c8Say', t('ch8.say.' + st, { n: left.length, h: t('ch8.h.' + left[0]) }) + (touched ? ' ' + t('ch8.say.patch') : ''));
    const a = $('#c8Ans'); a.hidden = !shown; put('#c8Ans', t('ch8.ans', { h: t('ch8.h.' + h) }));
  }
  onRadio('c8t', sync); onRadio('c8s', sync); onRadio('c8w', () => { shown = false; sync(); }); $('#c8Show').addEventListener('click', () => { shown = true; sync(); }); langHooks.push(sync); sync();
})();

/* ───────── ch10: what the classifier was shown ───────── */
(() => {
  const cv = $('#c10Cv'); let seed = 1, D = null, r = 1.4;
  function sync() {
    r = num('c10R'); const show = radio('c10s'); D = M.learn({ show, r, seed }); put('#c10Ro', fmt(r, 1)); const p = v => fmt(v * 100), a = D.acc; put('#c10A', u('pct', p(a.artist))); put('#c10O', u('pct', p(a.others))); put('#c10I', u('pct', p(a.imit)));
    const st = show === 'others' ? (a.imit >= 0.7 ? 'far' : 'blind') : a.others < 0.8 && a.imit >= 0.7 ? 'narrow' : a.imit < 0.7 ? 'close' : 'better';
    putHTML('#c10Say', t('ch10.say.' + st, { i: p(a.imit), o: p(a.others), m: p(1 - a.artist) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), T = 26, B = h - 26, sc = Math.min(w / 11, (B - T) / 10.4), X = x => w / 2 + x * sc, Y = y => (T + B) / 2 - y * sc, g = 6;
    c.save(); c.beginPath(); c.rect(0, T, w, B - T); c.clip(); c.fillStyle = 'rgba(122,214,160,.16)'; for (let a = 0; a < w; a += g) for (let b = T; b < B; b += g) if (M.score(D.w, [(a + g / 2 - w / 2) / sc, ((T + B) / 2 - b - g / 2) / sc]) >= 0.5) c.fillRect(a, b, g, g);
    for (const [k, col] of [['others', C.cyan], ['artist', C.gold], ['imit', C.red]]) D.test[k].slice(0, 90).forEach(p => dot(c, X(p[0]), Y(p[1]), 2.8, col)); c.restore();
    c.strokeStyle = C.line; c.strokeRect(0.5, T, w - 1, B - T); c.font = FONT; let x = 8; for (const [k, col] of [['artist', C.gold], ['others', C.cyan], ['imit', C.red]]) { const l = t('ch10.cv.' + k); dot(c, x + 4, 13, 4, col); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(l, x + 12, 13); x += c.measureText(l).width + 26; }
    c.textAlign = 'right'; c.fillText(t('ch10.cv.x') + ' →', w - 8, h - 12); c.textAlign = 'left'; c.fillText('↑ ' + t('ch10.cv.y'), 8, h - 12);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c10R'], go); onRadio('c10s', go); $('#c10New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
