/* What each option strategy bets on: i18n runtime, wiring and drawing.
   All visible text comes from copy.*.js (generated from content.<lang>.md); static diagrams are inline SVG partials
   (figures/dg-*.html). Every number is computed by models.js (Black-Scholes-Merton). Canvases draw only while on screen. */
(() => {
'use strict';
const M = window.StrategyModels, O0 = M.DEFAULTS, ST = M.STRATS;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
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
  const Lg = effLang();
  let s = (COPY[Lg] && COPY[Lg][key] != null) ? COPY[Lg][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = (x, d) => M.fmt(x, d);
const pc = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 1 : d) });
const usd = (x, d) => {
  if (!isFinite(x)) return x > 0 ? '+∞' : x < 0 ? '−∞' : '—';
  const v = fmt(x, d == null ? 0 : d), neg = /^[−-]/.test(v);
  return (neg ? '−' : '') + t('u.usd', { v: neg ? v.slice(1) : v });
};
const days = x => t('u.day', { v: fmt(x, 0) });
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
const io = new IntersectionObserver(es => es.forEach(e => {
  for (const s of sims) if (s.cvs.includes(e.target)) { e.target.__vis = e.isIntersecting; s.vis = s.cvs.some(cv => cv.__vis); s.dirty = true; }
}), { rootMargin: '60px' });
function reg(cvs, o) { o.cvs = [].concat(cvs); o.vis = false; o.dirty = true; sims.push(o); o.cvs.forEach(cv => io.observe(cv)); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const radioVal = name => { const r = document.querySelector(`input[name=${name}]:checked`); return r ? r.value : null; };
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const onAll = (els, ev, fn) => els.forEach(e => e.addEventListener(ev, fn));
const val = id => +$('#' + id).value;
const out = (id, s) => put('#' + id + 'o', s);
const radios = name => $$(`input[name=${name}]`);

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const Lf = m[3], R = w - m[1], T = m[0], Bt = h - m[2];
  return { L: Lf, R, T, B: Bt, x0, x1, y0, y1, X: x => Lf + (R - Lf) * (x - x0) / (x1 - x0), Y: y => Bt - (Bt - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 14); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  const its = items.slice().sort((a, b) => f.X(a[0]) - f.X(b[0]));
  for (const [x, s] of its) {
    const px = f.X(x); if (px < f.L - 1 || px > f.R + 1) continue;
    const w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2);
    if (cx - w / 2 < lastR + 8) continue;
    c.fillText(s, cx, f.B + 13); lastR = cx + w / 2;
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke();
  }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) {
    const py = f.Y(y); if (py > lastY - 14 || py < f.T - 1 || py > f.B + 1) continue;
    c.fillText(s, f.L - 6, py); lastY = py;
    c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke();
  }
}
function nice(lo, hi, n) {
  const span = hi - lo || 1, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
  const st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, o = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + st * 1e-9; v += st) o.push(Math.abs(v) < st * 1e-9 ? 0 : v);
  return { ticks: o, d: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) };
}
const tk = (lo, hi, n, fn) => { const k = nice(lo, hi, n); return k.ticks.map(v => [v, fn ? fn(v, k.d) : fmt(v, k.d)]); };
const kTick = v => Math.abs(v) >= 1000 ? fmt(v / 1000, Math.abs(v) % 1000 ? 1 : 0) + 'k' : fmt(v, 0);
function line(c, P, f, col, lw, dash) {
  c.strokeStyle = col; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.setLineDash(dash || []);
  c.beginPath(); let first = true;
  for (const [x, y] of P) {
    if (y == null || !isFinite(y)) { first = true; continue; }
    const px = f.X(x), py = f.Y(y);
    if (first) c.moveTo(px, py); else c.lineTo(px, py);
    first = false;
  }
  c.stroke(); c.setLineDash([]);
}
function vline(c, f, x, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.4; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); }
function hline(c, f, y, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
const MARG = [30, 14, 40, 56];
const span = arrs => { let lo = Infinity, hi = -Infinity; for (const a of arrs) for (const v of a) { if (v == null || !isFinite(v)) continue; if (v < lo) lo = v; if (v > hi) hi = v; } return [lo, hi]; };
const ys = P => P.map(p => p[1]);

/* ═════════ ch1: building blocks & payoff diagram ═════════ */
(function ch1() {
  const cv = $('#s1Cv'); let S = {};
  function update() {
    const id = radioVal('s1Strat'), el = val('s1El'), sig = val('s1Sig') / 100;
    const legs = ST[id], o = { ...O0, sigma: sig }, sm = M.summary(legs, o, false);
    S = { id, legs, o, el, sm };
    out('s1El', days(el)); out('s1Sig', pc(sig, 0));
    put('#s1Cost', usd(sm.cost));
    put('#s1MaxP', usd(sm.maxProfit));
    put('#s1MaxL', usd(sm.maxLoss));
    put('#s1Be', sm.breakevens.length ? sm.breakevens.map(x => fmt(x, 2)).join(' / ') : '—');
    const kind = (id === 'straddle' || id === 'condor' || id === 'fly') ? 'range' : id === 'ratio' ? 'ratio' : 'dir';
    put('#s1Say', t('ch1.say.' + kind, { cost: usd(Math.abs(sm.cost)), dir: sm.cost >= 0 ? t('ch1.debit') : t('ch1.credit'), be: sm.breakevens.map(x => fmt(x, 1)).join(' / ') }));
    sim.dirty = true;
  }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { legs, o, el } = S;
      const now = [], exp = [];
      for (let x = 440; x <= 560; x += 2) { now.push([x, M.pnl(legs, o, x, el)]); exp.push([x, M.pnl(legs, o, x, 30)]); }
      let [lo, hi] = span([ys(now), ys(exp), [0]]);
      const pad = Math.max(200, (hi - lo) * 0.1); lo -= pad; hi += pad;
      const f = frame(w, h, MARG, 440, 560, lo, hi);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      xTicks(c, f, [[440, '440'], [460, '460'], [480, '480'], [500, '500'], [520, '520'], [540, '540'], [560, '560']]);
      yTicks(c, f, tk(lo, hi, 4, kTick));
      clip(c, f, () => {
        hline(c, f, 0, C.line, [4, 4]);
        vline(c, f, 500, C.red, [4, 4]);
        line(c, exp, f, C.mute, 1.8, [5, 4]);
        line(c, now, f, C.gold, 2.5);
      });
    }
  });
  onAll(radios('s1Strat'), 'change', update);
  onAll([$('#s1El'), $('#s1Sig')], 'input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch2: synthetic equivalence ═════════ */
(function ch2() {
  const cv = $('#s2Cv'); let S = {};
  function update() {
    const tgtId = radioVal('s2Tgt'), q = val('s2Q') / 100;
    const recipe = { stock: +radioVal('s2Stk'), call: +radioVal('s2Call'), put: +radioVal('s2Put'), bond: +radioVal('s2Bond') };
    const tgt = M.TARGETS[tgtId], o = { ...O0, K: 500, q };
    const chk = M.synthCheck(tgt, recipe, o);
    const tgtLegs = M.recipeLegs(tgt, 500), recLegs = M.recipeLegs(recipe, 500);
    S = { tgtLegs, recLegs, o, chk, q };
    out('s2Q', pc(q, 1));
    put('#s2TgtC', usd(chk.costTarget));
    put('#s2RecC', usd(chk.costRecipe));
    put('#s2Diff', usd(chk.diff));
    put('#s2Gap', usd(chk.gap));
    const key = !chk.same ? 'gap' : q > 0 ? 'div' : 'match';
    put('#s2Say', t('ch2.say.' + key, { diff: usd(Math.abs(chk.diff)), gap: usd(chk.gap), q: pc(q, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { tgtLegs, recLegs } = S;
      const pT = [], pR = [];
      for (let x = 440; x <= 560; x += 2) { pT.push([x, M.payoff(tgtLegs, x)]); pR.push([x, M.payoff(recLegs, x)]); }
      let [lo, hi] = span([ys(pT), ys(pR), [0]]);
      const pad = Math.max(500, (hi - lo) * 0.1); lo -= pad; hi += pad;
      const f = frame(w, h, MARG, 440, 560, lo, hi);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      xTicks(c, f, [[440, '440'], [470, '470'], [500, '500'], [530, '530'], [560, '560']]);
      yTicks(c, f, tk(lo, hi, 4, kTick));
      clip(c, f, () => {
        hline(c, f, 0, C.line, [4, 4]);
        line(c, pT, f, C.cyan, 3, [6, 4]);
        line(c, pR, f, C.gold, 2.2);
      });
    }
  });
  onAll([...radios('s2Tgt'), ...radios('s2Stk'), ...radios('s2Call'), ...radios('s2Put'), ...radios('s2Bond')], 'change', update);
  $('#s2Q').addEventListener('input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch4: volatility & range strategies ═════════ */
(function ch4() {
  const cv = $('#s4Cv'); let S = {};
  function update() {
    const id = radioVal('s4Strat'), el = val('s4El'), sig = val('s4Sig') / 100;
    const legs = ST[id], o = { ...O0, sigma: sig }, sm = M.summary(legs, o, false), at500 = M.pnl(legs, o, 500, el);
    S = { id, legs, o, el, sm, at500 };
    out('s4El', days(el)); out('s4Sig', pc(sig, 0));
    put('#s4Cost', usd(sm.cost));
    put('#s4MaxP', usd(sm.maxProfit));
    put('#s4MaxL', usd(sm.maxLoss));
    put('#s4At500', usd(at500));
    const kind = (id === 'straddle' || id === 'strangle') ? 'long' : id === 'ratio' ? 'ratio' : 'short';
    put('#s4Say', t('ch4.say.' + kind, { at500: usd(at500), el: days(el), maxp: usd(sm.maxProfit) }));
    sim.dirty = true;
  }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { legs, o, el } = S;
      const now = [], exp = [];
      for (let x = 440; x <= 560; x += 2) { now.push([x, M.pnl(legs, o, x, el)]); exp.push([x, M.pnl(legs, o, x, 30)]); }
      let [lo, hi] = span([ys(now), ys(exp), [0]]);
      const pad = Math.max(200, (hi - lo) * 0.1); lo -= pad; hi += pad;
      const f = frame(w, h, MARG, 440, 560, lo, hi);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, [[440, '440'], [460, '460'], [480, '480'], [500, '500'], [520, '520'], [540, '540'], [560, '560']]);
      yTicks(c, f, tk(lo, hi, 4, kTick));
      clip(c, f, () => {
        hline(c, f, 0, C.line, [4, 4]);
        vline(c, f, 500, C.red, [4, 4]);
        line(c, exp, f, C.mute, 1.8, [5, 4]);
        line(c, now, f, C.gold, 2.5);
      });
    }
  });
  onAll(radios('s4Strat'), 'change', update);
  onAll([$('#s4El'), $('#s4Sig')], 'input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch5: calendar & diagonal spreads ═════════ */
(function ch5() {
  const cv = $('#s5Cv'); let S = {};
  function update() {
    const id = radioVal('s5Strat'), el = val('s5El'), biv = val('s5BackIv') / 100, fiv = val('s5FrontIv') / 100;
    const baseLegs = ST[id];
    const openLegs = [M.L('C', baseLegs[0].K, -1, 30, { iv: fiv }), M.L('C', baseLegs[1].K, 1, 60, { iv: 0.2 })];
    const nowLegs = [M.L('C', baseLegs[0].K, -1, 30, { iv: fiv }), M.L('C', baseLegs[1].K, 1, 60, { iv: biv })];
    const cost0 = M.cost(openLegs, O0);
    const valAt = (x, d) => M.value(nowLegs, O0, x, d) - cost0;
    const peak = valAt(500, el), lo = valAt(460, el), hi = valAt(540, el);
    S = { openLegs, nowLegs, cost0, el, peak, lo, hi, biv, fiv };
    out('s5El', days(el)); out('s5BackIv', pc(biv, 0)); out('s5FrontIv', pc(fiv, 0));
    put('#s5Cost', usd(cost0));
    put('#s5Peak', usd(peak));
    put('#s5Lo', usd(lo));
    put('#s5Hi', usd(hi));
    const key = biv < 0.18 && peak < 500 ? 'crush' : peak > 0 ? 'win' : 'wing';
    put('#s5Say', t('ch5.say.' + key, { peak: usd(peak), lo: usd(lo), hi: usd(hi) }));
    sim.dirty = true;
  }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { openLegs, nowLegs, cost0, el } = S;
      const cur = [], d0 = [];
      for (let x = 440; x <= 560; x += 2) { cur.push([x, M.value(nowLegs, O0, x, el) - cost0]); d0.push([x, M.value(openLegs, O0, x, 0) - cost0]); }
      let [lo, hi] = span([ys(cur), ys(d0), [0]]);
      const pad = Math.max(150, (hi - lo) * 0.12); lo -= pad; hi += pad;
      const f = frame(w, h, MARG, 440, 560, lo, hi);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      xTicks(c, f, [[440, '440'], [460, '460'], [480, '480'], [500, '500'], [520, '520'], [540, '540'], [560, '560']]);
      yTicks(c, f, tk(lo, hi, 4, kTick));
      clip(c, f, () => {
        hline(c, f, 0, C.line, [4, 4]);
        vline(c, f, 500, C.red, [4, 4]);
        line(c, d0, f, C.mute, 1.8, [5, 4]);
        line(c, cur, f, C.gold, 2.5);
      });
    }
  });
  onAll(radios('s5Strat'), 'change', update);
  onAll([$('#s5El'), $('#s5BackIv'), $('#s5FrontIv')], 'input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch6: POP vs expected value ═════════ */
(function ch6() {
  const cv = $('#s6Cv'); let S = {};
  function update() {
    const id = radioVal('s6Strat'), mu = val('s6Mu') / 100, vol = val('s6Vol') / 100, fee = val('s6Fee');
    const legs = ST[id], bpop = M.brokerPop(legs, O0), res = M.odds(legs, O0, { mu, s: vol }, fee);
    S = { legs, bpop, res, fee };
    out('s6Mu', pc(mu, 0)); out('s6Vol', pc(vol, 0)); out('s6Fee', usd(fee, 1));
    put('#s6Bpop', pc(bpop, 1));
    put('#s6Rpop', pc(res.pop, 1));
    put('#s6Win', usd(res.avgWin));
    put('#s6Loss', usd(res.avgLoss));
    put('#s6Ev', usd(res.ev));
    const key = Math.abs(res.ev) < 5 ? 'zero' : res.ev > 0 ? 'pos' : 'neg';
    put('#s6Say', t('ch6.say.' + key, { pop: pc(res.pop, 1), ev: usd(res.ev), win: usd(res.avgWin), loss: usd(Math.abs(res.avgLoss)) }));
    sim.dirty = true;
  }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { legs, res } = S, D = res.dist;
      const pts = []; let maxP = 0;
      for (let x = 420; x <= 580; x += 2) { const p = D.pdf(x); if (p > maxP) maxP = p; pts.push([x, p, M.payoff(legs, x) - res.costT]); }
      const f = frame(w, h, MARG, 420, 580, 0, maxP * 1.15);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      xTicks(c, f, [[420, '420'], [460, '460'], [500, '500'], [540, '540'], [580, '580']]);
      yTicks(c, f, [[0, '0']]);
      clip(c, f, () => {
        for (let i = 0; i < pts.length - 1; i++) {
          const [x0, p0, pnl0] = pts[i], [x1, p1] = pts[i + 1];
          c.fillStyle = pnl0 > 0 ? 'rgba(122,214,160,0.28)' : 'rgba(240,122,109,0.28)';
          c.beginPath(); c.moveTo(f.X(x0), f.Y(0)); c.lineTo(f.X(x0), f.Y(p0)); c.lineTo(f.X(x1), f.Y(p1)); c.lineTo(f.X(x1), f.Y(0)); c.closePath(); c.fill();
        }
        line(c, pts.map(p => [p[0], p[1]]), f, C.ink, 2);
        vline(c, f, 500, C.gold, [4, 4]);
      });
    }
  });
  onAll(radios('s6Strat'), 'change', update);
  onAll([$('#s6Mu'), $('#s6Vol'), $('#s6Fee')], 'input', update);
  langHooks.push(update); update();
})();

/* ═════════ ch9: ex-dividend early exercise ═════════ */
(function ch9() {
  const cv = $('#s9Cv'); let S = {};
  function update() {
    const s = val('s9S'), dte = val('s9Dte'), D = val('s9Div');
    const o = { S: s, K: 500, dte, sigma: 0.2, r: 0.03, D };
    const ec = M.earlyCall(o), crit = M.criticalS({ K: 500, dte, sigma: 0.2, r: 0.03, D });
    S = { o, ec, crit };
    out('s9S', usd(s)); out('s9Dte', days(dte)); out('s9Div', usd(D, 1));
    put('#s9Ex', usd(ec.ex, 2));
    put('#s9Hold', usd(ec.hold, 2));
    put('#s9PutInt', usd(ec.put + ec.interest, 2));
    put('#s9Crit', isFinite(crit) ? usd(crit, 2) : '—');
    put('#s9Say', t('ch9.say.' + (ec.exercise ? 'ex' : 'hold'), { ex: usd(ec.ex, 2), hold: usd(ec.hold, 2), tv: usd(ec.tv, 2), d: usd(D, 1) }));
    sim.dirty = true;
  }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { o, crit } = S;
      const ex = [], hold = [];
      for (let x = 500; x <= 580; x += 2) { const r = M.earlyCall({ ...o, S: x }); ex.push([x, r.ex]); hold.push([x, r.hold]); }
      const f = frame(w, h, MARG, 500, 580, 0, 82);
      axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      xTicks(c, f, [[500, '500'], [520, '520'], [540, '540'], [560, '560'], [580, '580']]);
      yTicks(c, f, tk(0, 80, 4));
      clip(c, f, () => {
        if (isFinite(crit) && crit <= 580) vline(c, f, crit, C.red, [4, 4]);
        line(c, ex, f, C.cyan, 2.2);
        line(c, hold, f, C.gold, 2.2);
      });
    }
  });
  onAll([$('#s9S'), $('#s9Dte'), $('#s9Div')], 'input', update);
  langHooks.push(update); update();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
