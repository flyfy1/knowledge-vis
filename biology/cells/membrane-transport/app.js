'use strict';
// Membrane transport lesson. Written by Claude Code (claude-opus-5-5), 2026-11-09, for the parallel edition;
// taken over at this address and extended (pores, water channels, plant cell, urea, cotransport) by claude-opus-5-6, 2026-12-24.
// Every curve, particle and readout comes from window.MEM_MODEL (model.js). Canvas text is limited to panel
// titles, axis ticks and a few short tags in fixed rows; legends and numbers live in the DOM.
(function () {

const $ = id => document.getElementById(id);
const M = window.MEM_MODEL;
const C = { cyan: '#67d7f9', orange: '#ffb454', green: '#7ee2a8', pink: '#ff7a93', muted: '#9aaabd', grid: '#22303f', axis: '#4a5f78', text: '#e8edf4', bg: '#0d1621', ghost: '#55657a', dash: '#8fa3ba', core: '#46617a', water: '#10283a', violet: '#c3a6ff' };
const minus = v => String(v).replace('-', '−');
const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const num = id => Number($(id).value);
// Fixed decimals; trailing zeros are trimmed only after a decimal point (so 90 stays 90).
const fmt = (v, d = 2) => { if (v == null || Number.isNaN(v)) return '—'; if (Math.abs(v) < 0.5 * Math.pow(10, -d)) v = 0; let s = v.toFixed(d); if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s === '-0' ? '0' : s; };
const fmtInt = v => { const r = Math.round(v); return (r === 0 ? 0 : r).toLocaleString('en-US'); };

function fitCanvas(canvas) {
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const width = Math.max(240, canvas.clientWidth || 600);
  if (!canvas.dataset.h) { canvas.dataset.h = canvas.getAttribute('height') || 300; canvas.style.height = canvas.dataset.h + 'px'; }
  const height = Number(canvas.dataset.h);
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, width, height);
  return { ctx, W: width, H: height };
}

// Panel title: shrinks the font until it fits (never overflows the canvas).
function title(ctx, text, X, Y, maxW) {
  let size = 12;
  ctx.save(); ctx.fillStyle = C.text; ctx.textAlign = 'left';
  do { ctx.font = `600 ${size}px system-ui,sans-serif`; if (ctx.measureText(text).width <= maxW) break; size -= 0.5; } while (size > 7.5);
  ctx.fillText(text, X, Y); ctx.restore();
}
function niceCeil(v) { const p = Math.pow(10, Math.floor(Math.log10(v))); for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v - 1e-9) return m * p; return 10 * p; }
function niceStep(span, px, minPx) { const raw = span * minPx / px, p = Math.pow(10, Math.floor(Math.log10(raw))); for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= raw) return m * p; return 10 * p; }

// A plot panel. Title in its own row above; y ticks left (margin sized to the widest tick); x ticks below.
// o: top, bottom, xMin, xMax, yMin, yMax, yTicks[], yFmt, xStep, xFmt, title, right
function panel(ctx, W, o) {
  ctx.save(); ctx.font = '11px system-ui,sans-serif';
  const yFmt = o.yFmt || (v => fmt(v)), xFmt = o.xFmt || (v => fmt(v));
  const left = 10 + Math.max(...o.yTicks.map(v => ctx.measureText(yFmt(v)).width));
  const P = { l: left, r: W - (o.right || 12), t: o.top, b: o.bottom };
  const x = v => P.l + (v - o.xMin) / (o.xMax - o.xMin) * (P.r - P.l);
  const y = v => P.b - (v - o.yMin) / (o.yMax - o.yMin) * (P.b - P.t);
  ctx.lineWidth = 1; ctx.fillStyle = C.muted;
  for (const v of o.yTicks) {
    ctx.strokeStyle = v === 0 ? C.axis : C.grid; ctx.beginPath(); ctx.moveTo(P.l, y(v)); ctx.lineTo(P.r, y(v)); ctx.stroke();
    ctx.textAlign = 'right'; ctx.fillText(yFmt(v), P.l - 6, y(v) + 4);
  }
  if (o.yMin < 0 && !o.yTicks.includes(0)) { ctx.strokeStyle = C.axis; ctx.beginPath(); ctx.moveTo(P.l, y(0)); ctx.lineTo(P.r, y(0)); ctx.stroke(); }
  ctx.strokeStyle = C.axis; ctx.beginPath(); ctx.moveTo(P.l, P.t); ctx.lineTo(P.l, P.b); ctx.stroke();
  // x ticks: spacing chosen so labels never touch
  const widest = Math.max(ctx.measureText(xFmt(o.xMin)).width, ctx.measureText(xFmt(o.xMax)).width);
  const step = o.xStep || niceStep(o.xMax - o.xMin, P.r - P.l, widest + 14);
  ctx.textAlign = 'center';
  for (let v = Math.ceil(o.xMin / step - 1e-9) * step; v <= o.xMax + 1e-9; v += step) {
    ctx.strokeStyle = C.grid; ctx.beginPath(); ctx.moveTo(x(v), P.b); ctx.lineTo(x(v), P.b + 4); ctx.stroke();
    const lab = xFmt(v), wl = ctx.measureText(lab).width;
    const X = Math.min(W - 2 - wl / 2, Math.max(wl / 2 + 2, x(v)));
    ctx.fillText(lab, X, P.b + 15);
  }
  ctx.restore();
  if (o.title) title(ctx, o.title, 8, P.t - 9, W - 16);
  return { x, y, P, clip: () => { ctx.save(); ctx.beginPath(); ctx.rect(P.l, P.t - 1, P.r - P.l, P.b - P.t + 2); ctx.clip(); } };
}
function yTicksFor(max, n = 4) { const s = niceStep(max, 100, 100 / n); const out = []; for (let v = 0; v <= max + 1e-9; v += s) out.push(v); return out; }
function line(ctx, pts, color, lw = 2.2, dash = null, alpha = 1) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.globalAlpha = alpha; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); pts.forEach(([X, Y], i) => (i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y))); ctx.stroke(); ctx.restore();
}
function dot(ctx, X, Y, color, r = 5, hollow = false) {
  ctx.save(); ctx.beginPath(); ctx.arc(X, Y, r, 0, 7);
  if (hollow) { ctx.fillStyle = C.bg; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke(); }
  else { ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = C.bg; ctx.lineWidth = 1.5; ctx.stroke(); }
  ctx.restore();
}
function arrow(ctx, X, Y, dir, color) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(X + 6 * dir, Y); ctx.lineTo(X - 4 * dir, Y - 5); ctx.lineTo(X - 4 * dir, Y + 5); ctx.closePath(); ctx.fill(); ctx.restore();
}
function tag(ctx, text, X, Y, color, align = 'right') { ctx.save(); ctx.font = '600 11px system-ui,sans-serif'; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(text, X, Y); ctx.restore(); }

