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
function slider(id, fn) { const e = $(id); e.addEventListener('input', () => { fn(+e.value); const o = $(id + 'v'); if (o) o.textContent = e.value; }); }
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
const NETS = [{ cells: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], ok: true }, { cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], ok: true }, { cells: [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1]], ok: false }, { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], ok: false }, { cells: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], ok: true }, { cells: [[1, 0], [1, 1], [0, 1], [2, 1], [1, 2], [1, 3]], ok: true }, { cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [0, 1]], ok: false }];
const f1 = v => String(Math.round(v * 10) / 10), f2 = v => String(Math.round(v * 100) / 100), f3 = v => String(Math.round(v * 1000) / 1000);
const S = { id0: 'cube', yaw0: 35 / 57.3, pitch0: 30 / 57.3, l1: 3, w1: 2, h1: 2, k1: 1, norm2: [1, 1, 1], t2: 0.5, yaw2: 0.6, pitch2: 0.45, nx3: 0.5, ny3: 0.25, t3: 0.5, found3: {}, k4: 5, H4: 1, pull4: 0.6, i5: 0, pick5: '', chk5: false, score5: 0, tot5: 0 };
function view(ctx, w, h, solid, yaw, pitch, sec) { const sc = Math.min(w, h) * 0.42, cx = w / 2, cy = h / 2, P = p => { const q = rot(p, yaw, pitch); return [cx + q[0] * sc, cy - q[1] * sc, q[2]]; }, V = solid.v.map(P); const faces = solid.f.map(f => ({ f, z: f.reduce((s, i) => s + V[i][2], 0) / f.length })).sort((a, b) => a.z - b.z);
  faces.forEach(({ f }) => { ctx.fillStyle = 'rgba(103,215,249,0.13)'; ctx.beginPath(); f.forEach((i, k) => k ? ctx.lineTo(V[i][0], V[i][1]) : ctx.moveTo(V[i][0], V[i][1])); ctx.closePath(); ctx.fill(); }); solid.e.forEach(([a, b]) => line(ctx, V[a][0], V[a][1], V[b][0], V[b][1], COL.cyan, 2)); if (sec && sec.pts.length) { const S2 = sec.pts.map(P); ctx.fillStyle = 'rgba(246,164,91,0.5)'; ctx.strokeStyle = COL.orange; ctx.lineWidth = 3; ctx.beginPath(); S2.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.stroke(); S2.forEach(p => dot(ctx, p[0], p[1], 4, COL.orange)); } return { P }; }
function render0() { const { ctx, w, h } = setup($('cv0')), sol = SOLIDS[S.id0]; view(ctx, w, h, sol, S.yaw0, S.pitch0); ['cube', 'pyr', 'prism'].forEach(k => $('s0_' + k).classList.toggle('active', k === S.id0)); const c = counts(S.id0); $('yaw0v').textContent = Math.round(S.yaw0 * 57.3); $('pitch0v').textContent = Math.round(S.pitch0 * 57.3); text(ctx, 'V = ' + c.V + '   E = ' + c.E + '   F = ' + c.F, 12, 20, { size: 14, color: COL.orange, bold: true });
  $('ro0').textContent = t('s0ro', { name: t('n_' + S.id0), V: c.V, E: c.E, F: c.F, euler: c.V - c.E + c.F }); }
