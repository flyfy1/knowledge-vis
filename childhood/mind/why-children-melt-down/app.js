/* Why small children melt down: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows psychology/decision/why-we-choose-badly/app.js. Canvases are static: each redraws only
   when its inputs change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.MeltdownModels;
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
const of100 = p => t('u.of100', { v: fmt(p * 100, p * 100 < 9.95 ? 1 : 0) });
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
const near = (v, def, tol) => Math.abs(v - def) < tol;

/* ───────── ch2: how long a tantrum lasts ───────── */
{
  const cv = $('#c2Cv');
  const st = () => { const m = num('c2M'); return { x: num('c2X'), mode: near(m, M.CH2.mode, 0.01) ? M.CH2.mode : m }; };
  const TOP = 20;
  const sim = reg(cv, {
    draw() {
      const P = st(), F = M.durFit(P.mode), bins = M.durBins(F, TOP), tail = M.durSurv(TOP, F);
      const { c, w, h } = fit(cv);
      const ymax = Math.max(...bins.map(b => b.p), tail) * 1.12;
      const f = frame(w, h, [26, 14, 40, 44], 0, TOP + 1.5, 0, ymax);
      yTicks(c, f, [0, 0.05, 0.1, 0.15, 0.2, 0.25].filter(v => v <= ymax).map(v => [v, fmt(v * 100, 0) + '%']));
      xTicks(c, f, [0, 1, 2, 5, 10, 15, 20].map(v => [v, String(v)]));
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      const bw = (f.X(0.5) - f.X(0)) - 1;
      for (const b of bins) { c.fillStyle = b.lo >= P.x - 1e-9 ? C.gold : (b.hi > P.x ? 'rgba(233,185,73,.55)' : C.dimfill); c.fillRect(f.X(b.lo) + 0.5, f.Y(b.p), bw, f.B - f.Y(b.p)); }
      c.fillStyle = P.x <= TOP ? C.gold : 'rgba(233,185,73,.55)'; c.fillRect(f.X(TOP + 0.5), f.Y(tail), f.X(1) - f.X(0) - 1, f.B - f.Y(tail));
      const placed = [];
      label(c, t('ch2.cv.tail'), f.X(TOP + 1.5), f.Y(tail) - 12, C.mute, placed, f, 'right');
      const vl = (x, col, dash, lab, yy) => { const px = f.X(Math.min(x, TOP + 1.4)); line(c, [[px, f.T], [px, f.B]], col, 1.6, dash); label(c, lab, px + 4, yy, col, placed, f); };
      vl(F.median, C.cyan, [], t('ch2.cv.med'), f.T + 8);
      vl(F.mean, C.violet, [], t('ch2.cv.mean'), f.T + 26);
      vl(M.POT.p75, C.mute, [4, 4], t('ch2.cv.p75'), f.T + 44);
      vl(P.x, C.gold, [6, 3], t('ch2.cv.cut'), f.T + 62);
    },
  });
  function update() {
    const P = st(), F = M.durFit(P.mode), s = M.durSurv(P.x, F);
    put('#c2Xo', t('u.min', { v: fmt(P.x, 1) })); put('#c2Mo', t('u.min', { v: fmt(P.mode, 2) }));
    put('#c2Med', t('u.min', { v: fmt(F.median, 1) })); put('#c2Mean', t('u.min', { v: fmt(F.mean, 1) }));
    put('#c2Over', of100(s)); put('#c2Max', fmt(M.countAbove(M.QIU.max, M.QIU.n, F), 1));
    putHTML('#c2Say', t('ch2.say', { med: t('u.min', { v: fmt(F.median, 1) }), mean: t('u.min', { v: fmt(F.mean, 1) }), x: t('u.min', { v: fmt(P.x, 1) }), k: fmt(s * 100, s * 100 < 9.95 ? 1 : 0) }));
    sim.dirty = true;
  }
  onIn(['c2X', 'c2M'], update);
  langHooks.push(update); update();
}

