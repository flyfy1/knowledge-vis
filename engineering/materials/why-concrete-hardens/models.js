/* Why concrete hardens and cracks: the page's models. Sources are in BRIEF.md. None of them can judge a real structure or mix.
   - ch4  Powers' gel-space model: how a paste's volume is shared between cement, gel and capillary space, and strength ∝ X³.
   - ch5  heat and strength over 180 days: a three-constant hydration curve, warmer = faster, too dry = stopped.
   - ch6  a beam bent by a load in the middle, given in multiples of the first-crack load; cracked elastic section, a stress block at the end.
   - ch7  a strip that shrinks on a base that holds it (shear lag); a panel cracks in the middle when the pull is too strong.
   - ch8  carbonation depth k·√t, with the spread measured in one study.
   - ch10 carbon ledger of a tonne of cement.
   UMD: window.ConcreteModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ConcreteModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    s = p.join('.');
    return (x < 0 && Number(Math.abs(x).toFixed(d)) !== 0 ? '−' : '') + s;
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ───────── ch4: Powers (1960) ─────────
     1 volume of cement becomes N volumes of gel. All the space is just filled at a water-cement ratio (by mass) of WMIN, which fixes the
     volume of a gram of cement: Vc = WMIN / (N − 1). m = share of the cement that has reacted; w = water-cement ratio. */
  const N = 2.18, WMIN = 0.38, GELPORE = 0.28, VC = WMIN / (N - 1), WCONT = 0.7;
  const mMax = w => Math.min(1, w / WMIN);
  function paste(w, mAsked) {
    const m = Math.min(mAsked, mMax(w)), V = VC + w, gel = N * m * VC, left = (1 - m) * VC, cap = Math.max(0, V - gel - left);
    const X = gel + cap > 0 ? gel / (gel + cap) : 0;
    return { m, capped: mAsked > m + 1e-9, cement: left / V, gelSolid: gel * (1 - GELPORE) / V, gelPore: gel * GELPORE / V, gel: gel / V, cap: cap / V, X, S: X * X * X };
  }
  /* picture: 30 × 20 cells; the ones nearest to a grain's centre stay cement, the next are gel, the rest is capillary space */
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const GX = 30, GY = 20, CELLS = GX * GY;
  const order = (() => {
    const r = rng(20261224), P = [];
    for (let t = 0; P.length < 9 && t < 5000; t++) { const p = [r() * GX, r() * GY, 0.8 + 0.5 * r()]; if (P.every(q => Math.hypot(Math.min(Math.abs(p[0] - q[0]), GX - Math.abs(p[0] - q[0])), Math.min(Math.abs(p[1] - q[1]), GY - Math.abs(p[1] - q[1]))) > 6.6)) P.push(p); }
    const c = []; for (let i = 0; i < CELLS; i++) { const x = i % GX + 0.5, y = Math.floor(i / GX) + 0.5; let d = 1e9; for (const q of P) { const dx = Math.abs(x - q[0]), dy = Math.abs(y - q[1]); d = Math.min(d, Math.hypot(Math.min(dx, GX - dx), Math.min(dy, GY - dy)) / q[2]); } c.push([d, i]); }
    return c.sort((a, b) => a[0] - b[0]).map(q => q[1]);
  })();
  function cells(p) { const a = new Uint8Array(CELLS), nc = Math.round(p.cement * CELLS), ng = Math.round(p.gel * CELLS); order.forEach((k, i) => { a[k] = i < nc ? 0 : i < nc + ng ? 1 : 2; }); return a; } // 0 cement, 1 gel, 2 capillary space

  /* ───────── ch5: hydration in time ─────────
     m(te) = MU·exp(−(TAU/te)^BETA), te in hours at TREF. A US Type I cement at w/c 0.50 (Schindler and Folliard, second-hand). */
  const HYD = { E: 46269, BETA: 0.727, TAU: 16.32, MU: 0.882, H: 492, W: 0.5, TREF: 23 }, RGAS = 8.314;
  const RH0 = 0.5, HSTOP = 0.8, TDRY = 8, DRYGAIN = 0.22, DAYS = 180;
  const degree = te => (te > 0 ? HYD.MU * Math.exp(-Math.pow(HYD.TAU / te, HYD.BETA)) : 0);
  const speed = T => Math.exp(HYD.E / RGAS * (1 / (HYD.TREF + 273.15) - 1 / (T + 273.15)));
  const humidity = (t, wet) => (t <= wet ? 1 : RH0 + (1 - RH0) * Math.exp(-(t - wet) / TDRY)); // t in days
  const gate = h => clamp((h - HSTOP) / (1 - HSTOP), 0, 1);
  function hydrate(T, wet, stepH) {
    const dt = stepH || 0.5, n = Math.round(DAYS * 24 / dt), k = speed(T), t = [0], m = [0], rate = [], S = [0], h = [1]; let te = 0;
    for (let i = 1; i <= n; i++) {
      const mid = (i - 0.5) * dt / 24, now = i * dt / 24;
      te += dt * k * gate(humidity(mid, wet)); const q = degree(te), hu = humidity(now, wet);
      rate.push((q - m[i - 1]) * HYD.H / (dt * 3.6)); // mW per gram of cement, middle of the step
      t.push(now); m.push(q); h.push(hu);
      S.push(paste(HYD.W, q).S * (1 + DRYGAIN * (1 - hu) / (1 - RH0)));
    }
    return { dt, t, m, rate, S, h };
  }
  const REF28 = paste(HYD.W, degree(28 * 24)).S; // kept wet at 23 °C for 28 days
  const at = (r, day) => Math.round(day * 24 / r.dt);
  /* Price (1951), strength in lb/in², read by eye off a redrawn figure: [age in days, strength]. Key: days kept wet; 999 = always */
  const PRICE = { 0: [[7, 2000], [14, 2400], [28, 2570], [90, 2450], [180, 2300]], 3: [[7, 2720], [14, 3400], [28, 3850], [90, 3730], [180, 3570]], 7: [[14, 3950], [28, 4620], [90, 4440], [180, 4120]], 14: [[28, 5080], [90, 5030], [180, 4870]], 28: [[90, 5660], [180, 5270]], 999: [[3, 1700], [7, 2750], [14, 3780], [28, 4500], [90, 5380], [180, 5850]] }, PRICE28 = 4500;
  const WETS = [0, 1, 3, 7, 14, 28, 999];
  /* thick concrete that loses no heat: temperature rise after so many days, 330 kg of cement in 2,400 kg of concrete */
  const rise = days => 330 * HYD.H * degree(days * 24) / (2400 * 0.837);

  /* ───────── ch6: a beam on two supports, load P (kN) in the middle ───────── */
  const BEAM = { b: 200, h: 300, d: 260, L: 3000, fc: 30, fr: 3.6, fy: 420, Es: 200000, Ec: 30000, rho: 2400 };
  const STEEL = { none: { n: 0, dia: 0 }, wire: { n: 1, dia: 6 }, two12: { n: 2, dia: 12 }, two16: { n: 2, dia: 16 }, three16: { n: 3, dia: 16 } };
  const area = s => s.n * Math.PI * s.dia * s.dia / 4;
  const wSelf = BEAM.rho * 9.80665 * BEAM.b * BEAM.h * 1e-9; // N/mm
  const moment = (P, x) => (P * 1000 / 2 * Math.min(x, BEAM.L - x) + wSelf * x * (BEAM.L - x) / 2); // N·mm
  function beam(P, kind) {
    const B = BEAM, As = area(STEEL[kind]), M = moment(P, B.L / 2), Sm = B.b * B.h * B.h / 6, Mcr = B.fr * Sm, r = B.Es / B.Ec;
    const x = As ? (-r * As + Math.sqrt(r * As * (r * As + 2 * B.b * B.d))) / B.b : 0, z = B.d - x / 3, Icr = B.b * x * x * x / 3 + r * As * (B.d - x) * (B.d - x), Ig = B.b * B.h * B.h * B.h / 12;
    const My = As * B.fy * z, a = As * B.fy / (0.85 * B.fc * B.b), Mu = As * B.fy * (B.d - a / 2), weak = Mu <= Mcr;
    let state, fs, fct = 0, xc = null;
    if (M < Mcr) { state = 'whole'; fct = M / Sm; fs = As ? r * M * (B.d - B.h / 2) / Ig : 0; }
    else if (!As) { state = 'snap'; fs = 0; }
    else if (weak) { state = 'thin'; fs = B.fy; }
    else if (M < My) { state = 'cracked'; fs = M / (As * z); }
    else if (M < Mu) { state = 'yield'; fs = B.fy; }
    else { state = 'over'; fs = B.fy; }
    if (M >= Mcr) { let lo = 0, hi = B.L / 2; for (let i = 0; i < 60; i++) { const q = (lo + hi) / 2; if (moment(P, q) < Mcr) lo = q; else hi = q; } xc = hi; } // cracks between xc and L − xc
    return { P, M, Mcr, My, Mu, x, z, Icr, Ig, As, fs, fct, state, xc, weak, share: M / (As ? Math.max(Mcr, Mu) : Mcr) };
  }
  /* load at which the middle reaches a moment (kN) */
  const loadFor = M => (M - wSelf * BEAM.L * BEAM.L / 8) * 4 / BEAM.L / 1000;
  /* the page shows only multiples of the load that opens the first crack, so nobody can read off what a real beam carries */
  const FIRST = loadFor(BEAM.fr * BEAM.b * BEAM.h * BEAM.h / 6), atLoad = (q, kind) => beam(q * FIRST * (1 + 1e-9), kind);
  /* largest sag (mm): curvature M/EI, whole where uncracked, cracked section elsewhere, summed twice */
  function sag(P, kind) {
    const q = beam(P, kind), n = 300, dx = BEAM.L / 2 / n; let s = 0;
    for (let i = 0; i < n; i++) { const x = (i + 0.5) * dx, m = moment(P, x), I = q.xc != null && x > q.xc && q.As ? q.Icr : q.Ig; s += m / (BEAM.Ec * I) * x * dx; }
    return s;
  }

  /* ───────── ch7: a strip shrinks on a base that holds it ─────────
     Lengths are in "grip lengths" (stiffness of the strip against that of the base). For a panel of length p that wants to shorten by eps,
     the pull at a distance x from its middle is E·eps·(1 − cosh x / cosh(p/2)): nothing at the ends, most in the middle. */
  const SLAB = { E: 30000, ft: 3, L: 8 };
  const pull = (eps, p, x) => SLAB.E * eps * 1e-6 * (1 - Math.cosh(x || 0) / Math.cosh(p / 2)); // MPa; eps in millionths
  function shrink(eps, cuts) {
    let P = Array.from({ length: cuts + 1 }, (_, i) => ({ a: i * SLAB.L / (cuts + 1), b: (i + 1) * SLAB.L / (cuts + 1) })); const wild = [];
    for (let again = true; again;) { again = false; const Q = []; for (const s of P) { if (pull(eps, s.b - s.a, 0) > SLAB.ft) { const m = (s.a + s.b) / 2; wild.push(m); Q.push({ a: s.a, b: m }, { a: m, b: s.b }); again = true; } else Q.push(s); } P = Q; }
    return { panels: P, wild: wild.sort((a, b) => a - b), cuts: Array.from({ length: cuts }, (_, i) => (i + 1) * SLAB.L / (cuts + 1)), max: Math.max(...P.map(s => pull(eps, s.b - s.a, 0))), free: SLAB.E * eps * 1e-6 };
  }

  /* ───────── ch8: carbonation ───────── */
  const CARB = { dry: { k: 2.83, sd: 0.96 }, rain: { k: 2.31, sd: 0.83 } };
  const depth = (k, years) => k * Math.sqrt(years), TESTED = 5; // the tests lasted five years; the rest is extrapolated
  function erf(x) { const s = Math.sign(x), a = Math.abs(x), t = 1 / (1 + 0.3275911 * a); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a)); }
  const Phi = z => (1 + erf(z / Math.SQRT2)) / 2;
  /* share of the study's spread (normal, cut at zero) in which the front has come at least so deep */
  function reached(place, cover, years) { const c = CARB[place]; if (years <= 0) return 0; return clamp((1 - Phi((cover / Math.sqrt(years) - c.k) / c.sd)) / (1 - Phi(-c.k / c.sd)), 0, 1); }

  /* ───────── ch10: a tonne of cement ───────── */
  const CARBON = { CAO: 0.65, HEAT: 3.6, fuel: { coal: 85.8, gas: 45.2, none: 0 } }; // t CaO per t clinker; GJ per t clinker; kg CO₂ per GJ
  const perCaO = 44.009 / 56.077;
  function ledger(clinker, fuel, caught) { const stone = 1000 * clinker * CARBON.CAO * perCaO, fire = clinker * CARBON.HEAT * CARBON.fuel[fuel], all = stone + fire; return { stone, fire, all, caught: all * caught, out: all * (1 - caught) }; }

  return { fmt, clamp, N, WMIN, GELPORE, VC, WCONT, mMax, paste, GX, GY, CELLS, cells, HYD, RH0, HSTOP, TDRY, DRYGAIN, DAYS, degree, speed, humidity, gate, hydrate, REF28, at, PRICE, PRICE28, WETS, rise, BEAM, STEEL, area, wSelf, moment, beam, loadFor, FIRST, atLoad, sag, SLAB, pull, shrink, CARB, TESTED, depth, reached, CARBON, perCaO, ledger };
});
