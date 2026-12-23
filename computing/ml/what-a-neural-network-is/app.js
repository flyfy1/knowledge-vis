/* What is a neural network: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.NetModels;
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

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const pct = (v, d = 1) => fmt(v * 100, d) + '%';
const every = []; // animated labs: called with dt while visible
function dot(c, x, y, r, fill, ring) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); if (ring) { c.strokeStyle = ring; c.lineWidth = 2; c.stroke(); } }
function grid(c, f, xs, ys, fx, fy) {
  c.font = FONT; c.lineWidth = 1; c.strokeStyle = C.grid;
  for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(fy(y), f.L - 8, f.Y(y)); }
  for (const x of xs) { c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(fx(x), f.X(x), f.B + 14); }
}
// pointer drawing in CSS pixels of the canvas
// gate(): false while a touch should scroll the page instead of drawing (mouse and stylus always draw)
function pen(cv, on, gate) {
  let down = false;
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => { if (gate && e.pointerType === 'touch' && !gate()) return; down = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* synthetic event */ } on('down', at(e)); e.preventDefault(); });
  cv.addEventListener('pointermove', e => { if (down) on('move', at(e)); });
  const end = k => () => { if (down) { down = false; on(k); } };
  cv.addEventListener('pointerup', end('up')); cv.addEventListener('pointercancel', end('cancel')); // cancel = the browser took the touch to scroll
}

/* ───────── ch2: one neuron ───────── */
(() => {
  const cv = $('#n2cv'); let n = 0, from = 0, last = -1;
  const read = () => ({ w1: num('n2w1'), w2: num('n2w2'), b: num('n2b') });
  let P = read();
  const isX = () => radio('n2set') === 'xor', pts = () => (isX() ? M.XORPTS : M.MELONS);
  function sync() {
    const D = pts(), k = M.score(P, D);
    setv('n2w1', P.w1); setv('n2w2', P.w2); setv('n2b', P.b);
    put('#n2w1o', fmt(P.w1, 2)); put('#n2w2o', fmt(P.w2, 2)); put('#n2bo', fmt(P.b, 1));
    put('#n2f', `${fmt(P.w1, 2)} · x₁ ${P.w2 < 0 ? '−' : '+'} ${fmt(Math.abs(P.w2), 2)} · x₂ ${P.b < 0 ? '−' : '+'} ${fmt(Math.abs(P.b), 1)} > 0 ?`);
    put('#n2right', `${k} / ${D.length}`); put('#n2n', String(n));
    putHTML('#n2say', t('ch2.say.' + (k === D.length ? 'done' : isX() ? 'xor' : 'err'), { k: D.length - k, n }));
    S.dirty = true;
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 42, 40], 0, 10, 0, 10);
    const s = 8; for (let x = f.L; x < f.R; x += s) for (let y = f.T; y < f.B; y += s) {
      const X = (x + s / 2 - f.L) / (f.R - f.L) * 10, Y = (f.B - y - s / 2) / (f.B - f.T) * 10;
      c.fillStyle = M.sumOf(P, X, Y) > 0 ? 'rgba(233,185,73,.13)' : 'rgba(99,199,230,.08)'; c.fillRect(x, y, Math.min(s, f.R - x), Math.min(s, f.B - y));
    }
    grid(c, f, [0, 5, 10], [0, 5, 10], String, String);
    axes(c, f, t(isX() ? 'ch2.cv.x1' : 'ch2.cv.x'), t(isX() ? 'ch2.cv.y1' : 'ch2.cv.y'));
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip(); c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath();
    if (Math.abs(P.w2) > Math.abs(P.w1)) { const y = x => -(P.w1 * x + P.b) / P.w2; c.moveTo(f.X(-1), f.Y(y(-1))); c.lineTo(f.X(11), f.Y(y(11))); }
    else if (P.w1) { const x = y => -(P.w2 * y + P.b) / P.w1; c.moveTo(f.X(x(-1)), f.Y(-1)); c.lineTo(f.X(x(11)), f.Y(11)); }
    c.stroke(); c.restore();
    pts().forEach((p, i) => { const bad = (M.sumOf(P, p[0], p[1]) > 0 ? 1 : 0) !== p[2], x = f.X(p[0]), y = f.Y(p[1]);
      dot(c, x, y, 6, p[2] ? C.gold : C.cyan, bad ? C.red : null);
      if (bad) { c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 10, 0, 7); c.stroke(); }
      if (i === last) { c.strokeStyle = C.ink; c.lineWidth = 1.5; c.setLineDash([3, 3]); c.beginPath(); c.arc(x, y, 14, 0, 7); c.stroke(); c.setLineDash([]); } });
    let lx = f.R; for (const [col, k] of [[C.cyan, isX() ? 'neg' : 'raw'], [C.gold, isX() ? 'pos' : 'ripe']]) { const s2 = k === 'neg' ? t('ch2.cv.neg') : k === 'raw' ? t('ch2.cv.raw') : k === 'pos' ? t('ch2.cv.pos') : t('ch2.cv.ripe'); c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(s2, lx, f.T - 14); lx -= c.measureText(s2).width + 10; dot(c, lx, f.T - 14, 4, col); lx -= 16; }
  } });
  const one = () => { const r = M.percStep(P, pts(), from); if (!r) { last = -1; return false; } P = r.P; from = r.next; last = r.at; n++; return true; };
  const reset = () => { P = isX() ? { w1: 1, w2: 1, b: -5 } : Object.assign({}, M.NEURON); n = 0; from = 0; last = -1; sync(); };
  onIn(['n2w1', 'n2w2', 'n2b'], () => { P = read(); n = 0; from = 0; last = -1; sync(); });
  $('#n2step').addEventListener('click', () => { one(); sync(); });
  $('#n2run').addEventListener('click', () => { for (let i = 0; i < 1000 && one(); i++); sync(); });
  $('#n2reset').addEventListener('click', reset); onRadio('n2set', reset);
  langHooks.push(sync); reset();
})();