/* ───────── ch4: the still face, within each infant ───────── */
{
  const cv = $('#c4Cv');
  const st = () => ({ ep: radio('c4ep'), m: radio('c4m'), rho: num('c4R') });
  const sim = reg(cv, {
    draw() {
      const P = st(), S = M.stillFace(P), mu = S.d / Math.sqrt(2 * (1 - P.rho));
      const { c, w, h } = fit(cv);
      const xLab = wrap(c, t('ch4.cv.x'), w - 28), f = frame(w, h, [16, 14, 26 + 14 * xLab.length, 14], -3.5, 5.5, 0, 0.45);
      const pdf = z => Math.exp(-(z - mu) * (z - mu) / 2) / Math.sqrt(2 * Math.PI);
      c.fillStyle = 'rgba(233,185,73,.35)'; c.beginPath(); c.moveTo(f.X(0), f.B);
      for (let z = 0; z <= 5.5; z += 0.05) c.lineTo(f.X(z), f.Y(pdf(z)));
      c.lineTo(f.X(5.5), f.B); c.closePath(); c.fill();
      const pts = []; for (let z = -3.5; z <= 5.5; z += 0.05) pts.push([f.X(z), f.Y(pdf(z))]);
      line(c, pts, C.gold, 2.2);
      line(c, [[f.X(0), f.T], [f.X(0), f.B]], C.mute, 1.2, [4, 4]);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      const placed = [];
      label(c, t('ch4.cv.zero'), f.X(0) - 6, f.T + 6, C.mute, placed, f, 'right');
      label(c, of100(S.moved), f.X(Math.max(mu, 0.3)) + 6, f.Y(pdf(mu)) + 4, C.gold, placed, f);
      c.fillStyle = C.mute; c.textAlign = 'right'; xLab.forEach((s, i) => c.fillText(s, f.R, f.B + 26 - 7 * (xLab.length - 1) + 14 * i));
    },
  });
  function update() {
    const P = st(), S = M.stillFace(P);
    put('#c4Ro', fmt(P.rho, 2)); put('#c4D', fmt(S.d, 2));
    put('#c4Moved', of100(S.moved));
    put('#c4Range', fmt(S.movedLo * 100, 0) + '–' + fmt(S.movedHi * 100, 0));
    put('#c4Ind', of100(S.indep));
    putHTML('#c4Say', t('ch4.say', { ep: t('ch4.ep.' + P.ep), m: t('ch4.m.' + P.m), d: fmt(S.d, 2), r: fmt(P.rho, 2), k: fmt(S.moved * 100, 0), dir: t('ch4.dir.' + S.dir) }));
    sim.dirty = true;
  }
  onIn(['c4R'], update); onRadio('c4ep', update); onRadio('c4m', update);
  langHooks.push(update); update();
}