/* ---------- shared animation runner (reduced motion → jump to the end; hidden page → finish) ---------- */
const anims = {};
function animate(name, ms, frame, done) {
  stopAnim(name);
  if (reduceMotion()) { frame(1); if (done) done(); return; }
  const start = performance.now();
  const tick = now => {
    const p = Math.max(0, Math.min(1, (now - start) / ms));
    frame(p);
    if (p < 1) anims[name] = { id: requestAnimationFrame(tick), frame, done };
    else { delete anims[name]; if (done) done(); }
  };
  anims[name] = { id: requestAnimationFrame(tick), frame, done };
}
function stopAnim(name) { if (anims[name]) { cancelAnimationFrame(anims[name].id); delete anims[name]; } }
function finishAll() { Object.keys(anims).forEach(k => { const a = anims[k]; cancelAnimationFrame(a.id); delete anims[k]; a.frame(1); if (a.done) a.done(); }); }

/* ---------- step 0: random walkers ---------- */
const s0 = { sim: null, seed: 1, running: false, raf: 0, visible: true };
const STEPS_PER_FRAME = 8;
function newSim0() { stop0(); s0.sim = M.makeDiffusion(num('no0'), num('ni0'), s0.seed, num('po0')); }
function stop0() { s0.running = false; cancelAnimationFrame(s0.raf); }
function loop0() {
  if (!s0.running) return;
  if (document.hidden || !s0.visible) { stop0(); draw0(); return; }
  s0.sim.step(STEPS_PER_FRAME); draw0();
  s0.raf = requestAnimationFrame(loop0);
}
const netText = n => (n === 0 ? t('netZero') : t(n > 0 ? 'netIn' : 'netOut', { n: Math.abs(n) }));
function draw0() {
  const sim = s0.sim, nOut0 = num('no0'), nIn0 = num('ni0');
  $('no0v').textContent = String(nOut0); $('ni0v').textContent = String(nIn0); $('po0v').textContent = String(num('po0'));
  const a = fitCanvas($('c0'));
  title(a.ctx, t('c0a'), 8, 18, a.W - 16);
  const bx = 8, by = 28, bw = a.W - 16, bh = a.H - 36;
  const X = x => bx + x / 2 * bw, Y = y => by + y * bh;
  a.ctx.fillStyle = 'rgba(255,180,84,0.06)'; a.ctx.fillRect(bx, by, bw / 2, bh);
  a.ctx.fillStyle = 'rgba(103,215,249,0.06)'; a.ctx.fillRect(bx + bw / 2, by, bw / 2, bh);
  a.ctx.strokeStyle = C.axis; a.ctx.lineWidth = 1; a.ctx.strokeRect(bx, by, bw, bh);
  // membrane with pores
  a.ctx.fillStyle = '#8293a8';
  let y0 = 0; const gaps = M.PORES.slice(0, num('po0')).map(c => [c - M.PORE_HALF, c + M.PORE_HALF]).concat([[1, 1]]);
  const mx = X(1 - M.HALF_THICK), mw = Math.max(4, X(1 + M.HALF_THICK) - mx);
  for (const [g0, g1] of gaps) { a.ctx.fillRect(mx, Y(y0), mw, Y(g0) - Y(y0)); y0 = g1; }
  sim.parts.forEach((p, i) => { a.ctx.fillStyle = i < nOut0 ? C.orange : C.cyan; a.ctx.beginPath(); a.ctx.arc(X(p.x), Y(p.y), 2.6, 0, 7); a.ctx.fill(); });

  const b = fitCanvas($('c0b')), mid = Math.round(b.H / 2), total = nOut0 + nIn0;
  const hist = sim.hist, sMax = Math.max(1000, niceCeil(sim.steps || 1));
  const yMax = Math.max(10, niceCeil(total * 1.05));
  const A = panel(b.ctx, b.W, { top: 28, bottom: mid - 16, xMin: 0, xMax: sMax, yMin: 0, yMax, yTicks: yTicksFor(yMax, 2), yFmt: v => fmt(v, 0), xFmt: fmtInt, title: t('c0b') });
  line(b.ctx, [[A.P.l, A.y(total / 2)], [A.P.r, A.y(total / 2)]], C.dash, 1.2, [4, 4]);
  line(b.ctx, hist.map(h => [A.x(h.s), A.y(h.out)]), C.orange, 2.2);
  line(b.ctx, hist.map(h => [A.x(h.s), A.y(h.in)]), C.cyan, 2.2);
  const last = hist[hist.length - 1], cMax = Math.max(10, niceCeil(Math.max(last.inward, last.outward) * 1.1));
  const B = panel(b.ctx, b.W, { top: mid + 30, bottom: b.H - 26, xMin: 0, xMax: sMax, yMin: 0, yMax: cMax, yTicks: yTicksFor(cMax, 2), yFmt: v => fmt(v, 0), xFmt: fmtInt, title: t('c0c') });
  line(b.ctx, hist.map(h => [B.x(h.s), B.y(h.inward)]), C.green, 2.2);
  line(b.ctx, hist.map(h => [B.x(h.s), B.y(h.outward)]), C.pink, 2.2);

  const c = sim.count();
  if (sim.steps === 0) { $('r0').textContent = t('s0start'); return; }
  if (total === 0) { $('r0').textContent = t('s0empty'); return; }
  if (num('po0') === 0) { $('r0').textContent = t(nOut0 === nIn0 ? 's0closedEq' : 's0closed', { k: fmtInt(sim.steps), no: c.out, ni: c.in }); return; }
  let recent = '';
  const back = hist.length - 1 - 50;
  if (back >= 0) {
    const h0 = hist[back], win = hist.slice(back);
    const ra = last.inward - h0.inward, rb = last.outward - h0.outward;
    const avgOut = win.reduce((s, h) => s + h.out, 0) / win.length, avgIn = win.reduce((s, h) => s + h.in, 0) / win.length;
    recent = t(Math.abs(avgOut - avgIn) <= 0.1 * total ? 's0recentEq' : (ra - rb) * (avgOut - avgIn) > 0 ? 's0recent' : 's0recentOdd', { ra, rb });
  }
  $('r0').textContent = t('s0readout', { k: fmtInt(sim.steps), a: last.inward, b: last.outward, net: netText(last.inward - last.outward), no: c.out, ni: c.in, recent });
}

