/* How stars live and die: the models behind the labs. UMD: window.StarModels in the browser, module.exports in Node.
   1 cloud      uniform sphere of gas at constant temperature: R'' = 5c²/R − GM/R²
   2 core       a one-number star that balances fusion against leaking light (own illustration)
   3 cluster    published fitting formulas for real stellar models: Hurley, Pols & Tout 2000, MNRAS 315, 543, at Z = 0.02
   4 dwarf      hydrostatic equilibrium of cold electrons (Chandrasekhar's equation of state)
   5 tail       light from the decay of nickel-56 and cobalt-56 */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.StarModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const G = 6.674e-11, KB = 1.380649e-23, MH = 1.6735e-27, C = 2.99792458e8, YR = 3.15576e7, MYR = YR * 1e6;
const SUN = { M: 1.9884e30, R: 6.957e8, L: 3.828e26, T: 5772 }, EARTH_R = 6.371e6;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d) {
  const s = Math.abs(x).toFixed(d == null ? 0 : d), p = s.split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.');
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ───────── 1 · a cold cloud ───────── */
const CLOUD = { M: 3, T: 10, n: 1e5 };
function cloud(p) {
  p = Object.assign({}, CLOUD, p);
  const M = p.M * SUN.M, rho = 2.8 * MH * p.n * 1e6, c2 = KB * p.T / (2.33 * MH), R0 = Math.cbrt(3 * M / (4 * Math.PI * rho));
  const tff = Math.sqrt(3 * Math.PI / (32 * G * rho)), a = p.gas === false ? 0 : 5 * c2 * R0 / (G * M); // outward over inward push at the start
  const Mcrit = Math.pow(5 * c2 / G, 1.5) * Math.sqrt(3 / (4 * Math.PI * rho)) / SUN.M;
  // x = R/R0, s = t/tff: x'' = K(a/x − 1/x²) with K = (π²/8)
  const K = Math.PI * Math.PI / 8, acc = x => K * (a / x - 1 / (x * x));
  const track = [[0, 1]]; let x = 1, v = 0, s = 0, tEnd = null;
  while (s < 3 && x > 0.01 && x < 4) {
    const h = Math.min(0.01, 0.01 * Math.pow(x, 1.5));
    const k1 = v, l1 = acc(x), k2 = v + h / 2 * l1, l2 = acc(x + h / 2 * k1), k3 = v + h / 2 * l2, l3 = acc(x + h / 2 * k2), k4 = v + h * l3, l4 = acc(x + h * k3);
    x += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); v += h / 6 * (l1 + 2 * l2 + 2 * l3 + l4); s += h; track.push([s, x]);
  }
  if (x <= 0.01) tEnd = s;
  return { p, a, Mcrit, R0, tff: tff / MYR, tEnd: tEnd == null ? null : tEnd * tff / MYR, cs: Math.sqrt(c2), track, collapses: a < 1,
    at(q) { if (q >= track[track.length - 1][0]) return track[track.length - 1][1]; let i = 1; while (track[i][0] < q) i++; const A = track[i - 1], B = track[i]; return A[1] + (B[1] - A[1]) * (q - A[0]) / (B[0] - A[0]); } };
}

