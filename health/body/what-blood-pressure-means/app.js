/* What blood pressure numbers mean: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PressureModels;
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

function arrow(c, x1, y1, x2, y2, col, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.4;
  if (Math.hypot(x2 - x1, y2 - y1) < 1.5) return;
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.6 * Math.cos(a), y2 - h * 0.6 * Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42)); c.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); c.closePath(); c.fill();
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

const hg = (v, d = 0) => u('mmhg', fmt(v, d)), pc = v => u('pct', fmt(v * 100));

/* ───────── ch1: cuff and sounds ───────── */
(() => {
  const cv = $('#c1Cv'), PH = [0.55, 0.12, 0.86, 0.34, 0.7]; let k = 0, Q = null, W = null, HR = 0;
  function sync() {
    const rate = num('c1R'); HR = num('c1H'); Q = M.cuff({ rate, HR, phase: PH[k % PH.length] }); W = M.wave({ HR });
    put('#c1Ro', fmt(rate, 1)); put('#c1Ho', fmt(HR)); put('#c1s', hg(Q.sys)); put('#c1d', hg(Q.dia)); put('#c1w', hg(Q.worst, 1)); put('#c1n', fmt(Q.n));
    putHTML('#c1Say', t('ch1.say.' + (Q.worst <= 3.05 ? 'ok' : HR < 60 && rate <= 3.5 ? 'slow' : 'big'), { w: hg(Q.worst, 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), from = (M.ARM.start - 132) / num('c1R'), f = frame(w, h, [34, 14, 38, 42], from, Q.end, 65, 140), art = x => M.ARM.dia + (M.ARM.sys - M.ARM.dia) * (W.at(x - Q.beats[0].t + W.tHi) - W.dia) / W.pp; // the peak of each beat falls on the sound
      grid(c, f, ticks(Q.end, w < 420 ? 5 : 10).filter(x => x > from && f.X(x) < f.R - c.measureText(t('ch1.cv.x')).width - 18), [80, 100, 120], x => fmt(x), y => String(y));
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch1.cv.x'), f.R, f.B + 14); c.textAlign = 'left'; c.fillText(t('ch1.cv.y'), 4, 10);
      const p = []; for (let i = 0; i <= 1600; i++) { const x = from + (Q.end - from) * i / 1600; p.push([x, art(x)]); } c.globalAlpha = Q.beats.length * (Q.end - from) / Q.end > (f.R - f.L) / 5 ? 0.3 : 1; curve(c, f, p, '#7f889a', 1.4); c.globalAlpha = 1; curve(c, f, [[0, M.ARM.start], [Q.end, M.ARM.start - num('c1R') * Q.end]], C.gold, 2.6);
      for (const b of Q.beats) if (b.on) dot(c, f.X(b.t), f.Y(b.p), 4.5, C.red);
      legend(c, { L: w * 0.42, R: w, T: f.T - 14 }, [[C.gold, t('ch1.cv.cuff')], ['#7f889a', t('ch1.cv.art')], [C.red, t('ch1.cv.snd')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c1R', 'c1H'], go); $('#c1Go').addEventListener('click', () => { k++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch2: the elastic reservoir ───────── */
(() => {
  const cv = $('#c2Cv'), B = M.wave(), H = M.HEART; let W = B;
  function sync() {
    const c = num('c2C'), r = num('c2R'), hr = num('c2H'); W = M.wave({ C: c, R: H.R * r, HR: hr });
    put('#c2Co', fmt(c, 2)); put('#c2Ro', u('x', fmt(r, 2))); put('#c2Ho', fmt(hr)); put('#c2s', hg(W.sys)); put('#c2d', hg(W.dia)); put('#c2m', hg(W.mean)); put('#c2p', hg(W.pp));
    const d = [c < H.C - 0.01 ? 'stiff' : c > H.C + 0.01 ? 'soft' : '', r > 1.01 ? 'narrow' : r < 0.99 ? 'wide' : '', hr > H.HR ? 'fast' : hr < H.HR ? 'slow' : ''].filter(Boolean);
    putHTML('#c2Say', t('ch2.say.' + (W.sys > 220 ? 'out' : !d.length ? 'base' : d.length > 1 ? 'mix' : d[0]), { s: fmt(W.sys), d: fmt(W.dia), m: fmt(W.mean), pp: hg(W.pp) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), top = Math.max(160, Math.ceil(W.sys / 20) * 20 + 10), lo = Math.min(40, Math.floor(W.dia / 20) * 20), f = frame(w, h, [34, 14, 38, 42], 0, 3, lo, top), ys = []; for (let y = Math.ceil(lo / 40) * 40; y < top; y += 40) ys.push(y);
      grid(c, f, [1, 2], ys, x => fmt(x), y => String(y)); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch2.cv.x'), f.R, f.B + 14); c.textAlign = 'left'; c.fillText(t('ch2.cv.y'), 4, 10);
      const pts = q => { const o = []; for (let i = 0; i <= 600; i++) o.push([3 * i / 600, q.at(3 * i / 600)]); return o; };
      curve(c, f, pts(B), C.mute, 1.8, [6, 5]); curve(c, f, pts(W), C.gold, 3); curve(c, f, [[0, W.mean], [3, W.mean]], C.cyan, 1.4, [2, 4]);
      legend(c, { L: w * 0.42, R: w, T: f.T - 16 }, [[C.gold, t('ch2.cv.now')], [C.mute, t('ch2.cv.base')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; }, set = o => { const q = Object.assign({}, H, o); setv('c2C', q.C); setv('c2R', q.R / H.R); setv('c2H', q.HR); go(); };
  onIn(['c2C', 'c2R', 'c2H'], go); $('#c2B').addEventListener('click', () => set({})); $('#c2S').addEventListener('click', () => set(M.PRESET.stiff)); $('#c2N').addEventListener('click', () => set(M.PRESET.narrow)); $('#c2F').addEventListener('click', () => set(M.PRESET.fast));
  langHooks.push(sync); sync();
})();

/* ───────── ch5: a narrowing coronary artery ───────── */
(() => {
  const cv = $('#c5Cv'), Z = M.coronary(0), A = []; for (let i = 0; i <= 80; i++) A.push(M.coronary(i / 100)); let Q = null;
  function sync() {
    const s = num('c5S') / 100; Q = M.coronary(s); const k = pc(Q.max / Z.max);
    put('#c5So', pc(s)); put('#c5a', pc(Q.area)); put('#c5r', u('flow', fmt(Q.rest, 2))); put('#c5m', u('flow', fmt(Q.max, 2))); put('#c5x', u('x', fmt(Q.max / Q.rest, 1)));
    putHTML('#c5Say', t('ch5.say.' + (Q.short ? 'short' : Q.reserve < 1.5 ? 'late' : Q.max / Z.max > 0.88 ? 'none' : 'mid'), { a: pc(Q.area), k }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), mid = 44, R = 26, x0 = 12, x1 = w - 12, sh = x => Math.exp(-(((x - 0.5) / 0.13) ** 2)), wall = x => R * (1 - Q.s * sh(x)), X = q => x0 + (x1 - x0) * q;
      for (const g of [-1, 1]) { c.fillStyle = 'rgba(233,185,73,.55)'; c.beginPath(); c.moveTo(X(0.12), mid + g * R); for (let i = 12; i <= 88; i++) c.lineTo(X(i / 100), mid + g * wall(i / 100)); c.lineTo(X(0.88), mid + g * R); c.closePath(); c.fill(); }
      c.fillStyle = 'rgba(240,122,109,.22)'; c.beginPath(); c.moveTo(X(0), mid - R); for (let i = 0; i <= 100; i++) c.lineTo(X(i / 100), mid - wall(i / 100)); for (let i = 100; i >= 0; i--) c.lineTo(X(i / 100), mid + wall(i / 100)); c.closePath(); c.fill();
      c.strokeStyle = C.red; c.lineWidth = 3; for (const g of [-1, 1]) { c.beginPath(); c.moveTo(x0, mid + g * (R + 1)); c.lineTo(x1, mid + g * (R + 1)); c.stroke(); } arrow(c, X(0.03), mid, X(0.13), mid, C.ink, 2); arrow(c, X(0.87), mid, X(0.97), mid, C.ink, 2);
      const f = frame(w, h, [128, 14, 42, 34], 0, 80, 0, 4); grid(c, f, [0, 20, 40, 60, 80], [0, 1, 2, 3, 4], x => fmt(x), y => String(y));
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 4, 96); c.textAlign = 'right'; c.fillText(t('ch5.cv.x'), f.R, f.B + 32);
      curve(c, f, A.map(q => [q.s * 100, q.max]), C.gold, 3); curve(c, f, A.map(q => [q.s * 100, q.rest]), C.cyan, 2.4); const x = f.X(Q.s * 100); c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.setLineDash([]); dot(c, x, f.Y(Q.max), 6, C.gold); dot(c, x, f.Y(Q.rest), 5, C.cyan);
      legend(c, { L: 0, R: w, T: 104 }, [[C.gold, t('ch5.cv.max')], [C.cyan, t('ch5.cv.rest')]]);
    }
  });
  onIn(['c5S'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch6: 100 rounds of measuring one simulated person ───────── */
(() => {
  const cv = $('#c6Cv'), L = M.SPREAD.line; let seed = 11, A = null, P = [];
  function sync() {
    const o = { mean: num('c6M'), n: num('c6N'), lift: $('#c6L').checked ? M.SPREAD.lift : 0 }; A = M.average(o); P = M.people(o, seed); const share = A.wrong < 0.005 ? '< ' + u('pct', '1') : pc(A.wrong), bad = P.filter(v => (v >= L) !== A.high).length, gap = Math.abs(o.mean - L);
    put('#c6Mo', fmt(o.mean)); put('#c6No', u('days', fmt(o.n))); put('#c6w', share); put('#c6c', fmt(bad)); put('#c6g', fmt(A.lo) + '–' + fmt(A.hi));
    putHTML('#c6Say', t('ch6.say.' + (o.lift ? 'lift' : gap < 1 ? 'edge' : A.wrong < 0.1 ? 'far' : 'near'), { g: hg(gap), n: fmt(o.n), w: share.replace('<', '&lt;') }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), x0 = 90, x1 = 200, f = frame(w, h, [52, 12, 40, 12], x0, x1, 0, 1), step = w < 420 ? 2.5 : 2, bins = {}; let most = 1;
      for (const v of P) { const b = Math.floor((v - L) / step); (bins[b] = bins[b] || []).push(v); most = Math.max(most, bins[b].length); }
      const cw = (f.R - f.L) / (x1 - x0) * step, r = Math.min(cw * 0.46, 5.5, (f.B - f.T) / most / 2);
      grid(c, f, [100, 120, 140, 160, 180], [], x => fmt(x), null); c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch6.cv.x'), f.R, f.B + 32);
      for (const b in bins) bins[b].forEach((v, i) => dot(c, f.X(L + (Number(b) + 0.5) * step), f.B - r - 1 - i * r * 2, r * 0.9, (v >= L) !== A.high ? C.red : C.dimfill));
      const m = num('c6M'), line = (x, col, dash) => { c.strokeStyle = col; c.lineWidth = 2; c.setLineDash(dash); c.beginPath(); c.moveTo(f.X(x), 34); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
      line(L, C.gold, []); line(m, C.green, [5, 4]); c.font = FONT; const right = m >= L; c.fillStyle = C.gold; c.textAlign = right ? 'right' : 'left'; c.fillText(t('ch6.cv.line'), f.X(L) + (right ? -5 : 5), 24); c.fillStyle = C.green; c.textAlign = right ? 'left' : 'right'; c.fillText(t('ch6.cv.true') + ' ' + fmt(m), f.X(m) + (right ? 5 : -5), 24);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6M', 'c6N'], go); $('#c6L').addEventListener('change', go); $('#c6Go').addEventListener('click', () => { seed += 7; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch8: 1,000 people in a named trial ───────── */
(() => {
  const cv = $('#c8Cv'); let T = null;
  function sync() {
    const k = radio('c8k'); T = M.trial(k); put('#c8e', fmt(T.high) + ' → ' + fmt(T.low)); put('#c8f', fmt(T.fewer) + ' (' + fmt(T.range[0]) + '–' + fmt(T.range[1]) + ')'); if (T.range[0] < 0) put('#c8f', fmt(T.fewer) + ' (' + fmt(T.range[0]) + ' … ' + fmt(T.range[1]) + ')');
    put('#c8r', pc(T.rel / 100)); put('#c8h', fmt(T.harmHigh) + ' → ' + fmt(T.harmLow)); putHTML('#c8Say', t('ch8.say.' + k, { h: t('ch8.harm.' + k), x: fmt(T.extra) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), N = 50, s = Math.min((w - 16) / N, (h - 92) / 40), x0 = (w - s * N) / 2, r = s * 0.4;
      const block = (y, col) => { for (let i = 0; i < 1000; i++) { const q = col(i); dot(c, x0 + (Math.floor(i / 20) + 0.5) * s, y + (i % 20 + 0.5) * s, r, q || C.line); } };
      c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch8.cv.top'), x0, 12); legend(c, { L: x0 - 8, R: w, T: 20 }, [[C.red, t('ch8.cv.still')], [T.clear ? C.green : C.violet, t('ch8.cv.' + (T.clear ? 'less' : 'unsure'))]]);
      block(42, i => (i < T.low ? C.red : i < T.high ? (T.clear ? C.green : C.violet) : null)); const y = 42 + 20 * s + 22; c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch8.cv.bot'), x0, y); block(y + 12, i => (i < T.extra ? C.gold : null));
    }
  });
  onRadio('c8k', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