/* ───────── ch3: XOR, trained ───────── */
(() => {
  const ca = $('#x3a'), cb = $('#x3b'), cache = {}; let play = false, acc = 0;
  const run = () => { const s = num('x3s'), g = radio('x3gate') === 'on', k = s + (g ? 'g' : 'n'); return cache[k] || (cache[k] = M.xorTrain({ seed: s, gate: g, every: 5 })); };
  const snap = R => { const st = M.XT.steps * Math.pow(num('x3t') / 60, 3); return R.snaps[Math.round(st / 5)]; };
  function sync() {
    const R = run(), s = snap(R), o = M.XOR.map(([a, b]) => M.xorFwd(s.p, a, b, R.gate).y);
    // an output within 2 points of 50% is a coin toss, not a right answer
    const right = M.XOR.filter((e, i) => Math.abs(o[i] - 0.5) > 0.02 && (o[i] > 0.5 ? 1 : 0) === e[2]).length;
    put('#x3to', fmt(s.step)); put('#x3so', String(num('x3s')));
    put('#x3right', right + ' / 4'); put('#x3loss', fmt(s.loss, 3));
    put('#x3same', fmt(o[0], 2) + ' · ' + fmt(o[3], 2)); put('#x3diff', fmt(o[1], 2) + ' · ' + fmt(o[2], 2));
    const k = !R.gate ? 'nogate' : right === 4 ? 'solved' : s.step < 1500 ? 'early' : 'stuck';
    putHTML('#x3say', t('ch3.say.' + k, { s: fmt(s.step), l: fmt(s.loss, 3) })); S.dirty = true;
  }
  const S = reg([ca, cb], { draw() {
    const R = run(), s = snap(R), p = s.p;
    { const { c, w, h } = fit(ca), f = frame(w, h, [16, 16, 30, 34], -0.4, 1.4, -0.4, 1.4), q = 7;
      for (let x = f.L; x < f.R; x += q) for (let y = f.T; y < f.B; y += q) { const v = M.xorFwd(p, f.x0 + (x + q / 2 - f.L) / (f.R - f.L) * 1.8, f.y1 - (y + q / 2 - f.T) / (f.B - f.T) * 1.8, R.gate).y; const a = Math.abs(v - .5) * .6; c.fillStyle = v > .5 ? `rgba(233,185,73,${a})` : `rgba(99,199,230,${a})`; c.fillRect(x, y, Math.min(q, f.R - x), Math.min(q, f.B - y)); }
      grid(c, f, [0, 1], [0, 1], String, String);
      for (const [a, b, y] of M.XOR) dot(c, f.X(a), f.Y(b), 8, y ? C.gold : C.cyan, '#0f1219'); }
    { const { c, w, h } = fit(cb), H = M.XOR.map(([a, b]) => M.xorFwd(p, a, b, R.gate)), m = R.gate ? 1.25 : Math.max(1.25, ...H.map(v => Math.max(Math.abs(v.h1), Math.abs(v.h2)) * 1.2)), f = frame(w, h, [16, 16, 30, 34], -m, m, -m, m), q = 7;
      for (let x = f.L; x < f.R; x += q) for (let y = f.T; y < f.B; y += q) { const h1 = -m + (x + q / 2 - f.L) / (f.R - f.L) * 2 * m, h2 = m - (y + q / 2 - f.T) / (f.B - f.T) * 2 * m, v = M.sigmoid(p[6] * h1 + p[7] * h2 + p[8]), a = Math.abs(v - .5) * .6; c.fillStyle = v > .5 ? `rgba(233,185,73,${a})` : `rgba(99,199,230,${a})`; c.fillRect(x, y, Math.min(q, f.R - x), Math.min(q, f.B - y)); }
      grid(c, f, [-1, 0, 1], [-1, 0, 1], v => fmt(v), v => fmt(v));
      H.forEach((v, i) => dot(c, f.X(v.h1), f.Y(v.h2), 8, M.XOR[i][2] ? C.gold : C.cyan, '#0f1219')); }
  } });
  every.push(dt => { if (!play || !S.vis) return; acc += dt; if (acc < 0.06) return; acc = 0; const v = num('x3t'); if (v >= 60) { play = false; return; } setv('x3t', v + 1); sync(); });
  $('#x3play').addEventListener('click', () => { if (reduced.matches) { setv('x3t', 60); sync(); return; } setv('x3t', 0); play = true; sync(); });
  onIn(['x3t'], () => { play = false; sync(); }); onIn(['x3s'], sync); onRadio('x3gate', sync);
  langHooks.push(sync); sync();
})();

