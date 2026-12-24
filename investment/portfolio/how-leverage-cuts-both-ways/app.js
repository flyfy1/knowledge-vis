/* How leverage cuts both ways: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.LeverageModels;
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
  const L = m[3], R = w - m[1], T = m[0], Bt = h - m[2];
  return { L, R, T, B: Bt, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => Bt - (Bt - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 12); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x); if (px < f.L - 1 || px > f.R + 1) continue; const w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 1 || py > f.B + 1) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function nice(lo, hi, n) {
  const span = hi - lo || 1, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, o = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + st * 1e-9; v += st) o.push(Math.abs(v) < st * 1e-9 ? 0 : v);
  return { ticks: o, d: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) };
}
const tk = (lo, hi, n, f) => { const k = nice(lo, hi, n); return k.ticks.map(v => [v, f ? f(v, k.d) : fmt(v, k.d)]); };
function line(c, P, f, col, lw, dash) { c.strokeStyle = col; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); let first = true; for (const [x, y] of P) { if (y == null || !isFinite(y)) { first = true; continue; } const px = f.X(x), py = f.Y(y); if (first) c.moveTo(px, py); else c.lineTo(px, py); first = false; } c.stroke(); c.setLineDash([]); }
function dot(c, x, y, col, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 4.5, 0, 6.283); c.fill(); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
function vline(c, f, x, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.4; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); }
function hline(c, f, y, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); }
function label(c, s, x, y, col, align) { c.fillStyle = col || C.mute; c.font = FONT; c.textAlign = align || 'left'; c.fillText(s, x, y); }
const MARG = [28, 14, 40, 50];

const D = M.DEFAULTS, pc = M.pct, sp = M.spct;
const out = (id, s) => put('#' + id + 'o', s);

/* ═════════ ch2: a house, one year ═════════ */
(function ch2() {
  const cv = $('#c2Cv'); let H = {};
  function update() {
    const down = num('c2D') / 100, chg = num('c2C') / 100, rate = num('c2R') / 100;
    H = M.house({ price: D.house.price, down, chg, rate });
    out('c2D', pc(down)); out('c2C', sp(chg)); out('c2R', pc(rate, 1));
    put('#c2L', u('x', fmt(H.lev, H.lev < 10 ? 1 : 0))); put('#c2LeftL', t('ch2.read.left', { v: fmt(H.own) }));
    put('#c2Left', fmt(H.left, 1)); put('#c2Ret', sp(H.ret, 0)); put('#c2Be', pc(H.breakEven, 1));
    const cls = H.left < 0 ? 'gone' : chg < 0 ? 'down' : H.ret < 0 ? 'flat' : 'up';
    putHTML('#c2Say', t('ch2.say.' + cls, { c: sp(chg), r: sp(H.ret, 0), l: fmt(H.lev, 1), b: pc(H.breakEven, 1), o: fmt(-H.left, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), base = h - 28, k = (base - 26) / 145, bw = Math.min(120, w * 0.3), xs = [w * 0.27, w * 0.73];
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(10, base); c.lineTo(w - 10, base); c.stroke();
    const bar = (x, from, to, col) => { if (to - from < 0.05) return; c.fillStyle = col; c.fillRect(x - bw / 2, base - to * k, bw, (to - from) * k); if ((to - from) * k > 15) label(c, fmt(to - from, Math.abs(to - from - Math.round(to - from)) < 0.05 ? 0 : 1), x, base - (from + to) / 2 * k, '#0c0e13', 'center'); };
    bar(xs[0], 0, H.loan, C.cyan); bar(xs[0], H.loan, H.loan + H.own, C.gold);
    const owed = H.loan + H.interest;
    if (H.left >= 0) { bar(xs[1], 0, H.loan, C.cyan); bar(xs[1], H.loan, owed, C.violet); bar(xs[1], owed, H.value, C.gold); }
    else { const L = Math.min(H.loan, H.value); bar(xs[1], 0, L, C.cyan); bar(xs[1], L, H.value, C.violet); bar(xs[1], H.value, owed, C.red); }
    label(c, t('ch2.cv.t0') + ' ' + fmt(D.house.price), xs[0], 14, C.mute, 'center'); label(c, t('ch2.cv.t1') + ' ' + fmt(H.value), xs[1], 14, C.mute, 'center');
  } });
  onIn(['c2D', 'c2C', 'c2R'], update); langHooks.push(update); update();
})();

/* ═════════ ch3: the margin account ═════════ */
(function ch3() {
  const cv = $('#c3Cv'); let S = {};
  function update() {
    const own = num('c3O') / 100, m = num('c3M') / 100, price = num('c3P'), A = M.account({ own, m, price }); S = { own, m, price, A };
    out('c3O', pc(own)); out('c3M', pc(m)); out('c3P', fmt(price));
    put('#c3At', A.loan > 0 ? fmt(A.at, 1) : u('never', '')); put('#c3E', fmt(A.equity, 1)); put('#c3Q', pc(A.ratio, 1)); put('#c3Cn', A.loan > 0 ? pc(A.cn) : '–');
    put('#c3Cash', A.call > 0 ? fmt(A.call, 1) : u('none', '')); put('#c3Sell', A.call > 0 ? fmt(A.sell, 1) : u('none', ''));
    const cls = A.loan <= 0 ? 'nil' : A.owe > 0 ? 'owe' : own < m ? 'start' : A.call > 1e-9 ? 'call' : 'ok';
    putHTML('#c3Say', t('ch3.say.' + cls, { p: fmt(price), r: pc(A.ratio, 1), m: pc(m), d: pc(1 - A.at / price, 1), a: fmt(A.at, 1), c: fmt(A.call, 1), s: fmt(A.sell, 1), o: fmt(A.owe, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), A = S.A, f = frame(w, h, MARG, 20, 120, -50, 120);
    xTicks(c, f, [20, 40, 60, 80, 100, 120].map(x => [x, String(x)])); yTicks(c, f, [-40, 0, 40, 80, 120].map(y => [y, fmt(y)]));
    axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    c.strokeStyle = C.mute; c.lineWidth = 1.2; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
    if (A.loan > 0) {
      c.fillStyle = 'rgba(240,122,109,.10)'; const xz = Math.max(20, Math.min(120, A.loan)), xa = Math.max(20, Math.min(120, A.at));
      c.fillRect(f.L, f.T, f.X(xa) - f.L, f.B - f.T); c.fillStyle = 'rgba(240,122,109,.16)'; c.fillRect(f.L, f.T, f.X(xz) - f.L, f.B - f.T);
    }
    const P = []; for (let x = 20; x <= 120; x += 1) P.push([x, x - A.loan]); clip(c, f, () => line(c, P, f, C.gold, 2.6));
    if (A.loan > 0 && A.at >= 20 && A.at <= 120) { vline(c, f, A.at, C.red, [6, 4], 1.6); const tw = c.measureText(t('ch3.cv.call')).width, x = Math.min(f.X(A.at) + 6, f.R - tw); label(c, t('ch3.cv.call'), x, f.T + 10, C.red); }
    if (A.loan >= 20) { dot(c, f.X(A.loan), f.Y(0), C.red, 4); }
    dot(c, f.X(S.price), f.Y(A.equity), C.ink, 6);
  } });
  onIn(['c3O', 'c3M', 'c3P'], update); langHooks.push(update); update();
})();

/* ═════════ ch4: touching the line once ═════════ */
(function ch4() {
  const cv = $('#c4Cv'); let S = {}, draws = 0, key = '';
  function update() {
    const own = num('c4O') / 100, sig = num('c4S') / 100, months = num('c4T'), k = [own, sig, months, draws].join();
    if (k !== key) { key = k; const r = M.touchPaths({ ...D.touch, own, sig, months, seed: D.touch.seed + draws }); S = { own, sig, months, r, th: M.touchProb(r.K, sig, r.n / 252) }; }
    const r = S.r;
    out('c4O', pc(own)); out('c4S', pc(sig)); out('c4T', u('mo', months));
    put('#c4K', r.K > 0 ? fmt(r.K, 2) : u('never', '')); put('#c4H', pc(r.hit, 1)); put('#c4B', pc(r.below, 1)); put('#c4Th', pc(S.th.touch, 1)); put('#c4Bk', pc(r.back, 1));
    putHTML('#c4Say', t('ch4.say.' + (r.hit === 0 ? 'none' : own <= 0.35 ? 'thin' : 'ok'), { t: S.th.touch < 0.001 ? '<' + pc(0.001, 1) : pc(S.th.touch, 1), h: pc(r.hit, 1), b: pc(r.below, 1), x: pc(r.hit - r.below, 1), g: pc(1 - r.K, 1), k: pc(r.back, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = S.r, some = r.P.slice(0, 40), top = Math.max(1.3, Math.min(3, Math.max(...some.map(q => Math.max(...q.p))) * 1.03)), f = frame(w, h, MARG, 0, r.n, 0, top);
    xTicks(c, f, tk(0, r.n, 5)); yTicks(c, f, tk(0, top, 4)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    clip(c, f, () => {
      some.forEach(q => { const P = q.p.map((y, i) => [i, y]), cut = q.at < 0 ? r.n : q.at; line(c, P.slice(0, cut + 1), f, 'rgba(163,170,184,.42)', 1); if (q.at >= 0) line(c, P.slice(cut), f, 'rgba(240,122,109,.55)', 1); });
      if (r.K > 0) hline(c, f, r.K, C.red, [6, 4], 2);
      some.forEach(q => { if (q.at >= 0) dot(c, f.X(q.at), f.Y(q.p[q.at]), C.red, 3); });
    });
    if (r.K > 0.12) { const s = t('ch4.cv.line'), y = f.Y(r.K) + 14, tw = c.measureText(s).width; c.fillStyle = C.bg; c.fillRect(f.L + 4, y - 8, tw + 8, 16); label(c, s, f.L + 8, y, C.red); }
  } });
  onIn(['c4O', 'c4S', 'c4T'], update); $('#c4New').addEventListener('click', () => { draws++; update(); }); langHooks.push(update); update();
})();

/* ═════════ ch5: the crowd ═════════ */
(function ch5() {
  const cv = $('#c5Cv'); let S = {};
  function update() {
    const shock = num('c5S') / 100, share = num('c5W') / 100, impact = num('c5I') / 100, r = M.crowd({ shock, share, impact }); S = { shock, share, r };
    out('c5S', pc(shock, 1)); out('c5W', pc(share)); out('c5I', pc(impact));
    put('#c5F', pc(r.fall, 1)); put('#c5X', pc(r.extra, 1)); put('#c5Q', pc(r.sold, 1)); put('#c5N', String(r.rounds.length));
    const cls = share === 0 ? 'nob' : r.sold <= 0 ? 'none' : r.wiped ? 'all' : 'ok';
    putHTML('#c5Say', t('ch5.say.' + cls, { f: pc(1 - r.first, 1), s: pc(shock, 1), t: pc(r.fall, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = S.r, P = [[0, 100], [1, (1 - S.shock) * 100], ...r.rounds.map((q, i) => [i + 2, q.price * 100])], n = Math.max(12, P.length), lo = Math.max(0, Math.floor((r.price * 100 - 8) / 10) * 10), f = frame(w, h, MARG, 0, n, lo, 104);
    if (P[P.length - 1][0] < n) P.push([n, r.price * 100]);
    xTicks(c, f, tk(0, n - 1, 5).filter(v => v[0] >= 0 && Number.isInteger(v[0])).map(v => [v[0] + 1, v[1]])); yTicks(c, f, tk(lo, 100, 4)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    line(c, [[0, 100], [1, (1 - S.shock) * 100], [n, (1 - S.shock) * 100]], f, C.mute, 1.6, [5, 4]);
    line(c, P, f, C.red, 2.6); if (P.length < 45) P.slice(1, r.rounds.length + 2).forEach(q => dot(c, f.X(q[0]), f.Y(q[1]), C.red, 3));
    const s = t('ch5.cv.a'), tw = c.measureText(s).width, y = f.Y((1 - S.shock) * 100) - 12; label(c, s, f.R - tw - 2, Math.max(f.T + 8, y), C.mute);
  } });
  onIn(['c5S', 'c5W', 'c5I'], update); langHooks.push(update); update();
})();

/* ═════════ ch6: the daily reset ═════════ */
(function ch6() {
  const cv = $('#c6Cv'); let S = {};
  function update() {
    const kind = radio('c6K'), L = Number(radio('c6L')), a = num('c6A') / 100, days = num('c6N'), r = M.reset(M.route({ route: kind, a, days, seed: D.reset.seed }), L); S = { L, days, r };
    out('c6A', pc(a, 1)); out('c6N', u('day', days));
    put('#c6I', sp(r.index, 1)); put('#c6T', sp(r.times, 1)); put('#c6F', sp(r.fundRet, 1)); put('#c6G', sp(r.gap, 1));
    const cls = r.fundRet <= -0.99999 ? 'dead' : Math.abs(r.gap) < 0.001 ? 'same' : r.gap < 0 ? 'less' : 'more';
    putHTML('#c6Say', t('ch6.say.' + cls, { i: sp(r.index, 1), l: fmt(L), t: sp(r.times, 1), f: sp(r.fundRet, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = S.r, A = r.idx.map((v, i) => [i, v * 100]), F = r.fund.map((v, i) => [i, v * 100]), R = r.idx.map((v, i) => [i, 100 * (1 + S.L * (v - 1))]);
    const ys = [...A, ...F, ...R].map(p => p[1]), hi = Math.max(...ys), lo = Math.min(...ys), pad = Math.max(2, (hi - lo) * 0.08), f = frame(w, h, MARG, 0, S.days, Math.max(0, lo - pad), hi + pad);
    xTicks(c, f, tk(0, S.days, 5).filter(v => Number.isInteger(v[0]))); yTicks(c, f, tk(f.y0, f.y1, 5)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    clip(c, f, () => { line(c, R, f, C.mute, 1.6, [5, 4]); line(c, A, f, C.cyan, 2.2); line(c, F, f, C.gold, 2.6); });
  } });
  onIn(['c6A', 'c6N'], update); onRadio('c6K', update); onRadio('c6L', update); langHooks.push(update); update();
})();

/* ═════════ ch7: growth against leverage ═════════ */
(function ch7() {
  const cv = $('#c7Cv'); let S = {};
  const g = v => (isFinite(v) ? sp(v, 1) : t('ch7.gone'));
  function update() {
    const o = { ...D.grow, mu: num('c7M') / 100, sig: num('c7S') / 100, spread: num('c7P') / 100, J: num('c7J') / 100 }; S = o;
    out('c7M', pc(o.mu, 1)); out('c7S', pc(o.sig)); out('c7P', pc(o.spread, 1)); out('c7J', o.J ? '−' + pc(o.J) : pc(0));
    const v = [1, 2, 3].map(L => g(M.growth(L, o)));
    put('#c7A', v[0]); put('#c7B', v[1]); put('#c7C', v[2]); put('#c7K', o.J ? u('x', fmt(1 / o.J, 1)) : '–');
    putHTML('#c7Say', t('ch7.say.' + (!o.J ? 'nj' : o.J * 3 >= 1 ? 'dead' : 'ok'), { m: pc(o.mu, 1), v: pc(o.sig), a: v[0], b: v[1], c: v[2], k: o.J ? fmt(1 / o.J, 1) : '', j: pc(o.J) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, MARG, 0, 5, -30, 14), N = [], Y = [], cl = S.J ? 1 / S.J : 99;
    xTicks(c, f, [0, 1, 2, 3, 4, 5].map(x => [x, String(x)])); yTicks(c, f, [-30, -20, -10, 0, 10].map(y => [y, fmt(y) + '%'])); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    hline(c, f, 0, C.mute, [], 1);
    for (let i = 0; i <= 500; i++) { const L = i / 100; N.push([L, M.growth(L, { ...S, J: 0 }) * 100]); if (S.J && L < cl - 1e-9) Y.push([L, M.growth(L, S) * 100]); }
    clip(c, f, () => { line(c, N, f, C.mute, 1.8, [5, 4]); if (S.J) { line(c, Y, f, C.gold, 2.6); if (cl <= 5) { vline(c, f, cl, C.red, [], 2); } } });
    if (cl <= 5) { const s = t('ch7.cv.cliff'), tw = c.measureText(s).width; label(c, s, Math.min(f.X(cl) + 7, f.R - tw), f.T + 10, C.red); }
    [1, 2, 3].forEach(L => { const y = M.growth(L, S) * 100; if (isFinite(y) && y > -30) dot(c, f.X(L), f.Y(y), C.gold, 5); });
  } });
  onIn(['c7M', 'c7S', 'c7P', 'c7J'], update); langHooks.push(update); update();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
