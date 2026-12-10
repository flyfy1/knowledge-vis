/* Index Funds vs. Active Management: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials
   (figures/dg-*.html). Every number is computed by models.js (IndexModels); untouched labs show the numbers
   in the prose. Canvases draw only while on screen; nothing animates, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.IndexModels;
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
const pc = (x, d) => t('u.pct', { v: fmt(x, d == null ? 1 : d) });
const signedPc = (x, d) => (x > 0 ? '+' : '') + pc(x, d == null ? 2 : d);
const yr = x => t('u.yr', { v: fmt(x, 0) });
const bps = x => (x > 0 ? '+' : '') + t('u.bps', { v: fmt(x, 0) });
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
  for (const [x, s] of its) { const px = f.X(x); if (px < f.L - 1 || px > f.R + 1) continue; const w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 1 || py > f.B + 1) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function nice(lo, hi, n) {
  const span = hi - lo || 1, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, o = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + st * 1e-9; v += st) o.push(Math.abs(v) < st * 1e-9 ? 0 : v);
  return { ticks: o, d: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) };
}

/* ═════════ LAB 1 (ch2): Sharpe's arithmetic ═════════ */
{
  let feeP = M.SHARPE_DEFAULT.feeP, feeRet = M.SHARPE_DEFAULT.feeRet;
  const read = () => {
    const p = val('s2P');
    const proMax = Math.max(10, 95 - p);
    const pro = Math.min(val('s2Pro'), proMax);
    return { p, pro, retA: val('s2RetA'), feePro: val('s2Fee'), feeP, feeRet, recon: 0.1 };
  };
  function draw() {
    const o = read(), r = M.sharpe(o);
    out('s2P', pc(r.p, 0)); out('s2Pro', pc(r.pro, 0)); out('s2RetA', signedPc(o.retA, 1)); out('s2Fee', pc(o.feePro, 1));
    put('#s2ProGross', signedPc(r.gPro, 2));
    put('#s2ProNet', signedPc(r.nPro, 2));
    put('#s2PassNet', signedPc(r.nP, 2));
    put('#s2ActNet', signedPc(r.nAct, 2));
    put('#s2Say', t(r.proBeats ? 'ch2.say.beats' : 'ch2.say.trails', {
      pro: pc(r.pro, 0), ret: pc(r.ret, 0), gp: signedPc(r.gPro, 2), np: signedPc(r.nPro, 2),
      pass: signedPc(r.nP, 2), act: signedPc(r.nAct, 2)
    }));
    const { c, w, h } = fit($('#s2Cv'));
    const vals = [r.gP, r.nP, r.gPro, r.nPro, r.gRet, r.nRet, r.gAct, r.nAct];
    const lo = Math.min(-3, Math.floor(Math.min(...vals) * 2) / 2 - 0.5);
    const hi = Math.max(2, Math.ceil(Math.max(...vals) * 2) / 2 + 0.5);
    const f = frame(w, h, [28, 18, 44, 52], 0, 4, lo, hi);
    axes(c, f, '', t('ch2.cv.y'));
    const nt = nice(lo, hi, 5);
    yTicks(c, f, nt.ticks.map(v => [v, signedPc(v, nt.d)]));
    c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();

    const groups = [
      [t('ch2.grp.pass'), r.gP, r.nP],
      [t('ch2.grp.pro'), r.gPro, r.nPro],
      [t('ch2.grp.ret'), r.gRet, r.nRet],
      [t('ch2.grp.act'), r.gAct, r.nAct]
    ];
    const gw = (f.R - f.L) / 4, bw = Math.min(26, gw * 0.28);
    groups.forEach(([lbl, gv, nv], i) => {
      const cx = f.L + gw * (i + 0.5), y0 = f.Y(0);
      const drawBar = (x, v, col) => {
        const yv = f.Y(v);
        c.fillStyle = col;
        c.fillRect(x, Math.min(y0, yv), bw, Math.max(2, Math.abs(yv - y0)));
      };
      drawBar(cx - bw - 2, gv, C.cyan);
      drawBar(cx + 2, nv, C.gold);
      c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(lbl, cx, f.B + 16);
    });
  }
  radios('s2Mkt').forEach(r => r.addEventListener('change', () => {
    const preset = r.value === 'ashare' ? M.SHARPE_ASHARE : M.SHARPE_DEFAULT;
    $('#s2P').value = preset.p; $('#s2Pro').value = preset.pro; $('#s2RetA').value = preset.retA; $('#s2Fee').value = preset.feePro;
    feeP = preset.feeP; feeRet = preset.feeRet;
    s2.dirty = true;
  }));
  const s2 = reg($('#s2Cv'), { draw });
  onAll([$('#s2P'), $('#s2Pro'), $('#s2RetA'), $('#s2Fee')], 'input', () => { s2.dirty = true; });
  langHooks.push(() => { s2.dirty = true; });
  draw();
}