/* ───────── ch4: fit a curve ───────── */
(() => {
  const cv = $('#f4cv'); let target = M.targetArr('wave'), seed = 1, net, F = null, prev = null, drawing = false, saved = null;
  const width = () => M.FIT.widths[num('f4n')];
  function start() { net = M.fitNet(width(), target.slice(), { seed }); if (reduced.matches) net.run(M.FIT.steps); sync(); }
  function sync() {
    const e = net.rmse(), done = net.step >= M.FIT.steps;
    put('#f4no', String(width())); put('#f4err', fmt(e, 3)); put('#f4folds', String(net.folds().length)); put('#f4params', String(net.params)); put('#f4step', fmt(net.step));
    putHTML('#f4say', t('ch4.say.' + (!done ? 'run' : e < 0.04 ? 'good' : width() < 8 ? 'few' : 'rough'), { n: width(), e: fmt(e, 3) })); S.dirty = true;
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = F = frame(w, h, [28, 14, 30, 36], -1.5, 1.5, -1.2, 1.2);
    c.fillStyle = 'rgba(240,122,109,.08)'; c.fillRect(f.L, f.T, f.X(-1) - f.L, f.B - f.T); c.fillRect(f.X(1), f.T, f.R - f.X(1), f.B - f.T);
    grid(c, f, [-1, 0, 1], [-1, 0, 1], v => fmt(v), v => fmt(v));
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip();
    c.strokeStyle = C.cyan; c.lineWidth = 5; c.globalAlpha = .55; c.beginPath(); target.forEach((y, i) => { const a = f.X(M.fitX(i)), b = f.Y(y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); c.globalAlpha = 1;
    if (!drawing) { c.strokeStyle = C.gold; c.lineWidth = 2.4; c.beginPath(); for (let i = 0; i <= 300; i++) { const x = -1.5 + i / 100, a = f.X(x), b = f.Y(net.f(x)); i ? c.lineTo(a, b) : c.moveTo(a, b); } c.stroke();
      for (const k of net.folds()) dot(c, f.X(k), f.Y(net.f(k)), 3.5, C.ink); }
    c.restore(); legend(c, Object.assign({}, f, { L: f.L - 8, T: 4 }), [[C.cyan, t('ch4.cv.target')], [C.gold, t('ch4.cv.net')]]);
  } });
  pen(cv, (k, p) => {
    if (!F) return;
    if (k === 'cancel') { prev = null; if (drawing) { drawing = false; target = saved; S.dirty = true; } return; } // the touch became a scroll: undo
    if (k === 'down') saved = target.slice();
    if (k === 'up') { prev = null; if (drawing) { drawing = false; start(); } return; } // a tap without a stroke changes nothing
    if (k === 'move') drawing = true; const x = F.x0 + (p[0] - F.L) / (F.R - F.L) * 3, y = M.clamp(1.2 - (p[1] - F.T) / (F.B - F.T) * 2.4, -1.15, 1.15), i = Math.round((M.clamp(x, -1, 1) + 1) / 2 * (M.FIT.n - 1));
    if (!prev) prev = [i, y];
    if (!drawing) return;
    const [i0, y0] = prev, a = Math.min(i0, i), b = Math.max(i0, i); for (let j = a; j <= b; j++) target[j] = i0 === i ? y : y0 + (y - y0) * (j - i0) / (i - i0);
    prev = [i, y]; S.dirty = true;
  });
  every.push(dt => { if (!S.vis || drawing || net.step >= M.FIT.steps) return; net.run(Math.min(M.FIT.steps - net.step, Math.max(1, Math.round(Math.min(dt, .05) * 1500)))); sync(); });
  $$('[data-f4]').forEach(b => b.addEventListener('click', () => { target = M.targetArr(b.dataset.f4); start(); }));
  $('#f4seed').addEventListener('click', () => { seed++; start(); }); onIn(['f4n'], start);
  langHooks.push(sync); start();
})();