/* ---------- step 1: carrier saturation ---------- */
function draw1() {
  const Co = num('co1'), mult = num('car1'), P = M.CARRIER;
  $('co1v').textContent = String(Co); $('car1v').textContent = '×' + fmt(mult, 1);
  const a = fitCanvas($('c1'));
  const A = panel(a.ctx, a.W, { top: 28, bottom: a.H - 26, xMin: 0, xMax: 50, yMin: 0, yMax: 22, yTicks: [0, 5, 10, 15, 20], yFmt: v => fmt(v, 0), xStep: 10, title: t('c1a') });
  line(a.ctx, [[A.P.l, A.y(mult * P.Jmax)], [A.P.r, A.y(mult * P.Jmax)]], C.orange, 1.3, [5, 4], 0.85);
  line(a.ctx, [[A.x(P.Km), A.P.t], [A.x(P.Km), A.P.b]], C.muted, 1, [2, 4], 0.7);
  tag(a.ctx, 'Km', A.x(P.Km) + 5, A.P.t + 12, C.muted, 'left');
  line(a.ctx, [[A.x(0), A.y(0)], [A.x(50), A.y(M.jSimple(50))]], C.ghost, 2.4);
  line(a.ctx, Array.from({ length: 201 }, (_, i) => { const c = i / 4; return [A.x(c), A.y(M.jCarrier(c, 0, mult))]; }), C.cyan, 2.6);
  dot(a.ctx, A.x(Co), A.y(M.jSimple(Co)), C.ghost, 4.5);
  dot(a.ctx, A.x(Co), A.y(M.jCarrier(Co, 0, mult)), C.text, 5.5);

  // membrane schematic
  const b = fitCanvas($('c1b'));
  title(b.ctx, t('c1b'), 8, 18, b.W - 16);
  const top = 30, H = b.H - top - 8, mY = top + H * 0.5, band = 30, W = b.W;
  const n = Math.round(10 * mult), busy = Math.round(M.occupancy(Co) * n);
  b.ctx.fillStyle = 'rgba(255,180,84,0.05)'; b.ctx.fillRect(8, top, W - 16, mY - band / 2 - top);
  // lipid heads
  b.ctx.fillStyle = '#3a4d63';
  for (let x = 12; x < W - 10; x += 9) { b.ctx.beginPath(); b.ctx.arc(x, mY - band / 2 + 4, 3.5, 0, 7); b.ctx.fill(); b.ctx.beginPath(); b.ctx.arc(x, mY + band / 2 - 4, 3.5, 0, 7); b.ctx.fill(); }
  const slot = (W - 24) / n;
  for (let i = 0; i < n; i++) {
    const cx = 12 + slot * (i + 0.5), w = Math.min(14, slot * 0.6), on = i < busy;
    b.ctx.fillStyle = on ? C.green : '#55657a'; b.ctx.fillRect(cx - w / 2, mY - band / 2 - 4, w, band + 8);
    if (on) { b.ctx.fillStyle = C.text; b.ctx.beginPath(); b.ctx.arc(cx, mY, 3, 0, 7); b.ctx.fill(); }
  }
  // glucose outside, density ∝ Co
  const dots = Math.round(Co * 1.6), pts = scatter(80, 31);
  b.ctx.fillStyle = C.orange;
  for (let i = 0; i < dots; i++) { const [u, v] = pts[i]; b.ctx.beginPath(); b.ctx.arc(14 + u * (W - 28), top + 6 + v * (mY - band / 2 - top - 16), 2.4, 0, 7); b.ctx.fill(); }

  if (Co === 0) { $('r1').textContent = t('s1zero'); return; }
  const jc = M.jCarrier(Co, 0, mult), j2 = M.jCarrier(2 * Co, 0, mult);
  $('r1').textContent = t('s1readout', { c: String(Co), c2: String(2 * Co), jc: fmt(jc, 2), occ: fmt(100 * M.occupancy(Co), 0), jm: fmt(mult * P.Jmax, 0), js: fmt(M.jSimple(Co), 2), rc: fmt(j2 / jc, 2) });
}
function scatter(n, seed) { const u = M.mulberry32(seed); return Array.from({ length: n }, () => [u(), u()]); }

