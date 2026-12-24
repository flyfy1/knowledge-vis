/* What killed the dinosaurs: the page's models. Used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs. */
(function (root, make) { const M = make(); if (typeof module === 'object' && module.exports) module.exports = M; else root.DinoModels = M; })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0; const [i, f] = s.split('.'); return (x < 0 && !z ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const YR = 365.25 * 86400, EARTH = 5.1e14; // s; m²

/* ───────── ch2: last fossils (Signor–Lipps) ─────────
   A cliff 10 m high below the boundary (depth 0). Each species leaves finds at random depths (a Poisson process), some more often than others. */
const CLIFF = { depth: 10, species: 20, spread: 3, gradualFrom: 8 };
function cliff({ rate = 0.5, mode = 'sudden', seed = 1 } = {}) {
  const R = rng(seed * 7919 + 13), list = [];
  for (let i = 0; i < CLIFF.species; i++) {
    const r = rate * Math.pow(CLIFF.spread, 2 * (i + 0.5) / CLIFF.species - 1);           // from 1/3 to 3 times the typical rate
    const end = mode === 'sudden' ? 0 : CLIFF.gradualFrom * ((i * 7) % CLIFF.species + 0.5) / CLIFF.species; // true last appearance
    const finds = []; let z = end - Math.log(1 - R()) / r;                                 // distance to the next find is exponential
    while (z < CLIFF.depth) { finds.push(z); z -= Math.log(1 - R()) / r; }
    list.push({ i, rate: r, end, finds, last: finds.length ? finds[0] : null });
  }
  const seen = list.filter(s => s.last != null).sort((a, b) => b.last - a.last);
  const gaps = seen.map(s => s.last), mean = gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 0;
  return { list, seen, missed: CLIFF.species - seen.length, mean, near: gaps.filter(g => g <= 1).length, top: gaps.length ? Math.min(...gaps) : null };
}
// expected distance from the boundary to the last find, for a species found at all in the cliff (closed form)
const meanGap = (r, D = CLIFF.depth) => 1 / r - D * Math.exp(-r * D) / (1 - Math.exp(-r * D));
const missChance = (r, g) => Math.exp(-r * g); // no find at all in the last g metres

/* ───────── ch3 and ch4: iridium, size, energy, crater ───────── */
const IR = { perArea: 8e-9 * 1e-3 * 1e4, share: 0.5e-6, density: 2200, stay: 0.22, mean: 55 }; // Alvarez and others 1980: 8e-9 g/cm² (here kg/m²), 0.5 parts per million; mean: ng/cm² over 52 sites (Goderis and others 2021)
const sphereD = (m, rho) => Math.cbrt(6 * m / (Math.PI * rho));
const massFromIridium = (s = IR.perArea, f = IR.share, stay = IR.stay) => s * EARTH / f / stay;
const MT = 4.184e15;
function impact({ d = 12, v = 20, rho = 2700, angle = 60 } = {}) { // km, km/s, kg/m³, degrees
  const L = d * 1000, m = Math.PI / 6 * rho * L ** 3, E = 0.5 * m * (v * 1000) ** 2;
  const Dtc = 1.161 * Math.cbrt(rho / 2750) * Math.pow(L, 0.78) * Math.pow(v * 1000, 0.44) * Math.pow(9.81, -0.22) * Math.cbrt(Math.sin(angle * Math.PI / 180)); // Collins 2005, eq. 21
  const Dfr = 1.17 * Math.pow(Dtc / 1000, 1.13) / Math.pow(3.2, 0.13);                     // eq. 27, km
  return { m, E, mt: E / MT, trans: Dtc / 1000, crater: Dfr, quake: 0.67 * Math.log10(E) - 5.87, ir: m * IR.share * IR.stay / EARTH * 1e8, sun: E / (SKY.S * EARTH) / 86400 }; // eq. 40; ir: ng/cm² worldwide if 22% stays aloft and spreads; sun: days of absorbed sunlight
}
// diameter that digs a crater of the given size
function sizeFor(crater, o = {}) { let a = 0.1, b = 100; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (impact({ ...o, d: c }).crater < crater) a = c; else b = c; } return (a + b) / 2; }

