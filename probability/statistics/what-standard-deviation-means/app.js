/* What standard deviation means: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SpreadModels;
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

const pct = (x, d = 0) => u('pct', fmt(x * 100, d));
const on = (id, fn) => $('#' + id).addEventListener('click', fn);
const grid = (c, x1, y1, x2, y2, col = C.grid, w = 1, dash = []) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); };
const poly = (c, pts, col, w = 2.5, dash = []) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.setLineDash([]); };
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const word = (c, s, x, y, col = C.mute, al = 'left') => { c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y); };
const whisk = (c, x1, x2, y, col, w = 4) => { grid(c, x1, y, x2, y, col, w); grid(c, x1, y - 7, x1, y + 7, col, w); grid(c, x2, y - 7, x2, y + 7, col, w); };
const keys = (c, x, y, items) => items.forEach(([col, k, dash], i) => { grid(c, x, y + i * 17, x + 16, y + i * 17, col, 3, dash || []); word(c, t(k), x + 22, y + i * 17); });

/* ───────── ch2: calculator ───────── */
(() => {
  const cv = $('#c2Cv'), box = $('#c2T'); if (!cv) return;
  const SHOWN = 12, put0 = xs => { box.value = xs.join(', '); };
  const read = () => { const P = M.parse(box.value); return { P, Q: M.stats(P.xs), whole: radio('c2w') === 'p' }; };
  const typed = (x, d) => { const s = String(Math.abs(x)); return s.length > 11 || s.includes('e') ? M.nice(x, d) : (x < 0 ? '−' : '') + s; }; // the reader's number as typed, unless very long
  function sync() {
    const { P, Q, whole } = read(), n = Q.n, N = x => M.nice(x), dg = M.digits(Q), W = x => M.nice(x, dg), m = [], par = x => (x < 0 ? '(' + N(x) + ')' : N(x));
    if (!n) m.push(t(P.bad.length ? 'ch2.msg.allbad' : 'ch2.msg.empty'));
    else {
      m.push(t('ch2.msg.ok', { n }));
      if (P.bad.length) m.push(t('ch2.msg.bad', { list: P.bad.slice(0, 5).map(b => '“' + (b.length > 16 ? b.slice(0, 16) + '…' : b) + '”').join(' ') + (P.bad.length > 5 ? ' …' : '') }));
      if (P.comma) m.push(t('ch2.msg.comma', { ex: P.comma }));
      if (P.cut) m.push(t('ch2.msg.cut', { k: fmt(M.MAX_N) }));
    }
    put('#c2M', m.join(' ')); $('#c2M').classList.toggle('warn', P.bad.length > 0 || P.cut > 0 || !!P.comma);
    let h = '';
    if (n) {
      const v = whole ? Q.varP : Q.varS, sd = whole ? Q.sdP : Q.sdS;
      h += `<p>${t('ch2.st.mean', { sum: W(Q.sum), n, mean: W(Q.mean) })}</p><p>${t('ch2.st.table')}</p>`;
      h += `<table><thead><tr><th scope="col">${t('ch2.th.x')}</th><th scope="col">${t('ch2.th.d')}</th><th scope="col">${t('ch2.th.q')}</th></tr></thead><tbody>`;
      for (let i = 0; i < Math.min(n, SHOWN); i++) h += `<tr><td>${typed(P.xs[i], dg)}</td><td>${N(Q.dev[i])}</td><td>${N(Q.sq[i])}</td></tr>`;
      h += '</tbody></table>' + (n > SHOWN ? `<p>${t('ch2.st.more', { k: n - SHOWN })}</p>` : '') + `<p>${t('ch2.st.ss', { ss: N(Q.ss) })}</p>`;
      h += !whole && n < 2 ? `<p>${t('ch2.st.none', { ss: N(Q.ss) })}</p>` : `<p>${t(whole ? 'ch2.st.vp' : 'ch2.st.vs', { ss: N(Q.ss), n, v: N(v) })}</p><p>${t('ch2.st.sd', { v: N(v), sd: N(sd) })}</p>`;
      putHTML('#c2Say', !whole && n < 2 ? t('ch2.say.one') : n < 2 ? t('ch2.say.oneP') : Q.lo === Q.hi ? t('ch2.say.zero') : t('ch2.say.s', { mean: W(Q.mean), sd: N(sd) }));
    } else putHTML('#c2Say', t('ch2.say.none'));
    const st = $('#c2Steps'); st.innerHTML = h; st.hidden = !n;
    put('#c2Mean', n ? W(Q.mean) : '—'); put('#c2S', n ? N(Q.sdS) : '—'); put('#c2P', n ? N(Q.sdP) : '—');
    put('#c2Med', n ? W(Q.med) : '—'); put('#c2Mad', n ? N(Q.madSd) : '—'); put('#c2Z', n ? fmt(Q.maxZ, 2) : '—');
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { P, Q, whole } = read(), y = h - 40, dg = M.digits(Q), minus = x => M.nice(x, dg);
    if (!Q.n) { grid(c, 20, y, w - 20, y, C.line); return; }
    const sd = (whole ? Q.sdP : Q.sdS) || 0; let a = Math.min(Q.lo, Q.mean - sd), b = Math.max(Q.hi, Q.mean + sd); if (a === b) { a -= 1; b += 1; }
    const X = v => 28 + (w - 56) * (v - a) / (b - a), seen = {}, mx = X(Q.mean);
    grid(c, 14, y, w - 14, y, C.line); grid(c, mx, 26, mx, y + 6, C.cyan, 2);
    P.xs.forEach(v => { const k = Math.round(X(v) / 3); seen[k] = (seen[k] || 0) + 1; disc(c, X(v), y - 7 - Math.min(seen[k] - 1, 3) * 9, 4.5, 'rgba(235,232,224,.8)'); });
    if (sd) whisk(c, X(Q.mean - sd), X(Q.mean + sd), y + 6, C.gold, 3);
    word(c, `${t('ch2.cv.mean')} ${minus(Q.mean)}`, M.clamp(mx, 60, w - 60), 14, C.cyan, 'center');
    const xl = Math.max(8, X(Q.lo) - 6), xh = Math.min(w - 8, X(Q.hi) + 6), wide = c.measureText(minus(Q.lo)).width + c.measureText(minus(Q.hi)).width; // no end labels where two long numbers would touch
    if (Q.lo < Q.hi && wide + 12 < xh - xl) { word(c, minus(Q.lo), xl, h - 12, C.mute, 'left'); word(c, minus(Q.hi), xh, h - 12, C.mute, 'right'); }
  } });
  const redo = () => { sync(); S.dirty = true; }, load = xs => { put0(xs); redo(); };
  box.addEventListener('input', redo); onRadio('c2w', redo);
  on('c2Five', () => load(M.FIVE)); on('c2A', () => load(M.BUS_A)); on('c2B', () => load(M.BUS_B)); on('c2Typo', () => load(M.TYPO)); on('c2Clear', () => { load([]); box.focus(); });
  if (!box.value) put0(M.FIVE); langHooks.push(sync); sync();
})();

