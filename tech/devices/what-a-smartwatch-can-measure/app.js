/* What a smartwatch can measure: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head and chart helpers follow tech/home/how-noise-cancelling-works/app.js. */
(() => {
'use strict';
const M = window.WatchModels, D = window.WatchData;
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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
const bpm = (x, d) => t('u.bpm', { v: fmt(x, d) }), ms = x => t('u.ms', { v: fmt(x, 0) }), kcal = x => t('u.kcal', { v: fmt(x, 0) }), mm = (x, d) => t('u.mmhg', { v: fmt(x, d) });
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
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const picked = name => document.querySelector(`input[name="${name}"]:checked`).value;
const onPick = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const on = id => document.getElementById(id).checked;

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h }); c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
/* ───────── ch3: signal on top, strength of each rhythm below ───────── */
function wave(c, xs, L, R, yc, half, col) {
  const m = Math.max(...xs.map(Math.abs)) || 1;
  line(c, xs.map((v, i) => [L + (R - L) * i / (xs.length - 1), yc - half * v / m]), col, 1.8);
}
function rhythms(cv, k, r, truth, rows) {
  const { c, w, h } = fit(cv), L = 12, R = w - 12; let y = 0;
  const rh = rows.length > 1 ? 62 : 104;
  for (const [key, xs, col] of rows) {
    c.fillStyle = col; c.textAlign = 'left'; c.fillText(t(k + '.cv.' + key), L, y + 12);
    wave(c, xs, L, R, y + 22 + (rh - 26) / 2, (rh - 30) / 2, col); y += rh;
  }
  const f = frame(0, y, w, h - y, [58, 14, 40, 14], M.R0, M.R1, 0, 1.05);
  axes(c, f, t(k + '.cv.x'), ''); xTicks(c, f, [40, 80, 120, 160, 200].map(v => [v, String(v)]));
  const S = r.S.map(v => Math.max(0, v)), top = Math.max(...S) || 1;
  line(c, [[f.X(r.cadence), f.T], [f.X(r.cadence), f.B]], C.red, 2, [5, 4]); line(c, [[f.X(truth), f.T], [f.X(truth), f.B]], C.green, 2);
  line(c, S.map((v, i) => [f.X(M.RATES[i]), f.Y(v / top)]), C.gold, 2.4); dot(c, f.X(r.rate), f.Y(1), 6, C.gold);
  // names in one row above the chart, each with its colour
  let x = f.L; for (const [key, col] of [['true', C.green], ['arm', C.red], ['pick', C.gold]]) { const s = t(k + '.cv.' + key); dot(c, x + 5, f.T - 32, 5, col); c.fillStyle = C.ink; c.textAlign = 'left'; c.font = FONT; c.fillText(s, x + 15, f.T - 32); x += 32 + c.measureText(s).width; }
}
const verdict = (r, truth) => (Math.abs(r.rate - truth) <= 5 ? 'good' : Math.abs(r.rate - r.cadence) <= 5 ? 'lock' : 'off');
{
  const st = () => { const p = M.pulse({ hr: num('c3Hr'), arm: num('c3Arm'), swing: num('c3Sw') }); return { p, r: M.rhythm(p.ppg, p.acc, on('c3Sub')) }; };
  let S = st();
  const sim = reg($('#c3Cv'), { draw() { rhythms($('#c3Cv'), 'ch3', S.r, S.p.p.hr, [['sig', S.p.ppg, C.cyan]]); },
    text() {
      S = st(); const hr = S.p.p.hr, e = S.r.rate;
      put('#c3Hro', bpm(hr)); put('#c3Armo', bpm(num('c3Arm'))); put('#c3Swo', fmt(num('c3Sw'), 1));
      put('#c3T', bpm(hr)); put('#c3E', bpm(e)); put('#c3D', bpm(Math.abs(e - hr))); putHTML('#c3Say', t('ch3.say.' + verdict(S.r, hr), { e: bpm(e) }));
    } });
  const go = () => { sim.text(); sim.dirty = true; };
  onIn(['c3Hr', 'c3Arm', 'c3Sw', 'c3Sub'], go); langHooks.push(sim.text);
}
{
  const st = () => { const x = D.EX.find(e => e.k === picked('r3ex')); return { x, r: M.rhythm(x.ppg, x.acc, on('r3Sub')) }; };
  let S = st();
  const sim = reg($('#r3Cv'), { draw() { rhythms($('#r3Cv'), 'ch3.x', S.r, S.x.hr, [['sig', S.x.ppg, C.cyan], ['acc', S.x.acc, C.red]]); },
    text() {
      S = st(); const d = Math.abs(S.r.rate - S.x.hr);
      put('#r3T', bpm(S.x.hr)); put('#r3A', S.x.k === 'sit' ? '—' : bpm(S.r.cadence)); put('#r3E', bpm(S.r.rate));
      const v = verdict(S.r, S.x.hr); putHTML('#r3Say', t('ch3.x.say.' + v, { d: v === 'good' ? '5' : fmt(d, 0) }));
    } });
  const go = () => { sim.text(); sim.dirty = true; };
  onPick('r3ex', go); onIn(['r3Sub'], go); langHooks.push(sim.text);
}

