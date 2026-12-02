/* What a tonne of carbon should cost: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html). The runtime head follows physics/modern/how-a-reactor-stays-critical/app.js. */
(() => {
'use strict';
const M = window.CarbonModels;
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
const usd = (x, d) => t('u.usd', { v: fmt(x, d == null ? 0 : d) });
const usdt = (x, d) => t('u.usdt', { v: fmt(x, d == null ? 0 : d) });
const mt = (x, d) => t('u.mt', { v: fmt(x, d == null ? 1 : d) });
const signed = (x, d) => (x > 0.05 ? '+' : '') + fmt(x, d);
// money in dollars: zh in units of 1e8 / 1e4 dollars, en in billion / million (the unit words live in the copy)
function money(x) {
  const zh = effLang() === 'zh', big = zh ? 1e8 : 1e9, small = zh ? 1e4 : 1e6, edge = zh ? 1e7 : 1e9;
  if (Math.abs(x) >= edge) { const v = x / big; return t('u.big', { v: fmt(v, Math.abs(v) < 10 ? 2 : Math.abs(v) < 100 ? 1 : 0) }); }
  return t('u.small', { v: fmt(x / small, 0) });
}
// abatement in Gt: zh in units of 1e8 t, en Gt
const gt = g => t('u.gt', { v: effLang() === 'zh' ? fmt(g * 10, 0) : fmt(g, 0) });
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
function yTicks(c, f, items, right) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = right ? 'left' : 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, right ? f.R + 6 : f.L - 6, py); lastY = py; if (!right) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); } }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function poly(c, pts, fill) { c.fillStyle = fill; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); }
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
const clipTo = (c, f) => { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 2); c.clip(); };
const steps = (a, b, s) => { const r = []; for (let v = a; v <= b + 1e-9; v += s) r.push(v); return r; };

