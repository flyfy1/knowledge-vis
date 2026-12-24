/* How sewage treatment and septic tanks work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.WasteModels;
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

const say = (sel, key, vars) => putHTML(sel, t(key, vars));
const text = (c, s, x, y, col, al) => { c.fillStyle = col || C.mute; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const bind = (S, sync, ids, names) => { const f = () => { sync(); S.dirty = true; }; onIn(ids, f); (names || []).forEach(n => onRadio(n, f)); langHooks.push(sync); sync(); };
const hline = (c, f, y, col, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = 1.6; c.setLineDash(dash || [6, 5]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.restore(); };
const trim = v => String(Number(v.toPrecision(4)));
const pct = (x, d = 0) => u('pct', fmt(x * 100, d));
const fill = (c, f, pts, y0, col) => { if (pts.length < 2) return; c.fillStyle = col; c.beginPath(); c.moveTo(f.X(pts[0][0]), f.Y(y0)); pts.forEach(p => c.lineTo(f.X(p[0]), f.Y(p[1]))); c.lineTo(f.X(pts[pts.length - 1][0]), f.Y(y0)); c.fill(); };

/* ───────── ch2: a sloping sewer ───────── */
(() => {
  const cv = $('#c2Cv'), now = () => ({ D: num('c2D') / 1000, S: num('c2S') / 100, Q: Math.pow(10, num('c2Q')) / 1000 });
  function sync() {
    const p = now(), r = M.sewer(p); put('#c2Do', u('mm', num('c2D'))); put('#c2So', u('pct', fmt(num('c2S'), 2))); put('#c2Qo', u('ls', fmt(p.Q * 1000, p.Q < 0.01 ? 1 : 0)));
    put('#c2rh', pct(r.r)); put('#c2rv', u('ms', fmt(r.v, 2))); put('#c2rn', r.full ? '–' : u('pct', fmt(r.need * 100, 2))); put('#c2rq', u('ls', fmt(r.most * 1000, 0))); say('#c2Say', 'ch2.say.' + (r.full ? 'full' : r.clean ? 'ok' : 'slow'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = now(), r = M.sewer(p), max = 64, R = 18 + (max - 18) * (p.D - 0.15) / 0.45, x = w / 2, y = 20 + max;
    c.save(); c.beginPath(); c.arc(x, y, R, 0, 7); c.fillStyle = '#1a1f2b'; c.fill(); c.clip(); c.fillStyle = 'rgba(99,199,230,.6)'; c.fillRect(x - R, y + R - 2 * R * r.r, 2 * R, 2 * R * r.r); c.restore();
    c.strokeStyle = r.full ? C.red : C.mute; c.lineWidth = 4; c.beginPath(); c.arc(x, y, R + 2, 0, 7); c.stroke();
    const top = Math.max(1, Math.ceil(M.speed(p.D, p.S, 0.81) * 1.5 * 4) / 4), f = frame(w, h, [y + max + 40, 16, 44, 44], 0, 100, 0, top), pts = []; for (let i = 1; i <= 100; i++) pts.push([i, M.speed(p.D, p.S, i / 100)]);
    grid(c, f, [0, 25, 50, 75, 100], ticks(top, 4), String, v => trim(v)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y')); curve(c, f, [[0, 0], ...pts], C.cyan, 3); hline(c, f, M.CLEAN, C.gold); dot(c, f.X(r.r * 100), f.Y(r.v), 6, r.full ? C.red : r.clean ? C.green : C.gold); legend(c, f, [[C.cyan, t('ch2.cv.v')], [C.gold, t('ch2.cv.clean')]]);
  } });
  bind(S, sync, ['c2D', 'c2S', 'c2Q']);
})();

/* ───────── ch3: a storm in a combined sewer ───────── */
(() => {
  const cv = $('#c3Cv'); let R = null, vol = 0; const m3 = v => u('m3', fmt(v < 0.5 ? 0 : v < 100 ? v : Math.round(v / 10) * 10));
  function sync() {
    const o = { rain: num('c3R'), hours: num('c3H'), keep: num('c3K') / 100 }; vol = num('c3V'); R = M.storm({ ...o, vol }); put('#c3Ro', u('mm', o.rain)); put('#c3Ho', u('hour', o.hours)); put('#c3Ko', u('pct', num('c3K'))); put('#c3Vo', u('m3', fmt(vol)));
    put('#c3rr', m3(R.total)); put('#c3rs', m3(R.spill)); put('#c3rd', m3(R.sewage)); put('#c3rn', u('m3', fmt(Math.ceil(M.storageFor(o) / 10) * 10))); say('#c3Say', 'ch3.say.' + (R.spill < 1 ? 'none' : R.spill < R.total / 2 ? 'some' : 'much'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), half = (h - 116) / 2, pts = R.out.filter((_, i) => i % 3 === 0), xs = ticks(R.end, 4).filter(x => x <= R.end), top = Math.max(0.25, Math.max(...pts.map(p => p.q)) * 1.75);
    const f = frame(w, 28 + half, [28, 12, 0, 48], 0, R.end, 0, top); grid(c, f, [], ticks(top, 3).filter(v => v <= top), String, v => trim(v)); axes(c, f, '', t('ch3.cv.q'));
    const seg = pts.filter(p => p.over > 1e-9); fill(c, f, seg.map(p => [p.h, p.q]), R.cap, 'rgba(240,122,109,.45)'); curve(c, f, pts.map(p => [p.h, p.q]), C.cyan, 2.6); hline(c, f, R.cap, C.gold); legend(c, f, [[C.cyan, t('ch3.cv.in')], [C.gold, t('ch3.cv.cap')], [C.red, t('ch3.cv.over')]]);
    const y0 = 28 + half + 44, hi = Math.max(500, vol, R.spill) * 1.5, g = frame(w, y0 + half, [y0, 12, 0, 48], 0, R.end, 0, hi); grid(c, g, xs, ticks(hi, 3).filter(v => v <= hi), String, v => fmt(v)); axes(c, g, t('ch3.cv.x'), t('ch3.cv.w'));
    let sum = 0; const s = R.out.map(p => { sum += p.over * 60; return [p.h, sum]; }).filter((_, i) => i % 3 === 0); curve(c, g, s, C.red, 2.6); if (vol) curve(c, g, pts.map(p => [p.h, p.V]), C.green, 2.6); legend(c, g, vol ? [[C.red, t('ch3.cv.sum')], [C.green, t('ch3.cv.tank')]] : [[C.red, t('ch3.cv.sum')]]);
  } });
  bind(S, sync, ['c3R', 'c3H', 'c3K', 'c3V']);
})();

