'use strict';
// Landforms in contours: one made-up upland with a summit, a ridge, a valley, a saddle and a basin, drawn as a map, a 3-D view
// and a cross-section. Moved here on 2026-12-23 from the Claude Code edition of this lesson (claude-opus-5-5, 2026-11-09).
// Heights in metres; the map is 1000 m x 1000 m, x to the east and y to the north, both 0..1.
(function () {
  const MAP_M = 1000;
  const g2 = (dx, dy, sx, sy) => Math.exp(-(dx * dx) / (sx * sx) - (dy * dy) / (sy * sy));


  // Rotated elongated bump: centre (cx, cy), unit direction (ux, uy), half-lengths along / across.
  const rot = (x, y, c, u, la, lc) => { const dx = x - c[0], dy = y - c[1], al = dx * u[0] + dy * u[1], ac = -dx * u[1] + dy * u[0]; return Math.exp(-(al * al) / (la * la) - (ac * ac) / (lc * lc)); };
  const norm = v => { const L = Math.hypot(v[0], v[1]); return [v[0] / L, v[1] / L]; };
  const B = {
    p1: [0.30, 0.64], p2: [0.68, 0.70],
    ridgeC: [0.17, 0.40], ridgeU: norm([-0.45, -1]),
    valleyC: [0.50, 0.30], valleyU: norm([0.12, -1]),
    basin: [0.80, 0.24]
  };
  function hillB(x, y) {
    return 36
      + 40 * g2(x - 0.48, y - 0.62, 0.38, 0.30)                    // broad upland
      + 95 * g2(x - B.p1[0], y - B.p1[1], 0.11, 0.11)               // main summit
      + 70 * g2(x - B.p2[0], y - B.p2[1], 0.10, 0.10)               // second summit
      + 55 * rot(x, y, [0.24, 0.52], B.ridgeU, 0.20, 0.055)          // ridge running south-west from the main summit
      - 34 * rot(x, y, [0.545, -0.06], B.valleyU, 0.5, 0.05)          // valley draining south (deepest at the map edge)
      + 60 * g2(x - B.basin[0], y - B.basin[1], 0.12, 0.12)          // rim of the basin
      - 45 * g2(x - B.basin[0], y - B.basin[1], 0.05, 0.05);         // hollow in the middle of the rim
  }
  // Gradient (m per map unit) by central differences; slope as rise per horizontal metre and as an angle.
  function grad(f, x, y, h = 1e-4) { return [(f(x + h, y) - f(x - h, y)) / (2 * h), (f(x, y + h) - f(x, y - h)) / (2 * h)]; }
  // Height grid on n × n cells (n + 1 samples per side).
  function grid(f, n) { const z = []; for (let j = 0; j <= n; j++) { const row = []; for (let i = 0; i <= n; i++) row.push(f(i / n, j / n)); z.push(row); } return { n, z }; }
  // Marching squares for one cell: corner values v (SW, SE, NE, NW) on [x0, x1] × [y0, y1].
  function cellSegs(v, x0, x1, y0, y1, level) {
    const lerp = (a, b, va, vb) => a + (b - a) * (level - va) / (vb - va), pts = [], out = [];
    if ((v[0] < level) !== (v[1] < level)) pts.push([lerp(x0, x1, v[0], v[1]), y0]);
    if ((v[1] < level) !== (v[2] < level)) pts.push([x1, lerp(y0, y1, v[1], v[2])]);
    if ((v[2] < level) !== (v[3] < level)) pts.push([lerp(x1, x0, v[2], v[3]), y1]);
    if ((v[3] < level) !== (v[0] < level)) pts.push([x0, lerp(y1, y0, v[3], v[0])]);
    if (pts.length === 2) out.push([pts[0], pts[1]]);
    else if (pts.length === 4) { const c = (v[0] + v[1] + v[2] + v[3]) / 4; if ((c < level) === (v[0] < level)) out.push([pts[0], pts[1]], [pts[2], pts[3]]); else out.push([pts[0], pts[3]], [pts[1], pts[2]]); }
    return out;
  }
  // Marching squares over a grid: line segments [[x1, y1], [x2, y2]] (map units) where the surface crosses `level`.
  function contour(G, level) {
    const { n, z } = G, segs = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) segs.push(...cellSegs([z[j][i], z[j][i + 1], z[j + 1][i + 1], z[j + 1][i]], i / n, (i + 1) / n, j / n, (j + 1) / n, level));
    return segs;
  }
  // Saddle of landscape B: the lowest point on the highest path between the summits, refined to ∇h = 0.
  function saddleB() {
    // start from the minimum along the straight line between the summits, then Newton on the gradient
    let best = null, bh = Infinity;
    for (let k = 0; k <= 200; k++) { const s = k / 200, x = B.p1[0] + (B.p2[0] - B.p1[0]) * s, y = B.p1[1] + (B.p2[1] - B.p1[1]) * s, h = hillB(x, y); if (s > 0.15 && s < 0.85 && h < bh) { bh = h; best = [x, y]; } }
    let [x, y] = best; const e = 1e-4;
    for (let it = 0; it < 40; it++) {
      const g = grad(hillB, x, y), gx1 = grad(hillB, x + e, y), gy1 = grad(hillB, x, y + e);
      const hxx = (gx1[0] - g[0]) / e, hxy = (gy1[0] - g[0]) / e, hyy = (gy1[1] - g[1]) / e, det = hxx * hyy - hxy * hxy;
      x -= (hyy * g[0] - hxy * g[1]) / det; y -= (-hxy * g[0] + hxx * g[1]) / det;
    }
    return [x, y];
  }
  // Local summit / hollow by gradient ascent / descent from a start point.
  function climb(f, x, y, dir = 1) { for (let k = 0; k < 4000; k++) { const g = grad(f, x, y), L = Math.hypot(g[0], g[1]); if (L < 1e-6) break; const s = Math.min(0.002, L * 1e-6); x += dir * g[0] / L * s; y += dir * g[1] / L * s; } return [x, y]; }

  // The five landform features of step 4: a point and a cross-section line through it.
  function features() {
    const s = saddleB(), pk = climb(hillB, B.p1[0], B.p1[1], 1), bs = climb(hillB, B.basin[0] + 0.01, B.basin[1] + 0.01, -1);
    const across = (c, u, half) => [[c[0] + u[1] * half, c[1] - u[0] * half], [c[0] - u[1] * half, c[1] + u[0] * half]];
    const along = (c, u, half) => [[c[0] - u[0] * half, c[1] - u[1] * half], [c[0] + u[0] * half, c[1] + u[1] * half]];
    const su = norm([B.p2[0] - B.p1[0], B.p2[1] - B.p1[1]]);
    // the crest of the ridge / floor of the valley on the line across it through the reference point
    const extreme = (c, u, dir) => { let best = c, bh = -Infinity; for (let k = -400; k <= 400; k++) { const s = k / 400 * 0.08, p = [c[0] + u[1] * s, c[1] - u[0] * s], h = dir * hillB(p[0], p[1]); if (h > bh) { bh = h; best = p; } } return best; };
    const rc = extreme(B.ridgeC, B.ridgeU, 1), vc = extreme(B.valleyC, B.valleyU, -1);
    return {
      peak: { at: pk, cut: [[pk[0] - 0.2, pk[1]], [pk[0] + 0.2, pk[1]]] },
      ridge: { at: rc, cut: across(rc, B.ridgeU, 0.17), axis: along(rc, B.ridgeU, 0.12) },
      valley: { at: vc, cut: across(vc, B.valleyU, 0.17), axis: along(vc, B.valleyU, 0.12) },
      saddle: { at: s, cut: along(s, su, 0.24), cross: across(s, su, 0.16) },
      basin: { at: bs, cut: [[bs[0] - 0.18, bs[1]], [bs[0] + 0.18, bs[1]]] }
    };
  }
  // Heights along a straight cut (n + 1 samples), with horizontal distance in metres.
  function profile(f, p, q, n = 160) { const out = []; for (let k = 0; k <= n; k++) { const s = k / n, x = p[0] + (q[0] - p[0]) * s, y = p[1] + (q[1] - p[1]) * s; out.push({ s, d: s * Math.hypot(q[0] - p[0], q[1] - p[1]) * MAP_M, x, y, h: f(x, y) }); } return out; }

  // Path of a raindrop: 2 m steps down the gradient until the map edge, level ground or a hollow.
  function flow(x, y) {
    const pts = [[x, y]]; let edge = false;
    for (let k = 0; k < 4000; k++) {
      const g = grad(hillB, x, y), L = Math.hypot(g[0], g[1]); if (L < 3) break;
      const nx = x - g[0] / L * 0.002, ny = y - g[1] / L * 0.002;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) { edge = true; break; }
      if (hillB(nx, ny) >= hillB(x, y)) break;
      x = nx; y = ny; pts.push([x, y]);
    }
    return { pts, edge, len: (pts.length - 1) * 0.002 * MAP_M, z0: hillB(...pts[0]), z1: hillB(x, y) };
  }
  function rainStarts(F) {
    const r = F.ridge.at, u = B.ridgeU, b = F.basin.at;
    return { slope: [[0.33, 0.61], [0.40, 0.36], [0.62, 0.40], [0.74, 0.29]], ridge: [[r[0] + 0.02 * u[1], r[1] - 0.02 * u[0]], [r[0] - 0.02 * u[1], r[1] + 0.02 * u[0]]], basin: [[b[0] + 0.06, b[1] + 0.02], [b[0] - 0.03, b[1] - 0.05]] };
  }

  const api = { flow, rainStarts, B, hillB, grad, grid, contour, climb, features, profile, basinRim };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  let rimCache = null;
  function basinRim() {
    if (rimCache !== null) return rimCache;
    const b = features().basin.at; let rim = Infinity;
    for (let k = 0; k < 72; k++) { const th = k / 72 * 2 * Math.PI; let mx = -1; for (let r = 0.02; r < 0.15; r += 0.002) mx = Math.max(mx, hillB(b[0] + r * Math.cos(th), b[1] + r * Math.sin(th))); rim = Math.min(rim, mx); }
    return (rimCache = rim);
  }
  if (typeof document === 'undefined') return;

