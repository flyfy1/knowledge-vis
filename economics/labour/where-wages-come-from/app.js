/* Where wages come from: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows economics/markets/when-buyers-cant-see-quality/app.js. */
(() => {
'use strict';
const M = window.WageModels;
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
const times = (x, d) => t('u.x', { v: fmt(x, d == null ? 2 : d) });
const signed = (x, d) => (x >= 0 ? '+' : '−') + fmt(Math.abs(x), d);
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
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
/* one wiring for every lab: inputs re-run text() and redraw */
function wire(sim, ids, radios) {
  const go = () => { sim.text(); sim.dirty = true; };
  onIn(ids, go); (radios || []).forEach(r => onRadio(r, go)); langHooks.push(() => sim.text());
}

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, Math.max(4, Math.min(f.L + 6, c.canvas.clientWidth - 4 - c.measureText(yLab).width)), f.T - 12); } // a long title starts further left
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items, right) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = right ? 'left' : 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, right ? f.R + 6 : f.L - 6, py); lastY = py; if (!right) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); } }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function curve(c, f, fn, x0, x1, color, w, dash, n) {
  const pts = []; n = n || 160;
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = fn(x); if (isFinite(y)) pts.push([f.X(x), Math.max(f.T - 4, Math.min(f.B, f.Y(y)))]); }
  line(c, pts, color, w, dash);
}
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
  placed.push({ x: lx, y: ly, w, h }); c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
// break a label at spaces (or before a full-width bracket) so that every line is at most maxW wide
function wrap(c, s, maxW) {
  const lines = []; let cur = '';
  for (const part of s.split(/(?<=\s)|(?=（)/)) { if (cur && c.measureText((cur + part).trimEnd()).width > maxW) { lines.push(cur.trimEnd()); cur = part; } else cur += part; }
  return lines.concat(cur);
}
const ticksBy = (a, b, step, fmtF) => { const out = []; for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push([v, fmtF(v)]); return out; };

/* ───────── ch1: wage = marginal product ───────── */
{
  const cv = $('#c1Cv'), cd = M.cd;
  const sim = reg(cv, {
    draw() {
      const L = num('c1L'), K = num('c1K');
      const { c, w, h } = fit(cv);
      const mp = n => cd.wage(K, n);              // continuous marginal product at n workers
      const yMax = Math.max(cd.wage(K, 40), 400) * 1.05;
      const f = frame(w, h, [30, 14, 40, 52], 40, 220, 0, yMax);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      xTicks(c, f, ticksBy(40, 220, 20, v => fmt(v, 0)));
      yTicks(c, f, ticksBy(0, yMax, 200, v => fmt(v, 0)));
      curve(c, f, mp, 40, 220, C.cyan, 2);
      const wv = mp(L);
      line(c, [[f.L, f.Y(wv)], [f.X(L), f.Y(wv)]], C.gold, 1.5, [5, 4]);
      line(c, [[f.X(L), f.Y(wv)], [f.X(L), f.B]], C.mute, 1, [3, 3]);
      dot(c, f.X(L), f.Y(wv), 5, C.gold);
      label(c, t('ch1.cv.w') + ' ' + fmt(wv, 0), f.X(L) + 8, f.Y(wv) - 14, C.gold, [], f);
    },
    text() {
      const L = num('c1L'), K = num('c1K');
      const y = cd.Y(K, L) / L, wv = cd.wage(K, L), add = cd.added(L, K), sh = cd.share(K, L);
      put('#c1Lo', t('u.ppl', { v: L })); put('#c1Ko', fmt(K, 0));
      put('#c1Y', t('u.day', { v: fmt(y, 0) })); put('#c1W', t('u.day', { v: fmt(wv, 0) })); put('#c1Add', t('u.day', { v: fmt(add, 1) })); put('#c1Sh', pct(sh));
      const key = L > K + 1e-9 && wv < 299.5 ? 'moreL' : (wv > 300.5 ? 'moreK' : 'base');
      putHTML('#c1Say', t('ch1.say.' + key, { y: t('u.day', { v: fmt(y, 0) }), w: t('u.day', { v: fmt(wv, 0) }), add: t('u.day', { v: fmt(add, 1) }), s: pct(sh) }));
    }
  });
  wire(sim, ['c1L', 'c1K']);
}