/* ---------- step 2: cell size ---------- */
const s2 = { t: 5, ghosts: [] };
const T2 = 60;
function draw2() {
  const R = num('R2');
  $('R2v').textContent = String(R);
  const a = fitCanvas($('c2'));
  title(a.ctx, t('c2a'), 8, 18, a.W - 16);
  const cx = a.W / 2, cy = 30 + (a.H - 30) / 2, rMaxPx = Math.min(a.W / 2 - 14, (a.H - 30) / 2 - 14), sc = rMaxPx / 50;
  s2.ghosts.forEach(g => { if (g !== R) { a.ctx.strokeStyle = C.ghost; a.ctx.lineWidth = 1.2; a.ctx.beginPath(); a.ctx.arc(cx, cy, g * sc, 0, 7); a.ctx.stroke(); } });
  const f = M.cInside(s2.t, R);
  a.ctx.fillStyle = `rgba(103,215,249,${0.08 + 0.72 * f})`; a.ctx.beginPath(); a.ctx.arc(cx, cy, Math.max(1.5, R * sc), 0, 7); a.ctx.fill();
  a.ctx.strokeStyle = C.cyan; a.ctx.lineWidth = 2; a.ctx.stroke();
  // 10 µm scale bar
  a.ctx.strokeStyle = C.muted; a.ctx.lineWidth = 2; a.ctx.beginPath(); a.ctx.moveTo(12, a.H - 12); a.ctx.lineTo(12 + 10 * sc, a.H - 12); a.ctx.stroke();
  tag(a.ctx, '10 µm', 12 + 10 * sc + 6, a.H - 8, C.muted, 'left');

  const b = fitCanvas($('c2b'));
  const B = panel(b.ctx, b.W, { top: 28, bottom: b.H - 26, xMin: 0, xMax: T2, yMin: 0, yMax: 1.05, yTicks: [0, 0.5, 1], xStep: 10, title: t('c2b') });
  const curve = r => Array.from({ length: 241 }, (_, i) => { const tt = i / 240 * T2; return [B.x(tt), B.y(M.cInside(tt, r))]; });
  s2.ghosts.forEach(g => { if (g !== R) line(b.ctx, curve(g), C.ghost, 1.4); });
  line(b.ctx, [[B.P.l, B.y(0.5)], [B.P.r, B.y(0.5)]], C.muted, 1, [2, 4], 0.6);
  const th = M.tHalf(R);
  if (th <= T2) line(b.ctx, [[B.x(th), B.P.b], [B.x(th), B.y(0.5)]], C.orange, 1.4, [4, 4]);
  line(b.ctx, curve(R), C.cyan, 2.6);
  dot(b.ctx, B.x(s2.t), B.y(f), C.text, 5);
  $('r2').textContent = t('s2readout', { R: String(R), av: fmt(3 / R, 3), tau: fmt(M.tau(R), 2), th: fmt(th, 2), t9: fmt(M.t90(R), 1), now: t('s2now', { t: fmt(s2.t, 1), f: f > 0.995 && f < 1 ? '> 0.99' : '= ' + fmt(f, 2) }) });
}
function remember2() { const R = num('R2'); s2.ghosts = s2.ghosts.filter(g => g !== R); s2.ghosts.push(R); if (s2.ghosts.length > 6) s2.ghosts.shift(); }