/* ───────── ch4: beat intervals ───────── */
{
  const st = () => M.hrv(D.RR.slice(0, Number(picked('c4n'))), num('c4M'), on('c4F'));
  let S = st();
  const sim = reg($('#c4Cv'), {
    draw() {
      const { c, w, h } = fit($('#c4Cv')), a = S.seen, f = frame(0, 0, w, h, [30, 12, 40, 48], 0, a.length, 0, 2300), bw = (f.R - f.L) / a.length;
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y')); yTicks(c, f, [0, 1000, 2000].map(v => [v, fmt(v, 0)]));
      const med = M.median(a);
      a.forEach((v, i) => { const bad = Math.abs(v - med) > 0.2 * med; c.fillStyle = bad ? (S.keep[i] ? C.red : C.dimfill) : C.cyan; const g = bw > 5 ? 2 : 0, ww = Math.max(bad ? 2 : 0.6, bw - g); c.fillRect(f.L + i * bw + g / 2, f.Y(v), ww, f.B - f.Y(v)); });
      const n = a.length; xTicks(c, f, [[0.5, '1'], [n - 0.5, String(n)]]);
    },
    text() {
      S = st(); const m = num('c4M'), few = !isFinite(S.shown);
      put('#c4Mo', fmt(m, 0)); put('#c4T', ms(S.truth)); put('#c4S', few ? '—' : ms(S.shown)); put('#c4H', bpm(S.hrTrue, 1)); put('#c4K', bpm(S.hrShown, 1));
      putHTML('#c4Say', t('ch4.say.' + (!m ? 'none' : few ? 'few' : on('c4F') ? 'fix' : 'bad'), { h: fmt(Math.abs(S.hrShown - S.hrTrue), 1), x: t('u.x', { v: fmt(S.shown / S.truth, 1) }), d: fmt(S.dropped, 0), s: ms(S.shown), t: ms(S.truth) }));
    } });
  const go = () => { sim.text(); sim.dirty = true; };
  onIn(['c4M', 'c4F'], go); onPick('c4n', go); langHooks.push(sim.text);
}

