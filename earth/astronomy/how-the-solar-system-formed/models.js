/* How the solar system formed: the models behind the labs. UMD: window.SolarModels in the browser, module.exports in Node.
   1 cloud     cold, uniform, spinning spheroid falling under its own gravity (exact equations for its two semi-axes)
   2 disc      mid-plane temperature of a steady disc: sunlight plus the heat of gas sinking inwards
   3 drift     a solid body against the headwind of the gas (Weidenschilling 1977; Nakagawa, Sekiya & Hayashi 1986)
   4 merge     embryos that share out a fixed angular momentum deficit and merge when their orbits can meet (after Laskar 2000)
   5 capture   an outer body carried along in Neptune's 3:2 resonance (Malhotra 1993, 1995)
   6 isochron  Patterson's 1956 lead measurements and the half-lives of the two uranium isotopes */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.SolarModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const G = 6.674e-11, KB = 1.380649e-23, MH = 1.6735e-27, SB = 5.670374e-8, AU = 1.495979e11, YR = 3.15576e7;
const SUN = { M: 1.9884e30, R: 6.957e8, L: 3.828e26, k: 0.070, P: 609.12 * 3600 };               // NASA Sun fact sheet
/* NASA planetary fact sheet: mass 1e24 kg, density kg/m3, distance 1e6 km, inclination deg, eccentricity */
const PLANETS = [
  { id: 'mercury', m: 0.330, rho: 5429, d: 57.9, i: 7.0, e: 0.206 }, { id: 'venus', m: 4.87, rho: 5243, d: 108.2, i: 3.4, e: 0.007 },
  { id: 'earth', m: 5.97, rho: 5514, d: 149.6, i: 0, e: 0.017 }, { id: 'mars', m: 0.642, rho: 3934, d: 228.0, i: 1.8, e: 0.094 },
  { id: 'jupiter', m: 1898, rho: 1326, d: 778.5, i: 1.3, e: 0.049 }, { id: 'saturn', m: 568, rho: 687, d: 1432.0, i: 2.5, e: 0.052 },
  { id: 'uranus', m: 86.8, rho: 1270, d: 2867.0, i: 0.8, e: 0.047 }, { id: 'neptune', m: 102, rho: 1638, d: 4515.0, i: 1.8, e: 0.010 }];
const ME = 5.97e24 / SUN.M;                                                                      // Earth's mass in solar masses
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d) {
  const s = Math.abs(x).toFixed(d == null ? 0 : d), p = s.split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.');
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ───────── the clues (ch1) ───────── */
const LSUN = SUN.k * SUN.M * SUN.R * SUN.R * 2 * Math.PI / SUN.P;
const lorb = p => p.m * 1e24 * Math.sqrt(G * SUN.M * p.d * 1e9 * (1 - p.e * p.e));
const clues = (() => {
  const L = PLANETS.map(lorb).reduce((a, b) => a + b, 0), m = PLANETS.reduce((a, p) => a + p.m, 0) * 1e24;
  const cap = (1 - Math.cos(7 * Math.PI / 180)) / 2;
  return { massSun: SUN.M / (SUN.M + m), spinSun: LSUN / (LSUN + L), spinJup: lorb(PLANETS[4]) / (LSUN + L), chance: Math.pow(cap, 7) };
})();

/* ───────── 1 · a spinning cloud ─────────
   Units: starting radius 1, GM = 1. beta = spin energy / gravitational energy at the start, so spin² = 3 beta.
   a: half-width across the spin axis; c: half-height along it. The interior pull of a uniform spheroid is linear, so it stays uniform. */
const TFF = Math.PI / (2 * Math.SQRT2);
function pull(a, c) {                                                      // coefficients A1 (across) and A3 (along); a sphere has 2/3, 2/3
  const q = c / a, e2 = 1 - q * q;
  if (e2 < 1e-4) return [2 / 3 - 2 * e2 / 15, 2 / 3 + 4 * e2 / 15];
  const e = Math.sqrt(e2), A1 = q / (e2 * e) * (Math.asin(e) - e * q);
  return [A1, 2 - 2 * A1];
}
const FLAT = 0.03;
function cloud(p) {
  p = Object.assign({ beta: 0.04, R0: 10000 }, p);
  const f = s => { const [A1, A3] = pull(s[0], s[1]); return [s[2], s[3], -1.5 * A1 / (s[0] * s[1]) + 3 * p.beta / (s[0] ** 3), -1.5 * A3 / (s[0] * s[0])]; };
  let s = [1, 1, 0, 0], t = 0, end = 'flat'; const track = [{ t: 0, a: 1, c: 1, va: 0, vc: 0 }];
  for (let i = 0; i < 40000; i++) {
    const h = 0.004 * Math.min(1, Math.pow(Math.min(s[0], s[1]), 1.5) + 0.02 * s[1]) + 1e-7, add = (u, k, m) => u.map((v, j) => v + m * k[j]);
    const k1 = f(s), k2 = f(add(s, k1, h / 2)), k3 = f(add(s, k2, h / 2)), k4 = f(add(s, k3, h));
    s = s.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); t += h;
    if (!(s[1] > 0) || !(s[0] > 0)) break;
    track.push({ t: t / TFF, a: s[0], c: s[1], va: s[2], vc: s[3] });
    if (s[1] / s[0] < FLAT) break;
    if (s[0] < 0.004) { end = 'point'; break; }
  }
  const last = track[track.length - 1], yr = TFF * Math.pow(p.R0, 1.5) / (2 * Math.PI);             // free-fall time in years, 1 solar mass
  return { p, track, last, end, tff: yr, period: Math.pow(p.R0, 1.5) / Math.sqrt(3 * p.beta), edge: 3 * p.beta * p.R0,
    at(q) { const T = q * last.t; if (T >= last.t) return last; let i = 1; while (track[i].t < T) i++; const A = track[i - 1], B = track[i], k = (T - A.t) / (B.t - A.t); return { t: T, a: A.a + (B.a - A.a) * k, c: A.c + (B.c - A.c) * k }; } };
}

