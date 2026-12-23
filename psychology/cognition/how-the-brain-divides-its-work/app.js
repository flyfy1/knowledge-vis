/* How the brain divides its work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.BrainModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254', cyan2: '#3f7f96' };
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
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));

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
// y-axis title and legend in the space above the plot, wrapping where the canvas is narrow
function top(c, f, yLab, items, y0) {
  c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(yLab, 10, 13);
  let x = 10, y = y0 || 32;
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 34;
    if (x + w - 14 > f.R + 30 && x > 10) { x = 10; y += 17; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 19, y); x += w;
  }
}

const pct = (x, d) => { const v = x * 100; if (v > 0 && v < 0.001) return '<0.001%'; const s = fmt(v, d == null ? (v < 1 ? 3 : v < 10 ? 1 : 0) : d); return (s === '100' && x < 1 ? '>99' : s) + '%'; };
function grid(c, f, ys, yl, xs, xl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  ys.forEach(v => { const y = f.Y(v); c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke(); c.textAlign = 'right'; c.fillText(yl(v), f.L - 8, y); });
  xs.forEach(v => { const x = f.X(v); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(v), x, f.B + 14); });
}
function curve(c, f, pts, col, dash, w) {
  c.strokeStyle = col; c.lineWidth = w || 2.5; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => { const X = f.X(x), Y = f.Y(M.clamp(y, f.y0, f.y1)); i ? c.lineTo(X, Y) : c.moveTo(X, Y); });
  c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const range = (a, b, s) => { const o = []; for (let i = 0; a + i * s <= b + 1e-9; i++) o.push(a + i * s); return o; };
const pp = x => fmt(x * 100) + '%';
const pc0 = v => Math.round(v * 100) + '%';
function wire(ids, S, sync) { const go = () => { sync(); S.dirty = true; }; onIn(ids, go); langHooks.push(sync); sync(); return go; }

/* ───────── ch3: dissociations ───────── */
(() => {
  const read = () => M.dis({ s: num('c3S'), a: num('c3A'), b: num('c3B') });
  const lead = x => u('pct', fmt(Math.max(0, x) * 100));
  function sync() {
    const R = read(), L = M.disRange(R.q.s), p1 = pp(R.p1), p2 = pp(R.p2), d = R.p2 - R.p1;
    put('#c3So', pp(R.q.s)); put('#c3Ao', pp(R.q.a)); put('#c3Bo', pp(R.q.b));
    put('#c3P1', p1); put('#c3P2', p2); put('#c3L2', lead(L.lead2)); put('#c3L1', lead(L.lead1));
    const k = R.p1 > 0.85 && R.p2 > 0.85 ? 'ok' : d > 0.25 ? 'one' : d < -0.25 ? 'two' : 'even';
    putHTML('#c3Say', t('ch3.say.' + k, { p1, p2, l1: lead(L.lead1) }));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = read(), f = frame(w, h, [48, 18, 42, 50], 0, 1, 0, 1);
    grid(c, f, [0, 0.25, 0.5, 0.75, 1], pc0, [0, 0.5, 1], pc0); axes(c, f, t('ch3.cv.x'), '');
    c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(0), f.Y(0)); c.lineTo(f.X(1), f.Y(1)); c.stroke(); c.setLineDash([]);
    for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) { const z = M.dis({ s: R.q.s, a: i / 20, b: j / 20 }); dot(c, f.X(z.p1), f.Y(z.p2), 2, C.cyan2); }
    dot(c, f.X(R.p1), f.Y(R.p2), 7, C.gold);
    top(c, f, t('ch3.cv.y'), [[C.gold, t('ch3.cv.now')], [C.cyan2, t('ch3.cv.all')]]);
  } });
  wire(['c3S', 'c3A', 'c3B'], S, sync);
})();

