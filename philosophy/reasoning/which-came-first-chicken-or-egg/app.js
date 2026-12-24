/* Which came first, the chicken or the egg: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.EggModels;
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
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

const pct = x => u('pct', fmt(x * 100, 0));
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const range = (n, f) => [...Array(n).keys()].map(f);
const narrow = w => w < 420;

const col = (a, b, t) => 'rgb(' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join(',') + ')';
const oval = (c, x, y, r, stroke, fill) => { c.beginPath(); c.ellipse(x, y, r * 0.78, r, 0, 0, Math.PI * 2); if (fill) { c.fillStyle = fill; c.fill(); } c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); };
const keep = (c, s, x, w) => { const m = c.measureText(s).width / 2 + 4; return M.clamp(x, m, w - m); };
/* sentences are joined with a space in English and without one in Chinese */
const gap = () => (effLang() === 'zh' ? '' : ' ');
/* a span of time, in the units of the language */
function span(y) {
  const L = effLang(), big = y >= 1e6;
  if (L === 'zh') return y >= 1e8 ? t('u.yi', { v: fmt(y / 1e8, 2) }) : y >= 1e4 ? t('u.wan', { v: fmt(y / 1e4, y < 1e5 ? 1 : 0) }) : t('u.yr', { v: fmt(y, 0) });
  return big ? t('u.mil', { v: fmt(y / 1e6, y < 1e7 ? 1 : 0) }) : t('u.yr', { v: fmt(y, 0) });
}

/* ───────── ch2: one ruler, two births ───────── */
(() => {
  const NARROW = 6000, read = () => { const egg = radio('c2E'), years = num('c2Y'), top = M.EGGS[egg].hi * 1.08; return { egg, years, z: num('c2Z') / 100, W: top * (Math.max(NARROW, years * 1.6) / top) ** (num('c2Z') / 100) }; };
  function sync() {
    const o = read(), R = M.clock(o), big = x => fmt(M.sig(x, 2), 0);
    put('#c2Yo', t('u.ago', { v: fmt(o.years, 0) })); put('#c2Zo', pct(o.z)); put('#c2R', t('u.x', { v: big(R.ratio) }));
    put('#c2G', o.egg === 'cell' ? t('ch2.atleast', { v: big(R.lo) }) : t('ch2.between', { a: big(R.lo), b: big(R.hi) })); put('#c2S', t(R.sec < 1 ? 'ch2.before2' : 'ch2.before', { v: fmt(R.sec, R.sec < 10 ? 2 : 1) })); put('#c2W', span(o.W));
    const px = o.years / o.W * 100;
    putHTML('#c2Say', t('ch2.say.' + (M.EGGS[o.egg].lo <= o.W ? 'thin' : px < 1 ? 'small' : 'gone'), { p: fmt(px, px < 0.01 ? 4 : px < 1 ? 2 : 0), W: span(o.W), egg: t('ch2.cv.' + o.egg), r: big(R.ratio) }) + (o.years > 3700 ? gap() + t('ch2.say.old') : o.years < 3300 ? gap() + t('ch2.say.young') : ''));
  }
  const S = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit($('#c2Cv')), o = read(), E = M.EGGS[o.egg], f = frame(w, h, [40, 18, 56, 18], o.W, 0, 0, 1), y = f.T + (f.B - f.T) * 0.55;
    c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(span(o.W), f.L, y + 58); c.textAlign = 'right'; c.fillText(t('ch2.cv.now'), f.R, y + 58);
    if (E.lo <= o.W) { const a = f.X(Math.min(E.hi, o.W)), b = f.X(E.lo); c.fillStyle = C.cyan; c.fillRect(a, y - 10, Math.max(3, b - a), 20); c.textAlign = 'center'; c.fillText(t('ch2.cv.' + o.egg), keep(c, t('ch2.cv.' + o.egg), (a + b) / 2, w), y - 30); }
    else { c.fillStyle = C.cyan; c.textAlign = 'left'; c.fillText('← ' + t('ch2.cv.off'), f.L, y - 30); }
    const x = f.X(o.years); c.fillStyle = C.gold; c.fillRect(Math.min(x, f.R - 2), y - 14, Math.max(2, f.R - x), 28); c.textAlign = 'right'; c.fillText(t('ch2.cv.hen'), f.R, y + 34);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2Y', 'c2Z'], go); onRadio('c2E', go); langHooks.push(sync);
})();