/* ───────── 2 · temperature in the disc ───────── */
const LINE = { rock: 1350, water: 170, co2: 47, co: 20 };
const MASS = { rock: 0.489, water: 0.571 };                                  // per cent of all the matter (Lodders 2003, Table 11)
const ALPHA = 0.01, KAPPA = 0.3, MU = 2.34;                                   // own settings: turbulence, opacity (m2/kg; 0.3 = 3 cm2/g)
const sunlit = (r, L) => Math.pow((L == null ? 1 : L) * SUN.L / (16 * Math.PI * SB * Math.pow(r * AU, 2)), 0.25);
function discT(r, p) {
  p = Object.assign({ L: 1, mdot: 1e-8, alpha: ALPHA, kappa: KAPPA }, p);
  const Ti = sunlit(r, p.L), om = Math.sqrt(G * SUN.M / Math.pow(r * AU, 3)), md = p.mdot * SUN.M / YR;
  // surface: sigma Te^4 = 3 Mdot Om^2 / 8 pi; middle: T^4 = 3/8 kappa Sigma Te^4; Sigma = Mdot / 3 pi nu, nu = alpha kT / (mu mH Om)
  const K = 3 / 8 * p.kappa * (md * om * MU * MH / (3 * Math.PI * p.alpha * KB)) * (3 * md * om * om / (8 * Math.PI * SB));
  let a = Ti, b = Ti + Math.pow(K, 0.2) + 1;
  for (let i = 0; i < 60; i++) { const T = (a + b) / 2; if (Math.pow(T, 4) - Math.pow(Ti, 4) - K / T > 0) b = T; else a = T; }
  return (a + b) / 2;
}
function lineAt(T, p) { let a = Math.log(0.01), b = Math.log(3000); for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (discT(Math.exp(m), p) > T) a = m; else b = m; } return Math.exp((a + b) / 2); }
const solidShare = T => (T < LINE.water ? MASS.rock + MASS.water : T < LINE.rock ? MASS.rock : 0);

/* ───────── 3 · the headwind ─────────
   Gas: Hayashi's minimum-mass nebula, 1,700 g/cm2 and 280 K at 1 au. Solids: 2 g/cm3 (own setting). */
const RHOS = 2000;
function gas(r) {
  const om = Math.sqrt(G * SUN.M / Math.pow(r * AU, 3)), vk = om * r * AU, T = 280 / Math.sqrt(r), cs = Math.sqrt(KB * T / (MU * MH)), H = cs / om, Sig = 17000 * Math.pow(r, -1.5);
  const rho = Sig / (Math.sqrt(2 * Math.PI) * H), lam = MU * MH / (2e-19 * rho);
  return { om, vk, cs, H, Sig, rho, lam, wind: 3.25 / 2 * cs * cs / vk };           // pressure falls as r^-3.25
}
function stokes(s, g) { const E = Math.PI / 2 * RHOS * s / g.Sig; return s < 9 / 4 * g.lam ? E : E * 4 * s / (9 * g.lam); }   // Epstein drag, then Stokes drag
function drift(s, r, eps) { const g = gas(r), St = stokes(s, g), e = eps || 0; return { St, wind: g.wind, v: 2 * g.wind * St / ((1 + e) * (1 + e) + St * St) }; }
function fall(s, r0, eps, end) {                                            // years to spiral in to `end` au, body of fixed size
  const n = 60, a = Math.log(end || 0.1), h = (Math.log(r0) - a) / n; let sum = 0;
  for (let i = 0; i <= n; i++) { const r = Math.exp(a + i * h), w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; sum += w * r * AU / drift(s, r, eps).v; }
  return sum * h / 3 / YR;
}
const LIFE = 3e6;                                                            // half the discs are gone by about 3 million years

