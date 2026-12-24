/* How the pyramids were built: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PyramidModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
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
const chip = (c, x, y, s, col, align) => { c.font = FONT; c.textAlign = align || 'left'; const w = c.measureText(s).width, l = c.textAlign === 'right' ? x - w : c.textAlign === 'center' ? x - w / 2 : x; c.fillStyle = 'rgba(15,18,25,.85)'; c.fillRect(l - 4, y - 9, w + 8, 18); c.fillStyle = col; c.fillText(s, x, y); };

/* ───────── ch5: a sledge on sand ───────── */
(() => {
  const cv = $('#c5Cv'), COL = { iso: C.gold, iran: C.cyan, nem: C.violet }; let D = null, dry = null, sand = 'iso', w = 0;
  function sync() {
    sand = radio('c5s'); w = num('c5W') / 100; const T = Math.pow(10, num('c5T')), slope = num('c5A'), pull = num('c5P'), m = M.mu(sand, w), past = w > M.wettest(sand) + 1e-9;
    D = { ...M.haul({ t: T, m, slope, pull }), m, past, slope }; dry = M.haul({ t: T, m: M.mu(sand, 0), slope, pull });
    put('#c5Wo', u('pct', fmt(w * 100, 1))); put('#c5To', u('t', fmt(T, T < 10 ? 1 : 0))); put('#c5Ao', u('deg', fmt(slope, 1))); put('#c5Po', u('nw', fmt(pull)));
    put('#c5M', fmt(m, 2)); put('#c5F', u('kn', fmt(D.force / 1000, 1))); put('#c5N', u('ppl', fmt(D.crew))); put('#c5D', u('ppl', fmt(dry.crew)));
    const cut = Math.round((1 - D.force / dry.force) * 100);
    putHTML('#c5Say', t('ch5.say.' + (past ? 'past' : w === 0 ? 'dry' : cut >= 1 ? 'less' : cut <= -1 ? 'more' : 'same'), { a: fmt(D.crew), b: fmt(dry.crew), c: fmt(Math.abs(cut)) }) + (slope > 0 ? ' ' + t('ch5.climb', { p: fmt(D.climb / D.force * 100) }) : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w: W, h } = fit(cv), cut = Math.round(h * 0.66), f = frame(W, cut, [40, 20, 40, 44], 0, 15, 0.2, 0.7);
    grid(c, f, [0, 5, 10, 15], [0.2, 0.3, 0.4, 0.5, 0.6, 0.7], v => v + '%', v => fmt(v, 1)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    for (const k of ['nem', 'iran', 'iso']) { c.globalAlpha = k === sand ? 1 : 0.35; const p = M.SAND[k].map(q => [q[0] * 100, q[1]]); curve(c, f, p, COL[k], k === sand ? 2.8 : 1.6); p.forEach(q => dot(c, f.X(q[0]), f.Y(q[1]), k === sand ? 3.5 : 2, COL[k])); c.globalAlpha = 1; }
    dot(c, f.X(Math.min(w, M.wettest(sand)) * 100), f.Y(D.m), 7, C.green);
    const y = cut + 22, n = D.crew, box = Math.min(46, 20 + Math.sqrt(Number($('#c5T').value) + 0.3) * 18), per = Math.max(1, Math.ceil(n / 60)), shown = Math.ceil(n / per), cols = Math.min(20, Math.max(1, Math.ceil(shown / 3))), gx = Math.min(12, (W - box - 60) / cols);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t(per === 1 ? 'ch5.cv.crew' : 'ch5.cv.crewn', { n: per }), 12, y - 6);
    c.fillStyle = '#8a7a58'; c.fillRect(14, y + 48 - box * 0.7, box, box * 0.7); c.fillStyle = '#6b5140'; c.fillRect(10, y + 48, box + 12, 5); c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.moveTo(box + 22, y + 46); c.lineTo(box + 34 + cols * gx, y + 34); c.stroke();
    for (let i = 0; i < shown; i++) dot(c, box + 40 + (i % cols) * gx, y + 20 + Math.floor(i / cols) * 14, 3.6, C.green);
  } });
  const go = () => { sync(); S.dirty = true; }, set = (a, b, s, p) => { setv('c5W', a); setv('c5T', b); setv('c5A', s); setv('c5P', p); go(); };
  onIn(['c5W', 'c5T', 'c5A', 'c5P'], go); onRadio('c5s', go); const best = () => { const p = M.SAND[radio('c5s')].reduce((a, b) => (b[1] < a[1] ? b : a)); return Math.round(p[0] * 200) / 2; };
  $('#c5X').addEventListener('click', () => { setv('c5W', 0); go(); }); $('#c5Y').addEventListener('click', () => { setv('c5W', best()); go(); }); $('#c5Z').addEventListener('click', () => set(best(), 1.79, 0, 800)); langHooks.push(sync); sync();
})();

