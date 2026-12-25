/* What exercise changes in the body: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows psychology/decision/why-we-choose-badly/app.js. */
(() => {
'use strict';
const M = window.ExerciseModels;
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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
}
// break a label at spaces (or before a full-width bracket) so that every line is at most maxW wide
function wrap(c, s, maxW) {
  const lines = []; let cur = '';
  for (const part of s.split(/(?<=\s)|(?=（)/)) { if (cur && c.measureText((cur + part).trimEnd()).width > maxW) { lines.push(cur.trimEnd()); cur = part; } else cur += part; }
  return lines.concat(cur);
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
const niceMax = v => { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))), r = v / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p; };

/* ───────── ch1: critical speed ───────── */
{
  const cv = $('#c1Cv');
  const F = M.recFit();
  const st = () => ({ t1: num('c1T1'), t2: num('c1T2') });
  const sim = reg(cv, {
    draw() {
      const P = st(), Y = M.mine(P);
      const { c, w, h } = fit(cv);
      const lt0 = Math.log10(60), lt1 = Math.log10(3 * 3600);
      const f = frame(w, h, [26, 14, 40, 40], lt0, lt1, 2, 9);
      yTicks(c, f, [2, 3, 4, 5, 6, 7, 8, 9].map(v => [v, String(v)]));
      xTicks(c, f, [[60, '1′'], [180, '3′'], [600, '10′'], [1800, '30′'], [3600, '1h'], [7200, '2h']].map(([s, l]) => [Math.log10(s), l]));
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      const curve = G => { const pts = []; for (let i = 0; i <= 120; i++) { const lt = lt0 + (lt1 - lt0) * i / 120, v = M.speedAt(G, Math.pow(10, lt)); if (v >= f.y0 && v <= f.y1) pts.push([f.X(lt), f.Y(v)]); } return pts; };
      // validity band of the model (about 2 to 30 minutes)
      c.fillStyle = 'rgba(99,199,230,.06)'; c.fillRect(f.X(Math.log10(120)), f.T, f.X(Math.log10(1800)) - f.X(Math.log10(120)), f.B - f.T);
      line(c, curve(F), C.cyan, 2.5);
      if (Y.ok) line(c, curve(Y.F), C.violet, 2.5);
      const placed = [];
      for (const r of M.REC) { const x = f.X(Math.log10(r.t)), y = f.Y(r.d / r.t); if (r.fit) dot(c, x, y, 4.5, C.gold); else { c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.stroke(); } }
      const mar = M.REC[M.REC.length - 1];
      label(c, t('ch1.cv.out'), f.X(Math.log10(mar.t)) - 6, f.Y(mar.d / mar.t) + 16, C.mute, placed, f, 'right');
      label(c, t('ch1.cv.fit'), f.X(Math.log10(100)) + 4, f.Y(M.speedAt(F, 100)) - 4, C.cyan, placed, f);
      if (Y.ok) label(c, t('ch1.cv.you'), f.X(Math.log10(P.t2)) + 6, f.Y(M.speedAt(Y.F, P.t2)) - 12, C.violet, placed, f);
    },
  });
  function update() {
    const P = st(), Y = M.mine(P);
    put('#c1T1o', M.clock(P.t1)); put('#c1T2o', M.clock(P.t2));
    put('#c1Cs', u('ms', fmt(F.cs, 2))); put('#c1Dp', u('m', fmt(F.dp, 0)));
    if (Y.ok) {
      put('#c1MyCs', u('ms', fmt(Y.F.cs, 2))); put('#c1MyDp', u('m', fmt(Y.F.dp, 0)));
      put('#c1My10', M.clock(Y.t10)); put('#c1MyHalf', M.clock(Y.thalf));
      putHTML('#c1Say', t('ch1.say.ok', { cs: fmt(Y.F.cs, 2), pace: u('pace', M.clock(1000 / Y.F.cs)), dp: fmt(Y.F.dp, 0), t10: M.clock(Y.t10), th: M.clock(Y.thalf) }));
    } else {
      ['#c1MyCs', '#c1MyDp', '#c1My10', '#c1MyHalf'].forEach(s => put(s, t('na')));
      putHTML('#c1Say', t('ch1.say.bad'));
    }
    sim.dirty = true;
  }
  onIn(['c1T1', 'c1T2'], update);
  langHooks.push(update); update();
}

