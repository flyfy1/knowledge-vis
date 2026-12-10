/* How to read a medical study: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows psychology/decision/why-we-choose-badly/app.js. Canvases are static: each redraws only
   when its inputs change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.EvidenceModels;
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


const per1000 = x => t('u.per1000', { v: fmt(x * 1000, 0) });
const ci = (lo, hi) => t('u.ci', { lo: fmt(lo, 2), hi: fmt(hi, 2) });
// log-scale x axis for risk ratios
function rrFrame(w, h, m, lo, hi) { const f = frame(w, h, m, Math.log(lo), Math.log(hi), 0, 1); f.R0 = v => f.X(Math.log(M.clamp(v, lo, hi))); return f; }
function rrTicks(c, f, vals) { xTicks(c, f, vals.map(v => [Math.log(v), fmt(v, v < 1 && v * 10 % 1 ? 2 : 1)])); }
function sq(c, x, y, s, col, hollow) { if (hollow) { c.strokeStyle = col; c.lineWidth = 1.2; c.strokeRect(x - s, y - s, 2 * s, 2 * s); } else { c.fillStyle = col; c.fillRect(x - s, y - s, 2 * s, 2 * s); } }
function diamond(c, x0, x, x1, y, hh, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x0, y); c.lineTo(x, y - hh); c.lineTo(x1, y); c.lineTo(x, y + hh); c.closePath(); c.fill(); }

/* ───────── ch2: healthy users ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ rr: num('c2Rr'), acc: num('c2Acc'), s: num('c2S') });
  const sim = reg(cv, {
    draw() {
      const P = st(), H = M.healthyUser(P), crowd = M.crowd(P, 400, 11), { c, w, h } = fit(cv);
      // two blocks: takers (gold) and non-takers (cyan), ordered by stratum
      const top = h * 0.56, gap = 16;
      const groups = [crowd.filter(p => p.take), crowd.filter(p => !p.take)].map(g => g.sort((a, b) => (b.st === 1) - (a.st === 1)));
      const c0 = w < 500 ? 8 : 11, cols = Math.max(10, Math.floor((w - 32) / c0)), cell = Math.min(c0, (w - 32) / cols);
      let y = 20;
      groups.forEach((g, gi) => {
        const col = gi ? C.cyan : C.gold;
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t(gi ? 'ch2.cv.skip' : 'ch2.cv.take') + ' · ' + g.length, 16, y - 8);
        g.forEach((p, i) => {
          const x = 16 + (i % cols) * cell + cell / 2, yy = y + Math.floor(i / cols) * cell + cell / 2;
          if (p.die) dot(c, x, yy, cell * 0.38, col);
          else { c.strokeStyle = col; c.globalAlpha = p.st === 1 ? 0.9 : 0.45; c.lineWidth = 1; c.beginPath(); c.arc(x, yy, cell * 0.32, 0, 7); c.stroke(); c.globalAlpha = 1; }
        });
        y += Math.ceil(g.length / cols) * cell + gap + 6;
      });
      // three bars of risk ratios on a log axis from 0.5 to 1.5
      const y0 = Math.max(y, top);
      const f = rrFrame(w, h, [y0, 20, 26, 90], 0.5, 1.5);
      rrTicks(c, f, [0.5, 0.75, 1, 1.25, 1.5]);
      const rows = [[t('ch2.cv.crude'), H.crude, C.red], [t('ch2.cv.adj'), H.adjusted, C.violet], [t('ch2.cv.rand'), H.randomised, C.green]];
      const bh = Math.min(16, (f.B - f.T) / 3 - 6);
      rows.forEach(([lab, v, col], i) => {
        const yy = f.T + i * (f.B - f.T) / 3 + 4;
        c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(lab, f.L - 6, yy + bh / 2);
        const x1 = f.R0(1), xv = f.R0(v); c.fillStyle = col; c.fillRect(Math.min(x1, xv), yy, Math.max(2, Math.abs(xv - x1)), bh);
        c.fillStyle = C.ink; c.textAlign = xv < x1 ? 'right' : 'left'; c.fillText(fmt(v, 2), xv + (xv < x1 ? -4 : 4), yy + bh / 2);
      });
      line(c, [[f.R0(1), f.T - 4], [f.R0(1), f.B]], C.ink, 1, [4, 3]);
    },
  });
  function update() {
    const P = st(), H = M.healthyUser(P);
    put('#c2Rro', fmt(P.rr, 2)); put('#c2Acco', pct(P.acc)); put('#c2So', pct(P.s));
    put('#c2Rt', pct(H.riskT, 1)); put('#c2Ru', pct(H.riskU, 1)); put('#c2Crude', fmt(H.crude, 2)); put('#c2Adj', fmt(H.adjusted, 2)); put('#c2Rand', fmt(H.randomised, 2));
    const key = Math.abs(P.rr - 1) < 0.001 ? 'null' : P.rr < 1 ? 'real' : 'harm';
    putHTML('#c2Say', t('ch2.say.' + key, { c: pct(1 - H.crude), a: pct(1 - H.adjusted), r: pct(1 - P.rr), t: fmt(P.rr, 2), cr: fmt(H.crude, 2) }));
    sim.dirty = true;
  }
  onIn(['c2Rr', 'c2Acc', 'c2S'], update);
  langHooks.push(update); update();
}

/* ───────── ch3: number needed to treat ───────── */
{
  const cv = $('#c3Cv');
  const st = () => ({ b: num('c3B') / 1000, r: num('c3R'), h: num('c3H') / 1000 });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.nnt(P), { c, w, h } = fit(cv);
      // 1000 people: 40 × 25 grid
      const gh = h * 0.5, cols = 40, rows = 25, cell = Math.min((w - 32) / cols, (gh - 10) / rows), x0 = (w - cols * cell) / 2;
      const nEv = Math.round(P.b * 1000), nSaved = Math.round(R.arr * 1000);
      for (let i = 0; i < 1000; i++) {
        const x = x0 + (i % cols) * cell + cell / 2, y = 8 + Math.floor(i / cols) * cell + cell / 2;
        const col = i < nEv - nSaved ? C.red : i < nEv ? C.green : C.dimfill;
        dot(c, x, y, cell * 0.36, col);
      }
      const f = frame(w, h, [gh + 26, 16, 34, 46], 0, 300, 0, Math.max(30, 0.6 * 300 * 1.05));
      f.y1 = Math.max(25, P.r * 300 * 1.05, P.h * 1000 * 1.3);
      yTicks(c, f, [0, 20, 40, 60, 80, 100, 150, 200].filter(v => v <= f.y1).map(v => [v, String(v)]));
      xTicks(c, f, [0, 50, 100, 150, 200, 250, 300].map(v => [v, String(v)]));
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      line(c, [[f.X(0), f.Y(0)], [f.X(300), f.Y(300 * P.r)]], C.green, 2.5);
      line(c, [[f.X(0), f.Y(P.h * 1000)], [f.X(300), f.Y(P.h * 1000)]], C.red, 2, [6, 4]);
      const placed = [];
      label(c, t('ch3.cv.ben'), f.X(300) - 4, f.Y(300 * P.r) + 12, C.green, placed, f, 'right');
      label(c, t('ch3.cv.harm'), f.X(300) - 4, f.Y(P.h * 1000) - 12, C.red, placed, f, 'right');
      const xb = f.X(P.b * 1000); line(c, [[xb, f.T], [xb, f.B]], C.gold, 1.5);
      label(c, t('ch3.cv.now'), xb + 4, f.T + 8, C.gold, placed, f);
    },
  });
  function update() {
    const P = st(), R = M.nnt(P);
    put('#c3Bo', fmt(P.b * 1000, 0)); put('#c3Ro', pct(P.r)); put('#c3Ho', fmt(P.h * 1000, 1));
    put('#c3Arr', fmt(R.arr * 1000, 1)); put('#c3Nnt', isFinite(R.nnt) ? t('u.n', { v: fmt(R.nnt, 0) }) : t('na'));
    put('#c3Nnh', isFinite(R.nnh) ? t('u.n', { v: fmt(R.nnh, 0) }) : t('na')); put('#c3Cross', isFinite(R.cross) ? per1000(R.cross) : t('na'));
    const key = R.arr <= 0 ? 'none' : R.net >= 0 ? 'good' : 'bad';
    putHTML('#c3Say', t('ch3.say.' + key, { b: fmt(P.b * 1000, 0), n: fmt(R.nnt, 0), h: isFinite(R.nnh) ? fmt(R.nnh, 0) : t('na') }));
    sim.dirty = true;
  }
  onIn(['c3B', 'c3R', 'c3H'], update);
  const set = (id, v) => { document.getElementById(id).value = v; };
  document.getElementById('c3Hi').addEventListener('click', () => { set('c3B', 200); update(); });
  document.getElementById('c3Lo').addEventListener('click', () => { set('c3B', 10); update(); });
  langHooks.push(update); update();
}

