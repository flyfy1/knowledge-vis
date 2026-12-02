/* Why we choose badly, predictably: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows probability/inference/how-we-know-what-causes-what/app.js. */
(() => {
'use strict';
const M = window.ChoiceModels;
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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 12); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
// a label kept inside the plot and away from already placed boxes
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h });
  c.fillStyle = 'rgba(15,18,25,.82)'; c.fillRect(lx - 2, ly - h / 2, w + 4, h);
  c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}

/* ───────── ch1: anchoring ───────── */
{
  const cv = $('#c1Cv');
  const me = { anchor: null, guess: null, state: 'none' };
  // the slider's default 0.36 stands for the exact fit 20/55, so the readouts match the prose
  const st = () => { const w = num('c1W'); return { w: Math.abs(w - M.CH1.w) < 0.006 ? M.CH1.w : w, sigma: num('c1S') }; };
  let cache = null;
  const sample = P => { const k = P.w + '|' + P.sigma; if (!cache || cache.k !== k) cache = { k, s: M.anchorSample(P, 7) }; return cache.s; };
  const sim = reg(cv, {
    draw() {
      const P = st(), S = sample(P), A = M.anchorMedians(P);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [18, 14, 34, 54], 0, 100, 0, 1);
      xTicks(c, f, [0, 20, 40, 60, 80, 100].map(v => [v, v + '%']));
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      const rows = [[S.lo, C.cyan, 0.72, A.lo, t('ch1.cv.lo')], [S.hi, C.gold, 0.28, A.hi, t('ch1.cv.hi')]];
      const band = (f.B - f.T) * 0.18;
      const placed = [];
      for (const [pts, col, yy, med, lab] of rows) {
        const cy = f.Y(yy);
        c.globalAlpha = 0.55;
        pts.forEach((v, i) => { const j = ((i * 0.6180339887) % 1 - 0.5) * band; dot(c, f.X(v), cy + j, 2.4, col); });
        c.globalAlpha = 1;
        line(c, [[f.X(med), cy - band * 0.75], [f.X(med), cy + band * 0.75]], col, 2.5);
        c.fillStyle = col; c.textAlign = 'right'; c.fillText(lab, f.L - 6, cy);
      }
      line(c, [[f.X(M.CH1.truth), f.T], [f.X(M.CH1.truth), f.B]], C.green, 1.5, [5, 4]);
      label(c, t('ch1.cv.truth'), f.X(M.CH1.truth) + 4, f.T + 6, C.green, placed, f);
      if (me.state === 'done') {
        const x = f.X(me.guess), y = f.Y(me.anchor === M.TK.hi ? 0.28 : 0.72) - band * 0.9;
        c.fillStyle = C.ink; c.beginPath(); c.moveTo(x, y + 8); c.lineTo(x - 6, y - 3); c.lineTo(x + 6, y - 3); c.closePath(); c.fill();
        label(c, t('ch1.cv.you'), x + 8, y - 2, C.ink, placed, f);
      }
    },
  });
  function meText() {
    if (me.state === 'spun') return t('ch1.me.spun', { a: me.anchor });
    if (me.state === 'bad') return t('ch1.me.bad');
    if (me.state === 'done') {
      const hi = me.anchor === M.TK.hi;
      return t('ch1.me.done', { a: me.anchor, g: fmt(me.guess, 0), m: hi ? M.TK.medHi : M.TK.medLo, o: hi ? M.TK.lo : M.TK.hi, mo: hi ? M.TK.medLo : M.TK.medHi });
    }
    return t('ch1.me.none');
  }
  function update() {
    const P = st(), A = M.anchorMedians(P);
    put('#c1Wo', fmt(P.w, 2)); put('#c1So', fmt(P.sigma, 2));
    put('#c1Lo', t('u.pct', { v: fmt(A.lo, 0) })); put('#c1Hi', t('u.pct', { v: fmt(A.hi, 0) }));
    put('#c1Idx', fmt(A.index, 2)); put('#c1Gap', fmt(A.hi - A.lo, 0));
    putHTML('#c1Say', t('ch1.say', { w: fmt(P.w, 2), lo: fmt(A.lo, 0), hi: fmt(A.hi, 0), g: fmt(A.hi - A.lo, 0), s: pct(M.anchorShareAbove(P, M.TK.hi, M.CH1.truth)) }));
    putHTML('#c1Me', meText());
    sim.dirty = true;
  }
  onIn(['c1W', 'c1S'], update);
  document.getElementById('c1Spin').addEventListener('click', () => {
    me.anchor = Math.random() < 0.5 ? M.TK.lo : M.TK.hi; me.state = 'spun'; me.guess = null; update();
  });
  document.getElementById('c1Submit').addEventListener('click', () => {
    const g = Number(document.getElementById('c1Guess').value), raw = document.getElementById('c1Guess').value;
    // no spin yet: spin now and ask for the answer again, so the reader sees the anchor before answering
    if (me.anchor == null) { me.anchor = Math.random() < 0.5 ? M.TK.lo : M.TK.hi; me.state = 'spun'; update(); return; }
    if (raw === ''|| !isFinite(g) || g < 0 || g > 100) { me.state = 'bad'; update(); return; }
    me.guess = g; me.state = 'done'; update();
  });
  langHooks.push(update); update();
}