/* ---------- step 3: osmosis ---------- */
const s3 = { t: M.OSMO.T, ghosts: [], slow: false };
const cache3 = {}; function vol(c, slow = s3.slow) { const k = c + (slow ? 's' : ''); if (!cache3[k]) cache3[k] = M.simVolume(c, slow); return cache3[k]; }
const key3 = () => num('cout3') + (s3.slow ? 's' : '');
// Dissolved particles: evenly spread points, the same number per area inside and outside when the concentrations are equal.
// The cell is drawn flat: its area is the volume, a solid core of 40% stays, and the particles share the rest.
const spread = n => Array.from({ length: n }, (_, i) => [(0.5 + (i + 1) * 0.7548776662466927) % 1, (0.5 + (i + 1) * 0.5698402909980532) % 1]);
const FIELD = spread(700), IN0 = 11; // IN0 dots stand for the 300 mOsm/L inside at the start
const cellR0 = (bw, bh) => Math.min(bw, bh) * 0.28;
const dotsPer300 = r0 => IN0 / ((1 - M.OSMO.b) * Math.PI * r0 * r0); // dots per px² at 300 mOsm/L
function outsideDots(x, bx, by, bw, bh, cx, cy, r, n, colour) { FIELD.slice(0, n).forEach(([u, w], i) => { const X = bx + 5 + u * (bw - 10), Y = by + 5 + w * (bh - 10); if (Math.hypot(X - cx, Y - cy) < r + 6) return; x.fillStyle = colour(i); x.beginPath(); x.arc(X, Y, 2.3, 0, 7); x.fill(); }); }
function insideDots(x, cx, cy, r0, r, n, colour) {
  const core = r0 * Math.sqrt(M.OSMO.b); x.fillStyle = C.core; x.beginPath(); x.arc(cx, cy, core, 0, 7); x.fill();
  const a = core + 3, b = Math.max(a + 1, r - 4);
  for (let i = 0; i < n; i++) { const an = i * 2.399963, rr = Math.sqrt(a * a + (i + 0.5) / n * (b * b - a * a)); x.fillStyle = colour(i); x.beginPath(); x.arc(cx + rr * Math.cos(an), cy + rr * Math.sin(an), 2.3, 0, 7); x.fill(); }
}
function vAt(sim, tt) { const i = Math.min(sim.vs.length - 1, Math.round(tt / M.OSMO.dt)); return { v: sim.vs[i], i }; }
function draw3() {
  const c = num('cout3'), sim = vol(c), ve = M.vEq(c);
  $('c3v').textContent = String(c);
  $('aqua3').textContent = t(s3.slow ? 'aquaOff' : 'aquaOn'); $('aqua3').classList.toggle('on', s3.slow); $('aqua3').setAttribute('aria-pressed', String(s3.slow));
  const tEnd = sim.burstAt !== null ? sim.burstAt : M.OSMO.T, tt = Math.min(s3.t, tEnd), { v } = vAt(sim, tt);
  const burst = sim.burstAt !== null && s3.t >= sim.burstAt - 1e-9;
  const a = fitCanvas($('c3'));
  title(a.ctx, t('c3a'), 8, 18, a.W - 16);
  const bx = 10, by = 30, bw = a.W - 20, bh = a.H - 40, cx = bx + bw / 2, cy = by + bh / 2;
  a.ctx.fillStyle = '#10283a'; a.ctx.fillRect(bx, by, bw, bh);
  const r0 = cellR0(bw, bh), r = r0 * Math.sqrt(v);
  outsideDots(a.ctx, bx, by, bw, bh, cx, cy, r, Math.round(dotsPer300(r0) * bw * bh * c / 300), () => C.orange);
  // the cell
  a.ctx.save(); a.ctx.fillStyle = 'rgba(103,215,249,0.16)'; a.ctx.strokeStyle = C.cyan; a.ctx.lineWidth = 2.4;
  if (burst) a.ctx.setLineDash([6, 7]);
  a.ctx.beginPath(); a.ctx.arc(cx, cy, r, 0, 7); a.ctx.fill(); a.ctx.stroke(); a.ctx.restore();
  insideDots(a.ctx, cx, cy, r0, r, IN0, () => C.orange);
  // water arrows: direction from the sign of dV/dt now
  const rate = burst ? 0 : (M.cInsideOsm(v) - c) / M.OSMO.cIn0 * (s3.slow ? 0.25 : 1);
  if (Math.abs(rate) > 0.002) {
    const len = Math.min(26, 8 + 60 * Math.abs(rate)), dir = rate > 0 ? -1 : 1; // −1: pointing inward
    for (let k = 0; k < 8; k++) {
      const ang = k * Math.PI / 4 + Math.PI / 8, rad = r + 10 + len / 2, x = cx + rad * Math.cos(ang), y = cy + rad * Math.sin(ang);
      const ux = Math.cos(ang) * dir, uy = Math.sin(ang) * dir;
      a.ctx.strokeStyle = '#8fb8ff'; a.ctx.fillStyle = '#8fb8ff'; a.ctx.lineWidth = 2;
      a.ctx.beginPath(); a.ctx.moveTo(x - ux * len / 2, y - uy * len / 2); a.ctx.lineTo(x + ux * len / 2, y + uy * len / 2); a.ctx.stroke();
      const hx = x + ux * len / 2, hy = y + uy * len / 2;
      a.ctx.beginPath(); a.ctx.moveTo(hx + ux * 5, hy + uy * 5); a.ctx.lineTo(hx - uy * 4, hy + ux * 4); a.ctx.lineTo(hx + uy * 4, hy - ux * 4); a.ctx.closePath(); a.ctx.fill();
    }
  }

  const b = fitCanvas($('c3b'));
  const B = panel(b.ctx, b.W, { top: 28, bottom: b.H - 26, xMin: 0, xMax: M.OSMO.T, yMin: 0.6, yMax: 1.7, yTicks: [0.6, 0.8, 1, 1.2, 1.4, 1.6], xStep: 5, title: t('c3b') });
  line(b.ctx, [[B.P.l, B.y(M.OSMO.burst)], [B.P.r, B.y(M.OSMO.burst)]], C.pink, 1.4, [5, 4]);
  line(b.ctx, [[B.P.l, B.y(1)], [B.P.r, B.y(1)]], C.muted, 1, [2, 4], 0.6);
  const path = (s, upto) => { const pts = []; for (let i = 0; i < s.vs.length && s.ts[i] <= upto + 1e-9; i += 5) pts.push([B.x(s.ts[i]), B.y(Math.min(1.7, s.vs[i]))]); const j = Math.min(s.vs.length - 1, Math.round(upto / M.OSMO.dt)); pts.push([B.x(s.ts[j]), B.y(Math.min(1.7, s.vs[j]))]); return pts; };
  s3.ghosts.forEach(g => { if (g !== key3()) line(b.ctx, path(vol(parseInt(g, 10), g.endsWith('s')), M.OSMO.T), C.ghost, 1.4); });
  line(b.ctx, path(sim, tt), C.orange, 2.6);
  dot(b.ctx, B.x(tt), B.y(Math.min(1.7, v)), burst ? C.pink : C.text, 5);

  const ton = M.tonicity(c), now = t('s3now', { t: fmt(tt, 1), vn: v.toFixed(2) }), slow = s3.slow ? t('s3slow') : '';
  let txt;
  if (sim.burstAt !== null) txt = t('s3burst', { c: String(c), v: fmt(ve, 2), tb: fmt(sim.burstAt, 1), slow });
  else if (Math.abs(ve - M.OSMO.burst) < 1e-9) txt = t('s3edge', { c: String(c), now, slow });
  else if (c === M.OSMO.cIn0) txt = t('s3same', { slow });
  else txt = t('s3readout', { c: String(c), ton: t(ton === 'hypo' ? 'tonHypo' : ton === 'hyper' ? 'tonHyper' : 'tonIso'), dir: t(c < 300 ? 'dirIn' : 'dirOut'), v: fmt(ve, 2), now, slow });
  $('r3').textContent = txt;
}
// slow start: most of the water moves in the first seconds, and the arrows should be seen
function run3() { const sim = vol(num('cout3')), end = sim.burstAt !== null ? sim.burstAt : M.OSMO.T; animate('s3', 5000, p => { s3.t = Math.pow(p, sim.burstAt !== null ? 1 : 2.5) * end; draw3(); }, () => { s3.t = M.OSMO.T; draw3(); }); }
function remember3() { const c = key3(); s3.ghosts = s3.ghosts.filter(g => g !== c); s3.ghosts.push(c); if (s3.ghosts.length > 6) s3.ghosts.shift(); }
function set3(c) { remember3(); $('cout3').value = c; remember3(); run3(); }

