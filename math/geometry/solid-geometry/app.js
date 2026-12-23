/* solid-geometry: pure model -> state -> render. Numbers shown are computed from the model at runtime. */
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
function slider(id, fn) { const e = $(id); e.addEventListener('input', () => { const o = $(id + 'v'); if (o) o.textContent = e.value; fn(+e.value); }); }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const CUBE_V = []; for (let i = 0; i < 8; i++) CUBE_V.push([(i & 1) - 0.5, ((i >> 1) & 1) - 0.5, ((i >> 2) & 1) - 0.5]);
const CUBE_E = []; for (let i = 0; i < 8; i++) for (let b = 0; b < 3; b++) if (!((i >> b) & 1)) CUBE_E.push([i, i | (1 << b)]);
const CUBE_F = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];
const SOLIDS = { cube: { v: CUBE_V, f: CUBE_F }, pyr: { v: [[-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [-0.5, -0.5, 0.5], [0, 0.6, 0]], f: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]] }, prism: { v: [[-0.5, -0.5, -0.4], [0.5, -0.5, -0.4], [0, -0.5, 0.5], [-0.5, 0.5, -0.4], [0.5, 0.5, -0.4], [0, 0.5, 0.5]], f: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]] } };
SOLIDS.cube.e = CUBE_E; ['pyr', 'prism'].forEach(k => { const E = new Set(); SOLIDS[k].f.forEach(f => f.forEach((a, i) => { const b = f[(i + 1) % f.length]; E.add(Math.min(a, b) + '-' + Math.max(a, b)); })); SOLIDS[k].e = [...E].map(s => s.split('-').map(Number)); });
const counts = id => ({ V: SOLIDS[id].v.length, E: SOLIDS[id].e.length, F: SOLIDS[id].f.length });
const rot = (p, yaw, pitch) => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy; return [x1, p[1] * cp - z1 * sp, p[1] * sp + z1 * cp]; };
const dotv = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/* Cross-section polygon of the cube [-1/2,1/2]^3 with the plane n.x = d: points on edges, ordered around their centre. */
function section(n, d) { const pts = []; const add = p => { if (!pts.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-9)) pts.push(p); }; CUBE_E.forEach(([i, j]) => { const a = CUBE_V[i], b = CUBE_V[j], fa = dotv(n, a) - d, fb = dotv(n, b) - d; if (Math.abs(fa) < 1e-9) add(a.slice()); else if (Math.abs(fb) < 1e-9) add(b.slice()); else if (fa * fb < 0) { const s = fa / (fa - fb); add([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]); } });
  if (pts.length < 3) return { pts: [], sides: 0, area: 0, name: 'none' }; const c = [0, 1, 2].map(i => pts.reduce((s, p) => s + p[i], 0) / pts.length), nl = Math.hypot(...n), u0 = Math.abs(n[0]) < 0.9 * nl ? [1, 0, 0] : [0, 1, 0], nn = n.map(v => v / nl), u = (() => { const k = dotv(u0, nn), r = [u0[0] - k * nn[0], u0[1] - k * nn[1], u0[2] - k * nn[2]], l = Math.hypot(...r); return r.map(v => v / l); })(), v = [nn[1] * u[2] - nn[2] * u[1], nn[2] * u[0] - nn[0] * u[2], nn[0] * u[1] - nn[1] * u[0]];
  const ang = p => { const q = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]; return Math.atan2(dotv(q, v), dotv(q, u)); }; pts.sort((a, b) => ang(a) - ang(b)); let ar = [0, 0, 0]; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; ar[0] += p[1] * q[2] - p[2] * q[1]; ar[1] += p[2] * q[0] - p[0] * q[2]; ar[2] += p[0] * q[1] - p[1] * q[0]; } const area = Math.hypot(...ar) / 2;
  const L = pts.map((p, i) => Math.hypot(p[0] - pts[(i + 1) % pts.length][0], p[1] - pts[(i + 1) % pts.length][1], p[2] - pts[(i + 1) % pts.length][2])), eq = L.every(l => Math.abs(l - L[0]) < 1e-6), n_ = pts.length;
  let name = n_ === 3 ? 'tri' : n_ === 5 ? 'pent' : n_ === 6 ? (eq ? 'hexReg' : 'hex') : n_ === 4 ? (() => { const right = pts.every((p, i) => { const a = pts[(i + 3) % 4], b = pts[(i + 1) % 4]; return Math.abs(dotv([a[0] - p[0], a[1] - p[1], a[2] - p[2]], [b[0] - p[0], b[1] - p[1], b[2] - p[2]])) < 1e-6; }); return right ? (eq ? 'square' : 'rect') : 'quad'; })() : 'other'; return { pts, sides: n_, area, name }; }
