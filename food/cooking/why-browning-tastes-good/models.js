/* Why browned food tastes better: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Units: SI inside the solver (m, s, W, J, kg), temperatures in °C, times in seconds unless a name ends in Min.
   Every constant is a typical value chosen for the model (from memory, unverified where BRIEF.md says so). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BrowningModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* number formatting shared by page and bindings: thousands separators, fixed decimals, U+2212 minus */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const out = parts.join('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + out;
  }
  const K0 = 273.15, RGAS = 8.314, LV = 2.257e6, CW = 4180;

  /* bisection for a root of f on [a, b] (f(a), f(b) of opposite sign) */
  function root(f, a, b, n) {
    let fa = f(a);
    for (let i = 0; i < (n || 100); i++) {
      const m = (a + b) / 2, fm = f(m);
      if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m;
    }
    return (a + b) / 2;
  }

  /* ───────── browning rate against temperature (Arrhenius) ─────────
     One lumped "browning" rate k(T) = k(Tref)·exp[−Ea/R·(1/T − 1/Tref)]. Ea is the reader's: the soy-sauce essay
     quotes 20–145 kJ/mol across model systems and uses 109 as its default, and this page uses the same default so
     the two pages agree. GOLD fixes the time scale: a surface held at 150 °C counts as golden after 60 s (a model
     choice, not a measurement). */
  const ARR = { Ea: 109, EaMin: 20, EaMax: 145, Tref: 150 };
  const GOLD = { t150: 60 };
  const rateRel = (T, Ea, Tref) => Math.exp(-(Ea == null ? ARR.Ea : Ea) * 1000 / RGAS * (1 / (T + K0) - 1 / ((Tref == null ? ARR.Tref : Tref) + K0)));
  const q10 = (T, Ea) => rateRel(T + 10, Ea) / rateRel(T, Ea);
  // seconds to reach "golden" (index 1) at a constant surface temperature
  const goldenTime = (T, Ea) => GOLD.t150 / rateRel(T, Ea);
  // degrees of extra heat that give the same speed-up as a factor F, starting from T
  const degreesFor = (F, T, Ea) => root(d => rateRel(T + d, Ea) / rateRel(T, Ea) - F, 0, 400, 80);

  /* ───────── the surface-drying sear ─────────
     A steak's top 0.5 mm (the crust cell) sits on a hot pan; below it, wet meat in 0.5 mm cells down to an
     insulated depth (the other face is in air). Explicit finite volumes, dt = 0.02 s.
     - The pan hands heat to the crust cell through a contact coefficient h (W/(m²·K)).
     - Wet cells cannot pass 100 °C: any extra heat boils water instead (latent heat 2,257 kJ/kg).
     - The crust cell holds a surface film (the reader's "how wet") plus its own water, 75% of its mass. It stays at
       100 °C until both have boiled off; only then can it climb towards the pan, and its heat capacity drops to
       that of the dry solids.
     - Cells below the crust stay wet (they are capped at 100 °C, not dried): only the crust dries in this model.
     The browning index integrates rateRel(T_crust)/60 s; 1 is golden, about 2.5 is deep brown. */
  const MEAT = { k: 0.46, rho: 1050, c: 3500, water: 0.75, cSolid: 1600, kDry: 0.25 };
  const SEAR = { h: 500, d0: 5e-4, dx: 5e-4, depth: 0.025, dt: 0.02 };
  const FILM = { dry: 10, damp: 100, wet: 400 };   // g/m² of water on the surface: patted dry, as unwrapped, just rinsed/marinated
  // where the steak starts: straight from the fridge, or after a low oven has warmed it to 50 °C and dried the
  // surface (film gone, 30% of the crust cell's water left; a model choice)
  const START = { fridge: { T0: 5 }, oven: { T0: 50, crustWater: 0.3, dryFilm: true } };
  function searFrom(start, panT, filmKey) {
    const S = START[start] || START.fridge;
    return sear({ panT, T0: S.T0, crustWater: S.crustWater, film: S.dryFilm ? 0 : FILM[filmKey || 'damp'] });
  }
  function sear(o) {
    o = o || {};
    const Tp = o.panT == null ? 200 : o.panT, h = o.h || SEAR.h, Ea = o.Ea;
    const film0 = (o.film == null ? FILM.damp : o.film) / 1000;               // kg/m²
    const crustW0 = SEAR.d0 * MEAT.rho * MEAT.water * (o.crustWater == null ? 1 : o.crustWater);
    const N = Math.round(SEAR.depth / SEAR.dx), dx = SEAR.dx, dt = o.dt || SEAR.dt, tMax = o.tMax || 600;
    const T = new Float64Array(N).fill(o.T0 == null ? 5 : o.T0);
    if (o.T0crust != null) T[0] = o.T0crust;
    const rcWet = MEAT.rho * MEAT.c, solidC = SEAR.d0 * MEAT.rho * (1 - MEAT.water) * MEAT.cSolid;
    let W = film0 + crustW0, evap = 0, evapDeep = 0, B = 0, t = 0, tDry = Infinity, tGold = Infinity, tDeep = Infinity;
    const hist = [[0, T[0], 0, W]];
    let profGold = null;
    const every = Math.max(1, Math.round(1 / dt));
    let k = 0;
    while (t < tMax - 1e-9) {
      const dry = W <= 0;
      const g01 = 1 / (SEAR.d0 / 2 / (dry ? MEAT.kDry : MEAT.k) + dx / 2 / MEAT.k);
      const C0 = solidC + Math.max(W, 0) * CW;
      const q0 = h * (Tp - T[0]) - g01 * (T[0] - T[1]);
      const flux = new Float64Array(N + 1);   // flux[i] from cell i-1 into cell i
      flux[1] = g01 * (T[0] - T[1]);
      for (let i = 2; i < N; i++) flux[i] = MEAT.k / dx * (T[i - 1] - T[i]);
      // crust cell
      let T0n = T[0] + q0 * dt / C0;
      if (W > 0 && T0n > 100) { const ex = (T0n - 100) * C0; W -= ex / LV; evap += ex / LV; T0n = 100; if (W <= 0) { T0n = 100 + (-W) * LV / solidC; evap += W; W = 0; } }
      // wet interior
      for (let i = 1; i < N; i++) {
        const C = rcWet * dx;
        let Tn = T[i] + (flux[i] - (i + 1 < N ? flux[i + 1] : 0)) * dt / C;
        if (Tn > 100) { evapDeep += (Tn - 100) * C / LV; Tn = 100; if (tDeep === Infinity) tDeep = t; }
        T[i] = Tn;
      }
      T[0] = T0n;
      t += dt; k++;
      if (W <= 0 && tDry === Infinity) tDry = t;
      B += rateRel(T[0], Ea) / GOLD.t150 * dt;
      if (B >= 1 && tGold === Infinity) { tGold = t; profGold = Array.from(T); }
      if (k % every === 0) hist.push([t, T[0], B, W]);
      if (o.stopAtGold && tGold < Infinity) break;
    }
    const at = s => { let best = hist[0]; for (const p of hist) { if (p[0] <= s + 1e-9) best = p; else break; } return best; };
    // thickness (mm) of meat above 70 °C under the crust at the golden moment (grey band)
    const grey = P => { if (!P) return NaN; let n = 0; for (let i = 1; i < P.length; i++) if (P[i] >= 70) n++; return n * dx * 1000; };
    return {
      hist, tDry, tGold, B, T: Array.from(T), evap, evapDeep, film0, crustW0, at,
      Ts120: at(120)[1], B180: at(180)[2], greyGold: grey(profGold), profGold, panT: Tp, h
    };
  }
  // the simple limit: a film of m kg/m² boiled by the pan's flux at 100 °C, all of it into the water
  const filmDelay = (gram, panT, h) => (gram / 1000) * LV / ((h || SEAR.h) * (panT - 100));
  // steady crust temperature once dry, with the meat under it held at 100 °C
  const crustSteady = (panT, h) => { h = h || SEAR.h; const g = 1 / (SEAR.d0 / 2 / MEAT.kDry + SEAR.dx / 2 / MEAT.k); return (h * panT + g * 100) / (h + g); };

  /* ───────── pH: how many amino groups are free to react ─────────
     The first Maillard step needs an uncharged amino group (–NH2). An amino group with acid constant pKa is
     uncharged in a fraction 1/(1 + 10^(pKa − pH)) (Henderson–Hasselbalch). The model scales the browning rate by that
     fraction alone, so it is an upper bound on the pH effect: later steps do not speed up with it. */
  const PKA = { alpha: 9.6, lysine: 10.5 };
  const amineFrac = (pH, pKa) => 1 / (1 + Math.pow(10, (pKa == null ? PKA.lysine : pKa) - pH));
  const phFactor = (pH, pKa, ref) => amineFrac(pH, pKa) / amineFrac(ref == null ? 6 : ref, pKa);
  const PH = { lemon: 2.3, vinegar: 2.8, meat: 5.6, onion: 5.5, water: 7, egg: 9, soda: 8.3, sodaBaked: 11.3, lye: 13.5 };

  /* ───────── the aroma window: two reactions in a row ─────────
     Precursors P turn into aroma compounds A (rate k1), and A turn into dark, bitter, burnt products C (rate k2):
     P → A → C, both first order, both Arrhenius. Exact solution (k1 ≠ k2):
       A(t) = k1/(k2 − k1)·(e^(−k1 t) − e^(−k2 t)),  C = 1 − P − A.
     A peaks at t* = ln(k2/k1)/(k2 − k1) with height (k1/k2)^(k2/(k2 − k1)). With Ea2 > Ea1, heat speeds the burning
     step more than the aroma step, so a hotter surface reaches its peak sooner and lower. The rates at 160 °C and
     the two activation energies are model choices (toy). */
  const AROMA = { Ea1: 109, Ea2: 160, k1_160: 0.5, k2_160: 0.1 };   // per minute at 160 °C
  function aroma(T, o) {
    o = o || {};
    const Ea1 = o.Ea1 || AROMA.Ea1, Ea2 = o.Ea2 || AROMA.Ea2;
    const k1 = AROMA.k1_160 * rateRel(T, Ea1, 160), k2 = AROMA.k2_160 * rateRel(T, Ea2, 160);
    const A = tm => Math.abs(k2 - k1) < 1e-12 ? k1 * tm * Math.exp(-k1 * tm) : k1 / (k2 - k1) * (Math.exp(-k1 * tm) - Math.exp(-k2 * tm));
    const P = tm => Math.exp(-k1 * tm);
    const C = tm => Math.max(0, 1 - P(tm) - A(tm));
    const tPeak = Math.abs(k2 - k1) < 1e-12 ? 1 / k1 : Math.log(k2 / k1) / (k2 - k1);
    const peak = A(tPeak);
    // the window: the span of time with A above 80% of its peak
    const lo = root(tm => A(tm) - 0.8 * peak, 1e-9, tPeak, 80), hi = root(tm => A(tm) - 0.8 * peak, tPeak, tPeak * 60 + 60, 80);
    // when the burnt share first passes one third
    const tBurnt = root(tm => C(tm) - 1 / 3, 0, 1e5, 120);
    return { k1, k2, A, P, C, tPeak, peak, lo, hi, width: hi - lo, tBurnt };
  }

  /* caramelisation: onset temperatures quoted in food-chemistry texts (°C), drawn to scale in a diagram only */
  const SUGARS = { fructose: 110, glucose: 160, sucrose: 160, maltose: 180 };

  return { fmt, root, K0, RGAS, LV, ARR, GOLD, rateRel, q10, goldenTime, degreesFor, MEAT, SEAR, FILM, START, sear, searFrom, filmDelay, crustSteady,
    PKA, PH, amineFrac, phFactor, AROMA, aroma, SUGARS };
});