/* ───────── ch5: a map that touch builds ───────── */
(() => {
  const FC = [C.cyan, C.gold, C.red, C.green, C.violet], memo = new Map();
  const cut = () => $('#c5Cut').checked;
  const run = () => {
    const p = { pre: num('c5T'), use: num('c5U'), cut: cut(), post: cut() ? num('c5P') : 0 }, k = JSON.stringify(p);
    if (!memo.has(k)) { if (memo.size > 60) memo.clear(); memo.set(k, M.som(p)); } return memo.get(k);
  };
  function sync() {
    $('#c5P').disabled = !cut();
    const R = run(), weak = R.cells.filter(x => x.s < 0.9).length, q = R.q;
    put('#c5To', fmt(q.pre)); put('#c5Uo', u('x', fmt(q.use, q.use % 1 ? 1 : 0))); put('#c5Po', fmt(num('c5P')));
    put('#c5Sh', R.share.join('·')); put('#c5Ru', fmt(R.runs)); put('#c5We', fmt(weak)); put('#c5Mo', fmt(R.moved, 2));
    const k = q.cut ? (q.post ? 'post' : 'cut') : q.pre === 0 ? 'start' : R.runs === 5 && R.share.every(x => x > 0) && weak < 6 ? 'map' : 'mid';
    putHTML('#c5Say', t('ch5.say.' + k, { runs: fmt(R.runs), idx: fmt(R.share[1]), weak: fmt(weak), p: fmt(q.post) }));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = run(), N = R.q.N, L = 12, W = w - 24, bw = W / N;
    c.font = FONT; c.textAlign = 'left';
    let x = L, y = 14; ['f1', 'f2', 'f3', 'f4', 'f5'].forEach((k, i) => { const s = t('ch5.cv.' + k), tw = c.measureText(s).width + 28; if (x + tw > w - 6) { x = L; y += 18; } c.fillStyle = FC[i]; c.fillRect(x, y - 5, 10, 10); c.fillStyle = C.mute; c.fillText(s, x + 15, y); x += tw; });
    const T0 = y + 20, sh = 44, B = h - 10, bt = T0 + sh + 30;
    R.cells.forEach((q, j) => { c.fillStyle = FC[q.f]; c.fillRect(L + j * bw, T0, Math.max(1, bw - 1), sh); c.globalAlpha = 0.75; const hh = (B - bt) * M.clamp(q.s, 0, 1); c.fillRect(L + j * bw, B - hh, Math.max(1, bw - 1), hh); c.globalAlpha = 1; });
    c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, B); c.lineTo(L + W, B); c.moveTo(L, bt); c.lineTo(L + W, bt); c.stroke();
    c.fillStyle = C.mute; c.fillText(t('ch5.cv.y'), L, bt - 11); c.textAlign = 'right'; c.fillText('100%', L + W, bt - 11);
  } });
  const go = wire(['c5T', 'c5U', 'c5P'], S, sync);
  $('#c5Cut').addEventListener('change', go);
})();

/* ───────── ch7: routes between the hemispheres ───────── */
(() => {
  const read = () => M.spl({ side: $('input[name=c7S]:checked').value, callosum: $('#c7C').checked, other: num('c7O') });
  function sync() {
    const R = read(), q = R.q, low = pp(Math.min(R.say, R.left));
    put('#c7Oo', pp(q.other)); put('#c7Say1', pp(R.say)); put('#c7R', pp(R.right)); put('#c7L', pp(R.left));
    putHTML('#c7Say', t('ch7.say.' + (q.callosum ? 'whole' : q.other > 0 ? 'leak' : q.side), { say: pp(R.say), lh: pp(R.left), o: pp(q.other), low }));
  }
  const S = reg($('#c7Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = read(), q = R.q, W = Math.min(w, 560), ox = (w - W) / 2, X = v => ox + W * v, left = q.side === 'left';
    const lit = r => (r > 0 ? 0.25 + 0.75 * r : 0);
    const link = (x1, y1, x2, y2, r, wd) => { c.lineWidth = wd || 3; c.strokeStyle = C.dimfill; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); if (r > 0) { c.globalAlpha = lit(r); c.strokeStyle = C.gold; c.stroke(); c.globalAlpha = 1; } };
    const node = (x, y, bw, bh, r, label, round) => { c.beginPath(); if (round) c.ellipse(x, y, bw / 2, bh / 2, 0, 0, Math.PI * 2); else c.rect(x - bw / 2, y - bh / 2, bw, bh); c.fillStyle = C.bg; c.fill(); c.globalAlpha = 0.28 * r; c.fillStyle = C.gold; c.fill(); c.globalAlpha = 1; c.lineWidth = 1.5; c.strokeStyle = r > 0 ? C.gold : C.line; c.stroke(); c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(label, x, y); };
    const y1 = 28, y2 = h * 0.5, y3 = h - 30, bw = Math.min(W * 0.4, 170);
    link(X(0.25), y1, X(0.75), y2, left ? 1 : 0); link(X(0.75), y1, X(0.25), y2, left ? 0 : 1);
    const away = left ? R.rL : R.rR;
    if (q.callosum) link(X(0.25), y2, X(0.75), y2, 1, 9);
    else { c.setLineDash([5, 6]); link(X(0.25), y2, X(0.75), y2, away, 3); c.setLineDash([]); }
    link(X(0.25), y2, X(0.15), y3, R.rL); link(X(0.25), y2, X(0.45), y3, R.rL); link(X(0.75), y2, X(0.82), y3, R.rR);
    node(X(0.25), y1, bw, 34, left ? 1 : 0, t('ch7.cv.lf')); node(X(0.75), y1, bw, 34, left ? 0 : 1, t('ch7.cv.rf'));
    node(X(0.25), y2, bw, 72, R.rL, t('ch7.cv.lh'), 1); node(X(0.75), y2, bw, 72, R.rR, t('ch7.cv.rh'), 1);
    const sw = Math.min(W * 0.26, 120); node(X(0.15), y3, sw, 34, R.rL, t('ch7.cv.sp')); node(X(0.45), y3, sw, 34, R.rL, t('ch7.cv.rhand')); node(X(0.82), y3, sw, 34, R.rR, t('ch7.cv.lhand'));
  } });
  const go = wire(['c7O'], S, sync);
  $('#c7C').addEventListener('change', go); $$('input[name=c7S]').forEach(e => e.addEventListener('change', go));
})();

