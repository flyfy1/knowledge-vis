/* Why popcorn pops: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PopModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L - 34, f.T - 14); }
}
function grid(c, f, xs, ys, fx = String, fy = String) {
  c.font = FONT; c.lineWidth = 1; c.fillStyle = C.mute; c.strokeStyle = C.grid;
  for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.textAlign = 'right'; c.fillText(fy(y), f.L - 6, f.Y(y)); }
  for (const x of xs) { c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.textAlign = 'center'; c.fillText(fx(x), f.X(x), f.B + 13); }
}
/* legend rows sit above the plot; returns how many rows it used, so the plot can start below them */
function legend(c, x0, x1, y, items) {
  let x = x0, rows = 1; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, sq] of items) {
    const w = c.measureText(label).width + 34;
    if (x + w > x1 && x > x0) { x = x0; y += 18; rows++; }
    if (sq) { c.fillStyle = col; c.fillRect(x, y - 5, 12, 10); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
  return rows;
}
function path(c, pts, col, w = 2.4, dash) {
  c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); };
/* deterministic scatter, so drawings are the same every time */
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const pct = (x, d = 0) => u('pct', fmt(x * 100, d));

const cel = v => u('c', fmt(v, 0)), bar = (v, d = 1) => u('bar', fmt(v, d)), sec = v => u('s', fmt(v, 0)), ms = v => u('ms', fmt(v, v < 10 ? 1 : 0)), times = v => u('x', fmt(v, v < 9.95 ? 1 : 0));
const FOAM = '#f6f1e4', HULL = '#b9772f';
const blob = (c, x, y, r) => { c.fillStyle = FOAM; for (const [a, b, s] of [[0, -0.5, 0.52], [-0.5, -0.12, 0.5], [0.5, -0.1, 0.5], [-0.3, 0.42, 0.5], [0.32, 0.42, 0.5], [0, 0, 0.6]]) { c.beginPath(); c.arc(x + a * r, y + b * r, s * r, 0, 7); c.fill(); } };
const seed = (c, x, y, r, col = C.gold) => { c.fillStyle = HULL; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y, r * 0.82, 0, 7); c.fill(); };

