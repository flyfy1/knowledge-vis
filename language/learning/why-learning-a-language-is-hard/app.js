/* Why learning a language is hard for adults: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.LanguageModels;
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

/* ───────── ch2: two sounds and an ear ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return; let R, ctx = null, quiet = false; const ROUNDS = 10; let quiz = null;
  const only = () => radio('c2S') === 'only', btn = (id, on) => { document.getElementById(id).disabled = !on; };
  function play(k) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) throw new Error('no audio');
      ctx = ctx || new AC(); if (ctx.state === 'suspended') Promise.resolve(ctx.resume()).catch(() => {});
      const s = M.synth(k, only(), 22050), b = ctx.createBuffer(1, s.length, 22050); b.getChannelData(0).set(s); const n = ctx.createBufferSource(); n.buffer = b; n.connect(ctx.destination); n.start();
    } catch (e) { quiet = true; }
  }
  function quizText() {
    const on = !!quiz && quiz.n < ROUNDS, same = R.P.a === R.P.b; btn('c2Go', !same); ['c2X', 'c2Y1', 'c2Y2'].forEach(i => btn(i, on));
    if (quiet) return putHTML('#c2Quiz', t('ch2.quiz.none')); if (same) return putHTML('#c2Quiz', t('ch2.quiz.same')); if (!quiz) return putHTML('#c2Quiz', t('ch2.quiz.idle'));
    if (on) return putHTML('#c2Quiz', t('ch2.quiz.' + (quiz.n ? 'run' : 'first'), { i: quiz.n + 1, n: ROUNDS, k: quiz.ok }));
    const p = M.guess(quiz.ok, ROUNDS); putHTML('#c2Quiz', t('ch2.quiz.' + (quiz.ok >= 9 ? 'high' : quiz.ok >= 7 ? 'mid' : 'low'), { k: quiz.ok, n: ROUNDS, p: pct(p, p < 0.1 ? 1 : 0) }));
  }
  const next = () => { quiz.x = Math.random() < 0.5 ? 'a' : 'b'; play(R.P[quiz.x]); };
  const answer = w => { if (!quiz || quiz.n >= ROUNDS) return; quiz.n++; if (w === quiz.x) quiz.ok++; if (quiz.n < ROUNDS) next(); quizText(); };
  function sync() {
    R = M.ear({ a: num('c2A'), b: num('c2B'), use: num('c2U') }); const P = R.P; put('#c2Ao', String(P.a)); put('#c2Bo', String(P.b)); put('#c2Uo', fmt(P.use, 2));
    put('#c2Fa', fmt(R.fa) + ' Hz'); put('#c2Fb', fmt(R.fb) + ' Hz'); put('#c2Hit', only() ? '\u2014' : pct(R.hit));
    putHTML('#c2Say', t('ch2.say.' + (only() ? 'only' : R.hit > 0.85 ? 'clear' : P.use < 0.4 ? 'deaf' : 'inside'), { hit: pct(R.hit), gap: fmt(Math.abs(R.fa - R.fb)), a: pct(R.pa), b: pct(R.pb) })); quizText();
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = legend(c, w, [[C.gold, t('ch2.cv.a')], [C.cyan, t('ch2.cv.b')], [C.dimfill, t('ch2.cv.rest')]]), f = frame(w, h, [top + 10, 14, 42, 50], 0, 320, 0, 4000); grid(c, f, [0, 100, 200, 300], [0, 1000, 2000, 3000, 4000], String, v => fmt(v)); axes(c, f, t('ch2.cv.x'));
    const ms = []; for (let i = 0; i <= 320; i += 4) ms.push(i); const A = M.tracks(R.P.a), B = M.tracks(R.P.b);
    if (!only()) [0, 1, 3].forEach(j => curve(c, f, ms, x => x, x => A[j](x), C.dimfill, 5)); curve(c, f, ms, x => x, x => B[2](x), C.cyan, 5); curve(c, f, ms, x => x, x => A[2](x), C.gold, 3);
  } });
  const go = () => { quiz = null; sync(); S.dirty = true; }; onIn(['c2A', 'c2B'], go); onIn(['c2U'], () => { sync(); S.dirty = true; }); onRadio('c2S', go);
  $('#c2Pa').addEventListener('click', () => { play(R.P.a); quizText(); }); $('#c2Pb').addEventListener('click', () => { play(R.P.b); quizText(); });
  $('#c2Go').addEventListener('click', () => { quiz = { n: 0, ok: 0, x: 'a' }; next(); quizText(); }); $('#c2X').addEventListener('click', () => { if (quiz && quiz.n < ROUNDS) play(R.P[quiz.x]); quizText(); }); $('#c2Y1').addEventListener('click', () => answer('a')); $('#c2Y2').addEventListener('click', () => answer('b'));
  langHooks.push(sync); sync();
})();

/* ───────── ch3: one voice or several ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let one, many, wait = false;
  function sync() {
    const o = { quirk: num('c3Q'), d: num('c3D') }; one = M.train(Object.assign({}, o, { voices: 1 })); many = M.train(Object.assign({}, o, { voices: num('c3V') })); const v = { n: many.P.voices, one: pct(one.end), many: pct(many.end), same: pct(one.endSame), best: pct(one.best) };
    put('#c3Vo', String(v.n)); put('#c3Qo', fmt(o.quirk, 1)); put('#c3Do', fmt(o.d, 1)); put('#c3One', v.one); put('#c3Many', v.many); put('#c3Same', v.same); put('#c3Best', v.best); putHTML('#c3Say', t('ch3.say.' + (v.n === 1 ? 'single' : many.end - one.end < 0.02 ? 'even' : 'gain'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), T = one.P.trials, top = legend(c, w, [[C.green, t('ch3.cv.many')], [C.red, t('ch3.cv.one')], [C.dimfill, t('ch3.cv.same')], [C.violet, t('ch3.cv.best')]]), f = frame(w, h, [top + 8, 16, 42, 46], 0, T, 0.4, 1); grid(c, f, [0, 200, 400, 600], [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], String, v => fmt(v * 100) + '%'); axes(c, f, t('ch3.cv.x'));
    const xs = []; for (let i = 0; i <= T; i += 5) xs.push(i); const D = (y, col, z, dash) => curve(c, f, xs, x => x, y, col, z, dash); D(() => one.best, C.violet, 1.6, [5, 4]); D(x => one.same[x], C.dimfill, 2.2); D(x => one.fresh[x], C.red, 2.6); D(x => many.fresh[x], C.green, 2.6);
  } });
  const go = () => { sync(); S.dirty = true; }, soon = () => { if (wait) return; wait = true; requestAnimationFrame(() => { wait = false; go(); }); }; onIn(['c3V', 'c3Q', 'c3D'], soon); langHooks.push(sync); sync();
})();

/* ───────── ch4: a cliff or a slope ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return; let R, wait = false;
  function sync() {
    R = M.age({ tc: num('c4T'), years: num('c4Y'), r: num('c4R') }); const P = R.P, v = { tc: fmt(P.tc, 1), y: P.years, near: R.near, top: pct(R.cliff[0]), gap: fmt(R.gap * 100) };
    put('#c4To', v.tc); put('#c4Yo', String(v.y)); put('#c4Ro', fmt(P.r, 2)); put('#c4Near', String(v.near)); put('#c4Top', v.top); put('#c4Gap', v.gap); putHTML('#c4Say', t('ch4.say.' + (radio('c4M') === 'rate' ? 'rate' : P.years < 15 ? 'short' : R.near < P.tc - 2 ? 'early' : 'other'), v));
  }
  const S = reg(cv, { draw() {
    const end = radio('c4M') === 'end', { c, w, h } = fit(cv), top = legend(c, w, [[C.gold, t('ch4.cv.cliff')], [C.violet, t('ch4.cv.slope')]]), f = frame(w, h, [top + 8, 16, 42, 46], 0, 40, 0, 1), xs = Array.from({ length: 81 }, (_, i) => i / 2), m = end ? 1 : Math.max(R.P.r, R.slopeRate(0));
    grid(c, f, [0, 10, 20, 30, 40], QUART, String, v => end ? fmt(v * 100) + '%' : fmt(v * m, 2)); axes(c, f, t(end ? 'ch4.cv.x' : 'ch4.cv.age')); 
    if (end) { curve(c, f, R.slope, (v, i) => i, v => v, C.violet, 2.4, [6, 4]); curve(c, f, R.cliff, (v, i) => i, v => v, C.gold, 2.8); c.fillStyle = 'rgba(15,18,25,.68)'; c.fillRect(f.X(25), f.T, f.R - f.X(25) + 2, f.B - f.T - 1); } else { curve(c, f, xs, x => x, x => R.slopeRate(x) / m, C.violet, 2.4, [6, 4]); curve(c, f, xs, x => x, x => R.rate(x) / m, C.gold, 2.8); }
    c.strokeStyle = C.red; c.setLineDash([4, 4]); c.lineWidth = 1.4; c.beginPath(); c.moveTo(f.X(R.P.tc), f.T); c.lineTo(f.X(R.P.tc), f.B); c.stroke(); c.setLineDash([]);
  } });
  const go = () => { sync(); S.dirty = true; }, soon = () => { if (wait) return; wait = true; requestAnimationFrame(() => { wait = false; go(); }); }; onIn(['c4T', 'c4Y', 'c4R'], soon); onRadio('c4M', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: how much of the text you know ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; let k, forms; const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), round = x => x < 1000 ? Math.round(x / 10) * 10 : Math.round(x / 100) * 100;
  function sync() {
    k = round(10 ** num('c5K')); forms = radio('c5C') === 'forms'; const lo = M.cover(k, forms ? 'forms' : 'strict'), hi = forms ? lo : M.cover(k, 'loose'), P = M.passage(k), b = M.cover(k, 'book'), v = { k: fmt(k), film: forms ? pct(lo) : pct(lo) + ' – ' + pct(hi), nth: fmt(M.everyNth(b)), hid: P.hid, all: P.all, book: pct(b) };
    put('#c5Ko', v.k); put('#c5Film', v.film); put('#c5Book', forms ? '\u2014' : v.book); put('#c5Nth', forms ? '\u2014' : v.nth); put('#c5Here', forms ? '\u2014' : pct(P.known)); putHTML('#c5P', M.W.passage.map(([s, r]) => r > k ? `<i aria-hidden="true">${esc(s)}</i>` : esc(s)).join('')); putHTML('#c5Say', t('ch5.say.' + (forms ? 'forms' : k < 1000 ? 'few' : k < 4000 ? 'some' : 'many'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = legend(c, w, [[C.gold, t('ch5.cv.film')], [C.cyan, t('ch5.cv.book')], [C.violet, t('ch5.cv.pub'), 'open']]), f = frame(w, h, [top + 8, 18, 42, 46], 2, 4.32, 0.5, 1), xs = []; for (let x = 2; x <= 4.301; x += 0.05) xs.push(x); const L = [100, 300, 1000, 3000, 10000].map(Math.log10).filter((_, i) => w > 420 || i !== 3);
    grid(c, f, L, [0.5, 0.6, 0.7, 0.8, 0.9, 1], x => fmt(Math.round(10 ** x)), v => fmt(v * 100) + '%'); axes(c, f, t('ch5.cv.x')); const y = key => x => M.cover(10 ** x, key);
    if (forms) curve(c, f, xs, x => x, y('forms'), C.gold, 2.8); else { c.fillStyle = 'rgba(233,185,73,.3)'; c.beginPath(); xs.forEach((x, i) => c[i ? 'lineTo' : 'moveTo'](f.X(x), f.Y(y('loose')(x)))); xs.slice().reverse().forEach(x => c.lineTo(f.X(x), f.Y(y('strict')(x)))); c.closePath(); c.fill(); curve(c, f, xs, x => x, y('loose'), C.gold, 1.6); curve(c, f, xs, x => x, y('strict'), C.gold, 1.6); }
    curve(c, f, xs, x => x, y('book'), C.cyan, 2.2); M.PUB.tv.forEach(([n, v]) => dot(c, f.X(Math.log10(n)), f.Y(v / 100), 4.6, C.violet, true)); c.strokeStyle = C.red; c.lineWidth = 1.6; c.beginPath(); c.moveTo(f.X(Math.log10(k)), f.T); c.lineTo(f.X(Math.log10(k)), f.B); c.stroke();
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5K'], go); onRadio('c5C', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: the next thousand words ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; let R; const big = x => x >= 1e5 ? Math.round(x / 1e4) * 1e4 : Math.round(x / 1e3) * 1e3;
  function sync() {
    R = M.read({ known: num('c9K'), times: num('c9N'), minutes: num('c9M') }); const P = R.P, m = R.days / 30.4, v = { k: fmt(P.known * 1000), next: fmt(P.known * 1000 + 1000), words: fmt(big(R.words)), time: m >= 24 ? t('ch9.unit.y', { n: fmt(m / 12, 1) }) : m >= 2 ? t('ch9.unit.m', { n: fmt(m) }) : t('ch9.unit.d', { n: fmt(R.days) }), gain: fmt(R.gain * 100, 1), now: pct(R.now, 1), then: pct(R.next, 1), n: P.times, min: P.minutes };
    put('#c9Ko', v.k); put('#c9No', String(P.times)); put('#c9Mo', t('ch9.unit.min', { n: P.minutes })); put('#c9Words', v.words); put('#c9Days', v.time); put('#c9Gain', v.gain); put('#c9Pub', P.times === 12 && R.pub ? fmt(big(R.pub)) : t('ch9.unit.none')); putHTML('#c9Say', t('ch9.say.' + (P.known < 3 ? 'fast' : m < 24 ? 'slow' : 'cards'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = legend(c, w, [[C.red, t('ch9.cv.words')], [C.cyan, t('ch9.cv.gain')]]), f = frame(w, h, [top + 10, 16, 42, 16], 0.4, 14.6, 0, 1), ks = Array.from({ length: 14 }, (_, i) => i + 1), all = ks.map(k => M.read({ known: k, times: R.P.times })), mw = Math.max(...all.map(r => r.words)), mg = all[0].gain; grid(c, f, w < 420 ? [1, 5, 9, 13] : ks, [0], x => fmt(x * 1000), () => ''); axes(c, f, t('ch9.cv.x'));
    all.forEach((r, i) => { const on = i + 1 === R.P.known, b = (f.R - f.L) / 14 * 0.36, x = f.X(i + 1); c.globalAlpha = on ? 1 : 0.42; c.fillStyle = C.red; c.fillRect(x - b, f.Y(r.words / mw), b, f.B - f.Y(r.words / mw)); c.fillStyle = C.cyan; c.fillRect(x, f.Y(r.gain / mg), b, f.B - f.Y(r.gain / mg)); }); c.globalAlpha = 1;
  } });
  onIn(['c9K', 'c9N', 'c9M'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