/* ───────── ch5: mismatch and repair ───────── */
{
  const cv = $('#c5Cv');
  let seed = 3;
  const st = () => {
    const A = num('c5A'), Bv = num('c5B');
    const ma = near(A, 2.7, 0.05) ? 1 / M.CH5.a : A, mb = near(Bv, 1.2, 0.05) ? 1 / M.CH5.b : Bv;
    return { a: 1 / ma, b: 1 / mb, ma, mb };
  };
  let cache = null;
  const run = P => { const k = P.a + '|' + P.b + '|' + seed; if (!cache || cache.k !== k) cache = { k, r: M.chainRun({ a: P.a, b: P.b }, seed) }; return cache.r; };
  const sim = reg(cv, {
    draw() {
      const P = st(), R = run(P), Ch = M.chain(P);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [10, 14, 40, 14], 0, M.CH5.secs, 0, 1);
      const sy = f.T + 4, sh = Math.min(34, (f.B - f.T) * 0.3);
      for (const sp of R.spells) { c.fillStyle = sp.s ? C.gold : C.dimfill; c.fillRect(f.X(sp.t0), sy, Math.max(0.6, f.X(sp.t1) - f.X(sp.t0)), sh); }
      // the transient from a mismatched start, over the first 15 s, drawn under the strip on its own scale
      const g = frame(w, h, [sy + sh + 22, 14, 40, 14], 0, 15, 0, 1);
      const pts = []; for (let s = 0; s <= 15; s += 0.1) pts.push([g.X(s), g.Y(M.chainTransient(P, s))]);
      line(c, [[g.X(0), g.Y(Ch.pi)], [g.X(15), g.Y(Ch.pi)]], C.mute, 1, [4, 4]);
      line(c, pts, C.cyan, 2.2);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(g.L, g.B); c.lineTo(g.R, g.B); c.stroke();
      xTicks(c, g, [0, 5, 10, 15].map(v => [v, String(v)]));
      const placed = [];
      label(c, t('ch5.cv.curve'), g.X(15), g.Y(Ch.pi) - 14, C.cyan, placed, g, 'right');
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch5.cv.x'), g.R, g.B + 26);
      c.textAlign = 'left'; c.fillStyle = C.gold; c.fillText('■ ' + t('ch5.cv.on'), f.L, sy + sh + 10);
      const wOn = c.measureText('■ ' + t('ch5.cv.on')).width; c.fillStyle = C.mute; c.fillText('■ ' + t('ch5.cv.off') + '   0–' + M.CH5.secs + ' s', f.L + wOn + 16, sy + sh + 10);
    },
  });
  function update() {
    const P = st(), Ch = M.chain(P), R = run(P);
    put('#c5Ao', t('u.sec', { v: fmt(P.ma, 1) })); put('#c5Bo', t('u.sec', { v: fmt(P.mb, 1) }));
    put('#c5Pi', pct(Ch.pi)); put('#c5Rep', t('u.permin', { v: fmt(Ch.repairsPerMin, 0) })); put('#c5W2', pct(Ch.within2)); put('#c5RunShare', pct(R.share));
    putHTML('#c5Say', t('ch5.say', { a: t('u.sec', { v: fmt(P.ma, 1) }), b: t('u.sec', { v: fmt(P.mb, 1) }), pi: pct(Ch.pi), rep: t('u.permin', { v: fmt(Ch.repairsPerMin, 0) }), run: pct(R.share) }));
    sim.dirty = true;
  }
  onIn(['c5A', 'c5B'], update);
  document.getElementById('c5Run').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch6: twins ───────── */
{
  const cv = $('#c6Cv');
  const st = () => ({ p: radio('c6p'), mz: num('c6Mz'), dz: num('c6Dz') });
  const sim = reg(cv, {
    draw() {
      const P = st(), Fa = M.falconer(P.mz, P.dz), pub = M.TWIN[P.p].fit;
      const { c, w, h } = fit(cv);
      const L = Math.max(92, 14 + Math.max(c.measureText(t('ch6.cv.mine')).width, c.measureText(t('ch6.cv.paper')).width)), R = w - 20, bh = Math.min(34, h * 0.2);
      // legend: one row from the bars' left edge if it fits, else rows from the left border; the bars move up for a second row
      const items = [['ch6.cv.a', C.gold], ['ch6.cv.c', C.cyan], ['ch6.cv.e', C.mute]].map(([key, col]) => { const s = '■ ' + t(key); return { s, col, tw: c.measureText(s).width }; });
      const x0 = L + items.reduce((a, q) => a + q.tw + 16, -16) <= w - 8 ? L : 12; let lx = x0, row = 0;
      for (const q of items) { if (lx > x0 && lx + q.tw > w - 8) { lx = x0; row++; } q.x = lx; q.row = row; lx += q.tw + 16; }
      const top = h * 0.16 - 18 * row;
      c.textAlign = 'left';
      const lane = (y, v, lab) => {
        c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(lab, L - 8, y + bh / 2);
        let x = L; const span = R - L;
        for (const [k, col] of [['a', C.gold], ['c', C.cyan], ['e', C.dimfill]]) {
          const ww = Math.max(0, v[k]) * span; c.fillStyle = col; c.fillRect(x, y, ww, bh); x += ww;
        }
        if (v.c < 0) { c.strokeStyle = C.red; c.lineWidth = 2; c.strokeRect(L, y - 3, Math.min(1, v.a) * span, bh + 6); }
      };
      lane(top, Fa, t('ch6.cv.mine'));
      lane(top + bh + 22, pub, t('ch6.cv.paper'));
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(L, top + 2 * bh + 36); c.lineTo(R, top + 2 * bh + 36); c.stroke();
      c.fillStyle = C.mute; c.textAlign = 'center';
      for (const v of [0, 0.25, 0.5, 0.75, 1]) c.fillText(fmt(v * 100, 0) + '%', L + v * (R - L), top + 2 * bh + 48);
      c.textAlign = 'left';
      for (const q of items) { c.fillStyle = q.col; c.fillText(q.s, q.x, h - 18 - 17 * (row - q.row)); }
    },
  });
  function update() {
    const P = st(), Fa = M.falconer(P.mz, P.dz);
    put('#c6Mzo', fmt(P.mz, 2)); put('#c6Dzo', fmt(P.dz, 2));
    put('#c6A', fmt(Fa.a, 2)); put('#c6C', fmt(Fa.c, 2)); put('#c6E', fmt(Fa.e, 2));
    put('#c6Ok', t('ch6.ok.' + (Fa.ok ? 'yes' : 'no')));
    const vars = { mz: fmt(P.mz, 2), dz: fmt(P.dz, 2), a: fmt(Fa.a, 2), c: fmt(Fa.c, 2), e: fmt(Fa.e, 2) };
    putHTML('#c6Say', Fa.ok ? t('ch6.say', vars) : t('ch6.bad', vars));
    sim.dirty = true;
  }
  onIn(['c6Mz', 'c6Dz'], update);
  onRadio('c6p', () => { const p = M.TWIN[radio('c6p')]; document.getElementById('c6Mz').value = p.mz; document.getElementById('c6Dz').value = p.dz; update(); });
  langHooks.push(update); update();
}

