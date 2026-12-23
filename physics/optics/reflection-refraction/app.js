'use strict';
const $ = id => document.getElementById(id);
const cyan = '#6ee7ff', orange = '#ffb454', pink = '#ff7a93', green = '#7ee2a8', muted = '#9aa7b8';

/* PURE-BEGIN */
const N_AIR = 1, N_WATER = 1.33;
const RAD = Math.PI / 180, DEG = 180 / Math.PI;
function vLen(x, y) { return Math.hypot(x, y); }
function vUnit(x, y) { const l = vLen(x, y) || 1; return [x / l, y / l]; }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
// 反射：d 为入射方向（单位向量），n 为指向入射侧的表面法线（单位向量）
function reflectVec(dx, dy, nx, ny) {
  const d = dx * nx + dy * ny;
  return vUnit(dx - 2 * d * nx, dy - 2 * d * ny);
}
// 折射（向量式斯涅尔）：n 指向入射侧；返回折射方向单位向量，全反射返回 null
function refractVec(dx, dy, nx, ny, n1, n2) {
  const u = vUnit(dx, dy);
  const cos1 = -(u[0] * nx + u[1] * ny);
  const eta = n1 / n2;
  const sin2sq = eta * eta * (1 - cos1 * cos1);
  if (sin2sq > 1 + 8 * Number.EPSILON * Math.max(1, sin2sq)) return null;
  const cos2 = Math.sqrt(Math.max(0, 1 - sin2sq));
  const k = eta * cos1 - cos2;
  return vUnit(eta * u[0] + k * nx, eta * u[1] + k * ny);
}
// 标量斯涅尔：thetaDeg 为入射角（从法线量），返回 {tir, theta}
function snellDeg(n1, n2, thetaDeg) {
  const invalid = {tir:false, theta:null, mode:'invalid', s:null};
  if (![n1,n2,thetaDeg].every(Number.isFinite) || n1<=0 || n2<=0 || Math.abs(thetaDeg)>90) return invalid;
  const mag = Math.abs(thetaDeg), s = (n1 / n2) * Math.sin(mag * RAD);
  if (!Number.isFinite(s)) return invalid;
  const critical = criticalDeg(n1,n2);
  if (critical !== null && mag > critical) return {tir:true,theta:null,mode:'tir',s};
  const mode = critical !== null && mag === critical ? 'critical' : 'refract';
  const theta = mode === 'critical' ? 90 : Math.asin(clamp(s,0,1)) * DEG;
  return {tir:false,theta:(thetaDeg<0?-1:1)*theta,mode,s};
}
function criticalDeg(nFrom, nTo) {
  return Number.isFinite(nFrom)&&Number.isFinite(nTo)&&nFrom>nTo&&nTo>0 ? Math.asin(nTo/nFrom)*DEG : null;
}
const CRIT = criticalDeg(N_WATER, N_AIR);
// 一位小数口径全页统一
function fmtDeg(v) { return (Math.round(v * 10) / 10).toFixed(1) + '°'; }
function fmtNum(v) { return (Math.round(v * 10) / 10).toFixed(1); }
// 线段方向与法线的夹角（度）：seg 为从交点出发的向量，n 为该侧法线
function segAngle(sx, sy, nx, ny) {
  const u = vUnit(sx, sy);
  return Math.acos(clamp(u[0] * nx + u[1] * ny, -1, 1)) * DEG;
}
// ---- 第 0 步（反射）：镜面 y=255，交点 O0 ----
const O0 = [240, 255], R0 = 190;
function trace0(thetaDeg) {
  const th = thetaDeg * RAD;
  const S = [O0[0] + R0 * Math.sin(th), O0[1] - R0 * Math.cos(th)];
  const d = vUnit(O0[0] - S[0], O0[1] - S[1]);
  const r = reflectVec(d[0], d[1], 0, -1);
  return {
    S: S, O: O0, incDir: d, reflDir: r,
    reflEnd: [O0[0] + R0 * r[0], O0[1] + R0 * r[1]],
    thetaI: segAngle(S[0] - O0[0], S[1] - O0[1], 0, -1),
    thetaR: segAngle(r[0], r[1], 0, -1)
  };
}
// ---- step 1 (diffuse reflection): a rough surface is a row of small flat pieces, each with its own normal ----
// World units, y up; ported from the retired edition (variants/claude-code/reflection-refraction/model.js at a1ba43d2c).
const ROUGH = { pieces: 14, width: 14, top: 6, slope: 0.18, rays: 9 };
function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function roughSurface(r) { const q = seeded(3), p = []; for (let i = 0; i <= ROUGH.pieces; i++) p.push([i * ROUGH.width / ROUGH.pieces, r * ROUGH.slope * (2 * q() - 1)]); return p; }
function raySegT(px, py, dx, dy, ax, ay, bx, by) {
  const ex = bx - ax, ey = by - ay, den = dx * ey - dy * ex;
  if (Math.abs(den) < 1e-12) return null;
  const t = ((ax - px) * ey - (ay - py) * ex) / den, u = ((ax - px) * dy - (ay - py) * dx) / den;
  return (t > 1e-9 && u >= 0 && u <= 1) ? t : null;
}
function traceRough(thetaDeg, x0, r) {
  const P = roughSurface(r), th = thetaDeg * RAD;
  let p = [x0 - ROUGH.top * Math.tan(th), ROUGH.top], d = [Math.sin(th), -Math.cos(th)];
  const pts = [p], hits = [];
  for (let k = 0; k < 4; k++) {
    let best = null;
    for (let i = 0; i < P.length - 1; i++) { const t = raySegT(p[0], p[1], d[0], d[1], ...P[i], ...P[i + 1]); if (t !== null && (!best || t < best.t)) best = { t, i }; }
    if (!best) break;
    const a = P[best.i], b = P[best.i + 1], n = vUnit(a[1] - b[1], b[0] - a[0]), out = reflectVec(d[0], d[1], n[0], n[1]);
    p = [p[0] + best.t * d[0], p[1] + best.t * d[1]];
    hits.push({ p, n, inc: segAngle(-d[0], -d[1], n[0], n[1]), ref: segAngle(out[0], out[1], n[0], n[1]) }); pts.push(p); d = out;
  }
  const t = d[1] > 1e-9 ? (ROUGH.top - p[1]) / d[1] : 40; pts.push([p[0] + t * d[0], p[1] + t * d[1]]);
  return { pts, hits, out: Math.atan2(d[0], d[1]) * DEG };
}
function roughBeam(thetaDeg, r) {
  const rays = []; for (let i = 0; i < ROUGH.rays; i++) rays.push(traceRough(thetaDeg, 2.2 + i * (ROUGH.width - 4.4) / (ROUGH.rays - 1), r));
  const o = rays.map(q => q.out), min = Math.min(...o), max = Math.max(...o);
  return { rays, min, max, spread: max - min };
}
// ---- step 5 (light in a glass rod): diameter 1, length ROD_LEN; light enters the centre of the flat left end from air ----
const N_GLASS = 1.5, N_COAT = 1.46, ROD_LEN = 8;
function rod(entryDeg, nOut) {
  const inside = snellDeg(N_AIR, N_GLASS, entryDeg).theta, wall = 90 - inside, crit = criticalDeg(N_GLASS, nOut), kept = wall > crit;
  const slope = Math.tan(inside * RAD), pts = [[0, 0]]; let x = 0, y = 0, dir = 1, bounces = 0, escape = null;
  for (;;) {
    const dx = slope < 1e-12 ? Infinity : (0.5 - dir * y) / slope;
    if (x + dx >= ROD_LEN) { pts.push([ROD_LEN, y + dir * slope * (ROD_LEN - x)]); break; }
    x += dx; y = dir / 2; pts.push([x, y]);
    if (!kept) { escape = { x, y, theta: snellDeg(N_GLASS, nOut, wall).theta }; break; }
    bounces++; dir = -dir;
  }
  const na = Math.sqrt(N_GLASS * N_GLASS - nOut * nOut);
  return { inside, wall, crit, kept, bounces, escape, pts, limit: na >= 1 ? 90 : Math.asin(na) * DEG };
}
// ---- 第 2 步（空气→水）：界面 y=165 ----
const O2 = [240, 165], R2 = 140;
function trace2(thetaDeg, n2 = N_WATER) {
  const th = thetaDeg * RAD;
  const S = [O2[0] + R2 * Math.sin(th), O2[1] - R2 * Math.cos(th)];
  const d = vUnit(O2[0] - S[0], O2[1] - S[1]);
  const solution = snellDeg(N_AIR,n2,Math.abs(thetaDeg));
  const thetaR = solution.theta * RAD;
  const tv = [-Math.sign(thetaDeg)*Math.sin(thetaR),Math.cos(thetaR)];
  return {
    S: S, O: O2, incDir: d, refrDir: tv,
    refrEnd: [O2[0] + 155 * tv[0], O2[1] + 155 * tv[1]],
    thetaI: segAngle(S[0] - O2[0], S[1] - O2[1], 0, -1),
    thetaR: solution.theta, snell: solution
  };
}
// ---- 第 3 步（水→空气）：界面 y=150 ----
const O3 = [240, 150], R3 = 140;
function trace3(thetaDeg) {
  const th = thetaDeg * RAD;
  const S = [O3[0] + R3 * Math.sin(th), O3[1] + R3 * Math.cos(th)];
  const d = vUnit(O3[0] - S[0], O3[1] - S[1]);
  const solution = snellDeg(N_WATER,N_AIR,Math.abs(thetaDeg));
  const mode = solution.mode, thetaR = solution.theta;
  const tv = solution.tir ? null : [-Math.sign(thetaDeg)*Math.sin(thetaR*RAD),-Math.cos(thetaR*RAD)];
  const refrEnd = tv ? [O3[0]+(mode==='critical'?175:155)*tv[0],O3[1]+(mode==='critical'?175:155)*tv[1]] : null;
  const rDir = reflectVec(d[0],d[1],0,1);
  return {
    S, O:O3, incDir:d, mode, refrDir:tv,thetaR,refrEnd,reflDir:rDir,
    reflEnd:[O3[0]+150*rDir[0],O3[1]+150*rDir[1]],
    thetaI:Math.abs(thetaDeg),snell:solution
  };
}
// ---- 第 4 步（鱼与虚像）：界面 y=125，真鱼 F4，1 格 = 40 单位 ----
const IFACE4 = 125, F4 = [170, 265], EYE_Y = 58, UNIT4 = 40;
function trace4(eyeX) {
  const E = [eyeX, EYE_Y], F = F4;
  function crossAt(px) {
    const P = [px, IFACE4];
    const d1 = vUnit(P[0] - F[0], P[1] - F[1]);
    const tv = refractVec(d1[0], d1[1], 0, 1, N_WATER, N_AIR);
    if (tv === null) return null;
    return { P: P, tv: tv, g: tv[0] * (E[1] - P[1]) - tv[1] * (E[0] - P[0]) };
  }
  let lo = null, hi = null, prev = null;
  for (let px = 60; px <= 420; px += 2) {
    const c = crossAt(px);
    if (!c) { prev = null; continue; }
    if (prev && ((prev.g < 0 && c.g >= 0) || (prev.g > 0 && c.g <= 0))) { lo = prev.px; hi = px; break; }
    prev = { px: px, g: c.g };
  }
  let sol = null;
  if (lo !== null) {
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      const cm = crossAt(mid), cl = crossAt(lo);
      if (!cm || !cl) break;
      if ((cl.g < 0 && cm.g >= 0) || (cl.g > 0 && cm.g <= 0)) hi = mid; else lo = mid;
    }
    sol = crossAt((lo + hi) / 2);
  }
  if (!sol) sol = crossAt(F[0]);
  const P = sol.P, tv = sol.tv;
  let A;
  if (Math.abs(tv[0]) < 1e-9) A = [F[0], IFACE4 + (F[1] - IFACE4) * N_AIR / N_WATER]; // 正上方看：近轴深度 = 真实深度 / n，与邻近眼位的极限连续
  else {
    const s = (F[0] - P[0]) / (-tv[0]);
    A = [F[0], P[1] - s * tv[1]];
  }
  const d1 = vUnit(P[0] - F[0], P[1] - F[1]);
  return {
    F: F, E: E, P: P, refrDir: tv,
    theta1: segAngle(d1[0], d1[1], 0, -1),
    theta2: segAngle(tv[0], tv[1], 0, -1),
    A: A,
    realDepth: (F[1] - IFACE4) / UNIT4,
    appDepth: (A[1] - IFACE4) / UNIT4,
    residual: Math.abs(sol.g)
  };
}
/* PURE-END */

