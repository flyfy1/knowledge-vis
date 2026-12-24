/* How paper folds: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.FoldModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const F = { gold: '#6d5a2b', cyan: '#2c5666', green: '#335a48', violet: '#4d4570', red: '#6b3d3a', dim: '#262d3b' };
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
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cvs.forEach(cv => { if (cv.__vis) cv.dataset.drawn = String(1 + Number(cv.dataset.drawn || 0)); }); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const poly = (c, P, fill, stroke, w) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 1; c.lineJoin = 'round'; c.stroke(); } };
const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

/* Round handles on top of a drawing: real buttons, so mouse, touch and arrow keys all move them. h.pos(i) and h.move(i, x, y) use pixels, h.key(i, dx, dy) small steps. */
function handles(stage, n, h) {
  const B = Array.from({ length: n }, (_, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'hd'; b.dataset.h = i; b.innerHTML = '<i></i>'; stage.appendChild(b); let grab = null;
    b.addEventListener('pointerdown', e => { if (e.button) return; const p = h.pos(i), r = stage.getBoundingClientRect(); grab = [p[0] - (e.clientX - r.left), p[1] - (e.clientY - r.top)]; try { b.setPointerCapture(e.pointerId); } catch (x) { /* synthetic pointer */ } });
    b.addEventListener('pointermove', e => { if (!grab) return; const r = stage.getBoundingClientRect(); h.move(i, e.clientX - r.left + grab[0], e.clientY - r.top + grab[1]); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(k => b.addEventListener(k, () => { grab = null; }));
    b.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); const k = e.shiftKey ? 5 : 1; h.key(i, d[0] * k, d[1] * k); });
    return b;
  });
  return { place() { B.forEach((b, i) => { const p = h.pos(i); b.style.left = p[0] + 'px'; b.style.top = p[1] + 'px'; b.setAttribute('aria-label', h.name(i)); }); } };
}

/* ───────── ch2: fold until it stops ───────── */
const metres = x => { const f = (v, k) => u(k, fmt(v, v < 10 ? 2 : v < 100 ? 1 : 0)); return x < 0.01 ? f(x * 1000, 'mm') : x < 1 ? f(x * 100, 'cm') : x < 10000 ? f(x, 'm') : f(x / 1000, 'km'); };
(() => {
  const cv = $('#c2Cv'); if (!cv) return; let L = 0.297, n = 6;
  const T = () => num('c2T') / 1000, kind = () => radio('c2m'), LO = -2, HI = 5;
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), t0 = T(), k = kind(), X = v => 16 + (w - 32) * (Math.log10(v) - LO) / (HI - LO), y = 34;
    c.textAlign = 'center'; seg2(c, [16, y], [w - 16, y], C.mute, 1.5);
    let last = -99; for (let i = 1; i < 40; i++) { const x = X(M.need(k, t0, i)); if (x < 16 || x > w - 16) continue; seg2(c, [x, y - 7], [x, y + 7], i <= n ? C.cyan : C.mute, i <= n ? 3 : 1.5); if (x - last > 16) { c.fillStyle = i <= n ? C.cyan : C.mute; c.fillText(String(i), x, 14); last = x; } }
    const g = X(L); seg2(c, [g, y - 9], [g, y + 22], C.gold, 2.5); const s0 = t('ch2.cv.yours'), half = c.measureText(s0).width / 2 + 4; c.fillStyle = C.gold; c.fillText(s0, Math.max(half, Math.min(w - half, g)), y + 33);
    c.fillStyle = C.mute; [[0.01, u('cm', 1)], [1, u('m', 1)], [100, u('m', 100)], [10000, u('km', 10)]].forEach(([v, s]) => { const m = c.measureText(s).width / 2 + 2; c.fillText(s, Math.max(m, X(v)), y + 54); });
    /* the stack from the side, length and thickness to one scale */
    const q = M.stack(k, t0, L, n), top = y + 74, H = h - top - 10, s = Math.min((w - 40) / (q.long + q.high / 2), H / q.high), hi = Math.max(1.6, q.high * s), lo = q.long * s, x0 = (w - lo - (n ? hi / 2 : 0)) / 2, y0 = top + (H - hi) / 2;
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + lo, y0); if (n) c.arc(x0 + lo, y0 + hi / 2, hi / 2, -Math.PI / 2, Math.PI / 2); else c.lineTo(x0 + lo, y0 + hi); c.lineTo(x0, y0 + hi); c.closePath(); c.fillStyle = F.cyan; c.fill();
    if (n && hi / q.layers >= 2.4) { c.strokeStyle = C.bg; c.lineWidth = 1; for (let i = 1; i <= q.layers / 2; i++) { const r = hi / 2 - i * hi / q.layers; c.beginPath(); c.moveTo(x0, y0 + hi / 2 - r); c.lineTo(x0 + lo, y0 + hi / 2 - r); if (r > 0) { c.arc(x0 + lo, y0 + hi / 2, r, -Math.PI / 2, Math.PI / 2); c.lineTo(x0, y0 + hi / 2 + r); } c.stroke(); } }
    c.textAlign = 'start';
  } });
  function sync() {
    const t0 = T(), k = kind(), m = M.most(k, t0, L); n = Math.min(n, m); const q = M.stack(k, t0, L, n), nx = M.need(k, t0, n + 1);
    put('#c2To', u('mm', fmt(t0 * 1000, 2))); put('#c2Lo', metres(L)); $('#c2Fold').disabled = n >= m; $('#c2Un').disabled = !n;
    put('#c2N', t('ch2.times', { v: n })); put('#c2H', metres(q.high)); put('#c2S', metres(q.long)); put('#c2X', metres(nx));
    putHTML('#c2Say', t('ch2.say.' + (!m ? 'none' : n >= m ? 'stop' : n ? 'go' : 'start'), { n, k: fmt(q.layers), r: fmt(q.long / q.high, q.long / q.high < 10 ? 1 : 0), a: metres(nx), b: metres(L) })); S.dirty = true;
  }
  const setL = v => { L = v; $('#c2L').value = Math.log10(v); };
  $('#c2T').addEventListener('input', sync); $('#c2L').addEventListener('input', () => { L = Math.pow(10, num('c2L')); sync(); }); onRadio('c2m', sync);
  $('#c2Fold').addEventListener('click', () => { n++; sync(); }); $('#c2Un').addEventListener('click', () => { n--; sync(); });
  $('#c2A4').addEventListener('click', () => { setL(0.297); n = 0; sync(); }); $('#c2Roll').addEventListener('click', () => { setL(1219); n = 0; sync(); });
  setL(L); langHooks.push(sync); sync();
})();