const $ = id => document.getElementById(id);
const C = { orange: '#ffb454', muted: '#9aaabd', grid: '#22303f', axis: '#4a5f78', text: '#e8edf4', bg: '#0d1621' };
const fmt = (v, d = 2) => { if (Math.abs(v) < 0.5 * Math.pow(10, -d)) v = 0; const s = v.toFixed(d); return s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s; };
const fx = (v, d = 2) => (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d);
function fitCanvas(canvas) {
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const width = Math.max(240, canvas.clientWidth || 600);
  if (!canvas.dataset.h) { canvas.dataset.h = canvas.getAttribute('height') || 300; canvas.style.height = canvas.dataset.h + 'px'; }
  // Map and 3-D canvases shrink to what their drawing needs when stacked on a narrow screen.
  let height = Number(canvas.dataset.h);
  if (canvas.dataset.fit === 'map') height = Math.min(height, Math.round(width + 24));
  if (canvas.style.height !== height + 'px') canvas.style.height = height + 'px';
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) { canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height); ctx.fillStyle = C.bg; ctx.fillRect(0, 0, width, height);
  return { ctx, W: width, H: height };
}
// Panel title: shrink the font until it fits (never overflows the canvas).
function title(ctx, text, X, Y, maxW) {
  let size = 12.5;
  ctx.save(); ctx.fillStyle = C.text; ctx.textAlign = 'left';
  do { ctx.font = `600 ${size}px system-ui,sans-serif`; if (ctx.measureText(text).width <= maxW) break; size -= 0.5; } while (size > 8);
  ctx.fillText(text, X, Y); ctx.restore();
}
function niceStep(span, px, minPx, steps) { for (const s of steps) if (s / span * px >= minPx) return s; return steps[steps.length - 1]; }
// x–y plot panel: title row above, y ticks left, x ticks below.
function panel(ctx, W, o) {
  const P = { l: o.left || 40, r: W - (o.right || 14), t: o.top, b: o.bottom };
  const x = v => P.l + (v - o.xMin) / (o.xMax - o.xMin) * (P.r - P.l);
  const y = v => P.b - (v - o.yMin) / (o.yMax - o.yMin) * (P.b - P.t);
  ctx.save(); ctx.lineWidth = 1; ctx.font = '11px system-ui,sans-serif'; ctx.fillStyle = C.muted;
  for (const v of o.yTicks) {
    ctx.strokeStyle = v === 0 ? C.axis : C.grid; ctx.beginPath(); ctx.moveTo(P.l, y(v)); ctx.lineTo(P.r, y(v)); ctx.stroke();
    ctx.textAlign = 'right'; ctx.fillText(fmt(v, 2), P.l - 6, y(v) + 4);
  }
  ctx.strokeStyle = C.axis; ctx.beginPath(); ctx.moveTo(P.l, P.t); ctx.lineTo(P.l, P.b); ctx.stroke();
  const step = niceStep(o.xMax - o.xMin, P.r - P.l, o.minPx || 34, o.xSteps || [1, 2, 5, 10, 20, 50, 100, 200, 500]);
  const first = Math.ceil((o.xMin - 1e-9) / step) * step;
  ctx.textAlign = 'center';
  if (!o.noXTicks) for (let v = first; v <= o.xMax + 1e-9; v += step) {
    ctx.strokeStyle = C.grid; ctx.beginPath(); ctx.moveTo(x(v), P.b); ctx.lineTo(x(v), P.b + 4); ctx.stroke();
    ctx.fillText(fmt(v, 2), x(v), P.b + 15);
  }
  ctx.restore();
  if (o.title) title(ctx, o.title, 8, P.t - 10, W - 16);
  return { x, y, P };
}
function line(ctx, pts, color, lw = 2, dash = null, alpha = 1) {
  if (pts.length < 2) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.globalAlpha = alpha; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); pts.forEach(([X, Y], i) => (i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y))); ctx.stroke(); ctx.restore();
}
function dot(ctx, X, Y, r, color, ring = false) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(X, Y, r, 0, 7); ctx.fill();
  if (ring) { ctx.strokeStyle = C.bg; ctx.lineWidth = 1.5; ctx.stroke(); } ctx.restore();
}
const RANGE = [0, 200], GB = grid(hillB, 120), cCache = new Map();
const contourOf = L => { if (!cCache.has(L)) cCache.set(L, contour(GB, L)); return cCache.get(L); };
// Hypsometric tint: green lowland → khaki → brown → pale summit.
const STOPS = [[0, [62, 102, 70]], [0.35, [128, 140, 82]], [0.65, [150, 118, 78]], [1, [206, 196, 178]]];
function tint(h, shade = 1) {
  const [lo, hi] = RANGE, s = Math.max(0, Math.min(1, (h - lo) / (hi - lo)));
  let k = 1; while (k < STOPS.length - 1 && STOPS[k][0] < s) k++;
  const [s0, c0] = STOPS[k - 1], [s1, c1] = STOPS[k], u = (s - s0) / (s1 - s0);
  return c0.map((v, i) => Math.round((v + (c1[i] - v) * u) * shade));
}
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;