function render1() { const { ctx, w, h } = setup($('cv1')), k = S.k1, l = S.l1 * k, wd = S.w1 * k, hh = S.h1 * k, V = l * wd * hh, A = 2 * (l * wd + l * hh + wd * hh), V0 = S.l1 * S.w1 * S.h1, A0 = 2 * (S.l1 * S.w1 + S.l1 * S.h1 + S.w1 * S.h1), bx = { P: p => { const q = rot(p, 0.55, 0.4); return [w * 0.28 + q[0] * Math.min(w, h) * 0.075 * 1, h * 0.55 - q[1] * Math.min(w, h) * 0.075]; } };
  const sx = l / 2, sy = hh / 2, sz = wd / 2, vs = []; for (let i = 0; i < 8; i++) vs.push([((i & 1) - 0.5) * 2 * sx * 0.8, (((i >> 1) & 1) - 0.5) * 2 * sy * 0.8, (((i >> 2) & 1) - 0.5) * 2 * sz * 0.8]); const sc = Math.min(w * 0.4, h * 0.8) / (Math.max(S.l1, S.w1, S.h1) * 3.4); const P = p => { const q = rot(p, 0.55, 0.4); return [w * 0.27 + q[0] * sc, h * 0.52 - q[1] * sc]; }; CUBE_F.forEach(f => { ctx.fillStyle = 'rgba(103,215,249,0.12)'; ctx.beginPath(); f.forEach((i, kk) => { const p = P(vs[i]); kk ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); }); CUBE_E.forEach(([a, b]) => { const pa = P(vs[a]), pb = P(vs[b]); line(ctx, pa[0], pa[1], pb[0], pb[1], COL.cyan, 2); });
  const R = { x: w * 0.56, y: 28, w: w * 0.4, h: h - 70 }, mx = Math.max(V, A, V0 * 8, A0 * 4) * 1.05; const bars = [[A0, COL.violet, 'S'], [A, COL.orange, 'S′'], [V0, COL.cyan, 'V'], [V, COL.green, 'V′']]; bars.forEach(([v, col, lab], i) => { const bwid = R.w / 4 - 8, x = R.x + i * (R.w / 4) + 4, bh = v / mx * R.h; ctx.fillStyle = col; ctx.fillRect(x, R.y + R.h - bh, bwid, bh); text(ctx, f1(v), x + bwid / 2, R.y + R.h - bh - 5, { align: 'center', size: 10, color: col }); text(ctx, lab, x + bwid / 2, R.y + R.h + 14, { align: 'center', size: 12 }); });
  text(ctx, t('boxTitle', { l: S.l1, w: S.w1, h: S.h1 }), w * 0.27, 16, { align: 'center', size: 12, color: COL.muted }); $('l1v').textContent = S.l1; $('w1v').textContent = S.w1; $('h1v').textContent = S.h1; $('k1v').textContent = S.k1;
  $('ro1').textContent = t('s1ro', { l: S.l1, w: S.w1, h: S.h1, A0: A0, V0: V0, k, A: f1(A), V: f1(V), ra: f2(A / A0), rv: f2(V / V0), k2: f2(k * k), k3: f2(k * k * k) }); }
function render2() { const { ctx, w, h } = setup($('cv2')), n = S.norm2, rg = planeRange(n), d = rg[0] + S.t2 * (rg[1] - rg[0]), sec = section(n, d); view(ctx, w, h, SOLIDS.cube, S.yaw2, S.pitch2, sec); ['f', 'd', 'b'].forEach(k => $('n2_' + k).classList.toggle('active', JSON.stringify(PRE[k]) === JSON.stringify(n))); $('t2v').textContent = f2(S.t2);
  text(ctx, sec.sides ? t('sideName', { n: sec.sides, name: t('sh_' + sec.name) }) : t('noSec'), 12, 20, { size: 14, color: COL.orange, bold: true }); $('ro2').textContent = t('s2ro', { nx: n[0], ny: n[1], nz: n[2], pos: f2(S.t2), sides: sec.sides, name: t('sh_' + sec.name), area: f2(sec.area) }); }
const PRE = { f: [0, 0, 1], d: [1, 1, 0], b: [1, 1, 1] };
function render3() { const { ctx, w, h } = setup($('cv3')), n = [S.nx3, S.ny3, 1], rg = planeRange(n), d = rg[0] + S.t3 * (rg[1] - rg[0]), sec = section(n, d); view(ctx, w, h, SOLIDS.cube, 0.6, 0.45, sec); if (sec.sides >= 3 && S.t3 > 0.001 && S.t3 < 0.999) S.found3[sec.sides] = true; const got = [3, 4, 5, 6].filter(k => S.found3[k]).length;
  [3, 4, 5, 6].forEach((k, i) => { const gap = Math.min(78, (w - 16) / 4), x = 12 + i * gap; ctx.strokeStyle = S.found3[k] ? COL.green : COL.grid; ctx.lineWidth = 2; ctx.strokeRect(x, h - 38, gap - 8, 26); text(ctx, t('sidesK', { k }), x + (gap - 8) / 2, h - 20, { align: 'center', size: 12, color: S.found3[k] ? COL.green : COL.muted }); }); text(ctx, sec.sides ? t('sideName', { n: sec.sides, name: t('sh_' + sec.name) }) : t('noSec'), 12, 20, { size: 14, color: COL.orange, bold: true });
  $('nx3v').textContent = S.nx3; $('ny3v').textContent = S.ny3; $('t3v').textContent = f2(S.t3); $('ro3').textContent = t('s3ro', { nx: S.nx3, ny: S.ny3, pos: f2(S.t3), sides: sec.sides, name: t('sh_' + sec.name), got, tot: 4, list: [3, 4, 5, 6].filter(k => S.found3[k]).join(', ') || '—' }); }
function render4() { const { ctx, w, h } = setup($('cv4')), k = S.k4, H = S.H4, R = { x: 44, y: 22, w: w * 0.5, h: h - 62 }, X = a => R.x + a * R.w, Y = y => R.y + R.h - y / H * R.h; ctx.strokeStyle = COL.grid; ctx.strokeRect(R.x, R.y, R.w, R.h); text(ctx, t('areaAxis'), R.x, R.y - 6, { size: 11 }); text(ctx, t('heightAxis'), R.x - 4, R.y + 8, { align: 'right', size: 10 });
  for (let i = 0; i < k; i++) { const y0 = i * H / k, y1 = (i + 1) * H / k, ym = (y0 + y1) / 2, side = 1 - ym / H, a = side * side; ctx.fillStyle = 'rgba(103,215,249,0.55)'; ctx.fillRect(R.x, Y(y1) + 1, a * R.w, Y(y0) - Y(y1) - 2); } ctx.strokeStyle = COL.orange; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const y = H * i / 60, a = Math.pow(1 - y / H, 2); i ? ctx.lineTo(X(a), Y(y)) : ctx.moveTo(X(a), Y(y)); } ctx.stroke();
  const px = w * 0.62, base = Math.min(h * 0.5 + 70, h - 28), ph = Math.min(150, base - 8), pw = Math.min(w * 0.3, 150); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, base); ctx.lineTo(px + pw, base); ctx.lineTo(px + pw * 0.5, base - ph); ctx.closePath(); ctx.stroke(); for (let i = 1; i < k && i < 12; i++) { const f = i / k, yy = base - ph * f, half = pw * 0.5 * (1 - f); line(ctx, px + pw * 0.5 - half, yy, px + pw * 0.5 + half, yy, 'rgba(103,215,249,0.5)', 1); } text(ctx, t('pyrLab'), px + pw / 2, base + 18, { align: 'center', size: 11, color: COL.muted });
  const est = sliceVol(k, H), exact = H / 3; $('k4v').textContent = k; $('H4v').textContent = H; $('ro4').textContent = t('s4ro', { k, H, est: f3(est), exact: f3(exact), err: f3(Math.abs(est - exact)), box: f2(H), ratio: f3(est / H) }); }