/* ═════════ LAB 2 (ch3): Fee drag ═════════ */
{
  const read = () => ({ r: val('s3R'), f: val('s3F'), T: val('s3T') });
  function draw() {
    const o = read(), d = M.feeDrag(o);
    out('s3R', pc(o.r, 1)); out('s3F', pc(o.f, 2)); out('s3T', yr(o.T));
    put('#s3W0', fmt(d.W0, 2) + '×');
    put('#s3W1', fmt(d.W1, 2) + '×');
    put('#s3Lost', pc(d.lost, 1));
    put('#s3Qyr', d.quarterYear ? yr(d.quarterYear) : '—');
    put('#s3Say', t(d.lost >= 25 ? 'ch3.say.heavy' : 'ch3.say.light', {
      t: yr(o.T), f: pc(o.f, 2), lost: pc(d.lost, 1), gl: pc(d.gainLost, 1)
    }));
    const { c, w, h } = fit($('#s3Cv'));
    const f = frame(w, h, [28, 18, 44, 52], 0, o.T, 1, Math.max(2, d.W0 * 1.05));
    axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    const xt = nice(0, o.T, 5); xTicks(c, f, xt.ticks.map(v => [v, fmt(v, 0)]));
    const yt = nice(1, f.y1, 5); yTicks(c, f, yt.ticks.map(v => [v, fmt(v, yt.d) + '×']));

    c.fillStyle = 'rgba(240,122,109,0.14)';
    c.beginPath();
    for (let t = 0; t <= o.T; t++) (t === 0 ? c.moveTo : c.lineTo).call(c, f.X(t), f.Y(d.w0[t]));
    for (let t = o.T; t >= 0; t--) c.lineTo(f.X(t), f.Y(d.w1[t]));
    c.closePath(); c.fill();

    const line = (arr, col) => {
      c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath();
      arr.forEach((v, i) => (i === 0 ? c.moveTo : c.lineTo).call(c, f.X(i), f.Y(v)));
      c.stroke();
    };
    line(d.w0, C.cyan); line(d.w1, C.gold);
  }
  const s3 = reg($('#s3Cv'), { draw });
  onAll([$('#s3R'), $('#s3F'), $('#s3T')], 'input', () => { s3.dirty = true; });
  langHooks.push(() => { s3.dirty = true; });
  draw();
}

/* ═════════ LAB 3 (ch4): Skewness & N-stock portfolios ═════════ */
{
  const read = () => ({ s: val('s4S'), idx: M.SKEW_DEFAULT.idx, T: val('s4T'), rf: M.SKEW_DEFAULT.rf, N: val('s4N') });
  function draw() {
    const o = read(), sk = M.skew(o), sp = M.skewPortfolios(o, 4000, 7);
    out('s4S', pc(o.s, 0)); out('s4T', yr(o.T)); out('s4N', t('u.n', { v: fmt(o.N, 0) }));
    put('#s4Med', pc(sk.medianAnn, 1));
    put('#s4Below', pc(sk.below, 1));
    put('#s4Net4', pc(sk.netTop4, 1));
    put('#s4Under', pc(sp.under, 1));
    put('#s4Say', t(sp.under >= 55 ? 'ch4.say.most' : 'ch4.say.half', {
      n: fmt(o.N, 0), under: pc(sp.under, 1), med: pc(sp.med, 1), idx: pc(sp.idxAnn, 1)
    }));
    const { c, w, h } = fit($('#s4Cv'));
    const lo = -10, hi = 25, bins = 28, step = (hi - lo) / bins;
    const cnt = new Array(bins).fill(0);
    for (const a of sp.anns) {
      const k = Math.min(bins - 1, Math.max(0, Math.floor((a - lo) / step)));
      cnt[k]++;
    }
    const maxC = Math.max(1, ...cnt);
    const f = frame(w, h, [28, 18, 44, 48], lo, hi, 0, maxC * 1.15);
    axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    const xt = nice(lo, hi, 6); xTicks(c, f, xt.ticks.map(v => [v, pc(v, 0)]));
    const bw = (f.R - f.L) / bins;
    cnt.forEach((v, i) => {
      const xMid = lo + (i + 0.5) * step;
      c.fillStyle = xMid < sp.idxAnn ? 'rgba(99,199,230,0.65)' : 'rgba(122,214,160,0.65)';
      const x = f.X(lo + i * step), y = f.Y(v);
      c.fillRect(x + 1, y, Math.max(1, bw - 2), f.B - y);
    });
    const vline = (x, col) => { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); };
    vline(sp.idxAnn, C.gold);
    vline(sp.med, C.red);
  }
  const s4 = reg($('#s4Cv'), { draw });
  onAll([$('#s4S'), $('#s4T'), $('#s4N')], 'input', () => { s4.dirty = true; });
  langHooks.push(() => { s4.dirty = true; });
  draw();
}