/* ───────── ch5: a tank of bacteria ───────── */
(() => {
  const cv = $('#c5Cv'); let R = null;
  function sync() {
    const o = { hrt: num('c5H'), back: num('c5B') / 100 }, T = num('c5T'); R = M.tank(o); const nit = R.th >= M.nitroAge(T), out = R.end.out || R.end.S > 0.75 * M.SETTLED;
    put('#c5Ho', u('hour', o.hrt)); put('#c5Bo', u('pct', fmt(o.back * 100, 1))); put('#c5To', u('c', T)); put('#c5ra', u('day', fmt(R.th, R.th < 10 ? 1 : 0))); put('#c5rs', u('mgl', fmt(R.S, R.S < 10 ? 1 : 0))); put('#c5rx', u('mgl', fmt(R.X < 100 ? R.X : Math.round(R.X / 10) * 10))); put('#c5rn', t('ch5.nit.' + (nit ? 'yes' : 'no')));
    say('#c5Say', 'ch5.say.' + (out ? 'out' : R.S > M.LIMIT ? 'thin' : R.X > M.THICK ? 'thick' : nit ? 'nit' : 'ok'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), half = (h - 116) / 2, f = frame(w, 28 + half, [28, 12, 0, 48], 0, 40, 0, 380); grid(c, f, [], [0, 100, 200, 300], String, String); axes(c, f, '', t('ch5.cv.s')); curve(c, f, R.out.map(p => [p.d, p.S]), C.gold, 3); hline(c, f, M.LIMIT, C.red); legend(c, f, [[C.gold, t('ch5.cv.food')], [C.red, t('ch5.cv.lim')]]);
    const top = Math.max(1000, R.X * 1.4), y0 = 28 + half + 44, g = frame(w, y0 + half, [y0, 12, 0, 48], 0, 40, 0, top); grid(c, g, [0, 10, 20, 30, 40], ticks(top, 3).filter(v => v <= top), String, v => fmt(v)); axes(c, g, t('ch5.cv.x'), t('ch5.cv.b')); curve(c, g, R.out.map(p => [p.d, p.X]), C.green, 3); legend(c, g, [[C.green, t('ch5.cv.bug')]]);
  } });
  bind(S, sync, ['c5H', 'c5B', 'c5T']);
})();