/* ───────── ch2: discounting ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ kind: radio('c2kind'), k: num('c2K'), beta: num('c2B') });
  const TMAX = 80;
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 16, 40, 46], 0, TMAX, 0, 120);
      yTicks(c, f, [0, 20, 40, 60, 80, 100, 120].map(v => [v, String(v)]));
      xTicks(c, f, [0, 10, 20, 30, 40, 50, 60, 70, 80].map(v => [v, String(v)]));
      axes(c, f, t('ch2.cv.x'), '');
      const a = [], b = [];
      for (let i = 0; i <= 160; i++) { const tt = i * TMAX / 160, r = M.choiceAt(P, tt); a.push([f.X(tt), f.Y(r.vA)]); b.push([f.X(tt), f.Y(r.vB)]); }
      line(c, a, C.gold, 2.5); line(c, b, C.cyan, 2.5);
      const placed = [];
      label(c, t('ch2.cv.a'), f.X(TMAX) - 4, a[a.length - 1][1] - 12, C.gold, placed, f, 'right');
      label(c, t('ch2.cv.b'), f.X(TMAX) - 4, b[b.length - 1][1] + 12, C.cyan, placed, f, 'right');
      const tf = M.reversal(P);
      if (isFinite(tf) && tf >= 0 && tf <= TMAX) {
        const x = f.X(Math.max(tf, 0)); line(c, [[x, f.T], [x, f.B]], C.red, 1.5, [5, 4]);
        label(c, t('ch2.cv.flip'), x + 6, f.T + 8, C.red, placed, f);
      }
    },
  });
  function update() {
    const P = st(), r0 = M.choiceAt(P, 0), tf = M.reversal(P);
    put('#c2Ko', fmt(P.k, 3)); put('#c2Bo', fmt(P.beta, 2));
    document.getElementById('c2B').disabled = P.kind !== 'qh';
    document.getElementById('c2K').disabled = P.kind === 'qh';
    const pick = t('ch2.pick.' + (r0.later ? 'b' : 'a'));
    put('#c2Today', pick); put('#c2Va', t('u.yuan', { v: fmt(r0.vA, 1) })); put('#c2Vb', t('u.yuan', { v: fmt(r0.vB, 1) }));
    put('#c2Flip', tf === Infinity ? t('ch2.flip.never') : tf === -Infinity ? t('ch2.flip.always') : t('u.d', { v: fmt(Math.max(tf, 0), 0) }));
    let key = P.kind;
    if (P.kind === 'hyp' && r0.later) key = 'hypb';
    if (P.kind === 'qh') key = P.beta >= 0.999 ? 'qhb' : r0.later ? 'qhl' : 'qh';
    putHTML('#c2Say', t('ch2.say.' + key, { p: pick, va: fmt(r0.vA, 1), vb: fmt(r0.vB, 1), f: t('u.d', { v: fmt(Math.max(tf, 0), 0) }), k: fmt(M.kIndiff(P), 3), b: fmt(P.beta, 2) }));
    sim.dirty = true;
  }
  onIn(['c2K', 'c2B'], update); onRadio('c2kind', update);
  langHooks.push(update); update();
}

/* ───────── ch3: defaults ───────── */
{
  const cv = $('#c3Cv');
  // the sliders' defaults 0.37 and 0.71 stand for the exact fit to 37% and 86%
  const snap = (v, x) => (Math.abs(v - x) < 0.006 ? x : v);
  const st = () => ({ regime: radio('c3reg'), mu: snap(num('c3Mu'), M.CH3.mu), c: snap(num('c3C'), M.CH3.c) });
  const sim = reg(cv, {
    draw() {
      const P = st(), D = M.defaults(P), { c, w, h } = fit(cv);
      const top = frame(w, h * 0.62, [18, 16, 30, 16], -3.5, 3.5, 0, 0.45);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(top.L, top.B); c.lineTo(top.R, top.B); c.stroke();
      xTicks(c, top, [-3, -2, -1, 0, 1, 2, 3].map(v => [v, String(v)]));
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch3.cv.v'), top.R, top.B + 26);
      const joins = v => P.regime === 'in' ? v > P.c : P.regime === 'active' ? v > 0 : v > -P.c;
      const N = 220;
      for (let i = 0; i < N; i++) {
        const v0 = -3.5 + 7 * i / N, v1 = -3.5 + 7 * (i + 1) / N, vm = (v0 + v1) / 2, y = M.phi(vm - P.mu);
        c.fillStyle = joins(vm) ? 'rgba(122,214,160,.55)' : 'rgba(58,66,84,.7)';
        c.fillRect(top.X(v0), top.Y(y), top.X(v1) - top.X(v0) + 0.5, top.B - top.Y(y));
      }
      const pts = []; for (let i = 0; i <= N; i++) { const v = -3.5 + 7 * i / N; pts.push([top.X(v), top.Y(M.phi(v - P.mu))]); }
      line(c, pts, C.ink, 1.5);
      for (const [v, col] of [[P.c, C.gold], [-P.c, C.gold], [0, C.mute]]) line(c, [[top.X(v), top.T], [top.X(v), top.B]], col, 1, [4, 4]);
      // three bars
      const y0 = h * 0.62 + 14, bh = Math.min(18, (h - y0 - 8) / 3 - 6), labW = Math.min(110, w * 0.3);
      const rows = [[t('ch3.cv.in'), D.optIn, 'in'], [t('ch3.cv.out'), D.optOut, 'out'], [t('ch3.cv.act'), D.active, 'active']];
      rows.forEach(([lab, v, key], i) => {
        const y = y0 + i * (bh + 8), x0 = 16 + labW, W = w - x0 - 60;
        c.fillStyle = key === P.regime ? C.ink : C.mute; c.textAlign = 'left'; c.fillText(lab, 16, y + bh / 2);
        c.fillStyle = C.dimfill; c.fillRect(x0, y, W, bh);
        c.fillStyle = key === P.regime ? C.green : 'rgba(122,214,160,.5)'; c.fillRect(x0, y, W * v, bh);
        c.fillStyle = C.ink; c.fillText(pct(v), x0 + W + 8, y + bh / 2);
      });
    },
  });
  function update() {
    const P = st(), D = M.defaults(P);
    put('#c3Muo', fmt(P.mu, 2)); put('#c3Co', fmt(P.c, 2));
    put('#c3Rate', pct(D.rate)); put('#c3Sway', pct(D.swayed)); put('#c3Unw', pct(D.unwilling)); put('#c3Miss', pct(D.missing));
    putHTML('#c3Say', t('ch3.say.' + P.regime, { c: fmt(P.c, 2), r: pct(D.rate), m: pct(D.missing), u: pct(D.unwilling) }));
    sim.dirty = true;
  }
  onIn(['c3Mu', 'c3C'], update); onRadio('c3reg', update);
  langHooks.push(update); update();
}

