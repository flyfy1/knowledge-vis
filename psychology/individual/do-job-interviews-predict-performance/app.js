/* Do job interviews predict performance: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.InterviewModels;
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

const nice = v => (v <= 1 ? 0.25 : v <= 2.5 ? 0.5 : v <= 6 ? 1 : v <= 12 ? 2 : v <= 30 ? 5 : v <= 60 ? 10 : v <= 120 ? 20 : v <= 300 ? 50 : v <= 700 ? 100 : v <= 1500 ? 200 : 500);
const ticks = (hi, max) => { let s = nice(hi); while (hi / s > (max || 6)) s *= 2; const o = []; for (let v = 0; v <= hi + 1e-9; v += s) o.push(v); return o; };
const tick = v => fmt(v, Number.isInteger(+v.toFixed(6)) ? 0 : Number.isInteger(+(v * 2).toFixed(6)) ? 1 : 2);
const vline = (c, f, x, col, dash) => { if (x > f.x1) return; c.strokeStyle = col; c.lineWidth = 2; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
const sgn = (x, d) => { const s = fmt(x, d); return (Number(s.replace(/,/g, '')) > 0 ? '+' : '') + s.replace('-', '\u2212'); };
const disc = (c, x, y, r, col, ring) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill(); if (ring) { c.strokeStyle = ring; c.lineWidth = 2; c.stroke(); } };

const two = x => fmt(x, 2);
const track = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };

/* ───────── ch4: which questions ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return; let R;
  function sync() {
    const P = { n: num('c4N'), j: num('c4J'), h: num('c4H'), same: $('#c4Q').checked, scale: $('#c4S').checked }; R = M.asked(P); put('#c4No', String(P.n)); put('#c4Jo', pct(P.j, 0)); put('#c4Ho', pct(P.h, 0));
    put('#c4Acc', two(R.acc)); put('#c4Right', pct(R.right, 0)); put('#c4Cap', two(R.cap)); put('#c4Next', '+' + fmt(R.next, 3));
    const k = R.cap - R.acc < 0.08 ? 'cap' : P.same && P.scale ? 'full' : 'loose'; putHTML('#c4Say', t('ch4.say.' + k, { acc: two(R.acc), full: two(R.full), cap: two(R.cap), n: P.n }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [64, 18, 46, 46], 1, 20, 0, 1), xs = Array.from({ length: 20 }, (_, i) => i + 1); grid(c, f, [1, 5, 10, 15, 20], [0, 0.2, 0.4, 0.6, 0.8, 1], tick, v => fmt(v, 1)); axes(c, f, t('ch4.cv.x'));
    c.strokeStyle = C.red; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(R.cap)); c.lineTo(f.R, f.Y(R.cap)); c.stroke(); c.setLineDash([]);
    curve(c, f, xs, i => i, i => R.best(i), C.cyan, 2.2); curve(c, f, xs, i => i, i => R.curve(i), C.gold, 2.6); disc(c, f.X(R.P.n), f.Y(R.acc), 6, C.gold, C.ink);
    key(c, f, [[C.gold, t('ch4.cv.now')], [C.cyan, t('ch4.cv.full')], [C.red, t('ch4.cv.cap')]]); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), 12, 50);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4N', 'c4J', 'c4H'], go); ['c4Q', 'c4S'].forEach(i => document.getElementById(i).addEventListener('change', go)); langHooks.push(sync); sync();
})();

/* ───────── ch6: only the hired are seen ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; let R;
  function sync() {
    const mode = radio('c6M'), P = { mode, sr: num('c6S'), q: num('c6Q'), U: num('c6U') }; R = M.hired(P); $('#c6Q').disabled = mode === 'direct'; put('#c6So', pct(P.sr, 0)); put('#c6Qo', mode === 'direct' ? '–' : two(P.q)); put('#c6Uo', '×' + two(P.U));
    put('#c6True', two(R.P.r)); put('#c6Seen', two(R.seen)); put('#c6Own', two(R.own)); put('#c6Lent', two(R.lent));
    const d = R.lent - R.P.r, k = P.sr >= 1 ? 'all' : Math.abs(d) < 0.02 ? 'hit' : d > 0 ? 'over' : 'under'; putHTML('#c6Say', t('ch6.say.' + k, { seen: two(R.seen), lent: two(R.lent), left: pct(R.ux, 0), U: two(P.U), need: two(1 / R.ux) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [64, 10, 46, 12], 0, 10, -2.2, 2.2), W = (f.R - f.L) / 10;
    c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke(); c.setLineDash([]);
    R.cols.forEach((q, i) => { const x = f.X(i) + W * 0.12, ww = W * 0.76, y = f.Y(q.hi), hh = f.Y(q.lo) - y; track(c, x, y, ww, hh, 'rgba(99,199,230,.16)'); track(c, x, y + hh * (1 - q.hired), ww, hh * q.hired, 'rgba(233,185,73,.75)'); c.strokeStyle = C.ink; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, f.Y(q.mean)); c.lineTo(x + ww, f.Y(q.mean)); c.stroke(); });
    c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.lo'), f.L, f.B + 14); c.textAlign = 'right'; c.fillText(t('ch6.cv.hi'), f.R, f.B + 14); c.textAlign = 'center'; c.fillText(t('ch6.cv.x'), (f.L + f.R) / 2, f.B + 32); key(c, f, [[C.gold, t('ch6.cv.hired')], [C.ink, t('ch6.cv.mean')]]); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.y'), 12, 50);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6S', 'c6Q', 'c6U'], go); onRadio('c6M', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: one room or several ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; let R;
  function sync() {
    const P = { k: num('c7K'), t: num('c7T'), c: num('c7C'), goal: num('c7G') }; R = M.rooms(P); put('#c7Ko', String(P.k)); put('#c7To', pct(P.t, 0)); put('#c7Co', pct(R.c, 0)); put('#c7Go', two(P.goal));
    const p = R.panel(P.k), a = R.apart(P.k), needed = v => (v === Infinity ? t('ch7.never') : String(v)); put('#c7Agree', `${two(R.agreeP)} / ${two(R.agreeS)}`); put('#c7Panel', two(p)); put('#c7Apart', two(a)); put('#c7Need', needed(R.need)); put('#c7NeedP', needed(R.needP));
    const k = P.k === 1 ? 'one' : a - p < 0.005 ? 'same' : 'gap'; putHTML('#c7Say', t('ch7.say.' + k, { k: P.k, panel: two(p), apart: two(a), cap: two(R.cap), ap: two(R.agreeP), as: two(R.agreeS) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [64, 18, 46, 46], 1, 8, 0.4, 1), xs = [1, 2, 3, 4, 5, 6, 7, 8]; grid(c, f, xs, [0.4, 0.6, 0.8, 1], tick, v => fmt(v, 1)); axes(c, f, t('ch7.cv.x'));
    c.strokeStyle = C.gold; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(R.P.goal)); c.lineTo(f.R, f.Y(R.P.goal)); c.stroke(); c.setLineDash([]);
    curve(c, f, xs, i => i, i => R.panel(i), C.red, 2.6); curve(c, f, xs, i => i, i => R.apart(i), C.green, 2.6); disc(c, f.X(R.P.k), f.Y(R.panel(R.P.k)), 6, C.red, C.ink); disc(c, f.X(R.P.k), f.Y(R.apart(R.P.k)), 6, C.green, C.ink);
    key(c, f, [[C.green, t('ch7.cv.apart')], [C.red, t('ch7.cv.panel')], [C.gold, t('ch7.cv.goal')]]); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), 12, 50);
  } });
  onIn(['c7K', 'c7T', 'c7C', 'c7G'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch8: a small gap, several rounds ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; let R; const many = v => fmt(v, v < 1 ? 2 : v < 10 ? 1 : 0), times = v => fmt(v, v < 10 ? 2 : 0);
  function sync() {
    const P = { b: num('c8B'), s: num('c8S'), n: num('c8N') }; R = M.rounds(P); put('#c8Bo', two(P.b)); put('#c8So', pct(P.s, 0)); put('#c8No', String(P.n));
    const few = R.a[P.n] < 1, A = few ? R.a[P.n] * 1000 : R.a[P.n], B = few ? R.b[P.n] * 1000 : R.b[P.n], per = few ? t('ch8.permil') : t('ch8.perk'); put('#c8Share', pct(R.share, 1)); put('#c8A', many(A) + ' ' + per); put('#c8B2', many(B) + ' ' + per); put('#c8Ratio', times(R.ratio));
    putHTML('#c8Say', t('ch8.say.' + (P.b ? 'gap' : 'none'), { share: pct(R.share, 1), ratio: times(R.ratio), one: two(R.one), n: P.n }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = R.P.n, top = 34, H = (h - top - 8) / (n + 1), mid = w / 2, W = mid - 14, Y = i => top + i * H; key(c, { R: w - 26 }, [[C.cyan, t('ch8.cv.a')], [C.gold, t('ch8.cv.b')]]);
    // bar length on a square-root scale, so that the last rounds stay visible
    for (let i = 0; i <= n; i++) { const la = W * Math.sqrt(R.a[i] / 1000), lb = W * Math.sqrt(R.b[i] / 1000), bh = Math.min(26, H - 22), y = Y(i) + 16; track(c, mid - 2 - la, y, la, bh, 'rgba(99,199,230,.8)'); track(c, mid + 2, y, lb, bh, 'rgba(233,185,73,.85)'); c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(i ? t('ch8.cv.round', { i }) : t('ch8.cv.start'), mid, Y(i) + 7); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(tiny(R.a[i]), 12, Y(i) + 7); c.textAlign = 'right'; c.fillText(tiny(R.b[i]), w - 12, Y(i) + 7); }
  } });
  const tiny = v => v < 0.0005 ? '<0.001' : fmt(v, v < 0.1 ? 3 : v < 1 ? 2 : v < 10 ? 1 : 0);
  onIn(['c8B', 'c8S', 'c8N'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: your weights against a rule ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return; let R, F, seed = 1;
  function sync() {
    const P = { w: [num('c9A'), num('c9B'), num('c9C')], whim: num('c9W'), n: num('c9N') }; R = M.rule(P, seed); F = M.field(P, seed); put('#c9Ao', String(P.w[0])); put('#c9Bo', String(P.w[1])); put('#c9Co', String(P.w[2])); put('#c9Wo', pct(P.whim, 0)); put('#c9No', String(P.n));
    put('#c9You', two(R.you)); put('#c9Equal', two(R.equal)); put('#c9Fit', two(R.fitted)); put('#c9Mean', two(R.mean));
    const top = Math.max(R.equal, R.fitted), k = P.w.every(v => !v) ? 'empty' : R.you > top - 0.005 ? 'win' : R.steady > top - 0.005 ? 'whim' : 'lose'; putHTML('#c9Say', t('ch9.say.' + k, { you: two(R.you), steady: two(R.steady), equal: two(R.equal), fit: two(R.fitted), best: two(R.best) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), rows = [['you', C.gold], ['equal', C.cyan], ['fitted', C.green]], L = 16, step = (w - 32) / 29, H = (h - 40) / 3;
    rows.forEach(([k, col], j) => { const y = 14 + j * H; c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch9.cv.' + k), L - 4, y); const top = F[k].slice(15).filter(Boolean).length, all = F[k].filter(Boolean).length; c.textAlign = 'right'; c.fillStyle = col; c.fillText(t('ch9.cv.hit', { a: top, b: all }), w - L + 4, y); F[k].forEach((on, i) => disc(c, L + i * step, y + H * 0.45, on ? Math.min(5.5, step * 0.48) : Math.min(3, step * 0.3), on ? col : C.dimfill)); });
    c.strokeStyle = C.mute; c.setLineDash([3, 4]); c.lineWidth = 1; for (let j = 0; j < 3; j++) { const y = 14 + j * H + H * 0.45; c.beginPath(); c.moveTo(L + 14.5 * step, y - 12); c.lineTo(L + 14.5 * step, y + 12); c.stroke(); } c.setLineDash([]);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.lo'), L - 4, h - 12); c.textAlign = 'right'; c.fillText(t('ch9.cv.hi'), w - L + 4, h - 12);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9A', 'c9B', 'c9C', 'c9W', 'c9N'], go); $('#c9New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