/* ───────── ch2: Fick ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ age: num('c2Age'), sv: num('c2Sv'), hb: num('c2Hb'), ext: num('c2Ext'), mass: num('c2Mass'), kg: num('c2Kg') });
  const sim = reg(cv, {
    draw() {
      const R = M.fick(st());
      const { c, w, h } = fit(cv);
      const xm = Math.max(40, niceMax(Math.max(R.supply, R.demand) * 1.05));
      const f = frame(w, h, [14, 18, 40, 16], 0, xm, 0, 2);
      xTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(k => [k * xm, fmt(k * xm, 0)]));
      axes(c, f, t('ch2.cv.x'), '');
      const bar = (row, v, col, lab, lim) => {
        const y0 = f.Y(row + 0.85), y1 = f.Y(row + 0.25);
        c.fillStyle = col; c.globalAlpha = lim ? 0.95 : 0.45; c.fillRect(f.X(0), y0, f.X(v) - f.X(0), y1 - y0); c.globalAlpha = 1;
        c.fillStyle = C.ink; c.textAlign = 'left'; c.font = FONT;
        // one line inside the bar or after it; when neither has room, break the label in the wider of the two places
        const s = lab + ' · ' + fmt(v, 1), tw = c.measureText(s).width, rIn = f.X(v) - f.X(0) - 12, rOut = w - 4 - (f.X(v) + 6);
        const inside = rIn > tw || (rOut < tw && rIn > rOut), lines = wrap(c, s, Math.max(rIn, rOut)).map(q => q.replace(/^· | ·$/g, ''));
        c.fillStyle = inside ? '#0f1219' : C.ink;
        lines.forEach((q, i) => c.fillText(q, inside ? f.X(0) + 6 : f.X(v) + 6, (y0 + y1) / 2 + (i - (lines.length - 1) / 2) * 15));
        if (lim) { c.fillStyle = C.green; c.textAlign = 'right'; c.fillText(t('ch2.cv.lim'), f.R, y0 - 8); }
      };
      bar(1, R.supply, C.red, t('ch2.cv.supply'), R.limit === 'heart');
      bar(0, R.demand, C.green, t('ch2.cv.demand'), R.limit === 'muscle');
    },
  });
  function update() {
    const P = st(), R = M.fick(P);
    put('#c2Ageo', String(P.age)); put('#c2Svo', String(P.sv)); put('#c2Hbo', fmt(P.hb, 1)); put('#c2Exto', u('pct', fmt(P.ext * 100, 0)));
    put('#c2Masso', String(P.mass)); put('#c2Kgo', fmt(P.kg, 1));
    put('#c2Hr', u('bpm', fmt(R.hr, 0))); put('#c2Q', u('lmin', fmt(R.q, 1))); put('#c2Avd', u('ml', fmt(R.avd, 0)));
    put('#c2Vo2', u('lmin', fmt(R.vo2, 2))); put('#c2Rel', u('mlkg', fmt(R.rel, 1))); put('#c2Lim', t('ch2.lim.' + R.limit));
    putHTML('#c2Say', t('ch2.say.' + R.limit, { kg: fmt(P.kg, 1), d: fmt(R.demand, 1), s: fmt(R.supply, 1), c: fmt(R.cross, 1) }));
    sim.dirty = true;
  }
  const preset = p => { setv('c2Sv', p.sv); setv('c2Ext', p.ext); setv('c2Mass', p.mass); setv('c2Age', 30); setv('c2Hb', 14.5); update(); };
  onIn(['c2Age', 'c2Sv', 'c2Hb', 'c2Ext', 'c2Mass', 'c2Kg'], update);
  document.getElementById('c2Base').addEventListener('click', () => preset(M.FICK));
  document.getElementById('c2Ath').addEventListener('click', () => preset(M.TRAINED));
  langHooks.push(update); update();
}

/* ───────── ch3: fitness–fatigue ───────── */
{
  const cv = $('#c3Cv');
  const st = () => ({ mode: radio('c3mode'), perWeek: num('c3Per'), load: num('c3Load'), taper: num('c3Taper'), frac: num('c3Frac') });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.run3(P);
      const { c, w, h } = fit(cv);
      const n = R.perf.length;
      let ymax = 0, ymin = 0;
      for (let i = 0; i < n; i++) { ymax = Math.max(ymax, R.fit[i], R.fat[i], R.perf[i]); ymin = Math.min(ymin, R.perf[i]); }
      ymax = niceMax(ymax * 1.05); const lo = ymin < 0 ? -niceMax(-ymin * 1.05) : 0;
      const f = frame(w, h, [26, 14, 40, 46], 0, n - 1, lo, ymax);
      yTicks(c, f, [lo, lo / 2, 0, ymax / 4, ymax / 2, 3 * ymax / 4, ymax].filter((v, i, a) => a.indexOf(v) === i).map(v => [v, fmt(v, 0)]));
      xTicks(c, f, [0, 14, 28, 42, 56, 70, 84, 98, 112, 126].filter(d => d < n).map(d => [d, String(d)]));
      axes(c, f, t('ch3.cv.x'), '');
      line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.line, 1);
      const wmax = Math.max(1, ...R.w);
      c.fillStyle = 'rgba(163,170,184,.35)';
      const bw = Math.max(1, (f.R - f.L) / n - 1);
      R.w.forEach((v, i) => { if (v > 0) { const bh = 26 * v / wmax; c.fillRect(f.X(i) - bw / 2, f.B - bh, bw, bh); } });
      const pts = a => a.map((v, i) => [f.X(i), f.Y(v)]);
      line(c, pts(R.fit), C.cyan, 2); line(c, pts(R.fat), C.red, 2); line(c, pts(R.perf), C.gold, 2.8);
      const placed = [];
      const mark = P.mode === 'plan' ? M.CH3.race : P.mode === 'stop' ? M.CH3.stopAt : null;
      if (mark != null) { line(c, [[f.X(mark), f.T], [f.X(mark), f.B]], C.ink, 1, [5, 4]); label(c, t(P.mode === 'plan' ? 'ch3.cv.race' : 'ch3.cv.stop'), f.X(mark) + 5, f.T + 8, C.ink, placed, f); }
      dot(c, f.X(R.best), f.Y(R.perf[R.best]), 4.5, C.gold);
      const k = Math.min(n - 1, Math.round(n * 0.93));
      label(c, t('ch3.cv.fit'), f.X(k), f.Y(R.fit[k]) - 10, C.cyan, placed, f, 'right');
      label(c, t('ch3.cv.perf'), f.X(R.best) + 6, f.Y(R.perf[R.best]) - 12, C.gold, placed, f);
      let kf = 0; for (let i = 0; i < n; i++) if (R.fat[i] > R.fat[kf]) kf = i;
      label(c, t('ch3.cv.fat'), f.X(kf) + 6, f.Y(R.fat[kf]) - 10, C.red, placed, f);
    },
  });
  function update() {
    const P = st(), R = M.run3(P);
    put('#c3Pero', String(P.perWeek)); put('#c3Loado', String(P.load)); put('#c3Tapero', u('days', P.taper)); put('#c3Fraco', u('pct', fmt(P.frac * 100, 0)));
    const at = P.mode === 'plan' ? M.CH3.race : P.mode === 'stop' ? M.CH3.stopAt : 0;
    put('#c3Race', fmt(R.perf[at], 0)); put('#c3Best', u('day', R.best)); put('#c3Fat', fmt(R.fat[R.best], 0));
    put('#c3Bt', P.mode === 'plan' ? u('days', M.bestTaper(P).days) : t('na'));
    ['c3Taper', 'c3Frac'].forEach(id => { document.getElementById(id).disabled = P.mode !== 'plan'; });
    document.getElementById('c3Per').disabled = P.mode === 'one';
    let s;
    if (P.mode === 'one') s = t('ch3.say.one', { low: fmt(R.perf[1], 0), z: fmt(M.zeroDay(), 0), p: R.best });
    else if (P.mode === 'stop') s = t('ch3.say.stop', { d: R.best - M.CH3.stopAt, b: u('day', R.best) });
    else {
      const bt = M.bestTaper(P).days, gap = P.taper - bt;
      s = t('ch3.say.plan', { r: fmt(R.race, 0), b: u('day', R.best), hint: t(gap < -1 ? 'ch3.hint.late' : gap > 1 ? 'ch3.hint.early' : 'ch3.hint.on') });
    }
    putHTML('#c3Say', s);
    sim.dirty = true;
  }
  onIn(['c3Per', 'c3Load', 'c3Taper', 'c3Frac'], update);
  onRadio('c3mode', update);
  langHooks.push(update); update();
}

