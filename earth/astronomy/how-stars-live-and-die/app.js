/* How stars live and die: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.StarModels;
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
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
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
const LG = Math.log10;
function logAxis(a, b) { const o = []; for (let k = Math.ceil(a); k <= Math.floor(b); k++) o.push(k); return o; }
/* star colours, rough on purpose: what the eye would call them */
const TINT = [[2600, [255, 150, 92]], [3800, [255, 188, 128]], [5200, [255, 226, 180]], [6200, [255, 246, 226]], [8000, [226, 234, 255]], [12000, [186, 208, 255]], [30000, [150, 182, 255]]];
function tint(T) {
  if (T <= TINT[0][0]) return `rgb(${TINT[0][1]})`;
  for (let i = 1; i < TINT.length; i++) if (T <= TINT[i][0]) { const a = TINT[i - 1], b = TINT[i], q = (T - a[0]) / (b[0] - a[0]); return `rgb(${a[1].map((v, k) => Math.round(v + (b[1][k] - v) * q))})`; }
  return `rgb(${TINT[TINT.length - 1][1]})`;
}
const sig = x => (x >= 100 ? fmt(Number(x.toPrecision(3)), 0) : x >= 10 ? fmt(x, 0) : x >= 1 ? fmt(x, 1) : x >= 0.1 ? fmt(x, 2) : fmt(x, 3));
/* a stretch of time given in millions of years, in the units each language counts with */
const r2 = x => fmt(Number(x.toPrecision(2)), Math.max(0, 1 - Math.floor(Math.log10(x))));
const age = myr => { if (!(myr > 0)) return u('small', 0); const zh = effLang() === 'zh', big = zh ? 100 : 1000, mid = zh ? 0.01 : 1; return myr >= big ? u('big', r2(myr / big)) : myr >= mid ? u('mid', r2(myr / mid)) : u('small', r2(myr * 1e6)); };

