/* Why Achilles catches the tortoise: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ParadoxModels;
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

/* ───────── ch2: Achilles and the tortoise ───────── */
(() => {
  const read = () => ({ a: num('c2A'), b: num('c2B'), lead: num('c2L'), n: num('c2N') });
  const met = x => u('m', M.small(x)), sec = x => u('s', M.small(x));
  function sync() {
    const o = read(), R = M.chase(o), q = radio('c2Q');
    put('#c2Ao', u('ms', fmt(o.a, 1))); put('#c2Bo', u('ms', fmt(o.b, 1))); put('#c2Lo', u('m', fmt(o.lead, 0))); put('#c2No', String(o.n));
    put('#c2G', met(R.gap)); { const s = x => u('s', x < 0.01 ? M.small(x) : fmt(x, 3)); put('#c2U', (R.left > 0 && R.catches && fmt(R.used, 3) === fmt(R.T, 3) ? '< ' : '') + s(R.used)); } put('#c2T', !q ? t('u.first') : R.catches ? sec(R.T) : t('ch2.never')); put('#c2X', !q ? t('u.first') : R.catches ? sec(o.lead === 0 ? 0 : o.lead / (o.a - o.b)) : t('ch2.nosol'));
    const k = !q ? 'wait' : o.lead === 0 ? 'zero' : !R.catches ? (o.a === o.b ? 'same' : 'slower') : o.b === 0 ? 'still' : q;
    putHTML('#c2Say', t('ch2.say.' + k, { n: o.n, T: sec(R.T), X: met(R.X), left: sec(R.left), gap: met(R.gap), lead: met(o.lead) }));
  }
  const S = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit($('#c2Cv')), o = read(), R = M.chase(o), q = radio('c2Q'), end = R.catches && o.lead > 0 ? R.T * 1.3 : Math.max(1, 2.5 * o.lead / o.a), yMax = Math.max(1, o.a * end, o.lead + o.b * end) * 1.04;
    const f = frame(w, h, [58, 16, 40, 48], 0, end, 0, yMax);
    axes(c, f, t('ch2.cv.x'), ''); c.textAlign = 'left'; c.fillText(t('ch2.cv.y'), 6, 12);
    c.textAlign = 'right'; for (const v of [0, 0.5, 1]) c.fillText(fmt(yMax / 1.04 * v, 1), f.L - 7, f.Y(yMax / 1.04 * v)); c.textAlign = 'center'; for (const v of [0, 0.5, 0.9]) c.fillText(fmt(end * v, 2), f.X(end * v), f.B + 12);
    path(c, [[f.X(0), f.Y(0)], [f.X(end), f.Y(o.a * end)]], C.gold); path(c, [[f.X(0), f.Y(o.lead)], [f.X(end), f.Y(o.lead + o.b * end)]], C.cyan);
    let p = 0; R.stages.forEach((s, i) => { const t1 = R.timeAt(i + 1), y = o.a * t1; if (t1 > end) return; path(c, [[f.X(p), f.Y(y)], [f.X(t1), f.Y(y)], [f.X(t1), f.Y(o.lead + o.b * t1)]], C.violet, 1.4, [3, 3]); dot(c, f.X(t1), f.Y(y), C.gold, 3.5); p = t1; });
    if (q && R.catches) { dot(c, f.X(R.T), f.Y(R.X), C.green, 6); }
    legend(c, { L: f.L - 8, R: f.R, T: 20 }, [[C.gold, t('ch2.cv.a')], [C.cyan, t('ch2.cv.b')], [C.violet, t('ch2.cv.st')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2A', 'c2B', 'c2L', 'c2N'], go); onRadio('c2Q', go); langHooks.push(sync);
})();

/* ───────── ch4: a ball that hits infinitely often ───────── */
(() => {
  const read = () => ({ p: num('c4P') / 100, e: num('c4E'), wire: radio('c4W') });
  const sec = x => u('s', M.small(x)), lamp = s => t('ch4.st.' + s);
  function sync() {
    const o = read(), R = M.ball(o), q = radio('c4Q');
    put('#c4Po', sec(R.t)); put('#c4Eo', pct(o.e)); put('#c4H', R.done ? t('ch4.many') : fmt(R.hits, 0)); put('#c4S', lamp(R.state)); put('#c4T', sec(R.end)); put('#c4Z', !q ? t('u.first') : lamp(R.atEnd));
    putHTML('#c4Say', t('ch4.say.' + (!q ? 'wait' : o.wire === 'flip' ? 'flip.' + q : q === R.atEnd ? 'fit' : q === 'open' ? 'told' : q === 'no' ? 'can' : 'unfit'), { T: sec(R.end), z: lamp(R.atEnd), h: R.done ? t('ch4.many') : fmt(R.hits, 0) }));
  }
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), o = read(), R = M.ball(o), q = radio('c4Q'), f = frame(w, h, [40, 16, 70, 40], 0, R.end * 1.12, 0, 1.02);
    axes(c, f, '', ''); c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), 6, 12); c.textAlign = 'right'; for (const v of [0, 0.5, 1]) c.fillText(fmt(v, 1), f.L - 6, f.Y(v));
    const pts = []; let j = 0, a = 0; while (j < 60) { const b = R.hit(j + 1); for (let i = 0; i < 24; i++) { const x = a + (b - a) * i / 24; pts.push([f.X(x), f.Y(R.height(x))]); } a = b; j++; }
    pts.push([f.X(R.end), f.Y(0)], [f.X(R.end * 1.12), f.Y(0)]); path(c, pts, C.cyan, 1.8);
    path(c, [[f.X(R.end), f.T], [f.X(R.end), f.B + 34]], C.red, 1.6, [5, 4]); c.fillStyle = C.red; c.textAlign = 'right'; c.fillText(t('ch4.cv.end'), f.X(R.end) - 6, f.T + 8);
    /* lamp strip */
    const y = f.B + 22; let on = o.wire === 'break', from = 0; const strip = (x0, x1, lit) => { c.fillStyle = lit ? C.gold : C.dimfill; c.fillRect(f.X(x0), y, Math.max(0, f.X(x1) - f.X(x0)), 12); };
    if (o.wire === 'flip') { for (let k = 1; k <= 60; k++) { const x = R.hit(k); strip(from, x, on); from = x; on = !on; } } else { strip(0, R.end, o.wire === 'break'); for (let k = 1; k <= 60; k++) { c.fillStyle = o.wire === 'make' ? C.gold : C.dimfill; const x = f.X(R.hit(k)); if (x < f.X(R.end) - 3) c.fillRect(x - 1, y, 2, 12); } }
    if (q && R.atEnd !== 'open') strip(R.end, R.end * 1.12, R.atEnd === 'on'); else { c.strokeStyle = C.red; c.setLineDash([3, 3]); c.strokeRect(f.X(R.end) + 1, y, f.X(R.end * 1.12) - f.X(R.end) - 2, 12); c.setLineDash([]); }
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch4.cv.lamp'), f.L, y + 27); c.textAlign = 'right'; c.fillText(t('ch4.cv.x'), f.R, y + 27);
    dot(c, f.X(R.t), f.Y(R.height(R.t)), C.gold, 6);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4P', 'c4E'], go); onRadio('c4Q', go); onRadio('c4W', go); langHooks.push(sync);
})();