function render4b() { const { ctx, w, h } = setup($('cv4b')), sc = Math.min(w * 0.38, h * 0.4), cols = [['rgba(103,215,249,0.4)', COL.cyan], ['rgba(246,164,91,0.4)', COL.orange], ['rgba(116,223,170,0.4)', COL.green]], faces = [], labels = [];
  PYR3.bases.forEach((base, k) => { const V = [...base, PYR3.apex].map(i => { const p = CUBE_V[i].slice(); p[k] -= S.pull4 * 0.55; const q = rot(p, -0.7, 0.5); return [w / 2 + q[0] * sc, h * 0.47 - q[1] * sc, q[2]]; }); [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]].forEach(f => faces.push({ pts: f.map(i => V[i]), z: f.reduce((s, i) => s + V[i][2], 0) / f.length, col: cols[k] })); labels.push([0, 1].map(d => V.reduce((s, p) => s + p[d], 0) / 5)); });
  ctx.lineJoin = 'round'; faces.sort((a, b) => a.z - b.z).forEach(({ pts, col }) => { ctx.fillStyle = col[0]; ctx.strokeStyle = col[1]; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.stroke(); }); labels.forEach(p => text(ctx, '1/3', p[0], p[1] + 5, { align: 'center', size: 15, bold: true, color: COL.ink }));
  const vs = PYR3.bases.map((_, i) => pyr3Vol(i)); $('ro4b').textContent = t('s4bro', { v: f3(vs[0]), sum: f3(vs.reduce((s, v) => s + v, 0)) }); }
