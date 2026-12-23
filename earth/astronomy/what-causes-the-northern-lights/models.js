/* What causes the northern lights: the models behind the labs. UMD: window.AuroraModels in the browser, module.exports in Node.
   1 glow     energy left by a beam of electrons at each height (Fang et al. 2010 fit) in a tabulated NRLMSIS atmosphere,
              then the odds that an excited atom shines before it is hit
   2 mirror   an electron in a dipole field: mirror height, loss cone, and an electric push along the line
   3 tail     the minimal substorm model of Freeman & Morley (as described in Morley, Freeman & Tanskanen 2007)
   4 oval     equatorward edge against Kp, and how high the light stands above a city's horizon
   5 cme      drag-based travel from 21.5 solar radii to the Earth (Vrsnak et al. 2013; settings of Calogovic et al. 2021)
   6 ground   plane-wave electric field over uniform ground and the current in one long line */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.AuroraModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const RE = 6371, MU0 = 4e-7 * Math.PI, RSUN = 6.957e5, AU = 1.495979e8;           // km; km
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d = 0) { const s = Math.abs(x).toFixed(d), [a, b] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : ''); }
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let q = Math.imul(s ^ (s >>> 15), 1 | s); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }

/* ───────── 1 glow ───────── */
/* NRLMSIS 2.1 (pymsis 0.13): 15 January 2024 22:00 UT, 67 N 25 E, F10.7 = 150, Ap = 15.
   height km, density kg/m3, N2, O2, O per m3, temperature K */