/* ───────── 4 · embryos merge ─────────
   Mass in Earth masses, distance in au; angular momentum in units of m sqrt(a). Orbits lie in one plane. */
function embryos(sig, x0, x1) {                                               // isolation masses 10 Hill radii apart (Kokubo & Ida 2002)
  const out = []; let a = x0;
  while (a < x1) { const m = 0.16 * Math.pow(sig / 10, 1.5) * Math.pow(a, 0.75), h = Math.cbrt(2 * m * ME / 3) * a; out.push({ m, a: a + 5 * h, e: 0, n: 1 }); a += 10 * h; }
  return out.filter(q => q.a < x1);
}
const ang = q => q.m * Math.sqrt(q.a * (1 - q.e * q.e)), amd = q => q.m * Math.sqrt(q.a) * (1 - Math.sqrt(1 - q.e * q.e));
const setAmd = (q, C) => { const k = clamp(1 - C / (q.m * Math.sqrt(q.a)), 0, 1); q.e = Math.sqrt(1 - k * k); };
function critical(p, q) {                                                      // least AMD with which p (inside) and q (outside) can touch
  const f = e1 => { const e2 = 1 - p.a * (1 + e1) / q.a; return e2 < 0 ? amd({ m: p.m, a: p.a, e: e1 }) : amd({ m: p.m, a: p.a, e: e1 }) + amd({ m: q.m, a: q.a, e: e2 }); };
  let a = 0, b = Math.min(0.999, q.a / p.a - 1); const g = (Math.sqrt(5) - 1) / 2;
  for (let i = 0; i < 50; i++) { const x = b - g * (b - a), y = a + g * (b - a); if (f(x) < f(y)) b = y; else a = x; }
  return f((a + b) / 2);
}
function collide(p, q, U) {                                                    // perfect merger where the two ellipses cross; momentum is conserved exactly
  const P = p.a * (1 - p.e * p.e), Q = q.a * (1 - q.e * q.e), gap = (w, th) => P / (1 + p.e * Math.cos(th)) - Q / (1 + q.e * Math.cos(th - w));
  for (let k = 0; k < 40; k++) {
    const w = k < 39 ? U() * 2 * Math.PI : Math.PI; let th = null, last = gap(w, 0);
    for (let i = 1; i <= 90 && th == null; i++) { const x = i * Math.PI / 45, g = gap(w, x); if (last === 0 || last * g < 0) { let a = x - Math.PI / 45, b = x, ga = last; for (let j = 0; j < 40; j++) { const m = (a + b) / 2, gm = gap(w, m); if (ga * gm <= 0) b = m; else { a = m; ga = gm; } } th = (a + b) / 2; } last = g; }
    if (th == null && k < 39) continue; if (th == null) th = 0;
    const r = P / (1 + p.e * Math.cos(th)), m = p.m + q.m, vr = (p.m * p.e * Math.sin(th) / Math.sqrt(P) + q.m * q.e * Math.sin(th - w) / Math.sqrt(Q)) / m, h = (p.m * Math.sqrt(P) + q.m * Math.sqrt(Q)) / m, vt = h / r;
    const E = (vr * vr + vt * vt) / 2 - 1 / r, a = -1 / (2 * E);
    return { m, a, e: Math.sqrt(Math.max(0, 1 - h * h / a)), n: p.n + q.n };
  }
}
const STIR = 0.19;                                                            // own setting, FITTED: chosen so that the number of planets matches Kokubo & Genda 2010
function merge(p) {
  p = Object.assign({ sig: 10, stir: STIR, x0: 0.5, x1: 1.5, seed: 1 }, p);
  const U = rng(p.seed), B = embryos(p.sig, p.x0, p.x1), start = B.map(q => Object.assign({}, q));
  B.forEach(q => { q.e = p.stir * Math.sqrt(-Math.log(1 - U())); if (q.e > 0.6) q.e = 0.6; });
  const L0 = B.reduce((s, q) => s + ang(q), 0), M0 = B.reduce((s, q) => s + q.m, 0), C0 = B.reduce((s, q) => s + amd(q), 0), hits = []; let tries = 0;
  const total = () => B.reduce((s, q) => s + amd(q), 0), stable = () => { const C = total(); for (let i = 1; i < B.length; i++) if (critical(B[i - 1], B[i]) < C) return false; return true; };
  let quiet = B.length < 2;
  while (!quiet && tries < 200000) {
    tries++;
    const i = Math.floor(U() * (B.length - 1)), a = B[i], b = B[i + 1], C = amd(a) + amd(b), k = U(), cap = q => 0.9 * q.m * Math.sqrt(q.a) ; // neighbours share out their AMD at random
    const Ca = Math.min(k * C, cap(a)), Cb = C - Ca; if (Cb > cap(b)) continue; setAmd(a, Ca); setAmd(b, Cb);
    let hit = -1; for (let j = Math.max(1, i); j <= Math.min(B.length - 1, i + 2); j++) if (B[j - 1].a * (1 + B[j - 1].e) >= B[j].a * (1 - B[j].e)) { hit = j; break; }
    if (hit > 0) { const c = collide(B[hit - 1], B[hit], U); hits.push({ m1: B[hit - 1].m, m2: B[hit].m }); B.splice(hit - 1, 2, c); B.sort((x, y) => x.a - y.a); quiet = B.length < 2 || stable(); }
    else if (tries % 4000 === 0) quiet = stable();
  }
  return { p, start, planets: B, hits, L0, L: B.reduce((s, q) => s + ang(q), 0), M0, M: B.reduce((s, q) => s + q.m, 0), C0, C: total(), quiet };
}
function many(p, n) {
  const R = []; for (let k = 0; k < n; k++) R.push(merge(Object.assign({}, p, { seed: (p.seed || 1) * 1000 + k })));
  const mean = f => R.reduce((s, r) => s + f(r), 0) / n, by = r => r.planets.slice().sort((a, b) => b.m - a.m), hist = [];
  R.forEach(r => { hist[r.planets.length] = (hist[r.planets.length] || 0) + 1; });
  return { runs: R, n: mean(r => r.planets.length), big: mean(r => r.planets.filter(q => q.m > 0.5).length), m1: mean(r => by(r)[0].m), m2: mean(r => (by(r)[1] || { m: 0 }).m), a1: mean(r => by(r)[0].a), hist };
}