// Square map inside a canvas, title row above it.
function mapFrame(W, H, top = 30) {
  const S = Math.min(W - 16, H - top - 10), ox = (W - S) / 2, oy = top;
  return { S, ox, oy, X: x => ox + x * S, Y: y => oy + (1 - y) * S, inv: (px, py) => [(px - ox) / S, 1 - (py - oy) / S] };
}
const tintCache = new Map();
function drawMapBase(ctx, F) {
  const n = 100, key = Math.round(F.S);
  if (!tintCache.has(key)) {
    const off = document.createElement('canvas'); off.width = n; off.height = n; const o = off.getContext('2d'), img = o.createImageData(n, n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const c = tint(hillB((i + 0.5) / n, 1 - (j + 0.5) / n), 0.55), p = (j * n + i) * 4; img.data[p] = c[0]; img.data[p + 1] = c[1]; img.data[p + 2] = c[2]; img.data[p + 3] = 255; }
    o.putImageData(img, 0, 0); tintCache.set(key, off);
  }
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(tintCache.get(key), F.ox, F.oy, F.S, F.S);
  ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.strokeRect(F.ox, F.oy, F.S, F.S); ctx.restore();
}
function drawSegs(ctx, F, segs, color, lw, alpha = 1) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.globalAlpha = alpha; ctx.lineCap = 'round'; ctx.beginPath();
  segs.forEach(([p, q]) => { ctx.moveTo(F.X(p[0]), F.Y(p[1])); ctx.lineTo(F.X(q[0]), F.Y(q[1])); }); ctx.stroke(); ctx.restore();
}
// Contour set: index lines (multiples of `index`) thicker.
function drawContours(ctx, F, levels, index) {
  levels.forEach(L => { const idx = index && L % index === 0; drawSegs(ctx, F, contourOf(L), idx ? '#f2f5f9' : '#c3cedb', idx ? 2.2 : 1, idx ? 1 : 0.85); });
}
/* 3-D view seen from the south-east, heights exaggerated so the relief reads. */
const N3 = 44, ANG = 32 * Math.PI / 180, CA = Math.cos(ANG), SA = Math.sin(ANG), TILT = 0.5;
const H3 = []; for (let j = 0; j <= N3; j++) { const r = []; for (let i = 0; i <= N3; i++) r.push(hillB(i / N3, j / N3)); H3.push(r); }
const ORDER = []; for (let j = 0; j < N3; j++) for (let i = 0; i < N3; i++) ORDER.push([i, j]);
const depthOf = (u, v) => -u * SA + v * CA; // west and north are farther away
ORDER.sort((a, b) => depthOf((b[0] + 0.5) / N3 - 0.5, (b[1] + 0.5) / N3 - 0.5) - depthOf((a[0] + 0.5) / N3 - 0.5, (a[1] + 0.5) / N3 - 0.5));
function view3D(W, top, bottom) {
  const ext = 0.5 * (CA + SA), avail = bottom - top, zFrac = 0.36;
  const k = Math.min((W / 2 - 10) / ext, avail * (1 - zFrac) / (2 * ext * TILT));
  const [lo, hi] = RANGE, kz = avail * zFrac / (hi - lo);
  const cx = W / 2, cy = bottom - ext * k * TILT - 4;
  return { P: (x, y, z) => { const u = x - 0.5, v = y - 0.5; return [cx + (u * CA + v * SA) * k, cy - depthOf(u, v) * k * TILT - (z - lo) * kz]; }, lo };
}
// opts: water (level), levels (white lines), hi (orange line level), index
function draw3D(ctx, V, opts = {}) {
  const Hh = H3, f = hillB, n = N3;
  ctx.save(); ctx.lineJoin = 'round';
  for (const [i, j] of ORDER) {
    const x0 = i / n, x1 = (i + 1) / n, y0 = j / n, y1 = (j + 1) / n;
    const v = [Hh[j][i], Hh[j][i + 1], Hh[j + 1][i + 1], Hh[j + 1][i]];
    const pts = [V.P(x0, y0, v[0]), V.P(x1, y0, v[1]), V.P(x1, y1, v[2]), V.P(x0, y1, v[3])];
    let col;
    {
      const gx = (v[1] + v[2] - v[0] - v[3]) / 2 * n / 1000 * 3, gy = (v[3] + v[2] - v[0] - v[1]) / 2 * n / 1000 * 3, L = Math.hypot(gx, gy, 1);
      const shade = 0.62 + 0.38 * Math.max(0, (gx * 0.55 - gy * 0.55 + 0.63) / L);
      col = tint((v[0] + v[1] + v[2] + v[3]) / 4, shade);
    }
    ctx.fillStyle = rgb(col); ctx.strokeStyle = rgb(col); ctx.lineWidth = 0.8;
    ctx.beginPath(); pts.forEach(([X, Y], q) => (q ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y))); ctx.closePath(); ctx.fill(); ctx.stroke();
    const segLines = (L, color, lw) => { cellSegs(v, x0, x1, y0, y1, L).forEach(([p, q]) => { const a = V.P(p[0], p[1], L), b = V.P(q[0], q[1], L); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }); };
    (opts.levels || []).forEach(L => { if (L !== opts.hi) segLines(L, opts.index && L % opts.index === 0 ? 'rgba(242,245,249,0.95)' : 'rgba(232,237,244,0.6)', opts.index && L % opts.index === 0 ? 1.6 : 0.9); });
    if (opts.hi !== undefined) segLines(opts.hi, C.orange, 2.6);
  }
  ctx.restore();
}
function pin3D(ctx, V, x, y, col) {
  const h = hillB(x, y), a = V.P(x, y, V.lo), b = V.P(x, y, h), top = [b[0], b[1] - 26];
  line(ctx, [b, top], col, 2); line(ctx, [a, b], col, 1, [2, 3], 0.6); dot(ctx, b[0], b[1], 4, col, true); dot(ctx, top[0], top[1], 5, col, true);
}
const FEAT = features();
const LEVELS_B = []; for (let L = 20; L <= 180; L += 20) LEVELS_B.push(L);
const state = { f: 'peak' };
function draw() {
  const ft = FEAT[state.f];
  document.querySelectorAll('[data-feature]').forEach(b => b.setAttribute('aria-pressed', b.dataset.feature === state.f ? 'true' : 'false'));
  let { ctx, W, H } = fitCanvas($('lf-map'));
  title(ctx, t('lfMap'), 8, 18, W - 16);
  const F = mapFrame(W, H);
  drawMapBase(ctx, F); drawContours(ctx, F, LEVELS_B, 100);
  line(ctx, ft.cut.map(([x, y]) => [F.X(x), F.Y(y)]), C.orange, 2.4);
  ctx.save(); ctx.strokeStyle = C.orange; ctx.setLineDash([4, 4]); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(F.X(ft.at[0]), F.Y(ft.at[1]), 0.07 * F.S, 0, 7); ctx.stroke(); ctx.restore();
  dot(ctx, F.X(ft.at[0]), F.Y(ft.at[1]), 4.5, C.orange, true);
  ({ ctx, W, H } = fitCanvas($('lf-3d')));
  title(ctx, t('lf3d'), 8, 18, W - 16);
  const V = view3D(W, 30, 262);
  draw3D(ctx, V, { levels: LEVELS_B, index: 100 });
  const prof = profile(hillB, ft.cut[0], ft.cut[1], 120);
  line(ctx, prof.map(p => V.P(p.x, p.y, p.h + 1.5)), C.orange, 2.2);
  pin3D(ctx, V, ft.at[0], ft.at[1], C.orange);
  const hs = prof.map(p => p.h), y0 = Math.floor(Math.min(...hs) / 20) * 20, y1 = Math.ceil(Math.max(...hs) / 20) * 20;
  const step = (y1 - y0) / 20 > 4 ? 40 : 20, yT = []; for (let v = y0; v <= y1; v += step) yT.push(v);
  const len = prof[prof.length - 1].d;
  const A = panel(ctx, W, { top: 298, bottom: H - 26, xMin: 0, xMax: len, yMin: y0, yMax: y1, yTicks: yT, xSteps: [50, 100, 200], minPx: 40, title: t('lfCut'), left: 38 });
  line(ctx, prof.map(p => [A.x(p.d), A.y(p.h)]), '#c9b38a', 2.4);
  const atD = Math.hypot(ft.at[0] - ft.cut[0][0], ft.at[1] - ft.cut[0][1]) * 1000;
  if (atD >= 0 && atD <= len) dot(ctx, A.x(atD), A.y(hillB(...ft.at)), 5.5, C.orange, true);
  const hAt = fx(hillB(...ft.at), 0);
  const key = { peak: 'rdPeak', ridge: 'rdRidge', valley: 'rdValley', saddle: 'rdSaddle', basin: 'rdBasin' }[state.f];
  $('lf-ro').textContent = t(key, { h: hAt, p1: fx(hillB(...FEAT.peak.at), 0), p2: fx(hillB(...climb(hillB, B.p2[0], B.p2[1], 1)), 0), rim: fx(Math.floor(basinRim()), 0) });
}