/* ───────── ch3: around which point ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  function sync() {
    const c = num('c3C'), Q = M.centre(c), v = { c: fmt(c, 1), ss: fmt(Q.ss, Math.abs(Q.ss - Math.round(Q.ss)) < 1e-9 ? 0 : 1), sa: fmt(Q.sa, Math.abs(Q.sa - Math.round(Q.sa)) < 1e-9 ? 0 : 1), more: fmt(Q.ss - M.centre(4).ss, 2) };
    put('#c3Co', v.c); put('#c3Ss', v.ss); put('#c3Sa', v.sa); put('#c3Ts', pct(Q.topSq)); put('#c3Ta', pct(Q.topAb));
    putHTML('#c3Say', t('ch3.say.' + (Math.abs(c - 4) < 0.01 ? 'mean' : Math.abs(c - 3) < 0.01 ? 'med' : 'off'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = num('c3C'), split = Math.round(h * 0.55), base = split - 26, unit = Math.min((w - 40) / 10.6, (base - 12) / 9), x0 = (w - unit * 10.6) / 2 - 0.2 * unit, X = v => x0 + unit * (v), far = Math.max(...M.POINTS.map(v => Math.abs(v - p)));
    grid(c, X(0.4), base, X(10.6), base, C.line, 2);
    M.POINTS.forEach(v => { const s = Math.abs(v - p) * unit, x = Math.min(X(v), X(p)); if (s < 0.5) return; c.fillStyle = Math.abs(v - p) === far ? 'rgba(233,185,73,.16)' : 'rgba(99,199,230,.13)'; c.fillRect(x, base - s, s, s); c.strokeStyle = Math.abs(v - p) === far ? C.gold : C.cyan; c.lineWidth = 1.2; c.strokeRect(x, base - s, s, s); });
    M.POINTS.forEach(v => { disc(c, X(v), base, 5, C.ink); word(c, String(v), X(v), base + 16, C.mute, 'center'); }); disc(c, X(p), base, 7, C.gold);
    const f = frame(w, h, [split + 40, 16, 22, 16], 1, 8, 0, 100), xs = Array.from({ length: 71 }, (_, i) => 1 + i / 10);
    keys(c, f.L, split + 8, [[C.gold, 'ch3.cv.sq'], [C.cyan, 'ch3.cv.ab']]);
    grid(c, f.L, f.B, f.R, f.B, C.line); for (let v = 1; v <= 8; v++) word(c, String(v), f.X(v), f.B + 12, C.mute, 'center');
    const top = 132, Y = v => f.B - (f.B - f.T) * (v - 30) / (top - 30);
    poly(c, xs.map(x => [f.X(x), Y(M.centre(x).ss)]), C.gold); poly(c, xs.map(x => [f.X(x), Y(4 * M.centre(x).sa)]), C.cyan);
    const Q = M.centre(p); disc(c, f.X(p), Y(Q.ss), 5, C.gold); disc(c, f.X(p), Y(4 * Q.sa), 5, C.cyan);
  } });
  const redo = () => { sync(); S.dirty = true; };
  onIn(['c3C'], redo); on('c3Mean', () => { setv('c3C', 4); redo(); }); on('c3Med', () => { setv('c3C', 3); redo(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: n or n − 1 ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const SEED = 5, FIRST = 1000; let R = null;
  const start = k => { R = M.draws(radio('c5b'), num('c5N'), SEED + 10 * num('c5N')); R.more(k); };
  function sync() {
    const n = num('c5N'), L = R.last, d = R.box.v > 5 ? 1 : 2;
    put('#c5No', String(n)); put('#c5K', fmt(R.count)); put('#c5A', fmt(R.byN, 2)); put('#c5B', fmt(R.byN1, 2)); put('#c5V', fmt(R.box.v, 2)); put('#c5S', fmt(R.s, 2)); put('#c5D', fmt(R.box.sd, 2));
    putHTML('#c5Say', t('ch5.say.' + (R.count < 300 ? 'few' : 'go'), { count: fmt(R.count), n, byN: fmt(R.byN, 2), byN1: fmt(R.byN1, 2), pct: fmt(100 * R.byN / R.box.v), want: fmt(100 * (n - 1) / n) }));
    put('#c5Last', t('ch5.last', { x: L.x.join(', '), own: fmt(L.own, d), truth: fmt(L.truth, d) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), v = R.box.v, hi = Math.log10(Math.max(1000, R.count)), f = frame(w, h, [72, 16, 42, 40], 0, hi, 0, 1.6 * v), step = v > 5 ? 3 : 1, cl = y => f.Y(M.clamp(y, 0, 1.6 * v));
    keys(c, f.L, 14, [[C.red, 'ch5.cv.n'], [C.cyan, 'ch5.cv.n1'], [C.gold, 'ch5.cv.true', [6, 4]]]);
    for (let y = 0; y <= 1.6 * v; y += step) { grid(c, f.L, f.Y(y), f.R, f.Y(y)); word(c, String(y), f.L - 8, f.Y(y), C.mute, 'right'); }
    for (let k = 0; k <= hi; k++) { grid(c, f.X(k), f.T, f.X(k), f.B); word(c, fmt(10 ** k), Math.min(f.X(k), f.R - 14), f.B + 14, C.mute, 'center'); }
    word(c, t('ch5.cv.x'), f.R, f.B + 31, C.mute, 'right');
    grid(c, f.L, f.Y(v), f.R, f.Y(v), C.gold, 2, [6, 4]);
    for (const [k, col] of [[1, C.red], [2, C.cyan]]) { const T = R.trace.concat([[R.count, R.byN, R.byN1]]); poly(c, T.map(r => [f.X(Math.log10(r[0])), cl(r[k])]), col, 2); disc(c, f.X(Math.log10(R.count)), cl(k === 1 ? R.byN : R.byN1), 5, col); }
  } });
  const redo = () => { sync(); S.dirty = true; }, again = k => { start(k); redo(); };
  onIn(['c5N'], () => again(FIRST)); onRadio('c5b', () => again(FIRST));
  on('c5One', () => { R.more(1); redo(); }); on('c5Many', () => { if (R.count < 200000) R.more(1000); redo(); }); on('c5Reset', () => again(1));
  langHooks.push(sync); start(FIRST); sync();
})();

/* ───────── ch6: shapes ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const LQ = M.stats(M.LIGHT), Z = M.LIGHT.map(x => (x - LQ.mean) / LQ.sdS), P1 = x => fmt(x * 100, x > 0.9995 && x < 1 ? 3 : x > 0 && x < 0.001 ? 3 : 1);
  const read = () => ({ s: radio('c6s'), k: num('c6K') });
  function sync() {
    const { s, k } = read(), Q = M.share(s, k), B = M.share('bell', k), r = (1 - Q.in) / (1 - B.in), one = s === 'light' ? 0 : null, P = x => (one === 0 ? fmt(x * 100, 0) : P1(x));
    put('#c6Ko', fmt(k, 1)); put('#c6I', u('pct', P(Q.in))); put('#c6B', u('pct', P1(B.in))); put('#c6F', u('pct', P1(M.cheb(k)))); put('#c6L', u('pct', P(Q.lo))); put('#c6H', u('pct', P(Q.hi)));
    putHTML('#c6Say', t('ch6.say.' + (s === 'worst' && k < 1.05 ? 'worst1' : s === 'tail' && r < 1.2 ? 'tailnear' : s), { k: fmt(k, 1), in: P(Q.in), out: P(1 - Q.in), bell: P1(B.in), times: u('times', fmt(r, r < 10 ? 1 : 0)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { s, k } = read(), f = frame(w, h, [18, 14, 42, 14], -4.5, 4.5, 0, 1), W = f.B - f.T;
    c.fillStyle = 'rgba(233,185,73,.08)'; c.fillRect(f.X(-k), f.T, f.X(k) - f.X(-k), W);
    const col = z => (Math.abs(z) < k ? C.gold : C.red);
    if (M.density[s]) {
      const d = M.density[s], top = s === 'wait' ? 1 : s === 'tail' ? 2 / Math.PI : 0.45, Y = v => f.B - W * 0.95 * v / top, N = 360;
      for (let i = 0; i < N; i++) { const z = -4.5 + 9 * (i + 0.5) / N, v = d(z); if (!v) continue; c.fillStyle = Math.abs(z) < k ? 'rgba(233,185,73,.45)' : 'rgba(240,122,109,.75)'; const x = f.X(-4.5 + 9 * i / N); c.fillRect(x, Math.min(Y(v), f.B - 1), (f.R - f.L) / N + 0.5, Math.max(1, f.B - Y(v))); }
      if (s !== 'bell') poly(c, Array.from({ length: 181 }, (_, i) => { const z = -4.5 + i / 20; return [f.X(z), Y(M.pdf(z))]; }), C.cyan, 1.5, [4, 4]);
    } else if (s === 'light') {
      const cnt = {}; Z.forEach((z, i) => { const b = Math.floor((M.LIGHT[i] - 600) / 20); (cnt[b] = cnt[b] || []).push(z); });
      const mx = Math.max(...Object.values(cnt).map(a => a.length)), step = Math.min(12, W * 0.95 / mx);
      Object.entries(cnt).forEach(([b, a]) => { const zc = (600 + 20 * b + 10 - LQ.mean) / LQ.sdS; a.sort((p, q) => Math.abs(p) - Math.abs(q)).forEach((z, i) => disc(c, f.X(zc), f.B - 6 - i * step, 4, col(z))); });
    } else { const o = 1 / (k * k); [[-k, o / 2, C.red], [0, 1 - o, C.gold], [k, o / 2, C.red]].forEach(([z, p, q]) => { if (p < 1e-9) return; c.fillStyle = q; c.fillRect(f.X(z) - 6, f.B - W * 0.9 * p, 12, W * 0.9 * p); }); }
    for (const z of [-k, k]) grid(c, f.X(z), f.T, f.X(z), f.B, C.ink, 1.5, [4, 4]);
    grid(c, f.L, f.B, f.R, f.B, C.line); for (let z = -4; z <= 4; z++) word(c, fmt(z), f.X(z), f.B + 13, C.mute, 'center');
    word(c, t('ch6.cv.x'), f.R, f.B + 31, C.mute, 'right');
  } });
  const redo = () => { sync(); S.dirty = true; };
  onRadio('c6s', redo); onIn(['c6K'], redo); langHooks.push(sync); sync();
})();

/* ───────── ch8: SD and SE ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const FIRST = 2892; // a first group that is typical at every size: SD between 7.7 and 8.3
  const T = M.TOWN; let seed = FIRST, P = null;
  const calc = () => { const n = M.SIZES[num('c8N')]; P = M.people(n, seed * 100 + n); };
  function sync() {
    const g = (a, b, d) => t('u.min', { v: `${fmt(a, d)}–${fmt(b, d)}` });
    put('#c8No', fmt(P.n)); put('#c8M', u('min', fmt(P.mean, 1))); put('#c8S', u('min', fmt(P.s, 1))); put('#c8E', u('min', fmt(P.se, 2)));
    put('#c8X', g(Math.max(0, P.mean - 2 * P.s), P.mean + 2 * P.s, 0)); put('#c8I', g(P.mean - 2 * P.se, P.mean + 2 * P.se, 1));
    putHTML('#c8Say', t('ch8.say.' + (P.n <= 50 ? 'small' : P.n <= 200 ? 'mid' : 'big'), { n: fmt(P.n), s: fmt(P.s, 1), se: fmt(P.se, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), cut = Math.round(h * 0.62), f = frame(w, h, [56, 14, h - cut, 14], 0, 60, 0, 1), W = f.B - f.T, cnt = new Array(30).fill(0);
    P.x.forEach(v => { const b = Math.floor(v / 2); if (b >= 0 && b < 30) cnt[b]++; }); const mx = Math.max(...cnt);
    word(c, t('ch8.cv.top'), f.L, 14); cnt.forEach((k, i) => { if (!k) return; const hh = W * k / mx; c.fillStyle = 'rgba(233,185,73,.4)'; c.fillRect(f.X(2 * i) + 0.5, f.B - hh, f.X(2 * i + 2) - f.X(2 * i) - 1, hh); });
    whisk(c, f.X(P.mean - P.s), f.X(P.mean + P.s), 38, C.gold); disc(c, f.X(P.mean), 38, 5, C.ink); grid(c, f.L, f.B, f.R, f.B, C.line);
    const y2 = cut + 58, end = h - 26; word(c, t('ch8.cv.bot'), f.L, cut + 22);
    grid(c, f.X(T.mean), 50, f.X(T.mean), f.B, C.mute, 1.2, [5, 4]); grid(c, f.X(T.mean), cut + 34, f.X(T.mean), end, C.mute, 1.2, [5, 4]);
    whisk(c, f.X(P.mean - P.se), f.X(P.mean + P.se), y2, C.cyan, 3); disc(c, f.X(P.mean), y2, 4, C.ink); word(c, t('ch8.cv.true'), f.X(T.mean) + 8, end - 6);
    grid(c, f.L, end, f.R, end, C.line); for (let v = 0; v <= 60; v += 10) word(c, String(v), M.clamp(f.X(v), 18, w - 20), h - 12, C.mute, 'center');
  } });
  const redo = () => { calc(); sync(); S.dirty = true; };
  onIn(['c8N'], redo); on('c8Again', () => { seed++; redo(); }); on('c8Back', () => { seed = FIRST; setv('c8N', 1); redo(); }); langHooks.push(sync); calc(); sync();
})();

/* ───────── ch9: a triangle of spreads ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const read = () => ({ a: num('c9A'), b: num('c9B'), r: num('c9R'), diff: radio('c9o') === 'diff' }), q = x => M.nice(x, 3);
  function sync() {
    const P = read(), Q = M.combine(P), k = Math.abs(P.r) < 0.01 ? 'free' : Q.sd > Q.sum - 0.005 ? 'full' : Q.sd < Q.gap + 0.005 ? 'most' : 'part';
    put('#c9Ao', q(P.a)); put('#c9Bo', q(P.b)); put('#c9Ro', fmt(P.r, 2)); put('#c9S', fmt(Q.sd, 2)); put('#c9V', fmt(Q.v, 2)); put('#c9T', q(Q.sum)); put('#c9P', pct(Q.saved));
    putHTML('#c9Say', t('ch9.say.' + k, { a: q(P.a), b: q(P.b), v: q(Q.v), sd: fmt(Q.sd, 2), sum: q(Q.sum), saved: fmt(Q.saved * 100) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), Q = M.combine(P), th = Math.acos(M.clamp(-Q.rr, -1, 1)); // the angle between the two sides: cos = −r
    const barsTop = h - 104, areaH = barsTop - 28, A = [0, 0], K = [P.a, 0], E = [P.a - P.b * Math.cos(th), P.b * Math.sin(th)];
    const xs = [A, K, E].map(p => p[0]), x0 = Math.min(...xs), wide = Math.max(...xs) - x0, tall = Math.max(E[1], 0.01), u1 = Math.min((w - 60) / wide, areaH / tall, 34), ox = (w - wide * u1) / 2 - x0 * u1, oy = 16 + (areaH + tall * u1) / 2, X = p => [ox + p[0] * u1, oy - p[1] * u1];
    const pa = X(A), pk = X(K), pe = X(E); c.fillStyle = 'rgba(122,214,160,.08)'; c.beginPath(); c.moveTo(...pa); c.lineTo(...pk); c.lineTo(...pe); c.fill();
    poly(c, [pa, pk], C.gold, 4); poly(c, [pk, pe], C.cyan, 4); poly(c, [pa, pe], C.green, 4);
    [pa, pk, pe].forEach(p => disc(c, p[0], p[1], 4, C.ink));
    if (Math.abs(Q.rr) < 0.01) { const s = 11; poly(c, [[pk[0] - s, pk[1]], [pk[0] - s, pk[1] - s], [pk[0], pk[1] - s]], C.ink, 1.5); }
    const mx = Math.max(Q.sum, 1), L = 14, R = w - 60; // three bars on one scale
    [[C.red, 'ch9.cv.sum', Q.sum], [C.green, 'ch9.cv.tot', Q.sd], [C.mute, 'ch9.cv.gap', Q.gap]].forEach(([col, k, v], i) => { const y = barsTop + 8 + i * 33; word(c, t(k), L, y); c.fillStyle = col; c.fillRect(L, y + 9, Math.max(2, (R - L) * v / mx), 9); word(c, fmt(v, 2), L + Math.max(2, (R - L) * v / mx) + 7, y + 13, C.ink); });
  } });
  const redo = () => { sync(); S.dirty = true; }, r = v => () => { setv('c9R', v); redo(); };
  onIn(['c9A', 'c9B', 'c9R'], redo); onRadio('c9o', redo); on('c9Free', r(0)); on('c9Same', r(1)); on('c9Opp', r(-1)); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
