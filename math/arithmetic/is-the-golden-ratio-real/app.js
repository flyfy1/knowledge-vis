/* Is the golden ratio real: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.GoldenModels;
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
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cvs.forEach(cv => { if (cv.__vis) cv.dataset.drawn = String(1 + Number(cv.dataset.drawn || 0)); }); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const shape = (c, pts, fill, stroke, w) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 1.5; c.lineJoin = 'round'; c.stroke(); } };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const ring = (c, x, y, r, col, w) => { c.strokeStyle = col; c.lineWidth = w || 1.5; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke(); };
const path = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };
const PHI = M.PHI;

/* ───────── ch3: add the last two ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const read = () => M.addup(num('c3A'), num('c3B'), num('c3N'));
  function sync() {
    const A = read(), k = A.r.length - 1, e = A.err[k];
    put('#c3Ao', String(num('c3A'))); put('#c3Bo', String(num('c3B'))); put('#c3No', String(num('c3N')));
    put('#c3Seq', A.s.map(v => fmt(v)).join('  '));
    put('#c3R', fmt(A.r[k], 6)); put('#c3E', (e > 0 ? '+' : '') + fmt(e, 6)); put('#c3S', u('x', fmt(Math.abs(A.err[k - 1] / e), 2)));
    putHTML('#c3Say', t('ch3.say.line', { a: fmt(A.s[k + 1]), b: fmt(A.s[k]), r: fmt(A.r[k], 4), n: k + 2 }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), A = read(), lo = 1, hi = 2.5, y = v => h - 30 - (M.clamp(v, lo - 0.1, hi + 0.12) - lo) / (hi - lo) * (h - 60), x = i => 46 + (w - 66) * (A.r.length > 1 ? i / (A.r.length - 1) : 0);
    for (const v of [1, 1.5, 2, 2.5]) { seg2(c, [40, y(v)], [w - 8, y(v)], C.grid, 1); label(c, fmt(v, 1), 34, y(v), C.mute, 'right'); }
    seg2(c, [40, y(PHI)], [w - 8, y(PHI)], C.gold, 1.5, [6, 4]);
    path(c, A.r.map((v, i) => [x(i), y(v)]), C.cyan, 2);
    A.r.forEach((v, i) => { const out = v > hi + 0.12 || v < lo - 0.1; dot(c, x(i), y(v), 4.5, out ? C.red : C.cyan); });
    label(c, t('ch3.cv.x'), w - 8, h - 10, C.mute, 'right');
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b) => () => { setv('c3A', a); setv('c3B', b); go(); };
  onIn(['c3A', 'c3B', 'c3N'], go); $('#c3Fib').addEventListener('click', set(1, 1)); $('#c3Luc').addEventListener('click', set(1, 3)); $('#c3Odd').addEventListener('click', set(29, 4));
  langHooks.push(sync); sync();
})();

/* ───────── ch5: the seed head ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let exact = true; // the slider moves in tenths; the button sets the exact golden angle
  const read = () => ({ turn: exact ? M.GOLDEN : num('c5T'), N: num('c5N') });
  function sync() {
    const P = read(), F = M.families(P.turn, P.N), g = M.gap(P.turn, P.N, 51), s = M.simplest(P.turn);
    put('#c5To', u('deg', fmt(P.turn, exact ? 3 : 1))); put('#c5No', String(P.N));
    put('#c5F', F.b % F.a ? t('ch5.pair', { a: F.a, b: F.b }) : String(F.a)); /* 3 and 6 are the same three lines */ put('#c5Gap', fmt(g, 2)); put('#c5Best', fmt(M.gap(M.GOLDEN, P.N, 51), 2)); put('#c5Frac', s ? `${s.p}/${s.q}` : t('ch5.none'));
    const fib = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144], both = fib.includes(F.a) && fib.includes(F.b) && fib.indexOf(F.b) === fib.indexOf(F.a) + 1;
    putHTML('#c5Say', t('ch5.say.' + (s ? 'spoke' : g < 1.3 ? 'loose' : exact ? 'gold' : both ? 'fib' : 'cousin'), { q: s ? s.q : '', a: F.a, b: F.b, g: fmt(g, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), A = M.seeds(P.turn, P.N), k = (Math.min(w, h) / 2 - 10) / Math.sqrt(P.N), at = q => [w / 2 + k * q[0], h / 2 + k * q[1]], F = M.families(P.turn, P.N);
    if ($('#c5L').checked) for (const [m, col] of [[F.a, 'rgba(99,199,230,.9)'], [F.b, 'rgba(240,122,109,.75)']]) if (m === F.a || F.b % F.a) {
      c.strokeStyle = col; c.lineWidth = 1.4; c.beginPath(); const from = Math.max(1, Math.floor(P.N * 0.25));
      for (let i = Math.max(from, m); i < P.N; i++) { const a = at(A[i - m]), b = at(A[i]); if (i - m < from) continue; c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); } c.stroke();
    }
    A.forEach(q => { const z = at(q); dot(c, z[0], z[1], Math.max(1.4, k * ($('#c5L').checked ? 0.36 : 0.62)), C.gold); });
  } });
  const go = () => { sync(); S.dirty = true; }, set = v => () => { exact = v == null; setv('c5T', v == null ? 137.5 : v); go(); };
  $('#c5T').addEventListener('input', () => { exact = false; go(); }); onIn(['c5N'], go); $('#c5L').addEventListener('change', go);
  $('#c5G').addEventListener('click', set(null)); $('#c5Third').addEventListener('click', set(120)); $('#c5Near').addEventListener('click', set(137)); $('#c5Luc').addEventListener('click', set(99.5));
  langHooks.push(sync); sync();
})();