/* ───────── 2 · a furnace that looks after itself ───────── */
const E0_COEF = 0.75;                                                     // n = 3 polytrope: |E| = (3/4) GM²/R
const TAU = E0_COEF * G * SUN.M * SUN.M / (SUN.R * SUN.L) / MYR;          // Myr to radiate the Sun's stock of energy
const FUEL = { pp: 4, cno: 17, he: 40 };
/* mode 'gas': total energy −E0/x, T = 1/x, fusion ∝ f x^−(3+ν), leak constant.  mode 'stiff': size fixed, T free, leak ∝ T⁴ */
function core(p) {
  p = Object.assign({ mode: 'gas', nu: 4, f: 1, kick: 0, span: 25 }, p);
  const end = p.span / TAU, track = []; let T = 1 + p.kick, t = 0, out = null;
  const gas = p.mode === 'gas', rate = T => gas ? 1 - p.f * Math.pow(T, 3 + p.nu) : p.f * Math.pow(T, p.nu) - Math.pow(T, 4);
  // gas: x' = x²(f x^−(3+ν) − 1) is T' = 1 − f T^(3+ν)
  const fus = T => p.f * Math.pow(T, gas ? 3 + p.nu : p.nu);
  const push = () => track.push({ t: t * TAU, T, R: gas ? 1 / T : 1, L: fus(T) });
  push();
  while (t < end) {
    const r = rate(T), h = Math.min(end / 400, 0.004 * T / Math.max(1e-9, Math.abs(r)), end - t + 1e-12);
    const k1 = r, k2 = rate(T + h / 2 * k1), k3 = rate(T + h / 2 * k2), k4 = rate(T + h * k3);
    T += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); t += h; push();
    if (T > 2) { out = gas ? 'shrink' : 'runaway'; break; }
    if (T < 0.3) { out = 'cold'; break; }
  }
  const last = track[track.length - 1];
  return { p, track, last, out, tOut: out ? last.t : null, Teq: gas && p.f > 0 ? Math.pow(p.f, -1 / (3 + p.nu)) : null };
}
const Tcentre = (M, R, mu) => G * M * SUN.M * mu * MH / (KB * R * SUN.R);  // order-of-magnitude centre temperature
const fuelLife = (M, L, frac, eff) => frac * M * SUN.M * eff * C * C / (L * SUN.L) / MYR / 1000; // Gyr

/* share of the mass turned into energy, from atomic masses in u (AME2020) */
const ATOM = { H1: 1.00782503, He4: 4.00260325, C12: 12, Ni56: 55.94212776 };
const gain = { eH: 1 - ATOM.He4 / (4 * ATOM.H1), eHe: 1 - ATOM.C12 / (3 * ATOM.He4), eRest: 1 - ATOM.Ni56 / (14 * ATOM.He4) };