/* ───────── ch8: the blood response ───────── */
(() => {
  let key = '', R0 = null;
  const run = () => { const p = { gap: num('c8G'), dur: num('c8D') }, k = p.gap + ':' + p.dur; if (k !== key) { key = k; R0 = { ...M.bld(p), one: M.bld({ ...p, n: 1 }) }; } return R0; };
  function sync() {
    const R = run(), g = u('sec', fmt(R.q.gap, 1)), at = u('sec', fmt(R.pk[0] - 1, 1)), two = R.pk.length > 1;
    put('#c8Go', g); put('#c8Do', u('sec', fmt(R.q.dur, 1))); put('#c8Pk', fmt(R.pk.length)); put('#c8At', at); put('#c8Di', pp(R.dip));
    putHTML('#c8Say', t('ch8.say.' + (two ? 'two' : 'one'), { g, at, dip: pp(R.dip) }));
  }
  const S = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = run(), q = R.q, base = R.one.top, f = frame(w, h, [82, 14, 42, 14], 0, 40, -0.35, 2.05);
    const pts = (y, sh) => { const o = []; for (let i = 0; i < y.length; i += 3) { const x = i * q.dt + sh; if (x <= 40) o.push([x, y[i] / base]); } return o; };
    c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'center'; [0, 10, 20, 30, 40].forEach(v => c.fillText(String(v), M.clamp(f.X(v), 12, w - 12), f.B + 13));
    c.textAlign = 'right'; c.fillText(t('ch8.cv.x'), f.R, f.B + 30);
    curve(c, f, pts(R.one.y, 0), C.cyan, [5, 4], 1.4); curve(c, f, pts(R.one.y, q.gap), C.cyan, [5, 4], 1.4);
    curve(c, f, pts(R.y, 0), C.gold);
    for (let x = 0; x <= 40; x += 2) dot(c, f.X(x), f.Y(R.y[Math.round(x / q.dt)] / base), 3, C.gold);
    c.fillStyle = C.red; R.on.forEach(o => c.fillRect(f.X(o), 56, Math.max(3, f.X(o + q.dur) - f.X(o)), 18));
    top(c, f, '', [[C.red, t('ch8.cv.n')], [C.gold, t('ch8.cv.sum')], [C.cyan, t('ch8.cv.one')]], 14);
  } });
  wire(['c8G', 'c8D'], S, sync);
})();

