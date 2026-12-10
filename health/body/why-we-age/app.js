/* Why we age: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.AgeingModels;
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
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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

/* ───────── ch1: Gompertz–Makeham ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const read = () => ({ A: num('c1A'), g30: num('c1G'), D: num('c1D') });
  function sync() {
    const P = read(), G = M.gm(P);
    put('#c1Ao', fmt(P.A * 100, 2) + '%');
    put('#c1Go', fmt(P.g30 * 100, 2) + '%');
    put('#c1Do', u('yrs', fmt(P.D, 1)));
    put('#c1H30', fmt(G.h30 * 100, 2) + '%');
    put('#c1H80', fmt(G.h80 * 100, 1) + '%');
    put('#c1Med', u('yr', fmt(G.median, 1)));
    put('#c1Mode', u('yr', fmt(G.mode, 1)));
    put('#c1S100', fmt(G.s100 * 100, 1) + '%');
    put('#c1P1', u('yr', fmt(G.p1, 1)));
    putHTML('#c1Say', t('ch1.say.line', {
      d: fmt(P.D, 1), med: fmt(G.median, 1), mode: fmt(G.mode, 1), s100: fmt(G.s100 * 100, 1)
    }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const P = read(), G = M.gm(P), B = M.gm();
      const f = frame(w, h, [28, 22, 42, 54], 30, 115, 0, 1);
      c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
      for (const yv of [0, 0.25, 0.5, 0.75, 1]) {
        const yy = f.Y(yv);
        c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke();
        c.textAlign = 'right'; c.fillText(Math.round(yv * 100) + '%', f.L - 8, yy);
      }
      for (let x = 30; x <= 110; x += 20) {
        const xx = f.X(x);
        c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke();
        c.textAlign = 'center'; c.fillText(String(x), xx, f.B + 14);
      }
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      // Baseline S(x) dashed
      c.strokeStyle = C.dimfill; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath();
      for (let x = 30; x <= 115; x += 1) { const xx = f.X(x), yy = f.Y(B.S(x)); x === 30 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); }
      c.stroke(); c.setLineDash([]);
      // Current S(x)
      c.strokeStyle = C.cyan; c.lineWidth = 2.5; c.beginPath();
      for (let x = 30; x <= 115; x += 0.5) { const xx = f.X(x), yy = f.Y(G.S(x)); x === 30 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); }
      c.stroke();
      // Hazard overlay (log10 from 1e-4 to 1)
      const yLog = v => f.B - (f.B - f.T) * M.clamp((Math.log10(Math.max(1e-4, v)) + 4) / 4, 0, 1);
      c.strokeStyle = C.red; c.lineWidth = 2.2; c.beginPath();
      for (let x = 30; x <= 115; x += 0.5) { const xx = f.X(x), yy = yLog(G.h(x)); x === 30 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); }
      c.stroke();
      // Median marker
      if (G.median <= 115) {
        const mx = f.X(G.median), my = f.Y(0.5);
        c.fillStyle = C.gold; c.beginPath(); c.arc(mx, my, 4.5, 0, Math.PI * 2); c.fill();
      }
      legend(c, f, [[C.cyan, t('ch1.cv.surv')], [C.red, t('ch1.cv.haz')], [C.dimfill, t('ch1.cv.base')]]);
    }
  });
  onIn(['c1A', 'c1G', 'c1D'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch2: Hamilton's force of selection ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const read = () => ({ ext: num('c2Ext'), age: num('c2Age'), mat: num('c2Mat') });
  function sync() {
    const P = read(), R = M.sel(P);
    put('#c2Exto', fmt(P.ext * 100, 1) + '%');
    put('#c2Ageo', u('yr', P.age));
    put('#c2Mato', u('yr', P.mat));
    put('#c2S20', fmt(R.s20 * 100, 0) + '%');
    put('#c2Sa', fmt(R.sa * 100, 1) + '%');
    put('#c2Ratio', fmt(R.ratio, 1) + '×');
    put('#c2Alive', fmt(R.alive * 100, 1) + '%');
    put('#c2Blind', u('yr', fmt(R.blind, 0)));
    putHTML('#c2Say', t('ch2.say.line', {
      age: P.age, sa: fmt(R.sa * 100, 1), ratio: fmt(R.ratio, 1), alive: fmt(R.alive * 100, 1)
    }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const P = read(), R = M.sel(P);
      const f = frame(w, h, [28, 18, 42, 54], 0, 100, 0, 1);
      c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
      for (const yv of [0, 0.25, 0.5, 0.75, 1]) {
        const yy = f.Y(yv);
        c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke();
        c.textAlign = 'right'; c.fillText(Math.round(yv * 100) + '%', f.L - 8, yy);
      }
      for (let x = 0; x <= 100; x += 20) {
        const xx = f.X(x);
        c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke();
        c.textAlign = 'center'; c.fillText(String(x), xx, f.B + 14);
      }
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      // Shade selection shadow where s(a) < 0.2
      for (let x = 0; x <= 100; x++) {
        if (R.s(x) < 0.2) {
          c.fillStyle = 'rgba(240,122,109,0.10)';
          c.fillRect(f.X(x), f.T, (f.R - f.L) / 100 + 1, f.B - f.T);
        }
      }
      // Survival to age a under external hazard alone
      c.strokeStyle = C.violet; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath();
      for (let x = 0; x <= 100; x += 1) { const xx = f.X(x), yy = f.Y(Math.exp(-P.ext * x)); x === 0 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); }
      c.stroke(); c.setLineDash([]);
      // Force of selection s(a)
      c.strokeStyle = C.gold; c.lineWidth = 2.6; c.beginPath();
      for (let x = 0; x <= 100; x += 0.5) { const xx = f.X(x), yy = f.Y(R.s(x)); x === 0 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); }
      c.stroke();
      // Marker at chosen age
      const ax = f.X(P.age), ay = f.Y(R.sa);
      c.strokeStyle = C.red; c.lineWidth = 1.2; c.setLineDash([3, 3]);
      c.beginPath(); c.moveTo(ax, f.T); c.lineTo(ax, f.B); c.stroke(); c.setLineDash([]);
      c.fillStyle = C.red; c.beginPath(); c.arc(ax, ay, 5, 0, Math.PI * 2); c.fill();
      legend(c, f, [[C.gold, t('ch2.cv.force')], [C.violet, t('ch2.cv.alive')]]);
    }
  });
  onIn(['c2Ext', 'c2Age', 'c2Mat'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: Antagonistic pleiotropy ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const read = () => ({ b: num('c3B'), c: num('c3C'), late: num('c3Late'), ext: num('c3Ext') });
  function sync() {
    const P = read(), R = M.ap(P);
    put('#c3Bo', '+' + fmt(P.b * 100, 0) + '%');
    put('#c3Co', '+' + fmt(P.c * 100, 1) + '%');
    put('#c3Lateo', u('yr', P.late));
    put('#c3Exto', fmt(P.ext * 100, 1) + '%');
    put('#c3W', fmt(R.w, 3));
    put('#c3Half', R.half != null ? u('gen', fmt(R.half, 0)) : t('na'));
    put('#c3Final', fmt(R.final * 100, 1) + '%');
    put('#c3Lost', u('yrs', fmt(R.lost, 2)));
    let k = 'neutral';
    if (R.w > 1.0005) k = 'fix';
    else if (R.w < 0.9995) k = 'lost';
    putHTML('#c3Say', t('ch3.say.' + k, {
      w: fmt(R.w, 3), half: R.half != null ? fmt(R.half, 0) : '—', lost: fmt(R.lost, 1), final: fmt(R.final * 100, 1)
    }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const P = read(), R = M.ap(P);
      const f = frame(w, h, [28, 18, 42, 54], 0, P.gens || 300, 0, 1);
      c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
      for (const yv of [0, 0.25, 0.5, 0.75, 1]) {
        const yy = f.Y(yv);
        c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke();
        c.textAlign = 'right'; c.fillText(Math.round(yv * 100) + '%', f.L - 8, yy);
      }
      for (let g = 0; g <= 300; g += 50) {
        const xx = f.X(g);
        c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke();
        c.textAlign = 'center'; c.fillText(String(g), xx, f.B + 14);
      }
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      c.strokeStyle = R.w >= 1 ? C.green : C.red; c.lineWidth = 2.6; c.beginPath();
      R.traj.forEach((p, g) => { const xx = f.X(g), yy = f.Y(p); g === 0 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); });
      c.stroke();
      if (R.half != null) {
        const hx = f.X(R.half), hy = f.Y(0.5);
        c.fillStyle = C.gold; c.beginPath(); c.arc(hx, hy, 4.5, 0, Math.PI * 2); c.fill();
      }
      legend(c, f, [[R.w >= 1 ? C.green : C.red, t('ch3.cv.freq')]]);
    }
  });
  onIn(['c3B', 'c3C', 'c3Late', 'c3Ext'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch4: Reliability theory (Gavrilov) ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const read = () => ({ mode: radio('c4mode') || 'defects', lam: num('c4Lam'), k: num('c4K') });
  function sync() {
    const P = read(), R = M.rel(P);
    put('#c4Lamo', fmt(P.lam, 0));
    put('#c4Ko', fmt(P.k, 3));
    put('#c4H30', fmt(R.h30 * 100, 3) + '%');
    put('#c4Dbl1', isFinite(R.dbl4080) ? u('yrs', fmt(R.dbl4080, 1)) : t('na'));
    put('#c4Dbl2', isFinite(R.dbl80100) ? u('yrs', fmt(R.dbl80100, 1)) : t('na'));
    put('#c4Med', u('yr', fmt(R.median, 1)));
    put('#c4Plat', fmt(R.plateau, 1) + '/yr');
    putHTML('#c4Say', t('ch4.say.' + P.mode, {
      m: R.m, dbl1: fmt(R.dbl4080, 1), dbl2: fmt(R.dbl80100, 1), med: fmt(R.median, 1), plat: fmt(R.plateau, 1)
    }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const P = read(), R = M.rel(P), B = M.gm();
      // log10 hazard from -5 (0.001%/yr) to 1 (10/yr)
      const f = frame(w, h, [28, 18, 42, 58], 10, 120, -5, 1);
      c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
      for (const lv of [-5, -4, -3, -2, -1, 0, 1]) {
        const yy = f.Y(lv);
        c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke();
        const lab = lv >= 0 ? String(Math.pow(10, lv)) : Math.pow(10, lv + 2) + '%';
        c.textAlign = 'right'; c.fillText(lab, f.L - 8, yy);
      }
      for (let x = 20; x <= 120; x += 20) {
        const xx = f.X(x);
        c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke();
        c.textAlign = 'center'; c.fillText(String(x), xx, f.B + 14);
      }
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      // Human Gompertz reference (from 30 to 110)
      c.strokeStyle = C.dimfill; c.lineWidth = 1.6; c.setLineDash([4, 4]); c.beginPath();
      for (let x = 30; x <= 115; x += 1) {
        const xx = f.X(x), yy = f.Y(M.clamp(Math.log10(B.h(x)), -5, 1));
        x === 30 ? c.moveTo(xx, yy) : c.lineTo(xx, yy);
      }
      c.stroke(); c.setLineDash([]);
      // Reliability hazard
      c.strokeStyle = P.mode === 'defects' ? C.gold : C.cyan; c.lineWidth = 2.6; c.beginPath();
      for (let x = 10; x <= 120; x += 1) {
        const v = Math.max(1e-6, R.h(x));
        const xx = f.X(x), yy = f.Y(M.clamp(Math.log10(v), -5, 1));
        x === 10 ? c.moveTo(xx, yy) : c.lineTo(xx, yy);
      }
      c.stroke();
      legend(c, f, [[P.mode === 'defects' ? C.gold : C.cyan, t('ch4.cv.rel')], [C.dimfill, t('ch4.cv.gomp')]]);
    }
  });
  onIn(['c4Lam', 'c4K'], () => { sync(); S.dirty = true; });
  onRadio('c4mode', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: Period life table ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const read = () => ({
    q0: num('c8Q0'),
    child: num('c8Q0') > 0.05 ? 0.008 : 0.0002,
    A: num('c8A'),
    g30: num('c8G30'),
    D: num('c8D')
  });
  function sync() {
    const P = read(), L = M.life(P);
    put('#c8Q0o', fmt(P.q0 * 100, 1) + '%');
    put('#c8Ao', fmt(P.A * 100, 2) + '%');
    put('#c8G30o', fmt(P.g30 * 100, 2) + '%');
    put('#c8Do', u('yrs', fmt(P.D, 1)));
    put('#c8E0', u('yrs', fmt(L.e0, 1)));
    put('#c8E15', u('yrs', fmt(L.e15, 1)));
    put('#c8E65', u('yrs', fmt(L.e65, 1)));
    put('#c8U5', fmt(L.under5 * 100, 1) + '%');
    put('#c8P1', u('yr', fmt(L.p1, 0)));
    putHTML('#c8Say', t('ch8.say.line', {
      e0: fmt(L.e0, 1), e15: fmt(L.e15, 1), u5: fmt(L.under5 * 100, 1), p1: fmt(L.p1, 0)
    }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const P = read(), L = M.life(P);
      const LH = M.life(M.LT.high), LL = M.life(M.LT.low);
      const f = frame(w, h, [28, 18, 42, 54], 0, 115, 0, 1);
      c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
      for (const yv of [0, 0.25, 0.5, 0.75, 1]) {
        const yy = f.Y(yv);
        c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke();
        c.textAlign = 'right'; c.fillText(Math.round(yv * 100) + '%', f.L - 8, yy);
      }
      for (let x = 0; x <= 110; x += 20) {
        const xx = f.X(x);
        c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke();
        c.textAlign = 'center'; c.fillText(String(x), xx, f.B + 14);
      }
      axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      const drawCurve = (arr, col, dash) => {
        c.strokeStyle = col; c.lineWidth = dash ? 1.5 : 2.6;
        if (dash) c.setLineDash([4, 4]);
        c.beginPath();
        for (let x = 0; x <= 115; x++) { const xx = f.X(x), yy = f.Y(arr[x]); x === 0 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); }
        c.stroke(); if (dash) c.setLineDash([]);
      };
      drawCurve(LH.l, C.dimfill, true);
      drawCurve(LL.l, C.dimfill, true);
      drawCurve(L.l, C.gold, false);
      legend(c, f, [[C.gold, t('ch8.cv.cur')], [C.dimfill, t('ch8.cv.ref')]]);
    }
  });
  $('#c8High').addEventListener('click', () => {
    setv('c8Q0', M.LT.high.q0); setv('c8A', M.LT.high.A); setv('c8G30', M.LT.high.g30); setv('c8D', M.LT.high.D);
    sync(); S.dirty = true;
  });
  $('#c8Low').addEventListener('click', () => {
    setv('c8Q0', M.LT.low.q0); setv('c8A', M.LT.low.A); setv('c8G30', M.LT.low.g30); setv('c8D', M.LT.low.D);
    sync(); S.dirty = true;
  });
  onIn(['c8Q0', 'c8A', 'c8G30', 'c8D'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: Slowing ageing vs curing one cause ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const read = () => ({ T: num('c9T'), X: num('c9X'), f: num('c9F') });
  function sync() {
    const P = read(), R = M.slow(P);
    put('#c9To', u('yr', P.T));
    put('#c9Xo', fmt(P.X * 100, 0) + '%');
    put('#c9Fo', fmt(P.f * 100, 0) + '%');
    put('#c9Base', u('yrs', fmt(R.base.e, 1)));
    put('#c9Now', u('yrs', fmt(R.now.e, 1)));
    put('#c9Gain', '+' + u('yrs', fmt(R.gain, 1)));
    put('#c9S100', fmt(R.now.s100 * 100, 1) + '%');
    let k = 'none';
    if (P.X > 0 && P.f > 0) k = 'both';
    else if (P.X > 0) k = 'slow';
    else if (P.f > 0) k = 'cure';
    putHTML('#c9Say', t('ch9.say.' + k, {
      t: P.T, x: fmt(P.X * 100, 0), f: fmt(P.f * 100, 0), gain: fmt(R.gain, 1), s100: fmt(R.now.s100 * 100, 1)
    }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const P = read(), R = M.slow(P);
      const f = frame(w, h, [28, 18, 42, 54], P.T, 115, 0, 1);
      c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
      for (const yv of [0, 0.25, 0.5, 0.75, 1]) {
        const yy = f.Y(yv);
        c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke();
        c.textAlign = 'right'; c.fillText(Math.round(yv * 100) + '%', f.L - 8, yy);
      }
      for (let x = Math.ceil(P.T / 10) * 10; x <= 115; x += 10) {
        const xx = f.X(x);
        c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke();
        c.textAlign = 'center'; c.fillText(String(x), xx, f.B + 14);
      }
      axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      const drawC = (pts, col, dash) => {
        c.strokeStyle = col; c.lineWidth = dash ? 1.8 : 2.6;
        if (dash) c.setLineDash([4, 4]);
        c.beginPath();
        pts.forEach(([x, s], i) => { if (x > 115) return; const xx = f.X(x), yy = f.Y(s); i === 0 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); });
        c.stroke(); if (dash) c.setLineDash([]);
      };
      drawC(R.base.curve, C.dimfill, true);
      drawC(R.now.curve, C.green, false);
      legend(c, f, [[C.green, t('ch9.cv.now')], [C.dimfill, t('ch9.cv.base')]]);
    }
  });
  onIn(['c9T', 'c9X', 'c9F'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
