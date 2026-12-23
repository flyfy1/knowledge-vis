/* carnot-cycle: pure model -> state -> render. Numbers shown are computed from the model at runtime. */
const COL = { cyan: '#67d7f9', orange: '#f6a45b', green: '#74dfaa', red: '#e0644e', violet: '#b79cff', ink: '#eaf4f8', muted: '#a8bac4', grid: '#294052', dim: '#1b2d3c' };
const $ = id => document.getElementById(id);
const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
/* deterministic RNG so every run of a demo is repeatable */
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let x = s; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
const TICKERS = [];
/* ticker(fn): fn(dtSeconds) returns false to stop. Stops when the tab is hidden. */
function ticker(fn) { let id = 0, last = 0, on = false; const o = { get running() { return on; }, start() { if (on) return; on = true; last = 0; const loop = ts => { if (!on) return; const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts; if (fn(dt) === false) { on = false; return; } id = requestAnimationFrame(loop); }; id = requestAnimationFrame(loop); }, stop() { on = false; if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(id); } }; TICKERS.push(o); return o; }
function onHide() { TICKERS.forEach(x => x.stop()); }
function pointerXY(c, ev) { const r = c.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }
function slider10(id, fn) { const e = $(id); e.addEventListener('input', () => { fn(+e.value / 10); const o = $(id + 'v'); if (o) o.textContent = (e.value / 10).toFixed(1); }); }

/* Model: ideal gas with nR = 1 J/K, V1 = 1 (volume units), adiabatic index gamma = 5/3 (monatomic). Pure functions throughout. */
const GAMMA = 5 / 3, EXPN = 1 / (GAMMA - 1);
function states(Th, Tc, r) { const V1 = 1, V2 = r, V3 = r * Math.pow(Th / Tc, EXPN), V4 = Math.pow(Th / Tc, EXPN); return [[V1, Th], [V2, Th], [V3, Tc], [V4, Tc]]; }
const Pof = (V, T) => T / V;
const heatHot = (Th, r) => Th * Math.log(r), heatCold = (Tc, r) => Tc * Math.log(r);
const netWork = (Th, Tc, r) => (Th - Tc) * Math.log(r);
const efficiency = (Th, Tc) => 1 - Tc / Th;
const cop = (Th, Tc) => Tc / (Th - Tc);
const workToCool = (Q, Th, Tc) => Q / cop(Th, Tc);
const isoWork = (T, V1, V2) => T * Math.log(V2 / V1);
/* n strips, each as tall as the curve at its left edge */
function stripWork(T, V1, V2, n) { const d = (V2 - V1) / n; let s = 0; for (let i = 0; i < n; i++) s += Pof(V1 + d * i, T) * d; return s; }
/* position on the loop: s in [0,4): 0 hot isotherm expand, 1 adiabatic expand, 2 cold isotherm compress, 3 adiabatic compress */
function loopPoint(s, Th, Tc, r) { const st = states(Th, Tc, r), k = Math.floor(s) % 4, f = s - Math.floor(s); let V, T;
  if (k === 0) { T = Th; V = st[0][0] * Math.pow(r, f); } else if (k === 1) { T = Th - (Th - Tc) * f; V = st[1][0] * Math.pow(Th / T, EXPN); }
  else if (k === 2) { T = Tc; V = st[2][0] * Math.pow(st[3][0] / st[2][0], f); } else { T = Tc + (Th - Tc) * f; V = st[3][0] * Math.pow(Tc / T, EXPN); }
  return { V, T, P: Pof(V, T), k }; }