/* ───────── ch4: co-holding ───────── */
{
  const cv = $('#c4Cv');
  const st = () => ({ S: num('c4S'), D: num('c4D'), rd: num('c4R'), p: num('c4P') });
  const money = v => t('u.yuan', { v: fmt(v, 0) });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.coHold(P), { c, w, h } = fit(cv);
      const max = Math.max(R.cost, R.cover, 500);
      const f = frame(w, h, [16, 16, 30, 16], 0, 1, 0, max * 1.15);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      const bw = (f.R - f.L) * 0.28;
      [[R.cost, C.red, t('ch4.cv.cost'), 0.27], [R.cover, C.cyan, t('ch4.cv.cover'), 0.73]].forEach(([v, col, lab, xx]) => {
        const x = f.L + (f.R - f.L) * xx - bw / 2; c.fillStyle = col; c.fillRect(x, f.Y(v), bw, f.B - f.Y(v));
        c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(lab, x + bw / 2, f.B + 14);
        c.fillStyle = C.ink; c.fillText(money(v), x + bw / 2, Math.max(f.T + 6, f.Y(v) - 10));
      });
    },
  });
  function update() {
    const P = st(), R = M.coHold(P);
    put('#c4So', money(P.S)); put('#c4Do', money(P.D)); put('#c4Ro', pct(P.rd)); put('#c4Po', pct(P.p));
    put('#c4Cost', money(R.cost)); put('#c4Cover', money(R.cover)); put('#c4Net', money(R.net)); put('#c4Left', money(R.left));
    const key = R.paid <= 0 ? 'zero' : R.net >= 0 ? 'pos' : 'neg';
    putHTML('#c4Say', t('ch4.say.' + key, { p: fmt(R.paid, 0), c: fmt(R.cost, 0), l: fmt(R.left, 0), n: fmt(R.net, 0), v: fmt(R.cover, 0) }));
    sim.dirty = true;
  }
  onIn(['c4S', 'c4D', 'c4R', 'c4P'], update);
  langHooks.push(update); update();
}

