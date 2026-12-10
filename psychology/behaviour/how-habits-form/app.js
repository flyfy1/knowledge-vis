/* How habits form, and why they are hard to break: i18n runtime, wiring and drawing. All visible text comes from
   copy.*.js (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html). The runtime head follows psychology/decision/why-we-choose-badly/app.js. */
(() => {
'use strict';
const M = window.HabitModels;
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
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const chk = id => document.getElementById(id).checked;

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

/* ───────── ch1: goal-directed vs habitual control ───────── */
{
  const cv = $('#c1Cv');
  const st = () => ({ N: Math.round(Math.pow(10, num('c1N'))) });
  const sim = reg(cv, {
    draw() {
      const P = st(), D = M.devalue(P.N), { c, w, h } = fit(cv);
      const top = frame(w, h * 0.58, [26, 16, 34, 46], 1, 3.5, 0, 1);
      yTicks(c, top, [0, 0.5, 1].map(v => [v, fmt(v, 1)]));
      xTicks(c, top, [[1, '10'], [2, '100'], [3, '1,000'], [3.5, '3,162']]);
      axes(c, top, t('ch1.cv.x'), t('ch1.cv.w'));
      const pts = []; for (let i = 0; i <= 120; i++) { const lx = 1 + 2.5 * i / 120; pts.push([top.X(lx), top.Y(M.habitWeight(Math.pow(10, lx)))]); }
      line(c, pts, C.violet, 2.5);
      dot(c, top.X(Math.log10(P.N)), top.Y(D.w), 5, C.ink);
      // bars
      const y0 = h * 0.58 + 6, bh = h - y0 - 30, bw = Math.min(90, w * 0.18), gap = Math.min(80, w * 0.12);
      const xs = [w / 2 - bw - gap / 2, w / 2 + gap / 2];
      [[D.rCtrl, C.mute, t('ch1.cv.ctrl')], [D.rDev, C.gold, t('ch1.cv.dev')]].forEach(([v, col, lab], i) => {
        c.fillStyle = C.dimfill; c.fillRect(xs[i], y0, bw, bh);
        c.fillStyle = col; c.fillRect(xs[i], y0 + bh * (1 - v), bw, bh * v);
        c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(lab, xs[i] + bw / 2, y0 + bh + 14);
      });
    },
  });
  function update() {
    const P = st(), D = M.devalue(P.N);
    put('#c1No', t('u.n', { v: fmt(P.N, 0) }));
    put('#c1W', fmt(D.w, 2)); put('#c1Ctrl', pct(D.rCtrl)); put('#c1Dev', pct(D.rDev)); put('#c1Ratio', pct(D.ratio));
    const key = D.ratio < 0.3 ? 'goal' : D.ratio > 0.7 ? 'habit' : 'mix';
    putHTML('#c1Say', t('ch1.say.' + key, { n: fmt(P.N, 0), w: fmt(D.w, 2), r: pct(D.ratio) }));
    sim.dirty = true;
  }
  onIn(['c1N'], update);
  langHooks.push(update); update();
}

/* ───────── ch2: TD prediction error ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ n: num('c2N'), alpha: num('c2A'), omit: chk('c2Omit') });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.td(P.n, P), K = M.CH2.K, { c, w, h } = fit(cv);
      const f = frame(w, h, [20, 16, 40, 46], -0.5, K + 1.5, -1.1, 1.1);
      yTicks(c, f, [-1, -0.5, 0, 0.5, 1].map(v => [v, fmt(v, 1)]));
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch2.cv.x'), f.R, f.B + 28);
      const bw = (f.X(1) - f.X(0)) * 0.6;
      R.delta.forEach((d, i) => {
        const x = f.X(i), y0 = f.Y(0), y1 = f.Y(d);
        c.fillStyle = i === 0 ? C.cyan : i === K + 1 ? C.gold : C.violet;
        c.fillRect(x - bw / 2, Math.min(y0, y1), bw, Math.max(1, Math.abs(y1 - y0)));
      });
      c.textAlign = 'center'; c.fillStyle = C.cyan; c.fillText(t('ch2.cv.cue'), f.X(0), f.B + 12);
      c.fillStyle = C.gold; c.fillText(t('ch2.cv.rew'), f.X(K + 1), f.B + 12);
    },
  });
  function update() {
    const P = st(), R = M.td(P.n, P), x = M.tdCross(P);
    put('#c2No', fmt(P.n, 0)); put('#c2Ao', fmt(P.alpha, 2));
    put('#c2Cue', fmt(R.cue, 2)); put('#c2Rew', fmt(R.reward, 2)); put('#c2Cross', isFinite(x) ? fmt(x, 0) : t('na'));
    const key = P.omit && P.n > 1 ? 'omit' : R.cue < 0.1 && R.reward > 0.5 ? 'early' : R.cue > 0.9 && R.reward < 0.1 ? 'late' : 'mid';
    putHTML('#c2Say', t('ch2.say.' + key, { n: fmt(P.n, 0), c: fmt(R.cue, 2), r: fmt(R.reward, 2) }));
    sim.dirty = true;
  }
  onIn(['c2N', 'c2A'], update); document.getElementById('c2Omit').addEventListener('change', update);
  langHooks.push(update); update();
}

/* ───────── ch3: habit curves ───────── */
{
  const cv = $('#c3Cv');
  const snap = (v, x) => (Math.abs(v - x) < 0.006 ? x : v);
  const st = () => ({ median: num('c3Med'), sigma: snap(num('c3Sig'), M.CH3.sigma), myth: chk('c3Myth') });
  const sim = reg(cv, {
    draw() {
      const P = st(), ppl = M.people(P, 11), { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 16, 40, 46], 0, M.CH3.horizon, 0, 1);
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v, 2)]));
      xTicks(c, f, [0, 50, 100, 150, 200, 250, 300].map(v => [v, String(v)]));
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      c.globalAlpha = 0.45;
      for (const t95 of ppl) { const pts = []; for (let d = 0; d <= M.CH3.horizon; d += 3) pts.push([f.X(d), f.Y(M.strength(d, t95))]); line(c, pts, C.mute, 1); }
      c.globalAlpha = 1;
      for (const t95 of ppl) if (t95 <= M.CH3.horizon) dot(c, f.X(t95), f.Y(0.95), 2.6, t95 <= 21 ? C.red : C.cyan);
      const med = []; for (let d = 0; d <= M.CH3.horizon; d += 2) med.push([f.X(d), f.Y(M.strength(d, P.median))]);
      line(c, med, C.gold, 2.5);
      const placed = [];
      label(c, t('ch3.cv.med'), f.X(P.median) + 6, f.Y(M.strength(P.median, P.median)) + 16, C.gold, placed, f);
      if (P.myth) { line(c, [[f.X(21), f.T], [f.X(21), f.B]], C.red, 1.5, [5, 4]); label(c, t('ch3.cv.myth'), f.X(21) + 4, f.B - 12, C.red, placed, f); }
    },
  });
  function update() {
    const P = st();
    put('#c3Medo', fmt(P.median, 0)); put('#c3Sigo', fmt(P.sigma, 2));
    const a = M.shareBy(21, P), b = M.strength(21, P.median), d = M.dayFor(0.9, P);
    put('#c3By21', pct(a)); put('#c3S21', pct(b)); put('#c3D90', t('u.d', { v: fmt(d, 0) })); put('#c3By100', pct(M.shareBy(100, P)));
    putHTML('#c3Say', t('ch3.say', { m: fmt(P.median, 0), s: fmt(P.sigma, 2), a: pct(a), b: pct(b), d: fmt(d, 0) }));
    sim.dirty = true;
  }
  onIn(['c3Med', 'c3Sig'], update); document.getElementById('c3Myth').addEventListener('change', update);
  langHooks.push(update); update();
}