const planeRange = n => { const vs = CUBE_V.map(p => dotv(n, p)); return [Math.min(...vs), Math.max(...vs)]; };
/* Pyramid on a unit square base of height H sliced into k layers: each layer's cross-section at height y is a square of side (1 - y/H). */
const sliceVol = (k, H) => { let s = 0; for (let i = 0; i < k; i++) { const y = (i + 0.5) * H / k, side = 1 - y / H; s += side * side * H / k; } return s; };
/* The cube as three pyramids: one corner is the tip of all three, the three faces that do not touch it are the bases. */
const PYR3 = { apex: 7, bases: [[0, 2, 6, 4], [0, 1, 5, 4], [0, 1, 3, 2]] };
const tetVol = (a, b, c, d) => { const u = a.map((v, i) => v - d[i]), v = b.map((x, i) => x - d[i]), w = c.map((x, i) => x - d[i]); return Math.abs(u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0])) / 6; };
const pyr3Vol = i => { const [a, b, c, d] = PYR3.bases[i].map(k => CUBE_V[k]), t = CUBE_V[PYR3.apex]; return tetVol(a, b, c, t) + tetVol(a, c, d, t); };
/* Does a net (cells on a grid) fold into a cube? Roll a cube over the cells and check that all six faces get used once. */
function foldsToCube(cells) { if (cells.length !== 6) return false; const key = (x, y) => x + ',' + y, set = new Set(cells.map(c => key(...c))), seen = new Map(), used = new Set(); let state = { bottom: 0, top: 1, n: 2, s: 3, e: 4, w: 5 }; const q = [[cells[0], state]]; seen.set(key(...cells[0]), 1);
  while (q.length) { const [c, st] = q.shift(); if (used.has(st.bottom)) return false; used.add(st.bottom); [[1, 0, 'e'], [-1, 0, 'w'], [0, 1, 's'], [0, -1, 'n']].forEach(([dx, dy, dir]) => { const nx = c[0] + dx, ny = c[1] + dy; if (!set.has(key(nx, ny)) || seen.has(key(nx, ny))) return; seen.set(key(nx, ny), 1); const nst = Object.assign({}, st); if (dir === 'e') { nst.bottom = st.e; nst.e = st.top; nst.top = st.w; nst.w = st.bottom; } else if (dir === 'w') { nst.bottom = st.w; nst.w = st.top; nst.top = st.e; nst.e = st.bottom; } else if (dir === 's') { nst.bottom = st.s; nst.s = st.top; nst.top = st.n; nst.n = st.bottom; } else { nst.bottom = st.n; nst.n = st.top; nst.top = st.s; nst.s = st.bottom; } q.push([[nx, ny], nst]); }); } return used.size === 6 && seen.size === 6; }