/* ───────── ch4: bend and release ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return; const rt = () => Math.pow(10, num('c4R')), yy = () => num('c4Y') / 100;
  /* middle line of the sheet, thickness 1, bent through a (radians); the bent part keeps its length */
  const path = (r, a, arm) => { const len = Math.PI * r, P = [[-arm, 0], [0, 0]], K = 60; for (let i = 1; i <= K; i++) { const th = a * i / K; P.push(a < 1e-6 ? [len * i / K, 0] : [len / a * Math.sin(th), len / a * (1 - Math.cos(th))]); } const e = P[P.length - 1]; P.push([e[0] + arm * Math.cos(a), e[1] + arm * Math.sin(a)]); return P; };
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = rt(), b = M.bend(r, yy()), arm = Math.max(4, 0.9 * r), two = w > 560, A = [path(r, Math.PI, arm), path(r, Math.PI * b.keep, arm)];
    const box = P => [0, 1].map(k => [Math.min(...P.map(p => p[k])) - 0.5, Math.max(...P.map(p => p[k])) + 0.5]), pw = two ? w / 2 : w, ph = two ? h : h / 2;
    const s = Math.min(...A.map(P => { const [x, y] = box(P); return Math.min((pw - 36) / (x[1] - x[0]), (ph - 50) / (y[1] - y[0])); }));
    A.forEach((P, i) => {
      const [x, y] = box(P), ox = two && i ? pw : 0, oy = !two && i ? ph : 0, X = p => [ox + pw / 2 + s * (p[0] - (x[0] + x[1]) / 2), oy + 14 + ph / 2 - s * (p[1] - (y[0] + y[1]) / 2)];
      const go = (Q, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'butt'; c.beginPath(); Q.map(X).forEach((p, k) => (k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); }, th = Math.max(1.6, s), bent = P.slice(1, -1);
      go(P, '#4b91ad', th); if (b.core < 1) { go(bent, '#c25f54', th); go(bent, '#4b91ad', Math.max(0.4, th * b.core)); }
      c.fillStyle = C.mute; c.textAlign = 'start'; c.fillText(t(i ? 'ch4.cv.free' : 'ch4.cv.hold'), ox + 14, oy + 16);
    });
    if (two) seg2(c, [w / 2, 14], [w / 2, h - 14], C.line, 1); else seg2(c, [14, h / 2], [w - 14, h / 2], C.line, 1);
  } });
  function sync() {
    const r = rt(), b = M.bend(r, yy()), keep = 180 * b.keep, d = x => u('deg', fmt(x, 0)); put('#c4Ro', t('ch4.times', { v: fmt(r, r < 10 ? 1 : 0) })); put('#c4Yo', u('pct', fmt(num('c4Y'), 1)));
    put('#c4P', u('pct', fmt(100 * b.peak, b.peak < 0.1 ? 2 : 0))); put('#c4Z', u('pct', fmt(100 * (1 - b.core)))); put('#c4K', d(keep));
    putHTML('#c4Say', t('ch4.say.' + (b.core >= 1 ? 'none' : b.core < 0.1 ? 'sharp' : 'part'), { a: d(keep), b: d(180 - Math.round(keep)) })); S.dirty = true;
  }
  ['c4R', 'c4Y'].forEach(i => $('#' + i).addEventListener('input', sync)); langHooks.push(sync); sync();
})();