/* shared labour-market plot for ch2 and ch3 */
function marketPlot(cv, e, opts) {
  const mo = M.mono;
  const { c, w, h } = fit(cv);
  const f = frame(w, h, [30, 14, 40, 44], 0, 160, 0, 40);
  axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
  xTicks(c, f, ticksBy(0, 160, 20, v => fmt(v, 0)));
  yTicks(c, f, ticksBy(0, 40, 10, v => fmt(v, 0)));
  curve(c, f, L => mo.mrp(L), 0, 160, C.red, 2);
  curve(c, f, L => mo.supplyW(Math.max(L, 1e-6), e), 0, 160, C.cyan, 2);
  if (opts.mcl) curve(c, f, L => mo.mcl(Math.max(L, 1e-6), e), 0, 160, C.violet, 1.6, [6, 4]);
  const placed = [];
  label(c, t('ch2.cv.mrp'), f.X(150) - 4, f.Y(mo.mrp(150)) - 14, C.red, placed, f, 'right');
  label(c, t('ch2.cv.sup'), f.X(148), f.Y(Math.min(39, mo.supplyW(148, e))) + 14, C.cyan, placed, f, 'right');
  if (opts.mcl) { const Lm = Math.min(150, mo.supplyL(36 / (1 + 1 / e), e)); label(c, t('ch2.cv.mcl'), f.X(Lm) + 6, f.Y(Math.min(38, mo.mcl(Lm, e))), C.violet, placed, f); }
  return { c, f, placed };
}

/* ───────── ch2: monopsony ───────── */
{
  const cv = $('#c2Cv'), mo = M.mono;
  const sim = reg(cv, {
    draw() {
      const e = num('c2E'), r = mo.monopsony(e), comp = mo.competitive();
      const { c, f, placed } = marketPlot(cv, e, { mcl: true });
      line(c, [[f.X(r.L), f.Y(r.mrp)], [f.X(r.L), f.Y(r.w)]], C.gold, 3);
      dot(c, f.X(comp.L), f.Y(comp.w), 5, C.ink); dot(c, f.X(r.L), f.Y(r.w), 5, C.gold); dot(c, f.X(r.L), f.Y(r.mrp), 4, C.red);
      label(c, t('ch2.cv.comp'), f.X(comp.L) + 8, f.Y(comp.w) + 16, C.ink, placed, f);
      label(c, t('ch2.cv.mono'), f.X(r.L) - 8, f.Y(r.w) + 16, C.gold, placed, f, 'right');
    },
    text() {
      const e = num('c2E'), r = mo.monopsony(e), comp = mo.competitive();
      put('#c2Eo', fmt(e, 1));
      put('#c2L', t('u.ppl', { v: fmt(r.L, 1) })); put('#c2W', t('u.hr', { v: fmt(r.w, 2) })); put('#c2Mrp', t('u.hr', { v: fmt(r.mrp, 2) })); put('#c2Md', pct(r.markdown, 1));
      putHTML('#c2Say', t('ch2.say.' + (r.markdown < 0.1 ? 'near' : 'mono'), { L: t('u.ppl', { v: fmt(r.L, 1) }), cL: t('u.ppl', { v: fmt(comp.L, 0) }), w: t('u.hr', { v: fmt(r.w, 2) }), mrp: t('u.hr', { v: fmt(r.mrp, 2) }), md: pct(r.markdown, 1) }));
    }
  });
  wire(sim, ['c2E']);
}

