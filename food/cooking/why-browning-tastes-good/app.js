/* Why browned food tastes better: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html). */
(() => {
'use strict';
const M = window.BrowningModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';

/* ───────── language ───────── */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) {} }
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
const degC = (x, d) => t('u.c', { v: fmt(x, d || 0) });
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
const durS = s => !isFinite(s) ? t('u.never') : s < 90 ? t('u.s', { v: fmt(s, 0) }) : t('u.min', { v: fmt(s / 60, 1) });
const durMin = m => !isFinite(m) ? t('u.never') : m < 1.5 ? t('u.s', { v: fmt(m * 60, 0) }) : m < 90 ? t('u.min', { v: fmt(m, m < 10 ? 1 : 0) }) : t('u.h', { v: fmt(m / 60, 1) });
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
function group(ids, attr, onChange) {
  let cur = null;
  ids.forEach(id => { const b = document.getElementById(id); if (b.getAttribute('aria-pressed') === 'true') cur = b.dataset[attr]; });
  ids.forEach(id => document.getElementById(id).addEventListener('click', e => {
    cur = e.currentTarget.dataset[attr];
    ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id)));
    onChange();
  }));
  return () => cur;
}
function memo(fn) { let k = null, v = null; return P => { const key = JSON.stringify(P); if (key !== k) { k = key; v = fn(P); } return v; }; }

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 12); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right';
  for (const [y, s] of items) { const py = f.Y(y); c.fillText(s, f.L - 7, py); c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L - 4, py); c.lineTo(f.L, py); c.stroke(); }
}
function hGrid(c, f, ys) {
  c.strokeStyle = C.grid; c.lineWidth = 1;
  for (const y of ys) { const py = f.Y(y); c.beginPath(); c.moveTo(f.L, py); c.lineTo(f.R, py); c.stroke(); }
}
// top margin for a chart whose legend stands above the title of its vertical axis: legend rows, then the title, then the plot
const headroom = (c, w, left, items) => legend(c, left + 8, 12, items, w - 16, true) + 30;
// draws the legend (or, with dry = true, only measures it) and returns the y of its last row
function legend(c, x, y, items, wMax, dry) {
  c.font = FONT; c.textAlign = 'left';
  if (wMax) x = Math.min(x, wMax - 8 - Math.max(...items.map(q => c.measureText(q[1]).width))); // the longest entry ends 8 px before the canvas edge
  let cx = x, cy = y;
  for (const [col, txt] of items) {
    const w = 18 + c.measureText(txt).width + 14;
    if (wMax && cx + w > wMax && cx > x) { cx = x; cy += 18; }
    if (dry) { cx += w; continue; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 12, cy); c.stroke();
    c.fillStyle = C.mute; c.fillText(txt, cx + 16, cy);
    cx += w;
  }
  return cy;
}