/* ───────── ch3: what does “chicken egg” mean? ───────── */
(() => {
  const read = () => ({ means: radio('c3M'), line: num('c3L'), wide: num('c3W') });
  function sync() {
    const o = read(), R = M.order(o), span = (a, b) => (a === b ? String(a) : a + '–' + b);
    put('#c3Lo', t('ch3.bird', { v: o.line })); put('#c3Wo', o.wide ? '± ' + o.wide : '0');
    put('#c3B', t('ch3.bird', { v: span(R.lo, R.hi) })); put('#c3E', o.means === 'any' ? t('ch3.long') : t('ch3.egg', { v: span(R.eggOf(R.lo), R.eggOf(R.hi)) })); put('#c3F', t('ch3.f.' + R.first));
    putHTML('#c3Say', t('ch3.say.' + o.means, { k: o.line, m: o.line - 1, n: o.line + 1 }) + gap() + t('ch3.say.' + (R.settled ? 'one' : 'blur'), { a: R.lo, b: R.hi, N: R.hi - R.lo + 1 }));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), o = read(), R = M.order(o), n = M.ROW.birds * 2 - 1, L = 14, step = (w - 2 * L) / (n - 1), X = p => L + p * step, y = 70, rb = Math.min(12, step * 0.42), re = Math.min(12, step * 0.46);
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch3.cv.old'), 6, 14); c.textAlign = 'right'; c.fillText(t('ch3.cv.new'), w - 6, 14);
    for (let p = 0; p < n; p++) { const k = col(C.cyan, C.gold, p / (n - 1)); if (p % 2 === 0) { dot(c, X(p), y, k, rb); if (step > 22) { c.fillStyle = C.bg; c.textAlign = 'center'; c.fillText(String(p / 2), X(p), y); } } else oval(c, X(p), y, re, k); }
    c.fillStyle = C.mute; c.textAlign = 'center'; for (const i of [0, 4, 8]) c.fillText(t('ch3.bird', { v: i }), keep(c, t('ch3.bird', { v: i }), X(2 * i), w), y - 28);
    const N = R.hi - R.lo + 1, top = 112, dy = Math.min(30, (h - top - 34) / Math.max(1, N - 1 || 1));
    for (let k = R.lo; k <= R.hi; k++) {
      const yy = top + (k - R.lo) * dy, xb = X(2 * k);
      path(c, [[L, yy], [w - L, yy]], C.grid, 1); path(c, [[xb - step / 2 * (o.means === 'hatch' ? 3 : 1), yy - 9], [xb - step / 2 * (o.means === 'hatch' ? 3 : 1), yy + 9]], C.red, 1.5, [3, 3]);
      dot(c, xb, yy, C.gold, Math.min(8, rb)); if (o.means === 'any') { c.fillStyle = C.cyan; c.textAlign = 'left'; c.fillText('←', 4, yy); } else oval(c, X(2 * R.eggOf(k) - 1), yy, Math.min(9, re), C.cyan, C.cyan);
    }
    legend(c, { L: 0, R: w, T: h - 24 }, [[C.gold, t('ch3.cv.bird')], [C.cyan, t('ch3.cv.egg')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3L', 'c3W'], go); onRadio('c3M', go); langHooks.push(sync);
})();

/* ───────── ch4: a hundred birds, six hundred generations ───────── */
(() => {
  let seed = M.POP.seed; const read = () => ({ line: num('c4L'), b: num('c4B'), seed });
  const sd = (v, d) => t('u.sd', { v: fmt(v, d) }), gen = g => t('u.gen', { v: fmt(g, 0) });
  function sync() {
    const o = read(), R = M.population(o);
    put('#c4Lo', sd(o.line, 1)); put('#c4Bo', o.b ? pct(o.b) : t('ch4.none')); put('#c4F', R.never ? t('ch4.never') : gen(R.first)); put('#c4Z', R.never ? t('ch4.all') : R.done ? gen(R.last) : t('ch4.notyet')); put('#c4S', sd(R.step, 3)); put('#c4N', sd(R.near, 1));
    const v = { f: R.first, l: R.last, s: fmt(R.span, 0), n: R.over, x: R.bird ? fmt(R.bird.x, 2) : '', a: R.bird ? fmt(R.bird.a, 2) : '', b: R.bird ? fmt(R.bird.b, 2) : '', L: fmt(o.line, 1), e: fmt(R.share[M.POP.G] * 100, 0) };
    v.mix = t('ch4.mix.' + (R.zero || R.full ? 'some' : 'every'), { z: R.zero, w: R.full });
    putHTML('#c4Say', t('ch4.say.' + (R.never ? (o.b ? 'never' : 'still') : R.done ? 'done' : 'part'), v) + (R.never ? '' : gap() + t('ch4.say.bird', v)));
  }
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), o = read(), R = M.population(o), G = M.POP.G, hi = Math.max(R.max[G], o.line) + 2, f = frame(w, h, [44, 14, 44, 40], 0, G, -4, hi); axes(c, f, t('ch4.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch4.cv.y'), 6, 12); c.textAlign = 'right'; for (let v = 0; v <= hi; v += hi > 22 ? 10 : 5) c.fillText(String(v), f.L - 6, f.Y(v)); c.textAlign = 'center'; [0, 200, 400].forEach(g => c.fillText(String(g), f.X(g), f.B + 12));
    c.fillStyle = 'rgba(99,199,230,.22)'; c.beginPath(); for (let g = 0; g <= G; g += 2) c.lineTo(f.X(g), f.Y(R.max[g])); for (let g = G; g >= 0; g -= 2) c.lineTo(f.X(g), f.Y(R.min[g])); c.closePath(); c.fill();
    path(c, range(G / 2 + 1, i => [f.X(2 * i), f.Y(R.mean[2 * i])]), C.cyan, 2.2); path(c, [[f.L, f.Y(o.line)], [f.R, f.Y(o.line)]], C.red, 1.6, [5, 4]);
    if (!R.never) { const a = f.X(R.first), z = R.done ? f.X(R.last) : f.R; c.fillStyle = 'rgba(233,185,73,.16)'; c.fillRect(a, f.T, z - a, f.B - f.T); dot(c, a, f.Y(o.line), C.gold, 5); if (R.done) dot(c, z, f.Y(o.line), C.gold, 5); }
    legend(c, { L: f.L - 8, R: f.R, T: 18 }, [[C.cyan, t('ch4.cv.mean')], [C.red, t('ch4.cv.line')], [C.gold, t('ch4.cv.mix')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4L', 'c4B'], go); $('#c4New').addEventListener('click', () => { seed = seed % 40 + 1; go(); }); langHooks.push(sync);
})();

/* ───────── ch7: when did the shell protein appear? ───────── */
(() => {
  const K = M.COMB.slice(0, 6), el = k => document.getElementById('c7' + k), read = () => Object.fromEntries(K.map(k => [k, el(k).value]));
  const place = i => (i === M.COMB.length - 1 ? t('ch7.at.chicken') : t('ch7.at.with', { x: t('ch7.sp.' + M.COMB[i]) }));
  const HEAD = Object.fromEntries(K.map(k => [k, 'no'])), same = (a, b) => K.every(k => a[k] === b[k]);
  function sync() {
    const st = read(), R = M.origin(st); put('#c7L', place(R.young)); put('#c7O', R.old === 0 && R.s[0] !== 'no' ? t('ch7.at.any') : place(R.old)); put('#c7U', String(R.open));
    $('#c7Head').setAttribute('aria-pressed', String(same(st, HEAD))); $('#c7Rep').setAttribute('aria-pressed', String(same(st, M.REPORT)));
    putHTML('#c7Say', t('ch7.say.' + (R.onlyChicken ? (R.sure ? 'only' : 'blind') : R.sure ? 'old' : 'oldish'), { x: t('ch7.sp.' + M.COMB[R.young]), n: R.open }) + (R.lost ? gap() + t('ch7.say.lost', { n: R.lost }) : ''));
  }
  const S = reg($('#c7Cv'), { draw() {
    const { c, w, h } = fit($('#c7Cv')), R = M.origin(read()), n = 7, tx = w - (effLang() === 'zh' ? 72 : 92), Y = i => 24 + i * (h - 62) / 6, X = i => 14 + i * (tx - 40) / 6;
    const hue = { yes: C.gold, no: C.red, open: C.mute }; c.textAlign = 'left';
    for (let i = 0; i < n; i++) { const on = R.s[i]; path(c, [[X(Math.min(i, 5)), Y(i)], [tx - 14, Y(i)]], hue[on], 2.4, on === 'open' ? [4, 4] : null); if (i < 5) path(c, [[X(i), Y(i)], [X(i), Y(i + 1) ], [X(i + 1), Y(i + 1)]], C.dimfill, 2); if (i === 5) path(c, [[X(5), Y(5)], [X(5), Y(6)]], C.dimfill, 2); dot(c, tx - 8, Y(i), hue[on], 5); c.fillStyle = on === 'yes' ? C.gold : on === 'no' ? C.red : C.mute; c.fillText(t('ch7.sp.' + M.COMB[i]), tx + 4, Y(i)); }
    const at = i => (i === 6 ? [(X(5) + tx - 14) / 2, Y(6)] : [X(i), Y(i)]); const [a, b] = at(R.young), [p, q] = at(R.old); if (R.old !== R.young) { c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath(); c.arc(p, q, 8, 0, Math.PI * 2); c.stroke(); } c.strokeStyle = C.green; c.lineWidth = 3; c.beginPath(); c.arc(a, b, 8, 0, Math.PI * 2); c.stroke();
    legend(c, { L: 0, R: w, T: h - 20 }, [[C.green, t('ch7.cv.late')], [C.cyan, t('ch7.cv.early')]]);
  } });
  const go = () => { sync(); S.dirty = true; }, load = st => { K.forEach(k => { el(k).value = st[k]; }); go(); };
  K.forEach(k => el(k).addEventListener('change', go)); $('#c7Head').addEventListener('click', () => load(HEAD)); $('#c7Rep').addEventListener('click', () => load(M.REPORT)); langHooks.push(sync); load(HEAD);
})();

/* ───────── ch8: two things that feed each other ───────── */
(() => {
  const read = () => ({ a0: num('c8A'), b0: num('c8B'), p: num('c8P'), q: num('c8Q') });
  const prod = o => { const k = o.p * o.q, d = Math.abs(k - 0.25); return fmt(k, d > 1e-9 && d < 0.01 ? 4 : 2); };   // near the boundary, show which side it is on
  const part = v => t('u.pct', { v: fmt(v * 100, v > 0 && v < 0.1 ? 1 : 0) });   // small shares keep a decimal, so none reads as zero
  function sync() {
    const o = read(), R = M.loop(o); put('#c8Ao', pct(o.a0)); put('#c8Bo', pct(o.b0)); put('#c8Po', fmt(o.p, 2)); put('#c8Qo', fmt(o.q, 2));
    put('#c8K', prod(o)); put('#c8EA', part(R.end.a)); put('#c8EB', part(R.end.b));
    putHTML('#c8Say', t('ch8.say.' + (R.none ? 'none' : R.edge ? 'edge' : R.up ? 'up' : 'down'), { pq: prod(o), a: part(R.end.a), b: part(R.end.b) }) + (R.none ? '' : gap() + t('ch8.say.from.' + R.start)));
  }
  const S = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), R = M.loop(read()), f = frame(w, h, [44, 14, 40, 44], 0, M.TEND, 0, 1); axes(c, f, t('ch8.cv.x'), ''); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), 6, 12);
    c.textAlign = 'right'; [0, 0.5, 1].forEach(v => c.fillText(pct(v), f.L - 6, f.Y(v))); c.textAlign = 'center'; [0, 10, 20].forEach(v => c.fillText(String(v), f.X(v), f.B + 12));
    path(c, R.A.map((v, i) => [f.X(i * R.h), f.Y(v)]), C.gold, 2.6); path(c, R.B.map((v, i) => [f.X(i * R.h), f.Y(v)]), C.cyan, 2.6, [7, 4]);
    legend(c, { L: f.L - 8, R: f.R, T: 18 }, [[C.gold, t('ch8.cv.a')], [C.cyan, t('ch8.cv.b')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8A', 'c8B', 'c8P', 'c8Q'], go); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