/* ───────── ch6: W′ balance ───────── */
{
  const cv = $('#c6Cv');
  const st = () => ({ work: num('c6Work'), workS: num('c6WorkS'), rest: num('c6Rest'), restS: num('c6RestS'), reps: num('c6Reps') });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.wbal(P);
      const { c, w, h } = fit(cv);
      const tmax = Math.max(60, R.total) / 60;
      const f = frame(w, h, [26, 14, 40, 40], 0, tmax, 0, M.WB.wp / 1000);
      yTicks(c, f, [0, 5, 10, 15, 20].map(v => [v, String(v)]));
      const step = tmax > 60 ? 15 : tmax > 30 ? 10 : tmax > 12 ? 5 : tmax > 5 ? 2 : 1, xt = [];
      for (let m = 0; m <= tmax + 1e-9; m += step) xt.push([m, String(m)]);
      xTicks(c, f, xt);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      c.fillStyle = 'rgba(233,185,73,.10)';
      for (let r = 0; r < P.reps; r++) { const a = r * (P.workS + P.restS) / 60, b = a + P.workS / 60; if (a > tmax) break; c.fillRect(f.X(a), f.T, f.X(Math.min(b, tmax)) - f.X(a), f.B - f.T); }
      line(c, R.tr.map(([s, v]) => [f.X(s / 60), f.Y(v / 1000)]), C.gold, 2.5);
      if (R.fail) { const x = f.X(R.fail.t / 60); dot(c, x, f.Y(0), 5, C.red); label(c, t('ch6.cv.fail'), x + 6, f.Y(0) - 12, C.red, [], f); }
    },
  });
  function update() {
    const P = st(), R = M.wbal(P), tl = M.tlim(P.work);
    put('#c6Worko', String(P.work)); put('#c6WorkSo', String(P.workS)); put('#c6Resto', String(P.rest)); put('#c6RestSo', String(P.restS)); put('#c6Repso', String(P.reps));
    put('#c6Done', R.fail ? `${R.done} / ${P.reps}` : `${P.reps} / ${P.reps}`);
    put('#c6Min', u('kj', fmt(R.min / 1000, 1))); put('#c6Tau', u('s', fmt(R.tau, 0))); put('#c6Tlim', isFinite(tl) ? M.clock(tl) : '∞');
    const use = Math.max(0, P.work - M.WB.cp) * P.workS / 1000, rec = (1 - Math.exp(-P.restS / R.tau)) * 100;
    let s;
    if (P.work <= M.WB.cp) s = t('ch6.say.easy');
    else if (R.fail) s = t('ch6.say.fail', { r: R.fail.rep, s: R.fail.into, use: fmt(use, 1), rec: fmt(rec, 0) });
    else s = t('ch6.say.done', { n: P.reps, m: fmt(R.min / 1000, 1), rec: fmt(rec, 0) });
    putHTML('#c6Say', s);
    sim.dirty = true;
  }
  onIn(['c6Work', 'c6WorkS', 'c6Rest', 'c6RestS', 'c6Reps'], update);
  langHooks.push(update); update();
}

