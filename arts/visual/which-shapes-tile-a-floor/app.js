/* Which shapes tile a floor: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TileModels;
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

/* ───────── ch1: polygons round one corner ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const ALL = [3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 24, 42], COL = { 3: 'gold', 4: 'cyan', 5: 'red', 6: 'green' }; let list = [];
  $('#c1Add').innerHTML = ALL.map(n => `<button type="button" class="btn" data-n="${n}">${n}</button>`).join('');
  const name = l => l.join(' · '), left = () => { const [p, q] = M.frac(list); return (1 - p / q) * 360; };
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv); let a = 0; const m = Math.min(w, h), far = Math.max(1, ...list.map(n => Math.max(...M.regular(n, 0).map(M.len)))), s = Math.max(24, Math.min(0.24 * m, 0.47 * m / far)), at = [w / 2, h / 2]; // only polygons of 18 sides and more run off the edge
    if (list.length && left() > 1e-9) { c.fillStyle = 'rgba(240,122,109,.16)'; const t0 = list.reduce((x, n) => x + M.corner(n), 0) * Math.PI / 180; c.beginPath(); c.moveTo(at[0], at[1]); c.arc(at[0], at[1], Math.min(w, h) * 0.42, -t0, -2 * Math.PI, true); c.closePath(); c.fill(); }
    list.forEach(n => { const k = COL[n] || 'violet'; poly(c, M.regular(n, a).map(p => [at[0] + s * p[0], at[1] - s * p[1]]), F[k], C[k], 1.6); a += M.corner(n) * Math.PI / 180; });
    dot(c, at[0], at[1], 4.5, C.ink);
  } });
  function sync() {
    const g = left(), done = Math.abs(g) < 1e-9, r = M.reach(list), kind = done ? M.KIND(list) : null;
    $$('#c1Add .btn').forEach(b => { const n = Number(b.dataset.n); b.disabled = M.corner(n) > g + 1e-9; b.setAttribute('aria-label', t('ch1.add', { n })); });
    $('#c1Undo').disabled = $('#c1Clear').disabled = !list.length;
    const d = x => u('deg', fmt(x, Math.abs(x - Math.round(x)) < 1e-6 ? 0 : 1));
    put('#c1Sum', d(360 - g)); put('#c1Gap', d(g)); put('#c1Left', done ? t('ch1.closed') : String(r.length));
    putHTML('#c1Say', t('ch1.say.' + (!list.length ? 'start' : done ? kind : r.length ? 'open' : 'dead'), { t: name(list), g: d(g), n: r.length, x: r.slice(0, 3).map(name).join(effLang() === 'zh' ? '；' : '; ') })); S.dirty = true;
  }
  $('#c1Add').addEventListener('click', e => { const b = e.target.closest('.btn'); if (b && !b.disabled) { list.push(Number(b.dataset.n)); sync(); } });
  $('#c1Undo').addEventListener('click', () => { list.pop(); sync(); }); $('#c1Clear').addEventListener('click', () => { list = []; sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch2: any quadrilateral ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const SHAPES = { odd: [[-0.75, -0.5], [0.6, -0.72], [0.82, 0.3], [-0.35, 0.72]], trap: [[-0.85, -0.5], [0.85, -0.5], [0.35, 0.5], [-0.45, 0.5]], dart: [[-0.8, -0.6], [0, -0.1], [0.8, -0.6], [0, 0.85]] };
  const D = [[0, 0], [1, 0], [1, 1], [0, 1]], HUE = [C.gold, C.cyan, C.green, C.violet];
  let P = SHAPES.odd.map(p => p.slice()), T, full = false; const key = x => x.join(), start = () => { T = new Map([['0,0,0', [0, 0, 0]]]); full = false; }; start();
  const nb = ([f, i, j], k) => (f ? [0, i - D[k][0], j - D[k][1]] : [1, i + D[k][0], j + D[k][1]]);
  const okay = () => M.simple(P, 0.05) && Math.abs(M.area(P)) > 0.16;
  const place = ([f, i, j]) => { const v = M.add(M.mulS(M.sub(P[2], P[0]), i), M.mulS(M.sub(P[3], P[1]), j)); return (f ? M.halfTurn(P, 0) : P).map(p => M.add(p, v)); };
  let V = { w: 300, h: 300, s: 80 }; const measure = () => { const r = cv.getBoundingClientRect(); V = { w: r.width, h: r.height, s: Math.min(r.width, r.height) / 3.4 }; }, px = p => [V.w / 2 + V.s * p[0], V.h / 2 - V.s * p[1]];
  const mid = (Q, k) => M.mulS(M.add(Q[k], Q[(k + 1) % 4]), 0.5), open = () => { const o = []; T.forEach(x => { const Q = place(x); for (let k = 0; k < 4; k++) { const n = nb(x, k); if (!T.has(key(n))) o.push({ n, m: mid(Q, k) }); } }); return o; };
  const clamp = v => Math.max(-1.15, Math.min(1.15, v));
  const H = handles($('#c2Stage'), 4, { pos: i => px(P[i]), move(i, x, y) { P[i] = [clamp((x - V.w / 2) / V.s), clamp((V.h / 2 - y) / V.s)]; sync(); }, key(i, a, b) { P[i] = [clamp(P[i][0] + a * 0.03), clamp(P[i][1] + b * 0.03)]; sync(); }, name: i => t('ch2.h.aria', { n: i + 1, x: fmt(P[i][0], 2), y: fmt(P[i][1], 2) }) });
  const S = reg(cv, { draw() {
    measure(); const { c, w, h } = fit(cv), good = okay(); let L = [...T.values()];
    if (good && full) { L = []; for (let i = -16; i <= 16; i++) for (let j = -16; j <= 16; j++) for (const f of [0, 1]) L.push([f, i, j]); }
    if (!good) poly(c, P.map(px), F.red, C.red, 2);
    else {
      L.forEach(x => { const Q = place(x).map(px); if (Q.every(p => p[0] < -5) || Q.every(p => p[0] > w + 5) || Q.every(p => p[1] < -5) || Q.every(p => p[1] > h + 5)) return; poly(c, Q, x[0] ? F.gold : F.cyan, C.ink, 1.2);
        const sg = M.area(Q) > 0 ? 1 : -1; Q.forEach((p, k) => { const a = Q[(k + 1) % 4], b = Q[(k + 3) % 4], r = Math.min(13, 0.42 * Math.min(M.len(M.sub(a, p)), M.len(M.sub(b, p)))); c.fillStyle = HUE[k]; c.beginPath(); c.moveTo(p[0], p[1]); c.arc(p[0], p[1], r, Math.atan2(a[1] - p[1], a[0] - p[0]), Math.atan2(b[1] - p[1], b[0] - p[0]), sg < 0); c.closePath(); c.fill(); }); });
      poly(c, P.map(px), null, C.ink, 3);
      if (!full && T.size < 16) open().forEach(o => { const p = px(o.m); dot(c, p[0], p[1], 8, C.bg); seg2(c, [p[0] - 4, p[1]], [p[0] + 4, p[1]], C.ink, 1.6); seg2(c, [p[0], p[1] - 4], [p[0], p[1] + 4], C.ink, 1.6); });
    }
    H.place();
  } });
  /* whole degrees that still add up to 360 */
  const whole = A => { const f = A.map(Math.floor), rest = 360 - f.reduce((a, b) => a + b, 0); A.map((a, i) => [a - f[i], i]).sort((a, b) => b[0] - a[0]).slice(0, rest).forEach(x => { f[x[1]]++; }); return f; };
  function sync() {
    const good = okay(); if (good) { const A = whole(M.angles(P)); putHTML('#c2Ang', A.map((a, i) => `<span style="color:${HUE[i]}">${a}°</span>`).join(' + ')); put('#c2Sum', u('deg', 360)); put('#c2N', full ? t('ch2.all') : String(T.size)); } else { put('#c2Ang', '–'); $('#c2Ang').__h = null; put('#c2Sum', '–'); put('#c2N', '–'); }
    const dent = good && M.angles(P).some(a => a > 180);
    putHTML('#c2Say', t('ch2.say.' + (!good ? 'bad' : full ? 'fill' : T.size === 1 ? 'start' : T.size < 4 ? 'go' : 'ring'), { n: T.size }) + (dent ? (effLang() === 'en' ? ' ' : '') + t('ch2.say.dent') : '')); $('#c2Next').disabled = $('#c2Fill').disabled = !good; S.dirty = true;
  }
  const addNear = p => { const o = open(); let b = null; o.forEach(x => { const d = M.len(M.sub(x.m, p)); if (!b || d < b.d) b = { d, n: x.n }; }); return b; };
  $('#c2Next').addEventListener('click', () => { full = false; let x = [0, 0, 0], n = null; for (const k of [2, 3, 0]) { x = nb(x, k); if (!T.has(key(x))) { n = x; break; } } if (!n) n = addNear([0, 0]).n; T.set(key(n), n); sync(); });
  $('#c2Fill').addEventListener('click', () => { full = true; sync(); }); $('#c2Clear').addEventListener('click', () => { start(); sync(); });
  cv.addEventListener('click', e => { if (!okay() || full) return; const r = cv.getBoundingClientRect(), p = [(e.clientX - r.left - V.w / 2) / V.s, (V.h / 2 - e.clientY + r.top) / V.s], b = addNear(p); if (b && b.d * V.s < 40) { T.set(key(b.n), b.n); sync(); } });
  onRadio('c2s', () => { P = SHAPES[radio('c2s')].map(p => p.slice()); start(); sync(); }); langHooks.push(sync); sync();
})();

