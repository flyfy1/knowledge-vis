/* How rocks form: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.RockModels;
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

const TW = 2 * Math.PI;
function arrow(c, x0, y0, x1, y1, col, w) {
  const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1.5) return; const a = (x1 - x0) / L, b = (y1 - y0) / L, k = Math.min(7, L * 0.6);
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w || 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - a * k, y1 - b * k); c.stroke();
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - a * k - b * k * 0.55, y1 - b * k + a * k * 0.55); c.lineTo(x1 - a * k + b * k * 0.55, y1 - b * k - a * k * 0.55); c.fill();
}

const ROCKC = { melt: '#ff9a5c', ign: C.red, sed: '#cdb48a', srk: C.gold, met: C.violet };
// a length of time in words: seconds up to billions of years
function dur(sec) {
  const y = sec / M.YR, d = sec / 86400, r = (v, k) => u(k, fmt(v, v < 10 ? 1 : 0));
  return sec < 90 ? r(sec, 's') : sec < 5400 ? r(sec / 60, 'min') : d < 2 ? r(sec / 3600, 'h') : d < 60 ? r(d, 'd') : y < 2 ? r(y * 12, 'mon') : y < 1e4 ? r(y, 'y') : effLang() === 'zh' ? (y < 1e8 ? r(y / 1e4, 'wy') : r(y / 1e8, 'yi')) : y < 1e6 ? r(y / 1e3, 'ky') : r(y / 1e6, 'my');
}
const len = m => m < 1 ? u('cm', fmt(m * 100, m < 0.1 ? 1 : 0)) : m < 1000 ? u('m', fmt(m, m < 10 ? 1 : 0)) : u('km', fmt(m / 1000, 1));
const small = m => { const mm = m * 1000; return mm < 0.0095 ? u('um', fmt(mm * 1000, mm < 0.001 ? 2 : 1)) : u('mm', fmt(mm, mm < 0.1 ? 3 : mm < 1 ? 2 : 1)); };
const heat = T => { const q = Math.max(0, Math.min(1, (T - 20) / 1130)); const s = [[20, 26, 40], [90, 30, 40], [200, 60, 30], [255, 150, 60], [255, 226, 130]], k = q * 4, i = Math.min(3, Math.floor(k)), f = k - i; return 'rgb(' + s[i].map((v, j) => Math.round(v + (s[i + 1][j] - v) * f)).join() + ')'; };

/* ───────── ch2: a sheet of melt going cold ───────── */
(() => {
  const cv = $('#c2Cv'); let L = 15, A = null, now = 0;
  function sync() {
    L = Math.pow(10, num('c2L')); const all = M.solidTime(L); now = all * num('c2T') / 100; A = M.cool(L, now);
    put('#c2Lo', len(L)); put('#c2To', u('pct', num('c2T'))); put('#c2N', num('c2T') ? dur(now) : u('s', 0)); put('#c2C', A.crust >= L * 0.999 ? t('ch2.through') : len(A.crust)); put('#c2H', u('deg', fmt(A.hot, 0))); put('#c2S', dur(all));
    putHTML('#c2Say', t('ch2.say.' + (num('c2T') === 0 ? 'zero' : num('c2T') >= 100 ? 'done' : 'part'), { l: len(L), t: dur(all), t2: dur(all * 4), l2: len(L * 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [30, 24, 44, 62], 0, 1200, L, 0), n = A.prof.length;
    A.prof.forEach((p, i) => { c.fillStyle = heat(p[1]); c.fillRect(f.L - 12, f.T + (f.B - f.T) * i / n, 10, (f.B - f.T) / n + 1); });
    grid(c, f, [0, 300, 600, 900, 1200], [], v => fmt(v, 0), String); c.textAlign = 'right'; c.fillStyle = C.mute; [0, 0.5, 1].forEach(q => c.fillText(q ? len(q * L) : u('m', 0), f.L - 16, f.T + (f.B - f.T) * q + (q ? q === 1 ? -6 : 0 : 6)));
    axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    const x = f.X(M.HEAT.crust); c.strokeStyle = C.cyan; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.setLineDash([]);
    c.strokeStyle = C.red; c.lineWidth = 2.6; c.beginPath(); [[M.HEAT.cold, 0]].concat(A.prof.map(p => [p[1], p[0]])).forEach((p, i) => { const X = f.X(p[0]), Y = f.Y(p[1]); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke();
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2L', 'c2T'], go);
  $('#c2A').addEventListener('click', () => { setv('c2L', 1.176); setv('c2T', 100); go(); }); $('#c2K').addEventListener('click', () => { setv('c2L', 2.079); setv('c2T', 44); go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: crystals ───────── */
(() => {
  const cv = $('#c3Cv'), buf = document.createElement('canvas'); let G = null, key = '', seed = 7, s = 0; const PAL = ['#e9b949', '#63c7e6', '#7ad6a0', '#b39dfb', '#f07a6d', '#d5d7de', '#8fa3c8', '#c98f5a'];
  function sync() {
    const L = Math.pow(10, num('c3L')), sec = M.solidTime(L), more = Math.pow(10, num('c3N')), k = L + '/' + more + '/' + seed; if (k !== key) { G = M.grow(sec, seed, 0, more); key = k; }
    s = G.S * num('c3P') / 100; let hit = 0; for (const v of G.at) if (v <= s) hit++; const share = hit / G.at.length, end = G.solid, kind = end < 0.02 ? 'glass' : end < 0.98 ? 'mix' : G.size < 2e-4 ? 'fine' : G.size < 1e-3 ? 'mid' : 'big';
    put('#c3Lo', len(L)); put('#c3No', '×' + fmt(more, more < 0.095 ? 2 : more < 9.5 ? 1 : 0)); put('#c3Po', u('pct', num('c3P'))); put('#c3T', dur(sec)); put('#c3D', kind === 'glass' ? t('none') : small(G.size)); put('#c3S', u('pct', fmt(share * 100, share > 0 && share < 0.1 ? 1 : 0))); put('#c3E', t('ch3.kind.' + kind));
    putHTML('#c3Say', t('ch3.say.' + kind, { d: small(G.size), g: fmt((1 - end) * 100, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = G.P, sz = Math.min(w - 20, h - 50), x0 = (w - sz) / 2; buf.width = buf.height = P; const b = buf.getContext('2d'), I = b.createImageData(P, P);
    for (let i = 0; i < P * P; i++) { const on = G.at[i] <= s, o = on ? G.own[i] : -1; let col = [58, 34, 26]; if (o >= 0) { const q = G.list[o], e = parseInt(PAL[Math.floor(q.a * 8)].slice(1), 16), rt = i % P < P - 1 ? G.own[i + 1] : o, dn = i < P * (P - 1) ? G.own[i + P] : o, edge = (rt !== o || dn !== o) ? 0.45 : 0.55 + 0.4 * ((q.a * 97) % 1); col = [e >> 16, e >> 8 & 255, e & 255].map(v => v * edge); } I.data.set([...col, 255], i * 4); }
    b.putImageData(I, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(buf, x0, 8, sz, sz);
    const pw = [0.0001, 0.001, 0.01, 0.1, 1, 10, 100, 1000].map(v => v / 1000), bar = pw.filter(v => v < G.W * 0.6).pop() || G.W / 4, bw = bar / G.W * sz; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, h - 20); c.lineTo(x0 + bw, h - 20); c.stroke(); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(bar < 1e-5 ? u('um', fmt(bar * 1e6, bar < 1e-6 ? 1 : 0)) : bar < 0.01 ? u('mm', fmt(bar * 1000, bar < 1e-4 ? 2 : bar < 1e-3 ? 1 : 0)) : u('cm', fmt(bar * 100, 0)), x0 + bw + 10, h - 20);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3L', 'c3P', 'c3N'], go); $('#c3New').addEventListener('click', () => { seed++; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: down and back up ───────── */
(() => {
  const cv = $('#c5Cv'); let B = null, o = null;
  const name = g => t('ch5.' + radio('c5m') + '.' + g);
  function sync() {
    o = { z: num('c5Z'), grad: num('c5G'), rate: num('c5R'), p: num('c5P') / 100 }; B = M.bury(o);
    put('#c5Zo', u('km', fmt(o.z, 1))); put('#c5Go', u('gkm', o.grad)); put('#c5Ro', u('mmy', o.rate)); put('#c5Po', t(o.p === 0 ? 'ch5.at.start' : o.p < 0.5 ? 'ch5.at.down' : o.p === 0.5 ? 'ch5.at.deep' : o.p < 1 ? 'ch5.at.up' : 'ch5.at.back'));
    put('#c5N', o.p < 0.02 ? t('ch5.' + radio('c5m') + '.loose') : name(B.grade)); put('#c5T', u('deg', fmt(B.T, 0))); put('#c5Pr', u('mpa', fmt(B.P, 0))); put('#c5B', dur(B.back * 1e6 * M.YR));
    putHTML('#c5Say', t('ch5.say.' + (o.p < 0.02 ? 'start' : B.grade === 3 ? 'melt' : B.grade === 0 ? 'soft' : o.p < 1 ? 'hard' : 'back'), { r: name(B.grade), t: fmt(B.peakT, 0), z: fmt(o.p <= 0.5 ? B.now : o.z, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [48, 24, 44, 40], 0, 1000, 27, 0), G = M.GRADE, ed = [0, ...G, 1000], col = ['rgba(233,185,73,.13)', 'rgba(122,214,160,.13)', 'rgba(179,157,251,.18)', 'rgba(255,154,92,.24)'];
    for (let i = 0; i < 4; i++) { c.fillStyle = col[i]; c.fillRect(f.X(ed[i]), f.T, f.X(ed[i + 1]) - f.X(ed[i]), f.B - f.T); c.fillStyle = C.ink; c.textAlign = 'center'; c.font = '600 ' + FONT; c.fillText('ABCD'[i], f.X((ed[i] + ed[i + 1]) / 2), f.T - 10); c.font = FONT; }
    grid(c, f, [0, 200, 450, 700, 1000], [0, 5, 10, 15, 20, 25], v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch5.cv.x'), ''); c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch5.cv.y'), 6, 14);
    curve(c, f, [[M.tempAt(0, o.grad), 0], [M.tempAt(27, o.grad), 27]], C.dimfill, 2, [5, 4]); curve(c, f, [[M.tempAt(0, o.grad), 0], [M.tempAt(o.p <= 0.5 ? B.now : o.z, o.grad), o.p <= 0.5 ? B.now : o.z]], C.red, 3);
    if (o.p > 0.5) { c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.arc(f.X(B.peakT), f.Y(o.z), 6, 0, TW); c.stroke(); } dot(c, f.X(B.T), f.Y(B.now), 6.5, C.gold);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5Z', 'c5G', 'c5R', 'c5P'], go); onRadio('c5m', go);
  langHooks.push(sync); sync();
})();

/* ───────── ch6: parcels wandering through the cycle ───────── */
(() => {
  const cv = $('#c6Cv'), N = 200; let Q = M.parcels(N, 5); const k = () => num('c6K'), side = () => num('c6X');
  function sync() {
    const kk = k(), left = Q.list.filter(p => !p.moved).length / N; put('#c6Ko', t(kk < -0.05 ? 'ch6.k.deep' : kk > 0.05 ? 'ch6.k.up' : 'ch6.k.mid')); put('#c6Xo', '×' + fmt(side(), side() % 1 ? 2 : 0)); put('#c6T', Q.t ? dur(Q.t * 1e6 * M.YR) : u(effLang() === 'zh' ? 'wy' : 'my', 0)); put('#c6U', u('pct', fmt(left * 100, 1))); put('#c6L', fmt(Q.laps, 0)); put('#c6B', Q.laps ? u('pct', fmt(Q.book / Q.laps * 100, 0)) : t('none'));
    putHTML('#c6Say', t('ch6.say.' + (Q.t === 0 ? 'zero' : 'run'), { n: fmt(Q.laps, 0), b: fmt(Q.book, 0), e: fmt(M.textbook(kk, side()) * 100, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), bw = Math.min(150, w * 0.3), bh = Math.min(96, h * (w < 480 ? 0.23 : 0.25)), X = [w / 2, w * 0.17, w / 2, w * 0.83, w * 0.7], Y = [h - bh / 2 - 6, h * 0.42, bh / 2 + 4, h * 0.36, h * 0.66];
    X[4] = w * 0.83; Y[4] = h * 0.7; Y[3] = h * 0.34;
    if (w < 480) { const l = bw / 2 + 2, r = w - bw / 2 - 2; X.splice(0, 5, l, l, l, r, r); Y.splice(0, 5, h - bh / 2 - 4, h / 2, bh / 2 + 4, bh / 2 + 4, h * 0.62); }   // two columns on a phone, so every arrow has room
    const P = M.chances(k(), side());
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i !== j && P[i][j] > 0) {
      const dx = X[j] - X[i], dy = Y[j] - Y[i], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, off = P[j][i] > 0 ? 7 : 0, cut = (ex, ey) => Math.min(Math.abs(ux) > 1e-6 ? ex / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-6 ? ey / Math.abs(uy) : 1e9) + 3, q = cut(bw / 2, bh / 2), book = (i === 1 && j === 2) || (i === 2 && j === 3) || (i === 3 && j === 4) || (i === 4 && j === 0) || (i === 0 && j === 1);
      arrow(c, X[i] + ux * q - uy * off, Y[i] + uy * q + ux * off, X[j] - ux * q - uy * off, Y[j] - uy * q + ux * off, book ? C.gold : C.mute, 1 + Math.min(3, P[i][j] * 22));
    }
    for (let s = 0; s < 5; s++) {
      const x = X[s] - bw / 2, y = Y[s] - bh / 2, col = ROCKC[M.ST[s]]; c.fillStyle = '#141821'; c.fillRect(x, y, bw, bh); c.strokeStyle = col; c.lineWidth = 1.5; c.strokeRect(x, y, bw, bh); c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(t('ch6.cv.' + M.ST[s]), X[s], y + 12);
      const l = Q.list.filter(p => p.s === s), cols = Math.floor((bw - 10) / 6), rows = Math.max(1, Math.floor((bh - 26) / 6)), g = l.length > cols * rows ? Math.sqrt(cols * rows / l.length) * 6 : 6, cc = Math.max(1, Math.floor((bw - 10) / g)); l.forEach((p, i) => { c.globalAlpha = p.moved ? 0.75 : 1; dot(c, x + 5 + g / 2 + (i % cc) * g, y + 24 + g / 2 + Math.floor(i / cc) * g, g * 0.4, p.moved ? col : C.ink); }); c.globalAlpha = 1;
    }
  } });
  const go = () => { sync(); S.dirty = true; }, reset = () => { Q = M.parcels(N, 5); go(); };
  onIn(['c6K', 'c6X'], reset); $('#c6S').addEventListener('click', () => { M.advance(Q, k(), 1, side()); go(); }); $('#c6R').addEventListener('click', () => { M.advance(Q, k(), 50, side()); go(); }); $('#c6Z').addEventListener('click', reset);
  langHooks.push(sync); sync();
})();

/* ───────── ch7: put the cliff in order ───────── */
(() => {
  const cv = $('#c7Cv'), box = $('#c7Ev'); let done = [], bad = null; const id = () => radio('c7s'), L = e => 'ABCDEFGH'[ORDER[id()].indexOf(e)];
  const ORDER = { easy: ['gravel', 'erode', 'lime', 'sand', 'tilt', 'mud'], hard: ['ash', 'dykeA', 'lime', 'erode', 'sand', 'fault', 'mud', 'dykeB'] };   // button order, not the answer
  const label = e => L(e) + ' ' + t('ch7.ev.' + e);
  function sync() {
    box.textContent = ''; for (const e of ORDER[id()]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = (done.includes(e) ? done.indexOf(e) + 1 + '. ' : '') + label(e); b.disabled = done.includes(e); b.dataset.ev = e; b.addEventListener('click', () => pick(e)); box.appendChild(b); }
    const n = M.CLIFF[id()].ev.length; put('#c7D', done.length ? done.map(L).join(' → ') : t('none')); put('#c7O', fmt(M.orders(id(), done), 0));
    putHTML('#c7Say', bad ? t('ch7.bad.' + bad[2], { a: label(bad[0]), b: label(bad[1]) }) : t('ch7.say.' + (done.length === n ? 'done' + id() : done.length ? 'go' : 'zero'), { k: n - done.length })); S && (S.dirty = true);
  }
  function pick(e) { bad = M.broken(id(), done, e); if (!bad) done.push(e); const next = ORDER[id()][ORDER[id()].indexOf(e)]; sync(); const b = box.querySelector(`[data-ev="${next}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); }
  let S = null;
  S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), hard = id() === 'hard', X = x => x * w, Y = y => y * h, seen = e => done.includes(e), col = { sand: '#8f7440', mud: '#4d5870', lime: '#a5a08e', gravel: '#9a5a3c', ash: '#7c5aa8' };
    const poly = (p, k) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(X(q[0]), Y(q[1])) : c.moveTo(X(q[0]), Y(q[1]))); c.closePath(); c.fillStyle = col[k] || k; c.fill(); c.strokeStyle = '#0c0e13'; c.lineWidth = 1.5; c.stroke(); };
    const tag = (x, y, e) => { dot(c, X(x), Y(y), 12, seen(e) ? C.green : '#0c0e13'); c.strokeStyle = C.ink; c.lineWidth = 1; c.beginPath(); c.arc(X(x), Y(y), 12, 0, TW); c.stroke(); c.fillStyle = seen(e) ? '#0c0e13' : C.ink; c.textAlign = 'center'; c.font = '600 ' + FONT; c.fillText(L(e), X(x), Y(y) + 0.5); c.font = FONT; };
    c.save(); c.beginPath(); c.rect(0, Y(0.04), w, h); c.clip();
    if (!hard) {
      const e = 0.4, s = -0.55, band = (a, b, k) => poly([[a, e], [b, e], [b + s, 1.02], [a + s, 1.02]], k); band(-0.2, 0.62, 'lime'); band(0.62, 0.98, 'mud'); band(0.98, 1.8, 'sand');
      poly([[0, 0.12], [1, 0.12], [1, e], [0, e]], 'gravel'); c.fillStyle = 'rgba(12,14,19,.35)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(X((i * 0.7549) % 1), Y(0.15 + ((i * 0.5698) % 1) * 0.22), 2 + i % 4, 0, TW); c.fill(); }
      c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); c.moveTo(0, Y(e)); c.lineTo(w, Y(e)); c.stroke();
      c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath(); c.moveTo(X(0.867), Y(0.46)); c.lineTo(X(0.627), Y(0.73)); c.stroke();
      c.restore(); tag(0.5, 0.22, 'gravel'); tag(0.12, e, 'erode'); tag(0.12, 0.62, 'lime'); tag(0.5, 0.68, 'mud'); tag(0.9, 0.8, 'sand'); tag(0.747, 0.595, 'tilt');
    } else {
      const e = 0.3, fx = y => 0.68 - (y - e) * 0.12, dr = 0.1; const side = (l, off) => { const y1 = 0.5 + off, y2 = 0.74 + off; const pr = (a, b, k) => poly(l ? [[0, a], [fx(a), a], [fx(b), b], [0, b]] : [[fx(a), a], [1, a], [1, b], [fx(b), b]], k); pr(e, y1, 'lime'); pr(y1, y2, 'mud'); pr(y2, 1.03, 'sand'); };
      side(true, 0); side(false, dr); const dyke = (x, top, wd, o2, cc) => poly([[x - wd, top], [x + wd, top], [x + wd + o2, 1.03], [x - wd + o2, 1.03]], cc);
      // dyke A slopes down to the fault; its other half lies on the right block, moved down by the same dr as the layers
      poly([[0.42, e], [0.52, e], [fx(0.428), 0.428], [fx(0.508), 0.508]], C.red); poly([[fx(0.428 + dr), 0.428 + dr], [1.01, 0.838], [1.01, 0.927], [fx(0.508 + dr), 0.508 + dr]], C.red);
      dyke(0.2, 0.6, 0.025, 0.02, C.cyan);
      c.strokeStyle = C.ink; c.lineWidth = 2.5; c.setLineDash([7, 4]); c.beginPath(); c.moveTo(X(fx(e)), Y(e)); c.lineTo(X(fx(1.03)), Y(1.03)); c.stroke(); c.setLineDash([]);
      poly([[0, 0.12], [1, 0.12], [1, e], [0, e]], 'ash'); c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); c.moveTo(0, Y(e)); c.lineTo(w, Y(e)); c.stroke();
      c.restore(); tag(0.4, 0.2, 'ash'); tag(0.1, e, 'erode'); tag(0.25, 0.41, 'lime'); tag(0.42, 0.62, 'mud'); tag(0.08, 0.9, 'sand'); tag(0.55, 0.37, 'dykeA'); tag(0.21, 0.76, 'dykeB'); tag(fx(0.86), 0.88, 'fault');
    }
  } });
  onRadio('c7s', () => { done = []; bad = null; sync(); }); $('#c7U').addEventListener('click', () => { if (bad) bad = null; else done.pop(); sync(); }); $('#c7Z').addEventListener('click', () => { done = []; bad = null; sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: two uranium clocks ───────── */
(() => {
  const cv = $('#c8Cv'); let Z = null, o = null; const ga = y => u(effLang() === 'zh' ? 'yi' : 'ga', effLang() === 'zh' ? fmt(y / 1e8, 1) : fmt(y / 1e9, 2));
  function sync() {
    const T = num('c8T'), U = $('#c8U'); if (Number(U.value) > T - 0.1) U.value = String(Math.max(0, Math.floor((T - 0.1) * 20) / 20)); o = { t: T * 1e9, t1: num('c8U') * 1e9, f: num('c8F') / 100, mess: $('#c8M').checked }; Z = M.zircons(o); const ln = Z.line, okL = ln && ln.upper;
    put('#c8To', ga(o.t)); put('#c8Uo', o.t1 ? ga(o.t1) : t('ch8.today')); put('#c8Fo', u('pct', num('c8F'))); put('#c8A', ga(Z.worst.a238)); put('#c8B', ga(Z.worst.a235)); put('#c8P', okL ? ga(ln.upper) : t('ch8.nol')); put('#c8Q', okL && ln.lower != null ? ga(Math.max(0, ln.lower)) : t('ch8.nol'));
    putHTML('#c8Say', t('ch8.say.' + (o.mess ? 'mess' : !o.f ? 'agree' : 'line'), { g: ga(Z.worst.a235 - Z.worst.a238), e: ga(okL ? Math.abs(Math.max(0, ln.lower || 0) - o.t1) : 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = Math.max(o.t * 1.12, 4e8), xm = M.ratio('u235', top), ym = M.ratio('u238', top), f = frame(w, h, [30, 20, 44, 48], 0, xm, 0, ym); const xt = ticks(xm, 4), yt = ticks(ym, 4), dg = v => v[1] < 0.02 ? 3 : v[1] < 0.2 ? 2 : v[1] < 2 ? 1 : 0;
    grid(c, f, xt, yt, v => fmt(v, dg(xt)), v => fmt(v, dg(yt))); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    const pts = []; for (let i = 0; i <= 160; i++) { const a = top * i / 160; pts.push([M.ratio('u235', a), M.ratio('u238', a)]); } curve(c, f, pts, C.cyan, 2.4);
    if (Z.line) curve(c, f, [[0, Z.line.a], [xm, Z.line.a + Z.line.b * xm]], C.gold, 1.6, [5, 4]);
    const mark = (a, col) => { dot(c, f.X(M.ratio('u235', a)), f.Y(M.ratio('u238', a)), 6, col); }; mark(o.t, C.gold); if (o.t1 > 0 && o.f) mark(o.t1, C.green);
    Z.g.forEach(p => { c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(f.X(p.x), f.Y(p.y), 4.5, 0, TW); c.stroke(); });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8T', 'c8U', 'c8F'], go); $('#c8M').addEventListener('change', go);
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