/* ═════════ LAB 4 (ch5): 1,000 coin-flipping managers ═════════ */
{
  const read = () => ({
    n: M.MONKEY_DEFAULT.n, years: M.MONKEY_DEFAULT.years,
    skilled: val('s5Sk'), alpha: val('s5A'), fee: val('s5Fee'), te: val('s5Te'),
    close: $('#s5Close').checked, closeAt: M.MONKEY_DEFAULT.closeAt, seed: M.MONKEY_DEFAULT.seed
  });
  function draw() {
    const o = read(), r = M.monkeys(o);
    out('s5Sk', pc(o.skilled, 0)); out('s5A', signedPc(o.alpha, 1)); out('s5Fee', pc(o.fee, 1)); out('s5Te', pc(o.te, 1));
    const shownMean = o.close ? r.meanAlive : r.meanAll;
    const shownTrail = o.close ? r.trailAlive : r.trailAll;
    put('#s5Streak', t('u.fund', { v: fmt(r.streak5, 0) }));
    put('#s5Rep', pc(r.rep, 1));
    put('#s5Mean', signedPc(shownMean, 2));
    put('#s5Trail', pc(shownTrail, 1));
    const key = o.close ? 'ch5.say.surv' : (o.skilled > 0 ? 'ch5.say.some' : 'ch5.say.zero');
    put('#s5Say', t(key, {
      sk: pc(o.skilled, 0), st: fmt(r.streak5, 0), rep: pc(r.rep, 1),
      alive: pc(r.alive, 1), meanAll: signedPc(r.meanAll, 2), meanAlive: signedPc(r.meanAlive, 2),
      trail: pc(shownTrail, 1)
    }));
    const { c, w, h } = fit($('#s5Cv'));
    const lim = Math.max(15, Math.ceil(o.te * 3));
    const f = frame(w, h, [28, 18, 44, 52], -lim, lim, -lim, lim);
    axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    const nt = nice(-lim, lim, 4);
    xTicks(c, f, nt.ticks.map(v => [v, signedPc(v, 0)]));
    yTicks(c, f, nt.ticks.map(v => [v, signedPc(v, 0)]));
    c.strokeStyle = C.mute; c.lineWidth = 1;
    c.beginPath(); c.moveTo(f.X(0), f.T); c.lineTo(f.X(0), f.B); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke();

    for (let i = 0; i < r.pts.length; i++) {
      const [x, y, isSk] = r.pts[i];
      if (Math.abs(x) > lim || Math.abs(y) > lim) continue;
      c.fillStyle = isSk ? C.gold : 'rgba(99,199,230,0.42)';
      c.beginPath(); c.arc(f.X(x), f.Y(y), isSk ? 2.8 : 2, 0, Math.PI * 2); c.fill();
    }
  }
  const s5 = reg($('#s5Cv'), { draw });
  onAll([$('#s5Sk'), $('#s5A'), $('#s5Fee'), $('#s5Te')], 'input', () => { s5.dirty = true; });
  $('#s5Close').addEventListener('change', () => { s5.dirty = true; });
  langHooks.push(() => { s5.dirty = true; });
  draw();
}