/* ───────── ch6: a dark sky and two boxes, land and sea ───────── */
const SKY = { S: 238, B: 1.16, sea: 0.7, depth: 100, landDepth: 5, K: 0.5,  rho: 1025, cp: 3990 };
const light = (t, tau, T) => Math.exp(-tau * Math.exp(-t / T)); // share of normal sunlight reaching the ground, t in years
// Own settings: how thick each veil starts (tau), how long it takes to thin by a factor of e (T, years), and what part of the light kept from the ground is also lost as heat (e).
const VEIL = { soot: { tau: 12.5, T: 1.5, e: 0.18 }, sulphur: { tau: 0.55, T: 5, e: 1 }, dust: { tau: 11, T: 2, e: 0.18 } };
function winter({ kind = 'soot', much = 1, T = VEIL[kind].T, tau = VEIL[kind].tau * much, years = 30, dt = 0.01, sky = {} } = {}) {
  const P = { ...SKY, ...sky }, e = P.e != null ? P.e : VEIL[kind].e, C = z => P.rho * P.cp * z / YR; // W yr/m²/K
  const Cl = C(P.landDepth), Cs = C(P.depth);
  const f = (t, L, O) => { const q = -P.S * (1 - light(t, tau, T)) * e; return [(q - P.B * L - P.K * (L - O)) / Cl, (q - P.B * O + P.K * (1 - P.sea) / P.sea * (L - O)) / Cs]; };
  let L = 0, O = 0, t = 0; const out = [[0, 0, 0, light(0, tau, T)]]; let minL = 0, minO = 0, minG = 0, tG = 0;
  const N = Math.round(years / dt);
  for (let i = 0; i < N; i++) {
    const a = f(t, L, O), b = f(t + dt / 2, L + dt / 2 * a[0], O + dt / 2 * a[1]), c = f(t + dt / 2, L + dt / 2 * b[0], O + dt / 2 * b[1]), d = f(t + dt, L + dt * c[0], O + dt * c[1]);
    L += dt / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); O += dt / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]); t = (i + 1) * dt;
    const G = P.sea * O + (1 - P.sea) * L; if (L < minL) minL = L; if (O < minO) minO = O; if (G < minG) { minG = G; tG = t; }
    out.push([t, L, O, light(t, tau, T)]);
  }
  const until = x => { const k = -Math.log(x); return tau <= k ? 0 : T * Math.log(tau / k); }; // years with light below x
  let half = null; for (const r of out) if (r[0] > tG && P.sea * r[2] + (1 - P.sea) * r[1] > minG / 2) { half = r[0]; break; }
  return { out, minL, minO, minG, tG, dark1: until(0.01), dark10: until(0.1), half };
}

const steady = cut => -SKY.S * cut / SKY.B; // lasting cooling if the sky sends back a fixed share of sunlight

/* ───────── ch7: two food chains, one light switch ─────────
   Every pool is measured against its normal level (1). Flows are per month, in units of the normal plant production. Own settings throughout. */
const WEB = { // body: share of the pool burnt or lost per month at rest; eff: share of food turned into body
  F: { ph: 0.30, hk: 0.045, sb: 0.40, bw: 0.10 }, plantStock: 3, eff: { h: 0.4, k: 0.4, b: 0.45, w: 0.4 }, body: { h: 0.6, k: 0.5, b: 0.9, w: 0.9 }, seeds: 0.02, self: 0.15 };
function web({ dark = 18, store = 12, floor = 0.01, months = 60, dt = 0.02, on = true } = {}) {
  const F = WEB.F, e = WEB.eff, G = 1, lit = G - F.ph, d = WEB.self;
  const grow = { h: e.h * F.ph, k: e.k * F.hk, b: e.b * F.sb, w: e.w * F.bw };            // income at the normal state
  const stock = { p: WEB.plantStock, h: grow.h / WEB.body.h, k: grow.k / WEB.body.k, b: grow.b / WEB.body.b, w: grow.w / WEB.body.w, s: store };
  const rest = { h: grow.h - F.hk, k: grow.k, b: grow.b - F.bw, w: grow.w };             // what is left to burn and die
  const inS = lit + (1 - e.h) * F.ph + (1 - e.k) * F.hk + (1 - e.w) * F.bw, rot = inS - F.sb; // droppings and litter in; rot is what microbes burn
  const cost = (r, x) => r * x * (1 - d + d * x);
  const f = (t, x) => { const L = on && t < dark ? 0 : 1, [p, h, k, b, w, s] = x, eatS = Math.min(1, s * 1.0);
    const g = L * G * p * (2 - p), a = F.ph * p * h, c = F.hk * h * k, m = F.sb * eatS * b, q = F.bw * b * w;
    return [(g - a - lit * p) / stock.p, (e.h * a - c - cost(rest.h, h)) / stock.h, (e.k * c - cost(rest.k, k)) / stock.k, (e.b * m - q - cost(rest.b, b)) / stock.b, (e.w * q - cost(rest.w, w)) / stock.w,
      (lit * p + (1 - e.h) * a + (1 - e.k) * c + (1 - e.w) * q - m - rot * s) / stock.s]; };
  let x = [1, 1, 1, 1, 1, 1]; const gone = [null, null, null, null, null], out = [[0, ...x]], N = Math.round(months / dt);
  for (let i = 0; i < N; i++) {
    const t = i * dt, add = (u, v, c) => u.map((y, j) => y + c * v[j]);
    const a = f(t, x), b = f(t + dt / 2, add(x, a, dt / 2)), c = f(t + dt / 2, add(x, b, dt / 2)), q = f(t + dt - 1e-9, add(x, c, dt));
    x = x.map((y, j) => Math.max(0, y + dt / 6 * (a[j] + 2 * b[j] + 2 * c[j] + q[j])));
    if (x[0] < WEB.seeds) x[0] = WEB.seeds;                                               // seeds and roots: plants never fall below this
    for (let j = 1; j < 5; j++) if (gone[j] == null && x[j] < floor) { gone[j] = (i + 1) * dt; } 
    for (let j = 1; j < 5; j++) if (gone[j] != null) x[j] = 0;
    if ((i + 1) % 5 === 0) out.push([(i + 1) * dt, ...x]);
  }
  return { out, gone, end: x, f, stock };
}