/* ───────── 3 · published fits to stellar models, Z = 0.02 (mass, L, R in solar units, time in Myr) ───────── */
const P = Math.pow;
const Lz = M => (0.3970417 * P(M, 5.5) + 8.527626 * P(M, 11)) / (2.5546e-4 + P(M, 3) + 5.432889 * P(M, 5) + 5.563579 * P(M, 7) + 0.7886606 * P(M, 8) + 0.00586685 * P(M, 9.5));
const Rz = M => (1.715359 * P(M, 2.5) + 6.597788 * P(M, 6.5) + 10.08855 * P(M, 11) + 1.012495 * P(M, 19) + 0.07490166 * P(M, 19.5)) / (0.01077422 + 3.082234 * M * M + 17.84778 * P(M, 8.5) + P(M, 18.5) + 2.2582e-4 * P(M, 19.5));
const tBGB = M => (1593.890 + 2706.708 * P(M, 4) + 146.6143 * P(M, 5.5) + P(M, 7)) / (0.04141960 * M * M + 0.3426349 * P(M, 7));
const thook = M => Math.max(0.5, 1 - 0.01 * Math.max(19.49814 / P(M, 4.903830), 0.05212154 + 1.312179 / P(M, 0.8073972))) * tBGB(M);
const tMS = M => Math.max(thook(M), 0.95 * tBGB(M));
const Mhook = 1.0185, MHeF = 1.995, lerp = (x, x0, x1, y0, y1) => y0 + (y1 - y0) * (x - x0) / (x1 - x0);
const Ltms = M => { const a14 = 3858.911, a16 = 7.196580; return (1.031538 * a14 * P(M, 3) + 1.043715 * a14 * P(M, 4) + 785.9573 * P(M, a16 + 1.8)) / (a14 + 288.8720 * P(M, 5) + P(M, a16)); };
const A17 = P(10, 0.1461);
const rLow = M => { const a20 = 26.52091; return Math.max(1.5 * Rz(M), (0.2187715 * a20 + 1.466440 * a20 * P(M, 1.472103)) / (a20 + P(M, 3.071048))); };
const rHigh = M => (-0.08672073 * P(M, 3) + 2.617890 * P(M, 5.502535) + 0.01075567 * P(M, 7.002535)) / (1.476246 + P(M, 5));
const Rtms = M => M <= A17 ? rLow(M) : M >= A17 + 0.1 ? rHigh(M) : lerp(M, A17, A17 + 0.1, rLow(A17), rHigh(A17 + 0.1));
const Lbgb = M => (95.11033 * P(M, 4.597479) + 31.13458 * P(M, 9.301992)) / (P(1.413057, 6.682518) + 39.10862 * P(M, 4.637345) + P(M, 6.682518));
const dLhi = M => Math.min(0.1910302 / P(M, 0.3931056), 0.3267776 / P(M, 0.5990212));
const dL = M => M <= Mhook ? 0 : M >= 1.4 ? dLhi(M) : dLhi(1.4) * P((M - Mhook) / (1.4 - Mhook), 0.4);
const dRhi = M => (0.7330122 + 1.172768 * P(M, 3.5)) / (0.3982622 * P(M, 3) + P(M, 3.571038)) - 1;
const dR = M => M <= Mhook ? 0 : M >= 2 ? dRhi(M) : M <= 1.25 ? 0.063 * Math.sqrt((M - Mhook) / (1.25 - Mhook)) : 0.063 + (dRhi(2) - 0.063) * P((M - 1.25) / 0.75, 1.2);
const aLhi = M => (0.2321400 + 0.01163659 * P(M, 1.555590)) / (P(M, 0.4) + 0.01048020 * P(M, 1.9));
const aL = M => M >= 2 ? aLhi(M) : M < 0.5 ? 0.145 : M < 0.7 ? lerp(M, 0.5, 0.7, 0.145, 0.3) : M < 1 ? lerp(M, 0.7, 1, 0.3, 0.24) : M < 1.1 ? lerp(M, 1, 1.1, 0.24, 0.33) : lerp(M, 1.1, 2, 0.33, aLhi(2));
const bL = M => { const b = m => Math.max(0, 0.3855707 - 0.3579064 * P(m, 0.9587587)); const B = b(1.4); return M > 1.4 && B > 0 ? Math.max(0, B - 10 * (M - 1.4) * B) : b(M); };
const aRm = M => 0.4907546 * P(M, 1.796220) / (4.537070 + P(M, 2.256216));
const A64 = aRm(0.8), A68 = 0.8;
const aR = M => M < 0.5 ? 0.0843 : M < 0.65 ? lerp(M, 0.5, 0.65, 0.0843, 0.0736) : M < A68 ? lerp(M, 0.65, A68, 0.0736, A64) : M < 5.210157 ? aRm(M) : aRm(5.210157) + 0.001564231 * (M - 5.210157);
const bRm = M => 1.071489 * P(M, 3.5) / (0.7108492 + P(M, 3.478514));
const bR = M => (M <= 1 ? 1.06 : M < 1.6 ? lerp(M, 1, 1.6, 1.06, 0.95) : M < 2 ? lerp(M, 1.6, 2, 0.95, bRm(2)) : M <= 16 ? bRm(M) : bRm(16) + 0.003969331 * (M - 16)) - 1;
const gam = M => { const g1 = m => 0.01192334 - 0.1668868 * P(Math.abs(m - 0.7615495), 2); return Math.max(0, M <= 1 ? g1(M) : M <= 1.1 ? g1(1) * (1 - 10 * (M - 1)) : 0); };
function msStar(M, t) {
  const T = tMS(M), th = thook(M), tau = t / T, t1 = Math.min(1, t / th), t2 = clamp((t - 0.99 * th) / (0.01 * th), 0, 1);
  const lz = Lz(M), rz = Rz(M), al = aL(M), bl = bL(M), ar = aR(M), br = bR(M), g = gam(M);
  const lL = al * tau + bl * P(tau, 10) + (Math.log10(Ltms(M) / lz) - al - bl) * tau * tau - dL(M) * (t1 * t1 - t2 * t2);
  const lR = ar * tau + br * P(tau, 10) + g * P(tau, 40) + (Math.log10(Rtms(M) / rz) - ar - br - g) * P(tau, 3) - dR(M) * (P(t1, 3) - P(t2, 3));
  return { L: lz * P(10, lL), R: rz * P(10, lR) };
}
const SIG = Math.log10(0.02), GB2 = Math.min(Math.max(P(10, -4.6739 - 0.9394 * SIG), -0.04167 + 55.67 * 0.02), 0.4771 - 9329.21 * P(0.02, 2.94));
const GB3 = Math.max(P(10, Math.max(-0.1451, -2.2794 - 1.5175 * SIG - 0.254 * SIG * SIG)), 0.7307 + 14265.1 * P(0.02, 3.395));
const Rgb = (M, L) => Math.min(0.9960283 * P(M, -0.2561062), 1.157338 * P(M, -0.4022765)) * (P(L, 0.397) + GB2 * P(L, GB3));
function giant(M) { // the first climb up the giant branch, eqs 31–46
  const p0 = 5.37, hi = m => Math.max(-1, 0.975 * p0 - 0.18 * m, 0.5 * p0 - 0.06 * m), z = clamp((M - MHeF) / (2.5 - MHeF), 0, 1);
  const p = 6 - z, q = 3 - z, D = P(10, p0 + (hi(2.5) - p0) * z + (M > 2.5 ? hi(M) - hi(2.5) : 0)), B = Math.max(3e4, 500 + 1.75e4 * P(M, 0.6));
  const AH = P(10, Math.max(-4.8, Math.min(-5.7 + 0.8 * M, -4.1 + 0.14 * M))), Mx = P(B / D, 1 / (p - q)), Lx = D * P(Mx, p), l0 = Lbgb(M), t0 = tBGB(M);
  const tinf1 = t0 + 1 / ((p - 1) * AH * D) * P(D / l0, (p - 1) / p), tx = tinf1 - (tinf1 - t0) * P(l0 / Lx, (p - 1) / p), tinf2 = tx + 1 / ((q - 1) * AH * B) * P(B / Lx, (q - 1) / q);
  const low = m => 2751.631 * P(m, -0.03820831), high = m => (107.1738 * 107.1738 + 734.8793 * P(m, 3.8)) / (9.219293 * 9.219293 + m * m);
  const k1 = (low(MHeF) - high(MHeF)) / high(MHeF), Lhe = M < MHeF ? low(M) / (1 + k1 * Math.exp(15 * (M - MHeF))) : high(M);
  const tOf = L => L <= Lx ? tinf1 - 1 / ((p - 1) * AH * D) * P(D / L, (p - 1) / p) : tinf2 - 1 / ((q - 1) * AH * B) * P(B / L, (q - 1) / q);
  const LOf = t => t <= tx ? D * P((p - 1) * AH * D * (tinf1 - t), p / (1 - p)) : B * P((q - 1) * AH * B * (tinf2 - t), q / (1 - q));
  return { t0, Lhe, tHe: tOf(Lhe), LOf };
}
/* total life divided by tBGB, read from a COSMIC 4.3.6 run of the same fits (no wind); used only to time the birth of a white dwarf */
const LIFE = [[0.8, 1.0444], [1, 1.0759], [1.25, 1.1029], [1.5, 1.1054], [2, 1.2747], [3, 1.2576], [5, 1.1636], [8, 1.1375]];
const lifeRatio = M => { if (M <= 0.8) return LIFE[0][1]; for (let i = 1; i < LIFE.length; i++) if (M <= LIFE[i][0]) return lerp(M, LIFE[i - 1][0], LIFE[i][0], LIFE[i - 1][1], LIFE[i][1]); return LIFE[LIFE.length - 1][1]; };
const wdMass = Mi => Mi < 2.85 ? 0.080 * Mi + 0.489 : Mi < 3.6 ? 0.187 * Mi + 0.184 : 0.107 * Mi + 0.471; // Cummings et al. 2018, MIST ages
const wdRadius = M => 0.0115 * Math.sqrt(P(1.44 / M, 2 / 3) - P(M / 1.44, 2 / 3));                         // HPT eq. 91
const WD_MAX = 8;
const teff = (L, R) => SUN.T * P(L / (R * R), 0.25);
function star(M, t) {
  const out = (phase, L, R) => ({ phase, L, R, T: teff(L, R), M });
  const T = tMS(M), B = tBGB(M);
  if (t <= T) { const s = msStar(M, t); return out('ms', s.L, s.R); }
  if (M > WD_MAX) return null;
  if (t <= B) { const q = (t - T) / (B - T), l1 = Lbgb(M), r1 = Rgb(M, l1), l0 = Ltms(M), r0 = Rtms(M); return out('sub', l0 * P(l1 / l0, q), r0 * P(r1 / r0, q)); }
  const g = giant(M); if (t <= g.tHe) { const L = g.LOf(t); return out('giant', L, Rgb(M, L)); }
  const tw = B * lifeRatio(M); if (t < tw) return null;
  const m = wdMass(M), L = 635 * m * P(0.02, 0.4) / P(15 * (t - tw + 0.1), 1.4), s = out('wd', L, wdRadius(m)); s.M = m; s.M0 = M; return s;
}
function turnoff(t) { let a = 0.3, b = 60; for (let i = 0; i < 60; i++) { const m = Math.sqrt(a * b); if (tMS(m) > t) a = m; else b = m; } const M = Math.sqrt(a * b), s = msStar(M, 0.999 * tMS(M)); return { M, L: s.L, T: teff(s.L, s.R) }; }
function cluster(t, n, seed) {
  const r = rng(seed || 7), out = [], a = 1.35, lo = P(0.45, -a), hi = P(30, -a), g = () => r() + r() + r() - 1.5;
  for (let i = 0; i < n; i++) { const M = P(lo + (hi - lo) * r(), -1 / a), eT = g() * 0.012, eL = g() * 0.05, s = star(M, t); if (s) out.push({ phase: s.phase, M, L: s.L * P(10, eL), T: s.T * P(10, eT) }); }
  return out;
}
function isochrone(t) { // main sequence and the climb to the giant branch
  const TO = turnoff(t).M, pts = []; for (let i = 0; i <= 160; i++) { const s = star(0.45 * P(TO / 0.45, i / 160) * 0.99999, t); if (s) pts.push(s); }
  if (TO < WD_MAX) { let a = TO, b = Math.min(WD_MAX, TO * 1.6); for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (giant(m).tHe > t) a = m; else b = m; } for (let i = 1; i <= 240; i++) { const s = star(TO + (a - TO) * (1 - P(1 - i / 240, 2)) * 0.999999, t); if (s && s.phase !== 'wd') pts.push(s); } }
  return pts;
}
const MYSTERY = [110, 800, 3500, 8000, 35, 300];                          // ages of the hidden clusters, Myr