/* ───────── ch7: who drives whom ───────── */
{
  const cv = $('#c7Cv');
  const st = () => ({ tTH: num('c7TH'), tTO: num('c7TO'), beta: num('c7B') });
  let cache = null;
  const pts = P => { const k = P.tTH + '|' + P.tTO + '|' + P.beta; if (!cache || cache.k !== k) cache = { k, p: M.cohort(P, 11) }; return cache.p; };
  const warm = T => { const u = M.clamp((T + 2) / 4, 0, 1); const a = [99, 199, 230], b = [240, 122, 109]; return `rgba(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')},.75)`; };
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.corrs(P);
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 14, 40, 40], -3, 3, -3, 3);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      if (!R.valid) return;
      for (const p of pts(P)) dot(c, f.X(M.clamp(p.H, -2.95, 2.95)), f.Y(M.clamp(p.O, -2.95, 2.95)), 2.4, warm(p.T));
      line(c, [[f.X(-3), f.Y(-3 * R.rHO)], [f.X(3), f.Y(3 * R.rHO)]], C.gold, 2.2);
      const placed = [];
      label(c, t('ch7.cv.lo'), f.L + 6, f.B - 10, C.cyan, placed, f);
      label(c, t('ch7.cv.hi'), f.R - 4, f.T + 8, C.red, placed, f, 'right');
    },
  });
  function update() {
    const P = st(), R = M.corrs(P);
    put('#c7THo', fmt(P.tTH, 2)); put('#c7TOo', fmt(P.tTO, 2)); put('#c7Bo', fmt(P.beta, 2));
    put('#c7N', String(M.CH7.n));
    if (!R.valid) { put('#c7Raw', t('na')); put('#c7Part', t('na')); put('#c7Share', t('na')); putHTML('#c7Say', t('ch7.bad')); sim.dirty = true; return; }
    put('#c7Raw', fmt(R.rHO, 2)); put('#c7Part', fmt(R.partial, 2));
    const share = R.rHO > 0.005 ? M.clamp(R.share, -9, 9) : NaN;
    put('#c7Share', isFinite(share) ? pct(share) : t('na'));
    putHTML('#c7Say', t('ch7.say', { raw: fmt(R.rHO, 2), part: fmt(R.partial, 2), share: isFinite(share) ? pct(share) : t('na') }));
    sim.dirty = true;
  }
  onIn(['c7TH', 'c7TO', 'c7B'], update);
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