/* ───────── ch6: buds that take the free space ───────── */
(() => {
  const cv1 = $('#c6Cv1'), cv2 = $('#c6Cv2'); if (!cv1) return;
  const N = 120, G = () => Math.pow(10, -num('c6G') / 10); // 1 down to 0.01
  let R = null, upto = N, play = 0;
  const run = () => { R = M.grow({ G: G(), start: radio('c6start'), N }); };
  const turnAt = k => M.fold(R.turn[k - 2]);
  function sync() {
    const done = upto >= N, k = Math.max(2, upto), F = M.contact(R);
    put('#c6Go', fmt(G(), G() < 0.1 ? 3 : 2));
    put('#c6A', !done ? u('deg', fmt(turnAt(k), 1)) : R.steady ? u('deg', fmt(M.fold(R.last), 1)) : t('ch6.wild'));
    put('#c6D', done && !R.steady ? '—' : u('deg', fmt(Math.abs((done ? M.fold(R.last) : turnAt(k)) - M.GOLDEN), 1)));
    put('#c6F', done && R.steady && G() < 0.99 ? t('ch5.pair', { a: F[0], b: F[1] }) : '—'); put('#c6N', `${k} / ${N}`);
    put('#c6Play', t(play ? 'ch6.btn.stop' : 'ch6.btn.play'));
    const a = M.fold(R.last), key = !done ? 'run' : !R.steady ? 'wild' : a > 179 ? 'flat' : Math.abs(a - 99.5) < 4 ? 'cousin' : Math.abs(a - M.GOLDEN) < 3 ? 'gold' : 'mid';
    putHTML('#c6Say', t('ch6.say.' + key, { a: fmt(a, 1), k }));
  }
  const S = reg([cv1, cv2], {
    step(now) { if (!play) return; const k = Math.min(N, 2 + Math.floor((now - play) / 90)); if (k !== upto) { upto = k; if (k >= N) play = 0; sync(); S.dirty = true; } },
    draw() {
      { const { c, w, h } = fit(cv1), g = R.rad, k0 = Math.min(N, upto), last = g[k0 - 1], r0 = Math.min(w, h) / 2 - 8, z = Math.max(2.6, Math.min(5.5, 1 + 10 * G())), k = r0 / z;
        ring(c, w / 2, h / 2, k, C.dimfill, 1.5);
        for (let i = 0; i < k0; i++) { const r = g[i] / last; if (r > z) continue; const x = w / 2 + k * r * Math.cos(R.th[i]), y = h / 2 - k * r * Math.sin(R.th[i]), s = Math.min(9, Math.max(2.2, 0.11 * k * r)); dot(c, x, y, s, i === k0 - 1 ? C.red : i > k0 - 9 ? C.gold : C.cyan); } }
      { const { c, w, h } = fit(cv2), y = v => 14 + (180 - v) / 180 * (h - 44), x = i => 44 + (w - 54) * i / (N - 2);
        for (const v of [0, 90, 180]) { seg2(c, [38, y(v)], [w - 6, y(v)], C.grid, 1); label(c, v + '°', 34, y(v), C.mute, 'right'); }
        seg2(c, [38, y(M.GOLDEN)], [w - 6, y(M.GOLDEN)], C.gold, 1.5, [6, 4]);
        const pts = R.turn.slice(0, Math.max(1, upto - 1)).map((v, i) => [x(i), y(M.fold(v))]); path(c, pts, 'rgba(99,199,230,.5)', 1); pts.forEach(p => dot(c, p[0], p[1], 2, C.cyan));
        label(c, t('ch6.cv2.x'), w - 6, h - 10, C.mute, 'right'); }
    }
  });
  const go = () => { play = 0; upto = N; run(); sync(); S.dirty = true; };
  onIn(['c6G'], go); onRadio('c6start', go);
  $('#c6Play').addEventListener('click', () => { if (play) { play = 0; upto = N; } else if (still) { upto = N; } else { play = performance.now(); upto = 2; } sync(); S.dirty = true; });
  $('#c6Step').addEventListener('click', () => { play = 0; upto = upto >= N ? 2 : upto + 1; sync(); S.dirty = true; });
  run(); langHooks.push(sync); sync();
})();