/* ───────── 4 · a star held up by cold electrons ───────── */
const ED = { A: 6.0023e21, B: 9.7395e8 };                                  // SI: P = A f(x), ρ = μe B x³, x = p/(m_e c)
function dwarf(x0, rel, mue) {
  mue = mue || 2; const B = mue * ED.B, k = 2 * G * B / (8 * ED.A), g = u => rel === false ? 1 : Math.sqrt(1 + Math.max(0, u));
  const u0 = x0 * x0, r0 = Math.sqrt(6 * u0 / (k * g(u0) * 4 * Math.PI * B * P(x0, 3)));   // natural length
  let r = r0 * 1e-4, m = 4 / 3 * Math.PI * B * P(x0, 3) * r * r * r, u = u0 - k * g(u0) * m / r / 2;
  const f = (r, u, m) => [-k * m * g(u) / (r * r), 4 * Math.PI * r * r * B * P(Math.max(0, u), 1.5)];
  let last = [r, u, m];
  for (let i = 0; i < 20000 && u > 0; i++) {
    const a = f(r, u, m), h = Math.min(0.01 * r0 + 0.004 * r, Math.max(0.03 * u, 2e-6 * u0) / Math.abs(a[0]));
    const b = f(r + h / 2, u + h / 2 * a[0], m + h / 2 * a[1]), c = f(r + h / 2, u + h / 2 * b[0], m + h / 2 * b[1]), d = f(r + h, u + h * c[0], m + h * c[1]);
    last = [r, u, m]; u += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); m += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]); r += h;
  }
  const q = last[1] / (last[1] - u);
  return { M: m / SUN.M, R: (last[0] + (r - last[0]) * q) / 1e3, rho: B * P(x0, 3), v: x0 / Math.sqrt(1 + x0 * x0), x0 };
}
const wdTable = {};
function dwarfs(rel) { const k = rel === false ? 'n' : 'r'; if (!wdTable[k]) { const a = []; for (let i = 0; i <= 110; i++) a.push(dwarf(P(10, -0.6 + 3 * i / 110), rel)); wdTable[k] = a; } return wdTable[k]; }
const MCH = 5.836 / 4;
function dwarfOf(M, rel) { // the star of a given mass, or null when none exists
  if (rel !== false && M >= MCH * 0.99999) return null;
  let a = Math.log(0.05), b = Math.log(rel === false ? 50 : 3e4); if (dwarf(Math.exp(b), rel).M < M) return null;
  for (let i = 0; i < 45; i++) { const m = (a + b) / 2; if (dwarf(Math.exp(m), rel).M < M) a = m; else b = m; }
  return dwarf(Math.exp((a + b) / 2), rel);
}