/* ───────── ch1: a Pigouvian tax ───────── */
{
  const cv = $('#c1Cv'), P0 = M.PIGOU;
  const st = () => ({ d: num('c1D'), t: num('c1T') });
  const sim = reg(cv, {
    draw() {
      const S = st(), R = M.pigou(S);
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 16, 40, 46], 0, 90, 0, 130);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      xTicks(c, f, steps(0, 90, 15).map(x => [x, fmt(x, 0)]));
      yTicks(c, f, steps(0, 130, 20).map(y => [y, fmt(y, 0)]));
      const D = q => P0.a - P0.b * q, MC = q => P0.c + P0.s * q;
      clipTo(c, f);
      const tri = [[f.X(R.Qs), f.Y(D(R.Qs))], [f.X(R.Qt), f.Y(D(R.Qt))], [f.X(R.Qt), f.Y(MC(R.Qt) + S.d)]];
      if (R.loss > 0.01) poly(c, tri, 'rgba(240,122,109,.38)');
      line(c, [[f.X(0), f.Y(D(0))], [f.X(90), f.Y(D(90))]], C.ink, 2);
      line(c, [[f.X(0), f.Y(MC(0))], [f.X(90), f.Y(MC(90))]], C.cyan, 2);
      if (S.d > 0) line(c, [[f.X(0), f.Y(MC(0) + S.d)], [f.X(90), f.Y(MC(90) + S.d)]], C.gold, 1.8, [6, 4]);
      if (S.t > 0) line(c, [[f.X(0), f.Y(MC(0) + S.t)], [f.X(90), f.Y(MC(90) + S.t)]], C.violet, 2);
      c.restore();
      line(c, [[f.X(R.Qt), f.Y(R.pBuy)], [f.X(R.Qt), f.B]], C.mute, 1, [3, 3]);
      dot(c, f.X(R.Qt), f.Y(R.pBuy), 5, C.gold);
      const placed = [];
      label(c, t('ch1.cv.dem'), f.X(82), f.Y(D(82)) - 14, C.ink, placed, f, 'right');
      label(c, t('ch1.cv.sup'), f.X(84), f.Y(MC(84)) + 14, C.cyan, placed, f, 'right');
      if (S.d > 0) label(c, t('ch1.cv.soc'), f.X(70), f.Y(MC(70) + S.d) - 14, C.gold, placed, f, 'right');
      if (S.t > 0) label(c, t('ch1.cv.tax'), f.X(8), f.Y(MC(8) + S.t) - 14, C.violet, placed, f);
    },
    text() {
      const S = st(), R = M.pigou(S);
      put('#c1Do', usdt(S.d)); put('#c1To', usdt(S.t));
      put('#c1Q', mt(R.Qt)); put('#c1Cut', pct(R.cut)); put('#c1Buy', usdt(R.buyRise, 1)); put('#c1Sell', usdt(R.sellFall, 1));
      put('#c1Rev', money(R.revenue * 1e6)); put('#c1Loss', money(R.loss * 1e6));
      const v = { q: mt(R.Qt), s: mt(R.Qs), l: money(R.loss * 1e6), b: usdt(R.buyRise, 1), k: usdt(R.sellFall, 1) };
      let k;
      if (S.d === 0) k = 'zero'; else if (S.t === 0) k = 'none'; else if (Math.abs(S.t - S.d) < 0.5) k = 'exact'; else k = S.t < S.d ? 'under' : 'over';
      if (k === 'zero' && S.t === 0) v.l = money(0);
      putHTML('#c1Say', t('ch1.say.' + k, v));
    }
  });
  onIn(['c1D', 'c1T'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: prices against quantities ───────── */
{
  const cv = $('#c2Cv');
  const st = () => ({ B: num('c2B'), th: num('c2Th') });
  const sim = reg(cv, {
    draw() {
      const S = st(), R = M.pq(S.B, S.th);
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 16, 40, 46], 0, 100, 0, 130);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      xTicks(c, f, steps(0, 100, 20).map(x => [x, fmt(x, 0)]));
      yTicks(c, f, steps(0, 120, 20).map(y => [y, fmt(y, 0)]));
      const MB = q => R.b0 - S.B * q, MC = q => q + S.th;
      clipTo(c, f);
      const tri = (q, col) => { if (Math.abs(q - R.qOpt) > 0.05) poly(c, [[f.X(q), f.Y(MB(q))], [f.X(q), f.Y(MC(q))], [f.X(R.qOpt), f.Y(R.pOpt)]], col); };
      tri(R.qTax, 'rgba(240,122,109,.38)'); tri(R.qCap, 'rgba(99,199,230,.32)');
      line(c, [[f.X(0), f.Y(MB(0))], [f.X(100), f.Y(MB(100))]], C.green, 2);
      line(c, [[f.X(0), f.Y(0)], [f.X(100), f.Y(100)]], C.mute, 1.4, [5, 4]);
      line(c, [[f.X(0), f.Y(MC(0))], [f.X(100), f.Y(MC(100))]], C.ink, 2);
      line(c, [[f.X(0), f.Y(50)], [f.X(100), f.Y(50)]], C.red, 1.6, [2, 3]);
      line(c, [[f.X(50), f.T], [f.X(50), f.B]], C.cyan, 1.6, [2, 3]);
      c.restore();
      dot(c, f.X(R.qTax), f.Y(50), 5, C.red); dot(c, f.X(R.qCap), f.Y(R.pCap), 5, C.cyan); dot(c, f.X(R.qOpt), f.Y(R.pOpt), 6, C.gold);
      const placed = [];
      label(c, t('ch2.cv.opt'), f.X(R.qOpt) + 8, f.Y(R.pOpt) - 16, C.gold, placed, f);
      label(c, t('ch2.cv.mb'), f.X(4), f.Y(MB(4)) - 14, C.green, placed, f);
      label(c, t('ch2.cv.mc'), f.X(92), f.Y(MC(92)) + 14, C.ink, placed, f, 'right');
      if (Math.abs(S.th) > 6) label(c, t('ch2.cv.mce'), f.X(92), f.Y(92) + (S.th > 0 ? 14 : -14), C.mute, placed, f, 'right');
      label(c, t('ch2.cv.tax'), f.X(98), f.Y(50) + 12, C.red, placed, f, 'right');
      label(c, t('ch2.cv.cap'), f.X(50) + 6, f.T + 8, C.cyan, placed, f);
    },
    text() {
      const S = st(), R = M.pq(S.B, S.th), E = M.pqExpected(S.B);
      put('#c2Bo', fmt(S.B, 2)); put('#c2Tho', (S.th > 0 ? '+' : '') + usdt(S.th));
      put('#c2Opt', fmt(R.qOpt, 1)); put('#c2Qt', fmt(R.qTax, 1)); put('#c2Pc', usdt(R.pCap));
      put('#c2Lt', fmt(R.lTax, 1)); put('#c2Lc', fmt(R.lCap, 1)); put('#c2Lh', fmt(R.lHyb, 1)); put('#c2E', fmt(E.eTax, 1) + ' / ' + fmt(E.eCap, 1));
      const v = { lt: fmt(R.lTax, 1), lc: fmt(R.lCap, 1), et: fmt(E.eTax, 1), ec: fmt(E.eCap, 1) };
      const k = Math.abs(S.th) < 0.5 ? 'zero' : Math.abs(S.B - 1) < 0.01 ? 'tie' : S.B < 1 ? 'tax' : 'cap';
      putHTML('#c2Say', t('ch2.say.' + k, v));
    }
  });
  onIn(['c2B', 'c2Th'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: the abatement cost curve ───────── */
{
  const cv = $('#c3Cv');
  const st = () => ({ p: num('c3P'), n: num('c3N') });
  const sim = reg(cv, {
    draw() {
      const S = st(), R = M.macAtPrice(S.p, S.n), L = R.list;
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [30, 16, 40, 46], 0, M.macTotal(), -60, 480);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const zh = effLang() === 'zh';
      xTicks(c, f, steps(0, 30, 5).map(x => [x, fmt(zh ? x * 10 : x, 0)]));
      yTicks(c, f, steps(-50, 450, 50).map(y => [y, fmt(y, 0)]));
      line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1);
      clipTo(c, f);
      let x0 = 0;
      for (const m of L) {
        const on = m.cost <= S.p, top = Math.max(m.cost, 0), bot = Math.min(m.cost, 0);
        c.fillStyle = on ? (m.cost < 0 ? 'rgba(122,214,160,.75)' : 'rgba(233,185,73,.62)') : C.dimfill;
        c.fillRect(f.X(x0) + 1, f.Y(top), f.X(x0 + m.pot) - f.X(x0) - 2, Math.max(1.5, f.Y(bot) - f.Y(top)));
        x0 += m.pot;
      }
      line(c, [[f.L, f.Y(S.p)], [f.R, f.Y(S.p)]], C.cyan, 2, [6, 4]);
      c.restore();
      const placed = [];
      label(c, t('ch3.cv.p') + ' ' + usdt(S.p), f.L + 6, f.Y(S.p) - 12, C.cyan, placed, f);
      if (R.last) {
        let xa = 0; for (const m of L) { if (m === R.last) break; xa += m.pot; }
        label(c, t('ch3.m.' + R.last.id), f.X(xa + R.last.pot / 2), f.Y(Math.max(R.last.cost, 0)) - 14, C.gold, placed, f, 'center');
      }
    },
    text() {
      const S = st(), R = M.macAtPrice(S.p, S.n), u = M.macUniform(R.A, S.n);
      put('#c3Po', usdt(S.p)); put('#c3No', String(S.n));
      put('#c3A', gt(R.A)); put('#c3C', money(R.cost * 1e9)); put('#c3U', money(u * 1e9));
      put('#c3R', R.cost > 0 ? t('u.x', { v: fmt(u / R.cost, 1) }) : '—');
      put('#c3L', R.last ? t('ch3.m.' + R.last.id) : '—');
      const v = { p: usdt(S.p), a: gt(R.A), c: money(R.cost * 1e9), u: money(u * 1e9) };
      const k = R.A >= M.macTotal() - 1e-9 ? 'all' : (!R.last || R.last.cost < 0) ? 'free' : 'some';
      putHTML('#c3Say', t('ch3.say.' + k, v));
    }
  });
  onIn(['c3P', 'c3N'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: the social cost of carbon ───────── */
{
  const cv = $('#c4Cv');
  const st = () => ({ r: num('c4R') / 100, S: num('c4S'), a3: num('c4A') / 100 });
  let key = '', R = null;
  const get = () => { const P = st(), k = P.r + '/' + P.S + '/' + P.a3; if (k !== key) { R = M.scc(P); key = k; } return R; };
  const sim = reg(cv, {
    draw() {
      const R = get();
      const { c, w, h } = fit(cv);
      const bin = 5, bars = [];
      for (let k = 1; k <= 300; k += bin) { let s = 0; for (let j = k; j < k + bin && j <= 300; j++) s += R.disc[j]; bars.push([k - 1, s]); }
      const top = Math.max(...bars.map(b => b[1])) * 1.15 || 1;
      const f = frame(0, 0, w, h, [30, 16, 40, 52], 0, 300, 0, top);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, steps(0, 300, 50).map(x => [x, fmt(x, 0)]));
      const stp = top > 20 ? 10 : top > 8 ? 2 : top > 3 ? 1 : top > 1.2 ? 0.5 : 0.2;
      yTicks(c, f, steps(0, top, stp).map(y => [y, fmt(y, stp < 1 ? 1 : 0)]));
      const bw = Math.max(1, f.X(bin) - f.X(0) - 1);
      for (const [x, s] of bars) { c.fillStyle = x >= 75 ? 'rgba(179,157,251,.75)' : 'rgba(233,185,73,.78)'; c.fillRect(f.X(x) + 0.5, f.Y(s), bw, f.B - f.Y(s)); }
      line(c, [[f.X(75), f.T], [f.X(75), f.B]], C.mute, 1, [4, 4]);
      const placed = []; label(c, t('ch4.cv.y2100'), f.X(75) + 6, f.T + 8, C.mute, placed, f);
    },
    text() {
      const P = st(), R = get();
      put('#c4Ro', pct(P.r, 1)); put('#c4So', t('u.deg', { v: fmt(P.S, 1) })); put('#c4Ao', pct(P.a3, 1));
      put('#c4Scc', usdt(R.scc)); put('#c4Late', pct(R.lateShare)); put('#c4W', t('u.tiny', { v: fmt(R.dT[50] * 1e12, 2) })); put('#c4Raw', usdt(R.nominal));
      $$('#lab4 .btn').forEach(b => b.setAttribute('aria-pressed', String(Math.abs(Number(b.dataset.r) / 100 - P.r) < 1e-9)));
      putHTML('#c4Say', t('ch4.say.' + (P.r < 0.03 ? 'low' : 'high'), { r: pct(P.r, 1), s: usdt(R.scc), l: pct(R.lateShare) }));
    }
  });
  onIn(['c4R', 'c4S', 'c4A'], () => { sim.text(); sim.dirty = true; });
  $$('#lab4 .btn').forEach(b => b.addEventListener('click', () => { document.getElementById('c4R').value = b.dataset.r; sim.text(); sim.dirty = true; }));
  langHooks.push(() => sim.text());
}

/* ───────── ch5: the fat tail ───────── */
{
  const cv = $('#c5Cv');
  let dmg = 'steep';
  const st = () => ({ widen: num('c5W'), cap: num('c5Cap'), dmg });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.tail(P), D = M.DAMAGE[dmg];
      const { c, w, h } = fit(cv);
      const xMax = Math.min(32, Math.max(12, P.cap + 2));
      let pk = 0; for (let s = 0.5; s <= xMax; s += 0.05) pk = Math.max(pk, M.sPdf(s, P.widen));
      const f = frame(0, 0, w, h, [30, 46, 40, 40], 0, xMax, 0, pk * 1.15);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.pdf'));
      xTicks(c, f, steps(0, xMax, xMax > 20 ? 5 : 2).map(x => [x, fmt(x, 0)]));
      // right axis: damage share 0..100%
      c.fillStyle = C.red; c.textAlign = 'left';
      for (const v of [0, 0.5, 1]) c.fillText(pct(v), f.R + 6, f.B - (f.B - f.T) * v);
      c.textAlign = 'right'; c.fillText(t('ch5.cv.dmg'), f.R + 40, f.T - 12);
      const pts = [[f.X(0), f.B]];
      for (let s = 0.4; s <= Math.min(xMax, P.cap); s += 0.05) pts.push([f.X(s), f.Y(M.sPdf(s, P.widen))]);
      pts.push([f.X(Math.min(xMax, P.cap)), f.B]);
      poly(c, pts, 'rgba(99,199,230,.25)'); line(c, pts.slice(1, -1), C.cyan, 2);
      const tailPts = [[f.X(4.5), f.B]]; for (let s = 4.5; s <= Math.min(xMax, P.cap); s += 0.05) tailPts.push([f.X(s), f.Y(M.sPdf(s, P.widen))]); tailPts.push([f.X(Math.min(xMax, P.cap)), f.B]);
      poly(c, tailPts, 'rgba(179,157,251,.35)');
      const dp = []; for (let s = 0; s <= xMax; s += 0.1) dp.push([f.X(s), f.B - (f.B - f.T) * D(s)]);
      line(c, dp, C.red, 2);
      line(c, [[f.X(P.cap), f.T], [f.X(P.cap), f.B]], C.mute, 1.2, [4, 4]);
      dot(c, f.X(R.median), f.Y(M.sPdf(R.median, P.widen)), 5, C.gold);
      const placed = [];
      label(c, t('ch5.cv.cap'), f.X(P.cap) + 6, f.T + 8, C.mute, placed, f);
      label(c, t('ch5.read.med'), f.X(R.median) + 8, f.Y(M.sPdf(R.median, P.widen)) - 10, C.gold, placed, f);
    },
    text() {
      const P = st(), R = M.tail(P);
      put('#c5Wo', t('u.x', { v: fmt(P.widen, 2) })); put('#c5Capo', t('u.deg', { v: fmt(P.cap, 0) }));
      put('#c5Med', t('u.deg', { v: fmt(R.median, 1) })); put('#c5P45', pct(R.p45)); put('#c5Ed', pct(R.eD, 1)); put('#c5Dm', pct(R.dMedian, 1));
      put('#c5Tail', pct(R.tailShare)); put('#c5Ce', pct(R.ce, 1));
      $$('#lab5 .btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.d === dmg)));
      const v = { e: pct(R.eD, 1), m: pct(R.dMedian, 1), x: t('u.x', { v: fmt(R.eD / R.dMedian, 1) }), t: pct(R.tailShare), c: pct(R.ce) };
      const k = R.ce > 2 * R.eD && R.ce > 0.2 ? 'dismal' : R.eD / R.dMedian < 1.5 ? 'mild' : 'tail';
      putHTML('#c5Say', t('ch5.say.' + k, v));
    }
  });
  onIn(['c5W', 'c5Cap'], () => { sim.text(); sim.dirty = true; });
  $$('#lab5 .btn').forEach(b => b.addEventListener('click', () => { dmg = b.dataset.d; sim.text(); sim.dirty = true; }));
  langHooks.push(() => sim.text());
}

/* ───────── ch6: leakage and border adjustment ───────── */
{
  const cv = $('#c6Cv');
  const st = () => ({ tau: num('c6Tau'), bF: num('c6Bf'), eF: num('c6Ef'), cbam: document.getElementById('c6Cb').checked });
  const sim = reg(cv, {
    draw() {
      const R = M.leakage(st());
      const { c, w, h } = fit(cv);
      const vals = [['home', R.dHome, C.cyan], ['for', R.dFor, C.red], ['world', R.dWorld, C.gold]];
      const lim = Math.max(10, ...vals.map(v => Math.abs(v[1]))) * 1.2;
      const f = frame(0, 0, w, h, [30, 16, 30, 52], 0, 3, -lim, lim);
      axes(c, f, '', t('ch6.cv.y'));
      const stp = lim > 40 ? 20 : lim > 20 ? 10 : 5;
      yTicks(c, f, steps(-Math.floor(lim / stp) * stp, lim, stp).map(y => [y, fmt(y, 0)]));
      line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1);
      const placed = [];
      vals.forEach(([k, v, col], i) => {
        const x0 = f.X(i + 0.22), x1 = f.X(i + 0.78);
        c.fillStyle = col; c.globalAlpha = 0.8; c.fillRect(x0, Math.min(f.Y(0), f.Y(v)), x1 - x0, Math.max(1.5, Math.abs(f.Y(v) - f.Y(0)))); c.globalAlpha = 1;
        label(c, t('ch6.cv.' + k), (x0 + x1) / 2, v >= 0 ? f.Y(0) + 12 : f.Y(0) - 12, col, placed, f, 'center');
      });
    },
    text() {
      const P = st(), R = M.leakage(P);
      put('#c6Tauo', usdt(P.tau)); put('#c6Bfo', fmt(P.bF, 2)); put('#c6Efo', fmt(P.eF, 1));
      put('#c6Dh', t('u.mt', { v: signed(R.dHome, 1) })); put('#c6Df', t('u.mt', { v: signed(R.dFor, 1) })); put('#c6Dw', t('u.mt', { v: signed(R.dWorld, 1) }));
      put('#c6Rate', R.dHome < -1e-9 ? pct(R.rate) : '—'); put('#c6Ph', usdt(R.now.pH)); put('#c6M', mt(R.now.M));
      const v = { r: fmt(R.rate, 2), w: mt(-R.dWorld), f: t('u.mt', { v: signed(R.dFor, 1) }), h: t('u.mt', { v: signed(R.dHome, 1) }), p: usdt(R.now.pH) };
      const k = P.tau === 0 ? 'none' : R.dFor < 0 ? 'neg' : 'leak';
      putHTML('#c6Say', t('ch6.say.' + k, v));
    }
  });
  onIn(['c6Tau', 'c6Bf', 'c6Ef'], () => { sim.text(); sim.dirty = true; });
  document.getElementById('c6Cb').addEventListener('change', () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