/* ───────── ch4: bend the sides ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const copy = x => x.map(s => s.map(p => p.slice())), FLAT = { slide: M.START.slide, half: [0, 1, 2, 3].map(() => [[0.25, 0]]), quarter: M.START.slide }, pts = { slide: copy(M.START.slide), half: copy(M.START.half), quarter: copy(M.START.quarter) };
  const rule = () => radio('c4r'), slot = i => (rule() === 'half' ? [i, 0] : [i >> 1, i % 2]); let V = { w: 300, h: 300, s: 90 };
  const px = p => [V.w / 2 + V.s * (p[0] - 0.5), V.h / 2 - V.s * (p[1] - 0.5)], frame = k => { const a = M.CORNERS[k], e = M.sub(M.CORNERS[(k + 1) % 4], a); return { a, e, n: [e[1], -e[0]] }; };
  const get = i => { const [k, j] = slot(i), [x, y] = pts[rule()][k][j], f = frame(k); return M.add(M.add(f.a, M.mulS(f.e, x)), M.mulS(f.n, y)); };
  function set(i, p) { const [k, j] = slot(i), f = frame(k), d = M.sub(p, f.a), hi = rule() === 'half' ? 0.48 : 0.96; pts[rule()][k][j] = [Math.max(0.04, Math.min(hi, M.dot(d, f.e))), Math.max(-0.45, Math.min(0.45, M.dot(d, f.n)))]; sync(); }
  const H = handles($('#c4Stage'), 4, { pos: i => px(get(i)), move: (i, x, y) => set(i, [(x - V.w / 2) / V.s + 0.5, (V.h / 2 - y) / V.s + 0.5]), key: (i, a, b) => set(i, M.add(get(i), [a * 0.02, b * 0.02])), name: i => { const [k, j] = slot(i), p = pts[rule()][k][j]; return t('ch4.h.aria', { n: i + 1, s: t('ch4.side.' + k), x: fmt(100 * p[0]), y: fmt(100 * p[1]) }); } });
  const good = P => M.simple(P, 0.015);
  const S = reg(cv, { draw() {
    const r = cv.getBoundingClientRect(); V = { w: r.width, h: r.height, s: Math.min(r.width, r.height) / 2.7 }; const { c, w, h } = fit(cv), R = rule(), P = M.bend(R, pts[R]), okay = good(P), eye = $('#c4Eye').checked;
    if (okay) { const a = Math.ceil(w / V.s / 2 + 1), b = Math.ceil(h / V.s / 2 + 1); for (let i = -a; i <= a; i++) for (let j = -b; j <= b; j++) { const e = (((i % 2) + 2) % 2), f = (((j % 2) + 2) % 2), hue = R === 'quarter' ? ['cyan', 'gold', 'green', 'violet'][e === f ? (e ? 2 : 0) : (e ? 3 : 1)] : (e + f) % 2 ? 'gold' : 'cyan'; poly(c, M.bendCopy(R, P, i, j).map(px), F[hue], C.ink, 1.3); if (eye) { const q = px(M.bendCopy(R, [[0.72, 0.62]], i, j)[0]); dot(c, q[0], q[1], V.s * 0.055, C.ink); dot(c, q[0], q[1], V.s * 0.025, C.bg); } } }
    poly(c, P.map(px), okay ? null : F.red, okay ? C.ink : C.red, 3);
    if ($('#c4Sq').checked) { c.setLineDash([4, 4]); poly(c, M.CORNERS.map(px), null, C.gold, 1.6); c.setLineDash([]); }
    H.place();
  } });
  function sync() { const R = rule(), P = M.bend(R, pts[R]), okay = good(P), flat = pts[R].every(s => s.every(p => Math.abs(p[1]) < 0.005)); put('#c4A', okay ? fmt(Math.abs(M.area(P)), 2) : '–'); put('#c4D', okay ? String({ slide: 1, half: 2, quarter: 4 }[R]) : '–'); put('#c4O', t(okay ? 'ch4.okay' : 'ch4.crossed')); putHTML('#c4Say', t('ch4.say.' + (!okay ? 'bad' : flat ? 'flat' : R))); S.dirty = true; }
  onRadio('c4r', sync); ['c4Eye', 'c4Sq'].forEach(i => $('#' + i).addEventListener('change', sync)); $('#c4Flat').addEventListener('click', () => { pts[rule()] = copy(FLAT[rule()]); sync(); });
  $('#c4Fish').addEventListener('click', () => { $('input[name="c4r"][value="slide"]').checked = true; pts.slide = copy(M.FISH); $('#c4Eye').checked = true; sync(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: a brush for the seventeen patterns ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const DEMO = [[[0.17, 0.045], [0.22, 0.085], [0.29, 0.105], [0.35, 0.095], [0.38, 0.06], [0.355, 0.035], [0.32, 0.05]], [[0.29, 0.105], [0.3, 0.155]]]; let strokes = DEMO.map(s => s.map(p => p.slice())), live = null, pen = [0.3, 0.3], down = false, V = { w: 300, h: 300, s: 90 }, MK = {};
  $('#c5G').innerHTML = M.NAMES.map(g => `<option value="${g}">${g}</option>`).join(''); $('#c5G').value = 'p4g';
  const G = () => $('#c5G').value, org = () => { const [a, b] = M.cellOf(G()); return [V.w / 2 - V.s * (a[0] + b[0]) / 2, V.h / 2 + V.s * (a[1] + b[1]) / 2]; }, px = p => { const o = org(); return [o[0] + V.s * p[0], o[1] - V.s * p[1]]; }, un = (x, y) => { const o = org(); return [(x - o[0]) / V.s, (o[1] - y) / V.s]; };
  const S = reg(cv, { draw() {
    const r = cv.getBoundingClientRect(); V = { w: r.width, h: r.height, s: r.width < 500 ? 96 : 124 }; const { c, w, h } = fit(cv), g = G(), cell = M.cellOf(g), N = 9, o = org();
    const shifts = []; for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) { const q = M.toXY(cell, [i, j]), x = V.s * q[0], y = -V.s * q[1]; if (o[0] + x > -V.s * 2.2 && o[0] + x < w + V.s * 1.7 && o[1] + y > -V.s * 1.2 && o[1] + y < h + V.s * 2.2) shifts.push([x, y]); }
    c.lineCap = c.lineJoin = 'round';
    M.GROUPS[g].forEach(op => { const path = new Path2D(); strokes.forEach(s => { s.forEach((p, i) => { const q = px(M.toXY(cell, M.apply(op, M.toUV(cell, p)))); if (i) path.lineTo(q[0], q[1]); else { path.moveTo(q[0], q[1]); path.lineTo(q[0] + 0.01, q[1]); } }); }); c.strokeStyle = op[0] * op[3] - op[1] * op[2] < 0 ? C.gold : C.cyan; c.lineWidth = 3.2; shifts.forEach(([x, y]) => { c.save(); c.translate(x, y); c.stroke(path); c.restore(); }); });
    if ($('#c5M').checked) {
      MK[g] = MK[g] || M.marks(g); const seen = new Set(), draw = (l, col, dash) => l.forEach(m => shifts.forEach(([x, y]) => { const p = px(m.at), q = [p[0] + x, p[1] + y], d = [m.dir[0], -m.dir[1]], off = Math.round(M.cross(q, d)), id = col + d.map(v => v.toFixed(3)).join() + off; if (seen.has(id)) return; seen.add(id); const L = 2 * (w + h); seg2(c, [q[0] - L * d[0], q[1] - L * d[1]], [q[0] + L * d[0], q[1] + L * d[1]], col, 1.2, dash); }));
      c.globalAlpha = 0.75; draw(MK[g].mirrors, C.ink); draw(MK[g].glides, C.violet, [5, 5]); c.globalAlpha = 1;
      MK[g].centres.forEach(m => shifts.forEach(([x, y]) => { const p = px(M.toXY(cell, m.c)), q = [p[0] + x, p[1] + y]; if (m.n === 2) { c.fillStyle = C.red; c.beginPath(); c.ellipse(q[0], q[1], 3.2, 6.5, 0.6, 0, 7); c.fill(); } else poly(c, Array.from({ length: m.n }, (_, k) => [q[0] + 7 * Math.sin(2 * Math.PI * (k + (m.n === 4 ? 0.5 : 0)) / m.n), q[1] - 7 * Math.cos(2 * Math.PI * (k + (m.n === 4 ? 0.5 : 0)) / m.n)]), C.red); }));
    }
    c.setLineDash([2, 5]); poly(c, [[0, 0], [1, 0], [1, 1], [0, 1]].map(p => px(M.toXY(cell, p))), null, C.mute, 1.4); c.setLineDash([]);
    if (document.activeElement === cv) { const p = px(pen); c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(p[0], p[1], 8, 0, 7); c.stroke(); if (down) dot(c, p[0], p[1], 4, C.ink); }
  } });
  function sync() { const g = G(); MK[g] = MK[g] || M.marks(g); const n = Math.max(1, ...MK[g].centres.map(x => x.n)); put('#c5T', n === 1 ? t('ch5.none') : t('ch5.turn', { n })); put('#c5R', t(MK[g].mirrors.length ? 'ch5.yes' : 'ch5.none')); put('#c5L', t(MK[g].glides.length ? 'ch5.yes' : 'ch5.none')); put('#c5N', String(M.GROUPS[g].length)); putHTML('#c5Say', `<em>${g}</em> ` + t('ch5.say.' + g)); $('#c5Undo').disabled = $('#c5Clear').disabled = !strokes.length; S.dirty = true; }
  const put1 = p => { const l = live[live.length - 1]; if (!l || M.len(M.sub(l, p)) > 0.018) { live.push(p); let n = 0; strokes.forEach(s => { n += s.length; }); while (n > 700 && strokes.length > 1) n -= strokes.shift().length; S.dirty = true; } };
  const xy = e => { const r = cv.getBoundingClientRect(); return un(e.clientX - r.left, e.clientY - r.top); };
  cv.addEventListener('pointerdown', e => { if (e.button) return; down = false; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* synthetic pointer */ } live = []; strokes.push(live); put1(xy(e)); sync(); }); cv.addEventListener('pointermove', e => { if (live && !down && e.buttons !== 0) put1(xy(e)); });
  ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, () => { live = null; })); ['focus', 'blur'].forEach(k => cv.addEventListener(k, () => { if (k === 'blur') { down = false; live = null; } S.dirty = true; }));
  cv.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { e.preventDefault(); const p = M.add(pen, M.mulS(d, 0.03)), q = px(p); if (q[0] > 4 && q[0] < V.w - 4 && q[1] > 4 && q[1] < V.h - 4) pen = p; if (down) put1(pen); S.dirty = true; } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); down = !down; live = down ? [] : null; if (down) { strokes.push(live); put1(pen); } sync(); } });
  $('#c5G').addEventListener('change', sync); $('#c5M').addEventListener('change', sync); $('#c5Next').addEventListener('click', () => { const s = $('#c5G'); s.selectedIndex = (s.selectedIndex + 1) % M.NAMES.length; sync(); });
  $('#c5Undo').addEventListener('click', () => { strokes.pop(); sync(); }); $('#c5Clear').addEventListener('click', () => { strokes = []; sync(); }); $('#c5Demo').addEventListener('click', () => { strokes = DEMO.map(s => s.map(p => p.slice())); sync(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: Penrose rhombs ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; const memo = {}, tiles = n => (memo[n] = memo[n] || M.penrose(n));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = num('c7N'), near = $('#c7Z').checked, R = Math.min(w, h) / 2 - 8, s = near ? Math.max(R, 30 * Math.pow(M.PHI, n)) : R, X = p => [w / 2 + s * p[0], h / 2 - s * p[1]], thin = n > 5 && !near ? 0.5 : 1.1;
    const T = tiles(n).map(x => [x[0], X(x[1]), X(x[2]), X(x[3])]).filter(x => x.slice(1).some(p => p[0] > -40 && p[0] < w + 40 && p[1] > -40 && p[1] < h + 40));
    T.forEach(x => { const f = x[0] ? F.cyan : '#a8863a'; poly(c, x.slice(1), f, f, 1); }); c.strokeStyle = C.bg; c.lineWidth = thin + 0.5; c.lineJoin = 'round'; T.forEach(x => { c.beginPath(); c.moveTo(...x[2]); c.lineTo(...x[1]); c.lineTo(...x[3]); c.stroke(); });
  } });
  function sync() { const n = num('c7N'), [a, b] = M.penroseCount(n); put('#c7No', String(n)); put('#c7A', fmt(a)); put('#c7B', fmt(b)); put('#c7R', fmt(b / a, 6)); putHTML('#c7Say', t('ch7.say.' + (n ? 'go' : 'start'), { a: fmt(a), b: fmt(b), x: fmt(a + b), y: fmt(a + 2 * b), r: fmt(b / a, 6), p: fmt(M.PHI, 6) })); S.dirty = true; }
  $('#c7N').addEventListener('input', sync); $('#c7Z').addEventListener('change', sync); langHooks.push(sync); sync();
})();