/* ───────── ch5: calibration quiz ───────── */
{
  const cv = $('#c5Cv');
  const Q = M.QUIZ.length;
  const lo = i => document.getElementById('c5L' + i), hi = i => document.getElementById('c5H' + i);
  // a typical overconfident sheet: narrow ranges near the answers (five hits)
  const DEMO = [[1900, 1920], [300000, 400000], [150, 250], [1700, 1750], [150, 200], [60, 80], [8000, 9000], [420, 480], [720, 760], [290000, 310000]];
  let checked = false, demo = false;
  const answers = () => M.QUIZ.map((q, i) => { const a = lo(i).value, b = hi(i).value; return a === '' || b === '' ? null : { lo: Number(a), hi: Number(b) }; });
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [12, 16, 30, 16], -2, 2, 0, Q);
      // log10(value / truth) from −2 to 2; truth at 0
      xTicks(c, f, [[-2, '÷100'], [-1, '÷10'], [0, '×1'], [1, '×10'], [2, '×100']]);
      line(c, [[f.X(0), f.T], [f.X(0), f.B]], C.green, 1.5);
      const A = answers();
      if (!checked) { c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch5.cv.none'), (f.L + f.R) / 2, f.T + 10); }
      A.forEach((a, i) => {
        const y = f.T + (i + 0.5) * (f.B - f.T) / Q;
        c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke();
        if (!checked || !a) return;
        const v = M.QUIZ[i].v, l = Math.min(a.lo, a.hi), u = Math.max(a.lo, a.hi);
        const tx = x => x > 0 ? M.clamp(Math.log10(x / v), -2, 2) : -2;
        const hit = v >= l && v <= u, col = hit ? C.green : C.red;
        const x0 = f.X(tx(l)), x1 = f.X(tx(u));
        line(c, [[x0, y], [Math.max(x1, x0 + 2), y]], col, 5);
        dot(c, x0, y, 3, col); dot(c, Math.max(x1, x0 + 2), y, 3, col);
      });
    },
  });
  function update() {
    const s = num('c5S');
    put('#c5So', t('u.x', { v: fmt(s, 2) })); put('#c5Hit', pct(M.hitRate(s)));
    put('#c5Sw', t('u.x', { v: fmt(M.widthFor(M.CFO.hit, M.Z80), 2) }));
    $$('#c5Quiz .qlo').forEach(e => { e.placeholder = t('ch5.ph.lo'); });
    $$('#c5Quiz .qhi').forEach(e => { e.placeholder = t('ch5.ph.hi'); });
    const S = M.score(answers());
    if (!checked || !S.done) {
      put('#c5Hits', t('na')); put('#c5P', t('na')); putHTML('#c5Say', t('ch5.say.none'));
    } else {
      put('#c5Hits', t('ch5.hits', { h: S.hits, n: S.done })); put('#c5P', pct(S.pLow, S.pLow < 0.01 ? 2 : 1));
      const key = demo ? 'demo' : S.pLow < 0.05 ? 'low' : S.done < Q ? 'part' : S.hits >= 9 ? 'good' : 'mid';
      putHTML('#c5Say', t('ch5.say.' + key, { h: S.hits, n: S.done, p: pct(S.pLow, S.pLow < 0.01 ? 2 : 1) }));
    }
    sim.dirty = true;
  }
  onIn(['c5S'], update);
  for (let i = 0; i < Q; i++) { lo(i).addEventListener('input', () => { demo = false; }); hi(i).addEventListener('input', () => { demo = false; }); }
  document.getElementById('c5Check').addEventListener('click', () => { checked = true; update(); });
  document.getElementById('c5Demo').addEventListener('click', () => { DEMO.forEach(([a, b], i) => { lo(i).value = a; hi(i).value = b; }); checked = true; demo = true; update(); });
  document.getElementById('c5Clear').addEventListener('click', () => { for (let i = 0; i < Q; i++) { lo(i).value = ''; hi(i).value = ''; } checked = false; demo = false; update(); });
  langHooks.push(update); update();
}