// All 11 nets of the cube and 5 shapes that fail; tests/core.cjs checks each verdict by rolling and by folding.
const NETS = [
  [1, [1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [1, [0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [0, [0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1]], [0, [0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
  [1, [0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [1, [0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [0, [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [0, 1]], [1, [0, 0], [0, 1], [1, 1], [1, 2], [2, 1], [3, 1]],
  [1, [0, 0], [0, 1], [0, 2], [1, 1], [2, 1], [3, 1]], [0, [0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [1, [1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], [1, [0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]],
  [0, [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]], [1, [0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 1]], [1, [0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [1, [0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]]
].map(([ok, ...cells]) => ({ cells, ok: !!ok }));
/* ---------- restored on 2026-12-24 from the retired Claude edition: more solids, painted cube, folding nets ---------- */
// A cube with its corner (½, ½, ½) cut off halfway along each edge, and a square frame with a hole.
SOLIDS.cut = { v: [...CUBE_V.slice(0, 7), [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]], f: [[0, 1, 3, 2], [0, 1, 5, 4], [0, 2, 6, 4], [4, 5, 8, 7, 6], [2, 3, 9, 7, 6], [1, 3, 9, 8, 5], [7, 8, 9]] };
SOLIDS.frame = (() => { const v = [], f = []; for (const y of [-0.2, 0.2]) for (const r of [0.75, 0.4]) [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => v.push([a * r, y, b * r])); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; f.push([i, j, 8 + j, 8 + i], [4 + i, 4 + j, 12 + j, 12 + i], [i, j, 4 + j, 4 + i], [8 + i, 8 + j, 12 + j, 12 + i]); } return { v, f }; })();
['cut', 'frame'].forEach(k => { const E = new Set(); SOLIDS[k].f.forEach(f => f.forEach((a, i) => { const b = f[(i + 1) % f.length]; E.add(Math.min(a, b) + '-' + Math.max(a, b)); })); SOLIDS[k].e = [...E].map(s => s.split('-').map(Number)); });
// An n × n × n cube painted outside and cut into unit cubes: how many have 0, 1, 2, 3 painted faces (n ≥ 2)?
const paintedFaces = (n, i, j, k) => [i, j, k].reduce((s, c) => s + (c === 0 || c === n - 1 ? 1 : 0), 0);
const painted = n => [(n - 2) ** 3, 6 * (n - 2) ** 2, 12 * (n - 2), 8];
// Two unit vectors in the plane with normal n, to draw a section face-on.
function planeAxes(n) { const l = Math.hypot(...n), a = n.map(v => v / l), h = Math.abs(a[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], k = dotv(h, a), r = h.map((v, i) => v - k * a[i]), m = Math.hypot(...r), up = r.map(v => v / m); return [[up[1] * a[2] - up[2] * a[1], up[2] * a[0] - up[0] * a[2], up[0] * a[1] - up[1] * a[0]], up]; }
const sectionAt = (n, s) => { const [lo, hi] = planeRange(n); return section(n, lo + s * (hi - lo)); };
// Slices of the pyramid (unit base, height H) with its tip pushed sideways by s: the page's midpoint slices, only shifted.
const slicesPushed = (k, H, s) => Array.from({ length: k }, (_, i) => { const m = (i + 0.5) / k; return { y0: i * H / k, y1: (i + 1) * H / k, side: 1 - m, mid: s * m }; });
// Fold a six-square shape: square 0 stays flat, every other square turns by q · 90° about the edge it shares with its parent.
function foldNet(cells, q) {
  const key = (x, y) => x + ',' + y, at = new Map(cells.map((c, i) => [key(...c), i])), add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]), F = [];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], c = Math.cos(q * Math.PI / 2), s = Math.sin(q * Math.PI / 2);
  F[0] = { o: [0, 0, 0], u: [1, 0, 0], w: [0, 1, 0] }; const queue = [0]; // o = first corner, u and w = its two edges
  while (queue.length) {
    const i = queue.shift(), { o, u, w } = F[i], up = cross(u, w), [x, y] = cells[i];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const j = at.get(key(x + dx, y + dy)); if (j === undefined || F[j]) continue;
      const out = add(u.map(v => v * dx), w, dy), arm = add(out.map(v => v * c), up, s); // where the direction away from the parent points once folded
      if (dx) F[j] = { u: arm.map(v => v * dx), w, o: dx > 0 ? add(o, u) : add(o, arm) };
      else F[j] = { u, w: arm.map(v => v * dy), o: dy > 0 ? add(o, w) : add(o, arm) };
      queue.push(j);
    }
  }
  return F.map(({ o, u, w }) => [o, add(o, u), add(add(o, u), w), add(o, w)]);
}
// Squares that end up on the same face of the cube when everything is folded by 90° (empty for a real net).
function foldClash(cells) { const mid = foldNet(cells, 1).map(P => [0, 1, 2].map(d => (P[0][d] + P[2][d]) / 2)), bad = new Set(); mid.forEach((a, i) => mid.forEach((b, j) => { if (i !== j && Math.hypot(...a.map((v, d) => v - b[d])) < 1e-6) bad.add(i); })); return bad; }
const mns = s => String(s).replace('-', '−'), f1 = v => mns(Math.round(v * 10) / 10), f2 = v => mns(Math.round(v * 100) / 100), f3 = v => mns(Math.round(v * 1000) / 1000);
const S = { id0: 'cube', yaw0: 35 / 57.3, pitch0: 30 / 57.3, l1: 3, w1: 2, h1: 2, k1: 1, norm2: [1, 1, 1], t2: 0.5, yaw2: 340 / 57.3, pitch2: 0.45, nx3: 0.5, ny3: 0.25, t3: 0.5, found3: {}, k4: 5, H4: 1, pull4: 0.6, i5: 0, pick5: '', chk5: false, score5: 0, tot5: 0, n1b: 4, gap1b: 0, off4: 0, fold5: 0 };
function view(ctx, w, h, solid, yaw, pitch, sec) { const sc = Math.min(w, h) * 0.42, cx = w / 2, cy = h / 2, P = p => { const q = rot(p, yaw, pitch); return [cx + q[0] * sc, cy - q[1] * sc, q[2]]; }, V = solid.v.map(P); const faces = solid.f.map(f => ({ f, z: f.reduce((s, i) => s + V[i][2], 0) / f.length })).sort((a, b) => a.z - b.z);
  faces.forEach(({ f }) => { ctx.fillStyle = 'rgba(103,215,249,0.13)'; ctx.beginPath(); f.forEach((i, k) => k ? ctx.lineTo(V[i][0], V[i][1]) : ctx.moveTo(V[i][0], V[i][1])); ctx.closePath(); ctx.fill(); }); solid.e.forEach(([a, b]) => line(ctx, V[a][0], V[a][1], V[b][0], V[b][1], COL.cyan, 2)); if (sec && sec.pts.length) { const S2 = sec.pts.map(P); ctx.fillStyle = 'rgba(246,164,91,0.5)'; ctx.strokeStyle = COL.orange; ctx.lineWidth = 3; ctx.beginPath(); S2.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.stroke(); S2.forEach(p => dot(ctx, p[0], p[1], 4, COL.orange)); } return { P }; }
function render0() { const { ctx, w, h } = setup($('cv0')), sol = SOLIDS[S.id0]; view(ctx, w, h, sol, S.yaw0, S.pitch0); ['cube', 'pyr', 'prism', 'cut', 'frame'].forEach(k => $('s0_' + k).classList.toggle('active', k === S.id0)); const c = counts(S.id0); $('yaw0v').textContent = mns(Math.round(S.yaw0 * 57.3)); $('pitch0v').textContent = mns(Math.round(S.pitch0 * 57.3)); text(ctx, 'V = ' + c.V + '   E = ' + c.E + '   F = ' + c.F, 12, 20, { size: 14, color: COL.orange, bold: true });
  $('ro0').textContent = t('s0ro', { name: t('n_' + S.id0), V: c.V, E: c.E, F: c.F, euler: c.V - c.E + c.F }); }
function render1() { const { ctx, w, h } = setup($('cv1')), k = S.k1, l = S.l1 * k, wd = S.w1 * k, hh = S.h1 * k, V = l * wd * hh, A = 2 * (l * wd + l * hh + wd * hh), V0 = S.l1 * S.w1 * S.h1, A0 = 2 * (S.l1 * S.w1 + S.l1 * S.h1 + S.w1 * S.h1), bx = { P: p => { const q = rot(p, 0.55, 0.4); return [w * 0.28 + q[0] * Math.min(w, h) * 0.075 * 1, h * 0.55 - q[1] * Math.min(w, h) * 0.075]; } };
  const sx = l / 2, sy = hh / 2, sz = wd / 2, vs = []; for (let i = 0; i < 8; i++) vs.push([((i & 1) - 0.5) * 2 * sx * 0.8, (((i >> 1) & 1) - 0.5) * 2 * sy * 0.8, (((i >> 2) & 1) - 0.5) * 2 * sz * 0.8]); const sc = Math.min(w * 0.4, h * 0.8) / (Math.max(S.l1, S.w1, S.h1) * 3.4); const P = p => { const q = rot(p, 0.55, 0.4); return [w * 0.27 + q[0] * sc, h * 0.52 - q[1] * sc]; }; CUBE_F.forEach(f => { ctx.fillStyle = 'rgba(103,215,249,0.12)'; ctx.beginPath(); f.forEach((i, kk) => { const p = P(vs[i]); kk ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); }); CUBE_E.forEach(([a, b]) => { const pa = P(vs[a]), pb = P(vs[b]); line(ctx, pa[0], pa[1], pb[0], pb[1], COL.cyan, 2); });
  const R = { x: w * 0.56, y: 28, w: w * 0.4, h: h - 70 }, mx = Math.max(V, A, V0 * 8, A0 * 4) * 1.05; const bars = [[A0, COL.violet, 'S'], [A, COL.orange, 'S′'], [V0, COL.cyan, 'V'], [V, COL.green, 'V′']]; bars.forEach(([v, col, lab], i) => { const bwid = R.w / 4 - 8, x = R.x + i * (R.w / 4) + 4, bh = v / mx * R.h; ctx.fillStyle = col; ctx.fillRect(x, R.y + R.h - bh, bwid, bh); text(ctx, f1(v), x + bwid / 2, R.y + R.h - bh - 5, { align: 'center', size: 10, color: col }); text(ctx, lab, x + bwid / 2, R.y + R.h + 14, { align: 'center', size: 12 }); });
  text(ctx, t('boxTitle', { l: S.l1, w: S.w1, h: S.h1 }), w * 0.27, 16, { align: 'center', size: 12, color: COL.muted }); $('l1v').textContent = S.l1; $('w1v').textContent = S.w1; $('h1v').textContent = S.h1; $('k1v').textContent = S.k1;
  $('ro1').textContent = t('s1ro', { l: S.l1, w: S.w1, h: S.h1, A0: A0, V0: V0, k, A: f1(A), V: f1(V), ra: f2(A / A0), rv: f2(V / V0), k2: f2(k * k), k3: f2(k * k * k) }); }
function render2() { const { ctx, w, h, wide } = setup($('cv2')), n = S.norm2, rg = planeRange(n), d = rg[0] + S.t2 * (rg[1] - rg[0]), sec = section(n, d); view(ctx, wide ? w * 0.42 : w, wide ? h : h * 0.55, SOLIDS.cube, S.yaw2, S.pitch2, sec); const pt = wide ? 44 : h * 0.55 + 26, ph = h - pt - (wide ? 24 : 6); sectionPanels(ctx, sec, n, wide ? { x: w * 0.44, y: pt, w: w * 0.24, h: ph } : { x: 6, y: pt, w: w * 0.44, h: ph }, wide ? { x: w * 0.71, y: pt, w: w * 0.29, h: ph } : { x: w * 0.5, y: pt, w: w * 0.5, h: ph }); ['f', 'd', 'b'].forEach(k => $('n2_' + k).classList.toggle('active', JSON.stringify(PRE[k]) === JSON.stringify(n))); $('t2v').textContent = f2(S.t2);
  text(ctx, sec.sides ? t('sideName', { n: sec.sides, name: t('sh_' + sec.name) }) : t('noSec'), 12, 20, { size: 14, color: COL.orange, bold: true }); $('ro2').textContent = t(sec.sides ? 's2ro' : 's2none', { nx: String(n[0]).replace('-', '−'), ny: String(n[1]).replace('-', '−'), nz: String(n[2]).replace('-', '−'), pos: f2(S.t2), sides: sec.sides, name: t('sh_' + sec.name), area: f2(sec.area) }); }
const PRE = { f: [0, 0, 1], d: [1, 1, 0], b: [1, 1, 1] };
function render3() { const { ctx, w, h } = setup($('cv3')), n = [S.nx3, S.ny3, 1], rg = planeRange(n), d = rg[0] + S.t3 * (rg[1] - rg[0]), sec = section(n, d); view(ctx, w, h - 34, SOLIDS.cube, 0.6, 0.45, sec); if (sec.sides >= 3 && S.t3 > 0.001 && S.t3 < 0.999) S.found3[sec.sides] = true; const got = [3, 4, 5, 6].filter(k => S.found3[k]).length;
  [3, 4, 5, 6].forEach((k, i) => { const gap = Math.min(78, (w - 16) / 4), x = 12 + i * gap; ctx.strokeStyle = S.found3[k] ? COL.green : COL.grid; ctx.lineWidth = 2; ctx.strokeRect(x, h - 38, gap - 8, 26); text(ctx, t('sidesK', { k }), x + (gap - 8) / 2, h - 20, { align: 'center', size: 12, color: S.found3[k] ? COL.green : COL.muted }); }); text(ctx, sec.sides ? t('sideName', { n: sec.sides, name: t('sh_' + sec.name) }) : t('noSec'), 12, 20, { size: 14, color: COL.orange, bold: true });
  $('nx3v').textContent = mns(S.nx3); $('ny3v').textContent = mns(S.ny3); $('t3v').textContent = f2(S.t3); $('ro3').textContent = t(sec.sides ? 's3ro' : 's3none', { nx: mns(S.nx3), ny: mns(S.ny3), pos: f2(S.t3), sides: sec.sides, name: t('sh_' + sec.name), got, tot: 4, list: [3, 4, 5, 6].filter(k => S.found3[k]).join(', ') || '—' }); }
function render4() { const { ctx, w, h } = setup($('cv4')), k = S.k4, H = S.H4, R = { x: 44, y: 22, w: w * 0.4, h: h - 62 }, X = a => R.x + a * R.w, Y = y => R.y + R.h - y / H * R.h; ctx.strokeStyle = COL.grid; ctx.strokeRect(R.x, R.y, R.w, R.h); text(ctx, t('areaAxis'), R.x, R.y - 6, { size: 11 }); text(ctx, t('heightAxis'), R.x - 4, R.y + 8, { align: 'right', size: 10 });
  for (let i = 0; i < k; i++) { const y0 = i * H / k, y1 = (i + 1) * H / k, ym = (y0 + y1) / 2, side = 1 - ym / H, a = side * side; ctx.fillStyle = 'rgba(103,215,249,0.55)'; ctx.fillRect(R.x, Y(y1) + 1, a * R.w, Y(y0) - Y(y1) - 2); } ctx.strokeStyle = COL.orange; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const y = H * i / 60, a = Math.pow(1 - y / H, 2); i ? ctx.lineTo(X(a), Y(y)) : ctx.moveTo(X(a), Y(y)); } ctx.stroke();
  // side view of the pyramid and its slices, with the tip pushed sideways by S.off4 base edges
  const mid = w * 0.7, base = Math.min(h * 0.5 + 100, h - 28), pw = Math.min(w * 0.2, 150, (base - 10) / 2), ph = pw * H; /* one scale for both directions */ slicesPushed(k, H, S.off4).forEach(q => { const ya = base - ph * q.y1 / H, yb = base - ph * q.y0 / H, x = mid + (q.mid - q.side / 2) * pw; ctx.fillStyle = 'rgba(103,215,249,0.3)'; ctx.fillRect(x, ya, q.side * pw, yb - ya); if (k <= 25) { ctx.strokeStyle = 'rgba(103,215,249,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x, ya, q.side * pw, yb - ya); } });
  poly(ctx, [[mid - pw / 2, base], [mid + pw / 2, base], [mid + S.off4 * pw, base - ph]], null, COL.orange, 2); text(ctx, t('pyrLab'), mid + pw / 2, base + 18, { align: 'center', size: 11, color: COL.muted });
  const est = sliceVol(k, H), exact = H / 3; $('k4v').textContent = k; $('H4v').textContent = H; $('ro4').textContent = t('s4ro', { k, H, est: f3(est), exact: f3(exact), err: Math.abs(est - exact) < 0.001 ? t('s4small') : f3(Math.abs(est - exact)), box: f2(H), ratio: f3(est / H) }); }
function render4b() { const { ctx, w, h } = setup($('cv4b')), sc = Math.min(w * 0.38, h * 0.4), cols = [['rgba(103,215,249,0.4)', COL.cyan], ['rgba(246,164,91,0.4)', COL.orange], ['rgba(116,223,170,0.4)', COL.green]], faces = [], labels = [];
  PYR3.bases.forEach((base, k) => { const V = [...base, PYR3.apex].map(i => { const p = CUBE_V[i].slice(); p[k] -= S.pull4 * 0.55; const q = rot(p, -0.7, 0.5); return [w / 2 + q[0] * sc, h * 0.47 - q[1] * sc, q[2]]; }); [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]].forEach(f => faces.push({ pts: f.map(i => V[i]), z: f.reduce((s, i) => s + V[i][2], 0) / f.length, col: cols[k] })); labels.push([0, 1].map(d => V.reduce((s, p) => s + p[d], 0) / 5)); });
  ctx.lineJoin = 'round'; faces.sort((a, b) => a.z - b.z).forEach(({ pts, col }) => { ctx.fillStyle = col[0]; ctx.strokeStyle = col[1]; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.stroke(); }); labels.forEach(p => text(ctx, '1/3', p[0], p[1] + 5, { align: 'center', size: 15, bold: true, color: COL.ink }));
  const vs = PYR3.bases.map((_, i) => pyr3Vol(i)); $('ro4b').textContent = t('s4bro', { v: f3(vs[0]), sum: f3(vs.reduce((s, v) => s + v, 0)) }); }
/* ---------- drawing of the labs restored on 2026-12-24 ---------- */
const PAINT = [[96, 112, 132], [116, 223, 170], [103, 215, 249], [246, 164, 91]]; // 0, 1, 2, 3 painted faces
function poly(ctx, P, fill, stroke, lw) { ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.lineJoin = 'round'; ctx.stroke(); } }
function render1b() {
  const { ctx, w, h } = setup($('cv1b')), n = S.n1b, gap = 1 + S.gap1b * 0.9, yaw = 0.6, pitch = 0.5, sc = Math.min(w, h) / (n * gap * 1.85), half = (n - 1) / 2;
  const P = p => { const q = rot(p, yaw, pitch); return [w / 2 + q[0] * sc, h / 2 - q[1] * sc, q[2]]; }, sides = [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]].filter(([a, s]) => { const v = [0, 0, 0]; v[a] = s; return rot(v, yaw, pitch)[2] > 1e-9; }), cubes = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const c = [i, j, k].map(v => (v - half) * gap); cubes.push({ c, col: PAINT[paintedFaces(n, i, j, k)], z: P(c)[2] }); }
  cubes.sort((a, b) => a.z - b.z).forEach(({ c, col }) => sides.forEach(([a, s]) => { const [b, d] = [0, 1, 2].filter(i => i !== a), dim = a === 1 ? 1 : a === 0 ? 0.68 : 0.84; poly(ctx, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => { const p = c.slice(); p[a] += s / 2; p[b] += x / 2; p[d] += y / 2; return P(p); }), `rgb(${col.map(v => Math.round(v * dim))})`, '#0d1520', 1); }));
  const c = painted(n); $('ro1b').textContent = t('s1bro', { n, all: n ** 3, c3: c[3], c2: c[2], c1: c[1], c0: c[0], S: 6 * n * n, share: f1(100 * c[0] / n ** 3) });
}
// Right part of the step 2 picture: the section face-on, and its area at every position.
function sectionPanels(ctx, sec, n, A, B) {
  text(ctx, t('trueShape'), A.x, A.y - 8, { size: 12, mw: A.w }); ctx.strokeStyle = COL.grid; ctx.lineWidth = 1; ctx.strokeRect(A.x, A.y, A.w, A.h);
  if (sec.pts.length) { const [e1, e2] = planeAxes(n), s = Math.min(A.w, A.h) / 1.75, c = [0, 1, 2].map(i => sec.pts.reduce((q, p) => q + p[i], 0) / sec.pts.length); poly(ctx, sec.pts.map(p => { const d = p.map((v, i) => v - c[i]); return [A.x + A.w / 2 + dotv(d, e1) * s, A.y + A.h / 2 - dotv(d, e2) * s]; }), 'rgba(246,164,91,0.5)', COL.orange, 2.5); }
  text(ctx, t('areaCurve'), B.x, B.y - 8, { size: 12, mw: B.w }); const L = B.x + 26, W = B.w - 34, H = B.h - 18, X = v => L + v * W, Y = v => B.y + H - v / 1.5 * H;
  [0, 0.5, 1, 1.5].forEach(v => { line(ctx, L, Y(v), L + W, Y(v), COL.grid, 1); text(ctx, String(v), L - 6, Y(v) + 4, { size: 11, align: 'right' }); }); [0, 0.5, 1].forEach(v => text(ctx, String(v), X(v), B.y + B.h - 2, { size: 11, align: 'center' }));
  ctx.strokeStyle = COL.orange; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const a = sectionAt(n, i / 60).area; i ? ctx.lineTo(X(i / 60), Y(a)) : ctx.moveTo(X(0), Y(a)); } ctx.stroke(); dot(ctx, X(S.t2), Y(sec.area), 5.5, COL.ink);
}
function render5() {
  const { ctx, w, h } = setup($('cv5')), N = NETS.length, net = NETS[S.i5 % N], q = S.chk5 ? S.fold5 : 0, clash = q >= 1 ? foldClash(net.cells) : new Set();
  // seen from straight above while flat; the viewpoint sinks as the squares rise
  const yaw = -0.5 * q, pitch = Math.PI / 2 - 0.95 * q, F = foldNet(net.cells, q).map(P => P.map(([x, y, z]) => rot([x, z, y], yaw, pitch))), all = F.flat(), lo = [0, 1].map(d => Math.min(...all.map(p => p[d]))), hi = [0, 1].map(d => Math.max(...all.map(p => p[d])));
  const sc = Math.min((w - 30) / (hi[0] - lo[0]), (h - 30) / (hi[1] - lo[1]), Math.max(84, h * 0.3)), at = p => [w / 2 + (p[0] - (lo[0] + hi[0]) / 2) * sc, h / 2 - (p[1] - (lo[1] + hi[1]) / 2) * sc];
  F.map((P, i) => ({ P, i, z: P.reduce((s, p) => s + p[2], 0) / 4 })).sort((a, b) => a.z - b.z).forEach(({ P, i }) => { const [f, s] = clash.has(i) ? ['rgba(255,122,170,0.55)', '#ff7aaa'] : i === 0 ? ['rgba(246,164,91,0.5)', COL.orange] : ['rgba(103,215,249,0.32)', COL.cyan]; poly(ctx, P.map(at), f, s, 2); });
  ['yes5', 'no5'].forEach(id => { $(id).classList.toggle('active', S.pick5 === (id === 'yes5' ? 'y' : 'n')); $(id).disabled = S.chk5; }); $('chk5').disabled = S.chk5 || !S.pick5; $('fold5').disabled = !S.chk5; $('fold5').value = Math.round(q * 90); $('fold5v').textContent = Math.round(q * 90) + '°';
  const ok = S.pick5 === (net.ok ? 'y' : 'n'), score = { score: S.score5, tot: S.tot5 };
  $('ro5').textContent = !S.chk5 ? t('s5ro', { n: S.i5 % N + 1, N, ...score }) : t(ok ? 's5roOk' : 's5roNo', { why: t(net.ok ? 'whyYes' : 'whyNo'), ...score }) + (q < 1 ? ' ' + t('s5fold') : '');
}
function wire() {
  ['cube', 'pyr', 'prism', 'cut', 'frame'].forEach(k => $('s0_' + k).addEventListener('click', () => { S.id0 = k; render0(); })); slider('yaw0', v => { S.yaw0 = v / 57.3; render0(); }); slider('pitch0', v => { S.pitch0 = v / 57.3; render0(); });
  slider('l1', v => { S.l1 = v; render1(); }); slider('w1', v => { S.w1 = v; render1(); }); slider('h1', v => { S.h1 = v; render1(); }); slider('k1', v => { S.k1 = v; render1(); }); slider('n1b', v => { S.n1b = v; render1b(); }); slider('gap1b', v => { S.gap1b = v / 100; render1b(); });
  Object.keys(PRE).forEach(k => $('n2_' + k).addEventListener('click', () => { S.norm2 = PRE[k]; render2(); })); slider('t2', v => { S.t2 = v / 100; render2(); }); slider('yaw2', v => { S.yaw2 = v / 57.3; render2(); });
  slider('nx3', v => { S.nx3 = v; render3(); }); slider('ny3', v => { S.ny3 = v; render3(); }); slider('t3', v => { S.t3 = v / 100; render3(); }); $('rs3').addEventListener('click', () => { S.found3 = {}; render3(); });
  slider('k4', v => { S.k4 = v; render4(); }); slider('H4', v => { S.H4 = v; render4(); }); slider('off4', v => { S.off4 = v; render4(); }); $('fold5').addEventListener('input', () => { if (S.chk5) { S.fold5 = +$('fold5').value / 90; render5(); } }); slider('pull4', v => { S.pull4 = v / 100; render4b(); }); ['yes5', 'no5'].forEach(id => $(id).addEventListener('click', () => { S.pick5 = id === 'yes5' ? 'y' : 'n'; render5(); })); $('chk5').addEventListener('click', () => { if (!S.pick5 || S.chk5) return; S.chk5 = true; S.fold5 = 0; S.tot5++; if (S.pick5 === (NETS[S.i5 % NETS.length].ok ? 'y' : 'n')) S.score5++; render5(); }); $('nx5').addEventListener('click', () => { S.i5++; S.pick5 = ''; S.chk5 = false; render5(); }); $('rs5').addEventListener('click', () => { S.i5 = 0; S.pick5 = ''; S.chk5 = false; S.score5 = 0; S.tot5 = 0; render5(); });
}

const RENDERS = [typeof render0 === 'function' && render0, typeof render1 === 'function' && render1, render1b, typeof render2 === 'function' && render2, typeof render3 === 'function' && render3, typeof render4 === 'function' && render4, typeof render4b === 'function' && render4b, typeof render5 === 'function' && render5].filter(Boolean);
function renderAll() { RENDERS.forEach(f => f()); }
function boot() {
  initLang();
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  wire();
  window.addEventListener('langchange', renderAll);
  let raf = 0; window.addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(renderAll); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && typeof onHide === 'function') onHide(); });
  const links = [...document.querySelectorAll('.step-nav a')], steps = [...document.querySelectorAll('.step')];
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60%' }); steps.forEach(s => io.observe(s)); }
  renderAll();
}
if (typeof document !== 'undefined' && document.getElementById('ro0')) boot();
if (typeof module !== 'undefined') module.exports = { SOLIDS, counts, rot, section, planeRange, sliceVol, PYR3, pyr3Vol, foldsToCube, foldNet, foldClash, painted, paintedFaces, planeAxes, sectionAt, slicesPushed, NETS, CUBE_V, CUBE_E };