/* ---------- step 4: leak and pump ---------- */
const s4 = { atp: true, trace: null, shown: M.PUMP.T };
function sEff() { return s4.atp ? num('s4') / 100 : 0; }
function newTrace4() {
  // go on from the value on screen, also when the last run was interrupted
  const start = s4.trace ? s4.trace.cs[Math.min(s4.trace.cs.length - 1, Math.round(s4.shown / M.PUMP.dt))] : M.steadyNa(1, 1);
  s4.trace = M.simNa(start, sEff(), num('l4'));
  s4.shown = 0;
  animate('s4', 2500, p => { s4.shown = p * M.PUMP.T; draw4(); });
}
function draw4() {
  const s = sEff(), l = num('l4'), P = M.PUMP, ss = M.steadyNa(s, l);
  $('s4v').textContent = (s4.atp ? num('s4') : 0) + '%'; $('l4v').textContent = '×' + fmt(l, 2);
  $('cut4').classList.toggle('on', !s4.atp); $('restore4').classList.toggle('on', s4.atp);
  $('cut4').setAttribute('aria-pressed', String(!s4.atp)); $('restore4').setAttribute('aria-pressed', String(s4.atp));
  const a = fitCanvas($('c4'));
  const A = panel(a.ctx, a.W, { top: 28, bottom: a.H - 26, xMin: 0, xMax: 150, yMin: 0, yMax: 4, yTicks: [0, 1, 2, 3, 4], xStep: 25, title: t('c4a') });
  line(a.ctx, [[A.x(0), A.y(M.leak(0, l))], [A.x(P.Co), A.y(0)]], C.cyan, 2.4);
  line(a.ctx, Array.from({ length: 151 }, (_, i) => [A.x(i), A.y(M.pumpFlux(i, s))]), C.orange, 2.4);
  dot(a.ctx, A.x(ss), A.y(M.leak(ss, l)), C.text, 5.5);
  const b = fitCanvas($('c4b'));
  const B = panel(b.ctx, b.W, { top: 28, bottom: b.H - 26, xMin: 0, xMax: P.T, yMin: 0, yMax: 160, yTicks: [0, 50, 100, 150], yFmt: v => fmt(v, 0), xStep: 50, title: t('c4b') });
  line(b.ctx, [[B.P.l, B.y(P.Co)], [B.P.r, B.y(P.Co)]], C.muted, 1, [2, 4], 0.7);
  tag(b.ctx, '145', B.P.r - 4, B.y(P.Co) - 5, C.muted);
  const tr = s4.trace, iEnd = Math.min(tr.cs.length - 1, Math.round(s4.shown / P.dt));
  const pts = []; for (let i = 0; i <= iEnd; i += 2) pts.push([B.x(tr.ts[i]), B.y(tr.cs[i])]); pts.push([B.x(tr.ts[iEnd]), B.y(tr.cs[iEnd])]);
  line(b.ctx, pts, C.green, 2.6);
  dot(b.ctx, B.x(tr.ts[iEnd]), B.y(tr.cs[iEnd]), C.text, 4.5);
  const c0 = tr.cs[0], c1 = tr.cs[tr.cs.length - 1];
  if (!s4.atp) { $('r4').textContent = t('s4cut', { c0: fmt(c0, 1), c60: fmt(tr.cs[Math.round(60 / P.dt)], 1), c1: fmt(c1, 1) }); return; }
  if (s === 0) { $('r4').textContent = t('s4none', { l: fmt(l, 2), c0: fmt(c0, 1), c1: fmt(c1, 1) }); return; }
  const flux = M.leak(ss, l);
  $('r4').textContent = t('s4readout', { s: String(num('s4')), l: fmt(l, 2), ci: fmt(ss, 1), ratio: fmt(P.Co / ss, 1), flux: fmt(flux, 2), atp: fmt(flux / M.NA_PER_ATP, 2), c0: fmt(c0, 1), c1: fmt(c1, 1) });
}

/* ---------- plant cell ---------- */
const CELL8 = spread(20);
function draw8() {
  const c = num('cout8'), e = M.plantEq(c), P = M.PLANT;
  $('c8v').textContent = String(c);
  const a = fitCanvas($('c8')); title(a.ctx, t('c8a'), 8, 18, a.W - 16);
  const bx = 10, by = 30, bw = a.W - 20, bh = a.H - 40, x = a.ctx;
  x.fillStyle = C.water; x.fillRect(bx, by, bw, bh);
  // the wall stretches a little with the turgor; drawn flat: the area is the volume
  const k = Math.sqrt(Math.max(1, e.v)), ww = Math.min(bw * 0.6, 250) * k, wh = Math.min(bh * 0.66, 170) * k, cx = bx + bw / 2, cy = by + bh / 2;
  x.fillStyle = C.orange;
  FIELD.slice(0, Math.round(CELL8.length / (Math.min(bw * 0.6, 250) * Math.min(bh * 0.66, 170)) * bw * bh * c / 300)).forEach(([u, w]) => { const X = bx + 5 + u * (bw - 10), Y = by + 5 + w * (bh - 10); x.beginPath(); x.arc(X, Y, 2.2, 0, 7); x.fill(); });
  x.strokeStyle = C.green; x.lineWidth = 6; x.strokeRect(cx - ww / 2 - 3, cy - wh / 2 - 3, ww + 6, wh + 6);
  const q = e.v >= 1 ? 1 : Math.sqrt(e.v), pw = ww * q, ph = wh * q, rad = e.v >= 1 ? 4 : Math.min(pw, ph) * 0.32;
  x.beginPath(); x.roundRect(cx - pw / 2, cy - ph / 2, pw, ph, rad); x.fillStyle = '#1d4a5c'; x.fill(); x.strokeStyle = C.cyan; x.lineWidth = 2.4; x.stroke();
  x.fillStyle = C.orange; CELL8.forEach(([u, w]) => { x.beginPath(); x.arc(cx + (u - 0.5) * (pw - 26), cy + (w - 0.5) * (ph - 26), 2.2, 0, 7); x.fill(); });
  const b = fitCanvas($('c8b')), mid = Math.round(b.H / 2);
  const A = panel(b.ctx, b.W, { top: 28, bottom: mid - 16, xMin: 0, xMax: 1000, yMin: 0, yMax: 0.8, yTicks: [0, 0.4, 0.8], xStep: 250, title: t('c8b') });
  line(b.ctx, Array.from({ length: 201 }, (_, i) => [A.x(i * 5), A.y(M.plantEq(i * 5).P)]), C.pink, 2.4);
  dot(b.ctx, A.x(c), A.y(e.P), C.text, 5);
  const B = panel(b.ctx, b.W, { top: mid + 30, bottom: b.H - 26, xMin: 0, xMax: 1000, yMin: 0, yMax: 1.7, yTicks: [0, 0.5, 1, 1.5], xStep: 250, title: t('c8c') });
  line(b.ctx, Array.from({ length: 171 }, (_, i) => { const v = 150 + i * 5; return [B.x(v), B.y(M.vEq(v))]; }), C.orange, 1.6, [5, 4]);
  line(b.ctx, Array.from({ length: 201 }, (_, i) => [B.x(i * 5), B.y(M.plantEq(i * 5).v)]), C.cyan, 2.4);
  dot(b.ctx, B.x(c), B.y(e.v), C.text, 5);
  $('r8').textContent = c < P.c0 ? t(e.P < 0.1 ? 's8soft' : 's8firm', { c: fmtInt(c), p: fmt(e.P, 2), atm: fmt(e.P / 0.101325, 1), v: fmt(e.v, 2) }) : t(c === P.c0 ? 's8limp' : 's8plas', { c: fmtInt(c), v: fmt(e.v, 2) });
}

