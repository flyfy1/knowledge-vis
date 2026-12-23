/* How sewage treatment and septic tanks work: the page's models. Pure functions, no DOM. SI units unless a name says otherwise. */
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.WasteModels = factory(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const G9 = 9.81, RHO = 1000, SECDAY = 86400;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.'); };
const sig = (x, k = 2) => { if (!(x > 0)) return '0'; const d = Math.max(0, k - 1 - Math.floor(Math.log10(x))), r = Number(x.toPrecision(k)); return fmt(r, Math.min(d, 12)); };

/* the town of the tap-water essay: 20,000 people, 150 litres each per day; 60 g of BOD5 each per day is the EU's population equivalent; 8 g of nitrogen from von Sperling */
const TOWN = { people: 20000, litres: 150, bod: 60, tkn: 8 };
const FLOW = TOWN.people * TOWN.litres / 1000, QDRY = FLOW / SECDAY;            // m3 per day; m3 per second
const RAW = TOWN.bod / TOWN.litres * 1000, SETTLED = RAW * 0.7, LIMIT = 25;    // BOD5, mg/L: raw; after settling (30% off); EU limit for biological treatment

/* ── ch2: a sloping, partly full round pipe. Manning's equation ── */
const NMAN = 0.013, CLEAN = 0.6;                                // roughness; self-cleansing speed, m/s (Ten States Standards)
function section(D, r) {                                        // r = depth over diameter
  const th = 2 * Math.acos(1 - 2 * clamp(r, 0, 1)), A = D * D / 8 * (th - Math.sin(th)), P = D * th / 2; return { th, A, P, R: P > 0 ? A / P : 0 };
}
const speed = (D, S, r, n = NMAN) => Math.pow(section(D, r).R, 2 / 3) * Math.sqrt(S) / n;
const carry = (D, S, r, n = NMAN) => speed(D, S, r, n) * section(D, r).A;
const TOP = 0.938;                                              // a round pipe carries most at about 94% full
function sewer({ D, S, Q }) {                                   // steady uniform flow: find the depth that carries Q
  const most = carry(D, S, TOP), full = Q > most; let lo = 0, hi = TOP; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; carry(D, S, m) < Q ? lo = m : hi = m; }
  const r = full ? 1 : (lo + hi) / 2, v = speed(D, S, r); return { r, v, full, most, clean: !full && v >= CLEAN, need: full ? null : S * Math.pow(CLEAN / v, 2) };
}
const minSlope = (D, v = CLEAN) => Math.pow(v * NMAN / Math.pow(D / 4, 2 / 3), 2);     // slope that gives speed v when full
const seal = mm => RHO * G9 * mm / 1000;                        // pressure held by a water seal, Pa

/* ── ch3: a combined sewer in a storm, minute by minute ──────── */
const CITY = { area: 40, plant: 3 };                            // paved and roofed hectares; what the plant takes, as a multiple of dry flow (our settings)
/* rain in mm over `hours`, rising and falling evenly; keep = share of the rain held where it falls; vol = storage tank, m3 */
function storm({ rain, hours, keep = 0, vol = 0, area = CITY.area, plant = CITY.plant }) {
  const dt = 60, cap = plant * QDRY, total = rain / 1000 * area * 1e4 * (1 - keep), T = hours * 3600, end = Math.max(T + 6 * 3600, 12 * 3600), out = [];
  let V = 0, spill = 0, dirty = 0, wet = 0, maxV = 0, treated = 0;
  for (let i = 0; i * dt < end; i++) {
    const t = (i + 0.5) * dt, run = t < T ? total * 2 / T * (1 - Math.abs(2 * t / T - 1)) : 0, q = QDRY + run; let over = 0, thru = Math.min(q + V / dt, cap);
    V += (q - thru) * dt; if (V > vol) { over = (V - vol) / dt; V = vol; }
    spill += over * dt; dirty += over * dt * QDRY / q; treated += thru * dt; if (over > 1e-9) wet += dt / 3600; maxV = Math.max(maxV, V); out.push({ h: t / 3600, q, thru, over, V });
  }
  return { out, total, spill, sewage: dirty, hours: wet, maxV, treated, left: V, dry: QDRY * end, cap, end: end / 3600 };
}
function storageFor(o) { let lo = 0, hi = 60000; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; storm({ ...o, vol: m }).spill > 1 ? lo = m : hi = m; } return hi; }

