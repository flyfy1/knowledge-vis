/* How do we know what causes what: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows economics/markets/when-buyers-cant-see-quality/app.js. */
(() => {
'use strict';
const M = window.CausalModels;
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
  const f = { L, R, T, B, x0, x1, y0, y1 }; // bounds may be rescaled after creation (histograms set y1 once counted)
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
function mix(a, b, u) { // two hex colours
  const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`;
}
function arrow(c, x0, y0, x1, y1, color, w, r0, r1) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const ax = x0 + ux * r0, ay = y0 + uy * r0, bx = x1 - ux * r1, by = y1 - uy * r1;
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = w; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
  c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - ux * 9 - uy * 5, by - uy * 9 + ux * 5); c.lineTo(bx - ux * 9 + uy * 5, by - uy * 9 - ux * 5); c.closePath(); c.fill();
}

/* ───────── ch1: three variables, four wirings ───────── */
{
  const dagCv = $('#c1Dag'), cv = $('#c1Cv');
  const st = () => ({ xy: radio('c1xy'), z: radio('c1z'), c: num('c1C'), s: num('c1S'), adj: document.getElementById('c1Adj').checked });
  let cache = null;
  const sample = P => { const k = [P.xy, P.z, P.c, P.s].join('|'); if (!cache || cache.k !== k) cache = { k, pts: M.dagSample(P, 300, 11) }; return cache.pts; };
  function syncDisabled() { // a mediator chain plus Y → X would be a cycle
    const xy = radio('c1xy'), z = radio('c1z');
    document.querySelector('input[name="c1z"][value="med"]').disabled = xy === 'yx';
    document.querySelector('input[name="c1xy"][value="yx"]').disabled = z === 'med';
  }
  const sim = reg([dagCv, cv], {
    draw() {
      const P = st(), d = M.dag(P);
      /* the causal diagram */
      {
        const { c, w, h } = fit(dagCv);
        const pos = { X: [w * 0.2, h * 0.66], Y: [w * 0.8, h * 0.66], Z: [w * 0.5, h * 0.24] };
        if (P.z === 'coll') pos.Z = [w * 0.5, h * 0.9 - 6]; // a common effect sits below
        const col = { X: C.gold, Y: C.cyan, Z: P.z === 'coll' ? C.violet : C.red };
        const R = 17;
        if (!d.cyclic) {
          const names = ['Z', 'X', 'Y'];
          for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (d.B[i][j]) {
            if ((names[i] === 'Z' || names[j] === 'Z') && P.z === 'none') continue;
            const a = pos[names[j]], b = pos[names[i]];
            arrow(c, a[0], a[1], b[0], b[1], C.mute, 1.6 + Math.min(2, Math.abs(d.B[i][j])), R + 2, R + 3);
            const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
            c.font = FONT; c.textAlign = 'center'; c.fillStyle = C.ink;
            c.fillText(fmt(d.B[i][j], 1), mx + (names[i] === 'Y' && names[j] === 'X' || names[i] === 'X' && names[j] === 'Y' ? 0 : (a[0] < b[0] ? -14 : 14)), my - 10);
          }
        }
        for (const k of ['X', 'Y', 'Z']) {
          if (k === 'Z' && P.z === 'none') continue;
          const [x, y] = pos[k];
          c.fillStyle = '#1a1f2b'; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill();
          c.strokeStyle = col[k]; c.lineWidth = 2; c.setLineDash(k === 'Z' && P.adj ? [4, 3] : []); c.stroke(); c.setLineDash([]);
          c.fillStyle = C.ink; c.font = '600 15px -apple-system,system-ui,sans-serif'; c.textAlign = 'center'; c.fillText(k, x, y + 1);
          if (k === 'Z' && P.adj) { c.font = FONT; c.fillStyle = C.gold; c.fillText(t('ch1.dag.ctl'), x, P.z === 'coll' ? y - R - 10 : y - R - 10); }
        }
      }
      /* the scatter */
      const { c, w, h } = fit(cv);
      if (d.cyclic) { c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText('—', w / 2, h / 2); return; }
      const pts = sample(P), sx = Math.sqrt(d.S[1][1]), sy = Math.sqrt(d.S[2][2]), sz = Math.sqrt(d.S[0][0]);
      const ex = 3 * sx, ey = 3 * sy;
      const f = frame(w, h, [26, 12, 32, 34], -ex, ex, -ey, ey);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      const slice = P.adj && P.z !== 'none';
      for (const p of pts) {
        if (Math.abs(p.x) > ex || Math.abs(p.y) > ey) continue;
        const u = P.z === 'none' ? 0.5 : Math.max(0, Math.min(1, 0.5 + p.z / (3 * sz)));
        const inSlice = Math.abs(p.z) < 0.3 * sz;
        c.globalAlpha = slice && !inSlice ? 0.16 : 0.85;
        dot(c, f.X(p.x), f.Y(p.y), slice && inSlice ? 3.2 : 2.4, P.z === 'none' ? C.mute : mix(C.cyan, C.gold, u));
      }
      c.globalAlpha = 1;
      const clipLine = (slope, color, wd) => { const x0 = Math.max(-ex, slope ? -ey / Math.abs(slope) : -ex), x1 = -x0; line(c, [[f.X(x0), f.Y(slope * x0)], [f.X(x1), f.Y(slope * x1)]], color, wd); return [x1, slope * x1]; };
      const placed = [];
      const e1 = clipLine(d.naive, C.ink, 2);
      label(c, t('ch1.cv.all'), f.X(e1[0]) - 4, f.Y(e1[1]) + 12, C.ink, placed, f, 'right');
      if (slice) { const e2 = clipLine(d.adj, C.gold, 2.4); label(c, t('ch1.cv.slice'), f.X(e2[0]) - 4, f.Y(e2[1]) - 12, C.gold, placed, f, 'right'); }
    },
  });
  function update() {
    syncDisabled();
    const P = st(), d = M.dag(P);
    put('#c1Co', fmt(P.c, 1)); put('#c1So', fmt(P.s, 1));
    if (d.cyclic) {
      ['#c1Naive', '#c1AdjR', '#c1Truth', '#c1R'].forEach(s => put(s, t('ch1.na')));
      putHTML('#c1Say', t('ch1.say.cyc'));
    } else {
      put('#c1Naive', fmt(d.naive, 2)); put('#c1AdjR', d.adj == null ? t('ch1.na') : fmt(d.adj, 2)); put('#c1Truth', fmt(d.truth, 2)); put('#c1R', fmt(d.r, 2));
      const adj = P.adj && P.z !== 'none', e = adj ? d.adj : d.naive, same = Math.abs(e - d.truth) < 0.005;
      let key;
      if (same) key = adj && P.z === 'conf' && Math.abs(d.naive - d.truth) > 0.005 ? 'fixed' : 'match';
      else if (adj && P.z === 'med') key = 'over';
      else if (adj && P.z === 'coll') key = 'coll';
      else if (!adj && P.z === 'conf' && P.xy !== 'yx') key = 'conf';
      else if (P.xy === 'yx' && P.z === 'none') key = 'rev';
      else key = 'other';
      putHTML('#c1Say', t('ch1.say.' + key, { e: fmt(e, 2), t: fmt(d.truth, 2), n: fmt(d.naive, 2) }));
    }
    sim.dirty = true;
  }
  onIn(['c1C', 'c1S'], update); onRadio('c1xy', update); onRadio('c1z', update);
  document.getElementById('c1Adj').addEventListener('change', update);
  langHooks.push(update); update();
}

/* ───────── ch2: self-selection against a coin toss ───────── */
{
  const cv = $('#c2Cv');
  let seed = 1;
  const memo = {};
  const st = () => ({ n: M.CH2.ns[num('c2N')], mode: radio('c2mode') });
  const many = P => { const k = P.n + P.mode; return memo[k] || (memo[k] = M.rctMany(P.n, P.mode)); };
  const one = P => M.rctDraw(P.n, P.mode, 500000 + seed * 7919 + P.n);
  const sim = reg(cv, {
    draw() {
      const P = st(), D = one(P), R = many(P);
      const { c, w, h } = fit(cv);
      const split = h * 0.42;
      /* top: health of each group */
      const f = frame(w, split, [22, 14, 20, 14], -3.5, 3.5, 0, 2);
      c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'left';
      c.fillText(t('ch2.cv.t'), f.L, f.T - 8);
      const rowY = [f.T + (f.B - f.T) * 0.3, f.T + (f.B - f.T) * 0.8];
      c.fillText(t('ch2.cv.c'), f.L, rowY[1] - 18);
      const r = M.rng(99), rad = P.n > 500 ? 1.4 : P.n > 100 ? 2 : 3;
      let m1 = 0, m0 = 0, k1 = 0, k0 = 0;
      for (const p of D.people) {
        if (p.H < -3.5 || p.H > 3.5) continue;
        const y = (p.T ? rowY[0] : rowY[1]) + (r() - 0.5) * 12;
        c.globalAlpha = P.n > 500 ? 0.5 : 0.85; dot(c, f.X(p.H), y, rad, p.T ? C.gold : C.cyan);
      }
      c.globalAlpha = 1;
      for (const p of D.people) { if (p.T) { m1 += p.H; k1++; } else { m0 += p.H; k0++; } }
      if (k1) line(c, [[f.X(m1 / k1), rowY[0] - 12], [f.X(m1 / k1), rowY[0] + 12]], C.ink, 3);
      if (k0) line(c, [[f.X(m0 / k0), rowY[1] - 12], [f.X(m0 / k0), rowY[1] + 12]], C.ink, 3);
      line(c, [[f.X(0), f.T], [f.X(0), f.B]], C.line, 1, [3, 3]);
      /* bottom: 200 estimates */
      const g = frame(w, h, [split + 26, 14, 40, 14], -2, 5, 0, 1);
      const bins = 56, cnt = new Array(bins).fill(0), bw = (g.x1 - g.x0) / bins;
      let out = 0;
      for (const e of R.est) { const i = Math.floor((e - g.x0) / bw); if (i < 0 || i >= bins) { out++; continue; } cnt[i]++; }
      const top = Math.max(...cnt, 1);
      g.y1 = top * 1.15;
      axes(c, g, t('ch2.cv.h'), '');
      xTicks(c, g, [-2, -1, 0, 1, 2, 3, 4, 5].map(v => [v, fmt(v, 0)]));
      for (let i = 0; i < bins; i++) if (cnt[i]) { const x = g.X(g.x0 + i * bw); c.fillStyle = 'rgba(179,157,251,.75)'; c.fillRect(x + 0.5, g.Y(cnt[i]), Math.max(1, g.X(g.x0 + bw) - g.X(g.x0) - 1), g.B - g.Y(cnt[i])); }
      line(c, [[g.X(1), g.T], [g.X(1), g.B]], C.green, 2);
      if (isFinite(D.est) && D.est > g.x0 && D.est < g.x1) dot(c, g.X(D.est), g.B - 6, 5, C.gold);
      const placed = [];
      label(c, t('ch2.cv.true'), g.X(1) + 6, g.T + 8, C.green, placed, g);
    },
  });
  function update() {
    const P = st(), D = one(P), R = many(P);
    put('#c2No', t('u.n', { v: fmt(P.n, 0) }));
    put('#c2Gap', fmt(D.hGap, 2)); put('#c2Est', fmt(D.est, 2)); put('#c2Mean', fmt(R.mean, 2)); put('#c2Sd', fmt(R.sd, 2));
    putHTML('#c2Say', t('ch2.say.' + (P.mode === 'self' ? 'self' : 'random'), { m: fmt(R.mean, 2), b: fmt(R.mean - M.CH2.tau, 2), s: fmt(R.sd, 2) }));
    sim.dirty = true;
  }
  onIn(['c2N'], update); onRadio('c2mode', update);
  document.getElementById('c2Redraw').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch3: difference in differences ───────── */
{
  const cv = $('#c3Cv');
  const st = () => ({ delta: num('c3D'), tau: num('c3T') });
  const sim = reg(cv, {
    draw() {
      const P = st(), d = M.did(P), per = M.CH3.periods;
      const { c, w, h } = fit(cv);
      const cfLine = [d.T[3], d.T[3] + (d.C[4] - d.C[3])];
      const all = d.C.concat(d.T, cfLine);
      const lo = Math.floor(Math.min(...all) - 1), hi = Math.ceil(Math.max(...all) + 1);
      const f = frame(w, h, [26, 16, 34, 40], -3.4, 1.4, lo, hi);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      xTicks(c, f, per.map(p => [p, fmt(p, 0)]));
      const ys = []; for (let v = lo; v <= hi; v += (hi - lo > 12 ? 4 : 2)) ys.push([v, fmt(v, 0)]); yTicks(c, f, ys);
      line(c, [[f.X(0.5), f.T], [f.X(0.5), f.B]], C.line, 1, [4, 4]);
      const placed = [];
      label(c, t('ch3.cv.policy'), f.X(0.5) + 4, f.T + 8, C.mute, placed, f);
      line(c, per.map((p, i) => [f.X(p), f.Y(d.C[i])]), C.cyan, 2.2);
      line(c, per.map((p, i) => [f.X(p), f.Y(d.T[i])]), C.gold, 2.4);
      line(c, [[f.X(0), f.Y(cfLine[0])], [f.X(1), f.Y(cfLine[1])]], C.mute, 1.6, [5, 4]);
      per.forEach((p, i) => { dot(c, f.X(p), f.Y(d.C[i]), 3.5, C.cyan); dot(c, f.X(p), f.Y(d.T[i]), 3.5, C.gold); });
      dot(c, f.X(1), f.Y(cfLine[1]), 3, C.mute);
      // the DiD gap at period 1
      line(c, [[f.X(1) + 10, f.Y(cfLine[1])], [f.X(1) + 10, f.Y(d.T[4])]], C.green, 2);
    },
  });
  function update() {
    const P = st(), d = M.did(P);
    put('#c3Do', fmt(P.delta, 1)); put('#c3To', fmt(P.tau, 1));
    put('#c3Bef', fmt(d.before, 1)); put('#c3Cross', fmt(d.cross, 1)); put('#c3Did', fmt(d.did, 1)); put('#c3Truth', fmt(P.tau, 1)); put('#c3Pre', fmt(d.preGapChange, 1));
    const key = Math.abs(P.delta) < 1e-9 ? 'par' : P.delta > 0 ? 'up' : 'down';
    putHTML('#c3Say', t('ch3.say.' + key, { d: fmt(d.did, 1), t: fmt(P.tau, 1), b: fmt(d.before, 1), c: fmt(d.cross, 1), p: fmt(d.preGapChange, 1) }));
    sim.dirty = true;
  }
  onIn(['c3D', 'c3T'], update);
  langHooks.push(update); update();
}

/* ───────── ch4: weak instruments ───────── */
{
  const cv = $('#c4Cv');
  const memo = {};
  const st = () => M.CH4.pis[num('c4P')];
  const many = pi => memo[pi] || (memo[pi] = M.ivMany(pi));
  const sim = reg(cv, {
    draw() {
      const pi = st(), R = many(pi);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 14, 40, 14], -1.5, 2.5, 0, 1);
      const bins = 80, bw = (f.x1 - f.x0) / bins, cnt = new Array(bins).fill(0);
      let out = 0;
      for (const e of R.iv) { const i = Math.floor((e - f.x0) / bw); if (i < 0 || i >= bins) { out++; continue; } cnt[i]++; }
      f.y1 = Math.max(...cnt, 1) * 1.2;
      axes(c, f, t('ch4.cv.x'), '');
      xTicks(c, f, [-1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5].map(v => [v, fmt(v, 1)]));
      for (let i = 0; i < bins; i++) if (cnt[i]) { const x = f.X(f.x0 + i * bw); c.fillStyle = 'rgba(233,185,73,.55)'; c.fillRect(x + 0.5, f.Y(cnt[i]), Math.max(1, f.X(f.x0 + bw) - f.X(f.x0) - 1), f.B - f.Y(cnt[i])); }
      line(c, [[f.X(0.5), f.T], [f.X(0.5), f.B]], C.green, 2);
      line(c, [[f.X(R.olsMed), f.T], [f.X(R.olsMed), f.B]], C.red, 2);
      if (R.med > f.x0 && R.med < f.x1) line(c, [[f.X(R.med), f.T], [f.X(R.med), f.B]], C.gold, 2, [5, 3]);
      if (out) { c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch4.cv.out', { k: out }), f.R, f.T - 10); }
    },
  });
  function update() {
    const pi = st(), R = many(pi);
    put('#c4Po', fmt(pi, 2));
    put('#c4F', fmt(R.fMed, R.fMed < 10 ? 1 : 0)); put('#c4Med', fmt(R.med, 2)); put('#c4Rng', t('ch4.read.rng', { a: fmt(R.q05, 2), b: fmt(R.q95, 2) }));
    put('#c4Ols', fmt(R.olsMed, 2)); put('#c4Far', pct(R.farShare));
    putHTML('#c4Say', t('ch4.say.' + (R.fMed >= 10 ? 'strong' : 'weak'), { f: fmt(R.fMed, R.fMed < 10 ? 1 : 0), m: fmt(R.med, 2), o: fmt(R.olsMed, 2), p: pct(R.farShare) }));
    sim.dirty = true;
  }
  onIn(['c4P'], update);
  langHooks.push(update); update();
}

/* ───────── ch5: regression discontinuity ───────── */
{
  const cv = $('#c5Cv');
  const memoMany = {}, memoData = {};
  const st = () => ({ h: num('c5H'), k: num('c5K'), manip: document.getElementById('c5M').checked });
  const data = P => { const key = P.k + '|' + P.manip; return memoData[key] || (memoData[key] = M.rdData(P, 301)); };
  const many = P => { const key = [P.h, P.k, P.manip].join('|'); return memoMany[key] || (memoMany[key] = M.rdMany(P)); };
  const sim = reg(cv, {
    draw() {
      const P = st(), pts = data(P), E = M.rdEstimate(pts, P), B = M.rdBins(pts, P, 2), cut = M.CH5.cut;
      const { c, w, h } = fit(cv);
      const split = h * 0.72;
      const ysB = B.map(b => b.y).filter(isFinite);
      const lo = Math.floor(Math.min(...ysB) - 2), hi = Math.ceil(Math.max(...ysB) + 2);
      const f = frame(w, split, [26, 14, 12, 38], M.CH5.lo, M.CH5.hi, lo, hi);
      axes(c, f, '', t('ch5.cv.y'));
      const ys = []; for (let v = Math.ceil(lo / 10) * 10; v <= hi; v += 10) ys.push([v, fmt(v, 0)]); yTicks(c, f, ys);
      c.fillStyle = 'rgba(233,185,73,.12)'; c.fillRect(f.X(Math.max(f.x0, cut - P.h)), f.T, f.X(Math.min(f.x1, cut + P.h)) - f.X(Math.max(f.x0, cut - P.h)), f.B - f.T);
      line(c, [[f.X(cut), f.T], [f.X(cut), h - 22]], C.mute, 1, [4, 4]);
      for (const b of B) if (isFinite(b.y)) dot(c, f.X((b.s0 + b.s1) / 2), f.Y(b.y), 3.2, b.s0 >= cut ? C.gold : C.cyan);
      if (E.fl) line(c, [[f.X(cut - P.h), f.Y(E.fl.a - E.fl.b * P.h)], [f.X(cut), f.Y(E.fl.a)]], C.cyan, 2.4);
      if (E.fr) line(c, [[f.X(cut), f.Y(E.fr.a)], [f.X(cut + P.h), f.Y(E.fr.a + E.fr.b * P.h)]], C.gold, 2.4);
      if (E.fl && E.fr) line(c, [[f.X(cut) + 4, f.Y(E.fl.a)], [f.X(cut) + 4, f.Y(E.fr.a)]], C.green, 2.4);
      /* bottom: counts per bin */
      const g = frame(w, h, [split + 14, 14, 40, 38], M.CH5.lo, M.CH5.hi, 0, Math.max(...B.map(b => b.n)) * 1.15);
      for (const b of B) { const x0 = g.X(b.s0), x1 = g.X(b.s1); c.fillStyle = b.s0 >= cut ? 'rgba(233,185,73,.6)' : 'rgba(99,199,230,.6)'; c.fillRect(x0 + 0.5, g.Y(b.n), Math.max(1, x1 - x0 - 1), g.B - g.Y(b.n)); }
      axes(c, g, t('ch5.cv.x'), '');
      xTicks(c, g, [20, 40, 60, 80, 100].map(v => [v, fmt(v, 0)]));
      c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch5.cv.cnt'), g.L - 4, (g.T + g.B) / 2);
    },
  });
  let timer = 0;
  function update() {
    const P = st(), E = M.rdEstimate(data(P), P);
    put('#c5Ho', t('u.pts', { v: fmt(P.h, 0) })); put('#c5Ko', fmt(P.k, 2));
    put('#c5Est', fmt(E.est, 2)); put('#c5Truth', fmt(M.CH5.tau, 0));
    sim.dirty = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const R = many(P);
      put('#c5Bias', fmt(R.bias, 2)); put('#c5Sd', fmt(R.sd, 2));
      const key = P.manip ? 'manip' : Math.abs(R.bias) > 0.4 ? 'wide' : R.sd > 0.7 ? 'narrow' : 'good';
      putHTML('#c5Say', t('ch5.say.' + key, { h: fmt(P.h, 0), b: fmt(R.bias, 2), s: fmt(R.sd, 2) }));
    }, 60);
  }
  onIn(['c5H', 'c5K'], update);
  document.getElementById('c5M').addEventListener('change', update);
  langHooks.push(update); update();
}

/* ───────── ch6: power and replication ───────── */
{
  const cv = $('#c6Cv');
  let seed = 1;
  const st = () => ({ d: num('c6D'), n: M.CH6.ns[num('c6N')], pTrue: num('c6P'), alpha: Number(radio('c6a')) });
  const sim = reg(cv, {
    draw() {
      const P = st(), run = M.runStudies(P, seed);
      const { c, w, h } = fit(cv);
      const side = Math.min((w - 20) / 10, (h - 20) / 10), x0 = (w - side * 10) / 2, y0 = (h - side * 10) / 2;
      run.out.forEach((s, i) => {
        const col = s.sig ? (s.real ? C.green : C.red) : (s.real ? C.violet : C.dimfill);
        c.fillStyle = col; c.fillRect(x0 + (i % 10) * side + 2, y0 + Math.floor(i / 10) * side + 2, side - 4, side - 4);
      });
    },
  });
  function update() {
    const P = st(), S = M.study(P), run = M.runStudies(P, seed);
    put('#c6Do', fmt(P.d, 2)); put('#c6No', t('u.n', { v: fmt(P.n, 0) })); put('#c6Po', pct(P.pTrue));
    put('#c6Pow', pct(S.power)); put('#c6Ppv', pct(S.ppv)); put('#c6Ex', t('u.x', { v: fmt(S.exag, 1) })); put('#c6Rep', pct(S.rep));
    const v = { r: run.nReal, s: run.nSig, fp: run.fp, m: fmt(run.meanSigReal, 2), d: fmt(P.d, 2) };
    putHTML('#c6Say', isFinite(run.meanSigReal) ? t('ch6.say', v) : t('ch6.say0', v));
    sim.dirty = true;
  }
  onIn(['c6D', 'c6N', 'c6P'], update); onRadio('c6a', update);
  document.getElementById('c6Run').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