/* ───────── ch7: spirals ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  let q = M.DATA.nautilus;
  function sync() {
    const s = M.spiral(q);
    put('#c7Qo', u('x', fmt(q, 3))); put('#c7Lh', fmt(q, 2)); put('#c7Hf', u('x', fmt(s.half, 2))); put('#c7Tn', u('x', fmt(s.turn, 2)));
    const e = 100 * (q / PHI - 1); put('#c7Er', u('pct', (e > 0.05 ? '+' : '') + fmt(e, 0)));
    putHTML('#c7Say', t('ch7.say.' + (Math.abs(q - PHI) < 0.004 ? 'gold' : Math.abs(q - Math.sqrt(PHI)) < 0.003 ? 'half' : q >= 1.29 && q <= 1.36 ? 'shell' : 'any'), { t: fmt(s.turn, 2), q: fmt(q, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const curve = (g, col, wd, R, turns) => { const pts = []; for (let i = 0; i <= 500; i++) { const a = turns * i / 500, r = R * Math.pow(g, -4 * (turns - a)), th = (a - turns) * 2 * Math.PI; pts.push([r * Math.cos(th), -r * Math.sin(th)]); } return { pts, col, wd }; };
    const A = curve(q, C.cyan, 3, 1, 3.5), B = curve(PHI, C.gold, 1.5, 1, 2.5), all = [...A.pts, ...B.pts], x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0])), y0 = Math.min(...all.map(p => p[1])), y1 = Math.max(...all.map(p => p[1]));
    const k = Math.min((w - 40) / (x1 - x0), (h - 60) / (y1 - y0)), ox = w / 2 - k * (x0 + x1) / 2, oy = (h - 24) / 2 + 4 - k * (y0 + y1) / 2, at = p => [ox + k * p[0], oy + k * p[1]];
    path(c, B.pts.map(at), 'rgba(233,185,73,.75)', B.wd); path(c, A.pts.map(at), A.col, A.wd);
    const L0 = at([1, 0]), L1 = at([-(q ** -2), 0]), H0 = at([0, -(q ** -3)]), H1 = at([0, q ** -1]);
    seg2(c, L0, L1, C.red, 1.6, [5, 4]); seg2(c, H0, H1, C.violet, 1.6, [5, 4]); dot(c, at([0, 0])[0], at([0, 0])[1], 3, C.ink);
    const la = t('ch7.cv.you'), lb = t('ch7.cv.gold'); label(c, la, 10, h - 12, C.cyan); label(c, lb, w - 10, h - 12, C.gold, 'right');
  } });
  const go = v => { q = v; setv('c7Q', Math.round(v * 1000) / 1000); sync(); S.dirty = true; };
  $('#c7Q').addEventListener('input', () => { q = num('c7Q'); sync(); S.dirty = true; });
  $('#c7Shell').addEventListener('click', () => go(M.DATA.nautilus)); $('#c7Half').addEventListener('click', () => go(Math.sqrt(PHI))); $('#c7Gold').addEventListener('click', () => go(PHI));
  langHooks.push(sync); sync();
})();

/* ───────── ch8: fit a rectangle to a made-up temple ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const TG = { gold: PHI, r2: Math.SQRT2, three: 1.5, r3: Math.sqrt(3), two: 2 };
  let seed = 1, T = M.temple(1), hit = -1;
  const target = () => TG[radio('c8t')], cur = () => { const a = num('c8A'), b = num('c8B'), i = num('c8W'); if (a === b) return null; const w = T.w[i], ht = Math.abs(T.y[b] - T.y[a]); return { i, a: Math.min(a, b), b: Math.max(a, b), w, h: ht, r: Math.max(w, ht) / Math.min(w, ht) }; };
  const good = () => M.boxes(T).filter(b => M.fits(b, target(), num('c8L'))).sort((p, q) => q.w * q.h - p.w * p.h);
  function sync() {
    const B = cur(), L = num('c8L'), g = good(), all = M.boxes(T).length, tg = target(), ok = B && M.fits(B, tg, L);
    put('#c8Wo', String(num('c8W') + 1)); put('#c8Ao', String(num('c8A') + 1)); put('#c8Bo', String(num('c8B') + 1)); put('#c8Lo', u('pct', fmt(L, 1)));
    put('#c8R', B ? fmt(B.r, 3) : '—'); put('#c8S', B ? '± ' + fmt(M.slack(B, L), 3) : '—'); put('#c8K', String(g.length)); put('#c8All', String(all));
    putHTML('#c8Say', t('ch8.say.' + (!B ? 'flat' : ok ? 'hit' : 'miss'), { r: B ? fmt(B.r, 3) : '', s: B ? fmt(M.slack(B, L), 3) : '', g: fmt(tg, 3), n: g.length }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), H = T.y[T.y.length - 1], k = Math.min((w - 44) / 104, (h - 36) / H), X = x => w / 2 + k * x, Y = y => (h + k * H) / 2 - k * y, box = (wd, a, b, fill, st) => { c.fillStyle = fill; c.fillRect(X(-wd / 2), Y(b), k * wd, k * (b - a)); if (st) { c.strokeStyle = st; c.lineWidth = 1; c.strokeRect(X(-wd / 2), Y(b), k * wd, k * (b - a)); } };
    const [y0, y1, y2, y3, y4, y5, y6, y7, y8, y9] = T.y, G = '#232a39', E = '#4a5469';
    box(T.w[0], y0, y1, G, E); box(T.w[1], y1, y2, G, E); box(T.w[2], y2, y3, G, E);
    for (let i = 0; i < T.n; i++) { const x = -T.w[4] / 2 + T.w[4] * i / (T.n - 1), d = T.dia; c.fillStyle = G; c.strokeStyle = E; c.lineWidth = 1; c.fillRect(X(x - d / 2), Y(y4), k * d, k * (y4 - y3)); c.strokeRect(X(x - d / 2), Y(y4), k * d, k * (y4 - y3)); const e = d * 0.62; c.fillRect(X(x - e), Y(y5), 2 * k * e, k * (y5 - y4)); c.strokeRect(X(x - e), Y(y5), 2 * k * e, k * (y5 - y4)); }
    box(T.w[3], y5, y6, G, E); box(T.w[3], y6, y7, G, E); box(T.w[5], y7, y8, G, E);
    shape(c, [[X(-T.w[5] / 2), Y(y8)], [X(T.w[5] / 2), Y(y8)], [X(0), Y(y9)]], G, E, 1);
    T.y.forEach((v, i) => { seg2(c, [14, Y(v)], [20, Y(v)], i === num('c8A') || i === num('c8B') ? C.red : C.mute, 2); });
    const B = cur(); if (B) { const ok = M.fits(B, target(), num('c8L')), col = ok ? C.gold : C.cyan; c.fillStyle = ok ? 'rgba(233,185,73,.16)' : 'rgba(99,199,230,.10)'; c.fillRect(X(-B.w / 2), Y(T.y[B.b]), k * B.w, k * B.h); c.strokeStyle = col; c.lineWidth = Math.max(2, k * num('c8L')); c.strokeRect(X(-B.w / 2), Y(T.y[B.b]), k * B.w, k * B.h); }
  } });
  const go = () => { hit = -1; sync(); S.dirty = true; };
  onIn(['c8W', 'c8A', 'c8B', 'c8L'], go); onRadio('c8t', go);
  $('#c8Find').addEventListener('click', () => { const g = good(), j = hit + 1; if (g.length) { const b = g[j % g.length]; setv('c8W', b.i); setv('c8A', b.a); setv('c8B', b.b); hit = j % g.length; } else hit = -1; sync(); S.dirty = true; });
  $('#c8New').addEventListener('click', () => { seed++; T = M.temple(seed); go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: your own choice ───────── */