const S = {
  s0: { theta: -35, side: -1 },
  s2: { theta: -40, side: -1 },
  s3: { theta: -30, side: -1 },
  s4: { eyeX: 300 },
  mat: N_WATER, rodOut: N_AIR,
  quiz: {
    q1: { picked: null, tries: 0, done: false },
    q2: { picked: null, tries: 0, done: false },
    q3: { picked: null, tries: 0, done: false }
  }
};
const QUIZ_ANSWER = { q1: 0, q2: 0, q3: 2 };
function ro(id, text) { $(id).textContent = text; }
function fitCanvas(cv) {
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  if (cv.dataset.cssH === undefined) cv.dataset.cssH = cv.getAttribute('height') || '330';
  cv.style.height = cv.dataset.cssH + 'px';
  const w = cv.clientWidth, h = Number(cv.dataset.cssH);
  const bw = Math.max(2, Math.round(w * dpr)), bh = Math.max(2, Math.round(h * dpr));
  if (cv.width !== bw) cv.width = bw;
  if (cv.height !== bh) cv.height = bh;
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); cv._w = w; cv._h = h; return ctx;
}
function scene(id, w, h) {
  const cv = $(id), ctx = fitCanvas(cv);
  ctx.clearRect(0, 0, cv._w, cv._h);
  const scale = Math.min(cv._w / w, cv._h / h);
  const ox = (cv._w - w * scale) / 2, oy = (cv._h - h * scale) / 2;
  ctx.save(); ctx.translate(ox, oy); ctx.scale(scale, scale);
  cv._view = { w: w, h: h, scale: scale, ox: ox, oy: oy };
  return ctx;
}
function line(ctx, a, b, color, width, dash) {
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
  ctx.strokeStyle = color; ctx.lineWidth = width || 2;
  if (dash) ctx.setLineDash(dash);
  ctx.stroke(); ctx.setLineDash([]);
}
function ray(ctx, a, b, color, width) {
  line(ctx, a, b, color, width || 2.5);
  const mx = a[0] + (b[0] - a[0]) * 0.58, my = a[1] + (b[1] - a[1]) * 0.58;
  const d = vUnit(b[0] - a[0], b[1] - a[1]);
  const p = [-d[1], d[0]];
  const s = 9;
  line(ctx, [mx, my], [mx - s * d[0] + s * 0.45 * p[0], my - s * d[1] + s * 0.45 * p[1]], color, width || 2.5);
  line(ctx, [mx, my], [mx - s * d[0] - s * 0.45 * p[0], my - s * d[1] - s * 0.45 * p[1]], color, width || 2.5);
}
function text(ctx, str, x, y, color, size, align) {
  ctx.font = (size || 13) + 'px system-ui,sans-serif';
  ctx.fillStyle = color || muted; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
function tag(ctx, str, x, y, color, size) {
  const s = size || 13;
  ctx.font = s + 'px system-ui,sans-serif';
  const w = ctx.measureText(str).width;
  ctx.fillStyle = 'rgba(13,17,23,.8)';
  ctx.fillRect(x - w / 2 - 4, y - s / 2 - 3, w + 8, s + 6);
  text(ctx, str, x, y, color, s);
}
function dot(ctx, p, color, r) {
  ctx.beginPath(); ctx.arc(p[0], p[1], r || 6, 0, 2 * Math.PI); ctx.fillStyle = color; ctx.fill();
}
function arcLabel(ctx, O, u, v, r, label, color) {
  const a1 = Math.atan2(u[1], u[0]);
  let d = Math.atan2(v[1], v[0]) - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  ctx.beginPath(); ctx.arc(O[0], O[1], r, a1, a1 + d, d < 0);
  ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.stroke();
  const m = a1 + d / 2;
  tag(ctx, label, O[0] + (r + 17) * Math.cos(m), O[1] + (r + 17) * Math.sin(m), color, 12.5);
}
function waterFill(ctx, y0, w, h) {
  ctx.fillStyle = 'rgba(103,215,249,.09)';
  ctx.fillRect(0, y0, w, h - y0);
  ctx.beginPath();
  for (let x = 0; x <= w; x += 8) {
    const y = y0 + Math.sin(x / 26) * 1.6;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(103,215,249,.55)'; ctx.lineWidth = 1.6; ctx.stroke();
}
function srcDot(ctx, p) {
  dot(ctx, p, '#fff2cc', 7);
  ctx.beginPath(); ctx.arc(p[0], p[1], 11, 0, 2 * Math.PI); ctx.strokeStyle = orange; ctx.lineWidth = 1.6; ctx.stroke();
}

/* ---------- 第 0 步：镜面反射 ---------- */
function render0() {
  const tr = trace0(S.s0.theta), ctx = scene('s0-canvas', 480, 330);
  // 镜面与镜下斜线
  line(ctx, [30, 255], [450, 255], '#c9d4e2', 3);
  for (let x = 40; x < 450; x += 18) line(ctx, [x, 255], [x - 8, 268], '#455568', 1.4);
  text(ctx, t('cMirror'), 428, 282, muted, 13);
  // 法线
  line(ctx, [240, 46], [240, 255], muted, 1.4, [6, 5]);
  text(ctx, t('cNormal'), 240, 32, muted, 13);
  // 光线：反射线先画（0° 时与入射线重合，入射线盖在上面、箭头方向相反仍可见）
  ray(ctx, tr.O, tr.reflEnd, orange, 2.5);
  ray(ctx, tr.S, tr.O, cyan, 2.5);
  arcLabel(ctx, tr.O, [0, -1], vUnit(tr.S[0] - tr.O[0], tr.S[1] - tr.O[1]), 44, fmtDeg(tr.thetaI), cyan);
  arcLabel(ctx, tr.O, [0, -1], tr.reflDir, 44, fmtDeg(tr.thetaR), orange);
  srcDot(ctx, tr.S);
  // names of the two rays, below the mirror on the side each ray is on
  { const left = tr.S[0] <= tr.O[0]; text(ctx, t('cIncident'), left ? 110 : 340, 304, cyan, 13); text(ctx, t('cReflected'), left ? 340 : 110, 304, orange, 13); }
  ctx.restore();
  ro('s0-ro', t('s0ro', { i: fmtDeg(tr.thetaI), r: fmtDeg(tr.thetaR) }) + (tr.thetaI < 0.05 ? ' ' + t('s0zero') : ''));
}
function setTheta0(deg) {
  S.s0.theta = clamp(deg, -80, 80);
  if (deg !== 0) S.s0.side = deg < 0 ? -1 : 1;
  $('s0-ang').value = Math.abs(Math.round(S.s0.theta));
  render0();
}
/* ---------- step 1: roughness ---------- */
// A canvas whose height follows its width; drawing in CSS pixels, so labels keep their size on a phone.
function board(id, heightOf) { const cv = $(id); cv.dataset.cssH = String(Math.round(heightOf(cv.clientWidth || 300))); const ctx = fitCanvas(cv); ctx.clearRect(0, 0, cv._w, cv._h); return { ctx, w: cv._w, h: cv._h }; }
const signed = v => fmtDeg(v).replace(/^-0\.0°$/, '0.0°').replace('-', '−');
function render1() {
  const r = Number($('s1-rgh').value), th = Number($('s1-ang').value), B = roughBeam(th, r), P = roughSurface(r);
  const { ctx, w, h } = board('s1-canvas', w => clamp(w * 0.5 + 8, 150, 340)), sc = Math.min(w / ROUGH.width, (h - 8) / (ROUGH.top + 0.9)), ox = (w - ROUGH.width * sc) / 2, oy = 4 + ROUGH.top * sc, at = p => [ox + p[0] * sc, oy - p[1] * sc];
  ctx.save(); ctx.beginPath(); ctx.rect(ox, 4, ROUGH.width * sc, h - 8); ctx.clip();
  ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(...at(p)) : ctx.moveTo(...at(p))); ctx.strokeStyle = '#c9d4e2'; ctx.lineWidth = 3; ctx.stroke(); ctx.lineTo(...at([ROUGH.width, -2])); ctx.lineTo(...at([0, -2])); ctx.fillStyle = '#243243'; ctx.fill();
  B.rays.forEach((q, i) => {
    const big = i === 4, a = q.pts.map(at); q.hits.forEach(k => line(ctx, at(k.p), at([k.p[0] + 0.9 * k.n[0], k.p[1] + 0.9 * k.n[1]]), '#e8edf4', 1.3, [4, 3]));
    line(ctx, a[0], a[1], cyan, big ? 3 : 1.5); for (let k = 2; k < a.length; k++) line(ctx, a[k - 1], a[k], orange, big ? 3 : 1.5);
  });
  ctx.restore();
  $('s1-rghv').textContent = r.toFixed(2); $('s1-angv').textContent = th + '°';
  const m = B.rays[4].hits[0];
  ro('s1-ro', B.spread < 0.05 ? t('s1roFlat', { a: signed(B.min) }) : t('s1ro', { a: signed(B.min), b: signed(B.max), s: fmtDeg(B.spread), i: fmtDeg(m.inc), r: fmtDeg(m.ref) }));
}
/* ---------- angle graphs under steps 2 and 3, driven by the same sliders as the ray diagrams ---------- */
const violet = '#b79cff';
function graph(id) {
  const { ctx, w, h } = board(id, w => clamp(w * 0.45, 210, 300)), L = 40, T = 26, Rr = w - 14, B = h - 40, X = v => L + v / 90 * (Rr - L), Y = v => B - v / 90 * (B - T);
  for (const v of [0, 30, 60, 90]) { line(ctx, [X(v), T], [X(v), B], '#2b3547', 1); line(ctx, [L, Y(v)], [Rr, Y(v)], '#2b3547', 1); text(ctx, v + '°', X(v), B + 12, muted, 11); if (v) text(ctx, v + '°', L - 18, Y(v), muted, 11); }
  text(ctx, t('gOut'), L, 11, muted, 12, 'left'); text(ctx, t('gIn'), Rr, h - 9, muted, 12, 'right');
  line(ctx, [X(0), Y(0)], [X(90), Y(90)], muted, 1.2, [5, 5]);
  const curve = (n1, n2, top, col, lw) => { ctx.beginPath(); for (let i = 0; i <= 180; i++) { const a = top * i / 180, q = snellDeg(n1, n2, a).theta; i ? ctx.lineTo(X(a), Y(q)) : ctx.moveTo(X(a), Y(q)); } ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); };
  return { ctx, X, Y, T, B, Rr, curve };
}
function graph2(tr) {
  const g = graph('s2-graph'), glass = S.mat === N_GLASS; g.curve(N_AIR, N_WATER, 90, cyan, glass ? 1.4 : 3); g.curve(N_AIR, N_GLASS, 90, violet, glass ? 3 : 1.4);
  text(g.ctx, t('gStraight'), g.X(50) - 8, g.Y(60), muted, 12, 'right'); text(g.ctx, t('cWater'), g.X(80), g.Y(snellDeg(1, N_WATER, 80).theta) - 14, cyan, 12.5); text(g.ctx, t('cGlass'), g.X(80), g.Y(snellDeg(1, N_GLASS, 80).theta) + 15, violet, 12.5);
  dot(g.ctx, [g.X(tr.thetaI), g.Y(tr.thetaR)], '#fff2cc', 6);
}
function graph3(tr) {
  const g = graph('s3-graph'); g.ctx.fillStyle = 'rgba(255,122,147,.13)'; g.ctx.fillRect(g.X(CRIT), g.T, g.Rr - g.X(CRIT), g.B - g.T); line(g.ctx, [g.X(CRIT), g.T], [g.X(CRIT), g.B], pink, 1.3, [4, 4]); g.curve(N_WATER, N_AIR, CRIT, green, 3);
  text(g.ctx, t('cTIRs'), (g.X(CRIT) + g.Rr) / 2, g.Y(12), pink, 12.5); text(g.ctx, t('gStraight'), g.X(CRIT) - 7, g.Y(16), muted, 12, 'right');
  if (tr.thetaR === null) line(g.ctx, [g.X(tr.thetaI), g.T], [g.X(tr.thetaI), g.B], '#fff2cc', 2); else dot(g.ctx, [g.X(tr.thetaI), g.Y(tr.thetaR)], '#fff2cc', 6);
}
/* ---------- 第 2 步：空气→水折射 ---------- */
function render2() {
  const tr = trace2(S.s2.theta, S.mat), ctx = scene('s2-canvas', 480, 330), glass = S.mat === N_GLASS;
  if (glass) { ctx.fillStyle = 'rgba(183,156,255,.14)'; ctx.fillRect(0, 165, 480, 165); line(ctx, [0, 165], [480, 165], violet, 1.6); } else waterFill(ctx, 165, 480, 330);
  text(ctx, t('cAir'), 34, 26, muted, 13.5);
  text(ctx, t(glass ? 'cGlass' : 'cWater'), 34, 196, glass ? violet : cyan, 13.5);
  line(ctx, [240, 26], [240, 306], muted, 1.4, [6, 5]);
  text(ctx, t('cNormal'), 240, 14, muted, 12.5);
  ray(ctx, tr.S, tr.O, cyan, 2.5);
  ray(ctx, tr.O, tr.refrEnd, green, 2.5);
  arcLabel(ctx, tr.O, [0, -1], vUnit(tr.S[0] - tr.O[0], tr.S[1] - tr.O[1]), 42, fmtDeg(tr.thetaI), cyan);
  arcLabel(ctx, tr.O, [0, 1], tr.refrDir, 42, '≈' + fmtDeg(tr.thetaR), green);
  srcDot(ctx, tr.S);
  dot(ctx, tr.O, '#e8edf4', 3.5);
  ctx.restore();
  const bend = tr.thetaI - tr.thetaR;
  ro('s2-ro', t('s2ro', { i: fmtDeg(tr.thetaI), r: fmtDeg(tr.thetaR), d: fmtDeg(bend) }));
  ro('s2-ro2', tr.thetaI < 0.05 ? t('s2zero', { n: S.mat.toFixed(2) }) : t('s2ro2', { a: Math.sin(tr.thetaI * RAD).toFixed(4), b: Math.sin(tr.thetaR * RAD).toFixed(4), n: S.mat.toFixed(2) }));
  [['s2-water', false], ['s2-glass', true]].forEach(([id, g]) => { $(id).classList.toggle('active', glass === g); $(id).setAttribute('aria-pressed', String(glass === g)); });
  graph2(tr); renderSnell('s2-snell',N_AIR,S.mat,tr);
}
function setTheta2(deg) {
  S.s2.theta = clamp(deg, -80, 80);
  if (deg !== 0) S.s2.side = deg < 0 ? -1 : 1;
  $('s2-ang').value = Math.abs(Math.round(S.s2.theta));
  render2();
  queueOpticsReading();
}
/* ---------- 第 3 步：水→空气与全反射 ---------- */
function render3() {
  const tr = trace3(S.s3.theta), ctx = scene('s3-canvas', 480, 330);
  waterFill(ctx, 150, 480, 330);
  text(ctx, t('cAir'), 34, 26, muted, 13.5);
  text(ctx, t('cWater'), 34, 182, cyan, 13.5);
  line(ctx, [240, 22], [240, 300], muted, 1.4, [6, 5]);
  text(ctx, t('cNormal'), 240, 12, muted, 12.5);
  ray(ctx, tr.S, tr.O, cyan, 2.5);
  if (tr.mode !== 'tir') {
    // 部分反射：光到界面总有一部分按反射定律弹回水里（淡橙线常在，方向由 PURE 的 reflectVec 对入射方向实算）；
    // 进入全反射时折射部分消失，这条线在下方 TIR 分支转为加粗点亮——过渡连续（评审 S3）
    const rd = reflectVec(tr.incDir[0], tr.incDir[1], 0, 1);
    ray(ctx, tr.O, [tr.O[0] + 150 * rd[0], tr.O[1] + 150 * rd[1]], 'rgba(255,180,84,.35)', 2);
  }
  if (tr.mode === 'refract') {
    ray(ctx, tr.O, tr.refrEnd, green, 2.5);
    arcLabel(ctx, tr.O, [0, -1], tr.refrDir, 42, '≈' + fmtDeg(tr.thetaR), green);
  } else if (tr.mode === 'critical') {
    ray(ctx, tr.O, tr.refrEnd, green, 3);
    tag(ctx, '≈90.0°', (tr.O[0] + tr.refrEnd[0]) / 2, tr.O[1] - 16, green, 12.5);
  } else {
    // 全反射：折射线缺席（本帧根本不画），反射线加粗点亮
    ctx.save();
    ctx.shadowColor = orange; ctx.shadowBlur = 14;
    ray(ctx, tr.O, tr.reflEnd, orange, 4);
    ctx.restore();
    tag(ctx, t('cTIR'), (tr.O[0] + tr.reflEnd[0]) / 2, (tr.O[1] + tr.reflEnd[1]) / 2 + (tr.thetaI > 58 ? 26 : -14), orange, 14);
  }
  arcLabel(ctx, tr.O, [0, 1], vUnit(tr.S[0] - tr.O[0], tr.S[1] - tr.O[1]), 42, fmtDeg(tr.thetaI), cyan);
  srcDot(ctx, tr.S);
  dot(ctx, tr.O, '#e8edf4', 3.5);
  ctx.restore();
  $('s3-pcrit').textContent = t('s3pCrit', { crit: fmtDeg(CRIT) });
  graph3(tr); renderSnell('s3-snell',N_WATER,N_AIR,tr);
  const roEl = $('s3-ro');
  if (tr.mode === 'refract') {
    roEl.classList.remove('alert');
    ro('s3-ro', tr.thetaI===0 ? t('s3zero') : t('s3roRefr', { i: fmtDeg(tr.thetaI), r: fmtDeg(tr.thetaR) }));
    ro('s3-ro2', t('s3ro2', { crit: fmtDeg(CRIT) }));
  } else if (tr.mode === 'critical') {
    roEl.classList.remove('alert');
    ro('s3-ro', t('s3roCrit', { i: fmtDeg(tr.thetaI), crit: fmtDeg(CRIT) }));
    ro('s3-ro2', t('s3rounding',{detail:CRIT.toFixed(8)+'°'}));
  } else {
    roEl.classList.add('alert');
    ro('s3-ro', t('s3roTIR', { i: fmtDeg(tr.thetaI), crit: fmtDeg(CRIT) }));
    ro('s3-ro2', t('s3rounding',{detail:CRIT.toFixed(8)+'°'}));
  }
}
function setTheta3(deg) {
  S.s3.theta = clamp(deg, -80, 80);
  if (deg !== 0) S.s3.side = deg < 0 ? -1 : 1;
  $('s3-ang').value = Math.abs(S.s3.theta);
  render3();
  queueOpticsReading();
}
function renderSnell(id,n1,n2,tr) {
  const s=tr.snell.s;
  const values={n1:n1.toFixed(2),n2:n2.toFixed(2),i:fmtDeg(tr.thetaI),s:s.toFixed(6),out:tr.thetaR===null?'—':fmtDeg(tr.thetaR)};
  ro(id,t(tr.mode==='tir'?'snellNone':tr.mode==='critical'?'snellCritical':'snellValue',values));
}
let opticsReadingTimer=null;
function queueOpticsReading(){clearTimeout(opticsReadingTimer);opticsReadingTimer=setTimeout(saveOpticsReading,180);}
function validOpticsReading(v){return !!v&&typeof v==='object'&&!Array.isArray(v)&&v.version===1&&v.lesson==='reflection-refraction'&&['s2','s3'].every(k=>v[k]&&typeof v[k]==='object'&&!Array.isArray(v[k])&&Number.isFinite(v[k].theta)&&Math.abs(v[k].theta)<=80&&[-1,1].includes(v[k].side)&&(v[k].theta===0||Math.sign(v[k].theta)===v[k].side));}
function saveOpticsReading(){
  clearTimeout(opticsReadingTimer);opticsReadingTimer=null;
  try{const prior=history.state;history.replaceState({...((prior&&typeof prior==='object'&&!Array.isArray(prior))?prior:{}),knowledgeGeometryReading:{version:1,lesson:'reflection-refraction',s2:{...S.s2},s3:{...S.s3}}},'');}catch(_){}
}
function restoreOpticsReading(){try{const v=history.state&&history.state.knowledgeGeometryReading;if(validOpticsReading(v))for(const k of ['s2','s3'])Object.assign(S[k],{theta:v[k].theta,side:v[k].side});}catch(_){}}
function syncOpticsControls(){for(const k of ['s0','s2','s3'])$(k+'-ang').value=Math.abs(S[k].theta);$('s4-eye').value=S.s4.eyeX;}
function revealSnell(){for(const id of ['snell-bridge','critical-proof'])if(location.hash==='#'+id)$(id).open=true;}
/* ---------- 第 4 步：鱼、虚像与自测 ---------- */
function drawFish(ctx, F, color, dash) {
  ctx.save();
  if (dash) ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.ellipse(F[0], F[1], 27, 11.5, 0, 0, 2 * Math.PI);
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(F[0] - 25, F[1]); ctx.lineTo(F[0] - 40, F[1] - 10); ctx.lineTo(F[0] - 40, F[1] + 10); ctx.closePath();
  ctx.stroke();
  ctx.setLineDash([]);
  if (!dash) dot(ctx, [F[0] + 16, F[1] - 3], color, 2.6);
  ctx.restore();
}
function render4() {
  const tr = trace4(S.s4.eyeX), ctx = scene('s4-canvas', 480, 330);
  waterFill(ctx, IFACE4, 480, 330);
  text(ctx, t('cAir'), 34, 26, muted, 13.5);
  text(ctx, t('cWater'), 34, 156, cyan, 13.5);
  // 同一竖直参考线：虚像落在这条线上
  line(ctx, [tr.F[0], IFACE4], [tr.F[0], tr.F[1]], '#455568', 1.2, [4, 5]);
  // 虚像的反向延长线（虚线）先画，光路盖在上面
  line(ctx, tr.P, tr.A, pink, 2, [7, 6]);
  ray(ctx, tr.F, tr.P, cyan, 2.5);
  ray(ctx, tr.P, tr.E, green, 2.5);
  drawFish(ctx, tr.A, pink, true);
  drawFish(ctx, tr.F, cyan, false);
  tag(ctx, t('cFishV'), tr.A[0] + 4, tr.A[1] - 22, pink, 12.5);
  tag(ctx, t('cFish'), tr.F[0] + 4, tr.F[1] + 24, cyan, 12.5);
  dot(ctx, tr.P, '#e8edf4', 3.5);
  // 眼睛
  ctx.beginPath(); ctx.ellipse(tr.E[0], tr.E[1], 13, 8.5, 0, 0, 2 * Math.PI);
  ctx.strokeStyle = '#e8edf4'; ctx.lineWidth = 2; ctx.stroke();
  dot(ctx, tr.E, orange, 4);
  text(ctx, t('cEye'), tr.E[0], tr.E[1] - 20, '#e8edf4', 13);
  ctx.restore();
  ro('s4-ro', t('s4ro', {
    real: fmtNum(tr.realDepth), app: fmtNum(tr.appDepth), diff: fmtNum(tr.realDepth - tr.appDepth)
  }));
}
/* ---------- step 5: light in a glass rod ---------- */
function renderRod() {
  const a = Number($('rod-ang').value), q = rod(a, S.rodOut), { ctx, w, h } = board('rod-canvas', w => 2.9 * (w - 12) / (ROD_LEN + 1.8) + 30), u = (w - 12) / (ROD_LEN + 1.8), ox = 6 + 1.8 * u, oy = 26 + (h - 26) / 2, at = p => [ox + p[0] * u, oy - p[1] * u], W = ROD_LEN * u;
  if (S.rodOut !== N_AIR) { ctx.fillStyle = S.rodOut === N_WATER ? 'rgba(103,215,249,.12)' : 'rgba(183,156,255,.2)'; ctx.fillRect(ox, 26, W, h - 30); }
  text(ctx, t(S.rodOut === N_AIR ? 'cAir' : S.rodOut === N_WATER ? 'cWater' : 'cCoat') + ', n = ' + S.rodOut.toFixed(2), ox + W, 12, S.rodOut === N_AIR ? muted : S.rodOut === N_WATER ? cyan : violet, 12.5, 'right');
  ctx.fillStyle = 'rgba(150,190,220,.25)'; ctx.fillRect(ox, oy - u / 2, W, u); ctx.strokeStyle = '#a9c6de'; ctx.lineWidth = 1.6; ctx.strokeRect(ox, oy - u / 2, W, u);
  line(ctx, at([-1.7, 0]), at([ROD_LEN, 0]), muted, 1, [4, 4]);
  ray(ctx, at([-1.6 * Math.cos(a * RAD), -1.6 * Math.sin(a * RAD)]), at([0, 0]), cyan, 2.5);
  q.pts.slice(1).forEach((p, i) => line(ctx, at(q.pts[i]), at(p), q.kept ? orange : cyan, 2.5));
  if (Math.abs(q.pts[1][1]) === 0.5) { const x = q.pts[1][0]; line(ctx, at([x, -0.1]), at([x, 1]), '#e8edf4', 1.3, [4, 3]); }
  if (q.escape) { const e = q.escape, o = e.theta * RAD; ray(ctx, at([e.x, e.y]), at([e.x + 1.1 * Math.sin(o), e.y + 1.1 * Math.cos(o)]), pink, 2.8); }
  $('rod-angv').textContent = a + '°'; [['rod-air', N_AIR], ['rod-water', N_WATER], ['rod-coat', N_COAT]].forEach(([id, n]) => { $(id).classList.toggle('active', S.rodOut === n); $(id).setAttribute('aria-pressed', String(S.rodOut === n)); });
  ro('rod-ro', !q.bounces && q.kept ? t('rodStraight') : t(q.kept ? 'rodKept' : 'rodLeak', { b: fmtDeg(q.inside), w: fmtDeg(q.wall), c: fmtDeg(q.crit), k: q.bounces }) + ' ' + (q.limit === 90 ? t('rodAll') : t('rodLimit', { v: fmtDeg(q.limit) })));
}
/* ---------- 自测 ---------- */
function renderQuiz() {
  ['q1', 'q2', 'q3'].forEach(q => {
    const st = S.quiz[q];
    for (let i = 0; i < 3; i++) {
      const b = $(q + '-o' + i);
      b.disabled = st.done;
      b.classList.toggle('active', st.done && i === QUIZ_ANSWER[q]);
      b.setAttribute('aria-pressed', String(st.picked === i));
    }
    let msg = '';
    if (st.done) msg = t('fbRight') + ' ' + t(q + 'why', { crit: fmtDeg(CRIT) });
    else if (st.picked !== null) msg = t('fbWrong');
    ro(q + '-ro', msg);
  });
  $('q3-title').textContent = t('q3t', { crit: fmtDeg(CRIT) });
  const done = ['q1', 'q2', 'q3'].filter(q => S.quiz[q].done).length;
  const first = ['q1', 'q2', 'q3'].filter(q => S.quiz[q].done && S.quiz[q].tries === 1).length;
  const anyTry = ['q1', 'q2', 'q3'].some(q => S.quiz[q].tries > 0);
  ro('q-score', anyTry ? t('score', { k: done, f: first }) : t('scoreIdle'));
}
function renderAll() {
  const sb = $('stageBadge');
  if (sb && window.KNOWLEDGE_STAGES) {
    const item = window.KNOWLEDGE_STAGES.find(x => x.id === 'junior');
    if (item) sb.textContent = item.name[getLang()];
  }
  render0(); render1(); render2(); render3(); render4(); renderRod(); renderQuiz();
}
/* ---------- 拖拽（画布坐标 → 逻辑坐标 → 角度/位置） ----------
   S1 硬化（无行为变更）：结束事件（pointerup/pointercancel/lostpointercapture）按 pointerId
   匹配才复位；pointermove 时若按钮已松开（e.buttons 为 0，说明 pointerup 丢失）立即清状态且
   绝不改值，作为三个结束事件全丢时的兜底；切语言/切步/窗口失焦统一清全部拖拽残留。
   S4 抓取容差：opts.grab 给出「按压点是否落在手柄附近」，不在手柄附近按下不起拖、不改值。 */
