'use strict';
/* What is dark matter: every model on the page. Pure functions; checked by tests/models.cjs. */
(() => {
const D = typeof module !== 'undefined' ? require('./data.js') : window.DarkData;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.'); };
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const gauss = U => Math.sqrt(-2 * Math.log(1 - U())) * Math.cos(2 * Math.PI * U());

/* constants */
const G_SI = 6.6743e-11, C_SI = 2.99792458e8, SUN = 1.98841e30, KPC = 3.0857e19;   // m, s, kg
const G = 4.30091e-6;                                                              // kpc (km/s)^2 per Sun
const PLANETS = [['mercury', 57.9], ['venus', 108.2], ['earth', 149.6], ['mars', 228.0], ['jupiter', 778.5], ['saturn', 1432.0], ['uranus', 2867.0], ['neptune', 4515.0]];
const weigh = (vKms, rM) => (vKms * 1e3) ** 2 * rM / G_SI;                          // kg inside a circular orbit
const orbitV = rGm => Math.sqrt(G_SI * SUN / (rGm * 1e9)) / 1e3;

/* ch2: visible matter plus a halo with a soft centre */
const HE = 1.33;                                                                   // hydrogen to all gas (own setting; the speeds in the table already contain it)
const bar2 = (p, ups) => p[3] * Math.abs(p[3]) + ups * p[4] * p[4];
const halo2 = (r, vinf, rc) => vinf * vinf * (1 - rc / r * Math.atan(r / rc));
const visible = (g, ups) => (ups * g.mstar1 + HE * g.mhi) * 1e9;
function curve(id, ups, vinf, rc) {
  const g = D.GAL[id], last = g.pts[g.pts.length - 1], rows = g.pts.map(p => { const b = Math.max(0, bar2(p, ups)); return { r: p[0], v: p[1], e: p[2], bar: Math.sqrt(b), all: Math.sqrt(b + halo2(p[0], vinf, rc)) }; });
  const inside = last[1] ** 2 * last[0] / G, vis = visible(g, ups);
  return { rows, inside, vis, ratio: inside / vis, miss: Math.sqrt(rows.reduce((s, q) => s + (q.all - q.v) ** 2, 0) / rows.length), end: rows[rows.length - 1] };
}
function fitHalo(id, ups) {
  let best = [1e9, 0, 1];
  const chi = (v, c) => D.GAL[id].pts.reduce((s, p) => { const m = Math.sqrt(Math.max(0, bar2(p, ups) + halo2(p[0], v, c))); return s + ((m - p[1]) / Math.max(p[2], 2)) ** 2; }, 0);
  for (let v = 0; v <= 200; v += 1) for (let c = 0.2; c <= 20; c += 0.2) { const x = chi(v, c); if (x < best[0]) best = [x, v, c]; }
  return { chi: best[0], vinf: best[1], rc: Math.round(best[2] * 10) / 10 };
}

/* ch3: a cluster of 240 galaxies as shells, with speeds that fit the full mass; then only a share f of that mass pulls */
const GM_ = 4.30091e-9;                                                            // Mpc (km/s)^2 per Sun
const CL = { a: 0.8, M: 1.4e15 / Math.pow(2.9 ** 2 / (2.9 ** 2 + 0.8 ** 2), 1.5), N: 240, GYR: 977.8, soft: 0.02 };
const zwicky = (M, Rcm) => Math.sqrt(0.6 * G_SI * M * SUN / (Rcm / 100)) / 1e3;      // his uniform sphere, km/s
function cluster(f, gyr = 10, seed = 3) {
  const U = rng(seed), N = CL.N, gm = GM_ * CL.M, r = [], vr = [], L = [], ang = [], tilt = [];
  for (let i = 0; i < N; i++) {
    const m = Math.min(0.97, (i + 0.5) / N), R = CL.a / Math.sqrt(Math.pow(m, -2 / 3) - 1); let q, g; do { q = U(); g = U() * 0.1; } while (g > q * q * Math.pow(1 - q * q, 3.5));
    const v = q * Math.sqrt(2 * gm / Math.sqrt(R * R + CL.a * CL.a)), mu = 2 * U() - 1; r.push(R); vr.push(v * mu); L.push(R * v * Math.sqrt(1 - mu * mu)); ang.push(U() * 2 * Math.PI); tilt.push([U() * 2 * Math.PI, Math.acos(2 * U() - 1)]);
  }
  const s0 = Math.sqrt(r.reduce((s, R, i) => s + vr[i] ** 2 + (L[i] / R) ** 2, 0) / N / 3), dt = 0.01, h = dt / CL.GYR, idx = r.map((_, i) => i), acc = new Float64Array(N), frames = [];
  const force = () => { idx.sort((x, y) => r[x] - r[y]); idx.forEach((i, k) => { acc[i] = -f * gm * (k + 0.5) / N / (r[i] ** 2 + CL.soft ** 2) + L[i] * L[i] / r[i] ** 3; }); };
  const snap = t => { const o = [...r].sort((x, y) => x - y); frames.push({ t, half: (o[N / 2 - 1] + o[N / 2]) / 2, r: r.slice(), ang: ang.slice() }); };
  force(); snap(0);
  const steps = Math.round(gyr / dt);
  for (let k = 1; k <= steps; k++) {
    for (let i = 0; i < N; i++) { vr[i] += acc[i] * h / 2; r[i] += vr[i] * h; if (r[i] < 0.01) { r[i] = 0.02 - r[i]; if (r[i] < 0.01) r[i] = 0.01; vr[i] = Math.abs(vr[i]); } ang[i] += L[i] / (r[i] * r[i]) * h; }
    force(); for (let i = 0; i < N; i++) vr[i] += acc[i] * h / 2;
    if (k % 20 === 0) snap(k * dt);
  }
  return { frames, tilt, sigma: s0, grow: frames[frames.length - 1].half / frames[0].half };
}

/* ch4 and ch5: lenses. Flat universe, H0 67.4, matter 0.315 */
const H0 = 67.4, OM = 0.315;
const comoving = (z0, z1) => { let s = 0; const n = 400; for (let i = 0; i < n; i++) { const z = z0 + (z1 - z0) * (i + 0.5) / n; s += (z1 - z0) / n / Math.sqrt(OM * (1 + z) ** 3 + 1 - OM); } return s * C_SI / 1e3 / H0; };   // Mpc
const lensDist = (zl, zs) => { const l = comoving(0, zl) / (1 + zl), s = comoving(0, zs) / (1 + zs), ls = comoving(zl, zs) / (1 + zs); return { l, s, ls }; };
const AS = Math.PI / 648000;
const ringMass = (as, Dl, Ds, Dls) => (as * AS) ** 2 * C_SI ** 2 / (4 * G_SI) * (Dl * Ds / Dls) * 1e3 * KPC / SUN;   // Suns, distances in Mpc
const crit = (Dl, Ds, Dls) => C_SI ** 2 / (4 * Math.PI * G_SI) * Ds / (Dl * Dls) / (1e3 * KPC) * (1e3 * KPC) ** 2 / SUN;   // Suns per square Mpc

/* ch5: two clusters after a collision. Positions in Mpc on the sky, lens strength k = mean over 100 kpc */
const BUL = { w: 2.0, h: 1.1, rc: 0.15, seen: 0.75, clumps: [['gal', -0.36, 0], ['gal', 0.36, 0], ['gas', -0.17, 0.09], ['gas', 0.17, 0.02]] };
const mean100 = 1 / (1 + (0.1 / BUL.rc) ** 2);                                        // own lump shape k0/(1+u)^2, u = (r/rc)^2: mean inside r is k0/(1+u)
const STR = { gal: [0.36, 0.20], stars: [0.0063, 0.0068], gas: [0.077, 0.068] };    // Clowe et al. 2006 near the galaxies; stars and gas from their Table 2 masses
const lumps = where => { const s = where === 'gal' ? [...STR.gal, ...STR.gas] : where === 'gas' ? [...STR.stars, ...STR.gal] : [...STR.stars, ...STR.gas]; return BUL.clumps.map((c, i) => [c[1], c[2], s[i] / mean100]); };
function shear(L, x, y) {
  let a = 0, b = 0, k = 0;
  for (const [cx, cy, k0] of L) { const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy + 1e-9, u = r2 / BUL.rc ** 2, kap = k0 / (1 + u) ** 2, g = k0 / (1 + u) - kap; k += kap; a -= g * (dx * dx - dy * dy) / r2; b -= g * 2 * dx * dy / r2; }
  return [a, b, k];
}
function sky(where, n, seed) {
  const U = rng(seed), L = lumps(where), pts = [];
  for (let i = 0; i < n; i++) { const x = (U() - 0.5) * BUL.w * 1.5, y = (U() - 0.5) * BUL.h * 1.9, s = shear(L, x, y); pts.push([x, y, s[0] + 0.25 * gauss(U), s[1] + 0.25 * gauss(U)]); }
  return { pts, area: BUL.w * 1.5 * BUL.h * 1.9 };
}
const SM = 0.09;                                                                   // smoothing of the mass map, Mpc
function massAt(S, x, y) {                                                         // Kaiser and Squires 1993 sum over galaxy shapes, Gaussian smoothing
  let s = 0; for (const [px, py, e1, e2] of S.pts) { const dx = px - x, dy = py - y, r2 = dx * dx + dy * dy + 1e-9, u = r2 / (2 * SM * SM), q = 1 - (1 + u) * Math.exp(-u); s -= q * (e1 * (dx * dx - dy * dy) + e2 * 2 * dx * dy) / (r2 * r2); }
  return s * S.area / S.pts.length / Math.PI;
}
function weighSky(S) {                                                             // least squares: how heavy is each of the four lumps, from the shapes alone
  const n = 4, A = Array.from({ length: n }, () => new Array(2 * n).fill(0)), B = new Array(n).fill(0);
  const T = BUL.clumps.map(c => [[c[1], c[2], 1 / mean100]]);
  for (const [x, y, e1, e2] of S.pts) { const s = T.map(l => shear(l, x, y)); for (let i = 0; i < n; i++) { B[i] += s[i][0] * e1 + s[i][1] * e2; for (let j = 0; j < n; j++) A[i][j] += s[i][0] * s[j][0] + s[i][1] * s[j][1]; } }
  for (let i = 0; i < n; i++) A[i][n + i] = 1;
  for (let i = 0; i < n; i++) { const d = A[i][i]; for (let k = 0; k < 2 * n; k++) A[i][k] /= d; for (let j = 0; j < n; j++) if (j !== i) { const f = A[j][i]; for (let k = 0; k < 2 * n; k++) A[j][k] -= f * A[i][k]; } }
  const V = A.map(q => q.slice(n)), k = V.map(q => q.reduce((t, v, j) => t + v * B[j], 0)), sd = (a, b) => 0.25 * Math.sqrt(V[a][a] + V[b][b] + 2 * V[a][b]) / 2;
  return { k, gal: (k[0] + k[1]) / 2, gas: (k[2] + k[3]) / 2, eGal: sd(0, 1), eGas: sd(2, 3) };
}

/* ch7: growth of a small lump after the light lets go (z = 1090) */
const H = 0.674, WB = 0.0224 / H ** 2, WC = 0.12 / H ** 2, WR = 4.18e-5 / H ** 2, Z0 = 1090;
const START = { dark: 0.0033, gas: 1e-4 };                                          // typical dark lump of galaxy size (CAMB); a generous start for ordinary matter
function grow(share, strength) {
  const wc = WC * share, wl = 1 - WB - wc - WR, E2 = a => (WB + wc) / a ** 3 + WR / a ** 4 + wl, T0 = 977.8 / (100 * H);
  let x = -Math.log(1 + Z0), dc = START.dark * strength, db = START.gas * strength, uc = dc * 0.82, ub = 0, t = 0; const n = 1400, h = -x / n, rows = [];
  const a0 = Math.exp(x); for (let i = 0; i < 400; i++) { const a = a0 * (i + 0.5) / 400; t += a0 / 400 / (a * Math.sqrt(E2(a))); } t *= T0;
  const f = (x, y) => { const a = Math.exp(x), e = E2(a), om = (WB + wc) / a ** 3, or = WR / a ** 4, fr = 2 + (-1.5 * om - 2 * or) / e, src = 1.5 * (wc / a ** 3 * y[0] + WB / a ** 3 * y[2]) / e; return [y[1], src - fr * y[1], y[3], src - fr * y[3]]; };
  let y = [share ? dc : 0, share ? uc : 0, db, ub], hit = null;
  for (let i = 0; i <= n; i++) {
    const a = Math.exp(x); rows.push({ t, z: 1 / a - 1, d: y[2], c: y[0] }); if (hit === null && y[2] >= 1) hit = { t, z: 1 / a - 1 }; if (i === n) break;
    const k1 = f(x, y), k2 = f(x + h / 2, y.map((v, j) => v + k1[j] * h / 2)), k3 = f(x + h / 2, y.map((v, j) => v + k2[j] * h / 2)), k4 = f(x + h, y.map((v, j) => v + k3[j] * h));
    y = y.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); const am = Math.exp(x + h / 2); t += h / Math.sqrt(E2(am)) * T0; x += h;
  }
  return { rows, hit, today: rows[n].d, times: rows[n].d / db, age: t };
}

/* ch9: collisions of a heavy dark particle in liquid xenon */
const XE = { A: 131.3, m: 122.3, vEsc: 544, v0: 238, vE: 254, rho: 0.3, lo: 5.4, hi: 55 };   // GeV, km/s, GeV per cm3, keV; standard halo settings of Baxter et al. 2021
const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; };
function eta(vmin) {                                                               // mean of 1/v over the halo, s/km
  const z = XE.vEsc / XE.v0, y = XE.vE / XE.v0, x = vmin / XE.v0, N = erf(z) - 2 / Math.sqrt(Math.PI) * z * Math.exp(-z * z), s = Math.sqrt(Math.PI);
  if (x > z + y) return 0; if (x < z - y) return (erf(x + y) - erf(x - y) - 4 / s * y * Math.exp(-z * z)) / (2 * N * XE.v0 * y);
  return (erf(z) - erf(x - y) - 2 / s * (y + z - x) * Math.exp(-z * z)) / (2 * N * XE.v0 * y);
}
function helm(keV) { const q = Math.sqrt(2 * XE.m * keV * 1e-6) / 0.1973, s = 0.9, c = 1.23 * Math.cbrt(XE.A) - 0.6, a = 0.52, rn = Math.sqrt(c * c + 7 / 3 * Math.PI ** 2 * a * a - 5 * s * s), x = q * rn; return x < 1e-4 ? 1 : (3 * (Math.sin(x) - x * Math.cos(x)) / x ** 3) ** 2 * Math.exp(-q * q * s * s); }
const red = (a, b) => a * b / (a + b), MP = 0.9383;
function rate(m, sig, keV) {                                                       // events per tonne, year and keV
  const mu = red(m, XE.m), mp = red(m, MP), vmin = Math.sqrt(XE.m * keV * 1e-6 / (2 * mu * mu)) * 299792.458, s0 = sig * XE.A ** 2 * (mu / mp) ** 2;
  // hits per nucleus: density/m * s0 * mN/(2 mu^2) * eta * c^2; nuclei per tonne: 1e6 g / (mN * 1.78266e-24 g). mN cancels
  const cc = 299792.458 * 1e5, perGeV = XE.rho / m * s0 / (2 * mu * mu) * helm(keV) * eta(vmin) / 1e5 * cc * cc * 1e6 / 1.78266e-24;
  return perGeV * 1e-6 * 3.15576e7;
}
function events(m, sig, ty) { let s = 0; const n = 120, h = (XE.hi - XE.lo) / n; for (let i = 0; i < n; i++) s += rate(m, sig, XE.lo + h * (i + 0.5)) * h; return s * ty; }
const reach = (m, ty) => 2.303 / events(m, 1, ty);                                  // cross-section that would give 2.3 events: seeing none is then a 10% fluke