/* ---------- salt or urea: osmolarity and tonicity ---------- */
const MIX = { a: [300, 0], b: [300, 300], c: [0, 300] }, s9 = { mode: 'a', t: 0 }, sims9 = {};
const tonic = m => sims9[m] || (sims9[m] = M.simTonic(...MIX[m]));
function draw9() {
  const m = s9.mode, sim = tonic(m), tEnd = sim.burstAt === null ? M.TT : sim.burstAt, tt = Math.min(s9.t, tEnd), i = Math.min(sim.vs.length - 1, Math.round(tt / M.OSMO.dt)), v = sim.vs[i], gone = sim.burstAt !== null && s9.t >= tEnd - 1e-9;
  ['a', 'b', 'c'].forEach(k => { $('p9' + k).classList.toggle('on', k === m); $('p9' + k).setAttribute('aria-pressed', String(k === m)); });
  const a = fitCanvas($('c9')); title(a.ctx, t('c9a'), 8, 18, a.W - 16);
  const bx = 10, by = 30, bw = a.W - 20, bh = a.H - 40, cx = bx + bw / 2, cy = by + bh / 2, x = a.ctx, r0 = cellR0(bw, bh), r = r0 * Math.sqrt(v);
  x.fillStyle = C.water; x.fillRect(bx, by, bw, bh);
  const [oS, oU] = MIX[m], col = i => (!oU || (oS && i % 2) ? C.orange : C.violet);
  outsideDots(x, bx, by, bw, bh, cx, cy, r, Math.round(dotsPer300(r0) * bw * bh * (oS + oU) / 300), col);
  x.save(); if (gone) x.setLineDash([6, 7]); x.fillStyle = '#1d4a5c'; x.strokeStyle = C.cyan; x.lineWidth = 2.4; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); x.restore();
  const nUrea = Math.round(sim.us[i] * IN0 / 180); // 11 dots stand for 0.6 × 300 mOsm/L of particles, as for the salt inside
  insideDots(x, cx, cy, r0, r, IN0 + nUrea, j => (nUrea && j % Math.ceil((IN0 + nUrea) / nUrea) === 0 && j / Math.ceil((IN0 + nUrea) / nUrea) < nUrea ? C.violet : C.orange));
  const b = fitCanvas($('c9b')), B = panel(b.ctx, b.W, { top: 28, bottom: b.H - 26, xMin: 0, xMax: M.TT, yMin: 0.6, yMax: 1.7, yTicks: [0.6, 0.8, 1, 1.2, 1.4, 1.6], xStep: 10, title: t('c9b') });
  line(b.ctx, [[B.P.l, B.y(M.OSMO.burst)], [B.P.r, B.y(M.OSMO.burst)]], C.pink, 1.4, [5, 4]);
  const pts = []; for (let j = 0; j <= i; j += 5) pts.push([B.x(sim.ts[j]), B.y(sim.vs[j])]); pts.push([B.x(sim.ts[i]), B.y(v)]);
  line(b.ctx, pts, C.orange, 2.6); dot(b.ctx, B.x(sim.ts[i]), B.y(v), gone ? C.pink : C.text, 5);
  if (s9.t < tEnd - 1e-9) { $('r9').textContent = t('s9run', { what: t('p9' + m), now: t('s9now', { t: fmt(tt, 1), v: v.toFixed(2) }) }); return; }
  $('r9').textContent = t('s9' + m, { min: fmt(Math.min(...sim.vs), 2), tb: sim.burstAt === null ? '' : fmt(sim.burstAt, 1) }) + (gone ? '' : ' ' + t('s9now', { t: fmt(tt, 1), v: v.toFixed(2) }));
}
function run9(m) { s9.mode = m; animate('s9', 4000, p => { const e = tonic(m).burstAt; s9.t = p * (e === null ? M.TT : e); draw9(); }); }