const dragResets = [];
function clearAllDrags() { dragResets.forEach(f => f()); }
function drag(id, fn, opts) {
  const cv = $(id);
  cv.classList.add('dragc');
  let pointer = null;
  dragResets.push(() => { pointer = null; });
  function toLogical(e) {
    const r = cv.getBoundingClientRect(), v = cv._view;
    if (!v) return null;
    return [(e.clientX - r.left - v.ox) / v.scale, (e.clientY - r.top - v.oy) / v.scale];
  }
  function apply(e) {
    const p = toLogical(e);
    if (p) fn(p[0], p[1]);
  }
  function release(e) {
    if (e && e.pointerId !== undefined && pointer !== null && e.pointerId !== pointer) return;
    pointer = null;
  }
  function move(e) {
    if (pointer === null || e.pointerId !== pointer) return;
    if (!e.buttons) { pointer = null; return; }
    apply(e);
  }
  cv.addEventListener('pointerdown', e => {
    if (pointer !== null) return;
    if (opts && opts.grab) {
      const p = toLogical(e);
      if (!p || !opts.grab(p[0], p[1])) return;
    }
    pointer = e.pointerId;
    try { cv.setPointerCapture(pointer); } catch (err) { /* 合成事件无活动指针时忽略 */ }
    apply(e);
  });
  cv.addEventListener('pointermove', move);
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);
  cv.addEventListener('lostpointercapture', release);
}
function bind() {
  $('s0-ang').addEventListener('input', e => setTheta0(S.s0.side * Number(e.target.value)));
  $('s0-p0').onclick = () => setTheta0(0);
  $('s0-p60').onclick = () => setTheta0(S.s0.side * 60);
  $('s0-reset').onclick = () => { S.s0.side = -1; setTheta0(-35); };
  drag('s0-canvas', (x, y) => {
    const dx = x - O0[0], dy = y - O0[1];
    if (dy < -18) setTheta0(clamp(Math.atan2(dx, -dy) * DEG, -80, 80));
  }, { grab: (x, y) => { const s = trace0(S.s0.theta).S; return Math.hypot(x - s[0], y - s[1]) <= 42; } });
  ['s1-rgh', 's1-ang'].forEach(id => $(id).addEventListener('input', render1));
  [['s2-water', N_WATER], ['s2-glass', N_GLASS]].forEach(([id, n]) => { $(id).onclick = () => { S.mat = n; render2(); }; });
  $('rod-ang').addEventListener('input', renderRod);
  [['rod-air', N_AIR], ['rod-water', N_WATER], ['rod-coat', N_COAT]].forEach(([id, n]) => { $(id).onclick = () => { S.rodOut = n; renderRod(); }; });
  $('s2-ang').addEventListener('input', e => setTheta2(S.s2.side * Number(e.target.value)));
  $('s2-p0').onclick = () => setTheta2(0);
  $('s2-reset').onclick = () => { S.s2.side = -1; S.mat = N_WATER; setTheta2(-40); };
  drag('s2-canvas', (x, y) => {
    const dx = x - O2[0], dy = y - O2[1];
    if (dy < -15) setTheta2(clamp(Math.atan2(dx, -dy) * DEG, -80, 80));
  }, { grab: (x, y) => { const s = trace2(S.s2.theta).S; return Math.hypot(x - s[0], y - s[1]) <= 42; } });
  $('s3-ang').addEventListener('input', e => setTheta3(S.s3.side * Number(e.target.value)));
  $('s3-ang').addEventListener('keydown',e=>{
    const direction={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];
    if(direction){e.preventDefault();setTheta3(S.s3.side*clamp(Math.abs(S.s3.theta)+direction*.1,0,80));}
  });
  $('s3-p30').onclick = () => setTheta3(S.s3.side * 30);
  $('s3-pcrit').onclick = () => setTheta3(S.s3.side * CRIT);
  $('s3-p60').onclick = () => setTheta3(S.s3.side * 60);
  $('s3-reset').onclick = () => { S.s3.side = -1; setTheta3(-30); };
  drag('s3-canvas', (x, y) => {
    const dx = x - O3[0], dy = y - O3[1];
    if (dy > 15) setTheta3(clamp(Math.atan2(dx, dy) * DEG, -80, 80));
  }, { grab: (x, y) => { const s = trace3(S.s3.theta).S; return Math.hypot(x - s[0], y - s[1]) <= 42; } });
  $('s4-eye').addEventListener('input', e => { S.s4.eyeX = Number(e.target.value); render4(); });
  drag('s4-canvas', x => {
    S.s4.eyeX = clamp(Math.round(x), 80, 400);
    $('s4-eye').value = S.s4.eyeX;
    render4();
  }, { grab: (x, y) => Math.hypot(x - S.s4.eyeX, y - EYE_Y) <= 42 });
  ['q1', 'q2', 'q3'].forEach(q => {
    for (let i = 0; i < 3; i++) {
      $(q + '-o' + i).onclick = () => {
        const st = S.quiz[q];
        if (st.done) return;
        st.tries++;
        st.picked = i;
        if (i === QUIZ_ANSWER[q]) st.done = true;
        renderQuiz();
      };
    }
  });
  const observer = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) document.querySelectorAll('.nav-step').forEach(a => {
      const active = a.dataset.nav === e.target.dataset.step;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
  }), { rootMargin: '-25% 0px -50% 0px' });
  document.querySelectorAll('.step').forEach(el => observer.observe(el));
  let queued = false;
  window.addEventListener('resize', () => {
    if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; renderAll(); }); }
  });
}
onLangRefresh(renderAll);
onLangRefresh(clearAllDrags);
window.addEventListener('blur', clearAllDrags);
document.querySelectorAll('.nav-step').forEach(a => a.addEventListener('click', clearAllDrags));
restoreOpticsReading();
bind();
syncOpticsControls();
revealSnell();
window.addEventListener('hashchange',revealSnell);
window.addEventListener('pagehide',saveOpticsReading);
window.addEventListener('pageshow',()=>requestAnimationFrame(()=>{syncOpticsControls();renderAll();}));
document.querySelectorAll('a[href]').forEach(a=>a.addEventListener('click',()=>{if(a.getAttribute('href').startsWith('../../../'))saveOpticsReading();}));
applyLang(getLang());
// 只读检查面：供数值自查/评审复算，界面仍是唯一改状态路径。
window.REFRACTION = {
  get state() { return JSON.parse(JSON.stringify(S)); },
  snellDeg: snellDeg, criticalDeg: criticalDeg, fmtDeg: fmtDeg,
  trace0: trace0, roughBeam: roughBeam, rod: rod, trace2: trace2, trace3: trace3, trace4: trace4,
  CRIT: CRIT
};