/* ───────── ch4: surrogate endpoints ───────── */
{
  const cv = $('#c4Cv');
  const st = () => ({ d: num('c4D'), c: num('c4C'), h: num('c4H') });
  const sim = reg(cv, {
    draw() {
      const P = st(), S = M.surrogate(P), { c, w, h } = fit(cv);
      const f = frame(w, h, [24, 16, 34, 46], 0, 3, 0, 200);
      yTicks(c, f, [0, 50, 100, 150, 200].map(v => [v, String(v)]));
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      const bw = (f.R - f.L) / 3 * 0.5;
      [[S.evBase, C.mute, t('ch4.cv.base')], [S.evPred, C.cyan, t('ch4.cv.pred')], [S.evAct, C.gold, t('ch4.cv.act')]].forEach(([v, col, lab], i) => {
        const xc = f.L + (f.R - f.L) * (i + 0.5) / 3, y = f.Y(Math.min(v * 1000, 200));
        c.fillStyle = col; c.fillRect(xc - bw / 2, y, bw, f.B - y);
        c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(fmt(v * 1000, 0), xc, y - 10);
        c.fillStyle = C.mute; c.fillText(lab, xc, f.B + 14);
      });
      line(c, [[f.L, f.Y(S.evBase * 1000)], [f.R, f.Y(S.evBase * 1000)]], C.mute, 1, [4, 4]);
    },
  });
  function update() {
    const P = st(), S = M.surrogate(P);
    put('#c4Do', fmt(P.d, 1)); put('#c4Co', pct(P.c)); put('#c4Ho', t('u.x', { v: fmt(P.h, 2) }));
    put('#c4Pred', fmt(S.pred, 2)); put('#c4Act', fmt(S.act, 2)); put('#c4Evp', per1000(S.evPred)); put('#c4Eva', per1000(S.evAct));
    const key = Math.abs(S.act - S.pred) < 0.005 ? 'ok' : S.act > 1.0005 ? 'worse' : S.act >= 0.9995 ? 'flat' : 'over';
    putHTML('#c4Say', t('ch4.say.' + key, { b: fmt(S.evBase * 1000, 0), p: fmt(S.evPred * 1000, 0), a: fmt(S.evAct * 1000, 0) }));
    sim.dirty = true;
  }
  onIn(['c4D', 'c4C', 'c4H'], update);
  const preset = (d, cc, hh) => { document.getElementById('c4D').value = d; document.getElementById('c4C').value = cc; document.getElementById('c4H').value = hh; update(); };
  document.getElementById('c4Clean').addEventListener('click', () => preset(1, 1, 1));
  document.getElementById('c4Off').addEventListener('click', () => preset(1.5, 1, 1.6));
  document.getElementById('c4By').addEventListener('click', () => preset(1, 0, 1));
  langHooks.push(update); update();
}