/* ---------- cotransport ---------- */
const round3 = v => { const x = Number(v.toPrecision(3)); return x >= 1000 ? x.toLocaleString('en-US') : String(x); };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', pow10 = n => (n === 0 ? '1' : '10' + String(n).split('').map(d => SUP[d]).join(''));
function draw10() {
  const n = num('na10'), mv = num('mv10'), P = M.CO, conc = M.naPay(n, 0), volt = M.naPay(P.naOut, mv);
  $('na10v').textContent = String(n); $('mv10v').textContent = String(mv);
  const a = fitCanvas($('c10')); title(a.ctx, t('c10a'), 8, 18, a.W - 16);
  a.ctx.font = '12px system-ui,sans-serif'; const left = 14 + Math.max(a.ctx.measureText(t('row1')).width, a.ctx.measureText(t('row2')).width), right = a.W - 14, top = 40, bot = a.H - 30, X = v => left + v / 40 * (right - left);
  a.ctx.font = '11px system-ui,sans-serif'; a.ctx.textAlign = 'center';
  for (let v = 0; v <= 40; v += 10) { line(a.ctx, [[X(v), top], [X(v), bot]], v ? C.grid : C.axis, 1); a.ctx.fillStyle = C.muted; a.ctx.fillText(String(v), X(v), bot + 16); }
  [[2, 'row2'], [1, 'row1']].forEach(([q, k], i) => {
    const h = Math.min(54, (bot - top) * 0.28), y = top + (bot - top) * (0.27 + 0.46 * i) - h / 2;
    tag(a.ctx, t(k), left - 6, y + h / 2 + 4, q === 2 ? C.green : C.pink, 'right');
    a.ctx.fillStyle = C.cyan; a.ctx.fillRect(left, y, X(q * conc) - left, h); a.ctx.fillStyle = C.orange; a.ctx.fillRect(X(q * conc), y, X(q * volt) - left, h);
  });
  const b = fitCanvas($('c10b')), B = panel(b.ctx, b.W, { top: 28, bottom: b.H - 26, xMin: 0, xMax: 150, yMin: 0, yMax: 6, yTicks: [0, 1, 2, 3, 4, 5, 6], yFmt: pow10, xStep: 50, title: t('c10b') });
  [[2, C.green], [1, C.pink]].forEach(([q, col]) => {
    B.clip(); line(b.ctx, Array.from({ length: 281 }, (_, i) => { const c = 5 + i / 2; return [B.x(c), B.y(Math.log10(M.glucoseMax(c, mv, q)))]; }), col, 2.6); b.ctx.restore();
    dot(b.ctx, B.x(n), B.y(Math.log10(M.glucoseMax(n, mv, q))), C.text, 5);
  });
  $('r10').textContent = n === P.naOut && mv === 0 ? t('s10none') : t('s10readout', { n: String(n), v: mv ? t('s10mv', { m: String(mv) }) : t('s10mv0'), e: fmt(M.naPay(n, mv), 1), g1: round3(M.glucoseMax(n, mv, 1)), g2: round3(M.glucoseMax(n, mv, 2)) });
}

function refresh() { draw0(); draw1(); draw2(); draw3(); draw4(); draw8(); draw9(); draw10(); showQuiz(); }
let picked = null;
function showQuiz() {
  const fb = $('quizFeedback'); if (picked === null) { fb.textContent = ''; return; }
  const ok = picked === 'b'; fb.textContent = t(picked === '' ? 'quizNone' : ok ? 'correct' : 'wrong'); fb.style.color = picked === '' ? C.muted : ok ? C.green : C.orange; fb.dataset.state = picked === '' ? 'none' : ok ? 'correct' : 'wrong';
}

function setup() {
  newSim0();
  ['no0', 'ni0', 'po0'].forEach(id => $(id).addEventListener('input', () => { newSim0(); draw0(); }));
  $('run0').addEventListener('click', () => {
    if (reduceMotion()) { s0.sim.step(1000); draw0(); return; }
    if (s0.running) { stop0(); draw0(); return; }
    s0.running = true; s0.visible = true; loop0();
  });
  $('reset0').addEventListener('click', () => { s0.seed += 1; newSim0(); draw0(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { s0.visible = e.isIntersecting; })).observe($('step0'));

  ['co1', 'car1'].forEach(id => $(id).addEventListener('input', draw1));

  $('R2').addEventListener('input', draw2);
  $('R2').addEventListener('change', () => { remember2(); draw2(); });
  remember2();
  $('play2').addEventListener('click', () => animate('s2', 6000, p => { s2.t = p * T2; draw2(); }));

  $('cout3').addEventListener('input', () => { s3.t = 0; run3(); });
  $('cout3').addEventListener('change', () => remember3());
  remember3();
  $('aqua3').addEventListener('click', () => { remember3(); s3.slow = !s3.slow; remember3(); run3(); });
  $('hypo3').addEventListener('click', () => set3(200));
  $('iso3').addEventListener('click', () => set3(300));
  $('hyper3').addEventListener('click', () => set3(500));

  s4.trace = M.simNa(M.steadyNa(1, 1), 1, 1);
  $('s4').addEventListener('input', () => { s4.atp = true; newTrace4(); }); $('l4').addEventListener('input', newTrace4);
  $('cut4').addEventListener('click', () => { s4.atp = false; newTrace4(); });
  $('restore4').addEventListener('click', () => { s4.atp = true; newTrace4(); });

  $('cout8').addEventListener('input', draw8);
  [['p8a', 0], ['p8b', 300], ['p8c', 600]].forEach(([id, v]) => $(id).addEventListener('click', () => { $('cout8').value = v; draw8(); }));
  ['a', 'b', 'c'].forEach(k => $('p9' + k).addEventListener('click', () => run9(k)));
  ['na10', 'mv10'].forEach(id => $(id).addEventListener('input', draw10));

  $('checkQuiz').addEventListener('click', () => { const c = document.querySelector('input[name="quiz"]:checked'); picked = c ? c.value : ''; showQuiz(); });
  document.querySelectorAll('input[name="quiz"]').forEach(e => e.addEventListener('change', () => { picked = null; showQuiz(); }));

  const links = [...document.querySelectorAll('.step-nav a')], steps = [...document.querySelectorAll('.step')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach((l, i) => l.classList.toggle('active', i === steps.indexOf(e.target)));
    }), { rootMargin: '-25% 0px -60% 0px' });
    steps.forEach(s => io.observe(s));
  }
  let rz = null;
  window.addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(refresh); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { finishAll(); stop0(); } });
  initLang();
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  window.addEventListener('langchange', refresh);
  refresh();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();