/* ch10: MOND, in the form fitted to 153 galaxies (McGaugh, Lelli & Schombert 2016) */
const A0 = 1.2e-10, KM2 = 1e6 / KPC;                                               // (km/s)^2 per kpc to m/s2
const mondG = (gb, a0) => (a0 > 0 && gb > 0 ? gb / (1 - Math.exp(-Math.sqrt(gb / a0))) : gb);
function mond(id, ups, a0) {
  const rows = D.GAL[id].pts.map(p => { const b = Math.max(0, bar2(p, ups)); return { r: p[0], v: p[1], e: p[2], bar: Math.sqrt(b), all: Math.sqrt(mondG(b / p[0] * KM2, a0) * p[0] / KM2) }; });
  return { rows, miss: Math.sqrt(rows.reduce((s, q) => s + (q.all - q.v) ** 2, 0) / rows.length), end: rows[rows.length - 1], flat: Math.pow(G * visible(D.GAL[id], ups) * a0 / KM2, 0.25) };
}

/* ch11: thinning out as the universe grows */
const mix = a => { const m = OM / a ** 3, l = 1 - OM; return { m: m / (m + l), l: l / (m + l) }; };

const M = { D, clamp, fmt, rng, gauss, G, G_SI, C_SI, SUN, KPC, HE, PLANETS, weigh, orbitV, bar2, halo2, visible, curve, fitHalo, CL, zwicky, cluster, comoving, lensDist, ringMass, crit, BUL, STR, SM, mean100, lumps, shear, sky, massAt, weighSky, WB, WC, WR, START, grow, XE, eta, helm, rate, events, reach, A0, mondG, mond, mix, OM, H0 };
if (typeof module !== 'undefined') module.exports = M; else window.DarkModels = M;
})();