const AIR = [[80,1.19e-5,1.94e20,5.2e19,1.18e16,216],[85,5.73e-6,9.3e19,2.49e19,2.93e17,204],[90,2.53e-6,4.09e19,1.09e19,4.75e17,203],[95,1.12e-6,1.81e19,4.74e18,4.51e17,204],[100,5.05e-7,8.18e18,2.05e18,3.8e17,196],[105,2.13e-7,3.46e18,7.96e17,2.78e17,201],[110,8.47e-8,1.39e18,2.84e17,1.65e17,234],[115,3.6e-8,5.91e17,1.07e17,9.42e16,296],[120,1.75e-8,2.89e17,4.64e16,5.76e16,373],[125,9.79e-9,1.61e17,2.31e16,3.85e16,454],[130,6.12e-9,1e17,1.3e16,2.79e16,527],[135,4.13e-9,6.72e16,7.93e15,2.13e16,589],[140,2.95e-9,4.76e16,5.14e15,1.69e16,644],[145,2.18e-9,3.49e16,3.48e15,1.38e16,691],[150,1.67e-9,2.64e16,2.44e15,1.15e16,732],[160,1.04e-9,1.6e16,1.3e15,8.39e15,798],[170,6.9e-10,1.03e16,7.51e14,6.36e15,848],[180,4.77e-10,6.88e15,4.58e14,4.95e15,886],[190,3.4e-10,4.71e15,2.9e14,3.94e15,914],[200,2.48e-10,3.29e15,1.9e14,3.17e15,936],[220,1.39e-10,1.66e15,8.58e13,2.12e15,964],[240,8.14e-11,8.67e14,4.06e13,1.45e15,981],[260,4.95e-11,4.61e14,1.97e13,1.01e15,990],[280,3.1e-11,2.48e14,9.71e12,7.07e14,996],[300,1.99e-11,1.35e14,4.84e12,4.98e14,999],[320,1.3e-11,7.37e13,2.43e12,3.53e14,1000],[340,8.69e-12,4.05e13,1.22e12,2.5e14,1000],[360,5.88e-12,2.24e13,6.21e11,1.78e14,1000],[380,4.03e-12,1.24e13,3.16e11,1.27e14,1000],[400,2.8e-12,6.89e12,1.62e11,9.1e13,1000],[420,1.96e-12,3.85e12,8.32e10,6.52e13,1000],[440,1.39e-12,2.16e12,4.29e10,4.69e13,1000],[460,9.88e-13,1.21e12,2.22e10,3.37e13,1000],[480,7.09e-13,6.84e11,1.16e10,2.43e13,1000],[500,5.12e-13,3.87e11,6.04e9,1.76e13,1000]];
function air(z) {
  z = clamp(z, 80, 500); let i = 1; while (i < AIR.length - 1 && AIR[i][0] < z) i++;
  const a = AIR[i - 1], b = AIR[i], f = (z - a[0]) / (b[0] - a[0]), g = k => Math.exp(Math.log(a[k]) * (1 - f) + Math.log(b[k]) * f);
  const n2 = g(2) * 1e-6, o2 = g(3) * 1e-6, o = g(4) * 1e-6, T = a[5] * (1 - f) + b[5] * f, m = (28 * n2 + 32 * o2 + 16 * o) / (n2 + o2 + o) * 1.6605e-24;
  return { rho: g(1) * 1e-3, n2, o2, o, n: n2 + o2 + o, T, H: 1.380649e-16 * T / (m * 980.665 * (RE / (RE + z)) ** 2) };   // g, cm-3, K, cm
}
const P = [[1.24616,1.45903,-0.242269,0.0595459],[2.23976,-4.22918e-7,0.0136458,0.00253332],[1.41754,0.144597,0.0170433,6.39717e-4],[0.248775,-0.150890,6.30894e-9,0.00123707],[-0.465119,-0.105081,-0.0895701,0.0122450],[0.386019,0.00175430,-7.42960e-4,4.60881e-4],[-0.645454,8.49555e-4,-0.0428581,-0.00299302],[0.948930,0.197385,-0.00250660,-0.00206938]];
/* ion pairs per cm3 per second at height z for a beam of E keV carrying 1 keV/cm2/s */
function ions(E, z) {
  const a = air(z), l = Math.log(E), c = P.map(p => Math.exp(p[0] + p[1] * l + p[2] * l * l + p[3] * l * l * l)), y = 2 / E * Math.pow(a.rho * a.H / 6e-6, 0.7);
  return (c[0] * Math.pow(y, c[1]) * Math.exp(-c[2] * Math.pow(y, c[3])) + c[4] * Math.pow(y, c[5]) * Math.exp(-c[6] * Math.pow(y, c[7]))) / a.H / 0.035;
}
/* rates per second: O(1D) and O(1S) emission; loss coefficients cm3/s */
const RED2 = 1 / (5.6511e-3 + 1.82339e-3);                                    // seconds: O(1D) with a second published set of transition rates
const LIFE = { red: 1 / (7.1e-3 + 2.2e-3), green: 1 / 1.26, blue: 270e-9 };
function shine(z) {                                    // share that shines before being robbed by a collision
  const a = air(z), kd = 2e-11 * Math.exp(107.8 / a.T) * a.n2 + 2.9e-11 * Math.exp(67.5 / a.T) * a.o2 + (3.73 + 0.11965 * Math.sqrt(a.T) - 6.5898e-4 * a.T) * 1e-12 * a.o;
  const ks = 4e-12 * Math.exp(-865 / a.T) * a.o2; return { red: 1 / (1 + kd * LIFE.red), green: 1 / (1 + ks * LIFE.green), blue: 1, hitsRed: kd };
}
const hand = a => 0.75 * 2.8e-11 * a.o / (2.8e-11 * a.o + 2.3e-12 * a.o2 + 0.38);   // excited N2(A) that passes its energy to an oxygen atom
function glowAt(E, z) { const a = air(z), q = ions(E, z), s = shine(z), x = a.n2 / a.n; return { green: q * x * hand(a) * s.green, red: q * a.o / a.n * s.red, blue: q * x }; }
function glow(E) {
  const rows = []; for (let z = 80; z <= 500; z += 1) rows.push(Object.assign({ z }, glowAt(E, z)));
  const out = { rows }; let top = 0;
  for (const k of ['green', 'red', 'blue']) { let b = rows[0], s = 0; for (const r of rows) { if (r[k] > b[k]) b = r; s += r[k]; } const hi = rows.filter(r => r[k] >= b[k] / 2); out[k] = { peak: b.z, max: b[k], sum: s, lo: hi[0].z, hi: hi[hi.length - 1].z }; top = Math.max(top, b[k]); }
  out.top = top; return out;
}