/* ───────── ch2: a sealed kernel ───────── */
(() => {
  const cv = $('#c2Cv'), read = () => { const o = { T: num('c2T'), wet: num('c2W'), hold: num('c2H') }; return { o, k: M.kernel(o) }; };
  function sync() {
    const { o, k } = read();
    put('#c2To', cel(o.T)); put('#c2Wo', u('pct', fmt(o.wet, 1))); put('#c2Ho', bar(o.hold));
    put('#c2P', bar(k.P)); put('#c2U', bar(k.pure)); put('#c2X', bar(Math.max(0, k.across))); put('#c2B', cel(k.burst));
    putHTML('#c2Say', t('ch2.say.' + (k.across <= 0 ? 'low' : k.load >= 1 ? 'burst' : k.load >= 0.9 ? 'near' : 'build'), { t: cel(o.T), x: bar(k.across), l: pct(Math.min(0.99, k.load)), b: cel(k.burst) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { o, k } = read(), rows = legend(c, 14, w - 10, 14, [[C.cyan, t('ch2.cv.pure')], [C.gold, t('ch2.cv.kern')], [C.red, t('ch2.cv.hold')], ['rgba(122,214,160,.4)', t('ch2.cv.band'), 1]]);
    const f = frame(w, h, [36 + rows * 18, 18, 42, 46], 20, 200, 0, 16), a = [], b = [], top = Math.min(16, o.hold + M.ATM);
    c.fillStyle = 'rgba(122,214,160,.16)'; c.fillRect(f.X(M.WU.all.T - M.WU.all.sd), f.T, f.X(M.WU.all.T + M.WU.all.sd) - f.X(M.WU.all.T - M.WU.all.sd), f.B - f.T);
    grid(c, f, [50, 100, 150, 200], [0, 4, 8, 12, 16]); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    for (let T = 20; T <= 200; T += 1) { a.push([f.X(T), f.Y(M.psat(T))]); b.push([T, k.a * M.psat(T)]); }
    path(c, a, C.cyan, 2); const cut = Math.min(200, k.burst);
    path(c, b.filter(p => p[0] <= cut).map(p => [f.X(p[0]), f.Y(p[1])]), C.gold); path(c, b.filter(p => p[0] >= cut - 1).map(p => [f.X(p[0]), f.Y(p[1])]), C.gold, 1.6, [4, 5]);
    path(c, [[f.L, f.Y(top)], [f.R, f.Y(top)]], C.red, 2, [7, 5]);
    if (k.burst <= 200) dot(c, f.X(k.burst), f.Y(top), C.red);
    path(c, [[f.X(o.T), f.T], [f.X(o.T), f.B]], C.mute, 1.2, [3, 4]); dot(c, f.X(o.T), f.Y(k.P), C.gold);
  } });
  onIn(['c2T', 'c2W', 'c2H'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch3: a batch ───────── */
(() => {
  const cv = $('#c3Cv'), read = () => { const T = num('c3T'), set = radio('c3s'); return { T, set, b: M.batch({ T, set }) }; };
  function sync() {
    const { T, b } = read(), n = b.popped;
    put('#c3To', cel(T)); put('#c3N', u('of', n)); put('#c3M', cel(b.mu)); put('#c3L', cel(b.mu + M.inv(0.96) * b.sd));
    putHTML('#c3Say', t('ch3.say.' + (n === 0 ? 'none' : n < 50 ? 'low' : n < M.N ? 'high' : 'all'), { t: cel(T), n }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { T, b } = read(), cols = w > 560 ? 25 : 20, rows = M.N / cols, gx = (w - 28) / cols, gy = Math.min(22, gx * 1.15), r = Math.min(gx, gy) * 0.36;
    b.th.forEach((th, i) => { const x = 14 + gx * (i % cols + 0.5), y = 14 + gy * (Math.floor(i / cols) + 0.5); if (th <= T) blob(c, x, y, r * 1.05); else seed(c, x, y, r); });
    const f = frame(w, h, [14 + gy * rows + 38, 18, 42, 46], 150, 210, 0, 100), a = [];
    grid(c, f, [150, 160, 170, 180, 190, 200, 210], [0, 25, 50, 75, 100]); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    for (let x = 150; x <= 210; x += 0.5) a.push([f.X(x), f.Y(100 * M.cdf((x - b.mu) / b.sd))]);
    path(c, a, C.cyan); path(c, [[f.X(T), f.T], [f.X(T), f.B]], C.mute, 1.2, [3, 4]); dot(c, f.X(T), f.Y(b.popped), FOAM);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3T'], go); onRadio('c3s', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: steam that stays ───────── */
(() => {
  const cv = $('#c4Cv'), read = () => { const keep = num('c4K') / 100, row = +radio('c4r'); return { keep, p: M.puff({ row, keep }) }; };
  function sync() {
    const { keep, p } = read(), q = p.ratio / p.meas;
    put('#c4Ko', pct(keep)); put('#c4V', times(p.ratio)); put('#c4M', times(p.meas)); put('#c4F', times(p.full)); put('#c4L', pct(1 - keep));
    putHTML('#c4Say', t('ch4.say.' + (q < 0.88 ? 'low' : q > 1.12 ? 'high' : 'near'), { k: pct(keep), v: times(p.ratio), m: times(p.meas), l: pct(1 - keep) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { keep, p } = read(), base = h - 58, r0 = Math.min((base - 34) / 2, w * 0.27) / Math.cbrt(330), x1 = w * 0.16, x2 = w * 0.62, R = r0 * Math.cbrt(p.ratio), Rm = r0 * Math.cbrt(p.meas), cy = 26 + (base - 34) / 2;
    seed(c, x1, cy, r0); if (p.ratio > 2) blob(c, x2, cy, R); else seed(c, x2, cy, R);
    c.strokeStyle = C.cyan; c.lineWidth = 2; c.setLineDash([5, 5]); c.beginPath(); c.arc(x2, cy, Rm * 1.05, 0, 7); c.stroke(); c.setLineDash([]);
    c.font = FONT; c.textAlign = 'center'; c.fillStyle = C.mute; c.fillText(t('ch4.cv.before'), x1, 12);
    c.textAlign = 'left'; const lab = t('ch4.cv.after'), m = t('ch4.cv.meas'); let x = Math.min(w * 0.42, w - 14 - 55 - c.measureText(lab).width - c.measureText(m).width); c.fillStyle = FOAM; c.fillRect(x, 7, 11, 10); c.fillStyle = C.mute; c.fillText(lab, x + 16, 12); x += c.measureText(lab).width + 34;
    path(c, [[x, 12], [x + 16, 12]], C.cyan, 2, [4, 4]); c.fillStyle = C.mute; c.fillText(m, x + 21, 12);
    const L = 14, W = w - 28, y = h - 38; c.fillStyle = C.dimfill; c.fillRect(L, y, W, 12); c.fillStyle = C.gold; c.fillRect(L, y, W * keep, 12);
    c.textAlign = 'left'; c.fillStyle = C.gold; c.fillText(t('ch4.cv.kept'), L, h - 12); c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch4.cv.lost'), w - 14, h - 12);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4K'], go); onRadio('c4r', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: the clock of one pop, 100 times slower (at most two marks a second) ───────── */
(() => {
  const cv = $('#c5Cv'), K = M.CLOCK, btn = $('#c5Play'), still = matchMedia('(prefers-reduced-motion: reduce)'); let run = 0, last = 0, now = 0, ac = null;
  const read = () => ({ now, d: num('c5D') }), m = d => u('m', fmt(d, d < 10 ? 1 : 0));
  const ticks = d => [K.pop, ...K.bursts].map(x => M.heard(x, d));
  function sync() {
    const { d } = read(), trip = M.heard(0, d), h = ticks(d)[0], s = M.stage(now);
    put('#c5To', ms(now)); put('#c5Do', m(d)); put('#c5N', ms(now)); put('#c5P', ms(trip)); put('#c5H', ms(h)); put('#c5Play', t(run ? 'ch5.btn.stop' : 'ch5.btn.play'));
    putHTML('#c5Say', t('ch5.say.' + s, { d: m(d), p: ms(trip), h: ms(h) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { d } = read(), L = 16, R = w - 16, end = 300, X = v => L + (R - L) * v / end, q = h / 250, yA = 74 * q, yB = 134 * q, yC = 206 * q, narrow = w < 560, on = (v, col) => (now >= v ? col : C.dimfill);
    c.font = FONT; c.textAlign = 'left';
    for (const [k, y, col] of [['see', 13, C.gold], ['see2', yB - 34, C.green], ['hear', yB + 24, C.cyan]]) { c.fillStyle = col; c.fillText(t('ch5.cv.' + k), L, y); }
    for (const y of [yA, yB, yC]) path(c, [[L, y], [R, y]], C.line, 2);
    const mark = (k, v, y, up, col) => { path(c, [[X(v), y], [X(v), y - up]], on(v, col), 2); c.fillStyle = now >= v ? col : C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.' + k), X(v) + 5, y - up + 2); };
    if (now > K.jump) path(c, [[X(K.jump), yA], [X(Math.min(now, K.land)), yA]], C.gold, 5);
    mark('crack', K.crack, yA, 44, C.gold); mark('leg', K.leg, yA, 29, C.gold); mark('jump', K.jump, yA, 14, C.gold); mark('land', K.land, yA, 44, C.gold);
    mark('first', K.first, yB, 14, C.green); mark('second', K.second, yB, 14, C.green);
    const T = ticks(d); T.forEach((v, i) => path(c, [[X(v), yC], [X(v), yC - (i ? 28 : 20)]], on(v, C.cyan), 3));
    c.fillStyle = now >= T[0] ? C.cyan : C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.pop'), X(T[3]) + 7, yC - 15);
    c.fillStyle = C.mute; for (const v of narrow ? [0, 100, 200] : [0, 50, 100, 150, 200, 250]) { c.textAlign = v ? 'center' : 'left'; c.fillText(String(v), X(v), h - 14); } c.textAlign = 'right'; c.fillText(t('ch5.cv.x'), R, h - 14);
    for (const [a, b] of [[yA - 5, yA + 12], [yB - 5, yB + 12], [yC - 32, h - 26]]) path(c, [[X(now), a], [X(now), b]], C.ink, 2.4);
  } });
  const endAt = () => ticks(num('c5D'))[3] + 20;
  function click() { if (!ac || !$('#c5S').checked) return; const s = ac.createBufferSource(), n = Math.round(ac.sampleRate * 0.06), b = ac.createBuffer(1, n, ac.sampleRate), q = b.getChannelData(0), z = rng(97); for (let i = 0; i < n; i++) q[i] = (z() * 2 - 1) * Math.exp(-i / (n * 0.12)) * 0.35; s.buffer = b; s.connect(ac.destination); s.start(); }
  function set(v) { const T = ticks(num('c5D')); for (const x of T) if (run && now < x && v >= x) click(); now = v; setv('c5T', Math.min(180, v)); sync(); S.dirty = true; }
  function step(ts) {
    if (!run) return; if (!last) last = ts;
    if (still.matches) { if (ts - last > 900) { last = ts; const T = ticks(num('c5D')), next = [K.crack, K.leg, K.jump, K.land, K.second, ...T, endAt()].sort((a, b) => a - b).find(x => x > now + 0.01); if (next == null) stop(); else set(next); } }
    else { const v = now + Math.min(100, ts - last) / 100; last = ts; if (v >= endAt()) { set(endAt()); stop(); } else set(v); }
    if (run) requestAnimationFrame(step);
  }
  function stop() { run = 0; sync(); S.dirty = true; }
  btn.addEventListener('click', () => {
    if (run) { stop(); return; }
    if ($('#c5S').checked && !ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } }
    if (now >= endAt() - 1) now = 0; run = 1; last = 0; sync(); requestAnimationFrame(step);
  });
  $('#c5S').addEventListener('change', () => { if (run && $('#c5S').checked && !ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } } });
  document.getElementById('c5T').addEventListener('input', () => { run = 0; now = num('c5T'); sync(); S.dirty = true; });
  onIn(['c5D'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch6: a hole in the hull ───────── */
(() => {
  const cv = $('#c6Cv'); let memo = '', got = null;
  const read = () => { const d = num('c6D'), air = num('c6A'), k = d + '|' + air; if (k !== memo) { memo = k; got = { d, air, r: M.leak({ d, air }), w: M.leak({ air }) }; } return got; };
  function sync() {
    const { d, air, r, w } = read(), p = r.pop;
    put('#c6Do', u('um', d)); put('#c6Ao', cel(air)); put('#c6O', t(p ? 'ch6.out.pop' : 'ch6.out.none')); put('#c6T', p ? sec(p.t) : t('ch6.none')); put('#c6L', p ? pct(r.left) : '–'); put('#c6K', bar(r.peak));
    putHTML('#c6Say', t('ch6.say.' + (!p ? 'none' : d === 0 ? 'whole' : 'pop'), { d: u('um', d), t: p ? sec(p.t) : '', l: pct(r.left), w: pct(w.left), k: bar(r.peak) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { r, w: q } = read(), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch6.cv.this')], [C.mute, t('ch6.cv.whole')], [C.red, t('ch6.cv.hold')]]), f = frame(w, h, [36 + rows * 18, 18, 42, 46], 0, 180, 0, 10);
    grid(c, f, [0, 60, 120, 180], [0, 2, 4, 6, 8, 10]); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    path(c, [[f.L, f.Y(7 + M.ATM)], [f.R, f.Y(7 + M.ATM)]], C.red, 2, [7, 5]);
    const draw = (z, col, wd) => { path(c, z.path.filter(p => p[0] <= 180).map(p => [f.X(p[0]), f.Y(p[1])]).concat(z.pop ? [[f.X(z.pop.t), f.Y(7 + M.ATM)]] : []), col, wd); };
    draw(q, C.mute, 2); if (q.pop) blob(c, f.X(q.pop.t), f.Y(7 + M.ATM), 7); draw(r, C.gold, 2.8);
    if (r.pop) blob(c, f.X(r.pop.t), f.Y(7 + M.ATM), 3 + 8 * r.left); else dot(c, f.X(r.tPeak), f.Y(r.peak), C.red);
  } });
  onIn(['c6D', 'c6A'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