function loopWork(Th, Tc, r) { let W = 0, prev = loopPoint(0, Th, Tc, r); const N = 4000; for (let i = 1; i <= N; i++) { const q = loopPoint(i * 4 / N, Th, Tc, r); W += 0.5 * (prev.P + q.P) * (q.V - prev.V); prev = q; } return W; } // closed integral of P dV, trapezoid
/* entropy ledger of any engine between Th and Tc that takes in Qh and claims efficiency eta (J/K) */
function entropyLedger(Th, Tc, eta, Qh) { const W = eta * Qh, Qc = Qh - W, hot = -Qh / Th, cold = Qc / Tc; return { W, Qc, hot, cold, total: hot + cold }; }
const f0 = v => String(Math.round(v)), f1 = v => (Math.round(v * 10) / 10).toFixed(1), f2 = v => (Math.round(v * 100) / 100).toFixed(2);
const S = { T0: 400, V20: 3, N0: 4, Tc1: 300, Th2: 500, Tc2: 300, r2: 2.5, s2: 0, Th3: 500, Tc3: 300, r3: 2.5, Th4: 500, Tc4: 300, Th5: 300, Tc5: 270, Th6: 500, Tc6: 300, claim: 0.5 };
const PCOL = [COL.red, COL.orange, COL.cyan, COL.violet];
const play2 = ticker(dt => { S.s2 = (S.s2 + dt * 0.5) % 4; render2(); });
function frame(ctx, w, h, vmax, pmax) { const L = { x: 40, y: 14, w: w - 54, h: h - 46 }; axes(ctx, L); const X = v => L.x + v / vmax * L.w, Y = p => L.y + L.h - p / pmax * L.h; text(ctx, 'V', L.x + L.w, L.y + L.h + 28, { align: 'right', size: 11 }); text(ctx, 'P', L.x + 4, L.y + 10, { size: 11 }); const step = Math.max(1, Math.ceil(vmax / 8)); for (let v = 0; v <= vmax; v += step) text(ctx, String(v), X(v), L.y + L.h + 14, { align: 'center', size: 10 }); return { L, X, Y }; }
function pathPts(f, a, b, X, Y, n) { const p = []; for (let i = 0; i <= n; i++) { const q = f(a + (b - a) * i / n); p.push([X(q.V), Y(q.P)]); } return p; }
function drawLoop(ctx, F, Th, Tc, r, shade) { const seg = k => pathPts(s => loopPoint(s, Th, Tc, r), k, k + 1, F.X, F.Y, 60); const all = [].concat(seg(0), seg(1), seg(2), seg(3));
  if (shade) { ctx.fillStyle = shade; ctx.beginPath(); all.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); }
  [0, 1, 2, 3].forEach(k => curve(ctx, seg(k), PCOL[k], 3)); }