/* ───────── ch8: a scan of nothing ───────── */
(() => {
  let seed = 1;
  // the two ends of the slider are exactly 0.05 / 8,064 and 0.05, the settings the text names
  const level = v => (v < -5.15 ? 0.05 / 8064 : v > -1.35 ? 0.05 : Math.pow(10, v));
  const read = () => M.noi({ p: level(num('c8P')), seed, spot: $('#c8S').checked ? 4 : 0 });
  const small = p => (p >= 0.0095 ? fmt(p, 3) : p >= 0.00095 ? fmt(p, 4) : fmt(p, 6));
  function sync() {
    const R = read(), exp = fmt(R.expect, R.expect < 10 ? 1 : 0), any = R.any > 0.9995 ? '>99.9%' : pct(R.any, 1);
    put('#c8Po', small(R.q.p)); put('#c8Ex', exp); put('#c8Got', fmt(R.fals)); put('#c8An', any); put('#c8Hi', R.q.spot ? R.hit + ' / ' + R.spotN : '—');
    putHTML('#c8Ny', t('ch8n.say.' + (R.q.spot ? 'spot' : R.fals ? 'noise' : 'clean'), { got: fmt(R.fals), exp, any, n: R.spotN, hit: R.hit }));
  }
  const S = reg($('#c8Nv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = read(), q = R.q, z = Math.min((w - 16) / q.w, (h - 16) / q.h), ox = (w - z * q.w) / 2, oy = (h - z * q.h) / 2;
    for (let i = 0; i < R.N; i++) { const x = i % q.w, y = Math.floor(i / q.w), g = Math.round(M.clamp(52 + 16 * R.z[i], 14, 120)); c.fillStyle = `rgb(${g},${g + 4},${g + 12})`; c.fillRect(ox + x * z, oy + y * z, z + 0.4, z + 0.4); }
    for (let i = 0; i < R.N; i++) if (R.z[i] > R.cut) { const x = i % q.w, y = Math.floor(i / q.w), inn = q.spot && (x - R.cx) ** 2 + (y - R.cy) ** 2 <= q.r * q.r; c.fillStyle = inn ? C.gold : '#ff5a47'; c.fillRect(ox + x * z - 0.5, oy + y * z - 0.5, z + 1, z + 1); }
    if (q.spot) { c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath(); c.arc(ox + (R.cx + 0.5) * z, oy + (R.cy + 0.5) * z, (q.r + 1.6) * z, 0, Math.PI * 2); c.stroke(); }
  } });
  const go = wire(['c8P'], S, sync);
  $('#c8S').addEventListener('change', go); $('#c8Again').addEventListener('click', () => { seed = seed % 40 + 1; go(); });
})();

/* ───────── ch11: reverse inference ───────── */
(() => {
  const read = () => M.rev({ prior: num('c11P'), hit: num('c11H'), fa: num('c11F') });
  const p1 = x => pct(x, x > 0 && x < 0.1 ? 1 : 0);
  // whole dots out of 1,000
  const dots = R => ({ a: Math.round(1000 * R.a), b: Math.round(1000 * R.b) });
  function sync() {
    const R = read(), D = dots(R), po = isFinite(R.post) ? pp(R.post) : '—', pr = pp(R.q.prior), k = !isFinite(R.post) || R.bf <= 1.05 ? 'none' : R.bf >= 5 ? 'strong' : 'weak';
    put('#c11Po', pr); put('#c11Ho', p1(R.q.hit)); put('#c11Fo', p1(R.q.fa));
    put('#c11Post', po); put('#c11Bf', isFinite(R.bf) ? u('x', fmt(R.bf, R.bf < 10 ? 1 : 0)) : '—'); put('#c11On', D.a + ' + ' + D.b);
    putHTML('#c11Say', t('ch11.say.' + k, { pr, po }));
  }
  const S = reg($('#c11Cv'), { draw() {
    const { c, w, h } = fit(this.cvs[0]), R = read(), D = dots(R);
    c.font = FONT; c.textAlign = 'left'; let x = 12, y = 14; [[C.gold, 'a'], [C.red, 'b'], [C.dimfill, 'c']].forEach(([col, k]) => { const s = t('ch11.cv.' + k), tw = c.measureText(s).width + 30; if (x + tw > w - 6 && x > 12) { x = 12; y += 18; } dot(c, x + 5, y, 5, col); c.fillStyle = C.mute; c.fillText(s, x + 15, y); x += tw; });
    const T0 = y + 18, H = h - T0 - 8, W = w - 24, cols = Math.max(20, Math.ceil(Math.sqrt(1000 * W / H))), rows = Math.ceil(1000 / cols), z = Math.min(W / cols, H / rows), ox = (w - cols * z) / 2;
    for (let i = 0; i < 1000; i++) dot(c, ox + (i % cols + 0.5) * z, T0 + (Math.floor(i / cols) + 0.5) * z, z * 0.36, i < D.a ? C.gold : i < D.a + D.b ? C.red : C.dimfill);
  } });
  wire(['c11P', 'c11H', 'c11F'], S, sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
