/* atmospheric-circulation: pure model -> state -> render. Numbers shown are computed from the model at runtime. */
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
function slider(id, fn) { const e = $(id); e.addEventListener('input', () => { fn(+e.value); const o = $(id + 'v'); if (o) o.textContent = e.value.replace('-', '−'); }); }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function arrow(ctx, x1, y1, x2, y2, col, lw) { line(ctx, x1, y1, x2, y2, col, lw || 2); const a = Math.atan2(y2 - y1, x2 - x1), s = 6 + (lw || 2) * 1.6; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)); ctx.lineTo(x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); }
function curve(ctx, pts, col, lw) { if (!pts.length) return; ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.beginPath(); pts.forEach((p, i) => { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
function axes(ctx, L, col) { line(ctx, L.x, L.y, L.x, L.y + L.h, col || COL.grid, 1); line(ctx, L.x, L.y + L.h, L.x + L.w, L.y + L.h, col || COL.grid, 1); }
/* deterministic RNG so every run of a demo is repeatable */
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let x = s; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
const TICKERS = [];
/* ticker(fn): fn(dtSeconds) returns false to stop. Stops when the tab is hidden. */
function ticker(fn) { let id = 0, last = 0, on = false; const o = { get running() { return on; }, start() { if (on) return; on = true; last = 0; const loop = ts => { if (!on) return; const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts; if (fn(dt) === false) { on = false; return; } id = requestAnimationFrame(loop); }; id = requestAnimationFrame(loop); }, stop() { on = false; cancelAnimationFrame(id); } }; TICKERS.push(o); return o; }
function onHide() { TICKERS.forEach(x => x.stop()); }
function pointerXY(c, ev) { const r = c.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }

/* Model: schematic idealised Earth (no continents). Each function is pure. */
const OMEGA = 7.292e-5;
const insolation = lat => Math.max(0, Math.cos(lat * Math.PI / 180));          // annual-mean-like heating relative to the equator
const footprint = lat => Math.abs(lat) >= 90 ? Infinity : 1 / Math.cos(lat * Math.PI / 180);    // ground area covered by a unit-width beam
const coriolis = lat => 2 * OMEGA * Math.sin(lat * Math.PI / 180);             // f, in 1/s
/* Cell structure: surface meridional flow direction (+1 poleward, -1 equatorward) in the northern hemisphere. */
function cellOf(lat) { const a = Math.abs(lat); return a < 30 ? 0 : a < 60 ? 1 : 2; }
function surfaceMeridional(lat) { const c = cellOf(lat), s = lat >= 0 ? 1 : -1; return [-1, 1, -1][c] * s; } // +1 north, -1 south (compass)
/* Coriolis turns motion to the right in the north, left in the south: u acceleration has the sign of f*v. */
function zonalSign(lat) { return Math.sign(coriolis(lat) * surfaceMeridional(lat)); } // +1 toward east (westerly wind), -1 toward west (easterly wind)
function beltName(lat) { const c = cellOf(lat); return ['trade', 'westerlies', 'polar'][c]; }
function verticalAt(lat) { const a = Math.abs(lat); return a < 12 ? 'rise' : (a >= 24 && a <= 36) ? 'sink' : (a >= 54 && a <= 66) ? 'rise' : a > 80 ? 'sink' : 'none'; }
/* Energy balance by latitude (North's two-term solution): absorbed Q(x) = Q0 + Q2 P2(x), emitted A + B T, transport as diffusion D; x = sin(latitude).
   T = T0 + T2 P2(x) with T0 = (Q0 - A) / B and T2 = Q2 / (B + 6 D). Northward power across a latitude circle: -2 pi a^2 D (1 - x^2) dT/dx, largest at x = 1/sqrt(3), 35.3 degrees. */
const EB = { A: 203.3, B: 2.09, Q0: 340 * (0.68 + 0.2 * 0.477 / 5), Q2: -340 * (0.68 * 0.477 + 0.2 - 0.2 * 0.477 * 2 / 7), a: 6.371e6 };
const P2 = x => (3 * x * x - 1) / 2;
function tempAt(lat, D) { return (EB.Q0 - EB.A) / EB.B + EB.Q2 / (EB.B + 6 * D) * P2(Math.sin(lat * Math.PI / 180)); }
function transportPW(lat, D) { const x = Math.sin(lat * Math.PI / 180); return -2 * Math.PI * EB.a * EB.a * D * (1 - x * x) * 3 * x * EB.Q2 / (EB.B + 6 * D) / 1e15; }
function loopSpeed(dT) { return dT <= 0 ? 0 : 0.35 * Math.sqrt(dT / 30); }       // toy: speed grows with the temperature contrast, arbitrary units
/* Two columns of air with the same ground pressure p0 (hydrostatic, one mean temperature Tk per column): height of the level where the pressure has fallen to p. */
const RD = 287, GRAV = 9.81, COL_T = 260; // gas constant of dry air J/(kg K), m/s2, mean temperature of the whole column in K
const levelHeight = (p, Tk, p0 = 1000) => RD * Tk / GRAV * Math.log(p0 / p); // m
function columns(dT) { const land = levelHeight(500, COL_T + dT / 2), sea = levelHeight(500, COL_T - dT / 2); return { land, sea, diff: land - sea }; }
/* Held and Hou (1980), small-angle estimate of the edge of the Hadley cell in degrees: sqrt(5 g H (dT / 300 K) / (3 Omega^2 a^2)), H = 10 km. */
function hadleyEdge(hours, dT) { const om = OMEGA * 24 / hours; return Math.sqrt(5 * GRAV * 1e4 * (dT / 300) / (3 * om * om * EB.a * EB.a)) * 180 / Math.PI; }
/* Seasonal warming at 20 degrees north. Land counts as a layer of 1 m of water, the sea as a mixed layer of the chosen depth. Both take up 70% of the
   daily-mean sunlight (circular orbit) and lose B = 2.09 W/m2 per degree: C dT/dt = Q - B T, exact daily steps, spun up for 8 years. */
const MON = { lat: 20, land: 1, keep: 0.7, B: 2.09, CW: 4.18e6 };
const MONTH_DAY = [15, 46, 74, 105, 135, 166, 196, 227, 258, 288, 319, 349];
function dailySun(lat, day) {
  const ph = lat * Math.PI / 180, de = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (day - 80) / 365), c = -Math.tan(ph) * Math.tan(de), h0 = c >= 1 ? 0 : c <= -1 ? Math.PI : Math.acos(c);
  return 1361 / Math.PI * (h0 * Math.sin(ph) * Math.sin(de) + Math.cos(ph) * Math.cos(de) * Math.sin(h0));
}
function seasonal(depth) { // departure from the yearly average, one value per day
  const sun = Array.from({ length: 365 }, (_, d) => dailySun(MON.lat, d)), mean = sun.reduce((a, b) => a + b, 0) / 365, k = Math.exp(-MON.B * 86400 / (MON.CW * depth)), out = []; let T = 0;
  for (let y = 0; y < 8; y++) for (let d = 0; d < 365; d++) { const eq = (sun[d] - mean) * MON.keep / MON.B; T = eq + (T - eq) * k; if (y === 7) out[d] = T; }
  return out;
}
const swing = a => (Math.max(...a) - Math.min(...a)) / 2, peakDay = a => a.indexOf(Math.max(...a));
const monthOf = day => { let m = 0; MONTH_DAY.forEach((d, i) => { if (day >= d - 15) m = i; }); return m + 1; };
function monsoon(depth) { const land = seasonal(MON.land), sea = seasonal(depth); return { land, sea, landSwing: swing(land), seaSwing: swing(sea), landPeak: peakDay(land), seaPeak: peakDay(sea) }; }
function monsoonWind(d) { return Math.abs(d) < 2 ? 'calm' : d > 0 ? 'onshore' : 'offshore'; } // d: land minus sea, in degrees C
function wetIndex(lat, shift) { return Math.round((0.5 + 0.5 * Math.cos(6 * (lat - shift) * Math.PI / 180)) * 1e6) / 1e6; } // rounded so the 0.25 and 0.75 limits do not depend on float noise
const fmt1 = v => (Math.round(v * 10) / 10).toFixed(1), fmt2 = v => (Math.round(v * 100) / 100).toFixed(2);
const fmtF = v => Number.isFinite(v) ? fmt2(v) : '∞';
const fmtE = v => { const [m, x] = v.toExponential(2).split('e'); return m.replace('-', '−') + '×10' + x.replace(/[-\d]/g, c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]); };
const S = { lat0: 60, dT: 30, parcel: 0, lat2: 20, lat3: 20, month: 7, depth: 50, lat5: 30, shift: 0, D6: 0.6, dT7: 10, day8: 24, gap8: 120 };
const minus = v => String(v).replace('-', '−'), signed = v => (Math.abs(v) < 0.05 ? '0.0' : (v > 0 ? '+' : '−') + fmt1(Math.abs(v)));
const monthName = m => currentLang === 'zh' ? m + ' 月' : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1];
const loop1 = ticker(dt => { S.parcel = (S.parcel + dt * loopSpeed(S.dT) * 0.6) % 1; render1(); });