/* ───────── 5 · Neptune carries Pluto outwards ───────── */
const NEP = 30.07, RES = Math.pow(1.5, 2 / 3), PLUTO = { a: 5906.4 / 149.5979, e: 0.244 };
function capture(aN0, aN) { aN = aN == null ? NEP : Math.max(aN, aN0); const e = Math.sqrt(Math.log(aN / aN0) / 3), a = RES * aN; return { a0: RES * aN0, a, e, near: a * (1 - e), far: a * (1 + e), aN }; }
const startFor = e => NEP * Math.exp(-3 * e * e);

/* ───────── 6 · Patterson's lead ───────── */
const HALF = { u238: 4.468e9, u235: 7.04e8 }, U_RATIO = 137.8;                // half-lives as on the live page on radioactive decay
const HALF56 = { u238: Math.LN2 / 1.537e-10, u235: Math.LN2 / 9.72e-10 };      // the decay constants printed in the 1956 paper
const LEAD = [{ id: 'nuevo', x: 50.28, y: 34.86 }, { id: 'forest', x: 19.27, y: 15.95 }, { id: 'modoc', x: 19.48, y: 15.76 }, { id: 'henbury', x: 9.55, y: 10.38 }, { id: 'canyon', x: 9.46, y: 10.34 }];
const grown = (T, half) => Math.pow(2, T / half) - 1;                           // daughter atoms per parent atom still left
const slope = (T, H) => { H = H || HALF; return grown(T, H.u235) / grown(T, H.u238) / U_RATIO; };
const fit = (() => { const n = LEAD.length, mx = LEAD.reduce((s, p) => s + p.x, 0) / n, my = LEAD.reduce((s, p) => s + p.y, 0) / n, b = LEAD.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0) / LEAD.reduce((s, p) => s + (p.x - mx) ** 2, 0); return { b, a: my - b * mx }; })();
function ageOf(b, H) { let lo = 1e8, hi = 9e9; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (slope(m, H) < b) lo = m; else hi = m; } return (lo + hi) / 2; }
function line(T, H) { const b = slope(T, H), n = LEAD.length, a = LEAD.reduce((s, p) => s + p.y - b * p.x, 0) / n; return { b, a, miss: Math.sqrt(LEAD.reduce((s, p) => s + (p.y - a - b * p.x) ** 2, 0) / n) }; }

return { G, KB, MH, SB, AU, YR, SUN, PLANETS, ME, clamp, fmt, rng, LSUN, lorb, clues, TFF, pull, FLAT, cloud, LINE, MASS, ALPHA, KAPPA, sunlit, discT, lineAt, solidShare,
  RHOS, gas, stokes, drift, fall, LIFE, embryos, ang, amd, critical, collide, STIR, merge, many, NEP, RES, PLUTO, capture, startFor, HALF, HALF56, U_RATIO, LEAD, grown, slope, fit, ageOf, line };
});