/* ───────── ch6: one corner ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; const SET = { odd: [60, 90, 120, 90], map: [90, 90, 90, 90], miura: [60, 60, 120, 120], six: [40, 60, 80, 60, 60, 60] }, GAP = 30, memo = {};
  let at = [], f = [], H = null; const stage = $('#c6Stage');
  const sect = () => at.map((x, i) => (i + 1 < at.length ? at[i + 1] - x : at[0] + 360 - x)), ways = a => { const k = a.join(); return memo[k] != null ? memo[k] : (memo[k] = M.anglesOK(a) ? M.ways(a) : 0); };
  const G = () => { const w = cv.clientWidth, h = cv.clientHeight, two = w > 560; return two ? { w, h, c: [w * 0.27, h / 2 + 6], r: Math.min(w * 0.19, h * 0.36), box: [w * 0.55, 44, w * 0.4, h - 74] } : { w, h, c: [w / 2, 146], r: Math.min(w * 0.3, 96), box: [36, 306, w - 72, h - 330] }; };
  const pt = (g, a, r) => [g.c[0] + r * Math.cos(a * Math.PI / 180), g.c[1] - r * Math.sin(a * Math.PI / 180)];
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), g = G(), a = sect(), n = a.length;
    a.forEach((x, i) => { c.beginPath(); c.moveTo(...g.c); c.arc(g.c[0], g.c[1], g.r, -at[i] * Math.PI / 180, -(at[i] + x) * Math.PI / 180, true); c.closePath(); c.fillStyle = i % 2 ? F.cyan : F.gold; c.fill(); });
    at.forEach((x, i) => seg2(c, g.c, pt(g, x, g.r), f[i] ? C.red : C.green, 3, f[i] ? [12, 4, 2, 4] : [7, 5])); dot(c, g.c[0], g.c[1], 4, C.ink);
    c.fillStyle = C.mute; c.textAlign = 'start'; c.fillText(t('ch6.cv.pat'), 14, 16); c.fillText(t('ch6.cv.cut'), g.box[0] - (g.w > 560 ? 0 : 22), g.w > 560 ? 16 : 280); if (g.w <= 560) seg2(c, [14, 264], [w - 14, 264], C.line, 1);
    a.forEach((x, i) => { if (x < 34) return; const p = pt(g, at[i] + x / 2, g.r * 0.62); c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(fmt(x) + '°', p[0], p[1]); });
    /* the cut edge: one row for each layer */
    const v = M.verdict(a, f), o = v === 'flat' ? M.orders(a, f)[0].order : a.map((x, i) => i), rank = []; o.forEach((q, r) => { rank[q] = r; }); const p = M.landing(a), lo = Math.min(...p), hi = Math.max(...p), [bx, by, bw, bh] = g.box, PX = x => bx + bw * (x - lo) / (hi - lo), dy = Math.min(44, bh / (n - 1)), y0 = by + (bh + dy * (n - 1)) / 2, PY = r => y0 - dy * r;
    const link = (i, col, dash) => { const A = (i + n - 1) % n, x = PX(i ? p[i] : 0), left = (i ? p[i] : 0) <= Math.min(p[i + 1], p[i ? i - 1 : n - 1]) + 1e-6, d = Math.abs(rank[A] - rank[i]), rx = Math.min(20, 6 + 5 * (d - 1)), ya = PY(rank[A]), yb = PY(rank[i]); c.strokeStyle = col; c.lineWidth = 2.5; c.setLineDash(dash || []); c.beginPath(); c.ellipse(x, (ya + yb) / 2, rx, Math.abs(ya - yb) / 2, 0, -Math.PI / 2, Math.PI / 2, left); c.stroke(); c.setLineDash([]); };
    for (let i = 0; i < n; i++) if (i || v === 'flat') link(i, f[i] ? C.red : C.green);
    if (v !== 'flat') seg2(c, [PX(p[n]), PY(n - 1)], [PX(0), PY(0)], C.red, 2.5, [5, 5]);
    a.forEach((x, i) => { c.lineCap = 'round'; seg2(c, [PX(p[i]), PY(rank[i])], [PX(p[i + 1]), PY(rank[i])], i % 2 ? C.cyan : C.gold, 5); c.lineCap = 'butt'; });
    c.textAlign = 'start'; H.place();
  } });
  const kd = i => t('ch6.kind.' + (f[i] ? 1 : 0));
  function sync() {
    const a = sect(), n = a.length, A = a.reduce((s, x, i) => s + (i % 2 ? 0 : x), 0), m = f.reduce((s, x) => s + x, 0), v = M.verdict(a, f), W = ways(a);
    $$('#c6F .btn').forEach((b, i) => { b.textContent = t('ch6.f.name', { n: i + 1, k: kd(i) }); b.classList.toggle('m', !!f[i]); b.classList.toggle('v', !f[i]); });
    put('#c6A', u('deg', fmt(A))); put('#c6B', u('deg', fmt(360 - A))); put('#c6D', fmt(2 * m - n)); put('#c6W', t('ch6.wayn', { n: W, t: Math.pow(2, n) })); $('#c6Set').disabled = M.anglesOK(a) || !M.settle(at, GAP);
    putHTML('#c6Say', t('ch6.say.' + v, { a: u('deg', fmt(A)), b: u('deg', fmt(360 - A)) })); S.dirty = true;
  }
  const turn = (i, x) => { const n = at.length, lo = i ? at[i - 1] + GAP : at[n - 1] - 360 + GAP, hi = i < n - 1 ? at[i + 1] - GAP : at[0] + 360 - GAP; at[i] = Math.max(lo, Math.min(hi, 5 * Math.round(x / 5))); sync(); };
  function load(k) {
    const a = SET[k]; let s = 0; at = a.map(x => { const r = s; s += x; return r; }); f = M.orders(a)[0].f.slice(); stage.querySelectorAll('.hd').forEach(e => e.remove());
    H = handles(stage, a.length, { pos: i => pt(G(), at[i], G().r), move: (i, x, y) => { const g = G(); let q = Math.atan2(g.c[1] - y, x - g.c[0]) * 180 / Math.PI; while (q - at[i] > 180) q -= 360; while (q - at[i] < -180) q += 360; turn(i, q); }, key: (i, dx, dy) => turn(i, at[i] + 5 * (dx || dy)), name: i => t('ch6.h.aria', { n: i + 1, a: fmt((at[i] % 360 + 360) % 360), k: kd(i) }) });
    stage.querySelectorAll('.hd i').forEach((e, i) => { e.textContent = i + 1; });
    $('#c6F').innerHTML = a.map((x, i) => `<button type="button" class="btn" data-i="${i}"></button>`).join(''); sync();
  }
  $('#c6F').addEventListener('click', e => { const b = e.target.closest('.btn'); if (b) { f[b.dataset.i] = f[b.dataset.i] ? 0 : 1; sync(); } }); $('#c6Set').addEventListener('click', () => { const q = M.settle(at, GAP); if (q) { at = q; sync(); } });
  onRadio('c6s', () => load(radio('c6s'))); langHooks.push(sync); load('odd');
})();