/* ───────── ch6: heart rate to energy ───────── */
{
  const st = () => M.energy({ hr: num('c6Hr'), min: num('c6Min'), vo2cv: num('c6V'), maxSd: num('c6H'), knows: on('c6K') });
  let S = st();
  const sim = reg($('#c6Cv'), {
    draw() {
      const { c, w, h } = fit($('#c6Cv')), hi = 2.2 * S.watch, f = frame(0, 0, w, h, [44, 14, 40, 14], 0, hi, 0, 1), n = 44, H = new Array(n).fill(0);
      S.real.forEach(v => { const i = Math.floor(v / hi * n); if (i >= 0 && i < n) H[i]++; });
      const m = Math.max(...H), bw = (f.R - f.L) / n;
      axes(c, f, t('ch6.cv.x'), ''); const step = hi > 1200 ? 500 : hi > 500 ? 200 : 100, tk = []; for (let v = 0; v < hi; v += step) tk.push([v, fmt(v, 0)]); xTicks(c, f, tk);
      H.forEach((v, i) => { const mid = (i + 0.5) / n * hi; c.fillStyle = mid >= S.lo && mid <= S.hi ? C.green : C.dimfill; c.fillRect(f.L + i * bw + 0.5, f.B - (f.B - f.T) * 0.94 * v / m, bw - 1, (f.B - f.T) * 0.94 * v / m); });
      if (!S.p.knows) { const x = f.X(S.watch); line(c, [[x, f.T - 6], [x, f.B]], C.gold, 2.5); c.fillStyle = C.gold; c.textAlign = 'left'; c.fillText(t('ch6.cv.watch', { v: kcal(S.watch) }), x + 6, f.T - 8); }
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.y'), f.L + 2, 12);
    },
    text() {
      S = st(); put('#c6Hro', bpm(num('c6Hr'))); put('#c6Mino', t('u.min', { v: num('c6Min') })); put('#c6Vo', t('u.sd', { v: num('c6V') })); put('#c6Ho', t('u.sdb', { v: num('c6H') }));
      const e = pct(S.med / 100, 0); put('#c6W', kcal(S.watch)); put('#c6R', fmt(S.lo, 0) + '–' + kcal(S.hi)); put('#c6E', e); put('#c6O', pct(S.off20, 0)); putHTML('#c6Say', t('ch6.say.' + (S.med >= 8 ? 'big' : 'small'), { e }));
    } });
  const go = () => { sim.text(); sim.dirty = true; };
  onIn(['c6Hr', 'c6Min', 'c6V', 'c6H', 'c6K'], go); langHooks.push(sim.text);
}

/* ───────── ch8: blood pressure from a calibration ───────── */
{
  const st = () => M.cuffless({ change: num('c8C'), k: num('c8K') / 100, err: num('c8E'), day: num('c8D') });
  let S = st(); const sg = v => (v > 0 ? '+' : '') + fmt(v, 0);
  const sim = reg($('#c8Cv'), {
    draw() {
      const { c, w, h } = fit($('#c8Cv')), f = frame(0, 0, w, h, [54, 14, 40, 40], -40, 40, -40, 40), tk = [-40, -20, 0, 20, 40].map(v => [v, sg(v)]), P = S.p;
      axes(c, f, t('ch8.cv.x'), t('ch8.cv.y')); xTicks(c, f, tk); yTicks(c, f, tk);
      c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip();
      c.fillStyle = rgba(C.gold, 0.14); c.beginPath(); c.moveTo(f.X(-40), f.Y(-40 * P.k + P.err)); c.lineTo(f.X(40), f.Y(40 * P.k + P.err)); c.lineTo(f.X(40), f.Y(40 * P.k - P.err)); c.lineTo(f.X(-40), f.Y(-40 * P.k - P.err)); c.fill();
      line(c, [[f.X(-40), f.Y(-40)], [f.X(40), f.Y(40)]], C.mute, 1.6, [6, 5]); line(c, [[f.X(-40), f.Y(-40 * P.k)], [f.X(40), f.Y(40 * P.k)]], C.gold, 2.8);
      line(c, [[f.X(P.change), f.Y(P.change)], [f.X(P.change), f.Y(P.change * P.k)]], C.red, 2); c.restore();
      dot(c, f.X(P.change), f.Y(P.change * P.k), 6, C.red);
      let x = 6; for (const [k, col] of [['ideal', C.mute], ['watch', C.gold]]) { const s = t('ch8.cv.' + k); line(c, [[x, 14], [x + 18, 14]], col, 2.6, k === 'ideal' ? [5, 4] : []); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(s, x + 24, 14); x += 42 + c.measureText(s).width; }
    },
    text() {
      S = st(); const P = S.p, m = fmt(Math.abs(S.miss), 0), pass = t('ch8.pass.' + (S.pass ? 'yes' : 'no'));
      put('#c8Co', sg(P.change)); put('#c8Ko', pct(P.k)); put('#c8Eo', '±' + fmt(P.err, 0)); put('#c8Do', '±' + fmt(P.day, 0));
      put('#c8T', mm(S.tru)); put('#c8S', mm(S.est)); put('#c8SD', mm(S.sd, 1)); put('#c8P', pass);
      putHTML('#c8Say', t('ch8.say.' + (P.k === 0 ? 'zero' : P.change === 0 ? 'same' : P.change > 0 ? 'low' : 'high'), { t: fmt(S.tru, 0), s: fmt(S.est, 0), m, b: fmt(P.cal, 0), c: sg(P.change), p: pass }));
    } });
  const go = () => { sim.text(); sim.dirty = true; };
  onIn(['c8C', 'c8K', 'c8E', 'c8D'], go); langHooks.push(sim.text);
}