/* ───────── ch3: the minimum wage in two markets ───────── */
{
  const cv = $('#c3Cv'), mo = M.mono;
  const st = () => ({ m: num('c3Min'), e: num('c3E'), mk: radio('c3Mk') || 'mono' });
  const sim = reg(cv, {
    draw() {
      const { m, e, mk } = st(), r = mo.withMin(m, e, mk);
      const { c, f, placed } = marketPlot(cv, e, { mcl: mk === 'mono' });
      line(c, [[f.L, f.Y(m)], [f.R, f.Y(m)]], C.mute, 1.5, [5, 4]);
      label(c, t('ch3.cv.min'), f.L + 6, f.Y(m) - 12, C.mute, placed, f);
      if (r.seekers > r.E + 0.05) line(c, [[f.X(r.E), f.Y(r.w)], [f.X(Math.min(160, r.seekers)), f.Y(r.w)]], C.red, 4);
      dot(c, f.X(r.E), f.Y(r.w), 6, C.gold);
    },
    text() {
      const { m, e, mk } = st(), r = mo.withMin(m, e, mk), base = mk === 'mono' ? mo.monopsony(e).L : mo.competitive().L;
      const P = v => t('u.ppl', { v: fmt(v, 1) });
      put('#c3Mino', t('u.hr', { v: fmt(m, 1) })); put('#c3Eo', fmt(e, 1));
      put('#c3Emp', P(r.E)); put('#c3Base', P(base)); put('#c3W', t('u.hr', { v: fmt(r.w, 2) })); put('#c3U', P(Math.max(0, r.seekers - r.E)));
      const key = !r.binding ? 'none' : (mk === 'mono' && r.regime === 'up') ? 'up' : 'down';
      putHTML('#c3Say', t('ch3.say.' + key, { m: t('u.hr', { v: fmt(m, 1) }), b: P(base), E: P(r.E), s: P(r.seekers), u: P(Math.max(0, r.seekers - r.E)) }));
    }
  });
  wire(sim, ['c3Min', 'c3E'], ['c3Mk']);
}

/* ───────── ch4: the race between education and technology ───────── */
{
  const cv = $('#c4Cv'), R = M.race;
  const st = () => [num('c4D'), num('c4G1'), num('c4G2'), num('c4S')];
  const sim = reg(cv, {
    draw() {
      const p = R.path(...st());
      const { c, w, h } = fit(cv);
      const ys = p.map(q => q[1]), hi = Math.max(1, ...ys) * 1.08;
      const f = frame(w, h, [30, 14, 40, 46], 0, R.Y1 + R.Y2, 0, hi);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, ticksBy(0, 45, 5, v => fmt(v, 0)));
      yTicks(c, f, ticksBy(0, hi, hi > 2 ? 0.5 : 0.25, v => pct(v)));
      line(c, [[f.X(R.Y1), f.T], [f.X(R.Y1), f.B]], C.mute, 1, [4, 4]);
      line(c, p.map(([x, y]) => [f.X(x), f.Y(y)]), C.gold, 2.4);
      dot(c, f.X(0), f.Y(p[0][1]), 4, C.ink); dot(c, f.X(R.Y1), f.Y(p[R.Y1][1]), 5, C.cyan); dot(c, f.X(45), f.Y(p[45][1]), 5, C.gold);
      label(c, t('ch4.cv.split'), f.X(R.Y1) + 6, f.T + 8, C.mute, [], f);
    },
    text() {
      const [d, g1, g2, s] = st(), p = R.path(d, g1, g2, s), p0 = p[0][1], p1 = p[R.Y1][1], p2 = p[45][1];
      put('#c4Do', pct(d / 100, 1)); put('#c4G1o', pct(g1 / 100, 1)); put('#c4G2o', pct(g2 / 100, 1)); put('#c4So', fmt(s, 1));
      put('#c4P0', pct(p0)); put('#c4P1', pct(p1)); put('#c4P2', pct(p2));
      const key = (d === g1 && d === g2) ? 'flat' : (p1 < p0 - 1e-9 && p2 > p1 + 1e-9) ? 'fall' : (p1 > p0 + 1e-9 && p2 > p1 + 1e-9) ? 'rise' : 'other';
      putHTML('#c4Say', t('ch4.say.' + key, { p0: pct(p0), p1: pct(p1), p2: pct(p2) }));
    }
  });
  wire(sim, ['c4D', 'c4G1', 'c4G2', 'c4S']);
}