/* ───────── ch5: speed at an instant ───────── */
(() => {
  const read = () => ({ kind: radio('c5K'), k: num('c5D') }), v = x => u('ms', fmt(x, 3));
  function sync() {
    const o = read(), R = M.speed(o.kind, o.k), q = radio('c5Q');
    put('#c5Do', u('s', M.small(R.dt))); put('#c5S', u('m', M.small(R.dist, 3))); put('#c5B', v(R.before)); put('#c5A', v(R.after)); put('#c5V', !q ? t('u.first') : R.v === null ? t('ch5.nov') : v(R.v));
    putHTML('#c5Say', (q ? t('ch5.pick.' + q) + ' ' : '') + t('ch5.say.' + (q ? o.kind : 'wait'), { v: R.v === null ? '' : v(R.v), dt: u('s', M.small(R.dt)) }));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), o = read(), R = M.speed(o.kind, o.k), m = M.MOTION[o.kind], x0 = m.t0 - 1, x1 = m.t0 + 1, ys = range(121, i => m.x(x0 + i / 60)), hi = Math.max(...ys), lo = Math.min(...ys), pad = (hi - lo) * 0.12;
    const f = frame(w, h, [narrow(w) ? 76 : 58, 16, 40, 48], x0, x1, lo - pad, hi + pad); axes(c, f, t('ch5.cv.x'), ''); c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 6, 12);
    c.textAlign = 'right'; [lo, (lo + hi) / 2, hi].forEach(y => c.fillText(fmt(y, 0), f.L - 7, f.Y(y))); c.textAlign = 'center'; [x0, m.t0, x1].forEach((x, i) => { if (i < 2 || !narrow(w)) c.fillText(fmt(x, 0), f.X(x), f.B + 12); });
    path(c, ys.map((y, i) => [f.X(x0 + i / 60), f.Y(y)]), C.ink, 2.6);
    const y0 = m.x(m.t0), chord = (s, sl, col) => path(c, [[f.X(m.t0), f.Y(y0)], [f.X(m.t0 + s * 0.95), f.Y(M.clamp(y0 + sl * s * 0.95, f.y0, f.y1))]], col, 2, [6, 4]);
    chord(-1, R.before, C.cyan); chord(1, R.after, C.gold); dot(c, f.X(m.t0 - R.dt), f.Y(m.x(m.t0 - R.dt)), C.cyan, 5); dot(c, f.X(m.t0 + R.dt), f.Y(m.x(m.t0 + R.dt)), C.gold, 5); dot(c, f.X(m.t0), f.Y(y0), C.green, 5);
    legend(c, { L: f.L - 8, R: f.R, T: 20 }, [[C.ink, t('ch5.cv.path')], [C.cyan, t('ch5.cv.before')], [C.gold, t('ch5.cv.after')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5D'], go); onRadio('c5Q', go); onRadio('c5K', go); langHooks.push(sync);
})();

/* ───────── ch6: the heap ───────── */
(() => {
  const read = () => ({ m: num('c6M'), w: num('c6W'), n: num('c6N'), th: radio('c6T') });
  function sync() {
    const o = read(), R = M.heap(o), v = { m: o.m, m1: o.m - 1, n: o.n, lo: R.lo, hi: R.hi, N: R.N, d: fmt(R.degree, 2), s: fmt(R.worst, R.worst > 0.98 ? 3 : 2), k: fmt(R.degree * R.N, 0) };
    put('#c6Mo', u('gr', o.m)); put('#c6No', u('gr', o.n)); put('#c6Wo', o.w ? '± ' + o.w : '0');
    const thin = R.N === 1;
    put('#c6I', o.th === 'line' ? t(R.line ? 'ch6.v.yes' : 'ch6.v.no') : o.th === 'many' ? t(R.all ? 'ch6.v.yes' : R.none ? 'ch6.v.no' : 'ch6.v.gap') : t('ch6.v.deg', v));
    put('#c6S', t('ch6.st.' + (thin ? 'line' : o.th), { ...v, m: o.th === 'line' ? o.m : R.hi, m1: (o.th === 'line' ? o.m : R.hi) - 1 })); put('#c6C', t('ch6.c.' + o.th));
    putHTML('#c6Say', t('ch6.say.' + (thin && o.th !== 'line' ? 'thin' : o.th), v));
  }
  const S = reg($('#c6Cv'), { draw() {
    const { c, w, h } = fit($('#c6Cv')), o = read(), R = M.heap(o), f = frame(w, h, [narrow(w) ? 70 : 58, 16, 40, 48], 100, 0, 0, 1); axes(c, f, t('ch6.cv.x'), '');
    c.textAlign = 'center'; [100, 75, 50, 25, 0].forEach(x => c.fillText(String(x), f.X(x), f.B + 12)); c.textAlign = 'left'; c.fillText(t('ch6.cv.y'), 6, 12);
    c.textAlign = 'right'; c.fillText(t('ch6.cv.t'), f.L - 7, f.Y(1)); c.fillText(t('ch6.cv.f'), f.L - 7, f.Y(0) - 6);
    const col = { line: C.gold, many: C.violet, deg: C.green }[o.th];
    if (o.th === 'line') path(c, [[f.X(100), f.Y(1)], [f.X(o.m - 0.5), f.Y(1)], [f.X(o.m - 0.5), f.Y(0)], [f.X(0), f.Y(0)]], col, 3);
    if (o.th === 'many') { c.fillStyle = 'rgba(179,157,251,.16)'; c.fillRect(f.X(R.hi - 0.5), f.T, Math.max(1, f.X(R.lo - 0.5) - f.X(R.hi - 0.5)), f.B - f.T); for (let k = R.lo; k <= R.hi; k += Math.max(1, Math.ceil(R.N / 24))) path(c, [[f.X(k - 0.5), f.Y(1)], [f.X(k - 0.5), f.Y(0)]], col, 1); path(c, [[f.X(100), f.Y(1)], [f.X(R.hi - 0.5), f.Y(1)]], col, 3); path(c, [[f.X(R.lo - 0.5), f.Y(0)], [f.X(0), f.Y(0)]], col, 3); }
    if (o.th === 'deg') path(c, range(101, i => [f.X(100 - i), f.Y(R.degreeAt(100 - i))]), col, 3);
    path(c, [[f.X(o.n), f.T - 6], [f.X(o.n), f.B]], C.red, 1.6, [4, 4]); if (o.th !== 'many' || R.all || R.none) dot(c, f.X(o.n), f.Y(o.th === 'deg' ? R.degree : o.th === 'line' ? +R.line : +R.all), C.red, 5);
    legend(c, { L: f.L - 8, R: f.R, T: 20 }, [[col, t('ch6.th.' + o.th)], [C.red, t('ch6.cv.now')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6M', 'c6W', 'c6N'], go); onRadio('c6T', go); langHooks.push(sync);
})();

/* ───────── ch7: the ship ───────── */
(() => {
  const read = () => ({ r: num('c7R'), g: num('c7G') }), K = ['matter', 'relic', 'path', 'role', 'form'];
  function sync() {
    const o = read(), R = M.ship(o), q = radio('c7Q'), tick = v => t(v ? 'ch7.yes' : 'ch7.no');
    put('#c7Ro', u('of', o.r).replace('{n}', '20')); put('#c7Go', String(o.g));
    putHTML('#c7PA', range(20, i => `<i class="${i < o.r ? 'new' : 'old'}"></i>`).join('')); putHTML('#c7PB', range(20, i => `<i class="${i < o.r ? 'old' : 'gap'}"></i>`).join(''));
    K.forEach(k => { const a = $('#c7A' + k), b = $('#c7B' + k); a.textContent = tick(R.A[k]); b.textContent = tick(R.B[k]); a.className = R.A[k] ? 'y' : ''; b.className = R.B[k] ? 'y' : ''; });
    put('#c7NA', u('of', R.kept).replace('{n}', '20')); put('#c7NB', u('of', R.moved).replace('{n}', '20'));
    putHTML('#c7Say', !q ? t('ch7.say.wait') : t('ch7.say.' + (o.r === 0 ? 'start' : !R.whole && q !== 'a' && q !== 'none' ? 'part' : q + (q === 'a' && !R.A.path ? 'jump' : '')), { k: R.kept, r: R.moved, g: R.biggest }));
  }
  onIn(['c7R', 'c7G'], sync); onRadio('c7Q', sync); langHooks.push(sync);
})();

/* ───────── ch8: sentences about sentences ───────── */
(() => {
  const el = (k, i) => document.getElementById('c8' + k + i), L = 'ABC';
  const clear = () => $$('input[name="c8Q"]').forEach(e => { e.checked = false; });
  const live = () => [0, 1, 2].filter(i => i === 0 || el('t', i).value !== 'off');
  const read = () => { const A = live(); return { A, S: A.map(i => { const v = el('t', i).value; return [v === 'F' ? 'F' : A.indexOf(L.indexOf(v)), el('s', i).value === '1']; }) }; };
  function load(k) { const P = M.TALKS[k]; [0, 1, 2].forEach(i => { const p = P[i]; el('t', i).value = p ? (p[0] === 'F' ? 'F' : L[p[0]]) : 'off'; el('s', i).value = p ? String(+p[1]) : '1'; }); clear(); sync(); }
  function tidy() { const A = live(); [0, 1, 2].forEach(i => { const e = el('t', i); [...e.options].forEach(o => { const j = L.indexOf(o.value); if (j >= 0) o.disabled = !A.includes(j) && j !== i; }); if (A.includes(i) && 'ABC'.includes(e.value) && !A.includes(L.indexOf(e.value))) e.value = L[i]; el('s', i).disabled = !A.includes(i); }); }
  function sync() {
    tidy(); const { A, S } = read(), R = M.talk(S), q = radio('c8Q'), tf = v => t(v ? 'ch8.T' : 'ch8.F');
    [0, 1, 2].forEach(i => { const j = A.indexOf(i), says = j < 0 ? null : S[j]; document.querySelector(`#lab8 [data-row="${i}"] .txt`).textContent = j < 0 ? t('ch8.t.off') : t('ch8.t.' + (says[0] === 'F' ? 'fact' : says[0] === j ? 'self' : 'other') + (says[1] ? 'T' : 'F'), { x: says[0] === 'F' ? '' : L[A[says[0]]] }); });
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b); $$('#lab8 [data-pre]').forEach(b => b.setAttribute('aria-pressed', String(same(M.TALKS[b.dataset.pre], S) && A.length === S.length && A.every((x, i) => x === i))));
    putHTML('#c8H', '<tr>' + A.map(i => `<th scope="col">${L[i]}</th>`).join('') + `<th scope="col" class="sep">${t('ch8.tab.fit')}</th></tr>`);
    putHTML('#c8B', range(2 ** S.length, k => { const v = S.map((_, i) => !(k >> (S.length - 1 - i) & 1)), ok = R.some(r => same(r, v)); return `<tr class="${q && ok ? 'live' : ''}">` + v.map(x => `<td>${tf(x)}</td>`).join('') + `<td class="sep">${!q ? '?' : t(ok ? 'ch8.fit' : 'ch8.unfit')}</td></tr>`; }).join(''));
    put('#c8N', q ? String(R.length) : t('u.first')); put('#c8K', String(2 ** S.length));
    putHTML('#c8Say', t('ch8.say.' + (!q ? 'wait' : R.length === 0 ? 'zero' : R.length === 1 ? 'one' : 'more'), { n: R.length }));
  }
  [0, 1, 2].forEach(i => ['t', 's'].forEach(k => el(k, i).addEventListener('change', () => { clear(); sync(); }))); onRadio('c8Q', sync);
  $$('#lab8 [data-pre]').forEach(b => b.addEventListener('click', () => load(b.dataset.pre))); langHooks.push(sync); load('liar');
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
