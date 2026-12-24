/* Why volcanoes erupt: the page's models. Pure functions, no DOM. window.VolcanoModels / module.exports. */
(function (root) {
'use strict';
const COLUMNS = typeof module !== 'undefined' && module.exports ? require('./columns.js') : root.VolcanoColumns;
const G = 9.81, RG = 461.5 /* J/kg/K, steam */, ATM = 101325;
const fmt = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
const bisect = (f, a, b, n) => { for (let i = 0; i < (n || 60); i++) { const m = (a + b) / 2; if (f(m)) a = m; else b = m; } return (a + b) / 2; }; // f true below the answer

/* ── ch1: when does mantle rock begin to melt? Dry solidus of Hirschmann 2000 (abstract), P in GPa, °C ── */
const solidus = P => 1120.661 + 132.899 * P - 5.104 * P * P;
const MANTLE = { rho: 3300, Tp: 1350, slope: 0.3 };                    // page's own: surface-equivalent temperature and cooling of rising solid rock, °C per km
const gpaAt = km => MANTLE.rho * G * km * 1000 / 1e9;
const rising = km => MANTLE.Tp + MANTLE.slope * km;
const meltDepth = () => bisect(km => rising(km) > solidus(gpaAt(km)), 0, 200);

/* ── ch2: water dissolved in melt. Liu, Zhang and Behrens 2005, as printed in Gonnermann and Manga 2012, eq. 4.1. P in Pa, T in K, result in wt% ── */
function sol(P, T) { const p = Math.max(P, 0) / 1e6, r = Math.sqrt(p); return 0.0012439 * p * r + (354.94 * r + 9.623 * p - 1.5223 * p * r) / T; }
const PARCEL = { rock: 2600, melt: 2400, T: 850 + 273.15 };
function parcel(water, depth) {                                        // water in wt%, depth in m; gas stays with the melt
  const P = PARCEL.rock * G * depth + ATM, dis = Math.min(water, sol(P, PARCEL.T)), n = (water - dis) / 100;
  const vg = n * RG * PARCEL.T / P, vm = (1 - n) / PARCEL.melt;        // m³ per kg of magma
  return { P, dis, free: water - dis, phi: vg / (vg + vm), vol: (vg + vm) * PARCEL.melt };
}
const firstBubble = water => bisect(z => sol(PARCEL.rock * G * z + ATM, PARCEL.T) < water, 0, 40000);

/* ── ch3: thickness of melt. Giordano, Russell and Dingwell 2008. w: oxides in wt%, h2o in wt%, T in K ── */
const MW = { SiO2: 60.085, TiO2: 79.88, Al2O3: 101.96, FeO: 71.85, MnO: 70.94, MgO: 40.3, CaO: 56.08, Na2O: 61.98, K2O: 94.2, P2O5: 141.94, H2O: 18.015 };
const MELT = {                                                         // typical round compositions, chosen for this page
  basalt: { SiO2: 50, TiO2: 2.5, Al2O3: 13.5, FeO: 11.2, MnO: 0.17, MgO: 7.5, CaO: 11.2, Na2O: 2.3, K2O: 0.45, P2O5: 0.25 },
  rhyolite: { SiO2: 75, TiO2: 0.1, Al2O3: 13.5, FeO: 1.2, MnO: 0.05, MgO: 0.1, CaO: 0.9, Na2O: 3.9, K2O: 4.8, P2O5: 0.02 }
};
function mix(s) { const k = (s - 50) / 25, o = {}; for (const q in MELT.basalt) o[q] = MELT.basalt[q] * (1 - k) + MELT.rhyolite[q] * k; return o; }
function grd(w, h2o) {
  let s = 0, t = 0; const m = {}, K = Object.keys(MW); for (const k in w) s += w[k];
  for (const k of K) { m[k] = (k === 'H2O' ? h2o : (w[k] || 0) / s * (100 - h2o)) / MW[k]; t += m[k]; } for (const k of K) m[k] *= 100 / t;
  const V = m.H2O, TA = m.TiO2 + m.Al2O3, FM = m.FeO + m.MnO + m.MgO, NK = m.Na2O + m.K2O;
  const B = 159.6 * (m.SiO2 + m.TiO2) - 173.3 * m.Al2O3 + 72.1 * (m.FeO + m.MnO + m.P2O5) + 75.7 * m.MgO - 39 * m.CaO - 84.1 * (m.Na2O + V) + 141.5 * (V + Math.log(1 + V)) - 2.43 * (m.SiO2 + m.TiO2) * FM - 0.91 * (m.SiO2 + TA + m.P2O5) * (NK + V) + 17.6 * m.Al2O3 * NK;
  const C = 2.75 * m.SiO2 + 15.7 * TA + 8.3 * FM + 10.2 * m.CaO - 12.3 * NK - 99.5 * Math.log(1 + V) + 0.3 * (m.Al2O3 + FM + m.CaO - m.P2O5) * (NK + V);
  return { A: -4.55, B, C };
}
const logEta = (w, h2o, T) => { const g = grd(w, h2o); return g.A + g.B / (T - g.C); };
const HONEY = 18.96;                                                   // Pa·s at 20.6 °C, the value of how-fluids-flow

/* ── ch4: steady flow up a pipe, one dimension, one temperature, gas moving with the melt except for the share that leaks ── */
const PIPE = { L: 6000, R: 3, rm: 2500, wall: 2550, f: 0.0025, k: 0.01, G: 1e10, T: { basalt: 1150 + 273.15, rhyolite: 850 + 273.15 } };
const viscTable = {}; function visc(kind, h2o) {                       // looked up in a fine table, because the solver asks thousands of times
  const t = viscTable[kind] || (viscTable[kind] = Array.from({ length: 701 }, (_, i) => logEta(MELT[kind], i / 100, PIPE.T[kind]))), x = Math.max(0, Math.min(6.999, h2o)) * 100, i = Math.floor(x);
  return Math.pow(10, t[i] + (t[i + 1] - t[i]) * (x - i));
}
function shoot(o, q, rec) {                                            // q: kg per m² per second. Integrates up from the magma chamber.
  const T = PIPE.T[o.kind], R = o.R || PIPE.R, L = PIPE.L, eta = o.eta ? () => o.eta : w => visc(o.kind, w), f = o.f == null ? PIPE.f : o.f;
  let P = PIPE.wall * G * L + ATM, z = 0, frag = null; const P0 = P, w0 = Math.min(o.water, sol(P, T)), start = (o.water - w0) * (1 - o.leak); let dis = w0;
  const keep = () => 1 - o.leak, rel = (p, d, F, Fd) => (F == null ? start + (w0 - Math.min(d, sol(p, T))) * keep() : F + Fd - Math.min(Fd, sol(p, T))); // free gas, wt%
  const rho = p => { const n = rel(p, w0, frag && frag.free, frag && frag.dis) / 100; return 1 / (n * RG * T / p + (1 - n) / PIPE.rm); };
  const pts = [], state = () => { const r = rho(P), n = rel(P, w0, frag && frag.free, frag && frag.dis) / 100; return { z, P, u: q / r, r, phi: n * RG * T / P * r }; };
  for (let i = 0; i < 60000; i++) {
    const s = state(); dis = Math.min(dis, sol(P, T));
    const dr = (rho(P * 1.0005) - rho(P * 0.9995)) / (P * 0.001), M2 = s.u * s.u * dr;
    if (rec) pts.push([z, P, s.u, s.phi, dis, frag ? 1 : 0]);
    if (M2 >= 1) return { end: 'choke', pts, frag, M: 1, ...s };
    if (P <= ATM) return { end: 'atm', pts, frag, M: Math.sqrt(M2), ...s };
    const e = eta(dis), fr = (frag ? 0 : 8 * e * s.u / (R * R)) + f * s.r * s.u * s.u / R, g = (s.r * G + fr) / (1 - M2), du = s.u / s.r * dr * g;
    if (!frag && du * e > PIPE.k * PIPE.G) frag = { z, P, phi: s.phi, free: rel(P, w0), dis: Math.min(w0, sol(P, T)) };
    if (L - z < 1e-4) return { end: 'top', pts, frag, M: Math.sqrt(M2), ...s };
    const h = Math.min(20, L - z, 0.004 * P * Math.min(1, (1 - M2) * 4) / g + 1e-5); P = Math.max(P - g * h, ATM * 0.99999); z += h;
  }
  return { end: 'steps', pts, frag, M: 0, ...state() };
}
const FAST = 14;                                                       // m/s: enough to be thrown about 10 m up
function conduit(o) {
  const lq = bisect(m => shoot(o, Math.pow(10, m)).end === 'top', -5, 6, 48), q = Math.pow(10, lq - 1e-9), r = shoot(o, q, true), R = o.R || PIPE.R;
  r.q = q; r.rate = q * Math.PI * R * R; r.up = r.u * r.u / (2 * G);
  r.kind = r.frag ? (r.u >= FAST ? 'blast' : 'puff') : (r.u >= FAST ? 'fountain' : 'flow');
  return r;
}

/* ── ch5: a cone built from layers, round and symmetric. Lava stops where its weight along the slope equals its strength; ash rolls to its resting angle. Both keep the volume exactly ── */
const CONE = { rho: 2500, rest: 33 * Math.PI / 180, n: 400, vol: 1e7 };
const vol = (h, dr) => { let v = 0; for (let i = 0; i < h.length; i++) v += h[i] * (2 * i + 1) * Math.PI * dr * dr; return v; };
function lavaOn(bed, V, tau, dr) {                                     // find how far the lava front gets
  const k = tau / (CONE.rho * G) * dr, N = bed.length, make = x => { const h = new Float64Array(N), n = Math.floor(x); let s = bed[Math.min(N - 1, n + 1)]; for (let i = Math.min(N - 1, n); i >= 0; i--) { const d = s - bed[i], kk = i === n ? k * (x - n) : k; h[i] = Math.max(0, (d + Math.sqrt(d * d + 4 * kk)) / 2); s = bed[i] + h[i]; } return h; };
  const x = bisect(q => vol(make(q), dr) < V, 0, N - 1.001, 50); return make(x);
}
function ashOn(bed, V, dr) {
  const make = H => Float64Array.from(bed, (b, i) => Math.max(0, H - Math.tan(CONE.rest) * (i + 0.5) * dr - b));
  return make(bisect(H => vol(make(H), dr) < V, 0, bed[0] + 5000, 60));
}
const isAsh = (i, share) => Math.floor((i + 1) * share + 1e-9) > Math.floor(i * share + 1e-9); // spreads the ash layers evenly
function cone(layers, share, logTau) {
  let R = 1500, out = null;
  for (;;) {
    const dr = R / CONE.n, s = new Float64Array(CONE.n), hist = []; let put = 0;
    for (let i = 0; i < layers; i++) { const a = isAsh(i, share), h = a ? ashOn(s, CONE.vol, dr) : lavaOn(s, CONE.vol, Math.pow(10, logTau), dr); for (let j = 0; j < s.length; j++) s[j] += h[j]; put += CONE.vol; hist.push([Array.from(s), a]); }
    let foot = 0; for (let j = 0; j < s.length; j++) if (s[j] > 0.3) foot = j + 1;
    out = { s: Array.from(s), hist, dr, put, vol: vol(s, dr), H: s[0], foot: foot * dr, slope: foot ? Math.atan(s[0] / (foot * dr)) * 180 / Math.PI : 0 };
    if (foot < CONE.n * 0.9) return out; R *= 1.8;
  }
}

/* ── ch6: how high does the ash go? Aubry and others 2023, eq. 1; rate in kg/s, height of the top above the vent in km ── */
const colH = rate => 0.345 * Math.pow(rate, 0.226), colLog = lg => colH(Math.pow(10, lg));
const ratios = COLUMNS.map(e => e[3] / colLog(e[2])).sort((a, b) => a - b), quant = p => ratios[Math.round(p * (ratios.length - 1))];
const BAND = [quant(0.05), quant(0.95)];

/* ── ch10: invented volcanoes, one alarm line. Signal: standard bell curve, shifted by d for those that will erupt ── */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const NVOLC = 200;
function unrest(seed, d, steam) {                                      // half erupt; `steam` is the share of eruptions that give no extra signal
  const r = rng(seed), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  return Array.from({ length: NVOLC }, (_, i) => { const erupt = i % 2 === 0, x = g(), quiet = r() < steam; return { erupt, quiet: erupt && quiet, x: x + (erupt && !quiet ? d : 0) }; });
}
function alarm(list, line) { const c = { hit: 0, miss: 0, falseA: 0, calm: 0 }; for (const v of list) c[v.erupt ? (v.x >= line ? 'hit' : 'miss') : (v.x >= line ? 'falseA' : 'calm')]++; return c; }

const M = { fmt, G, RG, ATM, bisect, solidus, MANTLE, gpaAt, rising, meltDepth, sol, PARCEL, parcel, firstBubble, MELT, mix, grd, logEta, HONEY, PIPE, visc, shoot, conduit, FAST, CONE, cone, lavaOn, ashOn, vol, isAsh, COLUMNS, colH, colLog, BAND, ratios, rng, unrest, alarm, NVOLC };
if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.VolcanoModels = M;
})(typeof window !== 'undefined' ? window : globalThis);