/* ───────── ch4: schedules ───────── */
{
  const cv = $('#c4Cv');
  const st = () => ({ n: num('c4N'), alpha: num('c4A') });
  const sim = reg(cv, {
    draw() {
      const P = st(), S = M.schedules(P), { c, w, h } = fit(cv);
      const kMax = Math.max(10, Math.ceil(S.vr * 1.3));
      const f = frame(w, h, [26, 16, 40, 46], 0, kMax, -3, 0); // log10 probability
      yTicks(c, f, [[0, '1'], [-1, '0.1'], [-2, '0.01'], [-3, '0.001']]);
      const step = kMax > 100 ? 50 : kMax > 40 ? 20 : kMax > 20 ? 10 : 5;
      const ticks = []; for (let k = 0; k <= kMax; k += step) ticks.push([k, String(k)]);
      xTicks(c, f, ticks);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      const lg = p => Math.max(-3, Math.log10(Math.max(p, 1e-12)));
      const placed = [];
      line(c, [[f.X(0), f.Y(lg(P.alpha))], [f.X(kMax), f.Y(lg(P.alpha))]], C.red, 1.5, [5, 4]);
      label(c, t('ch4.cv.th'), f.X(kMax) - 4, f.Y(lg(P.alpha)) - 12, C.red, placed, f, 'right');
      for (const [kind, col, lab, q] of [['fr', C.cyan, t('ch4.cv.fr'), S.fr], ['vr', C.gold, t('ch4.cv.vr'), S.vr]]) {
        const pts = []; for (let i = 0; i <= 200; i++) { const k = kMax * i / 200; pts.push([f.X(k), f.Y(lg(M.survive(k, kind, P)))]); }
        line(c, pts, col, 2.5);
        dot(c, f.X(q), f.Y(lg(P.alpha)), 5, col);
        label(c, lab, f.X(q) + 6, f.Y(lg(P.alpha)) + 16, col, placed, f);
      }
    },
  });
  function update() {
    const P = st(), S = M.schedules(P);
    put('#c4No', fmt(P.n, 0)); put('#c4Ao', pct(P.alpha));
    put('#c4Fr', t('u.n', { v: fmt(S.fr, 0) })); put('#c4Vr', t('u.n', { v: fmt(S.vr, 0) })); put('#c4Ratio', t('u.x', { v: fmt(S.ratio, 1) }));
    putHTML('#c4Say', t('ch4.say.' + (P.n === 1 ? 'crf' : 'gap'), { n: fmt(P.n, 0), a: pct(P.alpha), f: fmt(S.fr, 0), v: fmt(S.vr, 0), x: t('u.x', { v: fmt(S.ratio, 1) }) }));
    sim.dirty = true;
  }
  onIn(['c4N', 'c4A'], update);
  langHooks.push(update); update();
}