/* ───────── ch5: lead time and overdiagnosis ───────── */
{
  const cv = $('#c5Cv');
  const st = () => ({ mu: num('c5Mu'), a: num('c5A'), o: num('c5O'), k: num('c5K') });
  const sim = reg(cv, {
    draw() {
      const P = st(), L = M.leadTime(P), pts = M.patients(P, 10, 21), { c, w, h } = fit(cv);
      const f = frame(w, h * 0.55, [12, 16, 28, 16], 0, 16, 0, 10);
      xTicks(c, f, [0, 2, 4, 6, 8, 10, 12, 14, 16].map(v => [v, String(v)]));
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch5.cv.yr'), f.R, f.B + 24);
      pts.forEach((p, i) => {
        const y = f.T + (i + 0.5) * (f.B - f.T) / pts.length, xd = f.X(Math.min(p.death, 16));
        line(c, [[f.X(0), y], [f.X(p.sym), y]], C.dimfill, 2);
        line(c, [[f.X(p.sym), y], [xd, y]], C.line, 2);
        dot(c, f.X(p.screen), y, 3.5, C.gold); dot(c, f.X(p.sym), y, 3.5, C.cyan);
        if (p.death <= 16) { c.strokeStyle = C.red; c.lineWidth = 1.6; c.beginPath(); c.moveTo(xd - 3.5, y - 3.5); c.lineTo(xd + 3.5, y + 3.5); c.moveTo(xd + 3.5, y - 3.5); c.lineTo(xd - 3.5, y + 3.5); c.stroke(); }
      });
      // three pairs of bars
      const y0 = h * 0.55 + 12, rows = [[t('ch5.cv.surv'), L.s0, L.s1, 1, v => pct(v)], [t('ch5.cv.dx'), L.dx0, L.dx1, 300, v => fmt(v, 0)], [t('ch5.cv.dead'), L.deaths0, L.deaths1, 300, v => fmt(v, 0)]];
      const rowH = (h - y0 - 6) / 3, bh = Math.min(12, rowH / 2 - 3), labW = Math.min(96, w * 0.26), x0 = 16 + labW, W = w - x0 - 56;
      rows.forEach(([lab, a, b, mx, show], i) => {
        const y = y0 + i * rowH;
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(lab, 16, y + bh);
        c.fillStyle = C.cyan; c.fillRect(x0, y, W * Math.min(a / mx, 1), bh); c.fillStyle = C.gold; c.fillRect(x0, y + bh + 3, W * Math.min(b / mx, 1), bh);
        c.fillStyle = C.ink; c.fillText(show(a), x0 + W * Math.min(a / mx, 1) + 6, y + bh / 2); c.fillText(show(b), x0 + W * Math.min(b / mx, 1) + 6, y + bh * 1.5 + 3);
      });
    },
  });
  function update() {
    const P = st(), L = M.leadTime(P);
    put('#c5Muo', t('u.yr', { v: fmt(P.mu, 1) })); put('#c5Ao', t('u.yr', { v: fmt(P.a, 1) })); put('#c5Oo', fmt(P.o, 2)); put('#c5Ko', pct(P.k));
    put('#c5S0', pct(L.s0)); put('#c5S1', pct(L.s1)); put('#c5Dx', fmt(L.dx1, 0)); put('#c5Dead', fmt(L.deaths1, 0));
    putHTML('#c5Say', t('ch5.say.' + (P.k > 0 ? 'some' : 'none'), { s0: pct(L.s0), s1: pct(L.s1), dx: fmt(L.dx1, 0), d: fmt(L.deaths1, 0) }));
    sim.dirty = true;
  }
  onIn(['c5Mu', 'c5A', 'c5O', 'c5K'], update);
  langHooks.push(update); update();
}