/* ───────── ch5: an occupation is a bundle of tasks ───────── */
{
  const cv = $('#c5Cv'), B = M.bundle;
  const ETAS = [['0.5', C.violet], ['1', C.mute], ['2', C.cyan]];
  const st = () => ({ x: num('c5C'), eta: Number(radio('c5Eta') || 2) });
  const sim = reg(cv, {
    draw() {
      const { x, eta } = st();
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [30, 14, 40, 40], 0, 2.5, 0, 1.4);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      xTicks(c, f, [[0, '100%'], [0.5, '32%'], [1, '10%'], [1.5, '3.2%'], [2, '1%'], [2.5, '0.3%']]);
      yTicks(c, f, ticksBy(0, 1.4, 0.2, v => fmt(v, 1)));
      line(c, [[f.L, f.Y(1)], [f.R, f.Y(1)]], C.line, 1, [3, 3]);
      const placed = [];
      for (const [e, col] of ETAS) {
        curve(c, f, v => B.E(Math.pow(10, -v), Number(e)), 0, 2.5, col, Number(e) === eta ? 2.6 : 1.2, null, 250);
        const v0 = Number(e) === 2 ? 1.73 : 0.9;
        label(c, 'η = ' + e, f.X(v0) + 6, f.Y(B.E(Math.pow(10, -v0), Number(e))) - 12, col, placed, f);
      }
      dot(c, f.X(x), f.Y(B.E(Math.pow(10, -x), eta)), 6, C.gold);
    },
    text() {
      const { x, eta } = st(), cc = Math.pow(10, -x), a = B.a(cc), P = B.P(cc), Q = B.Q(cc, eta), E = B.E(cc, eta);
      put('#c5Co', pct(cc, cc < 0.1 ? 1 : 0));
      put('#c5A', pct(a)); put('#c5P', fmt(P, 2)); put('#c5Q', times(Q)); put('#c5Em', times(E));
      const key = a <= 0 ? 'flat' : a >= 1 ? 'gone' : E > 1 ? 'up' : 'down';
      putHTML('#c5Say', t('ch5.say.' + key, { a: pct(a), P: fmt(P, 2), Q: times(Q), E: times(E) }));
    }
  });
  wire(sim, ['c5C'], ['c5Eta']);
}

