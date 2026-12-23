/* How calendars keep time: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CalendarModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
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

const TW = 2 * Math.PI, REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

/* dates in the reader's language */
const gd = j => { const q = M.gOf(j); return t('u.date', { y: q.y, m: t('mon.' + q.m), d: q.d }); };
const md = j => { const q = M.gOf(j); return t('u.md', { m: t('mon.' + q.m), d: q.d }); };
const lmon = (m, leap) => leap ? t('u.leap', { m: t('lm.' + m) }) : t('lm.' + m);
const lday = q => t('u.lunar', { y: q.y, m: lmon(q.m, q.leap), d: t('ld.' + q.d) });
const signed = (x, d) => (x > 0 ? '+' : '') + fmt(x, d);

/* ───────── ch1: leap rules ───────── */
(() => {
  const cv = $('#c1Cv'); let R = null;
  function sync() {
    const rule = radio('c1r'), n = num('c1N'); R = M.drift(rule, n); const e = R.end, a = Math.abs(e);
    put('#c1No', u('years', fmt(n))); put('#c1Y', fmt(M.RULE_YEAR[rule], rule === 'none' ? 0 : rule === 'full' ? 4 : 2)); put('#c1L', fmt(R.leaps)); put('#c1E', u('days', signed(e, 1))); put('#c1P', u('years', fmt(rule === 'full' ? Math.round(R.perDay / 1000) * 1000 : Math.round(R.perDay))));
    putHTML('#c1Say', t('ch1.say.' + (a < 1 ? 'ok' : e > 0 ? 'late' : 'early'), { n: fmt(n), d: fmt(a, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = R.pts, N = P.length - 1; let lo = Math.min(-1.5, ...P), hi = Math.max(1.5, ...P); const pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
    const f = frame(w, h, [30, 16, 42, 52], 0, N, lo, hi), sy = ticks(hi - lo, 5)[1], ys = [], sx = ticks(N, w < 460 ? 4 : 8)[1], xs = [];
    for (let v = Math.ceil(lo / sy) * sy; v <= hi; v += sy) ys.push(Math.abs(v) < 1e-9 ? 0 : v); for (let v = 0; v <= N; v += sx) xs.push(v);
    grid(c, f, xs, ys, v => fmt(v), v => signed(v, sy < 1 ? 1 : 0)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    c.strokeStyle = C.green; c.setLineDash([5, 4]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke(); c.setLineDash([]);
    curve(c, f, P.map((v, i) => [i, v]), C.gold, N > 1000 ? 1.3 : 2); dot(c, f.X(N), f.Y(P[N]), 5, C.red);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c1N'], go); onRadio('c1r', go); langHooks.push(sync); sync();
})();

/* ───────── ch2: whole months in whole years ───────── */
(() => {
  const cv = $('#c2Cv'), ALL = []; for (let n = 1; n <= 40; n++) ALL.push(M.cycle(n)); let K = null;
  const gap = e => Math.abs(e) < 1 ? u('hours', fmt(Math.abs(e) * 24, 1)) : u('days', fmt(Math.abs(e), 1));
  function sync() {
    const n = num('c2N'); K = ALL[n - 1]; put('#c2No', u('years', n)); put('#c2X', fmt(K.exact, 2)); put('#c2M', String(K.months)); put('#c2L', String(K.extra)); put('#c2E', gap(K.err));
    putHTML('#c2Say', t('ch2.say.' + (Math.abs(K.err) < 0.5 ? 'best' : Math.abs(K.err) < 2 ? 'good' : 'bad'), { n, m: K.months, e: gap(K.err) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 42, 44], 0, 41, -16, 16);
    grid(c, f, w < 460 ? [10, 20, 30, 40] : [5, 10, 15, 20, 25, 30, 35, 40], [-15, -10, -5, 0, 5, 10, 15], v => fmt(v), v => signed(v, 0)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const bw = Math.max(3, (f.R - f.L) / 41 * 0.66);
    for (const q of ALL) { const x = f.X(q.N), y = f.Y(q.err), z = f.Y(0), on = q.N === K.N, small = Math.abs(q.err) < 0.5; c.fillStyle = on ? C.gold : small ? C.green : C.dimfill; c.fillRect(x - bw / 2, Math.min(y, z), bw, Math.max(2, Math.abs(y - z))); if (on || small) dot(c, x, z, 4.5, on ? C.gold : C.green); }
  } });
  onIn(['c2N'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch6: three new years on one solar year ───────── */
(() => {
  const cv = $('#c6Cv'), COL = { zh: C.gold, heb: C.violet, isl: C.green }, KEY = ['zh', 'heb', 'isl']; let Y = 2026, a = 0, b = 0, W = [];
  const on = k => $('#c6' + k).checked;
  function sync() {
    Y = num('c6Y'); a = M.clamp(Y - 20, 1929, 2060); b = a + 40; W = []; for (let y = a; y <= b; y++) W.push([y, M.newYears(y)]);
    const N = M.newYears(Y); put('#c6Yo', String(Y)); put('#c6Z', md(N.zh)); put('#c6H', md(N.heb)); put('#c6I', N.isl.map(md).join(t('u.and')));
    const span = k => { const d = W.map(q => M.doy(q[1][k])); return Math.max(...d) - Math.min(...d) + 1; };
    putHTML('#c6Say', t('ch6.say', { a, b, z: span('zh'), h: span('heb') }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [48, 12, 42, 48], 0, 366, b + 1, a - 1), st = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365], ys = []; for (let y = Math.ceil(a / 10) * 10; y <= b; y += 10) ys.push(y);
    c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.textAlign = 'center'; st.forEach((d, i) => { const x = f.X(d); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); if (i < 12) { c.fillStyle = C.mute; c.fillText(String(i + 1), (x + f.X(st[i + 1])) / 2, f.B + 14); } });
    c.textAlign = 'right'; for (const y of ys) { c.fillStyle = C.mute; c.fillText(String(y), f.L - 8, f.Y(y)); }
    c.fillStyle = 'rgba(235,232,224,.12)'; c.fillRect(f.L, f.Y(Y) - 5, f.R - f.L, 10); axes(c, f, t('ch6.cv.x'), '');
    for (const [y, q] of W) for (const k of KEY) if (on(k)) for (const j of [].concat(q[k])) dot(c, f.X(M.doy(j) - 0.5), f.Y(y), y === Y ? 5.5 : 3, COL[k]);
    legend(c, { L: 4, R: w - 4, T: 2 }, KEY.filter(on).map(k => [COL[k], t('ch6.cv.' + k), true]));
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6Y'], go); KEY.forEach(k => $('#c6' + k).addEventListener('change', go)); langHooks.push(sync); sync();
})();

/* ───────── ch8: the Sun's ring and the days between terms ───────── */
(() => {
  const cv = $('#c8Cv'); let T = null, lon = 0, last = null, next = null;
  function sync() {
    const y = num('c8Y'), sl = $('#c8D'), top = M.leapG(y) ? 366 : 365; if (Number(sl.max) !== top) sl.max = String(top);
    const j = M.jdnG(y, 1, 1) + num('c8D') - 1, jde = j - 8 / 24 + M.deltaT(y) / 86400; T = M.terms(y); lon = M.sunLong(jde);
    const P = [M.terms(y - 1)[23], ...T]; let i = 0; while (i < P.length - 2 && P[i + 1].day <= j) i++; last = P[i]; next = P[i + 1];
    put('#c8Yo', String(y)); put('#c8Do', md(j)); put('#c8L', u('deg', fmt(lon, 1))); put('#c8A', t('term.' + last.deg)); put('#c8B', t('term.' + next.deg)); put('#c8G', u('days', fmt(next.jd - last.jd, 2)));
    const near = [last, next].find(q => M.doubtful(q.jd));
    putHTML('#c8Say', t('ch8.say.' + (near ? 'doubt' : last.day === j ? 'on' : 'in'), { a: t('term.' + (near || last).deg), b: t('term.' + next.deg), d: next.day - j, da: md((near || last).day), db: md(next.day) }) + (near && M.HKO_TERM.includes(near.day) ? ' ' + t('ch8.say.hko', { d: md(near.day - 1) }) : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), wide = w > 600, bw = wide ? w * 0.44 : w, bh = wide ? h : h * 0.55, cx = bw / 2, cy = bh / 2, R = Math.min(bw * 0.27, bh * 0.36);
    c.strokeStyle = C.line; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, R, 0, TW); c.stroke();
    for (let d = 0; d < 360; d += 15) { const a = d * M.D2R, big = d % 30 === 0, r = R + (big ? 8 : 5); c.strokeStyle = big ? C.gold : C.cyan; c.lineWidth = big ? 2.5 : 1.5; c.beginPath(); c.moveTo(cx + (R - (big ? 8 : 5)) * Math.cos(a), cy - (R - (big ? 8 : 5)) * Math.sin(a)); c.lineTo(cx + r * Math.cos(a), cy - r * Math.sin(a)); c.stroke(); }
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.d0'), cx + R + 14, cy); c.textAlign = 'right'; c.fillText(t('ch8.cv.d180'), cx - R - 14, cy); c.textAlign = 'center'; c.fillText(t('ch8.cv.d90'), cx, cy - R - 20); c.fillText(t('ch8.cv.d270'), cx, cy + R + 20);
    dot(c, cx, cy, 7, C.cyan); const a = lon * M.D2R, sx = cx + R * Math.cos(a), sy = cy - R * Math.sin(a); c.strokeStyle = C.gold; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(cx, cy); c.lineTo(sx, sy); c.stroke(); c.setLineDash([]); dot(c, sx, sy, 10, C.gold);
    const f = wide ? frame(w, h, [34, 16, 44, bw + 50], 0, 25, 14, 16.4) : frame(w, h, [bh + 32, 12, 42, 46], 0, 25, 14, 16.4), y = num('c8Y'), pts = T.slice(0, 24).map((q, i) => [i + 1, T[i + 1].jd - q.jd]);
    grid(c, f, [], [14, 15, 16], null, v => fmt(v, 0)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    c.textAlign = 'center'; c.fillStyle = C.mute; for (const i of [1, 7, 13, 19]) c.fillText(String(M.gOf(T[i - 1].day).m), f.X(i), f.B + 14);
    curve(c, f, pts, C.dimfill, 1.5); const cur = T.findIndex(q => q.jd === last.jd); pts.forEach((p, i) => dot(c, f.X(p[0]), f.Y(p[1]), i === cur ? 6 : 3.5, i === cur ? C.gold : C.cyan));
  } });
  onIn(['c8D', 'c8Y'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: find the leap month ───────── */
(() => {
  const cv = $('#c9Cv'); let Q = null, rule = 'std';
  function sync() {
    const y = num('c9Y'); rule = radio('c9r'); Q = M.sui(y); const empty = Q.months.filter((m, i) => i > 0 && !m.mid.length), n = empty.length;
    put('#c9Yo', t('ch9.span', { a: y - 1, b: y })); put('#c9N', String(Q.n)); put('#c9E', String(n)); const L = Q.months.find(m => m.leap); put('#c9L', L ? lmon(L.no, true) : t('none'));
    const v = { n: Q.n, e: n, l: L ? lmon(L.no, true) : '', d: L ? gd(L.start) : '', x: empty.map(m => gd(m.start)).join(t('u.and')) };
    putHTML('#c9Say', t('ch9.say.' + (rule === 'naive' && (Q.n === 12 && n || n > 1) ? 'wrong' : Q.n === 13 ? (n > 1 ? 'first' : 'leap') : n ? 'fake' : 'none'), v) + [...Q.months, Q.next].filter(m => M.doubtful(m.jd)).map(m => ' ' + t('ch9.say.' + (M.HKO_MONTH.includes(m.start) ? 'hko' : 'doubt'), { d: gd(m.start), a: gd(m.start - 1) })).join(''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), rows = [...Q.months, Q.next], rh = (h - 40) / 14, wide = w > 560, x0 = wide ? 190 : 104, x1 = wide ? w - 210 : w - 90, X = d => x0 + (x1 - x0) * d / 30;
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch9.cv.month'), 10, 14); c.fillText(t('ch9.cv.track'), x0, 14); c.textAlign = 'right'; c.fillText(t('ch9.cv.mid'), w - 8, 14);
    rows.forEach((m, i) => {
      const y = 36 + rh * i, last = i === rows.length - 1, bare = !m.mid.length && !last && i > 0, leap = rule === 'naive' ? bare : m.leap;
      if (leap) { c.fillStyle = 'rgba(240,122,109,.16)'; c.fillRect(4, y - rh / 2 + 1, w - 8, rh - 2); }
      c.textAlign = 'left'; c.fillStyle = leap ? C.red : i === 0 || last ? C.gold : C.ink; c.fillText(rule === 'naive' && leap ? t('ch9.cv.leapq') : lmon(m.no, m.leap), 10, y);
      if (wide) { c.fillStyle = C.mute; c.fillText(md(m.start), 108, y); }
      c.strokeStyle = last ? C.grid : C.dimfill; c.lineWidth = 7; c.beginPath(); c.moveTo(X(0), y); c.lineTo(X(m.len), y); c.stroke();
      for (const z of m.mid) { dot(c, X(z.day - m.start + 0.5), y, 5, z.deg === 270 ? C.gold : C.cyan); }
      const lab = m.mid; c.textAlign = 'right'; c.fillStyle = bare ? C.red : C.mute; c.fillText(bare ? t('ch9.cv.no') : lab.map(z => wide && lab.length === 1 ? t('term.' + z.deg) : z.deg + '°').join(' + '), w - 8, y);
    });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9Y'], go); onRadio('c9r', go); $$('[data-c9]').forEach(b => b.addEventListener('click', () => { setv('c9Y', b.dataset.c9); go(); })); langHooks.push(sync); sync();
})();

/* ───────── ch11: converter, 1929-2100, Beijing time ───────── */
(() => {
  const LO = M.jdnG(1929, 1, 1), HI = M.jdnG(2100, 12, 31); let J = M.jdnG(2025, 7, 25), bad = null;
  const val = id => { const v = document.getElementById(id).value.trim(); return /^\d+$/.test(v) ? Number(v) : NaN; };
  function fill(skip) {
    const g = M.gOf(J), q = M.toLunar(J); if (skip !== 'g') { setv('cgY', g.y); setv('cgM', g.m); setv('cgD', g.d); } if (skip !== 'l') { setv('clY', q.y); setv('clM', q.m); setv('clD', q.d); $('#clL').checked = q.leap; }
  }
  // where the Observatory's table differs, give its answer beside ours; near midnight without a difference, a plain warning
  function warn(q, Y, real, far) {
    const p = M.toLunarHKO(J), g = M.fromLunarHKO(q.y, q.m, q.leap, q.d), here = p.d !== q.d || p.m !== q.m || g !== J, leap = q.leap && M.leapOf(Y) === q.m, b = far ? null : M.fromLunarHKO(Y, q.m, leap, q.d), there = !far && b !== real; let s = '';
    if (here) s += ' ' + t('ch11.alt.date', { a: gd(J), l: lday(p) }) + (g === null ? '' : ' ' + t('ch11.alt.back', { l: lday(q), a: gd(g) }));
    if (there) s += ' ' + (b === null ? t('ch11.alt.nob', { y: Y }) : t(real === null ? 'ch11.alt.bonly' : 'ch11.alt.b', { y: Y, b: gd(b) }));
    if (s) return s.trim() + ' ' + t('ch11.alt.why') + ' ';
    const same = real !== null ? real : far ? null : M.fromLunar(Y, q.m, leap, 29); return M.monthDoubt(J) || (same !== null && M.monthDoubt(same)) ? t('ch11.doubt') + ' ' : '';
  }
  function missing() { const y = val('clY'), m = val('clM'), d = val('clD'), g = M.fromLunarHKO(y, m, $('#clL').checked, d), e = M.fromLunar(y, m, $('#clL').checked, 29); return g !== null ? ' ' + t('ch11.alt.only', { a: gd(g) }) + ' ' + t('ch11.alt.why') : d === 30 && e !== null && M.monthDoubt(e) ? ' ' + t('ch11.doubt') : ''; }
  function sync() {
    const Y = num('c11Y'); put('#c11Yo', String(Y)); ['#c11G', '#c11W', '#c11L', '#c11B'].forEach(k => { if (bad) put(k, '—'); });
    if (bad) { putHTML('#c11Say', t('ch11.say.' + bad) + (bad === 'badl' ? missing() : '')); return; }
    const q = M.toLunar(J), lens = t(q.len === 30 ? 'ch11.long' : 'ch11.short'); let real = M.fromLunar(Y, q.m, q.leap, q.d), note = 'plain';
    if (real === null && q.leap) { const alt = M.fromLunar(Y, q.m, false, q.d); note = 'leap'; real = alt; } if (real === null) note = 'thirty';
    const far = real !== null && real > HI; if (far) { real = null; note = 'late'; }
    put('#c11G', gd(J)); put('#c11W', t('wd.' + M.wday(J)) + t('u.sep') + lens); put('#c11L', lday(q)); put('#c11B', far ? '—' : real === null ? t('none') : gd(real));
    const lp = M.leapOf(q.y), v = { a: gd(J), l: lday(q), y: Y, b: real === null ? '' : gd(real), m: lmon(q.m, q.leap), n: lmon(q.m, false) };
    putHTML('#c11Say', warn(q, Y, real, far) + t('ch11.say.' + note, v) + ' ' + t(lp ? 'ch11.leapyes' : 'ch11.leapno', { y: q.y, m: lp ? lmon(lp, true) : '' }));
  }
  function fromG() { const y = val('cgY'), m = val('cgM'), d = val('cgD'), j = M.jdnG(y, m, d), g = M.gOf(j); bad = !(m >= 1 && m <= 12 && d >= 1 && g.y === y && g.m === m && g.d === d) ? 'badg' : j < LO || j > HI ? 'range' : null; if (!bad) { J = j; fill('g'); } sync(); }
  function fromL() { const y = val('clY'), m = val('clM'), d = val('clD'), leap = $('#clL').checked; if (!(y >= 1928 && y <= 2100)) { bad = 'range'; sync(); return; } const j = M.fromLunar(y, m, leap, d); bad = j === null ? (leap && M.leapOf(y) !== m ? 'noleap' : 'badl') : j < LO || j > HI ? 'range' : null; if (!bad) { J = j; fill('l'); } sync(); }
  onIn(['cgY', 'cgM', 'cgD'], fromG); onIn(['clY', 'clM', 'clD'], fromL); $('#clL').addEventListener('change', fromL); onIn(['c11Y'], sync);
  fill(); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