/* ───────── 2 mirror ───────── */
const B0 = 3.0e-5;                                                       // tesla, equatorial surface field of the model dipole
const ME = 9.109e-31, QE = 1.602e-19;
const speed = keV => { const g = 1 + keV / 511; return 2.998e5 * Math.sqrt(1 - 1 / (g * g)); };   // km/s, electron
const shell = lat => 1 / Math.cos(lat * Math.PI / 180) ** 2;             // field line that leaves the ground at this latitude
const along = (L, lam) => ({ r: L * Math.cos(lam) ** 2, k: Math.sqrt(4 - 3 * Math.cos(lam) ** 2) / Math.cos(lam) ** 6 });   // radius (Earths), field over its equatorial value
const lamAt = (L, r) => Math.acos(Math.sqrt(Math.min(1, r / L)));
const TOP = 1 + 100 / RE, PUSH_R = 2.5;                                  // the air begins at 100 km; the push sits 1.5 Earth radii up
function mirror({ lat = 67, pitch = 20, keV = 1, volt = 0 } = {}) {
  const L = shell(lat), a = pitch * Math.PI / 180, s2 = Math.sin(a) ** 2, kAir = along(L, lamAt(L, TOP)).k, kPush = along(L, lamAt(L, PUSH_R)).k;
  const free = 1 / kAir, cone2 = Math.min((1 + volt / keV) / kAir, volt > 0 ? 1 / kPush : 1 / kAir), hit = s2 <= Math.max(free, cone2);
  // energy left along the line at field ratio k: keV + push (if below the push) - keV s2 k
  const ok = lam => { const q = along(L, lam); return keV + (q.r <= PUSH_R ? volt : 0) - keV * s2 * q.k; };
  const end = lamAt(L, TOP); let lo = 0, hi = end;
  if (!hit) { const stop = ok(lamAt(L, PUSH_R) - 1e-9) > 0 ? null : 1; if (stop) hi = lamAt(L, PUSH_R); else lo = lamAt(L, PUSH_R); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (ok(m) > 0) lo = m; else hi = m; } }
  const lamM = hit ? end : (lo + hi) / 2, v = speed(keV), N = 1500, path = [{ lam: 0, t: 0 }]; let t = 0;
  for (let i = 0; i < N; i++) { const u = 1 - (1 - (i + 0.5) / N) ** 2, lam = lamM * u, dl = lamM * ((1 - i / N) ** 2 - (1 - (i + 1) / N) ** 2), ds = L * RE * Math.cos(lam) * Math.sqrt(1 + 3 * Math.sin(lam) ** 2) * dl, vp = v * Math.sqrt(Math.max(1e-9, ok(lam) / keV)); t += ds / vp; path.push({ lam: lamM * (1 - (1 - (i + 1) / N) ** 2), t }); }
  return { L, hit, lamM, alt: (L * Math.cos(lamM) ** 2 - 1) * RE, bounce: 4 * t, path, cone: Math.asin(Math.sqrt(Math.max(free, cone2))) * 180 / Math.PI, cone0: Math.asin(Math.sqrt(free)) * 180 / Math.PI,
    share: 1 - Math.sqrt(1 - Math.max(free, cone2)), share0: 1 - Math.sqrt(1 - free), ratio: kAir, arrive: keV + volt };
}
const lineXY = (L, lam) => { const r = L * Math.cos(lam) ** 2; return [r * Math.cos(lam), r * Math.sin(lam)]; };

/* ───────── 3 tail ───────── */
const D = 2.69 * 3600, L0 = 10 * RE * 1e3, AEFF = 4 * Math.PI * L0 * L0;    // recurrence time s (Freeman & Morley 2004); length scale of Koskinen & Tanskanen 2002
const power = (south, v) => (south > 0 ? AEFF * v * 1e3 * (south * 1e-9) ** 2 / MU0 : 0);   // watts; field straight north or south, so sin^4 is 0 or 1
function tail({ south = 5, v = 400, gusty = false, seed = 4, hours = 24 } = {}) {
  const dt = 60, U = rng(seed), rows = []; let g = 0, E = 0, start = null; const on = [];
  const gauss = () => Math.sqrt(-2 * Math.log(1 - U())) * Math.cos(2 * Math.PI * U()), tau = 3600, sd = 3.5;   // own setting: gusts of 3.5 nT that last about an hour
  E = -0.5 * D * power(south, v); if (E === 0) E = -0.5 * D * power(3, v);
  start = E;
  for (let i = 0; i <= hours * 60; i++) {
    const s = south + (gusty ? g : 0), p = power(s, v); rows.push({ h: i / 60, E, s, p });
    E += p * dt; if (E >= 0 && p > 0) { on.push({ h: i / 60, W: D * p }); rows.push({ h: i / 60, E: 0, s, p }); E -= D * p; }
    if (gusty) g += -g * dt / tau + sd * Math.sqrt(2 * dt / tau) * gauss();
  }
  const gaps = on.slice(1).map((o, i) => o.h - on[i].h), mean = q => (q.length ? q.reduce((a, b) => a + b, 0) / q.length : null);
  return { rows, on, start, gaps, wait: mean(gaps), W: mean(on.map(o => o.W)), p: mean(rows.map(r => r.p)) };
}

