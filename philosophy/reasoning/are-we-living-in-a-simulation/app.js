/* Are we living in a simulation: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SimModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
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

const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const go2 = (S, sync) => () => { sync(); S.dirty = true; };
const seg = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };

const pct = (v, d = 0) => u('pct', fmt(v * 100, d));

/* sliders that step 1, 2, 5, 10 … ; position 0 of a share is a plain zero */
const step125 = (i, e0) => [1, 2, 5][((i % 3) + 3) % 3] * 10 ** (Math.floor(i / 3) + e0);
const shareAt = i => (i <= 0 ? 0 : step125(i - 1, -6)), countAt = i => step125(i, 0);
const per = v => u('pct', M.pc(v)), big = v => M.big(v), ten = e => '10' + M.sup(e);
const times = v => u('times', big(v));
/* a time in words: seconds, minutes, hours, days, years */
function span(s) { const Y = M.YEAR; const [k, d] = s < 60 ? ['sec', 1] : s < 3600 ? ['min', 60] : s < 86400 ? ['hour', 3600] : s < Y ? ['day', 86400] : ['yr', Y]; return u(k, big(s / d)); }

/* ───────── ch2: the formula ───────── */
(() => {
  const cv = $('#c2Cv'), read = () => ({ p: shareAt(num('c2P')), i: shareAt(num('c2I')), n: countAt(num('c2N')) });
  function sync() {
    const P = read(), r = M.three(P.p, P.i, P.n), yes = [r.p1, r.p2, r.p3], k = yes.filter(Boolean).length;
    put('#c2Po', per(P.p)); put('#c2Io', per(P.i)); put('#c2No', u('copies', big(P.n))); put('#c2F', per(P.p * P.i)); put('#c2S', per(r.s));
    [['#c2A', r.p1], ['#c2B', r.p2], ['#c2C', r.p3]].forEach(([id, v]) => put(id, t('ch2.say.' + (v ? 'yes' : 'no'))));
    const list = [1, 2, 3].filter((x, j) => yes[j]).map(x => '(' + x + ')').join(t('ch2.say.and'));
    putHTML('#c2Say', t('ch2.say.in', { p: per(P.p), i: per(P.i), n: big(P.n), s: per(r.s) }) + ' ' + t('ch2.say.' + (k ? 'some' : 'none'), { l: list }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), s = M.share(P.p * P.i, P.n), v = P.p * P.i * P.n;
      /* a hundred minds */
      const cell = Math.min(16, (w - 24) / 25), n = Math.round(s * 100), ox = (w - cell * 25) / 2; label(c, t('ch2.cv.minds'), ox, 14, C.mute);
      for (let i = 0; i < 100; i++) { c.fillStyle = i < n ? C.violet : C.gold; c.fillRect(ox + (i % 25) * cell + 1, 28 + Math.floor(i / 25) * cell + 1, cell - 2, cell - 2); }
      const y0 = 28 + 4 * cell; let x = ox; [[C.violet, 'sim'], [C.gold, 'real']].forEach(([col, k]) => { c.fillStyle = col; c.fillRect(x, y0 + 10, 10, 10); const m = t('ch2.cv.' + k); label(c, m, x + 16, y0 + 15, C.mute); x += c.measureText(m).width + 34; });
      /* the curve */
      const f = frame(w, h, [y0 + 52, 18, 40, 46], -6, 9, 0, 1), pts = []; for (let e = -6; e <= 9.001; e += 0.05) pts.push([e, M.share(1, 10 ** e)]);
      grid(c, f, [-6, -3, 0, 3, 6, 9], [0, 0.5, 1], e => (e ? ten(e) : '1'), q => fmt(q * 100, 0) + '%'); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y')); curve(c, f, pts, C.violet, 2.5);
      const e = v > 0 ? Math.max(-6, Math.min(9, Math.log10(v))) : -6; dot(c, f.X(e), f.Y(s), 6, C.ink);
    }
  });
  onIn(['c2P', 'c2I', 'c2N'], go2(S, sync)); langHooks.push(sync); sync();
})();