/* ───────── ch7: oxygen in a river ───────── */
(() => {
  const cv = $('#c7Cv'), BOD = { raw: M.RAW, set: M.SETTLED, good: M.LIMIT }; let R = null;
  function sync() {
    const Q = Math.pow(10, num('c7Q')); R = M.river({ Q, bod: BOD[radio('c7k')], T: num('c7T'), k2: num('c7K') }); put('#c7Qo', u('m3s', fmt(Q, Q < 10 ? 1 : 0))); put('#c7To', u('c', num('c7T'))); put('#c7Ko', u('pd', fmt(num('c7K'), 2)));
    put('#c7rc', u('mgl', fmt(R.low.c, 1))); put('#c7rk', u('km', fmt(R.low.km, 0))); put('#c7rl', R.bare < 0.5 ? t('none') : u('km', fmt(R.bare, 0))); put('#c7rs', u('mgl', fmt(R.cs, 1))); say('#c7Say', 'ch7.say.' + (R.low.c < 0.05 ? 'none' : R.low.c < 3 ? 'bad' : R.low.c < 5 ? 'low' : 'good'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [28, 14, 44, 40], 0, 150, 0, 18); grid(c, f, [0, 50, 100, 150], [0, 5, 10, 15], String, String); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    fill(c, f, R.out.filter(p => p.km <= 150).map(p => [p.km, p.c]), 0, 'rgba(99,199,230,.14)'); hline(c, f, R.cs, C.green, [2, 4]); hline(c, f, 5, C.red); curve(c, f, R.out.map(p => [p.km, p.c]), C.cyan, 3); dot(c, f.X(Math.min(150, R.low.km)), f.Y(R.low.c), 6, C.gold); legend(c, f, [[C.cyan, t('ch7.cv.do')], [C.green, t('ch7.cv.sat')], [C.red, t('ch7.cv.five')]]);
  } });
  bind(S, sync, ['c7Q', 'c7T', 'c7K'], ['c7k']);
})();

/* ───────── ch9: a septic tank ───────── */
(() => {
  const cv = $('#c9Cv'); let R = null; const yr = y => y == null ? t('ch9.over') : u('year', fmt(y, 1));
  function sync() {
    const o = { vol: num('c9V'), people: num('c9P'), later: num('c9L'), every: num('c9E') }; R = M.septic(o); put('#c9Vo', u('m3', fmt(o.vol, 1))); put('#c9Po', u('person', o.people)); put('#c9Lo', u('lpy', o.later)); put('#c9Eo', o.every ? u('year', o.every) : t('ch9.never'));
    put('#c9rq', yr(R.quarter)); put('#c9rh', yr(R.half)); put('#c9rd', u('day', fmt(M.rest(o.vol, R.top * o.vol, o.people), 1))); put('#c9rt', pct(R.top)); say('#c9Say', 'ch9.say.' + (R.top <= 0.25 ? 'ok' : R.top <= 0.5 ? 'mid' : 'bad'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [28, 14, 44, 40], 0, 10, 0, 125); grid(c, f, [0, 2, 4, 6, 8, 10], [0, 25, 50, 75, 100], String, String); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y')); const p = R.out.map(q => [q.y, q.share * 100]); fill(c, f, p, 0, 'rgba(233,185,73,.16)'); hline(c, f, 25, C.green); hline(c, f, 50, C.red); curve(c, f, p, C.gold, 3); legend(c, f, [[C.gold, t('ch9.cv.s')], [C.green, t('ch9.cv.q')], [C.red, t('ch9.cv.h')]]);
  } });
  bind(S, sync, ['c9V', 'c9P', 'c9L', 'c9E']);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