/* ───────── ch8: confounding by hidden illness ───────── */
{
  const cv = $('#c8Cv');
  const st = () => ({ h: num('c8H'), f: num('c8F'), pi: num('c8Pi'), r: num('c8R') });
  const sim = reg(cv, {
    draw() {
      const P = st(), K = M.cohort(P), view = radio('c8view');
      const p = Object.assign({}, M.CO, P);
      const { c, w, h } = fit(cv);
      const groups = view === 'strat'
        ? [[t('ch8.cv.healthy'), p.m * p.h, p.m], [t('ch8.cv.ill'), p.m * p.r * p.h, p.m * p.r]]
        : [[t('ch8.cv.all'), K.mA, K.mI]];
      const ym = niceMax(Math.max(...groups.map(g => Math.max(g[1], g[2]))) * 1.1 * 100);
      const f = frame(w, h, [26, 14, 46, 46], 0, groups.length, 0, ym);
      yTicks(c, f, [0, ym / 4, ym / 2, 3 * ym / 4, ym].map(v => [v, fmt(v, v < 10 ? 1 : 0) + '%']));
      axes(c, f, '', t('ch8.cv.y'));
      const bw = Math.min(70, (f.R - f.L) / groups.length / 3);
      groups.forEach(([name, a, b], i) => {
        const cx = f.X(i + 0.5);
        [[a, C.cyan, t('ch8.cv.act'), -1], [b, C.red, t('ch8.cv.ina'), 1]].forEach(([v, col, lab, sgn]) => {
          const x = cx + sgn * (bw * 0.6) - bw / 2, y = f.Y(v * 100);
          c.fillStyle = col; c.globalAlpha = 0.8; c.fillRect(x, y, bw, f.B - y); c.globalAlpha = 1;
          c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(fmt(v * 100, 1) + '%', x + bw / 2, y - 9);
          c.fillStyle = col; c.fillText(lab, x + bw / 2, f.B + 12);
        });
        c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(name, cx, f.B + 30);
      });
    },
  });
  function update() {
    const P = st(), K = M.cohort(P), view = radio('c8view');
    put('#c8Ho', fmt(P.h, 2)); put('#c8Fo', u('pct', fmt(P.f * 100, 0))); put('#c8Pio', u('pct', fmt(P.pi * 100, 0))); put('#c8Ro', fmt(P.r, 1) + '×');
    put('#c8Rr', fmt(K.rr, 2)); put('#c8True', fmt(K.h, 2)); put('#c8IllA', u('pct', fmt(K.illA * 100, 0))); put('#c8IllI', u('pct', fmt(K.illI * 100, 0)));
    putHTML('#c8Say', view === 'strat'
      ? t('ch8.say.strat', { h: fmt(K.h, 2) })
      : t('ch8.say.raw', { low: fmt((1 - K.rr) * 100, 0), rr: fmt(K.rr, 2), h: fmt(K.h, 2), ii: fmt(K.illI * 100, 0), ia: fmt(K.illA * 100, 0) }));
    sim.dirty = true;
  }
  onIn(['c8H', 'c8F', 'c8Pi', 'c8R'], update);
  onRadio('c8view', update);
  langHooks.push(update); update();
}