/* ───────── ch6: the task model ───────── */
{
  const cv = $('#c6Cv'), T = M.task;
  const st = () => {
    const Mm = T.M[radio('c6Mach') || 'good'], N = num('c6N'), Iset = num('c6I'), Is = T.Istar(N, Mm);
    const I = Math.max(T.I0, Math.min(Iset, Is));
    return { Mm, N, Iset, I, Is, capped: Iset > Is + 1e-9, d: T.decompose(I, N, Mm) };
  };
  const sim = reg(cv, {
    draw() {
      const S = st();
      const { c, w, h } = fit(cv);
      // task strip on [0, 1.2]
      const f = frame(w, h, [30, 16, 0, 16], 0, 1.2, 0, 1);
      const sy = 34, sh = 30;
      c.fillStyle = C.grid; c.fillRect(f.L, sy, f.R - f.L, sh);
      c.fillStyle = 'rgba(99,199,230,.35)'; c.fillRect(f.X(S.N - 1), sy, f.X(S.I) - f.X(S.N - 1), sh);
      c.fillStyle = C.dimfill; c.fillRect(f.X(S.I), sy, f.X(S.N) - f.X(S.I), sh);
      c.strokeStyle = C.gold; c.lineWidth = 1.2; c.strokeRect(f.X(S.I), sy, f.X(S.N) - f.X(S.I), sh);
      if (S.Is < S.N - 1e-6) line(c, [[f.X(S.Is), sy - 8], [f.X(S.Is), sy + sh + 8]], C.gold, 2);
      const placed = [];
      label(c, t('ch6.cv.mk'), f.X(S.N - 1) + 4, sy - 12, C.cyan, placed, f);
      label(c, t('ch6.cv.lb'), f.X(S.N) - 4, sy - 12, C.ink, placed, f, 'right');
      c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center';
      [[S.N - 1, 'N−1'], [S.I, 'I'], [S.N, 'N']].forEach(([v, s]) => c.fillText(s, Math.max(f.L + 10, Math.min(f.R - 10, f.X(v))), sy + sh + (s === 'I' ? 34 : 16)));
      if (S.Is < S.N - 1e-6) label(c, t('ch6.cv.star'), f.X(S.Is), sy + sh + 52, C.gold, placed, f, 'center'); // below the letters N−1, I and N
      // bars: productivity, displacement, reinstatement, total (log points)
      const bars = [[t('ch6.cv.prod'), S.d.prod, C.cyan], [t('ch6.cv.disp'), S.d.disp, C.red], [t('ch6.cv.rein'), S.d.rein, C.green], [t('ch6.cv.tot'), S.d.total, C.gold]];
      const top = sy + sh + 72, bot = h - 18, lim = 0.8;
      c.font = FONT; const rows = bars.some(b => c.measureText(b[0]).width > (w - 32) / bars.length - 8); // names too long for columns: lying bars, each under its name
      if (rows) {
        const rh = (h - 4 - top) / bars.length, mid = w / 2, half = w / 2 - 58;
        bars.forEach(([name, v, col], i) => {
          const y = top + i * rh, vv = Math.max(-lim, Math.min(lim, v)), x = mid + half * vv / lim, by = y + 15, bh = Math.max(8, rh - 24);
          c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(name, 16, y + 6);
          c.fillStyle = col; c.globalAlpha = 0.85; c.fillRect(Math.min(mid, x), by, Math.abs(x - mid), bh); c.globalAlpha = 1;
          c.fillStyle = C.ink; c.textAlign = v >= 0 ? 'left' : 'right'; c.fillText(signed(v * 100, 1), x + (v >= 0 ? 6 : -6), by + bh / 2);
          line(c, [[mid, by - 2], [mid, by + bh + 2]], C.line, 1);
        });
        return;
      }
      const g = frame(w, h, [top, 16, h - bot, 16], 0, bars.length, -lim, lim);
      line(c, [[g.L, g.Y(0)], [g.R, g.Y(0)]], C.line, 1);
      const bw = (g.R - g.L) / bars.length;
      bars.forEach(([name, v, col], i) => {
        const x = g.L + i * bw + bw * 0.2, vv = Math.max(-lim, Math.min(lim, v));
        c.fillStyle = col; c.globalAlpha = 0.85; c.fillRect(x, Math.min(g.Y(0), g.Y(vv)), bw * 0.6, Math.abs(g.Y(vv) - g.Y(0))); c.globalAlpha = 1;
        c.fillStyle = C.ink; c.textAlign = 'center'; c.font = FONT;
        c.fillText(signed(v * 100, 1), x + bw * 0.3, v >= 0 ? g.Y(vv) - 9 : g.Y(vv) + 9);
        c.fillStyle = C.mute; c.fillText(name, x + bw * 0.3, v >= 0 ? g.Y(0) + 12 : g.Y(0) - 12);
      });
    },
    text() {
      const S = st(), d = S.d;
      put('#c6Io', fmt(S.Iset, 2)); put('#c6No', fmt(S.N, 2));
      put('#c6S', pct(d.s)); put('#c6Y', (d.yRel >= 1 ? '+' : '−') + pct(Math.abs(d.yRel - 1), 1)); put('#c6W', (d.wRel >= 1 ? '+' : '−') + pct(Math.abs(d.wRel - 1), 1)); put('#c6Star', fmt(S.Is, 3));
      const lp = v => t('u.lp', { v: signed(v * 100, 1) });
      const vars = { p: lp(d.prod), d: lp(d.disp), w: pct(Math.abs(d.wRel - 1), 1), y: pct(Math.abs(d.yRel - 1), 1), s: pct(d.s), star: fmt(S.Is, 3) };
      const key = Math.abs(d.s - (T.N0 - T.I0)) < 1e-9 && S.N > T.N0 + 1e-9 && d.wRel > 1 ? 'bal' : d.wRel >= 1 ? 'up' : 'down';
      const main = t('ch6.say.' + key, vars);
      putHTML('#c6Say', S.capped ? t('ch6.say.capped', Object.assign({ rest: main }, vars)) : main);
    }
  });
  wire(sim, ['c6I', 'c6N'], ['c6Mach']);
}