/* ───────── Ch 3: Surface-drying sear simulator ───────── */
const getWet = group(['c3Dry', 'c3Damp', 'c3Wet'], 'w', () => sim3.dirty = true);
const run3 = memo(([wet, panT]) => M.searFrom('fridge', panT, wet));
function read3() {
  const wet = getWet(), panT = num('c3Pan');
  put('#c3Pano', degC(panT));
  const r = run3([wet, panT]);
  const steady = M.crustSteady(panT);
  put('#c3Td', durS(r.tDry));
  put('#c3Tg', durS(r.tGold));
  put('#c3Ts', degC(steady));
  put('#c3Gr', isFinite(r.greyGold) ? t('u.mm', { v: fmt(r.greyGold, 1) }) : '—');
  const key = !isFinite(r.tGold) ? 'ch3.say.never' : (wet === 'wet' ? 'ch3.say.wet' : 'ch3.say.dry');
  putHTML('#c3Say', t(key, { w: t('ui.wet.' + wet), p: degC(panT), td: durS(r.tDry), tg: durS(r.tGold), ts: degC(steady) }));
}
const sim3 = reg([$('#c3Cv'), $('#c3Cv2')], {
  draw() {
    read3();
    const wet = getWet(), panT = num('c3Pan'), r = run3([wet, panT]);
    // Top canvas: Crust T(t) and Browning index B(t)
    {
      const { c, w, h } = fit($('#c3Cv'));
      const tMax = Math.min(600, Math.max(180, isFinite(r.tGold) ? r.tGold * 1.45 : 360));
      const yMax = Math.max(220, panT + 10);
      const items = [[C.red, t('ch3.cv.t')], [C.gold, t('ch3.cv.b')], [C.cyan, '100 °C']];
      const f = frame(0, 0, w, h, [headroom(c, w, 48, items), 48, 42, 48], 0, tMax, 0, yMax);
      hGrid(c, f, [100, 150, 200]);
      // 100 °C line
      c.save(); c.setLineDash([4, 4]); c.strokeStyle = C.cyan; c.beginPath(); c.moveTo(f.L, f.Y(100)); c.lineTo(f.R, f.Y(100)); c.stroke(); c.restore();
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const xStep = tMax <= 240 ? 60 : 120;
      const xt = []; for (let x = 0; x <= tMax; x += xStep) xt.push([x, fmt(x, 0)]);
      xTicks(c, f, xt);
      yTicks(c, f, [[0, '0'], [100, '100'], [150, '150'], [200, '200']]);
      // Crust T curve
      c.strokeStyle = C.red; c.lineWidth = 2.5; c.beginPath();
      let started = false;
      for (const [tt, Tc] of r.hist) {
        if (tt > tMax) break;
        const px = f.X(tt), py = f.Y(Tc);
        if (!started) { c.moveTo(px, py); started = true; } else c.lineTo(px, py);
      }
      c.stroke();
      // Browning index B scaled to yMax/2.5 (so B=1 is at 40% height, B=2.5 at top)
      const bY = b => f.Y(Math.min(2.5, b) / 2.5 * yMax);
      c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath();
      started = false;
      for (const [tt, , B] of r.hist) {
        if (tt > tMax) break;
        const px = f.X(tt), py = bY(B);
        if (!started) { c.moveTo(px, py); started = true; } else c.lineTo(px, py);
      }
      c.stroke();
      // Right axis ticks for B
      c.fillStyle = C.gold; c.font = FONT; c.textAlign = 'left';
      c.fillText('B=1', f.R + 6, bY(1));
      c.fillText('B=2', f.R + 6, bY(2));
      if (isFinite(r.tGold) && r.tGold <= tMax) {
        const gx = f.X(r.tGold), gy = bY(1);
        c.fillStyle = C.gold; c.beginPath(); c.arc(gx, gy, 4.5, 0, Math.PI * 2); c.fill();
      }
      if (isFinite(r.tDry) && r.tDry <= tMax) {
        const dx = f.X(r.tDry), dy = f.Y(100);
        c.fillStyle = C.cyan; c.beginPath(); c.arc(dx, dy, 4.5, 0, Math.PI * 2); c.fill();
      }
      legend(c, f.L + 8, 12, items, w - 16);
    }
    // Bottom canvas: depth profile at tGold (or end)
    {
      const { c, w, h } = fit($('#c3Cv2'));
      const prof = r.profGold || r.T;
      const depthMm = M.SEAR.depth * 1000;
      const yMax = Math.max(200, panT);
      const f = frame(0, 0, w, h, [26, 20, 40, 48], 0, depthMm, 0, yMax);
      hGrid(c, f, [70, 100]);
      // 70 °C grey-band line
      c.save(); c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.beginPath(); c.moveTo(f.L, f.Y(70)); c.lineTo(f.R, f.Y(70)); c.stroke(); c.restore();
      axes(c, f, t('ch3.cv2.x'), t('ch3.cv2.y'));
      xTicks(c, f, [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20'], [25, '25']]);
      yTicks(c, f, [[0, '0'], [70, '70'], [100, '100'], [200, '200']]);
      c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath();
      for (let i = 0; i < prof.length; i++) {
        const xmm = (i + 0.5) * M.SEAR.dx * 1000;
        const px = f.X(xmm), py = f.Y(prof[i]);
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch3.cv2.grey'), f.R, f.Y(70) - 10);
    }
  }
});
onIn(['c3Pan'], () => sim3.dirty = true);

/* ───────── Ch 4: Arrhenius rate & Q10 ───────── */
function read4() {
  const T = num('c4T'), Ea = num('c4Ea');
  put('#c4To', degC(T));
  put('#c4Eao', t('u.kj', { v: fmt(Ea, 0) }));
  const r150 = M.rateRel(T, Ea, 150), r100 = M.rateRel(T, Ea, 100);
  const gT = M.goldenTime(T, Ea) / 60, q = M.q10(T, Ea);
  put('#c4R', t('u.x', { v: fmt(r150, r150 < 1 ? 2 : 1) }));
  put('#c4G', durMin(gT));
  put('#c4Q', t('u.x', { v: fmt(q, 2) }));
  put('#c4R100', t('u.x', { v: fmt(r100, r100 >= 10 ? 0 : 1) }));
  putHTML('#c4Say', t(Ea >= 80 ? 'ch4.say.steep' : 'ch4.say.flat', { t: degC(T), ea: fmt(Ea, 0), q: fmt(q, 2), g: durMin(gT) }));
}
const sim4 = reg($('#c4Cv'), {
  draw() {
    read4();
    const Tcur = num('c4T'), Ea = num('c4Ea');
    const { c, w, h } = fit($('#c4Cv'));
    // Plot log10(rateRel vs 150 °C) from 100 to 220 °C
    const yMin = -2.5, yMax = 2.5;
    const items = [[C.gold, t('ch4.cv.cur', { ea: fmt(Ea, 0) })], [C.mute, t('ch4.cv.def')]];
    const f = frame(0, 0, w, h, [headroom(c, w, 54, items), 22, 42, 54], 100, 220, yMin, yMax);
    hGrid(c, f, [-2, -1, 0, 1, 2]);
    axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    xTicks(c, f, [[100, '100'], [120, '120'], [140, '140'], [160, '160'], [180, '180'], [200, '200'], [220, '220']]);
    yTicks(c, f, [[-2, '0.01×'], [-1, '0.1×'], [0, '1×'], [1, '10×'], [2, '100×']]);
    // Default Ea=109 reference dashed
    c.save(); c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath();
    for (let T = 100; T <= 220; T += 2) {
      const ly = Math.max(yMin, Math.min(yMax, Math.log10(M.rateRel(T, M.ARR.Ea, 150))));
      if (T === 100) c.moveTo(f.X(T), f.Y(ly)); else c.lineTo(f.X(T), f.Y(ly));
    }
    c.stroke(); c.restore();
    // Active Ea curve
    c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath();
    for (let T = 100; T <= 220; T += 2) {
      const ly = Math.max(yMin, Math.min(yMax, Math.log10(M.rateRel(T, Ea, 150))));
      if (T === 100) c.moveTo(f.X(T), f.Y(ly)); else c.lineTo(f.X(T), f.Y(ly));
    }
    c.stroke();
    // Cursor dot
    const curY = Math.max(yMin, Math.min(yMax, Math.log10(M.rateRel(Tcur, Ea, 150))));
    c.fillStyle = C.red; c.beginPath(); c.arc(f.X(Tcur), f.Y(curY), 5, 0, Math.PI * 2); c.fill();
    legend(c, f.L + 8, 12, items, w - 16);
  }
});
onIn(['c4T', 'c4Ea'], () => sim4.dirty = true);

/* ───────── Ch 5: pH & free amine fraction ───────── */
const pHIds = ['c5Lem', 'c5Meat', 'c5Wat', 'c5Soda', 'c5Egg', 'c5Baked'];
pHIds.forEach(id => document.getElementById(id).addEventListener('click', e => {
  document.getElementById('c5Ph').value = e.currentTarget.dataset.ph;
  pHIds.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id)));
  sim5.dirty = true;
}));
function read5() {
  const pH = num('c5Ph');
  put('#c5Pho', 'pH ' + fmt(pH, 1));
  const fr = M.amineFrac(pH, M.PKA.lysine);
  const mult = M.phFactor(pH, M.PKA.lysine, 6);
  const deg = M.degreesFor(mult, 150);
  put('#c5Fr', fr >= 0.01 ? pct(fr, 1) : pct(fr, 4));
  put('#c5Mu', t('u.x', { v: fmt(mult, mult >= 10 ? 0 : mult >= 1 ? 1 : 3) }));
  put('#c5Deg', (mult >= 1 ? '+' : '') + degC(mult >= 1 ? deg : -M.degreesFor(1 / mult, 150), 0));
  const key = pH < 5.5 ? 'ch5.say.acid' : (pH < 7.5 ? 'ch5.say.neutral' : 'ch5.say.alkali');
  putHTML('#c5Say', t(key, { ph: fmt(pH, 1), mu: fmt(mult, mult >= 10 ? 0 : 2), deg: fmt(Math.abs(mult >= 1 ? deg : M.degreesFor(1 / mult, 150)), 0) }));
}
const sim5 = reg($('#c5Cv'), {
  draw() {
    read5();
    const pH = num('c5Ph');
    const { c, w, h } = fit($('#c5Cv'));
    const items = [[C.green, 'Lys (pKa 10.5)'], [C.cyan, 'α-NH₂ (pKa 9.6)']];
    const f = frame(0, 0, w, h, [headroom(c, w, 52, items), 20, 42, 52], 2, 13.5, 0, 100);
    hGrid(c, f, [25, 50, 75, 100]);
    axes(c, f, 'pH', t('ch5.cv.y'));
    xTicks(c, f, [[2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12']]);
    yTicks(c, f, [[0, '0%'], [25, '25%'], [50, '50%'], [75, '75%'], [100, '100%']]);
    // alpha-amino (pKa 9.6)
    c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath();
    for (let x = 2; x <= 13.5; x += 0.1) {
      const y = M.amineFrac(x, M.PKA.alpha) * 100;
      if (x === 2) c.moveTo(f.X(x), f.Y(y)); else c.lineTo(f.X(x), f.Y(y));
    }
    c.stroke();
    // lysine (pKa 10.5)
    c.strokeStyle = C.green; c.lineWidth = 2.5; c.beginPath();
    for (let x = 2; x <= 13.5; x += 0.1) {
      const y = M.amineFrac(x, M.PKA.lysine) * 100;
      if (x === 2) c.moveTo(f.X(x), f.Y(y)); else c.lineTo(f.X(x), f.Y(y));
    }
    c.stroke();
    // current pH marker
    c.save(); c.setLineDash([4, 4]); c.strokeStyle = C.gold; c.beginPath(); c.moveTo(f.X(pH), f.T); c.lineTo(f.X(pH), f.B); c.stroke(); c.restore();
    const curY = M.amineFrac(pH, M.PKA.lysine) * 100;
    c.fillStyle = C.gold; c.beginPath(); c.arc(f.X(pH), f.Y(curY), 5, 0, Math.PI * 2); c.fill();
    legend(c, f.L + 8, 12, items, w - 16);
  }
});
onIn(['c5Ph'], () => {
  const v = num('c5Ph');
  pHIds.forEach(j => { const b = document.getElementById(j); b.setAttribute('aria-pressed', String(Math.abs(Number(b.dataset.ph) - v) < 0.05)); });
  sim5.dirty = true;
});

/* ───────── Ch 6: Aroma window P -> A -> C ───────── */
function read6() {
  const T = num('c6T'), Ea2 = num('c6Ea2');
  put('#c6To', degC(T));
  put('#c6Ea2o', t('u.kj', { v: fmt(Ea2, 0) }));
  const r = M.aroma(T, { Ea2 });
  put('#c6Tp', durMin(r.tPeak));
  put('#c6Pk', pct(r.peak, 0));
  put('#c6Wn', durMin(r.width));
  put('#c6Bu', durMin(r.tBurnt));
  putHTML('#c6Say', t(r.width < 2 ? 'ch6.say.narrow' : 'ch6.say.wide', { t: degC(T), tp: durMin(r.tPeak), pk: pct(r.peak, 0), w: durMin(r.width) }));
}
const sim6 = reg($('#c6Cv'), {
  draw() {
    read6();
    const T = num('c6T'), Ea2 = num('c6Ea2'), r = M.aroma(T, { Ea2 });
    const { c, w, h } = fit($('#c6Cv'));
    const tMax = Math.max(2, Math.min(60, r.tBurnt * 1.4));
    const items = [[C.cyan, t('ch6.cv.p')], [C.gold, t('ch6.cv.a')], [C.red, t('ch6.cv.c')]];
    const f = frame(0, 0, w, h, [headroom(c, w, 48, items), 20, 42, 48], 0, tMax, 0, 100);
    hGrid(c, f, [25, 50, 75, 100]);
    // Shade 80%-peak aroma window
    c.fillStyle = 'rgba(233,185,73,0.13)';
    const xLo = f.X(Math.min(tMax, r.lo)), xHi = f.X(Math.min(tMax, r.hi));
    c.fillRect(xLo, f.T, Math.max(1, xHi - xLo), f.B - f.T);
    axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    const step = tMax <= 4 ? 1 : tMax <= 12 ? 2 : tMax <= 30 ? 5 : 10;
    const xt = []; for (let x = 0; x <= tMax + 1e-9; x += step) xt.push([x, fmt(x, 0)]);
    xTicks(c, f, xt);
    yTicks(c, f, [[0, '0%'], [25, '25%'], [50, '50%'], [75, '75%'], [100, '100%']]);
    const drawCurve = (fn, col) => {
      c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath();
      for (let i = 0; i <= 120; i++) {
        const tm = tMax * i / 120, px = f.X(tm), py = f.Y(fn(tm) * 100);
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
    };
    drawCurve(r.P, C.cyan);
    drawCurve(r.A, C.gold);
    drawCurve(r.C, C.red);
    legend(c, f.L + 8, 12, items, w - 16);
  }
});
onIn(['c6T', 'c6Ea2'], () => sim6.dirty = true);

/* ───────── Ch 7: Fridge vs low-oven reverse sear ───────── */
const getStart7 = group(['c7Fridge', 'c7Oven'], 's', () => sim7.dirty = true);
const run7 = memo(([st, panT]) => M.searFrom(st, panT, 'damp'));
function read7() {
  const st = getStart7(), panT = num('c7Pan');
  put('#c7Pano', degC(panT));
  const r = run7([st, panT]);
  put('#c7Td', durS(r.tDry));
  put('#c7Tg', durS(r.tGold));
  put('#c7Gr', isFinite(r.greyGold) ? t('u.mm', { v: fmt(r.greyGold, 1) }) : '—');
  putHTML('#c7Say', t(st === 'oven' ? 'ch7.say.oven' : 'ch7.say.fridge', { p: degC(panT), td: durS(r.tDry), tg: durS(r.tGold), gr: isFinite(r.greyGold) ? fmt(r.greyGold, 1) : '—' }));
}
const sim7 = reg($('#c7Cv'), {
  draw() {
    read7();
    const st = getStart7(), panT = num('c7Pan');
    const rF = run7(['fridge', panT]), rO = run7(['oven', panT]);
    const { c, w, h } = fit($('#c7Cv'));
    const depthMm = M.SEAR.depth * 1000;
    const yMax = Math.max(200, panT);
    const items = [[C.cyan, t('ui.start.fridge')], [C.gold, t('ui.start.oven')]];
    const f = frame(0, 0, w, h, [headroom(c, w, 48, items), 20, 42, 48], 0, depthMm, 0, yMax);
    hGrid(c, f, [70, 100, 150]);
    c.save(); c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.beginPath(); c.moveTo(f.L, f.Y(70)); c.lineTo(f.R, f.Y(70)); c.stroke(); c.restore();
    axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    xTicks(c, f, [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20'], [25, '25']]);
    yTicks(c, f, [[0, '0'], [70, '70'], [100, '100'], [150, '150'], [200, '200']]);
    const drawProf = (r, col, active) => {
      const prof = r.profGold || r.T;
      c.save(); if (!active) c.globalAlpha = 0.4;
      c.strokeStyle = col; c.lineWidth = active ? 2.5 : 1.8; c.beginPath();
      for (let i = 0; i < prof.length; i++) {
        const xmm = (i + 0.5) * M.SEAR.dx * 1000;
        if (i === 0) c.moveTo(f.X(xmm), f.Y(prof[i])); else c.lineTo(f.X(xmm), f.Y(prof[i]));
      }
      c.stroke(); c.restore();
    };
    drawProf(rF, C.cyan, st === 'fridge');
    drawProf(rO, C.gold, st === 'oven');
    legend(c, f.L + 8, 12, items, w - 16);
  }
});
onIn(['c7Pan'], () => sim7.dirty = true);

/* ───────── Ch 9: Overcooking & burnt fraction ───────── */
function read9() {
  const T = num('c9T'), tm = num('c9Tm');
  put('#c9To', degC(T));
  put('#c9Tmo', t('u.min', { v: fmt(tm, 1) }));
  const r = M.aroma(T);
  const A = r.A(tm), Cval = r.C(tm);
  put('#c9A', pct(A, 0));
  put('#c9C', pct(Cval, 0));
  put('#c9Tb', durMin(r.tBurnt));
  const key = Cval >= 1 / 3 ? 'ch9.say.burnt' : (Cval >= 0.1 ? 'ch9.say.warn' : 'ch9.say.safe');
  putHTML('#c9Say', t(key, { t: degC(T), tm: fmt(tm, 1), c: pct(Cval, 0), tb: durMin(r.tBurnt) }));
}
const sim9 = reg($('#c9Cv'), {
  draw() {
    read9();
    const T = num('c9T'), tm = num('c9Tm'), r = M.aroma(T);
    const { c, w, h } = fit($('#c9Cv'));
    const tMax = 15;
    const items = [[C.gold, t('ch6.cv.a')], [C.red, t('ch6.cv.c')]];
    const f = frame(0, 0, w, h, [headroom(c, w, 48, items), 20, 42, 48], 0, tMax, 0, 100);
    hGrid(c, f, [33.3, 50, 75, 100]);
    c.save(); c.setLineDash([4, 4]); c.strokeStyle = C.red; c.beginPath(); c.moveTo(f.L, f.Y(33.3)); c.lineTo(f.R, f.Y(33.3)); c.stroke(); c.restore();
    axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    xTicks(c, f, [[0, '0'], [3, '3'], [6, '6'], [9, '9'], [12, '12'], [15, '15']]);
    yTicks(c, f, [[0, '0%'], [33.3, '33%'], [50, '50%'], [100, '100%']]);
    const drawCurve = (fn, col) => {
      c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath();
      for (let i = 0; i <= 120; i++) {
        const x = tMax * i / 120;
        if (i === 0) c.moveTo(f.X(x), f.Y(fn(x) * 100)); else c.lineTo(f.X(x), f.Y(fn(x) * 100));
      }
      c.stroke();
    };
    drawCurve(r.A, C.gold);
    drawCurve(r.C, C.red);
    // Current time marker
    c.save(); c.setLineDash([3, 3]); c.strokeStyle = C.ink; c.beginPath(); c.moveTo(f.X(tm), f.T); c.lineTo(f.X(tm), f.B); c.stroke(); c.restore();
    c.fillStyle = C.red; c.beginPath(); c.arc(f.X(tm), f.Y(r.C(tm) * 100), 5, 0, Math.PI * 2); c.fill();
    legend(c, f.L + 8, 12, items, w - 16);
  }
});
onIn(['c9T', 'c9Tm'], () => sim9.dirty = true);

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