/* ── ch5: activated sludge: a mixed tank, a settler and a return line. Monod growth ── */
const BUG = { mu: 5, Ks: 60, kd: 0.08, Y: 0.6 };                // per day; mg/L of BOD5; per day; mg of cells per mg of BOD5. Typical values at 20 °C, L. Moore 2020
const age = (hrt, back) => hrt / 24 / (1 - back);               // sludge age in days: time in the tank (h) over the share lost on each pass
const foodLeft = th => BUG.Ks * (1 + BUG.kd * th) / (th * (BUG.mu - BUG.kd) - 1);
function steady(hrt, back, S0 = SETTLED) {
  const th = age(hrt, back), s = th * (BUG.mu - BUG.kd) > 1 ? foodLeft(th) : Infinity; if (!(s < S0)) return { th, S: S0, X: 0, out: true };
  return { th, S: s, X: th / (hrt / 24) * BUG.Y * (S0 - s) / (1 + BUG.kd * th), out: false };
}
const eaten = (X, hrt, S0 = SETTLED) => {                       // food left when supply and eating balance: D (S0 - S) = (mu/Y) X S / (Ks + S)
  const D = 24 / hrt, a = BUG.mu / BUG.Y * X / D, b = BUG.Ks + a - S0; return (-b + Math.sqrt(b * b + 4 * BUG.Ks * S0)) / 2;
};
function tank({ hrt, back, days = 40, X0 = 100, S0 = SETTLED }) { // bacteria over time; the food follows them within minutes to hours, so it is solved as a balance
  const dt = 0.01, th = age(hrt, back), out = []; let X = X0;
  for (let i = 0; i <= Math.round(days / dt); i++) { const S = eaten(X, hrt, S0); if (i % 10 === 0) out.push({ d: i * dt, X, S }); X = Math.max(0, X + dt * X * (BUG.mu * S / (BUG.Ks + S) - BUG.kd - 1 / th)); }
  const e = steady(hrt, back, S0); return { out, X: out[out.length - 1].X, S: out[out.length - 1].S, th, end: e };
}
const NITRO = [[5, 12], [10, 9.5], [15, 6.5], [20, 3.5]];       // least sludge age for the ammonia-eaters, days (Arceivala 1981, in von Sperling, table 6.2)
function nitroAge(T) { if (T <= 5) return 12; for (let i = 1; i < NITRO.length; i++) { const [a, x] = NITRO[i - 1], [b, y] = NITRO[i]; if (T <= b) return x + (y - x) * (T - a) / (b - a); } return 3.5; }
const THICK = 4000;                                             // most cells a tank is run with, mg/L (Moore: 1,500 to 4,000)
/* oxygen per kg of BOD5 removed, von Sperling eq. for table 2.6: cells partly digest each other */
function oxygenPer(th, Y = BUG.Y, kd = BUG.kd) { const fb = 0.8 / (1 + 0.2 * kd * th); return 1.46 - 1.42 * Y + 1.42 * fb * kd * Y * th / (1 + fb * kd * th); }
const O2N = 4.57, O2BACK = 2.86;                                // kg of oxygen per kg of nitrogen made into nitrate; got back when nitrate becomes gas
const AIR = 1.1;                                                // kg of oxygen dissolved per kWh in a working tank (from von Sperling's design example)
const biogasPower = 26 * 24 / 10000;                            // kWh per person per day: 26 kW for 10,000 people (EPA 2011: a million US gallons a day at 100 gallons each)