(() => {
  const box = $('#c9Pick'); if (!box) return;
  let round = 0, picks = [], order = null;
  const shuffle = (a, k) => { const R = M.rng(k * 31 + 7), b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  let salt = Math.floor(Math.random() * 1e6);
  function build() {
    box.textContent = ''; const done = round >= M.SETS.length; box.hidden = done; if (done) return;
    order = shuffle(M.SETS[round], salt + round);
    order.forEach((r, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'rectb'; const s = document.createElement('i'), a = Math.sqrt(r) * 46; s.style.width = a.toFixed(1) + 'px'; s.style.height = (46 / Math.sqrt(r)).toFixed(1) + 'px'; b.appendChild(s); b.setAttribute('aria-label', t('ch9.rect', { i: i + 1 })); b.addEventListener('click', () => { picks.push(r); round++; build(); sync(); if (round < M.SETS.length) box.firstChild.focus({ preventScroll: true }); }); box.appendChild(b); });
  }
  function sync() {
    const n = M.SETS.length, done = round >= n;
    put('#c9Round', done ? t('ch9.over') : t('ch9.round', { i: round + 1, n }));
    [...box.children].forEach((b, i) => b.setAttribute('aria-label', t('ch9.rect', { i: i + 1 })));
    put('#c9P', done ? picks.map(v => fmt(v, 2)).join('  ') : `${round} / ${n}`); put('#c9M', done ? fmt(picks.reduce((s, x) => s + x, 0) / n, 2) : '—');
    const hits = picks.filter(v => Math.abs(v - 1.618) < 1e-9).length; put('#c9H', done ? `${hits} / ${n}` : '—');
    const range = Math.max(...picks) - Math.min(...picks);
    putHTML('#c9Say', t('ch9.say.' + (!done ? 'go' : hits === n ? 'gold' : range < 0.35 ? 'same' : 'moved'), { lo: done ? fmt(Math.min(...picks), 2) : '', hi: done ? fmt(Math.max(...picks), 2) : '' }));
  }
  $('#c9Again').addEventListener('click', () => { round = 0; picks = []; salt += 17; build(); sync(); });
  langHooks.push(sync); build(); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