/* ───────── ch5: softmax ───────── */
(() => {
  const cv = $('#s5cv'); let n = 0, z = M.SOFT.z.slice();
  const truth = () => Number(radio('s5k')), T = () => num('s5t');
  function sync() {
    const p = M.softmax(z, T()), k = truth(), top = M.argmax(p);
    z.forEach((v, i) => { setv('s5z' + i, v); put('#s5z' + i + 'o', fmt(v, 1)); }); put('#s5to', fmt(T(), 1));
    put('#s5p', pct(p[k])); put('#s5loss', fmt(M.xent(p, k), 2)); put('#s5n', String(n));
    putHTML('#s5say', t(top === k ? 'ch5.say.right' : 'ch5.say.wrong', { a: t('ch5.name.' + top), p: fmt(p[top] * 100, 0), k: t('ch5.name.' + k), l: fmt(M.xent(p, k), 2) })); S.dirty = true;
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = M.softmax(z, T()), g = M.softGrad(z, T(), truth()), f = frame(w, h, [30, 14, 48, 46], 0, 4, 0, 1);
    grid(c, f, [], [0, .5, 1], String, v => fmt(v * 100) + '%');
    p.forEach((v, i) => { const x = f.X(i + .5), bw = Math.min(64, (f.R - f.L) / 6), k = i === truth(); c.fillStyle = k ? C.gold : C.dimfill; c.fillRect(x - bw / 2, f.Y(v), bw, f.B - f.Y(v));
      c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(pct(v), x, f.Y(v) - 10); c.fillStyle = k ? C.gold : C.mute; c.fillText(t('ch5.name.' + i), x, f.B + 14);
      c.fillStyle = g[i] < 0 ? C.green : C.red; c.fillText((g[i] < 0 ? '↑ ' : '↓ ') + fmt(Math.abs(g[i]), 2), x, f.B + 34); });
  } });
  $('#s5step').addEventListener('click', () => { const g = M.softGrad(z, T(), truth()); z = z.map((v, i) => M.clamp(v - g[i], -4, 8)); n++; sync(); });
  $('#s5reset').addEventListener('click', () => { z = M.SOFT.z.slice(); setv('s5t', 1); n = 0; $('input[name="s5k"][value="0"]').checked = true; sync(); });
  onIn([0, 1, 2, 3].map(i => 's5z' + i), () => { z = z.map((v, i) => num('s5z' + i)); n = 0; sync(); }); onIn(['s5t'], sync); onRadio('s5k', () => { n = 0; sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: digits ───────── */
(() => {
  const pad = $('#d7pad'), bars = $('#d7bars'), tiles = $('#d7tiles'), H = M.DIG.hidden, W = M.unpack(window.NET_WEIGHTS.digits), r = M.rng(77);
  const coarse = window.matchMedia('(pointer: coarse)');
  let armed = false, strokes = [], kind = 'made', next = 3, x, f; const top = Array.from({ length: H }, (_, j) => { let m = 0; for (let i = 0; i < 196; i++) m = Math.max(m, Math.abs(W[j * 196 + i])); return m; });
  // generated digits live in a unit box around 0; the pad shows them at 0.72 of its side
  const toPad = s => s.map(q => q.map(([a, b]) => [.5 + a * .72, .5 + b * .72]));
  function calc() { x = M.render(strokes); f = M.netFwd(W, H, x); sync(); }
  function sync() {
    const any = strokes.length > 0, p = f.p, a = M.argmax(p), o = p.map((v, i) => [v, i]).sort((u2, v2) => v2[0] - u2[0]);
    put('#d7top', any ? String(a) : t('na')); put('#d7p', any ? pct(p[a]) : t('na')); put('#d7second', any ? `${o[1][1]} (${pct(o[1][0])})` : t('na')); put('#d7on', any ? `${[...f.h].filter(v => v > 0).length} / ${H}` : t('na'));
    putHTML('#d7say', t('ch7.say.' + (!any ? 'empty' : kind === 'odd' ? 'odd' : p[a] > .8 ? 'sure' : 'unsure'), { d: a, p: fmt(p[a] * 100, 0), e: o[1][1] })); S.dirty = true;
  }
  const S = reg([pad, bars, tiles], { draw() {
    { const { c, w, h } = fit(pad), s = Math.min(w, h); c.strokeStyle = C.ink; c.lineWidth = s * .055; c.lineCap = c.lineJoin = 'round'; for (const q of strokes) { c.beginPath(); q.forEach(([a, b], i) => { i ? c.lineTo(a * s, b * s) : c.moveTo(a * s, b * s); }); if (q.length === 1) c.lineTo(q[0][0] * s + .1, q[0][1] * s); c.stroke(); } }
    if (coarse.matches && !armed) { const { c, w, h } = { c: pad.getContext('2d'), w: pad.clientWidth, h: pad.clientHeight }; c.font = FONT; c.textAlign = 'center'; c.fillStyle = C.gold; c.fillText(t('ch7.cv.tap'), w / 2, h - 12); }
    { const { c, w, h } = fit(bars), g = Math.min(8, (w * .38) / 14), gy = (h - g * 14) / 2; for (let i = 0; i < 196; i++) { const v = Math.round(24 + 210 * x[i]); c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(10 + (i % 14) * g, gy + Math.floor(i / 14) * g, g - 1, g - 1); }
      const L = 10 + g * 14 + 34, R = w - 52, rh = (h - 16) / 10; f.p.forEach((v, i) => { const y = 8 + rh * (i + .5), best = strokes.length && i === M.argmax(f.p); c.fillStyle = best ? C.gold : C.mute; c.textAlign = 'right'; c.fillText(String(i), L - 8, y); c.fillStyle = C.grid; c.fillRect(L, y - rh * .3, R - L, rh * .6); if (strokes.length) { c.fillStyle = best ? C.gold : C.cyan; c.fillRect(L, y - rh * .3, (R - L) * v, rh * .6); c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(pct(v, 0), R + 6, y); } }); }
    { const { c, w, h } = fit(tiles), cols = w > 560 ? 8 : 4, rows = H / cols, cw = w / cols, ch = h / rows, g = Math.min((cw - 14) / 14, (ch - 16) / 14), mx = Math.max(1e-9, ...f.h);
      for (let j = 0; j < H; j++) { const x0 = (j % cols) * cw + (cw - g * 14) / 2, y0 = Math.floor(j / cols) * ch + 4; c.fillStyle = '#171c27'; c.fillRect(x0, y0, g * 14, g * 14);
        for (let i = 0; i < 196; i++) { const v = W[j * 196 + i] / top[j]; if (Math.abs(v) < .06) continue; c.fillStyle = v > 0 ? `rgba(233,185,73,${Math.min(1, v * 1.2)})` : `rgba(99,199,230,${Math.min(1, -v * 1.2)})`; c.fillRect(x0 + (i % 14) * g, y0 + Math.floor(i / 14) * g, g, g); }
        c.fillStyle = C.grid; c.fillRect(x0, y0 + g * 14 + 3, g * 14, 4); if (strokes.length) { c.fillStyle = C.green; c.fillRect(x0, y0 + g * 14 + 3, g * 14 * f.h[j] / mx, 4); } } }
  } });
  pen(pad, (k, p) => { if (k === 'up' || k === 'cancel') { calc(); return; } const b = pad.getBoundingClientRect(), s = Math.min(b.width, b.height), q = [M.clamp(p[0] / s, 0, 1), M.clamp(p[1] / s, 0, 1)]; if (k === 'down') { if (kind !== 'drawn') strokes = []; kind = 'drawn'; strokes.push([q]); } else strokes[strokes.length - 1].push(q); calc(); }, () => armed);
  // Touch: swipes scroll past the pad until it is tapped; a touch outside this lab, or the pad leaving the screen, ends writing.
  const arm = v => { if (v === armed) return; armed = v; pad.classList.toggle('armed', v); S.dirty = true; };
  let lastType = ''; pad.addEventListener('pointerdown', e => { lastType = e.pointerType; });
  pad.addEventListener('click', () => { if (lastType === 'touch') arm(true); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest || !e.target.closest('#lab7')) arm(false); });
  new IntersectionObserver(es => { if (!es[es.length - 1].isIntersecting) arm(false); }).observe(pad);
  const make = () => { strokes = toPad(M.digitStrokes(next, r)); kind = 'made'; next = (next + 3) % 10; calc(); };
  $('#d7next').addEventListener('click', make); $('#d7clear').addEventListener('click', () => { strokes = []; kind = 'drawn'; calc(); });
  $('#d7odd').addEventListener('click', () => { strokes = M.NOTDIGIT.map(q => q.map(([a, b]) => [.18 + .64 * a, .18 + .64 * b])); kind = 'odd'; calc(); });
  langHooks.push(sync); make();
})();

let t0 = 0;
requestAnimationFrame(function tick(now) { const dt = t0 ? (now - t0) / 1000 : 0; t0 = now; every.forEach(f => f(dt)); requestAnimationFrame(tick); });
applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