/* ── ch7: oxygen in a river below an outfall. Streeter and Phelps 1925 ── */
function saturation(T) { const K = T + 273.15; return Math.exp(-139.34411 + 1.575701e5 / K - 6.642308e7 / K ** 2 + 1.2438e10 / K ** 3 - 8.621949e11 / K ** 4); }  // mg/L, fresh water at sea level
const K1 = 0.23, UP = { bod: 2, sat: 0.95 }, OUTDO = 2, SPEED = 0.25;   // decay per day at 20 °C; river above the outfall; oxygen in the effluent; m/s
const ultimate = (b5, k = K1) => b5 / (1 - Math.exp(-5 * k));
function mix(Q, a, q, b) { return (Q * a + q * b) / (Q + q); }
const deficit = (t, L0, D0, k1, k2) => Math.abs(k2 - k1) < 1e-6 ? (k1 * t * L0 + D0) * Math.exp(-k1 * t) : k1 * L0 / (k2 - k1) * (Math.exp(-k1 * t) - Math.exp(-k2 * t)) + D0 * Math.exp(-k2 * t);
const tWorst = (L0, D0, k1, k2) => { const z = k2 / k1 * (1 - D0 * (k2 - k1) / (k1 * L0)); return z > 0 ? Math.max(0, Math.log(z) / (k2 - k1)) : 0; };
/* Q river m3/s, bod of the effluent mg/L, T °C, k2 reaeration per day at 20 °C. When the oxygen is gone, decay can go no faster than air brings more in. */
function river({ Q, bod, T = 20, k2 = 0.4, days = 7, q = QDRY }) {
  const cs = saturation(T), a = K1 * 1.047 ** (T - 20), r = k2 * 1.016 ** (T - 20), L0 = ultimate(mix(Q, UP.bod, q, bod)), c0 = mix(Q, UP.sat * cs, q, OUTDO), dt = 0.005, out = []; let L = L0, c = c0, low = { c: c0, km: 0 }, bare = 0;
  for (let i = 0; i <= Math.round(days / dt); i++) {
    const km = i * dt * SECDAY * SPEED / 1000; if (i % 10 === 0) out.push({ km, c, L }); if (c < low.c - 1e-9) low = { c, km }; if (c < 5) bare += dt * SECDAY * SPEED / 1000;
    const f = (L, c) => { const air = r * (cs - c), use = a * L; return c <= 0 && use > air ? [-air, 0] : [-use, air - use]; }, [p, s] = f(L, c), [p2, s2] = f(L + p * dt, Math.max(0, c + s * dt)); L += (p + p2) / 2 * dt; c = Math.max(0, c + (s + s2) / 2 * dt);
  }
  return { out, low, bare, cs, L0, c0, k1: a, k2: r, D0: cs - c0 };
}

/* ── ch9: a septic tank filling up ───────────────────────────── */
const FIRST = 250;                                              // litres of sludge per person in the first year (Mahon et al. 2022, abstract)
function septic({ vol, people, later = 150, every = 0, years = 10 }) {   // later = litres per person per year after that; every = years between pumpings, 0 = never
  const dt = 0.02, out = []; let s = 0, since = 0, quarter = null, half = null, top = 0;
  for (let i = 0; i <= Math.round(years / dt); i++) {
    const y = i * dt; if (every && since >= every - 1e-9) { out.push({ y, share: s / vol, days: rest(vol, s, people) }); s = 0; since = 0; }
    out.push({ y, share: s / vol, days: rest(vol, s, people) }); top = Math.max(top, s / vol); if (quarter == null && s / vol >= 0.25 - 1e-9) quarter = y; if (half == null && s / vol >= 0.5 - 1e-9) half = y;
    s = Math.min(vol, s + people * (since < 1 - 1e-9 ? FIRST : later) / 1000 * dt); since += dt;
  }
  return { out, quarter, half, top };
}
const rest = (vol, s, people) => Math.max(0, vol - s) / (people * TOWN.litres / 1000);   // days the water stays

return { G9, RHO, SECDAY, clamp, fmt, sig, TOWN, FLOW, QDRY, RAW, SETTLED, LIMIT, NMAN, CLEAN, TOP, section, speed, carry, sewer, minSlope, seal, CITY, storm, storageFor, BUG, age, foodLeft, steady, eaten, tank, NITRO, nitroAge, THICK, oxygenPer, O2N, O2BACK, AIR, biogasPower, saturation, K1, UP, OUTDO, SPEED, ultimate, mix, deficit, tWorst, river, FIRST, septic, rest };
});