/* ───────── 5 · the light after the explosion ───────── */
const DAY = 86400, MEV = 1.602176634e-13, NI = Math.LN2 / 6.075, CO = 8.975e-3, N56 = SUN.M / (55.94 * 1.66053907e-27);
const CO_HALF = Math.LN2 / CO, QL = 0.1194, QG = 3.606, QNI = 1.75;
const trapped = t => 1 - Math.exp(-0.033 * 7e4 * P(1e6 / DAY / t, 2));    // share of cobalt gamma rays caught in the debris
/* log10 of luminosity in erg/s, day t, nickel mass in solar masses */
function tail(t, m, opt) {
  opt = opt || {}; const l = opt.half ? Math.LN2 / opt.half : CO, f = opt.trap === false ? 1 : trapped(t);
  const co = l * NI / (NI - l) * (Math.exp(-l * t) - Math.exp(-NI * t)), ni = NI * Math.exp(-NI * t);
  return Math.log10(m * N56 / DAY * MEV * 1e7 * (co * (QL + QG * f) + ni * QNI * f));
}
const SN87A = [[132.1, 41.501], [157.1, 41.390], [201, 41.202], [254, 40.978], [293, 40.812], [347, 40.573], [399.7, 40.351], [455.7, 40.100], [518.1, 39.803], [616, 39.346], [698, 38.965], [793, 38.669]];
function misfit(m, opt, max) { const d = SN87A.filter(q => q[0] <= (max || 620)).map(q => tail(q[0], m, opt) - q[1]); return { rms: Math.sqrt(d.reduce((s, x) => s + x * x, 0) / d.length), first: d[0], last: d[d.length - 1] }; }

return { G, KB, MH, C, YR, MYR, SUN, EARTH_R, clamp, fmt, rng, CLOUD, cloud, TAU, FUEL, core, Tcentre, fuelLife, ATOM, gain, Lz, Rz, tBGB, tMS, msStar, giant, star, teff, turnoff, cluster, isochrone, MYSTERY, wdMass, wdRadius, WD_MAX, dwarf, dwarfs, dwarfOf, MCH, NI, CO, CO_HALF, trapped, tail, SN87A, misfit };
});
