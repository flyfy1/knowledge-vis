/* How Water Treatment and Water Towers Work: the page's models. Pure functions, no DOM. SI units unless a name says otherwise. */
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.WaterModels = factory(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const G9 = 9.81, RHO = 1000, KB = 1.380649e-23, SECDAY = 86400;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.'); };
const sig = (x, k = 2) => { if (!(x > 0)) return '0'; const d = Math.max(0, k - 1 - Math.floor(Math.log10(x))), r = Number(x.toPrecision(k)); return fmt(r, Math.min(d, 12)); };
/* viscosity of water, Pa s, T in °C (Vogel form) */
const mu = T => 2.414e-5 * Math.pow(10, 247.8 / (T + 133.15));

/* ── ch2: settling ─────────────────────────────────────────── */
const CLAY = 1650, FRACTAL = 2.35, D0 = 1e-6;                  // extra density of clay kg/m3; floc fractal dimension; size of one grain, m
const flocDrho = d => CLAY * Math.pow(Math.max(d, D0) / D0, FRACTAL - 3);
const stokes = (d, drho, T = 20) => drho * G9 * d * d / (18 * mu(T));
function settle(d, drho, T = 20) {                              // Schiller-Naumann drag, same as Stokes when Re is small
  let v = stokes(d, drho, T); for (let i = 0; i < 80; i++) { const Re = RHO * v * d / mu(T); v = 0.5 * v + 0.5 * stokes(d, drho, T) / (1 + 0.15 * Math.pow(Re, 0.687)); } return v;
}
const caught = (v, rate) => Math.min(1, v / rate);              // ideal horizontal tank; rate = Q/A in m/s

/* ── ch3: clean-bed filter, Yao et al. 1971 ────────────────── */
const PORE = 0.4, GERM = 50;                                    // porosity; extra density of the caught particle, kg/m3
function collect({ dp, dc, U, T = 20, drho = GERM }) {
  const D = KB * (T + 273.15) / (3 * Math.PI * mu(T) * dp), Pe = dc * U / D;
  const diff = Math.min(1, 4.04 * Math.pow(Pe, -2 / 3)), touch = 1.5 * (dp / dc) ** 2, fall = stokes(dp, drho, T) / U;
  return { diff, touch, fall, sum: Math.min(1, diff + touch + fall) };
}
const pass = o => Math.exp(-1.5 * (1 - PORE) * (o.stick == null ? 1 : o.stick) * collect(o).sum * o.L / o.dc);
function weakest(o) { let b = null; for (let i = 0; i <= 400; i++) { const dp = Math.pow(10, -8 + 3.5 * i / 400), p = pass({ ...o, dp, stick: 1 }); if (!b || p > b.p) b = { dp, p }; } return b; }

/* ── ch4: CT, free chlorine. EPA 815-R-20-003 ───────────────── */
// Giardia: regression of Smith, Clark et al. as printed by EPA, for 3 logs. T °C, C mg/L; result mg min/L
const giardia3 = (C, T, pH) => T < 12.5 ? 0.353 * 3 * (12.006 + Math.exp(2.46 - 0.073 * T + 0.125 * C + 0.389 * pH)) : 0.361 * 3 * (-2.261 + Math.exp(2.69 - 0.065 * T + 0.111 * C + 0.361 * pH));
const VIRUS4 = [[0.5, 12], [5, 8], [10, 6], [15, 4], [20, 3], [25, 2]];   // 4 logs, pH 6 to 9
function virus4(T) { if (T <= 0.5) return 12; for (let i = 1; i < VIRUS4.length; i++) { const [a, x] = VIRUS4[i - 1], [b, y] = VIRUS4[i]; if (T <= b) return x + (y - x) * (T - a) / (b - a); } return 2; }
function kill({ C, time, bf, T, pH }) { const ct = C * time * bf; return { ct, g: 3 * ct / giardia3(C, T, pH), v: 4 * ct / virus4(T) }; }

/* ── ch5: chlorine on the way. EPANET 2 manual, appendix D ──── */
const DCL = 1.21e-9;                                            // diffusivity of chlorine, m2/s
const bulk = (k20, T) => k20 * Math.pow(1.1, T - 20);           // per day
function kf(v, d, T) { const nu = mu(T) / RHO, Re = v * d / nu, Sc = nu / DCL; return (Re < 2300 ? 3.65 : 0.0149 * Math.pow(Re, 0.88) * Math.pow(Sc, 1 / 3)) * DCL / d; }
function decay({ k20 = 0.5, T, kw, d, v }) { const b = bulk(k20, T) / SECDAY, w = kw / SECDAY, f = kf(v, d, T), wall = w > 0 ? 4 / d * w * f / (w + f) : 0; return { bulk: b, wall, k: b + wall }; }   // per second
const residual = (C0, o, x) => C0 * Math.exp(-decay(o).k * x / o.v);
const reach = (C0, o, limit) => C0 <= limit ? 0 : Math.log(C0 / limit) * o.v / decay(o).k;

/* ── ch6: head, Hazen-Williams, a day of a water tower ──────── */
const headloss = (Q, d, L, C = 120) => 10.67 * L * Math.pow(Math.abs(Q), 1.852) / (Math.pow(C, 1.852) * Math.pow(d, 4.871));
const kPa = h => RHO * G9 * h / 1000;
const FLOOR = 3, NEED = 10;                                     // metres per floor; head wanted at the tap (0.1 MPa)
const floorHead = n => (n - 1) * FLOOR + 1 + NEED;              // head needed in the street for floor n, tap 1 m above the floor
const topFloor = h => Math.max(0, Math.floor((h - 1 - NEED) / FLOOR) + 1);
const SHAPE = [0.35, 0.3, 0.3, 0.3, 0.4, 0.7, 1.25, 1.7, 1.6, 1.25, 1.1, 1.1, 1.2, 1.05, 0.95, 0.95, 1.05, 1.3, 1.6, 1.7, 1.5, 1.25, 0.8, 0.5];
const MEAN = SHAPE.reduce((a, b) => a + b, 0) / 24;
const demand = h => { const i = Math.floor(h) % 24, f = h - Math.floor(h); return (SHAPE[i] + (SHAPE[(i + 1) % 24] - SHAPE[i]) * f) / MEAN; };
const TOWN = { people: 20000, litres: 150, L: 2000, depth: 5 };
const QBAR = TOWN.people * TOWN.litres / 1000 / SECDAY;
/* pump = pumping capacity as a multiple of mean demand; vol in m3; H = height of the tank floor above the street; d = main. Step one minute, shows day 4. */
function tower({ pump, vol, H, d, people = 1, C = 120 }) {        // people = town size as a multiple of TOWN.people; C = Hazen-Williams roughness
  const dt = 60, N = 1440, out = []; let V = vol, spill = 0, short = 0, used = 0, given = 0, start = 0;
  for (let i = 0; i < 4 * N; i++) {
    const h = (i % N) / 60, q = QBAR * people * demand(h), day = i >= 3 * N; if (i === 3 * N) start = V;
    let inn = QBAR * people * pump, supply = q;
    if (V + (inn - q) * dt > vol) inn = q + (vol - V) / dt;                        // tank full: the pump throttles
    if (V + (inn - q) * dt < 0) { supply = inn + V / dt; }
    V = clamp(V + (inn - supply) * dt, 0, vol);
    const lack = supply < q * 0.999, level = H + (vol ? TOWN.depth * V / vol : 0), head = lack ? 0 : level - headloss(q, d, TOWN.L, C);
    if (day) { out.push({ h, q, inn, V, level, head, lack }); used += supply * dt; given += inn * dt; if (lack) short += dt / 3600; }
  }
  const heads = out.filter(p => !p.lack).map(p => p.head), lo = heads.length ? Math.min(...heads) : 0;
  return { out, short, low: short ? 0 : lo, high: Math.max(...out.map(p => p.head)), minV: Math.min(...out.map(p => p.V)), used, given, start, end: V, floors: short ? 0 : topFloor(lo) };
}
const PEAK = Math.max(...SHAPE) / MEAN;
const lift = (h, eff = 0.7) => RHO * G9 * h / 3.6e6 / eff;       // kWh per m3

/* ── ch7: leaks and water hammer ───────────────────────────── */
const leak = (hole, head, cd = 0.6) => cd * Math.PI / 4 * hole * hole * Math.sqrt(2 * G9 * head);   // m3/s
const PIPE = { steel: { E: 200e9, ratio: 50 }, plastic: { E: 1e9, ratio: 17 }, pvc: { E: 3e9, ratio: 17 } };                    // stiffness Pa; diameter over wall
const wave = m => 1 / Math.sqrt(RHO * (1 / 2.2e9 + PIPE[m].ratio / PIPE[m].E));
const jouk = (c, dv) => c * dv / G9;                            // metres of head
/* Method of characteristics. A tank with fixed head at x = 0, a valve at x = L whose opening falls linearly to zero in Tc. No friction. */
function hammer({ v0, Tc, L, mat, H0 = 40, N = 40, periods = 6 }) {
  const c = wave(mat), dt = L / N / c, B = c / G9, end = Math.max(periods * 2 * L / c, Tc + 4 * L / c), steps = Math.ceil(end / dt);
  let H = new Float64Array(N + 1).fill(H0), V = new Float64Array(N + 1).fill(v0); const K = v0 * v0 / H0, trace = [[0, H0]]; let hi = H0, lo = H0;
  for (let s = 1; s <= steps; s++) {
    const t = s * dt, h = new Float64Array(N + 1), v = new Float64Array(N + 1);
    for (let i = 1; i < N; i++) { const p = H[i - 1] + B * V[i - 1], m = H[i + 1] - B * V[i + 1]; h[i] = (p + m) / 2; v[i] = (p - m) / (2 * B); }
    h[0] = H0; v[0] = (H0 - (H[1] - B * V[1])) / B;
    const p = H[N - 1] + B * V[N - 1], o = Tc > 0 ? Math.max(0, 1 - t / Tc) : 0, k = o * o * K;    // v^2 = k h, h = p - B v
    v[N] = k > 0 && p > 0 ? (-k * B + Math.sqrt(k * k * B * B + 4 * k * p)) / 2 : 0; h[N] = p - B * v[N];
    H = h; V = v; trace.push([t, h[N]]); hi = Math.max(hi, h[N]); lo = Math.min(lo, h[N]);
  }
  return { c, period: 2 * L / c, full: jouk(c, v0), hi, lo, rise: hi - H0, trace, end, H0 };
}

/* ── ch8, ch9: small sums ──────────────────────────────────── */
const pipeLitres = (bore, L) => Math.PI / 4 * bore * bore * L * 1000;
const missed = (perLitre, ml) => Math.exp(-perLitre * ml / 1000);   // chance that a sample holds none (Poisson)

return { G9, RHO, SECDAY, clamp, fmt, sig, mu, CLAY, FRACTAL, D0, flocDrho, stokes, settle, caught, PORE, collect, pass, weakest, giardia3, VIRUS4, virus4, kill, DCL, bulk, kf, decay, residual, reach, headloss, kPa, FLOOR, NEED, floorHead, topFloor, SHAPE, MEAN, PEAK, demand, TOWN, QBAR, tower, lift, leak, PIPE, wave, jouk, hammer, pipeLitres, missed };
});