/* ───────── ch9: alerts and base rate ───────── */
{
  const toP = v => 0.001 * Math.pow(500, v / 100), toV = p => 100 * Math.log(p / 0.001) / Math.log(500);
  const Q = Object.assign({}, M.PRE.bp30); let S = M.bayes(Q.prev, Q.se, Q.sp);
  const sim = reg($('#c9Cv'), {
    draw() {
      const { c, w, h } = fit($('#c9Cv')), real = Math.round(100 * S.ppv), g = Math.min((w - 24) / 10, (h - 70) / 10), x0 = (w - 10 * g) / 2;
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.title'), 12, 14);
      let x = 12; for (const [k, col, v] of [['real', C.red, real], ['false', '#6f7789', 100 - real]]) { const s = t('ch9.cv.' + k) + ' ' + v; dot(c, x + 5, 38, 5, col); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(s, x + 15, 38); x += 40 + c.measureText(s).width; }
      for (let i = 0; i < 100; i++) dot(c, x0 + g * (i % 10 + 0.5), 60 + g * (Math.floor(i / 10) + 0.5), g * 0.34, i < real ? C.red : '#6f7789');
    },
    text() {
      S = M.bayes(Q.prev, Q.se, Q.sp); const p1 = v => pct(v, v < 0.0995 ? 2 : 1);
      put('#c9Po', p1(Q.prev)); put('#c9Seo', pct(Q.se, 1)); put('#c9Spo', pct(Q.sp, 1));
      put('#c9A', fmt(S.alerts, 0)); put('#c9T', fmt(S.tp, 0)); put('#c9M', fmt(S.fn, 0)); put('#c9N', p1(S.missedIf));
      putHTML('#c9Say', t('ch9.say.' + (S.ppv < 0.5 ? 'low' : 'high'), { p: fmt(100 * S.ppv, 0) }));
    } });
  const go = () => { sim.text(); sim.dirty = true; };
  const show = () => { $('#c9P').value = toV(Q.prev); $('#c9Se').value = 100 * Q.se; $('#c9Sp').value = 100 * Q.sp; };
  onPick('c9pre', () => { Object.assign(Q, M.PRE[picked('c9pre')]); show(); go(); });
  const free = () => { const e = $('input[name="c9pre"]:checked'); if (e) e.checked = false; };
  onIn(['c9P'], () => { Q.prev = toP(num('c9P')); free(); go(); }); onIn(['c9Se'], () => { Q.se = num('c9Se') / 100; free(); go(); }); onIn(['c9Sp'], () => { Q.sp = num('c9Sp') / 100; free(); go(); });
  show(); langHooks.push(sim.text);
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