/* ───────── ch7: the bottleneck ───────── */
{
  const cv = $('#c7Cv'), N = M.neck;
  const st = () => ({ lm: num('c7M'), s: num('c7S') });
  const sim = reg(cv, {
    draw() {
      const { lm, s } = st();
      const { c, w, h } = fit(cv);
      const yTop = s < 1 ? Math.max(3, N.cap(s) * 1.25) : Math.max(3, N.Y(1e6, s) > 50 ? 50 : N.Y(1e6, s) * 1.1);
      const f = frame(w, h, [30, 52, 40, 40], 0, 6, 0, yTop);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      xTicks(c, f, [[0, '1'], [1, '10'], [2, '100'], [3, '10³'], [4, '10⁴'], [5, '10⁵'], [6, '10⁶']]);
      yTicks(c, f, ticksBy(0, yTop, yTop > 12 ? 10 : yTop > 5 ? 1 : 0.5, v => fmt(v, v % 1 ? 1 : 0)));
      // right axis: slow share 0..100%
      c.fillStyle = C.red; c.textAlign = 'left'; [0, 0.5, 1].forEach(v => c.fillText(pct(v), f.R + 6, f.B - (f.B - f.T) * v));
      const placed = [];
      if (s < 1) { line(c, [[f.L, f.Y(N.cap(s))], [f.R, f.Y(N.cap(s))]], C.mute, 1, [5, 4]); label(c, t('ch7.cv.cap') + ' ' + fmt(N.cap(s), 2), f.L + 6, f.Y(N.cap(s)) - 12, C.mute, placed, f); }
      curve(c, f, v => N.Y(Math.pow(10, v), s), 0, 6, C.cyan, 2.4);
      const shY = v => f.B - (f.B - f.T) * N.slowShare(Math.pow(10, v), s);
      const pts = []; for (let i = 0; i <= 120; i++) { const v = 6 * i / 120; pts.push([f.X(v), shY(v)]); }
      line(c, pts, C.red, 1.6, [6, 3]);
      label(c, t('ch7.cv.share'), f.X(0.2), shY(0.2) + 14, C.red, placed, f);
      const Y = N.Y(Math.pow(10, lm), s);
      dot(c, f.X(lm), Math.max(f.T, f.Y(Y)), 6, C.gold);
    },
    text() {
      const { lm, s } = st(), m = Math.pow(10, lm), Y = N.Y(m, s), sh = N.slowShare(m, s), wr = N.wageRel(m, s), cap = N.cap(s);
      put('#c7Mo', times(m, m < 10 ? 1 : 0)); put('#c7So', fmt(s, 1));
      put('#c7Y', times(Y, Y < 10 ? 3 : 1)); put('#c7Cap', isFinite(cap) ? times(cap, 2) : '∞'); put('#c7Sh', pct(sh, 2)); put('#c7W', times(wr, 1));
      putHTML('#c7Say', t('ch7.say.' + (s < 1 - 1e-9 ? 'neck' : 'sub'), { m: times(m, m < 10 ? 1 : 0), Y: times(Y, Y < 10 ? 3 : 1), cap: isFinite(cap) ? times(cap, 2) : '∞', sh: pct(sh, 2), w: times(wr, 1) }));
    }
  });
  wire(sim, ['c7M', 'c7S']);
}