/* ═════════ LAB 5 (ch6): Years to tell skill from luck ═════════ */
{
  const read = () => ({ a: val('s6A'), te: val('s6Te'), T: val('s6T'), pi: val('s6Pi'), t: M.TSTAT_DEFAULT.t });
  function draw() {
    const o = read(), r = M.tstat(o);
    out('s6A', signedPc(o.a, 1)); out('s6Te', pc(o.te, 1)); out('s6T', yr(o.T)); out('s6Pi', pc(o.pi, 0));
    put('#s6Need', yr(Math.round(r.need)));
    put('#s6Tnow', fmt(r.tNow, 2));
    put('#s6Pow', pc(r.power, 1));
    put('#s6Lucky', pc(r.lucky, 1));
    put('#s6Say', t(r.lucky >= 35 ? 'ch6.say.lucky' : 'ch6.say.clear', {
      need: fmt(Math.round(r.need), 0), t: yr(o.T), pow: pc(r.power, 1), lucky: pc(r.lucky, 1)
    }));
    const { c, w, h } = fit($('#s6Cv'));
    const f = frame(w, h, [28, 18, 44, 52], 1, 40, 0, 100);
    axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    xTicks(c, f, [[1, '1'], [10, '10'], [20, '20'], [30, '30'], [40, '40']]);
    yTicks(c, f, [[0, '0%'], [25, '25%'], [50, '50%'], [75, '75%'], [100, '100%']]);

    const curve = (fn, col) => {
      c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath();
      for (let yrT = 1; yrT <= 40; yrT++) {
        const v = fn(M.tstat({ ...o, T: yrT }));
        (yrT === 1 ? c.moveTo : c.lineTo).call(c, f.X(yrT), f.Y(v));
      }
      c.stroke();
    };
    curve(res => res.power, C.green);
    curve(res => res.lucky, C.red);

    c.strokeStyle = C.gold; c.lineWidth = 1.5; c.setLineDash([4, 4]);
    c.beginPath(); c.moveTo(f.X(o.T), f.T); c.lineTo(f.X(o.T), f.B); c.stroke();
    c.setLineDash([]);
    c.fillStyle = C.green; c.beginPath(); c.arc(f.X(o.T), f.Y(r.power), 4.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = C.red; c.beginPath(); c.arc(f.X(o.T), f.Y(r.lucky), 4.5, 0, Math.PI * 2); c.fill();
  }
  const s6 = reg($('#s6Cv'), { draw });
  onAll([$('#s6A'), $('#s6Te'), $('#s6T'), $('#s6Pi')], 'input', () => { s6.dirty = true; });
  langHooks.push(() => { s6.dirty = true; });
  draw();
}

/* ═════════ LAB 6 (ch7): ETF creation-redemption arbitrage band ═════════ */
{
  const read = () => ({ nav: 100, prem: val('s7Prem'), spread: val('s7Sp'), cost: val('s7Cost') });
  function draw() {
    const o = read(), r = M.etfBand(o);
    out('s7Prem', bps(o.prem)); out('s7Sp', t('u.bps', { v: fmt(o.spread, 0) })); out('s7Cost', t('u.bps', { v: fmt(o.cost, 0) }));
    put('#s7Band', '±' + t('u.bps', { v: fmt(r.bandBps, 0) }));
    put('#s7Mkt', '$' + fmt(r.mkt, 2));
    put('#s7Act', t('ch7.act.' + r.action));
    put('#s7Ex', t('u.bps', { v: fmt(r.excess, 0) }));
    put('#s7Say', t('ch7.say.' + r.action, {
      mkt: '$' + fmt(r.mkt, 2), lo: '$' + fmt(r.lo, 2), hi: '$' + fmt(r.hi, 2),
      band: t('u.bps', { v: fmt(r.bandBps, 0) }), ex: t('u.bps', { v: fmt(r.excess, 0) })
    }));
    const { c, w, h } = fit($('#s7Cv'));
    const f = frame(w, h, [28, 18, 44, 58], 0, 10, 99.2, 100.8);
    axes(c, f, '', t('ch7.cv.y'));
    yTicks(c, f, [[99.4, '$99.40'], [99.7, '$99.70'], [100.0, '$100.00'], [100.3, '$100.30'], [100.6, '$100.60']]);

    c.fillStyle = 'rgba(99,199,230,0.16)';
    c.fillRect(f.L, f.Y(r.hi), f.R - f.L, f.Y(r.lo) - f.Y(r.hi));
    c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.setLineDash([4, 4]);
    c.beginPath(); c.moveTo(f.L, f.Y(r.hi)); c.lineTo(f.R, f.Y(r.hi)); c.moveTo(f.L, f.Y(r.lo)); c.lineTo(f.R, f.Y(r.lo)); c.stroke();
    c.setLineDash([]);

    c.strokeStyle = C.mute; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(f.L, f.Y(r.nav)); c.lineTo(f.R, f.Y(r.nav)); c.stroke();

    const my = f.Y(Math.max(99.25, Math.min(100.75, r.mkt)));
    c.strokeStyle = C.gold; c.lineWidth = 3;
    c.beginPath(); c.moveTo(f.X(2), my); c.lineTo(f.X(8), my); c.stroke();
    c.fillStyle = C.gold; c.beginPath(); c.arc(f.X(5), my, 5.5, 0, Math.PI * 2); c.fill();
  }
  const s7 = reg($('#s7Cv'), { draw });
  onAll([$('#s7Prem'), $('#s7Sp'), $('#s7Cost')], 'input', () => { s7.dirty = true; });
  langHooks.push(() => { s7.dirty = true; });
  draw();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