/* ───────── ch6: subgroups ───────── */
{
  const cv = $('#c6Cv');
  let seed = 31;
  const st = () => ({ K: num('c6K'), rr: num('c6Rr') });
  const sim = reg(cv, {
    draw() {
      const P = st(), S = M.subgroups(P), rows = M.subgroupSample(P, seed), { c, w, h } = fit(cv);
      const f = rrFrame(w, h, [16, 16, 34, Math.max(30, c.measureText(t('ch6.cv.all')).width + 12)], 0.25, 4);
      rrTicks(c, f, [0.25, 0.5, 1, 2, 4]);
      const n = rows.length + 1.6, rh = (f.B - f.T) / n;
      line(c, [[f.R0(1), f.T], [f.R0(1), f.B]], C.ink, 1, [4, 3]);
      line(c, [[f.R0(P.rr), f.T], [f.R0(P.rr), f.B]], C.green, 1.5);
      rows.forEach((r, i) => {
        const y = f.T + (i + 0.5) * rh, col = r.sig ? C.gold : C.mute;
        c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(String(i + 1), f.L - 6, y);
        line(c, [[f.R0(r.lo), y], [f.R0(r.hi), y]], col, 1.5);
        sq(c, f.R0(r.est), y, Math.max(2.5, Math.min(5, rh * 0.3)), col);
      });
      const yd = f.T + (rows.length + 0.9) * rh;
      c.fillStyle = C.ink; c.textAlign = 'right'; c.fillText(t('ch6.cv.all'), f.L - 6, yd);
      diamond(c, f.R0(S.loAll), f.R0(P.rr), f.R0(S.hiAll), yd, Math.max(4, rh * 0.4), C.green);
    },
  });
  function update() {
    const P = st(), S = M.subgroups(P);
    put('#c6Ko', String(P.K)); put('#c6Rro', fmt(P.rr, 2));
    put('#c6All', fmt(P.rr, 2) + ' (' + ci(S.loAll, S.hiAll) + ')'); put('#c6Non', fmt(S.expNonsig, 1) + ' / ' + P.K);
    put('#c6Wrong', fmt(S.expWrong, 1) + ' / ' + P.K); put('#c6Any', pct(S.anyFalse));
    putHTML('#c6Say', P.rr >= 0.999 ? t('ch6.say.nul', { k: P.K, a: pct(S.anyFalse) }) : t('ch6.say.eff', { rr: fmt(P.rr, 2), ci: ci(S.loAll, S.hiAll), k: P.K, n: fmt(S.expNonsig, 1), w: fmt(S.expWrong, 1) }));
    sim.dirty = true;
  }
  onIn(['c6K', 'c6Rr'], update);
  document.getElementById('c6Run').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch7: forest plot and the drawer ───────── */
{
  const cv = $('#c7Cv');
  let seed = M.CH7.seed;
  const st = () => ({ rr: num('c7Rr'), q: num('c7Q'), seed });
  const sim = reg(cv, {
    draw() {
      const P = st(), T = M.trials(P), show = document.getElementById('c7Dr').checked, { c, w, h } = fit(cv);
      const pub = M.pool(T.filter(x => x.pub)), all = M.pool(T);
      const f = rrFrame(w, h, [16, 16, 34, Math.max(52, c.measureText(t('ch7.cv.pub')).width + 12, c.measureText(t('ch7.cv.all')).width + 12)], 0.25, 4);
      rrTicks(c, f, [0.25, 0.5, 1, 2, 4]);
      const rows = show ? T : T.filter(x => x.pub), n = rows.length + 2.6, rh = (f.B - f.T) / Math.max(n, 6);
      line(c, [[f.R0(1), f.T], [f.R0(1), f.B]], C.ink, 1, [4, 3]);
      line(c, [[f.R0(P.rr), f.T], [f.R0(P.rr), f.B]], C.green, 1.2, [2, 3]);
      const wmax = Math.max(...T.map(x => 1 / x.se));
      rows.forEach((r, i) => {
        const y = f.T + (i + 0.5) * rh, col = r.pub ? C.gold : 'rgba(163,170,184,.6)';
        const lo = Math.exp(r.d - M.Z95 * r.se), hi = Math.exp(r.d + M.Z95 * r.se);
        line(c, [[f.R0(lo), y], [f.R0(hi), y]], col, 1.3);
        sq(c, f.R0(Math.exp(r.d)), y, 2 + 4 * (1 / r.se) / wmax, col, !r.pub);
      });
      const y1 = f.T + (rows.length + 0.9) * rh, y2 = y1 + rh * 1.1, dh = Math.max(4, Math.min(8, rh * 0.4));
      c.textAlign = 'right';
      if (pub.k) { c.fillStyle = C.red; c.fillText(t('ch7.cv.pub'), f.L - 6, y1); diamond(c, f.R0(pub.lo), f.R0(pub.est), f.R0(pub.hi), y1, dh, C.red); }
      c.fillStyle = C.green; c.fillText(t('ch7.cv.all'), f.L - 6, y2); diamond(c, f.R0(all.lo), f.R0(all.est), f.R0(all.hi), y2, dh, C.green);
    },
  });
  function update() {
    const P = st(), T = M.trials(P), pub = M.pool(T.filter(x => x.pub)), all = M.pool(T), LR = M.drawerLongRun(P);
    put('#c7Rro', fmt(P.rr, 2)); put('#c7Qo', pct(P.q));
    put('#c7K', pub.k + ' / ' + T.length); put('#c7Pub', pub.k ? fmt(pub.est, 2) : t('na')); put('#c7All', fmt(all.est, 2)); put('#c7Lr', fmt(LR.pub, 2));
    putHTML('#c7Say', pub.k === T.length ? t('ch7.say1') : t('ch7.say', { k: pub.k, p: pub.k ? fmt(pub.est, 2) : t('na'), pci: pub.k ? ci(pub.lo, pub.hi) : t('na'), a: fmt(all.est, 2), aci: ci(all.lo, all.hi) }));
    sim.dirty = true;
  }
  onIn(['c7Rr', 'c7Q'], update);
  document.getElementById('c7Dr').addEventListener('change', update);
  document.getElementById('c7Run').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
