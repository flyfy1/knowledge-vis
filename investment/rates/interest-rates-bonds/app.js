/* interest-rates-bonds: pure model -> state -> render. Numbers shown are computed from the model at runtime. */

const COL = { cyan: '#67d7f9', orange: '#f6a45b', green: '#74dfaa', red: '#e0644e', violet: '#b79cff', ink: '#eaf4f8', muted: '#a8bac4', grid: '#294052', dim: '#1b2d3c' };
const $ = id => document.getElementById(id);
function setup(c) {
  const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
  const w = Math.max(200, Math.round(c.getBoundingClientRect().width || 300));
  const ratio = (w >= 560 && c.dataset.wide) ? +c.dataset.wide : +c.dataset.ratio;
  const h = Math.round(w * ratio);
  c.style.height = h + 'px';
  const bw = Math.round(w * dpr), bh = Math.round(h * dpr);
  if (c.width !== bw) c.width = bw;
  if (c.height !== bh) c.height = bh;
  const ctx = c.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); c._dpr = dpr; c._labels = [];
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h, wide: w >= 560 };
}
// Canvas labels (2026-11-09 canvas text survey): within one drawing pass a label that would overlap one already
// drawn on the same canvas moves a line down or up, and every label is kept inside the canvas. o.mw caps the width
// (fillText maxWidth); o.free draws exactly at (x, y). Rotated or scaled text is drawn as given.
let labelTurn = 0, labelTick = false;
function text(ctx, s, x, y, o) {
  o = o || {}; ctx.fillStyle = o.color || COL.muted; ctx.font = (o.bold ? '600 ' : '') + (o.size || 13) + 'px system-ui,sans-serif'; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
  const c = ctx.canvas, T = ctx.getTransform(), d = c._dpr || 1;
  if (!o.free && String(s).trim() && T.b === 0 && T.c === 0 && Math.abs(T.a - d) < 1e-6 && Math.abs(T.d - d) < 1e-6) {
    if (!labelTick) { labelTick = true; queueMicrotask(() => { labelTurn++; labelTick = false; }); }
    if (c._labelTurn !== labelTurn) { c._labelTurn = labelTurn; c._labels = []; }
    const m = ctx.measureText(s), sq = o.mw && m.width > o.mw ? o.mw / m.width : 1, W = c.width / d, H = c.height / d, ox = T.e / d, oy = T.f / d;
    const b = { l: x - m.actualBoundingBoxLeft * sq + ox, r: x + m.actualBoundingBoxRight * sq + ox, t: y - m.actualBoundingBoxAscent + oy, b: y + m.actualBoundingBoxDescent + oy };
    const dx = b.l < 2 ? 2 - b.l : b.r > W - 2 ? Math.max(2 - b.l, W - 2 - b.r) : 0, dy = b.t < 2 ? 2 - b.t : b.b > H - 2 ? Math.max(2 - b.t, H - 2 - b.b) : 0;
    x += dx; y += dy; b.l += dx; b.r += dx; b.t += dy; b.b += dy;
    const lh = b.b - b.t + 3, hit = (q, e) => q.s !== s || Math.abs(q.l - b.l) > 1 || Math.abs(q.t - b.t) > 1 ? Math.min(q.r, b.r) - Math.max(q.l, b.l) > 2 && Math.min(q.b, b.b + e) - Math.max(q.t, b.t + e) > 2 : false;
    const e = [0, lh, -lh, 2 * lh, -2 * lh, 3 * lh, -3 * lh].find(e => b.t + e >= 2 && b.b + e <= H - 2 && !c._labels.some(q => hit(q, e))) || 0;
    y += e; c._labels.push({ s, l: b.l, r: b.r, t: b.t + e, b: b.b + e });
  }
  if (o.mw) ctx.fillText(s, x, y, o.mw); else ctx.fillText(s, x, y);
}
function line(ctx, x1, y1, x2, y2, col, lw, dash) { ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
function dot(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
function slider(id, fn) { const e = $(id); e.addEventListener('input', () => { fn(+e.value); const o = $(id + 'v'); if (o) o.textContent = e.value; }); }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function arrow(ctx, x1, y1, x2, y2, col, lw) { line(ctx, x1, y1, x2, y2, col, lw || 2); const a = Math.atan2(y2 - y1, x2 - x1), s = 6 + (lw || 2) * 1.6; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)); ctx.lineTo(x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); }
function curve(ctx, pts, col, lw) { if (!pts.length) return; ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.beginPath(); pts.forEach((p, i) => { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
function axes(ctx, L, col) { line(ctx, L.x, L.y, L.x, L.y + L.h, col || COL.grid, 1); line(ctx, L.x, L.y + L.h, L.x + L.w, L.y + L.h, col || COL.grid, 1); }
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let x = s; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
// prices beside the vertical axis
function prices(ctx, L, Y, vs) { vs.forEach(v => { line(ctx, L.x, Y(v), L.x + L.w, Y(v), COL.dim, 1); text(ctx, money(v), L.x - 6, Y(v) + 4, { align: 'right', size: 11 }); }); }
const TICKERS = [];
function ticker(fn) { let id = 0, last = 0, on = false; const o = { get running() { return on; }, start() { if (on) return; on = true; last = 0; const loop = ts => { if (!on) return; const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts; if (fn(dt) === false) { on = false; return; } id = requestAnimationFrame(loop); }; id = requestAnimationFrame(loop); }, stop() { on = false; if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(id); } }; TICKERS.push(o); return o; }
function onHide() { TICKERS.forEach(x => x.stop()); }
const money = v => Math.round(v).toLocaleString('en-US');
const f1 = v => (Math.round(v * 10) / 10).toFixed(1);

/* Model: PV = FV/(1+r)^t; bond PV = sum of discounted coupons + principal. Pure functions exported. */
const pv = (fv, r, t) => fv / Math.pow(1 + r, t);
const bondPV = (coupon, years, principal, r) => { let s = 0; for (let k = 1; k <= years; k++) s += coupon / Math.pow(1 + r, k); return s + principal / Math.pow(1 + r, years); };
// Yield to maturity: the one rate at which the bond's payments are worth exactly the price paid (bisection).
const ytm = (price, coupon, years, principal) => { let lo = -0.5, hi = 1; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (bondPV(coupon, years, principal, m) > price) lo = m; else hi = m; } return (lo + hi) / 2; };
// Macaulay duration: average waiting time, each payment weighted by its share of the present value.
const duration = (coupon, years, principal, r) => { let s = 0; for (let k = 1; k <= years; k++) s += k * pv(coupon + (k === years ? principal : 0), r, k); return s / bondPV(coupon, years, principal, r); };
const verdict = (y, r) => Math.abs(y - r) < 0.0005 ? 'askSame' : y > r ? 'askCheap' : 'askDear';
const S = { ask: 1000, r1: 5, t1: 5, r2: 5, r3: 8, r4: 5, c6: 5, n6: 10, r6: 5 };
function render0() {
  const { ctx, w, h } = setup($('cv0'));
  const L = { x: 44, y: 30, w: w - 60, h: h - 70 };
  axes(ctx, L);
  const bw = L.w / 5;
  for (let k = 1; k <= 5; k++) {
    const v = k === 5 ? 1050 : 50, top = 1050;
    ctx.fillStyle = COL.orange; ctx.fillRect(L.x + (k - 1) * bw + 8, L.y + L.h - v / top * L.h, bw - 16, 50 / top * L.h);
    if (k === 5) { ctx.fillStyle = COL.cyan; ctx.fillRect(L.x + 4 * bw + 8, L.y + L.h - 1000 / top * L.h, bw - 16, 1000 / top * L.h); }
    text(ctx, money(v), L.x + (k - 0.5) * bw, L.y + L.h - v / top * L.h - 6, { align: 'center', size: 11, color: COL.orange });
    text(ctx, k + '', L.x + (k - 0.5) * bw, L.y + L.h + 14, { align: 'center', size: 10 });
  }
  text(ctx, t('lblCoupon') + ' 50', L.x, L.y + L.h + 30, { size: 11, color: COL.orange });
  text(ctx, t('lblPrincipal') + ' ' + money(1000), L.x + 120, L.y + L.h + 30, { size: 11, color: COL.cyan });
  $('ro0').textContent = t('s0ro');
}
function render1() {
  const { ctx, w, h } = setup($('cv1'));
  const r = S.r1 / 100;
  const L = { x: 52, y: 20, w: w - 68, h: h - 56 };
  axes(ctx, L);
  const X = tt => L.x + tt / 10 * L.w, Y = v => L.y + L.h - v / 1000 * L.h; prices(ctx, L, Y, [0, 500, 1000]);
  const pts = [];
  for (let tt = 0; tt <= 10; tt += 0.25) pts.push([X(tt), Y(pv(1000, r, tt))]);
  curve(ctx, pts, COL.orange, 2.5);
  line(ctx, X(S.t1), L.y, X(S.t1), L.y + L.h, COL.ink, 1.5, [4, 3]);
  dot(ctx, X(S.t1), Y(pv(1000, r, S.t1)), 5, COL.cyan);
  [0, 5, 10].forEach(tt => text(ctx, tt + '', X(tt), L.y + L.h + 14, { align: 'center', size: 10 }));
  text(ctx, t('lblYears'), L.x + L.w, L.y + L.h + 30, { align: 'right', size: 11 });
  $('ro1').textContent = t('s1ro', { t: S.t1, r: S.r1, pv: money(pv(1000, r, S.t1)) });
}
function render2() {
  const { ctx, w, h } = setup($('cv2'));
  const L = { x: 52, y: 20, w: w - 68, h: h - 56 };
  axes(ctx, L);
  const X = r => L.x + (r - 1) / 9 * L.w, Y = v => L.y + L.h - (v - 600) / 600 * L.h; prices(ctx, L, Y, [600, 800, 1000, 1200]);
  const pts = [];
  for (let r = 1; r <= 10; r += 0.25) pts.push([X(r), Y(bondPV(50, 5, 1000, r / 100))]);
  curve(ctx, pts, COL.orange, 2.5);
  const r = S.r2 / 100, v = bondPV(50, 5, 1000, r);
  line(ctx, X(S.r2), L.y, X(S.r2), L.y + L.h, COL.ink, 1.5, [4, 3]);
  dot(ctx, X(S.r2), Y(v), 5, COL.cyan);
  [1, 5, 10].forEach(rr => text(ctx, rr + '%', X(rr), L.y + L.h + 14, { align: 'center', size: 10 }));
  text(ctx, t('lblBondPV'), L.x + L.w - 6, L.y + 16, { align: 'right', size: 12, color: COL.orange });
  $('ro2').textContent = t('s2ro', { r: S.r2, pv: money(v) });
}
function render3() {
  const { ctx, w, h } = setup($('cv3'));
  const r = S.r3 / 100, old = bondPV(50, 5, 1000, r);
  const L = { x: 52, y: 30, w: w - 68, h: h - 70 };
  axes(ctx, L);
  const bw = L.w / 2 - 20, Y = v => L.y + L.h - v / 1250 * L.h;
  ctx.fillStyle = COL.orange; ctx.fillRect(L.x, Y(old), bw, L.y + L.h - Y(old));
  ctx.fillStyle = COL.cyan; ctx.fillRect(L.x + bw + 40, Y(1000), bw, L.y + L.h - Y(1000));
  text(ctx, money(Math.round(old)), L.x + bw / 2, Y(old) - 6, { align: 'center', size: 12, color: COL.orange });
  text(ctx, money(1000), L.x + bw + 40 + bw / 2, Y(1000) - 6, { align: 'center', size: 12, color: COL.cyan });
  text(ctx, t('lblOldBond'), L.x + bw / 2, L.y + L.h + 16, { align: 'center', size: 11, color: COL.orange });
  text(ctx, t('lblNewBond'), L.x + bw + 40 + bw / 2, L.y + L.h + 16, { align: 'center', size: 11, color: COL.cyan });
  $('ro3').textContent = t(S.r3 > 5 ? 's3ro' : S.r3 < 5 ? 's3roUp' : 's3roEq', { r: S.r3, p: old.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/, ','), g: Math.abs(S.r3 - 5) * 10, gap: Math.abs(1000 - old).toFixed(2) });
}
// Asking price against the buyer's yield (moved from the Claude Code edition, 2026-12-23)
function render3b() {
  const { ctx, w, h } = setup($('cv3b')), L = { x: 46, y: 26, w: w - 62, h: h - 66 }, X = p => L.x + (p - 780) / 460 * L.w, Y = y => L.y + L.h - y * 100 / 12 * L.h;
  axes(ctx, L); [0, 2, 4, 6, 8, 10, 12].forEach(v => { line(ctx, L.x, Y(v / 100), L.x + L.w, Y(v / 100), COL.dim, 1); text(ctx, v + '%', L.x - 6, Y(v / 100) + 4, { align: 'right', size: 11 }); });
  [800, 1000, 1200].forEach(p => text(ctx, money(p), X(p), L.y + L.h + 15, { align: 'center', size: 11 })); text(ctx, t('askX'), L.x + L.w, L.y + L.h + 32, { align: 'right', size: 11 });
  const pts = []; for (let p = 780; p <= 1240; p += 10) pts.push([X(p), Y(ytm(p, 50, 5, 1000))]); curve(ctx, pts, COL.orange, 2.5);
  const r = S.r3 / 100, y = ytm(S.ask, 50, 5, 1000), v = verdict(y, r); line(ctx, L.x, Y(r), L.x + L.w, Y(r), COL.cyan, 2, [6, 4]);
  text(ctx, t('askNew', { r: S.r3 }), L.x + L.w, Y(r) - 7, { align: 'right', size: 12, color: COL.cyan }); text(ctx, t('askY'), L.x, L.y - 10, { size: 11, color: COL.orange });
  dot(ctx, X(S.ask), Y(y), 6, v === 'askSame' ? COL.green : COL.ink);
  $('askv').textContent = money(S.ask); $('ro3b').textContent = t('askRo', { p: money(S.ask), y: (y * 100).toFixed(2), r: S.r3 }) + ' ' + t(v);
}
function render4() {
  const { ctx, w, h } = setup($('cv4'));
  const L = { x: 52, y: 20, w: w - 68, h: h - 56 };
  axes(ctx, L);
  const X = r => L.x + (r - 1) / 9 * L.w, Y = v => L.y + L.h - (v - 500) / 900 * L.h; prices(ctx, L, Y, [600, 800, 1000, 1200, 1400]);
  const p2 = [], p10 = [];
  for (let r = 1; r <= 10; r += 0.25) { p2.push([X(r), Y(bondPV(50, 2, 1000, r / 100))]); p10.push([X(r), Y(bondPV(50, 10, 1000, r / 100))]); }
  curve(ctx, p2, COL.cyan, 2.5); curve(ctx, p10, COL.orange, 2.5);
  const r = S.r4 / 100, v2 = bondPV(50, 2, 1000, r), v10 = bondPV(50, 10, 1000, r);
  line(ctx, X(S.r4), L.y, X(S.r4), L.y + L.h, COL.ink, 1.5, [4, 3]);
  dot(ctx, X(S.r4), Y(v2), 5, COL.cyan); dot(ctx, X(S.r4), Y(v10), 5, COL.orange);
  text(ctx, t('lblShort'), X(10) - 4, Y(bondPV(50, 2, 1000, 0.10)) - 8, { align: 'right', size: 11, color: COL.cyan });
  text(ctx, t('lblLong'), X(10) - 4, Y(bondPV(50, 10, 1000, 0.10)) + 18, { align: 'right', size: 11, color: COL.orange });
  [1, 5, 10].forEach(rr => text(ctx, rr + '%', X(rr), L.y + L.h + 14, { align: 'center', size: 10 }));
  const signed = s => (s > 0 ? '+' : '') + s.replace('-', '−');
  const d2 = f1((v2 - 1000) / 1000 * 100), d10 = f1((v10 - 1000) / 1000 * 100);
  $('ro4').textContent = t('s4ro', { r: S.r4, p2: money(Math.round(v2)), d2: signed(d2), p10: money(Math.round(v10)), d10: signed(d10) });
}
// A bond as weights on a plank: amounts, present values and the balance point
function render6() {
  const { ctx, w, h } = setup($('cv6')), n = S.n6, c = S.c6 * 10, r = S.r6 / 100, L = { x: 44, y: 24, w: w - 58, h: h - 76 }, top = 1000 + c;
  const bw = L.w / n, X = k => L.x + (k - 0.5) * bw, Y = v => L.y + L.h - v / top * L.h, bar = Math.max(3, Math.min(34, bw * 0.7));
  [0, 500, 1000].forEach(v => { line(ctx, L.x, Y(v), L.x + L.w, Y(v), v ? COL.dim : COL.grid, 1); text(ctx, money(v), L.x - 6, Y(v) + 4, { align: 'right', size: 11 }); });
  for (let k = 1; k <= n; k++) {
    const v = c + (k === n ? 1000 : 0), p = pv(v, r, k);
    if (v) { ctx.strokeStyle = COL.muted; ctx.lineWidth = 1; ctx.strokeRect(X(k) - bar / 2, Y(v), bar, L.y + L.h - Y(v)); }
    ctx.fillStyle = COL.orange; ctx.fillRect(X(k) - bar / 2, Y(p), bar, L.y + L.h - Y(p));
    if (k === 1 || k === n || k % (n > 12 ? 5 : n > 6 && w < 560 ? 2 : 1) === 0 && n - k > (n > 12 ? 2 : 0.5)) text(ctx, k + '', X(k), h - 8, { align: 'center', size: 11, free: true });
  }
  text(ctx, t('xYr'), L.x - 6, h - 8, { align: 'right', size: 11, free: true });
  const D = duration(c, n, 1000, r), x = X(D), y = L.y + L.h + 3; ctx.fillStyle = COL.cyan; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 14); ctx.lineTo(x + 8, y + 14); ctx.closePath(); ctx.fill();
  text(ctx, D.toFixed(1), x + (x > w - 60 ? -12 : 12), y + 13, { align: x > w - 60 ? 'right' : 'left', size: 12, color: COL.cyan, bold: true, free: true });
  const P0 = bondPV(c, n, 1000, r), P1 = bondPV(c, n, 1000, r + 0.01), sg = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
  $('ro6').textContent = t('ro6', { p: P0.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/, ','), d: D.toFixed(2), r: S.r6, r1: S.r6 + 1, x: sg((P1 / P0 - 1) * 100), e: sg(-D / (1 + r)) });
  const q = $('fb6'); if (q.dataset.k) q.textContent = t(q.dataset.k);
}
function render5() {
  const { ctx, w, h } = setup($('cv5'));
  const L = { x: 52, y: 20, w: w - 68, h: h - 56 };
  axes(ctx, L);
  const X = r => L.x + (r - 1) / 9 * L.w, Y = v => L.y + L.h - (v - 600) / 600 * L.h; prices(ctx, L, Y, [600, 800, 1000, 1200]);
  const pts = [];
  for (let r = 1; r <= 10; r += 0.25) pts.push([X(r), Y(bondPV(50, 5, 1000, r / 100))]);
  curve(ctx, pts, COL.orange, 2.5);
  line(ctx, X(5), L.y, X(5), L.y + L.h, COL.ink, 1.5, [4, 3]);
  dot(ctx, X(5), Y(1000), 5, COL.cyan);
  [1, 5, 10].forEach(rr => text(ctx, rr + '%', X(rr), L.y + L.h + 14, { align: 'center', size: 10 }));
  text(ctx, t('lblRate'), L.x + L.w, L.y + L.h + 30, { align: 'right', size: 11 });
  text(ctx, t('lblBondPV'), L.x + L.w - 6, L.y + 16, { align: 'right', size: 12, color: COL.orange });
}
function wire() {
  slider('r1', v => { S.r1 = v; render1(); }); slider('t1', v => { S.t1 = v; render1(); });
  slider('r2', v => { S.r2 = v; render2(); });
  slider('r3', v => { S.r3 = v; render3(); render3b(); });
  slider('ask', v => { S.ask = v; render3b(); }); $('askFair').addEventListener('click', () => { S.ask = bondPV(50, 5, 1000, S.r3 / 100); $('ask').value = S.ask; render3b(); });
  ['c6', 'n6', 'r6'].forEach(id => slider(id, v => { S[id] = v; render6(); }));
  $('check6').addEventListener('click', () => { const c = document.querySelector('input[name="q6"]:checked'), ok = !!c && c.value === 'c', q = $('fb6'); q.dataset.k = ok ? 'q6ok' : 'q6no'; q.style.color = ok ? COL.green : COL.orange; render6(); });
  slider('r4', v => { S.r4 = v; render4(); });
}
const RENDERS = [render0, render1, render2, render3, render3b, render4, render6, render5];
function renderAll() { RENDERS.forEach(f => f()); }
function boot() {
  initLang();
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  wire();
  window.addEventListener('langchange', renderAll);
  let raf = 0; window.addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(renderAll); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) onHide(); });
  const links = [...document.querySelectorAll('.step-nav a')], steps = [...document.querySelectorAll('.step')];
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60%' }); steps.forEach(s => io.observe(s)); }
  renderAll();
}
if (typeof document !== 'undefined' && document.getElementById('ro0')) boot();
if (typeof module !== 'undefined') module.exports = { pv, bondPV, ytm, duration, verdict };