/* ───────── ch1: a cloud, gravity against gas pressure ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  let R = null;
  const read = () => ({ M: Number(Math.pow(10, num('c1M')).toPrecision(2)), T: num('c1T'), n: Math.pow(10, num('c1N')) });
  const END = 1.8;
  function sync() {
    const p = read(); R = M.cloud(p);
    put('#c1Mo', u('msun', sig(p.M))); put('#c1To', u('k', p.T)); put('#c1No', u('cm3', fmt(Number(p.n.toPrecision(2)), 0))); put('#c1So', age(num('c1S') * END * R.tff));
    put('#c1Mc', u('msun', sig(R.Mcrit))); put('#c1A', fmt(R.a * 100, 0) + '%'); put('#c1F', age(R.tff)); put('#c1E', R.collapses && R.tEnd != null ? age(R.tEnd) : t('never'));
    putHTML('#c1Say', t('ch1.say.' + (R.collapses ? 'fall' : 'fly'), { m: sig(p.M), mc: sig(R.Mcrit) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w > 560, s = num('c1S') * END, x = Math.min(4, R.at(s));
      const box = wide ? { x: 0, y: 0, w: w * 0.36, h } : { x: 0, y: 0, w, h: h * 0.4 };
      const cx = box.x + box.w / 2, cy = box.y + box.h / 2, r0 = Math.min(box.w, box.h) * 0.3;
      c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, r0, 0, 7); c.stroke(); c.setLineDash([]);
      const rr = Math.max(2.5, r0 * Math.min(1.6, x)), g = c.createRadialGradient(cx, cy, 0, cx, cy, rr), k = M.clamp(0.75 / Math.pow(x, 0.8), 0.18, 1);
      g.addColorStop(0, `rgba(240,150,110,${k})`); g.addColorStop(1, `rgba(150,100,150,${k * 0.45})`); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, rr, 0, 7); c.fill();
      const f = wide ? frame(w, h, [30, 16, 42, w * 0.36 + 44], 0, END, 0, 2) : frame(w, h, [h * 0.4 + 28, 14, 42, 40], 0, END, 0, 2);
      grid(c, f, [0, 0.5, 1, 1.5], [0, 0.5, 1, 1.5], v => fmt(v, 1), v => fmt(v, 1)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      curve(c, f, M.cloud(Object.assign(read(), { gas: false })).track, C.mute, 1.6, [5, 5]); curve(c, f, R.track, R.collapses ? C.gold : C.cyan, 2.8);
      dot(c, f.X(s), f.Y(Math.min(2, x)), 5.5, C.ink);
      legend(c, f, [[R.collapses ? C.gold : C.cyan, t('ch1.cv.gas')], [C.mute, t('ch1.cv.free')]]);
    }
  });
  onIn(['c1M', 'c1T', 'c1N', 'c1S'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch2: the furnace that looks after itself ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  let R = null; const SPAN = 25;
  const read = () => ({ mode: radio('c2m') || 'gas', nu: M.FUEL[radio('c2n') || 'pp'], f: num('c2F'), kick: num('c2K') / 100, span: SPAN });
  function sync() {
    const p = read(); R = M.core(p); const e = R.last, run = R.out === 'runaway';
    put('#c2Fo', fmt(p.f * 100, 0) + '%'); put('#c2Ko', (p.kick > 0 ? '+' : '') + fmt(p.kick * 100, 0) + '%');
    put('#c2T', run ? t('off') : fmt(e.T * 100, 0) + '%'); put('#c2R', fmt(e.R * 100, 0) + '%'); put('#c2L', run ? t('off') : fmt(e.L * 100, 0) + '%');
    const flat = p.f === 1 && p.kick === 0;
    const k = p.mode === 'gas' ? (p.f === 0 ? 'none' : flat ? 'rest' : 'heal') : run ? 'run' : flat ? 'edge' : e.T < 0.97 * (1 + p.kick) ? 'fade' : 'edge';
    put('#c2W', t('ch2.word.' + k)); putHTML('#c2Say', t('ch2.say.' + k, { r: fmt(e.R * 100, 0), t: fmt(e.T * 100, 0), at: run ? age(R.tOut) : '', dbl: age(M.TAU) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 42, 52], 0, SPAN, 0, 2);
      grid(c, f, [0, 5, 10, 15, 20, 25], [0, 0.5, 1, 1.5], v => fmt(v, 0), v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      const tr = k => R.track.map(q => [q.t, Math.min(9, q[k])]);
      curve(c, f, tr('L'), C.red, 2, [6, 4]); curve(c, f, tr('R'), C.cyan, 2.4); curve(c, f, tr('T'), C.gold, 2.8);
      legend(c, f, [[C.gold, t('ch2.cv.t')], [C.cyan, t('ch2.cv.r')], [C.red, t('ch2.cv.l')]]);
    }
  });
  onIn(['c2F', 'c2K'], () => { sync(); S.dirty = true; }); onRadio('c2m', () => { sync(); S.dirty = true; }); onRadio('c2n', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch4: a cluster ages on the H–R diagram ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  let hid = 0, shown = false, stars = [], line = [], key = '';
  const mode = () => radio('c4m') || 'watch', now = () => Math.pow(10, num('c4A'));
  function sync() {
    const a = now(), T = M.turnoff(a), hide = mode() === 'date', ta = hide ? M.MYSTERY[hid] : a, k = ta.toFixed(3) + (hide ? 'h' : '');
    if (k !== key) { stars = M.cluster(ta, 1200, hide ? 11 + hid : 7); key = k; } line = M.isochrone(a);
    put('#c4Ao', age(a)); put('#c4M', u('msun', sig(T.M))); put('#c4T', u('k', fmt(Number(T.T.toPrecision(2)), 0))); put('#c4L', u('lsun', sig(T.L)));
    put('#c4W', String(stars.filter(s => s.phase === 'wd').length));
    $('#c4New').hidden = $('#c4Show').hidden = !hide;
    const off = a / ta - 1, say = !hide ? (a < 100 ? 'young' : a < 2000 ? 'mid' : 'old') : shown ? (Math.abs(off) < 0.2 ? 'hit' : 'miss') : 'ask';
    putHTML('#c4Say', t('ch4.say.' + say, { m: sig(T.M), a: age(ta), g: age(a) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 42, 50], -LG(45000), -LG(2700), -5, 6), px = s => f.X(-LG(s.T)), py = s => f.Y(LG(s.L));
      const tx = w < 500 ? [30000, 10000, 5000, 3000] : [40000, 20000, 10000, 6000, 4000, 3000];
      grid(c, f, tx.map(v => -LG(v)), [-4, -2, 0, 2, 4], v => fmt(Number(Math.pow(10, -v).toPrecision(2)), 0), v => (v === 0 ? '1' : v > 0 ? fmt(Math.pow(10, v), 0) : fmt(Math.pow(10, v), -v)));
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip();
      for (const s of stars) { c.globalAlpha = 0.85; dot(c, px(s), py(s), s.phase === 'giant' ? 2.8 : s.phase === 'wd' ? 1.5 : 1.8, tint(s.T)); } c.globalAlpha = 1;
      c.strokeStyle = C.gold; c.lineWidth = 1.6; c.beginPath(); line.forEach((s, i) => (i ? c.lineTo(px(s), py(s)) : c.moveTo(px(s), py(s)))); c.stroke();
      const T = M.turnoff(now()); c.lineWidth = 2; c.beginPath(); c.arc(px(T), py(T), 8, 0, 7); c.stroke(); c.restore();
      c.fillStyle = C.gold; c.font = FONT; const lab = t('ch4.cv.to'), lw = c.measureText(lab).width, X = px(T), left = X - lw - 14 > f.L; c.textAlign = left ? 'right' : 'left'; c.fillText(lab, X + (left ? -13 : 13), py(T) - 12);
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4A'], () => { shown = false; go(); }); onRadio('c4m', () => { shown = false; go(); });
  $('#c4New').addEventListener('click', () => { hid = (hid + 1) % M.MYSTERY.length; shown = false; go(); }); $('#c4Show').addEventListener('click', () => { shown = true; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: a white dwarf, heavier and smaller ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  let W = null; const rel = () => (radio('c6r') || 'rel') === 'rel', sirius = { M: 1.018, R: 0.008098 * 695700 };
  function sync() {
    const m = num('c6M'); W = M.dwarfOf(m, rel());
    put('#c6Mo', u('msun', fmt(m, 2))); put('#c6R', W ? u('km', fmt(Number(W.R.toPrecision(3)), 0)) : t('none')); put('#c6E', W ? fmt(W.R * 1e3 / M.EARTH_R, 2) + ' ×' : t('none'));
    put('#c6D', W ? u('tcm', sig(W.rho / 1e9)) : t('none')); put('#c6V', W ? (rel() ? fmt(W.v * 100, 0) + '%' : fmt(W.x0 * 100, 0) + '%') : t('none'));
    putHTML('#c6Say', t('ch6.say.' + (!rel() ? 'nr' : !W ? 'gone' : m > 1.25 ? 'edge' : 'ok'), { r: W ? fmt(Number(W.R.toPrecision(3)), 0) : '' }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w > 560, m = num('c6M');
      const f = wide ? frame(w, h, [30, w * 0.36, 42, 56], 0, 1.8, 0, 20000) : frame(w, h, [30, 14, h * 0.42 + 36, 56], 0, 1.8, 0, 20000);
      grid(c, f, [0, 0.5, 1, 1.5], [0, 5000, 10000, 15000], v => fmt(v, 1), v => fmt(v, 0)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      const pts = r => M.dwarfs(r).map(q => [q.M, q.R]);
      c.strokeStyle = C.red; c.setLineDash([3, 4]); c.lineWidth = 1.2; c.beginPath(); c.moveTo(f.X(M.MCH), f.T + 40); c.lineTo(f.X(M.MCH), f.B); c.stroke(); c.setLineDash([]);
      curve(c, f, pts(false), C.mute, rel() ? 1.5 : 2.8, [6, 5]); curve(c, f, pts(true), C.gold, rel() ? 2.8 : 1.5);
      dot(c, f.X(sirius.M), f.Y(sirius.R), 5, C.cyan); if (W) { c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(f.X(m), f.Y(W.R), 8, 0, 7); c.stroke(); }
      legend(c, { L: f.X(0.38), R: f.R, T: f.T }, [[C.gold, t('ch6.cv.rel')], [C.mute, t('ch6.cv.nr')], [C.cyan, t('ch6.cv.sirius')]]);
      const bx = wide ? { x: f.R + 20, w: w - f.R - 24, cy: h * 0.44, r: 38 } : { x: 0, w, cy: h - h * 0.21 - 6, r: 24 }, s = bx.r / 6371, x1 = bx.x + bx.w * 0.27, x2 = bx.x + bx.w * 0.72;
      dot(c, x1, bx.cy, bx.r, '#2f6f8f'); c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; const ly = bx.cy + Math.max(bx.r, wide ? 74 : 46) + 12; c.fillText(t('ch6.cv.earth'), x1, ly); c.fillText(t('ch6.cv.star'), x2, ly);
      if (W) dot(c, x2, bx.cy, Math.min(W.R * s, wide ? 74 : 46), '#dfe8ff'); else { c.strokeStyle = C.red; c.lineWidth = 3; c.beginPath(); c.moveTo(x2 - 12, bx.cy - 12); c.lineTo(x2 + 12, bx.cy + 12); c.moveTo(x2 + 12, bx.cy - 12); c.lineTo(x2 - 12, bx.cy + 12); c.stroke(); }
    }
  });
  onIn(['c6M'], () => { sync(); S.dirty = true; }); onRadio('c6r', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: fit the fading light of SN 1987A ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const read = () => ({ m: num('c8M'), half: num('c8H'), trap: $('#c8G').checked });
  const opt = p => ({ half: p.half, trap: p.trap });
  function sync() {
    const p = read(), F = M.misfit(p.m, opt(p)), pc = (Math.pow(10, F.rms) - 1) * 100;
    put('#c8Mo', u('msun', fmt(p.m, 3))); put('#c8Ho', u('day', p.half)); put('#c8R', fmt(pc, 0) + '%');
    put('#c8L', u('mlsun', r2(Math.pow(10, M.tail(200, p.m, opt(p))) / 1e7 / M.SUN.L / (effLang() === 'zh' ? 1e4 : 1e6)))); put('#c8S', p.trap ? fmt(M.trapped(600) * 100, 0) + '%' : '100%');
    const slope = F.last - F.first; putHTML('#c8Say', t('ch8.say.' + (F.rms < 0.045 ? 'good' : slope < -0.12 ? 'steep' : slope > 0.12 ? 'flat' : F.last + F.first > 0 ? 'bright' : 'dim'), { pc: fmt(pc, 0) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p = read(), f = frame(w, h, [30, 16, 42, 52], 100, 820, 38, 42);
      grid(c, f, [200, 400, 600, 800], [-1, 0, 1, 2].map(k => k + 13 + LG(M.SUN.L)), v => fmt(v, 0), v => { const k = Math.round(v - 13 - LG(M.SUN.L)); return fmt(Math.pow(10, k), k < 0 ? 1 : 0); }); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      const pts = []; for (let d = 100; d <= 820; d += 5) pts.push([d, M.tail(d, p.m, opt(p))]); curve(c, f, pts, C.gold, 2.6);
      for (const q of M.SN87A) { if (q[0] < 620) dot(c, f.X(q[0]), f.Y(q[1]), 4.5, C.cyan); else { c.strokeStyle = C.cyan; c.lineWidth = 1.6; c.beginPath(); c.arc(f.X(q[0]), f.Y(q[1]), 4.5, 0, 7); c.stroke(); } }
      legend(c, f, [[C.gold, t('ch8.cv.model')], [C.cyan, t('ch8.cv.obs')]]);
    }
  });
  onIn(['c8M', 'c8H', 'c8G'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