function render0() {
  $('V20v').textContent = S.V20.toFixed(1);
  const { ctx, w, h } = setup($('cv0')), T = S.T0, V2 = S.V20, vmax = 5.2, pmax = 500 / 1 * 1.05 * 1.2, F = frame(ctx, w, h, vmax, 600 * 1.05);
  const n = 80, pts = []; for (let i = 0; i <= n; i++) { const v = 1 + (vmax - 1) * i / n; pts.push([F.X(v), F.Y(Pof(v, T))]); }
  for (let i = 0, d = (V2 - 1) / S.N0; i < S.N0; i++) { const v = 1 + d * i, x = F.X(v), y = F.Y(Pof(v, T)), bw = F.X(v + d) - x, bh = F.Y(0) - y; ctx.fillStyle = 'rgba(246,164,91,.3)'; ctx.fillRect(x, y, bw, bh); ctx.strokeStyle = 'rgba(246,164,91,.7)'; ctx.lineWidth = 1; ctx.strokeRect(x, y, bw, bh); }
  curve(ctx, pts, COL.orange, 3); line(ctx, F.X(V2), F.Y(0), F.X(V2), F.Y(Pof(V2, T)), COL.cyan, 1.5, [4, 3]); text(ctx, t('lblArea'), F.X((1 + V2) / 2), F.Y(Pof(V2, T) * 0.4), { align: 'center', size: 12, color: COL.ink, bold: true });
  $('ro0').textContent = t('s0ro', { T: T, V2: f2(V2), w: f1(isoWork(T, 1, V2)), N: S.N0, n: f1(stripWork(T, 1, V2, S.N0)), d: f1(stripWork(T, 1, V2, S.N0) - isoWork(T, 1, V2)) });
}
function render1() {
  const { ctx, w, h } = setup($('cv1')), Th = 500, Tc = S.Tc1, r = 3, F = frame(ctx, w, h, 3.4, 600 * 1.05);
  const hot = [], cold = []; for (let i = 0; i <= 60; i++) { const v = 1 + (r - 1) * i / 60; hot.push([F.X(v), F.Y(Pof(v, Th))]); cold.push([F.X(v), F.Y(Pof(v, Tc))]); }
  ctx.fillStyle = 'rgba(116,223,170,.3)'; ctx.beginPath(); hot.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); cold.slice().reverse().forEach(p => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.fill();
  curve(ctx, hot, COL.red, 3); curve(ctx, cold, COL.cyan, 3); text(ctx, t('lblHotCurve', { T: Th }), F.X(1.05), F.Y(Th) - 8, { size: 11, color: COL.red }); text(ctx, t('lblColdCurve', { T: Tc }), F.X(3), Math.min(F.Y(0) - 5, F.Y(Pof(3, Tc)) + 18), { align: 'right', size: 11, color: COL.cyan });
  if (Tc < Th) text(ctx, t('lblNet'), F.X(1.9), F.Y(Pof(1.9, (Th + Tc) / 2)), { align: 'center', size: 12, color: COL.ink, bold: true });
  const wo = isoWork(Th, 1, r), wi = isoWork(Tc, 1, r); $('ro1').innerHTML = t('s1ro', { Tc: Tc, wo: f0(wo), wi: f0(wi), net: f0(wo - wi), frac: f0((wo - wi) / wo * 100) });
}
function render2() {
  $('r2v').textContent = S.r2.toFixed(1);
  const { ctx, w, h } = setup($('cv2')), Th = S.Th2, Tc = S.Tc2, r = S.r2, st = states(Th, Tc, r), vmax = st[2][0] * 1.08, F = frame(ctx, w, h, vmax, Th * 1.08);
  drawLoop(ctx, F, Th, Tc, r, 'rgba(116,223,170,.16)'); st.forEach((q, i) => { dot(ctx, F.X(q[0]), F.Y(Pof(q[0], q[1])), 4, COL.ink); text(ctx, String(i + 1), F.X(q[0]) + 6, F.Y(Pof(q[0], q[1])) - 6, { size: 11, color: COL.ink, bold: true }); });
  const c = loopPoint(S.s2, Th, Tc, r); dot(ctx, F.X(c.V), F.Y(c.P), 7, COL.ink); $('play2').textContent = play2.running ? t('pause') : t('play');
  const lab = ['procIso1', 'procAd1', 'procIso2', 'procAd2'][c.k]; $('ro2').innerHTML = t('s2ro', { proc: t(lab), T: f0(c.T), V: f2(c.V), P: f0(c.P), qh: f0(heatHot(Th, r)), qc: f0(heatCold(Tc, r)), w: f0(netWork(Th, Tc, r)) });
}
function render3() {
  const { ctx, w, h } = setup($('cv3')), Th = S.Th3, Tc = S.Tc3, r = S.r3, qh = heatHot(Th, r), qc = heatCold(Tc, r), W = netWork(Th, Tc, r), L = { x: 20, y: 22, w: w - 40, h: h - 60 }, sc = L.w / 1500;
  text(ctx, t('lblQh', { v: f0(qh) }), L.x, L.y - 6, { size: 12, color: COL.red, bold: true }); ctx.fillStyle = COL.red; ctx.fillRect(L.x, L.y, qh * sc, 26);
  const y2 = L.y + 70; ctx.fillStyle = COL.green; ctx.fillRect(L.x, y2, W * sc, 26); ctx.fillStyle = COL.cyan; ctx.fillRect(L.x + W * sc, y2, qc * sc, 26);
  text(ctx, t('lblW', { v: f0(W) }), L.x, y2 - 6, { size: 12, color: COL.green, bold: true }); text(ctx, t('lblQc', { v: f0(qc) }), Math.min(L.x + W * sc, w - 150), y2 + 44, { size: 12, color: COL.cyan, bold: true });
  line(ctx, L.x + qh * sc, L.y + 30, L.x + qh * sc, y2 + 30, COL.muted, 1, [3, 3]); text(ctx, t('lblEff', { e: f1(efficiency(Th, Tc) * 100) }), L.x, y2 + 66, { size: 13, color: COL.ink, bold: true });
  $('ro3').innerHTML = t('s3ro', { r: f1(r), Th: Th, Tc: Tc, qh: f0(qh), w: f0(W), qc: f0(qc), sum: f0(W + qc), eta: f1(W / qh * 100), eta2: f1((1 - Tc / Th) * 100) });
}
function render4() {
  const { ctx, w, h } = setup($('cv4')), Th = S.Th4, Tc = S.Tc4, L = { x: 44, y: 14, w: w - 60, h: h - 46 }, X = q => L.x + q * L.w, Y = e => L.y + L.h - e * L.h; axes(ctx, L);
  const p = []; for (let q = 0; q <= 1.0001; q += 0.02) p.push([X(q), Y(1 - q)]); curve(ctx, p, COL.orange, 3); const q0 = Tc / Th; line(ctx, X(q0), L.y, X(q0), L.y + L.h, COL.cyan, 1.5, [4, 3]); dot(ctx, X(q0), Y(efficiency(Th, Tc)), 6, COL.cyan);
  text(ctx, t('axRatio'), L.x + L.w, L.y + L.h + 28, { align: 'right', size: 11 }); text(ctx, t('axEta'), L.x + 46, L.y + 10, { size: 11 }); [0, 0.5, 1].forEach(q => text(ctx, f1(q), X(q), L.y + L.h + 14, { align: 'center', size: 10 })); [0, 0.5, 1].forEach(e => text(ctx, f0(e * 100) + '%', L.x - 4, Y(e) + 3, { align: 'right', size: 10 }));
  $('ro4').innerHTML = t('s4ro', { Th: Th, Tc: Tc, q: f2(q0), eta: f1(efficiency(Th, Tc) * 100), need: f0(Th) });
}
function render5() {
  const { ctx, w, h } = setup($('cv5')), Th = S.Th5, Tc = S.Tc5, r = 2.5, st = states(Th, Tc, r), vmax = st[2][0] * 1.08, F = frame(ctx, w, h, vmax, Th * 1.08);
  drawLoop(ctx, F, Th, Tc, r, 'rgba(224,100,78,.18)'); const mid = loopPoint(0.5, Th, Tc, r); text(ctx, t('lblReverse'), F.L.x + F.L.w - 6, F.L.y + 16, { align: 'right', size: 12, color: COL.ink, bold: true });
  const mk = (s, dx, dy) => { const a = loopPoint(s, Th, Tc, r), b = loopPoint(s + 0.06, Th, Tc, r); arrow(ctx, F.X(b.V), F.Y(b.P), F.X(a.V), F.Y(a.P), COL.ink, 2); }; [0.5, 1.5, 2.5, 3.5].forEach(s => mk(s));
  const c = cop(Th, Tc), Wn = workToCool(1000, Th, Tc);
  $('ro5').innerHTML = t('s5ro', { Th: Th, Tc: Tc, cop: f2(c), w: f0(Wn), qh: f0(1000 + Wn) });
}
function render6() {
  const { ctx, w, h } = setup($('cv6')), Th = S.Th6, Tc = S.Tc6, r = 2.5, L = { x: 48, y: 22, w: w - 66, h: h - 50 }, Y = T => L.y + L.h - T / 900 * L.h, x0 = L.x + L.w * 0.12, bw = L.w * 0.76;
  axes(ctx, L); [0, 300, 600, 900].forEach(T => text(ctx, f0(T), L.x - 6, Y(T) + 4, { align: 'right', size: 10 })); text(ctx, 'T (K)', L.x + 6, 14, { size: 11 }); text(ctx, t('axS'), L.x + L.w, L.y + L.h + 18, { align: 'right', size: 11 });
  ctx.fillStyle = 'rgba(103,215,249,.28)'; ctx.fillRect(x0, Y(Tc), bw, Y(0) - Y(Tc)); ctx.fillStyle = 'rgba(116,223,170,.42)'; ctx.fillRect(x0, Y(Th), bw, Y(Tc) - Y(Th));
  arrow(ctx, x0, Y(Th), x0 + bw, Y(Th), COL.red, 3); arrow(ctx, x0 + bw, Y(Th), x0 + bw, Y(Tc), COL.orange, 2); arrow(ctx, x0 + bw, Y(Tc), x0, Y(Tc), COL.cyan, 3); arrow(ctx, x0, Y(Tc), x0, Y(Th), COL.violet, 2);
  const mid = x0 + bw / 2, tag = (s, a, b) => { if (Y(b) - Y(a) >= 18) text(ctx, s, mid, (Y(a) + Y(b)) / 2 + 4, { align: 'center', size: 12, color: COL.ink, bold: true, mw: bw - 16 }); };
  tag(t('lblW', { v: f0(netWork(Th, Tc, r)) }), Th, Tc); tag(t('lblQc', { v: f0(heatCold(Tc, r)) }), Tc, 0);
  $('ro6').innerHTML = t('s6ro', { Th, Tc, ds: Math.log(r).toFixed(3), qh: f0(heatHot(Th, r)), w: f0(netWork(Th, Tc, r)), qc: f0(heatCold(Tc, r)), eta: f1(efficiency(Th, Tc) * 100) });
}
function render7() {
  const { ctx, w, h } = setup($('cv7')), Th = S.Th6, Tc = S.Tc6, q = entropyLedger(Th, Tc, S.claim, 1000), m = Math.max(-q.hot, q.cold) * 1.08, x0 = w / 2, sc = (w / 2 - 12) / m, rh = (h - 12) / 3;
  const sgn = v => (Math.abs(v) < 0.0005 ? '0' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(3)), at = Math.abs(q.total) < 1e-9;
  [['barHot', q.hot, COL.red], ['barCold', q.cold, COL.cyan], ['barTotal', q.total, q.total < -1e-9 ? COL.orange : COL.green]].forEach(([k, v, c], i) => {
    const y = 6 + i * rh; text(ctx, t(k, { v: sgn(v) }), 12, y + 16, { size: 12, color: c, bold: true, free: true }); ctx.fillStyle = c; ctx.fillRect(Math.min(x0, x0 + v * sc), y + 24, Math.max(at && i === 2 ? 0 : 1, Math.abs(v) * sc), Math.max(8, rh - 34)); });
  for (let i = 0; i < 3; i++) line(ctx, x0, 6 + i * rh + 21, x0, 6 + i * rh + 24 + Math.max(8, rh - 34) + 3, COL.muted, 1.5);
  $('claimv').textContent = f1(S.claim * 100).replace('.0', '');
  $('ro7').innerHTML = t('s7ro', { e: f1(S.claim * 100), eta: f1(efficiency(Th, Tc) * 100), w: f0(q.W), qc: f0(q.Qc), tot: sgn(q.total), verdict: t(at ? 'vAt' : q.total < 0 ? 'vOver' : 'vUnder') });
}
function wire() {
  slider('T0', v => { S.T0 = v; render0(); }); slider('N0', v => { S.N0 = v; render0(); }); slider10('r3', v => { S.r3 = v; render3(); }); slider10('V20', v => { S.V20 = v; render0(); }); slider('Tc1', v => { S.Tc1 = v; render1(); });
  const clampPair = (hi, lo, key, min) => () => { S['Tc' + key] = Math.min(S['Tc' + key], S['Th' + key] - min); $('Tc' + key).value = S['Tc' + key]; $('Tc' + key + 'v').textContent = S['Tc' + key]; };
  const c2 = clampPair('Th', 'Tc', '2', 10), c3 = clampPair('Th', 'Tc', '3', 10), c4 = clampPair('Th', 'Tc', '4', 10), c5 = clampPair('Th', 'Tc', '5', 5);
  slider('Th2', v => { S.Th2 = v; c2(); render2(); }); slider('Tc2', v => { S.Tc2 = Math.min(v, S.Th2 - 10); c2(); render2(); }); slider10('r2', v => { S.r2 = v; render2(); });
  $('play2').addEventListener('click', () => { if (play2.running) play2.stop(); else if (reduceMotion()) S.s2 = (Math.floor(S.s2) + 1) % 4; else play2.start(); render2(); });
  $('reset2').addEventListener('click', () => { play2.stop(); S.s2 = 0; render2(); });
  slider('Th3', v => { S.Th3 = v; c3(); render3(); }); slider('Tc3', v => { S.Tc3 = Math.min(v, S.Th3 - 10); c3(); render3(); });
  slider('Th4', v => { S.Th4 = v; c4(); render4(); }); slider('Tc4', v => { S.Tc4 = Math.min(v, S.Th4 - 10); c4(); render4(); });
  [['pre1', 800, 300], ['pre2', 900, 300], ['pre3', 300, 277]].forEach(([id, a, b]) => $(id).addEventListener('click', () => { S.Th4 = a; S.Tc4 = b; $('Th4').value = a; $('Th4v').textContent = a; $('Tc4').value = b; $('Tc4v').textContent = b; render4(); }));
  const c6 = clampPair('Th', 'Tc', '6', 10), both = () => { render6(); render7(); };
  slider('Th6', v => { S.Th6 = v; c6(); both(); }); slider('Tc6', v => { S.Tc6 = Math.min(v, S.Th6 - 10); c6(); both(); }); slider('claim', v => { S.claim = v / 100; render7(); });
  $('setCarnot').addEventListener('click', () => { S.claim = efficiency(S.Th6, S.Tc6); $('claim').value = Math.round(S.claim * 100); render7(); });
  slider('Th5', v => { S.Th5 = v; c5(); render5(); }); slider('Tc5', v => { S.Tc5 = Math.min(v, S.Th5 - 5); c5(); render5(); });
}

/* boot */
const RENDERS = [render0, render1, render2, render3, render4, render5, render6, render7];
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

if (typeof module !== 'undefined') module.exports = { GAMMA, states, Pof, heatHot, heatCold, netWork, efficiency, cop, workToCool, isoWork, stripWork, loopPoint, loopWork, entropyLedger };