function render5() { const { ctx, w, h } = setup($('cv5')), net = NETS[S.i5 % NETS.length], cells = net.cells, cs = Math.min(46, (w - 20) / 6, (h - 30) / 4.5), ox = (w - cs * 4) / 2, oy = 14; cells.forEach(([x, y]) => { ctx.fillStyle = 'rgba(103,215,249,0.28)'; ctx.fillRect(ox + x * cs + 1, oy + y * cs + 1, cs - 2, cs - 2); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2; ctx.strokeRect(ox + x * cs + 1, oy + y * cs + 1, cs - 2, cs - 2); }); ['yes5', 'no5'].forEach(id => $(id).classList.toggle('active', S.pick5 === (id === 'yes5' ? 'y' : 'n')));
  const ok = S.pick5 === (net.ok ? 'y' : 'n'); $('ro5').textContent = !S.chk5 || !S.pick5 ? t('s5ro', { n: S.i5 % NETS.length + 1, score: S.score5, tot: S.tot5 }) : t(ok ? 's5roOk' : 's5roNo', { why: t(net.ok ? 'whyYes' : 'whyNo'), score: S.score5, tot: S.tot5 }); }
function wire() {
  ['cube', 'pyr', 'prism'].forEach(k => $('s0_' + k).addEventListener('click', () => { S.id0 = k; render0(); })); slider('yaw0', v => { S.yaw0 = v / 57.3; render0(); }); slider('pitch0', v => { S.pitch0 = v / 57.3; render0(); });
  slider('l1', v => { S.l1 = v; render1(); }); slider('w1', v => { S.w1 = v; render1(); }); slider('h1', v => { S.h1 = v; render1(); }); slider('k1', v => { S.k1 = v; render1(); });
  Object.keys(PRE).forEach(k => $('n2_' + k).addEventListener('click', () => { S.norm2 = PRE[k]; render2(); })); slider('t2', v => { S.t2 = v / 100; render2(); }); slider('yaw2', v => { S.yaw2 = v / 57.3; render2(); });
  slider('nx3', v => { S.nx3 = v; render3(); }); slider('ny3', v => { S.ny3 = v; render3(); }); slider('t3', v => { S.t3 = v / 100; render3(); }); $('rs3').addEventListener('click', () => { S.found3 = {}; render3(); });
  slider('k4', v => { S.k4 = v; render4(); }); slider('H4', v => { S.H4 = v; render4(); }); slider('pull4', v => { S.pull4 = v / 100; render4b(); }); ['yes5', 'no5'].forEach(id => $(id).addEventListener('click', () => { S.pick5 = id === 'yes5' ? 'y' : 'n'; S.chk5 = false; render5(); })); $('chk5').addEventListener('click', () => { if (!S.pick5) return; S.chk5 = true; S.tot5++; if (S.pick5 === (NETS[S.i5 % NETS.length].ok ? 'y' : 'n')) S.score5++; render5(); }); $('nx5').addEventListener('click', () => { S.i5++; S.pick5 = ''; S.chk5 = false; render5(); }); $('rs5').addEventListener('click', () => { S.i5 = 0; S.pick5 = ''; S.chk5 = false; S.score5 = 0; S.tot5 = 0; render5(); });
}

const RENDERS = [typeof render0 === 'function' && render0, typeof render1 === 'function' && render1, typeof render2 === 'function' && render2, typeof render3 === 'function' && render3, typeof render4 === 'function' && render4, typeof render4b === 'function' && render4b, typeof render5 === 'function' && render5].filter(Boolean);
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
if (typeof module !== 'undefined') module.exports = { SOLIDS, counts, rot, section, planeRange, sliceVol, PYR3, pyr3Vol, foldsToCube, NETS, CUBE_V, CUBE_E };