/* ───────── ch8: Baumol's cost disease ───────── */
{
  const cv = $('#c8Cv'), Ba = M.baumol;
  const st = () => ({ g: num('c8G'), eta: num('c8Eta') });
  const sim = reg(cv, {
    draw() {
      const { g, eta } = st();
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [30, 46, 40, 44], 0, 100, 0, 1);
      axes(c, f, t('ch8.cv.x'), t('ch8.cv.share'));
      xTicks(c, f, ticksBy(0, 100, 10, v => fmt(v, 0)));
      yTicks(c, f, ticksBy(0, 1, 0.25, v => pct(v)));
      const pMax = Math.max(2, Ba.relPrice(g, 100));
      const PY = p => f.B - (f.B - f.T) * (p / pMax);
      c.fillStyle = C.cyan; c.textAlign = 'left'; [1, pMax / 2, pMax].forEach(p => c.fillText(times(p, p < 10 ? 1 : 0), f.R + 6, PY(p)));
      line(c, [[f.X(50), f.T], [f.X(50), f.B]], C.gold, 1, [4, 4]);
      curve(c, f, x => Ba.share(g, eta, x), 0, 100, C.red, 2.4);
      const pts = []; for (let i = 0; i <= 100; i++) pts.push([f.X(i), PY(Ba.relPrice(g, i))]);
      line(c, pts, C.cyan, 1.8);
      const placed = [];
      label(c, t('ch8.cv.t50'), f.X(50) + 6, f.T + 8, C.gold, placed, f);
      label(c, t('ch8.cv.price'), f.X(96), PY(Ba.relPrice(g, 96)) - 14, C.cyan, placed, f, 'right');
      dot(c, f.X(50), f.Y(Ba.share(g, eta, 50)), 5, C.red);
    },
    text() {
      const { g, eta } = st(), p = Ba.relPrice(g, 50), s = Ba.share(g, eta, 50), gr = Ba.growth(g, eta, 50);
      put('#c8Go', pct(g / 100, 1)); put('#c8Etao', fmt(eta, 1));
      put('#c8P', times(p, 2)); put('#c8S', pct(s, 1)); put('#c8Gr', pct(gr / 100, 2));
      const key = Math.abs(eta - 1) < 1e-9 ? 'flat' : eta < 1 ? 'up' : 'down';
      putHTML('#c8Say', t('ch8.say.' + key, { p: times(p, 2), s: pct(s, 1), g: pct(gr / 100, 2), g0: pct(Ba.growth(g, eta, 0) / 100, 2) }));
    }
  });
  wire(sim, ['c8G', 'c8Eta']);
}

/* ───────── ch9: the labour share ───────── */
{
  const cv = $('#c9Cv'), Sh = M.share;
  const st = () => ({ lk: num('c9K'), s: num('c9S') });
  const sim = reg(cv, {
    draw() {
      const { lk, s } = st();
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [30, 14, 40, 44], 0, 3, 0.3, 1);
      axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      xTicks(c, f, [[0, '1'], [1, '2'], [2, '4'], [3, '8']]);
      yTicks(c, f, ticksBy(0.3, 1, 0.1, v => pct(v)));
      curve(c, f, v => Sh.sL(Math.pow(2, v), 1), 0, 3, C.mute, 1.2, [5, 4]);
      curve(c, f, v => Sh.sL(Math.pow(2, v), s), 0, 3, C.cyan, 2.4);
      const placed = [];
      label(c, t('ch9.cv.ref'), f.X(0.1), f.Y(0.65) - 12, C.mute, placed, f);
      dot(c, f.X(lk), f.Y(Sh.sL(Math.pow(2, lk), s)), 6, C.gold);
    },
    text() {
      const { lk, s } = st(), K = Math.pow(2, lk), sl = Sh.sL(K, s), wr = Sh.wageRel(K, s), Y = Sh.Y(K, s) / Sh.Y(1, s);
      put('#c9Ko', times(K, K < 1 ? 2 : 1)); put('#c9So', fmt(s, 2));
      put('#c9Sh', pct(sl, 1)); put('#c9W', times(wr, 3)); put('#c9Y', times(Y, 3));
      const key = Math.abs(s - 1) < 1e-9 ? 'flat' : s > 1 ? 'fall' : 'rise';
      putHTML('#c9Say', t('ch9.say.' + key, { s: pct(sl, 1), w: times(wr, 3) }));
    }
  });
  wire(sim, ['c9K', 'c9S']);
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