/* ───────── ch9: species, genera, families ─────────
   Genus sizes follow a log-series with parameter x. If each species dies with chance p on its own, a genus of n dies with p^n. */
const genusLoss = (p, x) => Math.log(1 - x * p) / Math.log(1 - x);
const speciesLoss = (g, x) => (1 - Math.pow(1 - x, g)) / x;            // the same, solved for p
const meanSize = x => -x / ((1 - x) * Math.log(1 - x));
function xForMean(mean) { let a = 1e-6, b = 1 - 1e-9; for (let i = 0; i < 80; i++) { const c = (a + b) / 2; if (meanSize(c) < mean) a = c; else b = c; } return (a + b) / 2; }
const FAM = 438 / 82;                                                  // genera per family, bivalves of the latest Cretaceous (Edie and others 2025)
const familyLoss = (g, x = xForMean(FAM)) => genusLoss(g, x);
const BIG = { // Barnosky and others 2011, table 1: genera lost, species estimated; Stanley 2016, figs 4 and 5 (genera low, high; species read off the plot)
  ord: { ma: 443, g: 57, s: 86, g2: [45, 46] }, dev: { ma: 359, g: 35, s: 75, g2: [16, 20] }, per: { ma: 252, g: 56, s: 96, g2: [62, 62] },
  tri: { ma: 201, g: 47, s: 80, g2: null }, kpg: { ma: 66, g: 40, s: 76, g2: [38, 40] } };

/* ───────── ch10: rates today ───────── */
const RED = { // Ceballos and others 2015, table 1: species assessed; extinct since 1900 (listed extinct; with possibly extinct and extinct in the wild)
  mam: { n: 5513, ex: 35, cons: 69 }, bird: { n: 10425, ex: 57, cons: 80 }, amph: { n: 6414, ex: 32, cons: 146 }, vert: { n: 39223, ex: 198, cons: 477 } };
const YEARS = 114;
function rates({ group = 'mam', count = 'ex', back = 2 } = {}) {
  const r = RED[group], lost = r[count], sy = r.n * YEARS / 1e6, emsy = lost / sy, expect = back * sy;
  return { n: r.n, lost, emsy, expect, ratio: lost / expect, share: lost / r.n, t75: 0.75 * r.n / (lost / YEARS), t75exp: Math.log(4) * 1e6 / emsy, equiv: lost / (back * r.n / 1e6) };
}
const toBig = (share, span) => 0.75 / share * span; // years until 75% are gone if `share` of species goes in `span` years and that pace holds

/* ───────── ch11: a nudge ───────── */
const DART = { m: 579.4, v: 6144.9, dv: 2.70e-3, D: 151, rho: 2400, weighed: 2.7e9 }; // weighed: mass from Makadia and others 2026
function nudge(M = Math.PI / 6 * DART.rho * DART.D ** 3) { const bare = DART.m * DART.v / M; return { M, bare, beta: DART.dv / bare }; }

return { clamp, fmt, rng, YR, EARTH, CLIFF, cliff, meanGap, missChance, IR, MT, sphereD, massFromIridium, impact, sizeFor, SKY, VEIL, light, winter, steady, WEB, web, genusLoss, speciesLoss, meanSize, xForMean, FAM, familyLoss, BIG, RED, YEARS, rates, toBig, DART, nudge };
});
