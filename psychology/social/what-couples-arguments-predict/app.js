/* What couples' arguments predict: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CoupleModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 32); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}

function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); let on = false;
  for (const p of pts) { const v = y(p); if (v == null) { on = false; continue; } const xx = f.X(x(p)), yy = f.Y(M.clamp(v, f.y0, f.y1)); on ? c.lineTo(xx, yy) : c.moveTo(xx, yy); on = true; }
  c.stroke(); c.setLineDash([]);
}
const pct = (x, d) => fmt(x * 100, d) + '%';
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }

const setv = (id, v) => { document.getElementById(id).value = v; };
const vline = (c, f, x, col, dash) => { if (x > f.x1 || x < f.x0) return; c.strokeStyle = col; c.lineWidth = 2; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
// a row title on a plain background, so that dots and lines never run through it
const tag = (c, s, x, y, align, col) => { c.font = FONT; c.textAlign = align || 'left'; const w = c.measureText(s).width; c.fillStyle = C.bg; c.fillRect(align === 'right' ? x - w - 4 : x - 4, y - 9, w + 8, 18); c.fillStyle = col || C.ink; c.fillText(s, x, y); };
// legend with dots; returns the height used
function dots(c, w, items) { let x = 12, y = 14; c.font = FONT; c.textAlign = 'left'; for (const [col, s] of items) { const q = c.measureText(s).width + 30; if (x + q > w - 4 && x > 12) { x = 12; y += 18; } c.fillStyle = col; c.beginPath(); c.arc(x + 5, y, 4.5, 0, Math.PI * 2); c.fill(); c.fillStyle = C.mute; c.fillText(s, x + 15, y); x += q; } return y + 14; }
const signed = (x, d) => (x > 0.0049 ? '+' : '') + fmt(x, d);

/* ───────── ch3: old couples and new ones ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let R, seed = 1, wait = false;
  function sync() {
    const n = num('c3N'), p = M.capP(n, num('c3P')); if (p !== num('c3P')) setv('c3P', p);
    R = M.fit({ n, p, b: num('c3B'), d: num('c3D') }, seed); put('#c3No', String(n)); put('#c3Po', String(p)); put('#c3Bo', pct(R.P.b, 0)); put('#c3Do', R.P.d ? fmt(R.P.d, 2) : t('ch3.ctl.nil'));
    put('#c3Old', pct(R.old.acc, 0)); put('#c3New', pct(R.fresh.acc, 0)); put('#c3None', pct(R.none, 0)); put('#c3Pold', pct(R.old.ppv, 0)); put('#c3Pnew', pct(R.fresh.ppv, 0));
    putHTML('#c3Say', t('ch3.say.' + (R.P.d === 0 ? 'noise' : R.fresh.acc < R.none ? 'weak' : 'real'), { old: pct(R.old.acc, 0), fresh: pct(R.fresh.acc, 0), none: pct(R.none, 0), base: pct(R.base, 0), pnew: pct(R.fresh.ppv, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = dots(c, w, [[C.red, t('ch3.cv.div')], [C.cyan, t('ch3.cv.stay')]]), f = frame(w, h, [top + 4, 12, 40, 12], -4, 4, 0, 1), mid = (f.T + f.B) / 2, J = M.rng(9);
    c.fillStyle = 'rgba(240,122,109,.08)'; c.fillRect(f.X(0), f.T, f.R - f.X(0), f.B - f.T); c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, mid); c.lineTo(f.R, mid); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke(); vline(c, f, 0, C.gold, [5, 4]);
    const r = R.P.n > 200 ? 2.6 : 3.8, row = (a, y0, y1) => a.forEach(([z, d]) => { c.globalAlpha = 0.85; c.fillStyle = d ? C.red : C.cyan; c.beginPath(); c.arc(f.X(M.clamp(z, -3.95, 3.95)), y0 + (y1 - y0) * J(), r, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1; });
    row(R.one.past, f.T + 28, mid - 8); row(R.one.next, mid + 28, f.B - 8); tag(c, t('ch3.cv.past'), f.L + 6, f.T + 12); tag(c, t('ch3.cv.next'), f.L + 6, mid + 12);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.lo'), f.L, f.B + 18); c.textAlign = 'right'; c.fillText(t('ch3.cv.hi'), f.R, f.B + 18);
  } });
  const go = () => { sync(); S.dirty = true; }, soon = () => { if (wait) return; wait = true; requestAnimationFrame(() => { wait = false; go(); }); }; onIn(['c3N', 'c3P', 'c3B', 'c3D'], soon);
  const preset = P => { setv('c3N', P.n); setv('c3P', P.p); setv('c3B', P.b); setv('c3D', P.d); go(); };
  $('#c3Zero').addEventListener('click', () => preset(M.FIT)); $('#c3Size').addEventListener('click', () => preset(M.SIZE01)); $('#c3Draw').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch4: a thousand couples ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return; let R;
  function sync() {
    R = M.base({ b: num('c4B'), sens: num('c4S'), spec: num('c4C') }); put('#c4Bo', pct(R.P.b, 0)); put('#c4So', pct(R.P.sens, 0)); put('#c4Co', pct(R.P.spec, 0));
    put('#c4Acc', pct(R.acc, 0)); put('#c4None', pct(R.none, 0)); put('#c4Tp', fmt(R.tp)); put('#c4Fp', fmt(R.fp)); put('#c4Ppv', pct(R.ppv, 0));
    putHTML('#c4Say', t('ch4.say.' + (R.acc < R.none ? 'below' : 'above'), { flag: fmt(Math.round(R.tp) + Math.round(R.fp)), tp: fmt(R.tp), fp: fmt(R.fp), ppv: pct(R.ppv, 0), acc: pct(R.acc, 0), none: pct(R.none, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = dots(c, w, [[C.red, t('ch4.cv.tp')], [C.gold, t('ch4.cv.fp')], [C.violet, t('ch4.cv.fn')], [C.dimfill, t('ch4.cv.tn')]]), cols = 50, sx = (w - 24) / cols, sy = (h - top - 14) / 20, r = Math.min(sx, sy) * 0.38;
    const a = Math.round(R.tp), b = a + Math.round(R.fp), e = b + Math.round(R.fn); for (let i = 0; i < 1000; i++) { c.fillStyle = i < a ? C.red : i < b ? C.gold : i < e ? C.violet : C.dimfill; c.beginPath(); c.arc(12 + sx * (Math.floor(i / 20) + 0.5), top + 4 + sy * (i % 20 + 0.5), r, 0, Math.PI * 2); c.fill(); }
  } });
  const go = () => { sync(); S.dirty = true; }, preset = (b, s, k) => { setv('c4B', b); setv('c4S', s); setv('c4C', k); go(); }, N = M.table(M.DATA.hs.at16); onIn(['c4B', 'c4S', 'c4C'], go);
  $('#c4Nine').addEventListener('click', () => preset(M.BASE.b, M.BASE.sens, M.BASE.spec)); $('#c4Eight').addEventListener('click', () => preset(M.BASE.b, 0.8, 0.8)); $('#c4New').addEventListener('click', () => preset(M.BASE.b, N.sens.toFixed(2), N.spec.toFixed(2))); langHooks.push(sync); sync();
})();

/* ───────── ch6: which arrow comes back ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; let R, wait = false;
  function sync() {
    R = M.panel({ mode: radio('c6M'), n: num('c6N'), g: num('c6G') }); const m = R.P.mode; put('#c6No', String(R.P.n)); put('#c6Go', m === 'third' ? '–' : fmt(R.P.g, 2));
    put('#c6Corr', fmt(R.corr, 2)); put('#c6Hs', pct(R.found.hToS, 0)); put('#c6Sh', pct(R.found.sToH, 0)); put('#c6True', t('ch6.true.' + m));
    putHTML('#c6Say', t('ch6.say.' + m, { hs: pct(R.found.hToS, 0), sh: pct(R.found.sToH, 0), n: R.P.n }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [32, 14, 46, 14], -0.4, 0.2, 0, 1), mid = (f.T + f.B) / 2, B = 40, bw = 0.6 / B; grid(c, f, [-0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2], [], v => fmt(v, 1)); axes(c, f, t('ch6.cv.x'));
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, mid); c.lineTo(f.R, mid); c.stroke();
    const row = (a, base, room, col, tr) => { const k = new Array(B).fill(0); a.forEach(v => { k[M.clamp(Math.floor((v + 0.4) / bw), 0, B - 1)]++; }); const hi = Math.max(...k); c.fillStyle = col; c.globalAlpha = 0.75; k.forEach((v, i) => { if (v) c.fillRect(f.X(-0.4 + i * bw) + 0.5, base - room * v / hi, (f.R - f.L) / B - 1, room * v / hi); }); c.globalAlpha = 1; c.strokeStyle = C.gold; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.X(tr), base); c.lineTo(f.X(tr), base - room - 4); c.stroke(); c.setLineDash([]); };
    const room = mid - f.T - 30; row(R.est.hToS, mid, room, C.red, R.truth.hToS); row(R.est.sToH, f.B, room, C.cyan, R.truth.sToH); tag(c, t('ch6.cv.hs'), f.L + 6, f.T + 11, 'left', C.red); tag(c, t('ch6.cv.sh'), f.L + 6, mid + 11, 'left', C.cyan); key(c, f, [[C.gold, t('ch6.cv.true')]]);
  } });
  const go = () => { sync(); S.dirty = true; }, soon = () => { if (wait) return; wait = true; requestAnimationFrame(() => { wait = false; go(); }); }; onIn(['c6N', 'c6G'], soon); onRadio('c6M', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: whose topic is it ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; let R;
  function sync() {
    R = M.press({ q: num('c7Q'), v: num('c7V'), k: num('c7K'), lean: num('c7L'), side: radio('c7S') }); const P = R.P; put('#c7Qo', pct(P.q, 0)); put('#c7Vo', pct(P.v, 0)); put('#c7Ko', fmt(P.k, 1)); put('#c7Lo', Math.abs(P.lean) < 0.05 ? t('ch7.ctl.nil') : signed(P.lean, 1));
    put('#c7A', pct(R.onA, 0)); put('#c7B', pct(R.onB, 0)); put('#c7All', pct(R.all, 0)); putHTML('#c7Say', t('ch7.say.' + (Math.abs(P.lean) > 0.05 ? 'lean' : P.k < 0.05 ? 'flat' : Math.abs(R.all - 0.5) >= 0.03 ? 'fake' : Math.abs(P.q - 0.5) < 0.04 ? 'even' : 'hidden'), { a: pct(R.onA, 0), b: pct(R.onB, 0), all: pct(R.all, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [14, 26, 46, 14], 0, 1, 0, 1), rh = (f.B - f.T) / 3; grid(c, f, [0, 0.25, 0.5, 0.75, 1], [], v => fmt(v * 100) + '%'); axes(c, f, t('ch7.cv.x'));
    [['a', R.onA, C.gold], ['b', R.onB, C.cyan], ['all', R.all, C.red]].forEach(([k, v, col], i) => { const y = f.T + i * rh; c.globalAlpha = 0.85; c.fillStyle = col; c.fillRect(f.L, y + 26, f.X(v) - f.L, rh - 36); c.globalAlpha = 1; }); vline(c, f, 0.5, C.ink, [4, 4]);
    [['a', C.gold], ['b', C.cyan], ['all', C.red]].forEach(([k, col], i) => tag(c, t('ch7.cv.' + k), f.L + 6, f.T + i * rh + 13, 'left', col));
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7Q', 'c7V', 'c7K', 'c7L'], go); onRadio('c7S', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: two groups of couples ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; let R; const E = M.DATA.effects;
  function sync() {
    const k = radio('c9T'), b = num('c9B'); R = M.effect({ d: num('c9D'), bad: b }); put('#c9Do', fmt(R.P.d, 2)); put('#c9Bo', pct(b, 0)); put('#c9Beats', pct(R.beats, 0)); put('#c9Over', pct(R.overlap, 0)); put('#c9Before', fmt(b * 100)); put('#c9After', fmt(R.after * 100));
    putHTML('#c9Say', t('ch9.say.' + k, { beats: pct(R.beats, 0), before: fmt(b * 100), after: fmt(R.after * 100), d: fmt(R.P.d, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [46, 14, 34, 14], -3.2, 4.4, 0, 0.42), xs = []; for (let x = -3.2; x <= 4.4001; x += 0.05) xs.push(x); const cut = M.PhiInv(R.P.bad), sh = (d, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(f.X(-3.2), f.B); xs.filter(x => x <= cut).forEach(x => c.lineTo(f.X(x), f.Y(M.pdf(x - d)))); c.lineTo(f.X(cut), f.Y(M.pdf(cut - d))); c.lineTo(f.X(cut), f.B); c.closePath(); c.fill(); };
    sh(0, 'rgba(163,170,184,.22)'); sh(R.P.d, 'rgba(122,214,160,.30)'); c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke(); curve(c, f, xs, x => x, x => M.pdf(x), C.mute, 2.4); curve(c, f, xs, x => x, x => M.pdf(x - R.P.d), C.green, 2.6); vline(c, f, cut, C.gold, [5, 4]);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.lo'), f.L, f.B + 17); c.textAlign = 'right'; c.fillText(t('ch9.cv.hi'), f.R, f.B + 17); key(c, f, [[C.mute, t('ch9.cv.ctl')], [C.green, t('ch9.cv.prog')], [C.gold, t('ch9.cv.cut')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9D'], () => { $('input[name="c9T"][value="own"]').checked = true; go(); }); onIn(['c9B'], go); onRadio('c9T', () => { const k = radio('c9T'); if (E[k] != null) setv('c9D', E[k]); go(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