/* ───────── ch9: exercise and weight ───────── */
{
  const cv = $('#c9Cv');
  const st = () => ({ mass: num('c9Mass'), km: num('c9Km'), comp: num('c9Comp') });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.weight(P);
      const { c, w, h } = fit(cv);
      const ym = Math.max(2, niceMax(Math.max(R.naive1 * 1.5, R.y3) * 1.05));
      const f = frame(w, h, [26, 14, 40, 40], 0, 3, 0, ym);
      yTicks(c, f, [0, ym / 4, ym / 2, 3 * ym / 4, ym].map(v => [v, fmt(v, ym < 8 ? 1 : 0)]));
      xTicks(c, f, [0, 1, 2, 3].map(v => [v, String(v)]));
      axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      const nv = [], md = [];
      for (let i = 0; i <= 150; i++) { const yr = 3 * i / 150, d = yr * 365; nv.push([f.X(yr), f.Y(Math.min(ym, R.D * d / M.WT.rho))]); md.push([f.X(yr), f.Y(R.at(d))]); }
      line(c, nv, C.red, 2, [6, 4]); line(c, md, C.gold, 2.8);
      line(c, [[f.L, f.Y(R.eq)], [f.R, f.Y(R.eq)]], C.mute, 1, [2, 4]);
      const placed = [];
      label(c, t('ch9.cv.line'), f.X(0.9), f.Y(Math.min(ym, R.D * 0.9 * 365 / M.WT.rho)) - 14, C.red, placed, f, 'right');
      label(c, t('ch9.cv.model'), f.X(2.9), f.Y(R.y3) + 14, C.gold, placed, f, 'right');
    },
  });
  function update() {
    const P = st(), R = M.weight(P);
    put('#c9Masso', String(P.mass)); put('#c9Kmo', String(P.km)); put('#c9Compo', u('pct', fmt(P.comp * 100, 0)));
    put('#c9Burn', u('kcal', fmt(R.burn, 0))); put('#c9Y1', u('kg', fmt(R.y1, 1))); put('#c9Eq', u('kg', fmt(R.eq, 1))); put('#c9Naive', u('kg', fmt(R.naive1, 1)));
    putHTML('#c9Say', P.km === 0 ? t('ch9.say.zero') : t('ch9.say.some', { km: P.km, b: fmt(R.burn, 0), c: u('pct', fmt(P.comp * 100, 0)), d: fmt(R.D, 0), y1: fmt(R.y1, 1), eq: fmt(R.eq, 1), nv: fmt(R.naive1, 1) }));
    sim.dirty = true;
  }
  onIn(['c9Mass', 'c9Km', 'c9Comp'], update);
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