/* ───────── 4 oval ───────── */
/* geographic latitude and longitude; magnetic latitude from AACGM-v2 at 110 km for 1 January 2026 (aacgmv2 2.7.1) */
const CITIES = [['tromso',69.65,18.96,67.2],['fairbanks',64.84,-147.72,65.2],['yellowknife',62.45,-114.37,68.6],['reykjavik',64.15,-21.94,64.2],['edinburgh',55.95,-3.19,53.1],['toronto',43.65,-79.38,52.5],['london',51.51,-0.13,47.7],['chicago',41.88,-87.63,51.4],['paris',48.86,2.35,44.4],['mohe',53.48,122.37,49.0],['dallas',32.78,-96.8,42.4],['harbin',45.8,126.53,40.9],['beijing',39.9,116.4,35.6],['shanghai',31.23,121.47,26.6],['hobart',-42.88,147.33,-53.7],['queenstown',-45.03,168.66,-52.6],['melbourne',-37.81,144.96,-48.6]].map(c => ({ id: c[0], lat: c[1], lon: c[2], mag: c[3] }));
const edge = kp => 66 - 2 * kp;                                           // NOAA SWPC, "Tips on viewing the aurora"
const horizon = h => Math.acos(RE / (RE + h)) * 180 / Math.PI;            // degrees of arc from which light at height h touches the horizon
const rise = (deg, h) => { const d = deg * Math.PI / 180; return deg < 1e-6 ? 90 : Math.atan((Math.cos(d) - RE / (RE + h)) / Math.sin(d)) * 180 / Math.PI; };   // degrees above the horizon
const GREEN = 115, RED = 250;                                             // heights used for the two colours, km
function view(mag, kp) { const m = Math.abs(mag), e = edge(kp), gap = Math.max(0, e - m); return { edge: e, gap, km: gap * Math.PI / 180 * RE, green: rise(gap, GREEN), red: rise(gap, RED) }; }
const needKp = (mag, h) => clamp(Math.ceil((66 - Math.abs(mag) - horizon(h)) / 2 * 3 - 1e-9) / 3, 0, 99);
const dipoleLat = (lat, lon) => { const r = Math.PI / 180, a = lat * r, p = 80.85 * r, d = (lon + 72.76) * r; return Math.asin(Math.sin(a) * Math.sin(p) + Math.cos(a) * Math.cos(p) * Math.cos(d)) / r; };   // geomagnetic pole 2025, BGS

/* ───────── 5 cme ───────── */
const R0 = 21.5 * RSUN, L1 = 1.6e6, GAMMA = 1e-8, MISS = 13;              // km; km (SWPC); 1/km; hours, mean absolute error of arrival forecasts (Kay et al. 2024: 13.2)
function fly(v0, w = 350, gamma = GAMMA) {
  const d = v0 - w, s = Math.sign(d), lead = (R0 - RSUN) / v0;              // the first stretch at launch speed
  const at = t => ({ r: s === 0 ? R0 + w * t : R0 + w * t + s / gamma * Math.log(1 + gamma * Math.abs(d) * t), v: w + d / (1 + gamma * Math.abs(d) * t) });
  let lo = 0, hi = 3e6; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (at(m).r < AU) lo = m; else hi = m; }
  const t = (lo + hi) / 2, end = at(t), pts = [[0, RSUN]]; for (let i = 0; i <= 60; i++) { const q = t * i / 60; pts.push([(lead + q) / 3600, at(q).r]); }
  return { hours: (lead + t) / 3600, fromR0: t / 3600, v: end.v, warn: L1 / end.v / 60, pts };
}

/* ───────── 6 ground ───────── */
const LINE = { r: 2.13 / 41, end: 0.6 };                                   // ohm per km and ohm at each end (Blake et al. 2016: averages for the Irish network)
const RAMP = 120;                                                          // seconds of steady change, own setting
const efield = (rate, rho, T = RAMP) => 2 * (rate * 1e-9 / 60) * Math.sqrt(T) / Math.sqrt(Math.PI * MU0 / rho) * 1000;   // V/km at the end of the ramp
const current = (E, km, line = LINE) => E * km / (line.r * km + 2 * line.end);

return { RE, RSUN, AU, clamp, fmt, rng, AIR, air, ions, LIFE, shine, glow, glowAt, B0, ME, QE, speed, shell, along, lamAt, TOP, PUSH_R, mirror, lineXY, D, AEFF, power, tail, CITIES, edge, horizon, rise, GREEN, RED, view, needKp, dipoleLat, R0, L1, GAMMA, MISS, RED2, fly, LINE, RAMP, efield, current };
});