/* ───────── ch5: context and intention ───────── */
{
  const cv = $('#c5Cv');
  const st = () => ({ h: num('c5H'), g: num('c5G'), m0: num('c5M'), days: num('c5D') });
  const sim = reg(cv, {
    draw() {
      const P = st(), T = M.trajectory(Object.assign({}, P, { horizon: 180 })), old = M.act(P.h, 1, P.g), { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 16, 40, 46], 0, 180, 0, 1);
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v * 100, 0) + '%']));
      xTicks(c, f, [0, 30, 60, 90, 120, 150, 180].map(v => [v, String(v)]));
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      const placed = [];
      line(c, [[f.X(0), f.Y(old)], [f.X(180), f.Y(old)]], C.mute, 1.5, [5, 4]);
      label(c, t('ch5.cv.old'), f.X(180) - 4, f.Y(old) - 12, C.mute, placed, f, 'right');
      line(c, T.p.map((p, d) => [f.X(d), f.Y(p)]), C.gold, 2.5);
      label(c, t('ch5.cv.new'), f.X(4), f.Y(T.p[0]) + 14, C.gold, placed, f);
      line(c, [[f.X(P.days), f.T], [f.X(P.days), f.B]], C.cyan, 1, [3, 3]);
      dot(c, f.X(P.days), f.Y(T.p[P.days]), 5, C.ink);
    },
  });
  function update() {
    const P = st(), R = M.context(P);
    put('#c5Ho', fmt(P.h, 2)); put('#c5Go', fmt(P.g, 2)); put('#c5Mo', fmt(P.m0, 2)); put('#c5Do', t('u.d', { v: fmt(P.days, 0) }));
    put('#c5Old', pct(R.old)); put('#c5Now', pct(R.now)); put('#c5M2', fmt(R.m, 2)); put('#c5Share', pct(R.shareNow));
    putHTML('#c5Say', t('ch5.say', { o: pct(R.old), so: pct(R.shareOld), d: fmt(P.days, 0), n: pct(R.now), sn: pct(R.shareNow) }));
    sim.dirty = true;
  }
  onIn(['c5H', 'c5G', 'c5M', 'c5D'], update);
  langHooks.push(update); update();
}

/* ───────── ch6: friction ───────── */
{
  const cv = $('#c6Cv');
  const st = () => ({ H: num('c6H'), fA: num('c6FA'), fB: num('c6FB') });
  const sim = reg(cv, {
    draw() {
      const P = st(), F = M.friction(P), { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 16, 40, 46], -5, 5, 0, 1);
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v * 100, 0) + '%']));
      xTicks(c, f, [-4, -2, 0, 2, 4].map(v => [v, fmt(v, 0)]));
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      const pts = []; for (let i = 0; i <= 160; i++) { const x = -5 + 10 * i / 160; pts.push([f.X(x), f.Y(M.logistic(x))]); }
      line(c, pts, C.ink, 2);
      const x0 = M.clamp(P.H, -5, 5), x1 = M.clamp(P.H - P.fA + P.fB, -5, 5);
      const placed = [];
      line(c, [[f.X(x0), f.Y(F.before)], [f.X(x1), f.Y(F.after)]], C.gold, 1.5, [4, 3]);
      dot(c, f.X(x0), f.Y(F.before), 6, C.mute); dot(c, f.X(x1), f.Y(F.after), 6, C.gold);
      label(c, t('ch6.cv.before'), f.X(x0) + 8, f.Y(F.before) - 14, C.mute, placed, f);
      label(c, t('ch6.cv.after'), f.X(x1) - 8, f.Y(F.after) + 16, C.gold, placed, f, 'right');
    },
  });
  function update() {
    const P = st(), F = M.friction(P);
    put('#c6Ho', fmt(P.H, 1)); put('#c6FAo', fmt(P.fA, 1)); put('#c6FBo', fmt(P.fB, 1));
    const pp = v => t('u.pp', { v: fmt(v * 100, 0) });
    put('#c6Before', pct(F.before)); put('#c6After', pct(F.after)); put('#c6Drop', pp(F.drop)); put('#c6Slope', pp(F.slope));
    putHTML('#c6Say', t('ch6.say', { h: fmt(P.H, 1), b: pct(F.before), a: pct(F.after), d: pp(F.drop), s: pp(F.slope) }));
    sim.dirty = true;
  }
  onIn(['c6H', 'c6FA', 'c6FB'], update);
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