/* ───────── ch6: the streak-selection bias ───────── */
{
  const cv = $('#c6Cv');
  let seed = 3;
  const ROWS = 16, REPS = 4000;
  const st = () => { const n = num('c6N'); return { n, k: Math.min(num('c6K'), n - 1) }; };
  const exactCache = {};
  const exact = (n, k) => exactCache[n + '|' + k] || (exactCache[n + '|' + k] = M.streakBias(n, k));
  const sim = reg(cv, {
    draw() {
      const P = st(), rows = M.streakSample(P.n, P.k, ROWS, seed), { c, w, h } = fit(cv);
      const rh = (h - 16) / ROWS, cw = Math.min(26, (w - 90) / P.n), r = Math.min(rh, cw) * 0.36;
      rows.forEach((row, j) => {
        const y = 8 + (j + 0.5) * rh; let run = 0;
        row.seq.forEach((hd, i) => {
          const x = 14 + (i + 0.5) * cw, target = run >= P.k && i > 0;
          dot(c, x, y, r, hd ? C.gold : C.dimfill);
          if (target) { c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.strokeRect(x - r - 2.5, y - r - 2.5, 2 * r + 5, 2 * r + 5); }
          run = hd ? run + 1 : 0;
        });
        c.fillStyle = isFinite(row.share) ? C.ink : C.mute; c.textAlign = 'left';
        c.fillText(isFinite(row.share) ? pct(row.share) : t('na'), 14 + P.n * cw + 12, y);
      });
    },
  });
  function update() {
    const P = st(), E = exact(P.n, P.k), S = M.streakSample(P.n, P.k, REPS, seed + 1000);
    const valid = S.filter(s => isFinite(s.share)), avg = valid.reduce((a, s) => a + s.share, 0) / valid.length;
    put('#c6No', String(P.n)); put('#c6Ko', String(P.k));
    put('#c6Exact', pct(E.expected, 1)); put('#c6Samp', pct(avg, 1)); put('#c6Seqs', E.sequences + ' / ' + E.total); put('#c6True', pct(0.5));
    putHTML('#c6Say', t('ch6.say', { e: pct(E.expected, 1) }));
    sim.dirty = true;
  }
  onIn(['c6N', 'c6K'], update);
  document.getElementById('c6Run').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch7: the file drawer ───────── */
{
  const cv = $('#c7Cv');
  let seed = 5;
  const st = () => ({ d0: num('c7D'), q: num('c7Q') });
  const sim = reg(cv, {
    draw() {
      const P = st(), B = M.pubBias(P), pts = M.funnelSample(P, 260, seed), { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 16, 40, 46], -0.8, 1.6, 0, 0.5);
      // y: standard error, small at the top
      f.Y = se => f.T + (f.B - f.T) * (se - 0) / 0.5;
      xTicks(c, f, [-0.8, -0.4, 0, 0.4, 0.8, 1.2, 1.6].map(v => [v, fmt(v, 1)]));
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), f.R, f.B + 28);
      c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), f.L, f.T - 14);
      // the significance edge d = 1.96·SE
      line(c, [[f.X(0), f.Y(0)], [f.X(1.959964 * 0.45), f.Y(0.45)]], C.line, 1, [3, 4]);
      for (const p of pts) {
        const x = f.X(M.clamp(p.d, -0.8, 1.6)), y = f.Y(p.se);
        if (p.pub) dot(c, x, y, 2.8, C.gold);
        else { c.strokeStyle = 'rgba(163,170,184,.45)'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.stroke(); }
      }
      const placed = [];
      for (const [v, col, lab, yy] of [[P.d0, C.green, t('ch7.cv.true'), 0.47], [B.naive, C.red, t('ch7.cv.pub'), 0.03], [B.pet, C.violet, t('ch7.cv.pet'), 0.09]]) {
        const x = f.X(M.clamp(v, -0.8, 1.6)); line(c, [[x, f.T], [x, f.B]], col, 2, col === C.green ? [] : [6, 4]);
        label(c, lab, x + 5, f.Y(yy), col, placed, f);
      }
    },
  });
  function update() {
    const P = st(), B = M.pubBias(P);
    put('#c7Do', fmt(P.d0, 2)); put('#c7Qo', pct(P.q));
    put('#c7Pub', fmt(B.naive, 2)); put('#c7Pet', fmt(B.pet, 2)); put('#c7Share', pct(B.published));
    put('#c7Infl', P.d0 > 0 ? t('u.x', { v: fmt(B.naive / P.d0, 1) }) : t('na'));
    putHTML('#c7Say', P.d0 > 0 ? t('ch7.say', { d: fmt(P.d0, 2), s: pct(B.published), m: fmt(B.naive, 2), x: t('u.x', { v: fmt(B.naive / P.d0, 1) }) }) : t('ch7.say0', { m: fmt(B.naive, 2) }));
    sim.dirty = true;
  }
  onIn(['c7D', 'c7Q'], update);
  document.getElementById('c7Run').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