/* ───────── ch6: four ramps, counted by volume ───────── */
(() => {
  const cv = $('#c6Cv'), KEYS = ['straight', 'wrapped', 'inside', 'edge'], COL = { straight: C.gold, wrapped: C.cyan, inside: C.violet, edge: C.green }; let R = null, o = null, d = 'straight';
  const pc = x => u('pct', fmt(x * 100, x < 0.0005 ? 0 : x < 0.1 ? 1 : 0));
  function sync() {
    d = radio('c6d'); o = { h: num('c6H'), slope: num('c6A'), w: num('c6W'), lean: Number(radio('c6l')) }; R = M.ramps(o); const r = R[d], left = 1 - M.below(o.h);
    put('#c6Ho', u('m', fmt(o.h))); put('#c6Ao', u('deg', fmt(o.slope, 1))); put('#c6Wo', u('m', fmt(o.w)));
    put('#c6V', pc(r.share)); put('#c6N', u('m', fmt(Math.round(r.len / 10) * 10))); put('#c6T', fmt(r.turns)); put('#c6R', u('pct', fmt(left * 100, left < 0.1 ? 1 : 0)));
    putHTML('#c6Say', t('ch6.say.' + (d === 'inside' && o.h <= M.LOW ? 'insidelow' : d), { v: pc(r.share), n: fmt(r.turns), out: fmt(Math.round(r.out / 10) * 10), later: r.later ? fmt(Math.round(r.later / 1000) * 1000) : '' }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = Math.round(h * 0.56), r = R[d], H = M.HIGH, B = M.BASE, far = d === 'straight' || d === 'inside' ? Math.max(0, r.out) : 0, k = Math.min((w - 32) / (B + far), (top - 44) / H), x0 = 16 + (w - 32 - k * (B + far)) / 2 + B / 2 * k, yb = top - 12, X = x => x0 + x * k, Y = z => yb - z * k;
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.' + (far > 0 ? 'side' : 'front')), 12, 14);
    c.fillStyle = '#232a38'; c.beginPath(); c.moveTo(X(-B / 2), Y(0)); c.lineTo(X(0), Y(H)); c.lineTo(X(B / 2), Y(0)); c.fill(); const t2 = M.half(o.h); c.fillStyle = '#8a7a58'; c.beginPath(); c.moveTo(X(-B / 2), Y(0)); c.lineTo(X(-t2), Y(o.h)); c.lineTo(X(t2), Y(o.h)); c.lineTo(X(B / 2), Y(0)); c.fill();
    const col = COL[d]; c.fillStyle = col; c.strokeStyle = col; c.lineWidth = d === 'inside' ? 1.6 : 2.6;
    if (far > 0) { const z = d === 'inside' ? Math.min(o.h, M.LOW) : o.h; c.globalAlpha = 0.75; c.beginPath(); c.moveTo(X(M.half(z)), Y(z)); c.lineTo(X(B / 2), Y(0)); c.lineTo(X(B / 2 + far), Y(0)); c.fill(); c.globalAlpha = 1; }
    if (r.path) { let on = false; c.save(); if (d === 'inside') c.setLineDash([5, 4]); c.beginPath(); for (const [a, z, turn] of r.path) { if (turn % 4 !== 0) { on = false; continue; } const s = d === 'inside' ? 0.86 : 1; on ? c.lineTo(X(a * s), Y(z)) : c.moveTo(X(a * s), Y(z)); on = true; } c.stroke(); c.restore(); }
    c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(8, yb + 0.5); c.lineTo(w - 8, yb + 0.5); c.stroke();
    const y1 = top + 24, rh = (h - y1 - 4) / 4, lab = Math.max(...KEYS.map(q => c.measureText(t('ch6.d.' + q)).width)) + 22, most = Math.max(1, ...KEYS.map(q => R[q].share)), full = w - lab - 62;
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.bars'), 12, top + 9);
    KEYS.forEach((q, i) => { const y = y1 + rh * (i + 0.5); c.fillStyle = q === d ? C.ink : C.mute; c.textAlign = 'left'; c.fillText(t('ch6.d.' + q), 12, y); const L = full * R[q].share / most; c.globalAlpha = q === d ? 1 : 0.5; c.fillStyle = COL[q]; c.fillRect(lab, y - rh * 0.27, Math.max(2, L), rh * 0.54); c.globalAlpha = 1; c.fillStyle = q === d ? C.ink : C.mute; c.fillText(pc(R[q].share), lab + L + 8, y); });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6H', 'c6A', 'c6W'], go); onRadio('c6d', go); onRadio('c6l', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: one working day at the foot of the ramp ───────── */
(() => {
  const cv = $('#c7Cv'); let seed = 1, D = null, o = null;
  function sync() {
    o = { years: num('c7Y'), days: num('c7D'), hours: num('c7H'), gap: num('c7G'), lanes: Number(radio('c7l')), seed }; D = M.traffic(o);
    put('#c7Yo', u('yr', fmt(o.years))); put('#c7Do', u('day', fmt(o.days))); put('#c7Ho', u('hr', fmt(o.hours))); put('#c7Go', u('min', fmt(o.gap, 1)));
    put('#c7E', D.every < 1 ? u('sec', fmt(D.every * 60)) : u('min', fmt(D.every, 1))); put('#c7N', fmt(D.perDay)); put('#c7B', u('pct', fmt(D.busy * 100))); put('#c7F', u('yr', fmt(D.full, 1)));
    putHTML('#c7Say', t('ch7.say.' + (D.busy >= 1 ? 'late' : D.busy > 0.85 ? 'tight' : 'easy'), { w: D.wait < 1 ? u('sec', fmt(D.wait * 60)) : u('min', fmt(D.wait, D.wait < 10 ? 1 : 0)), q: fmt(D.most), y: fmt(D.full, 1), b: fmt(D.busy * 100), p: fmt(o.years) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), top = Math.max(5, D.most * 1.1), f = frame(w, h, [32, 20, 44, 48], 0, o.hours, 0, top), xs = []; for (let i = 0; i <= o.hours; i += 2) xs.push(i);
    grid(c, f, xs, ticks(top, 4).filter(v => Number.isInteger(v)), v => fmt(v), v => fmt(v)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    c.save(); c.beginPath(); c.moveTo(f.L, f.B); D.day.forEach(([m, q]) => c.lineTo(f.X(m / 60), f.Y(q))); c.lineTo(f.R, f.B); c.closePath(); c.fillStyle = D.busy >= 1 ? 'rgba(240,122,109,.35)' : 'rgba(99,199,230,.3)'; c.fill(); c.restore(); curve(c, f, D.day.map(([m, q]) => [m / 60, q]), D.busy >= 1 ? C.red : C.cyan, 2);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7Y', 'c7D', 'c7H', 'c7G'], go); onRadio('c7l', go); $('#c7New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch8: finding north, and carrying a level round the base ───────── */
(() => {
  const cv = $('#c8Cv'), MARK = ['khufu', 'khafre', 'red', 'bent', 'meidum', 'menkaure']; let seed = 1, D = null, bias = 0; const sg = x => (x > 0.049 ? '+' : '') + fmt(x, 1);
  function sync() {
    bias = num('c8B'); const o = { mm: num('c8M'), L: num('c8L'), n: num('c8N'), bias, seed }, V = M.level({ step: num('c8S'), mm: num('c8E') }); D = { ...M.north(o), n: o.n };
    put('#c8Mo', u('mm', fmt(o.mm))); put('#c8Lo', u('m', fmt(o.L))); put('#c8No', u('times', fmt(o.n))); put('#c8Bo', u('am', sg(bias))); put('#c8So', u('m', fmt(num('c8S')))); put('#c8Eo', u('mm', fmt(num('c8E'), 1)));
    put('#c8A', u('am', sg(D.mean))); put('#c8R', '± ' + u('am', fmt(D.rand, 1))); put('#c8O', u('cm', fmt(M.sideways(Math.abs(D.mean)) * 100))); put('#c8V', '± ' + u('cm', fmt(V.err / 10, 1)));
    putHTML('#c8Say', t('ch8.say.' + (Math.abs(bias) > 1.5 * D.rand ? 'bias' : D.rand > 1.5 * Math.abs(bias) ? 'rand' : 'both'), { r: fmt(D.rand, 1), b: fmt(Math.abs(bias), 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [18, 18, 44, 18], -30, 30, 0, 1); grid(c, f, [-30, -20, -10, 0, 10, 20, 30], [], v => fmt(v), String); c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch8.cv.x'), f.R, f.B + 31);
    const rh = Math.min(20, (f.B - f.T) * 0.62 / 6); MARK.forEach((k, i) => { const x = f.X(M.SURVEY[k]), y = f.T + 8 + i * rh; dot(c, x, y, 4.5, C.violet); c.fillStyle = C.mute; const left = k === 'menkaure'; c.textAlign = left ? 'right' : 'left'; c.fillText(t('ch8.cv.' + k), x + (left ? -9 : 9), y); });
    const y = f.B - (f.B - f.T) * 0.13; c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, y - 24); c.lineTo(f.R, y - 24); c.stroke(); c.globalAlpha = 0.55; D.shots.forEach((s, i) => { if (Math.abs(s) <= 30) dot(c, f.X(s), y + ((i * 7) % 5 - 2) * 3, 2.6, C.cyan); }); c.globalAlpha = 1;
    const a = f.X(M.clamp(D.mean - D.rand, -30, 30)), b = f.X(M.clamp(D.mean + D.rand, -30, 30)); c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.stroke(); if (Math.abs(D.mean) <= 30) dot(c, f.X(D.mean), y, 6, C.gold);
  } });
  const go = () => { sync(); S.dirty = true; }, set = b => { setv('c8B', b); go(); }; onIn(['c8M', 'c8L', 'c8N', 'c8B', 'c8S', 'c8E'], go);
  $('#c8X').addEventListener('click', () => set(-5.9)); $('#c8Y').addEventListener('click', () => set(5.9)); $('#c8Z').addEventListener('click', () => set(0)); $('#c8New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch10: how many people, as a range ───────── */
(() => {
  const cv = $('#c10Cv'), MARK = [['lehner', 5000, 5000], ['smil', 7000, 7000], ['many', 20000, 30000], ['hawass', 36000, 36000], ['herod', 100000, 100000]]; let P = null, Q = null, o = null, un = 0; const K = x => fmt(Math.round(x / 100) * 100);
  function sync() {
    o = { years: num('c10Y'), days: num('c10D'), kj: num('c10K'), help: num('c10H'), sand: radio('c10s') }; un = num('c10U') / 100; P = M.people(o); Q = M.spread(o, un);
    put('#c10Yo', u('yr', fmt(o.years))); put('#c10Do', u('day', fmt(o.days))); put('#c10Ko', u('kj', fmt(o.kj))); put('#c10Ho', fmt(o.help, 2)); put('#c10Uo', '×÷ ' + fmt(1 + un, 2));
    put('#c10R', un ? K(Q.lo) + '–' + K(Q.hi) : K(P.all)); put('#c10S', K(P.site)); put('#c10P', [P.haulers, P.cutters, P.setters].map(K).join(' / ')); put('#c10W', K(Q.best) + '–' + K(Q.worst));
    putHTML('#c10Say', t('ch10.say.' + (un === 0 ? 'point' : Q.hi / Q.lo < 1.5 ? 'narrow' : 'range'), { a: K(Q.lo), b: K(Q.hi), f: fmt(Q.hi / Q.lo, 1), h: fmt(P.haulers / P.site * 100) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), lx = Math.log10, f = frame(w, h, [22, 18, 44, 18], 3, 5.7, 0, 1), mid = f.T + (f.B - f.T) * 0.5; grid(c, f, [3, 4, 5], [], v => fmt(Math.pow(10, v)), String); c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.moveTo(f.L, mid); c.lineTo(f.R, mid); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch10.cv.x'), f.R, f.B + 31); c.textAlign = 'left'; c.fillText(t('ch10.cv.pub'), f.L, 11); c.fillText(t('ch10.cv.mine'), f.L, mid + 12);
    const rh = (mid - f.T - 6) / 5; MARK.forEach(([k, a, b], i) => { const y = f.T + 6 + rh * (i + 0.5), xa = f.X(lx(a)), xb = f.X(lx(b)), l = t('ch10.cv.' + k); c.fillStyle = C.violet; if (b > a) c.fillRect(xa, y - 4, xb - xa, 8); else dot(c, xa, y, 4.5, C.violet); c.fillStyle = C.mute; const tw = c.measureText(l).width; if (xb + 10 + tw < w - 6) { c.textAlign = 'left'; c.fillText(l, xb + 10, y); } else { c.textAlign = 'right'; c.fillText(l, xa - 10, y); } });
    const n = 60, bins = Array(n).fill(0); for (const v of Q.v) { const i = Math.floor((lx(v) - 3) / 2.7 * n); if (i >= 0 && i < n) bins[i]++; } const most = Math.max(...bins), room = f.B - mid - 26, bw = (f.R - f.L) / n;
    if (un) bins.forEach((v, i) => { const x = 3 + (i + 0.5) / n * 2.7, inn = x >= lx(Q.lo) && x <= lx(Q.hi); c.fillStyle = inn ? C.gold : 'rgba(233,185,73,.35)'; c.fillRect(f.L + i * bw, f.B - room * v / most, Math.max(1, bw - 1), room * v / most); }); else { c.fillStyle = C.gold; c.fillRect(f.X(lx(P.all)) - 1.5, f.B - room, 3, room); }
  } });
  const go = () => { sync(); S.dirty = true; }, set = (y, d, k, hlp, s) => { setv('c10Y', y); setv('c10D', d); setv('c10K', k); setv('c10H', hlp); document.querySelector(`input[name="c10s"][value="${s}"]`).checked = true; go(); };
  onIn(['c10Y', 'c10D', 'c10K', 'c10H', 'c10U'], go); onRadio('c10s', go); $('#c10X').addEventListener('click', () => { setv('c10U', 40); set(20, 300, 450, 1, 'wet'); }); $('#c10Z').addEventListener('click', () => set(20, 365, 1300, 0, 'wet')); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