/* ---- raindrops on the same upland ---- */
const RAIN = rainStarts(FEAT), rain = { kind: null, paths: [] };
function drawRain() {
  const { ctx, W, H } = fitCanvas($('lf-rain')); title(ctx, t('lfRain'), 8, 18, W - 16);
  const F = mapFrame(W, H); drawMapBase(ctx, F); drawContours(ctx, F, LEVELS_B, 100);
  rain.paths.forEach(p => { const q = p.pts.map(([x, y]) => [F.X(x), F.Y(y)]); line(ctx, q, C.bg, 5, null, 0.7); line(ctx, q, '#67d7f9', 2.8); dot(ctx, q[0][0], q[0][1], 5, '#67d7f9', true); });
  document.querySelectorAll('[data-rain]').forEach(b => { if (b.dataset.rain !== 'clear') b.setAttribute('aria-pressed', String(b.dataset.rain === rain.kind)); });
  const p = rain.paths[rain.paths.length - 1], z = v => fx(v, 0);
  $('lr-ro').textContent = !p ? t('lr0') : rain.kind === 'tap' ? t('lrTap', { z0: z(p.z0), len: z(p.len), end: t(p.edge ? 'lrEdge' : 'lrStop', { z1: z(p.z1) }) }) : t({ slope: 'lrSlope', ridge: 'lrRidge', basin: 'lrBasin' }[rain.kind], { h: z(p.z1) });
  const q = $('fb3'); if (q.dataset.k) q.textContent = t(q.dataset.k);
}
document.querySelectorAll('[data-rain]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.rain; rain.kind = k === 'clear' ? null : k; rain.paths = k === 'clear' ? [] : RAIN[k].map(p => flow(p[0], p[1])); drawRain(); }));
$('lf-rain').addEventListener('click', e => { const cv = $('lf-rain'), r = cv.getBoundingClientRect(), F = mapFrame(cv.clientWidth, parseFloat(cv.style.height)), [x, y] = F.inv(e.clientX - r.left, e.clientY - r.top); if (x < 0 || x > 1 || y < 0 || y > 1) return; if (rain.kind !== 'tap') rain.paths = []; rain.kind = 'tap'; rain.paths.push(flow(x, y)); drawRain(); });
$('check3').addEventListener('click', () => { const c = document.querySelector('input[name="q3"]:checked'), ok = !!c && c.value === 'b', q = $('fb3'); q.dataset.k = ok ? 'q3ok' : 'q3no'; q.style.color = ok ? '#7ee2a8' : C.orange; drawRain(); });

document.querySelectorAll('[data-feature]').forEach(b => b.addEventListener('click', () => { state.f = b.dataset.feature; draw(); }));
let raf = 0; window.addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { draw(); drawRain(); }); });
window.drawLandforms = () => { draw(); drawRain(); };
})();