/* ───────── ch9: the hat ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; const memo = {}, hats = n => (memo[n] = memo[n] || M.hats(n)); let sh = null, fam = null, k = -1;
  const mode = () => radio('c9m'), SH = () => (sh = sh || M.shifts(hats(3))), FM = () => (fam = fam || M.hatFamily(hats(2))), dirs = new Map(), hue = x => { const o = x.o.join(); if (!dirs.has(o)) dirs.set(o, dirs.size); return x.m ? '#b8923a' : [F.cyan, F.green, F.violet][dirs.get(o) % 3]; };
  function view(all, w, h, most) { let a = 1e9, b = -1e9, d = 1e9, e = -1e9; all.forEach(P => P.forEach(p => { a = Math.min(a, p[0]); b = Math.max(b, p[0]); d = Math.min(d, p[1]); e = Math.max(e, p[1]); })); const s = Math.min((w - 16) / (b - a), (h - 16) / (e - d), most); return p => [w / 2 + s * (p[0] - (a + b) / 2), h / 2 - s * (p[1] - (d + e) / 2)]; }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), m = mode();
    if (m === 'bend') { const th = num('c9A') * Math.PI / 180, P = FM().polys.map(q => q.map(r => M.famXY(r, 2 * Math.cos(th), 2 * Math.sin(th)))), X = view(P, w, h, 40), L = hats(2); P.forEach((q, i) => poly(c, q.map(X), hue(L[i]), C.bg, 1)); return; }
    const n = m === 'shift' ? 3 : num('c9N'), L = hats(n), xy = x => M.hatPoly(x).map(p => M.hx(p[0], p[1])), P = L.map(xy);
    if (m === 'grow') { const X = view(P, w, h, 26); P.forEach((q, i) => poly(c, q.map(X), hue(L[i]), C.bg, n > 2 ? 0.6 : 1.2)); return; }
    const s = SH(), X = view(P, w, h, 26), cur = k < 0 ? null : s.list[k].s, key = (o, q) => o.join() + '|' + q.join(), have = new Set(L.map(x => key(x.o, x.t))); P.forEach(q => poly(c, q.map(X), F.dim, C.bg, 0.6));
    s.win.forEach(x => { const y = { o: x.o, t: cur ? M.add(x.t, cur) : x.t, m: x.m }; poly(c, xy(y).map(X), !cur ? hue(x) : have.has(key(y.o, y.t)) ? '#4f9b74' : '#a8504a', C.bg, 0.6); });
  } });
  function sync() {
    const m = mode(); $$('#lab9 [data-m]').forEach(e => { e.hidden = !e.dataset.m.split(' ').includes(m); }); put('#c9No', String(num('c9N'))); let r, s;
    if (m === 'grow') { const x = M.hatCount(num('c9N')); r = [['all', fmt(x.all)], ['mir', fmt(x.mirror)], ['share', u('pct', fmt(100 * x.mirror / x.all, 1))]]; s = t('ch9.say.grow', { a: fmt(x.all), b: fmt(x.mirror) }); }
    if (m === 'shift') { const x = SH(), y = k < 0 ? null : x.list[k]; r = [['tried', `${k + 1} / ${x.list.length}`], ['hit', y ? `${y.n} / ${x.all}` : '–'], ['best', `${x.list[0].n} / ${x.all}`]]; s = t('ch9.say.' + (y ? 'shift' : 'ready'), { n: y ? y.n : 0, a: x.all, x: y ? x.all - y.n : 0, l: x.list.length }); }
    if (m === 'bend') { const g = num('c9A'), th = g * Math.PI / 180; put('#c9Ao', fmt(Math.tan(th), 2)); r = [['a', fmt(2 * Math.cos(th), 2)], ['b', fmt(2 * Math.sin(th), 2)], ['kind', t('ch9.kind.' + ({ 60: 'hat', 30: 'turtle', 45: 'one' }[g] || 'other'))]]; s = t('ch9.say.' + ({ 60: 'hat', 30: 'turtle', 45: 'one' }[g] || 'bend')); }
    r.forEach(([a, b], i) => { put(`#c9L${i}`, t('ch9.read.' + a)); put(`#c9V${i}`, b); }); putHTML('#c9Say', s); S.dirty = true;
  }
  onRadio('c9m', sync); ['c9N', 'c9A'].forEach(i => $('#' + i).addEventListener('input', sync)); $('#c9Next').addEventListener('click', () => { k = (k + 1) % SH().list.length; sync(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