/* ───────── ch7: stiff parallelograms ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; const N = 6;
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), g = num('c7G'), q = num('c7Q'), P = M.sheet(g, q, N, N), e = M.spread(g, q, N, N), top = radio('c7v') === 'top', al = (top ? 0 : 32) * Math.PI / 180, el = (top ? 90 : 38) * Math.PI / 180, s = Math.min((w - 20) / (top ? 6.8 : 8.6), (h - 20) / (top ? 9.6 : 7.2));
    const V = p => { const x = p[0] - e.w / 2, y = p[1] - e.l / 2, z = p[2] - e.h / 2, X = x * Math.cos(al) - y * Math.sin(al), Y = x * Math.sin(al) + y * Math.cos(al); return [w / 2 + s * X, h / 2 - s * (Y * Math.sin(el) + z * Math.cos(el)), Y * Math.cos(el) - z * Math.sin(el)]; };
    const L = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const Q = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]].map(V); L.push({ Q, d: Q.reduce((a, b) => a + b[2], 0), k: (i % 2) * 2 + j % 2 }); }
    L.sort((a, b) => b.d - a.d).forEach(o => poly(c, o.Q, ['#2f6277', '#55a3bf', '#3b7a93', '#79c0d8'][o.k], C.bg, 1.2));
  } });
  function sync() {
    const g = num('c7G'), q = num('c7Q'), a = M.spread(g, 0, N, N), b = M.spread(g, q, N, N), W = b.w / a.w, Lg = b.l / a.l, p = x => u('pct', fmt(Math.floor(x * 1000 + 1e-6) / 10, 1));
    put('#c7Qo', u('pct', fmt(q / 0.9))); put('#c7Go', u('deg', g)); put('#c7W', p(W)); put('#c7L', p(Lg)); put('#c7A', p(W * Lg)); put('#c7H', fmt(b.h, 2));
    putHTML('#c7Say', t('ch7.say.' + (q < 1 ? 'flat' : g > 89 ? 'grid' : q > 80 ? 'shut' : W > 0.97 ? 'slow' : 'go'), { w: p(W), l: p(Lg), a: p(W * Lg) })); S.dirty = true;
  }
  ['c7Q', 'c7G'].forEach(i => $('#' + i).addEventListener('input', sync)); onRadio('c7v', sync); langHooks.push(sync); sync();
})();

/* ───────── ch8: the cube root of two ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; let H = 0.36;
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), z = Math.min(w - 48, (h - 34) / 1.15), X = p => [w / 2 + z * (p[0] - 0.5), (h + 1.15 * z) / 2 - z * p[1]], B = M.flap(H), K = M.crease(H), R = p => M.mirror(p, [1, 0], [0, H]), cor = [0, H], q = M.markAt(H);
    poly(c, [[0, 0], [1, 0], [1, 1], [0, 1]].map(X), F.dim, C.dimfill, 1); poly(c, B.map(X), C.bg, C.dimfill, 1);
    seg2(c, X([0, 1 / 3]), X([1, 1 / 3]), C.dimfill, 1.2, [5, 5]); poly(c, B.map(R).map(X), F.cyan, C.cyan, 1.5);
    seg2(c, X([0, 2 / 3]), X([1, 2 / 3]), C.ink, 1.8, [7, 5]); if (K.length === 2) seg2(c, X(K[0]), X(K[1]), C.cyan, 2.5);
    seg2(c, X([0, H]), X([0, 1]), C.violet, 6); seg2(c, X([0, 0]), X([0, H]), C.green, 6); dot(c, ...X([1, 0]), 4, C.dimfill); dot(c, ...X([1, 1 / 3]), 4, C.dimfill); dot(c, ...X(cor), 7, C.gold); dot(c, ...X(q), 7, C.red);
  } });
  function sync() {
    const m = M.miss(H), r = M.ratio(H), mm = Math.abs(m) * 150, st = Math.abs(m) < 1e-9 ? 'hit' : mm < 0.5 ? 'near' : m < 0 ? 'low' : 'high'; put('#c8Ho', fmt(H, 3)); put('#c8R', fmt(r, 4)); put('#c8C', fmt(r * r * r, 3)); put('#c8M', u('mm', fmt(mm, 1)));
    putHTML('#c8Say', t('ch8.say.' + st, { r: fmt(r, 4), c: fmt(r * r * r, 3), m: u('mm', fmt(mm, 1)) })); S.dirty = true;
  }
  $('#c8H').addEventListener('input', () => { H = num('c8H'); sync(); }); $('#c8Go').addEventListener('click', () => { H = M.LAND; $('#c8H').value = H; sync(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