/* ───────── ch2: worlds of unequal size ───────── */
(() => {
  const cv = $('#c2bCv'); let ex = null;
  const read = () => ex || { f: shareAt(num('c2bF')), n: countAt(num('c2bN')), r: countAt(num('c2bR')) };
  function sync() {
    const P = read(), q = M.unequal(P.f, P.n, P.r), a = q.formula, b = q.sim;
    put('#c2bFo', per(P.f)); put('#c2bNo', u('copies', big(P.n))); put('#c2bRo', times(P.r)); put('#c2bA', per(a)); put('#c2bB', per(b));
    putHTML('#c2bSay', t('ch2.b.say.' + (Math.abs(a - b) < 0.005 ? 'same' : a >= 0.5 && b < 0.495 ? 'flip' : 'less'), { a: per(a), b: per(b) }) + (ex ? ' ' + t('ch2.b.say.ex') : ''));
  }
  const S = reg(cv, {
    draw() {
      const { c, w } = fit(cv), P = read(), q = M.unequal(P.f, P.n, P.r), W = w - 24;
      const bar = (y, name, parts) => { label(c, name, 12, y - 12, C.mute); let x = 12; for (const [v, col] of parts) { c.fillStyle = col; c.fillRect(x, y, v * W, 30); x += v * W; } };
      bar(34, t('ch2.b.cv.a'), [[q.formula, C.violet], [1 - q.formula, C.gold]]); bar(100, t('ch2.b.cv.b'), [[q.sim, C.violet], [q.run, C.gold], [q.other, C.cyan]]);
      let x = 12, y = 152; [[C.violet, 'sim'], [C.gold, 'run'], [C.cyan, 'other']].forEach(([col, k]) => { const m = t('ch2.b.cv.' + k), mw = c.measureText(m).width; if (x + 16 + mw > w - 6) { x = 12; y += 20; } c.fillStyle = col; c.fillRect(x, y - 5, 10, 10); label(c, m, x + 16, y, C.mute); x += mw + 34; });
    }
  });
  const go = go2(S, sync); onIn(['c2bF', 'c2bN', 'c2bR'], () => { ex = null; go(); });
  $('#c2bEx').addEventListener('click', () => { ex = { f: 0.99, n: 1000, r: 99 * (99 * 1000 - 1) }; setv('c2bF', 19); setv('c2bN', 9); setv('c2bR', 21); go(); });
  $('#c2bClr').addEventListener('click', () => { ex = null; setv('c2bF', 13); setv('c2bN', 9); setv('c2bR', 3); go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch3: doubt sets the ceiling ───────── */
(() => {
  const cv = $('#c3Cv'), read = () => ({ b: num('c3B') / 100, a: num('c3L'), n: num('c3N') });
  function sync() {
    const P = read(), r = M.average(P.b, P.a, P.n), top = 1 - P.b;
    put('#c3Bo', per(P.b)); put('#c3Lo', P.a ? per(10 ** -P.a) : per(1)); put('#c3No', u('copies', big(10 ** P.n))); put('#c3Top', per(top)); put('#c3All', per(r.all));
    putHTML('#c3Say', t('ch3.say.' + (P.b === 1 ? 'zero' : P.b === 0 && r.all > 0.99 ? 'sure' : top - r.all < 0.01 ? 'cap' : 'below'), { t: per(top), v: per(r.all), b: per(P.b) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), f = frame(w, h, [44, 18, 36, 48], 0, 12, 0, 1), pts = []; for (let n = 0; n <= 12.001; n += 0.1) pts.push([n, M.average(P.b, P.a, n).all]);
      grid(c, f, w < 420 ? [0, 3, 6, 9, 12] : [0, 2, 4, 6, 8, 10, 12], [0, 0.25, 0.5, 0.75, 1], e => (e ? ten(e) : '1'), q => fmt(q * 100, 0) + '%'); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const y = f.Y(1 - P.b); seg(c, [f.L, y], [f.R, y], C.gold, 2, [6, 5]); label(c, t('ch3.cv.top'), f.R - 4, y - 12, C.gold, 'right');
      curve(c, f, pts, C.violet, 3); dot(c, f.X(P.n), f.Y(M.average(P.b, P.a, P.n).all), 6, C.ink);
    }
  });
  onIn(['c3B', 'c3L', 'c3N'], go2(S, sync)); langHooks.push(sync); sync();
})();

/* ───────── ch4: a thousand Sleeping Beauties ───────── */
(() => {
  const cv = $('#c4Cv'), RUNS = 1000; let seed = 1, R;
  function sync() {
    const k = num('c4K'); R = M.beauty(k, RUNS, seed); const a = R.heads / RUNS, b = R.heads / R.wakings, v = { r: fmt(RUNS, 0), h: fmt(R.heads, 0), w: fmt(R.wakings, 0), a: u('pct', fmt(a * 100, 1)), b: u('pct', fmt(b * 100, 1)) };
    put('#c4Ko', u('wake', k)); put('#c4H', v.h + ' / ' + v.r); put('#c4W', v.w); put('#c4A', v.a); put('#c4B', v.b); putHTML('#c4Say', t('ch4.say.' + (k === 1 ? 'one' : 'both'), v));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), k = num('c4K'), rows = 8, dy = Math.min(17, (h - 150) / rows), n = Math.min(R.list.length, rows * 2), col = w / 2, r = Math.min(5, (col - 62) / k / 2.6);
      label(c, t('ch4.cv.first', { n }), 12, 14, C.mute);
      for (let i = 0; i < n; i++) { const x = 12 + Math.floor(i / rows) * col, y = 38 + (i % rows) * dy, head = R.list[i]; label(c, t('ch4.cv.' + (head ? 'h' : 't')), x, y, head ? C.gold : C.cyan); for (let j = 0; j < (head ? 1 : k); j++) dot(c, x + 46 + j * r * 2.6, y, r, head ? C.gold : C.cyan); }
      const bar = (y, key, v, mark, cl) => { const W = w - 24; label(c, t('ch4.cv.' + key), 12, y - 11, C.mute); c.fillStyle = C.dimfill; c.fillRect(12, y, W, 18); c.fillStyle = cl; c.fillRect(12, y, W * v, 18); seg(c, [12 + W * mark, y - 3], [12 + W * mark, y + 21], C.ink, 2, [3, 3]); };
      bar(h - 84, 'runs', R.heads / RUNS, 0.5, C.gold); bar(h - 32, 'wakes', R.heads / R.wakings, M.byWaking(k), C.cyan);
    }
  });
  const go = go2(S, sync); onIn(['c4K'], go); $('#c4New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: operations and time ───────── */
(() => {
  const cv = $('#c5Cv'), read = () => ({ m: radio('c5m'), r: 10 ** num('c5R'), u: 10 ** num('c5U') });
  const calc = P => M.runs(P.r, P.m === 'planet' ? M.PLANET : M.TOP, P.u);
  function sync() {
    const P = read(), q = calc(P); put('#c5Ro', u('ops', M.sci(P.r, 1))); put('#c5Uo', per(P.u)); put('#c5O', M.sci(q.ops, 1)); put('#c5T', span(q.time)); put('#c5Y', big(q.perYear));
    putHTML('#c5Say', t('ch5.say.' + (q.time < 1 ? 'blink' : q.time < 100 * M.YEAR ? 'life' : 'long'), { t: span(q.time) }) + ' ' + t('ch5.say.only'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), f = frame(w, h, [44, 16, 30, 16], -9, 30, 0, 1), y = f.Y(0.42), marks = [['s', 0], ['y', Math.log10(M.YEAR)], ['age', Math.log10(M.AGE)]];
      seg(c, [f.L, y], [f.R, y], C.line, 3); for (const [k, e] of marks) { seg(c, [f.X(e), y - 34], [f.X(e), y + (k === 'age' ? 34 : 12)], C.mute, 1, [3, 4]); label(c, t('ch5.cv.' + k), f.X(e), y + (k === 'age' ? 46 : 28), C.mute, 'center'); }
      const at = r => Math.log10(calc({ m: P.m, r, u: P.u }).time), a = at(1e14), b = at(1e17), e = at(P.r); seg(c, [f.X(a), y], [f.X(b), y], C.gold, 8); dot(c, f.X(e), y, 8, C.ink);
      label(c, t('ch5.cv.range'), Math.max(f.L, Math.min(f.R - c.measureText(t('ch5.cv.range')).width, f.X(a))), y - 48, C.gold); label(c, t('ch5.cv.x'), f.R, 14, C.mute, 'right');
    }
  });
  const go = go2(S, sync); onIn(['c5R', 'c5U'], go); onRadio('c5m', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: a wave on a square grid ───────── */
(() => {
  const A = $('#c6Cv'), B = $('#c6bCv'), read = () => ({ fine: radio('c6g') === 'fine', x: 10 ** num('c6X'), a: num('c6A') * Math.PI / 180 });
  const gap = (x, fine) => { const o = M.off(x, fine); return Math.abs(o.diag - o.side); };
  const tiny = v => (v < 1e-3 ? M.sci(v * 100, 1) : fmt(v * 100, v < 0.01 ? 2 : 1));
  function sync() {
    const P = read(), e = M.onGrid(P.x, P.a, P.fine) / P.x, g = gap(P.x, P.fine);
    put('#c6Xo', big(P.x)); put('#c6Ao', u('deg', num('c6A'))); put('#c6E', u('pct', P.x < 0.02 ? '≈ 100' : fmt(e * 100, 2))); put('#c6D', u('pct', tiny(g))); put('#c6B', u('m', M.sci(M.spacing(P.x), 1)));
    putHTML('#c6Say', t('ch6.say.' + (g > 0.01 ? 'big' : g > 1e-6 ? 'small' : 'hid'), { d: u('pct', tiny(g)) }));
  }
  const S = reg([A, B], {
    draw() {
      const P = read();
      { const { c, w, h } = fit(A), x = w / 2, y = h / 2 + 14, R = Math.min(w / 2 - 30, h / 2 - 44), ring = (f, col, wd, dash) => { c.strokeStyle = col; c.lineWidth = wd; c.setLineDash(dash || []); c.beginPath(); for (let i = 0; i <= 180; i++) { const a = i * Math.PI / 90, r = R * f(a); i ? c.lineTo(x + r * Math.cos(a), y - r * Math.sin(a)) : c.moveTo(x + r, y); } c.stroke(); c.setLineDash([]); };
        c.strokeStyle = C.grid; c.lineWidth = 1; for (let i = -4; i <= 4; i++) { const d = R * i / 4; c.beginPath(); c.moveTo(x - R, y + d); c.lineTo(x + R, y + d); c.moveTo(x + d, y - R); c.lineTo(x + d, y + R); c.stroke(); }
        ring(() => 1, C.mute, 1.5, [5, 5]); const E = a => M.onGrid(P.x, a, P.fine) / P.x; ring(E, C.gold, 3); const r = R * E(P.a); seg(c, [x, y], [x + r * Math.cos(P.a), y - r * Math.sin(P.a)], C.ink, 2); dot(c, x + r * Math.cos(P.a), y - r * Math.sin(P.a), 6, C.ink);
        label(c, t('ch6.cv.none'), 10, 14, C.mute); label(c, t('ch6.cv.with'), w - 10, 14, C.gold, 'right'); }
      { const { c, w, h } = fit(B), f = frame(w, h, [44, 14, 40, 48], -4, 0.4, -18, 0), line = fine => { const o = []; for (let e = -4; e <= 0.401; e += 0.05) o.push([e, Math.log10(gap(10 ** e, fine))]); return o; };
        grid(c, f, [-4, -3, -2, -1, 0], [-18, -12, -6, 0], e => (e ? ten(e) : '1'), e => (e ? ten(e) : '1')); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y')); curve(c, f, line(false), P.fine ? C.dimfill : C.red, P.fine ? 2 : 3); curve(c, f, line(true), P.fine ? C.red : C.dimfill, P.fine ? 3 : 2);
        label(c, t('ch6.cv.crude'), f.X(-3.9), f.Y(-6.6), C.mute); label(c, t('ch6.cv.fine'), f.X(-1.9), f.Y(-14.5), C.mute); dot(c, f.X(Math.log10(P.x)), f.Y(Math.log10(gap(P.x, P.fine))), 6, C.ink); }
    }
  });
  const go = go2(S, sync); onIn(['c6X', 'c6A'], go); onRadio('c6g', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