/* ---- Step 0: heating vs latitude ---- */
function render0() {
  const { ctx, w, h } = setup($('cv0')), lat = S.lat0, L = { x: 36, y: 16, w: w - 52, h: h - 122 };
  axes(ctx, L);
  const X = a => L.x + (a + 90) / 180 * L.w, Y = v => L.y + L.h - v * L.h;
  const pts = []; for (let a = -90; a <= 90; a += 3) pts.push([X(a), Y(insolation(a))]);
  curve(ctx, pts, COL.orange, 2.5);
  text(ctx, t('axLat'), L.x + L.w, L.y + L.h + 16, { align: 'right', size: 11 }); text(ctx, t('axHeat'), L.x + 4, L.y + 10, { size: 11 });
  [-90, -60, -30, 0, 30, 60, 90].forEach(a => text(ctx, minus(a) + '°', X(a), L.y + L.h + 28, { align: 'center', size: 10 }));
  line(ctx, X(lat), L.y, X(lat), L.y + L.h, COL.cyan, 1.5, [4, 3]); dot(ctx, X(lat), Y(insolation(lat)), 6, COL.cyan);
  /* beam footprint: a fixed-width beam lands on a tilted surface and spreads over 1/cos(lat) */
  const by = L.y + L.h + 44, bw = Math.min(70, w * 0.2), fp = footprint(lat), fw = Math.min(L.w * 0.9, bw * fp);
  const cx = w / 2; ctx.fillStyle = 'rgba(246,164,91,.25)'; ctx.fillRect(cx - bw / 2, by - 4, bw, 3);
  for (let i = 0; i < 5; i++) arrow(ctx, cx - bw / 2 + bw * i / 4, by - 4 - 0, cx - fw / 2 + fw * i / 4, by + 22, COL.orange, 1.5);
  ctx.fillStyle = COL.cyan; ctx.fillRect(cx - fw / 2, by + 22, fw, 4);
  text(ctx, t('beamNote', { f: fmtF(fp) }), cx, by + 44, { align: 'center', size: 11 });
  $('ro0').textContent = t('s0ro', { lat: minus(lat), i: fmt2(insolation(lat)), f: fmtF(fp), pct: Math.round(insolation(lat) * 100) });
}
/* ---- Step 1: single cell ---- */
function render1() {
  const { ctx, w, h } = setup($('cv1')), dT = S.dT, v = loopSpeed(dT), cx = w / 2, cy = h * 0.5, rx = w * 0.4, ry = h * 0.32;
  text(ctx, t('eqLabel'), cx, h - 6, { align: 'center', size: 11 }); text(ctx, t('polS'), 8, 14, { size: 11 }); text(ctx, t('polN'), w - 8, 14, { align: 'right', size: 11 });
  ctx.fillStyle = '#15303f'; ctx.fillRect(10, cy + ry + 6, w - 20, 8); // ground
  const th = Math.min(7, 0.8 + dT / 6);
  /* loop: surface equatorward (toward the middle), rise at the equator, poleward aloft, sink at the poles */
  const lowY = cy + ry, hiY = cy - ry;
  // four legs: bottom (poles -> equator), up at the equator, top (equator -> poles) and down at the poles
  if (v > 0) {
    arrow(ctx, 14 + 4, lowY, cx - 6, lowY, COL.cyan, th); arrow(ctx, w - 18, lowY, cx + 6, lowY, COL.cyan, th);
    arrow(ctx, cx, lowY - 4, cx, hiY + 8, COL.red, th);
    arrow(ctx, cx - 6, hiY, 18, hiY, COL.orange, th); arrow(ctx, cx + 6, hiY, w - 18, hiY, COL.orange, th);
    arrow(ctx, 18, hiY + 6, 18, lowY - 6, COL.cyan, th); arrow(ctx, w - 18, hiY + 6, w - 18, lowY - 6, COL.cyan, th);
    /* moving parcels: positions along the right-hand half loop */
    for (let k = 0; k < 4; k++) { const u = (S.parcel + k / 4) % 1, p = rightLoop(u, cx, lowY, hiY, w - 18); dot(ctx, p[0], p[1], 5, COL.green); const q = rightLoop(u, cx, lowY, hiY, 18, true); dot(ctx, q[0], q[1], 5, COL.green); }
  } else text(ctx, t('noFlow'), cx, cy, { align: 'center', size: 15, color: COL.muted });
  $('ro1').textContent = t('s1ro', { dT: dT, v: fmt2(v), state: v > 0 ? t('flowOn') : t('flowOff') });
  $('play1').textContent = loop1.running ? t('pause') : t('play');
}
function rightLoop(u, cx, lowY, hiY, edgeX, mirror) { // u in [0,1): edge bottom -> center bottom -> up -> top out -> edge down
  const segs = [Math.abs(edgeX - cx), lowY - hiY, Math.abs(edgeX - cx), lowY - hiY], tot = segs.reduce((a, b) => a + b, 0);
  let d = u * tot, x, y;
  if (d < segs[0]) { x = edgeX + (cx - edgeX) * d / segs[0]; y = lowY; }
  else if ((d -= segs[0]) < segs[1]) { x = cx; y = lowY - d; }
  else if ((d -= segs[1]) < segs[2]) { x = cx + (edgeX - cx) * d / segs[2]; y = hiY; }
  else { d -= segs[2]; x = edgeX; y = hiY + d; }
  return [x, y];
}
/* ---- Step 2: Coriolis ---- */
function render2() {
  const { ctx, w, h } = setup($('cv2')), lat = S.lat2, f = coriolis(lat), cx = w / 2, cy = h / 2;
  ctx.strokeStyle = COL.grid; ctx.lineWidth = 1; for (let i = 1; i < 6; i++) { line(ctx, 0, h * i / 6, w, h * i / 6, '#16283a', 1); }
  text(ctx, t('north'), cx, 14, { align: 'center', size: 11 }); text(ctx, t('south'), cx, h - 6, { align: 'center', size: 11 });
  text(ctx, t('west'), 8, cy, { size: 11 }); text(ctx, t('east'), w - 8, cy, { align: 'right', size: 11 });
  if (Math.abs(lat) === 30 || Math.abs(lat) === 60) { dot(ctx, cx, cy, 5, COL.ink); $('ro2').textContent = t('s2roB', { lat: minus(lat), f: fmtE(f), dir: f > 0 ? t('deflR') : t('deflL') }); return; } // edge of two cells: no steady push, as step 3 says
  const mv = surfaceMeridional(lat), zs = zonalSign(lat), len = Math.min(w, h) * 0.3;
  // raw push (toward the equator) in cyan, deflected resultant in orange
  const dy = -mv * len * 0.9, dx = zs * len * Math.min(1, Math.abs(f) / (2 * OMEGA) * 1.4);
  arrow(ctx, cx, cy, cx, cy + dy, COL.cyan, 3); arrow(ctx, cx, cy, cx + dx, cy + dy, COL.orange, 3.5);
  dot(ctx, cx, cy, 5, COL.ink);
  text(ctx, t('pushLbl'), cx + 8, cy + dy * 0.5, { size: 11, color: COL.cyan }); text(ctx, t('windLbl'), cx + dx + (dx >= 0 ? 8 : -8), cy + dy + (dy < 0 ? -6 : 14), { size: 11, color: COL.orange, align: dx >= 0 ? 'left' : 'right' });
  $('ro2').textContent = lat === 0 ? t('s2ro0') : t('s2ro', { lat: minus(lat), f: fmtE(f), dir: f > 0 ? t('deflR') : t('deflL'), mer: mv > 0 ? t('toNorth') : t('toSouth'), res: zs < 0 ? t('easterly') : t('westerly') });
}
/* ---- Step 3: three cells ---- */
function render3() {
  const { ctx, w, h } = setup($('cv3')), lat = S.lat3, L = { x: 14, y: 12, w: w - 28, h: h - 62 }, X = a => L.x + (a + 90) / 180 * L.w;
  const bands = [[-90, -60, 2], [-60, -30, 1], [-30, 0, 0], [0, 30, 0], [30, 60, 1], [60, 90, 2]], cols = ['#1b3a55', '#2a3d2f', '#4a3a28'];
  bands.forEach(b => { ctx.fillStyle = cols[b[2]]; ctx.fillRect(X(b[0]), L.y, X(b[1]) - X(b[0]), L.h); });
  [-60, -30, 0, 30, 60].forEach(a => line(ctx, X(a), L.y, X(a), L.y + L.h, COL.grid, 1));
  bands.forEach(b => { const a = (b[0] + b[1]) / 2, mv = surfaceMeridional(a), zs = zonalSign(a); const x = X(a), y = L.y + L.h * 0.55, wl = (X(b[1]) - X(b[0])) * 0.3; arrow(ctx, x, y - 6 + mv * 13, x, y - 6 - mv * 13, COL.cyan, 2); arrow(ctx, x - zs * wl * 0.5, y + 34, x + zs * wl * 0.5, y + 34, COL.orange, 2.5); });
  [['rise', 0], ['sink', 30], ['rise', 60], ['sink', 90], ['sink', -30], ['rise', -60], ['sink', -90]].forEach(([k, a]) => text(ctx, k === 'rise' ? '↑' : '↓', X(a), L.y + 14, { align: 'center', size: 16, color: k === 'rise' ? COL.red : COL.green, bold: true }));
  [-90, -60, -30, 0, 30, 60, 90].forEach(a => text(ctx, minus(a) + '°', X(a), L.y + L.h + 16, { align: 'center', size: 10 }));
  line(ctx, X(lat), L.y, X(lat), L.y + L.h, COL.ink, 2, [5, 3]);
  
  const mv = surfaceMeridional(lat), zs = zonalSign(lat), v = verticalAt(lat);
  $('ro3').textContent = lat === 0 ? t('s3ro0') : Math.abs(lat) === 30 ? t('s3ro30', { lat: minus(lat) }) : Math.abs(lat) === 60 ? t('s3ro60', { lat: minus(lat) }) : t('s3ro', { lat: minus(lat), belt: t('belt_' + beltName(lat)), mer: mv > 0 ? t('toNorth') : t('toSouth'), zon: zs < 0 ? t('easterly') : t('westerly'), vert: t('vert_' + v) });
}
/* ---- Step 4: monsoon ---- */
let monRun = null, monDepth = 0;
function render4() {
  if (monDepth !== S.depth) { monDepth = S.depth; monRun = monsoon(S.depth); }
  const { ctx, w, h } = setup($('cv4')), m = S.month, r = monRun, day = MONTH_DAY[m - 1], one = v => Math.round(v * 10) / 10, d = one(one(r.land[day]) - one(r.sea[day])), wind = monsoonWind(d);
  /* coast: sea on the left, land on the right, wind above */
  const gy = h * 0.42, gh = 30, shore = w / 2, top = 30, low = gy - 14;
  ctx.fillStyle = '#17405c'; ctx.fillRect(8, gy, shore - 8, gh); ctx.fillStyle = '#4a3a28'; ctx.fillRect(shore, gy, w - 8 - shore, gh);
  text(ctx, t('sea'), 8 + (shore - 8) / 2, gy + 20, { align: 'center', size: 13, color: COL.ink }); text(ctx, t('land'), shore + (w - 8 - shore) / 2, gy + 20, { align: 'center', size: 13, color: COL.ink });
  if (wind === 'calm') text(ctx, t('w_calm'), shore, (top + low) / 2 + 4, { align: 'center', size: 13 });
  else {
    const dir = wind === 'onshore' ? 1 : -1, half = w * (0.07 + 0.2 * Math.min(1, Math.abs(d) / 32)), up = shore + dir * w * 0.34, down = shore - dir * w * 0.34; // rising over the warm side
    arrow(ctx, shore - dir * half, low, shore + dir * half, low, COL.cyan, 3.5); arrow(ctx, shore + dir * half, top, shore - dir * half, top, COL.orange, 2.5);
    arrow(ctx, up, low, up, top, COL.red, 2.5); arrow(ctx, down, top, down, low, COL.muted, 2);
    text(ctx, t('aloft'), shore, top - 12, { align: 'center', size: 11, color: COL.orange }); text(ctx, t('surf'), shore, low - 12, { align: 'center', size: 11, color: COL.cyan });
  }
  /* the year: each surface against its own yearly average */
  const L = { x: 36, y: gy + gh + 34, w: w - 50, h: 0 }; L.h = h - 24 - L.y; const X = q => L.x + q / 364 * L.w, Y = v => L.y + L.h / 2 - v / 35 * L.h / 2;
  text(ctx, t('axAnom'), 8, L.y - 12, { size: 11 });
  [-30, -15, 0, 15, 30].forEach(v => { line(ctx, L.x, Y(v), L.x + L.w, Y(v), v ? '#1d3040' : COL.grid, 1); if (v % 30 === 0) text(ctx, minus(v), L.x - 5, Y(v) + 3, { align: 'right', size: 10 }); });
  MONTH_DAY.forEach((q, i) => { if (w >= 560 || i % 3 === 0) text(ctx, currentLang === 'zh' ? i + 1 + '月' : monthName(i + 1).slice(0, 3), X(q), L.y + L.h + 16, { align: 'center', size: 10 }); });
  line(ctx, X(day), L.y, X(day), L.y + L.h, COL.ink, 1.5, [4, 3]);
  const pts = a => a.map((v, i) => [X(i), Y(v)]); curve(ctx, pts(r.land), COL.red, 2.5); curve(ctx, pts(r.sea), COL.violet, 2.5);
  dot(ctx, X(day), Y(r.land[day]), 5, COL.red); dot(ctx, X(day), Y(r.sea[day]), 5, COL.violet);
  $('ro4').textContent = t('s4ro', { m: monthName(m), l: signed(r.land[day]), s: signed(r.sea[day]), d: signed(d), wind: t('w_' + wind), mon: t(wind === 'onshore' ? 'summerMon' : wind === 'offshore' ? 'winterMon' : 'calmMon'), la: fmt1(2 * r.landSwing), sa: fmt1(2 * r.seaSwing), lp: monthName(monthOf(r.landPeak)), sp: monthName(monthOf(r.seaPeak)) });
}
/* ---- Step 5: where is it wet? ---- */
function render5() {
  const { ctx, w, h } = setup($('cv5')), lat = S.lat5, sft = S.shift, L = { x: 30, y: 12, w: w - 44, h: h - 46 }, X = a => L.x + (a + 90) / 180 * L.w, Y = v => L.y + L.h - v * L.h;
  axes(ctx, L);
  const pts = []; for (let a = -90; a <= 90; a += 2) pts.push([X(a), Y(wetIndex(a, sft))]);
  curve(ctx, pts, COL.cyan, 2.5);
  const pts0 = []; for (let a = -90; a <= 90; a += 2) pts0.push([X(a), Y(wetIndex(a, 0))]); if (sft !== 0) curve(ctx, pts0, '#2b4a5c', 1.5);
  [-90, -60, -30, 0, 30, 60, 90].forEach(a => text(ctx, minus(a) + '°', X(a), L.y + L.h + 16, { align: 'center', size: 10 }));
  text(ctx, t('wet'), L.x + 4, L.y + 10, { size: 11 }); text(ctx, t('dry'), L.x - 4, L.y + L.h - 4, { align: 'right', size: 11 });
  line(ctx, X(lat), L.y, X(lat), L.y + L.h, COL.ink, 1.5, [4, 3]); dot(ctx, X(lat), Y(wetIndex(lat, sft)), 6, COL.orange);
  const wi = wetIndex(lat, sft); $('ro5').textContent = t('s5ro', { lat: minus(lat), s: minus(sft), wi: fmt2(wi), kind: t(wi > 0.75 ? 'k_wet' : wi < 0.25 ? 'k_dry' : 'k_mid') });
}
function render6() {
  const { ctx, w, h } = setup($('cv6')), D = S.D6, L = { x: 44, y: 26, w: w - 60, h: h - 62 }, lo = -80, hi = 60, X = a => L.x + a / 90 * L.w, Y = v => L.y + L.h - (v - lo) / (hi - lo) * L.h;
  axes(ctx, L); [-80, -40, 0, 40].forEach(v => { line(ctx, L.x, Y(v), L.x + L.w, Y(v), '#1d3040', 1); text(ctx, String(v).replace('-', '−'), L.x - 4, Y(v) + 3, { align: 'right', size: 10 }); });
  [0, 30, 60, 90].forEach(a => text(ctx, minus(a) + '°', X(a), L.y + L.h + 14, { align: 'center', size: 10 })); text(ctx, t('axLat'), L.x + L.w, L.y + L.h + 28, { align: 'right', size: 11 }); text(ctx, t('axTemp'), 8, 14, { size: 11 });
  const pts = d => { const o = []; for (let a = 0; a <= 90; a += 2) o.push([X(a), Y(tempAt(a, d))]); return o; };
  ctx.setLineDash([5, 4]); curve(ctx, pts(0), COL.muted, 1.5); ctx.setLineDash([]); text(ctx, t('noTr'), X(66), Y(tempAt(66, 0)) + 18, { align: 'right', size: 11 });
  if (D > 0) curve(ctx, pts(D), COL.orange, 3); dot(ctx, X(0), Y(tempAt(0, D)), 5, COL.orange); dot(ctx, X(90), Y(tempAt(90, D)), 5, COL.orange);
  const n0 = v => String(Math.round(v)).replace('-', '−'), eq = tempAt(0, D), po = tempAt(90, D), q = { D: fmt2(D), eq: n0(eq), po: n0(po), gap: n0(Math.round(eq) - Math.round(po)), pw: fmt1(transportPW(35.264, D)) };
  $('ro6').textContent = t(D > 0 ? 's1rob' : 's1rob0', q);
}
/* ---- Step 1: surfaces of equal pressure over sea and land ---- */
const TILT = 3; // the difference between the two sides is drawn 3 times too large, as the note below the figure says
function render7() {
  const { ctx, w, h } = setup($('cv7')), dT = S.dT7, c = columns(dT), L = { x: 34, y: 28, w: w - 44, h: h - 56 }, Y = m => L.y + L.h - m / 11000 * L.h;
  const cw = L.w * 0.27, sx = L.x + 6, lx = L.x + L.w * 0.86 - cw;
  ctx.fillStyle = 'rgba(23,64,92,.75)'; ctx.fillRect(sx, L.y, cw, L.h); ctx.fillStyle = 'rgba(74,58,40,.75)'; ctx.fillRect(lx, L.y, cw, L.h);
  axes(ctx, L); text(ctx, t('axKm'), 8, 14, { size: 11 }); [0, 5000, 10000].forEach(v => text(ctx, String(v / 1000), L.x - 5, Y(v) + 3, { align: 'right', size: 10 }));
  text(ctx, t('sea'), sx + cw / 2, h - 10, { align: 'center', size: 13, color: COL.ink }); text(ctx, t('land'), lx + cw / 2, h - 10, { align: 'center', size: 13, color: COL.ink });
  for (let p = 900; p >= 300; p -= 100) {
    const mid = levelHeight(p, COL_T), half = TILT * (levelHeight(p, COL_T + dT / 2) - mid), ys = Y(mid - half), yl = Y(mid + half), main = p === 500;
    curve(ctx, [[sx, ys], [sx + cw, ys], [lx, yl], [lx + cw, yl]], main ? COL.cyan : '#4d7c90', main ? 3 : 1.5);
    if (main || p === 300 || p === 900) text(ctx, String(p), lx + cw + 5, yl + 4, { size: 11, color: main ? COL.cyan : COL.muted });
  }
  if (dT) {
    const dir = dT > 0 ? 1 : -1, hi = L.y + 12, lo = Y(420), gapL = sx + cw + 6, gapR = lx - 6, warm = dir > 0 ? lx + cw / 2 : sx + cw / 2, cold = dir > 0 ? sx + cw / 2 : lx + cw / 2, lw = 2 + Math.abs(dT) / 10;
    arrow(ctx, dir > 0 ? gapR : gapL, hi, dir > 0 ? gapL : gapR, hi, COL.orange, lw); arrow(ctx, dir > 0 ? gapL : gapR, lo, dir > 0 ? gapR : gapL, lo, COL.orange, lw);
    arrow(ctx, warm, Y(1500), warm, Y(8000), COL.red, lw); arrow(ctx, cold, Y(8000), cold, Y(1500), COL.muted, lw);
  }
  const n = v => String(Math.round(v));
  $('ro7').textContent = t(dT > 0 ? 's1pw' : dT < 0 ? 's1pc' : 's1p0', { d: Math.abs(dT), zl: n(c.land), zs: n(c.sea), dz: Math.abs(Math.round(c.land) - Math.round(c.sea)) });
}
/* ---- Step 6: how far the Hadley cell reaches ---- */
function render8() {
  const { ctx, w, h } = setup($('cv8')), e = hadleyEdge(S.day8, S.gap8), sure = Math.round(e) <= 45, end = Math.min(90, e), L = { x: 16, y: 30, w: w - 32, h: h - 74 }, X = a => L.x + a / 90 * L.w;
  if (end < 90) { ctx.fillStyle = 'rgba(103,215,249,.10)'; ctx.fillRect(X(end), L.y, X(90) - X(end), L.h); }
  line(ctx, L.x, L.y + L.h, L.x + L.w, L.y + L.h, COL.grid, 2);
  [0, 30, 60, 90].forEach(a => text(ctx, minus(a) + '°', X(a), L.y + L.h + 16, { align: 'center', size: 11 }));
  text(ctx, t('eqLabel'), L.x, L.y + L.h + 34, { size: 11 }); text(ctx, t('pole1'), L.x + L.w, L.y + L.h + 34, { align: 'right', size: 11 });
  line(ctx, X(30), L.y - 6, X(30), L.y + L.h, COL.green, 1.5, [5, 4]); text(ctx, t('realEdge'), X(30), 16, { align: 'center', size: 11, color: COL.green });
  /* the loop: up at the equator, poleward aloft, down at the edge, back along the ground */
  const x0 = L.x + 5, x1 = X(end) - (end < 90 ? 0 : 5), y0 = L.y + 10, y1 = L.y + L.h - 10, rad = Math.min(14, (x1 - x0) / 2), col = COL.orange;
  ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash(sure ? [] : [9, 6]); ctx.beginPath(); ctx.moveTo(x0 + rad, y0); ctx.arcTo(x1, y0, x1, y1, rad); ctx.arcTo(x1, y1, x0, y1, rad); ctx.arcTo(x0, y1, x0, y0, rad); ctx.arcTo(x0, y0, x1, y0, rad); ctx.stroke(); ctx.setLineDash([]);
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; if (x1 - x0 > 40) { arrow(ctx, mx - 6, y0, mx + 8, y0, col, 3); arrow(ctx, mx + 6, y1, mx - 8, y1, col, 3); } arrow(ctx, x0, my + 6, x0, my - 8, col, 3); arrow(ctx, x1, my - 6, x1, my + 8, col, 3);
  $('ro8').textContent = t(e >= 90 ? 's6rop' : sure ? 's6ro' : 's6rof', { h: S.day8, g: S.gap8, e: Math.round(e) });
  const fb = $('quizFb'); fb.textContent = fb.dataset.s ? t(fb.dataset.s, { a: Math.round(hadleyEdge(24, 120)), b: Math.round(hadleyEdge(48, 120)) }) : '';
}
function wire() {
  slider('dt7', v => { S.dT7 = v; render7(); }); slider('day8', v => { S.day8 = v; render8(); }); slider('gap8', v => { S.gap8 = v; render8(); });
  document.querySelectorAll('input[name="quiz"]').forEach(i => i.addEventListener('change', () => { const fb = $('quizFb'); delete fb.dataset.s; fb.classList.remove('ok'); fb.textContent = ''; }));
  $('checkQuiz').addEventListener('click', () => { const c = document.querySelector('input[name="quiz"]:checked'), fb = $('quizFb'); fb.dataset.s = !c ? 'quizPick' : c.value === 'b' ? 'quizOk' : 'quizNo'; fb.classList.toggle('ok', !!c && c.value === 'b'); render8(); });
  slider('tr6', v => { S.D6 = v; render6(); });
  slider('lat0', v => { S.lat0 = v; render0(); }); slider('dt1', v => { S.dT = v; render1(); });
  $('play1').addEventListener('click', () => { if (loop1.running) loop1.stop(); else if (!reduceMotion()) loop1.start(); else { S.parcel = (S.parcel + 0.1) % 1; } render1(); });
  $('reset1').addEventListener('click', () => { loop1.stop(); S.parcel = 0; S.dT = 30; $('dt1').value = 30; $('dt1v').textContent = 30; render1(); });
  slider('lat2', v => { S.lat2 = v; render2(); }); slider('lat3', v => { S.lat3 = v; render3(); });
  slider('mon4', v => { S.month = v; render4(); }); slider('dep4', v => { S.depth = v; render4(); }); slider('lat5', v => { S.lat5 = v; render5(); }); slider('sh5', v => { S.shift = v; render5(); });
}

/* boot */
const RENDERS = [render0, render1, render2, render3, render4, render5, render6, render7, render8];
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

if (typeof module !== 'undefined') module.exports = { tempAt, transportPW, EB, insolation, footprint, coriolis, cellOf, surfaceMeridional, zonalSign, beltName, verticalAt, loopSpeed, levelHeight, columns, hadleyEdge, dailySun, seasonal, monsoon, monsoonWind, monthOf, MONTH_DAY, wetIndex };
