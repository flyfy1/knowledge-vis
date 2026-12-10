/* How long food takes to cook: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Units: SI inside the solver (m, s, W, J, kg, K differences), temperatures in °C, lengths at the API in cm where a
   name ends in Cm, times in seconds unless a name ends in Min or H. Every constant is listed with its source (from
   memory, unverified where marked) in BRIEF.md. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CookingModels = factory();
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
  const K0 = 273.15, SIGMA = 5.670e-8;

  /* bisection for a root of f on [a, b] (f(a), f(b) of opposite sign) */
  function root(f, a, b, n) {
    let fa = f(a);
    for (let i = 0; i < (n || 100); i++) {
      const m = (a + b) / 2, fm = f(m);
      if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m;
    }
    return (a + b) / 2;
  }

  /* ───────── materials and surroundings ─────────
     Lean meat and whole egg: typical handbook values (k in W/(m·K), rho in kg/m³, c in J/(kg·K)); food is mostly
     water, so alpha sits a little below water's 1.4e-7 m²/s. The surroundings are a temperature and a surface heat
     transfer coefficient h (W/(m²·K)), chosen inside the ranges quoted in heat-transfer texts; they are model
     choices, not measurements of any one stove. */
  const MEAT = { k: 0.46, rho: 1050, c: 3500 };
  const EGG = { k: 0.54, rho: 1035, c: 3600 };
  const alphaOf = F => F.k / (F.rho * F.c);
  const MEDIA = {
    water: { T: 100, h: 600 },    // food in boiling water
    steam: { T: 100, h: 1500 },   // condensing steam in a steamer
    fan: { T: 180, h: 35 },       // fan oven: forced convection + radiation
    oven: { T: 180, h: 20 },      // still oven: natural convection + radiation
    low: { T: 110, h: 18 },       // a low oven (the first half of a "reverse sear")
    pan: { T: 170, h: 150 },      // pan, flipped often: an effective, time-averaged contact coefficient
    bath: { T: 56, h: 200 },      // circulating water bath (sous vide); T is set by the reader
    air: { T: 22, h: 8 }          // resting on a board in a kitchen
  };
  // linearised radiation coefficient between a surface at Ts and walls at Tw (°C), emissivity e
  function hRad(Ts, Tw, e) { const a = Ts + K0, b = Tw + K0; return (e == null ? 0.9 : e) * SIGMA * (a * a + b * b) * (a + b); }

  /* ───────── the conduction solver ─────────
     Finite volumes on 0 ≤ r ≤ R for a slab (m = 0, R = half-thickness, both faces exposed), a long cylinder (m = 1)
     or a sphere (m = 2), symmetric about the centre. Implicit Euler in time (unconditionally stable), tridiagonal
     solve. The surface exchanges heat with surroundings at T∞ through h (a Robin condition); an optional volumetric
     source q(r) in W/m³ (the microwave chapter). The centre temperature is extrapolated from the two innermost cells
     using the symmetry T'(0) = 0. */
  const GEOM = { slab: 0, cyl: 1, sphere: 2 };
  function body(o) {
    const F = o.food || MEAT, m = GEOM[o.shape || 'slab'], R = o.R, N = o.N || 40, dr = R / N;
    const k = F.k, rc = F.rho * F.c, cap = o.cap === undefined ? 100 : o.cap;   // wet food: no cell above the boiling point
    const T = new Float64Array(N).fill(o.T0 == null ? 5 : o.T0);
    const face = r => Math.pow(r, m), vol = (a, b) => (Math.pow(b, m + 1) - Math.pow(a, m + 1)) / (m + 1);
    const V = new Float64Array(N), Aw = new Float64Array(N + 1);
    for (let i = 0; i < N; i++) V[i] = vol(i * dr, (i + 1) * dr);
    for (let i = 0; i <= N; i++) Aw[i] = face(i * dr);
    const a = new Float64Array(N), b = new Float64Array(N), cc = new Float64Array(N), d = new Float64Array(N);
    const cp = new Float64Array(N), dp = new Float64Array(N);
    let t = 0, evap = 0;
    const self = {
      R, N, dr, T, m, food: F,
      get t() { return t; },
      get evap() { return evap; },   // heat (J, per the geometry's unit face) sent into evaporation by the cap
      // one implicit step of length dt with surroundings (Tinf, h) and an optional source array q (W/m³ per cell)
      step(dt, Tinf, h, q) {
        for (let i = 0; i < N; i++) {
          const C = rc * V[i] / dt;
          const gw = i > 0 ? k * Aw[i] / dr : 0;
          const ge = i < N - 1 ? k * Aw[i + 1] / dr : Aw[N] / (dr / (2 * k) + 1 / h);
          a[i] = -gw; cc[i] = i < N - 1 ? -ge : 0; b[i] = C + gw + ge;
          d[i] = C * T[i] + (i === N - 1 ? ge * Tinf : 0) + (q ? q[i] * V[i] : 0);
        }
        cp[0] = cc[0] / b[0]; dp[0] = d[0] / b[0];
        for (let i = 1; i < N; i++) { const den = b[i] - a[i] * cp[i - 1]; cp[i] = cc[i] / den; dp[i] = (d[i] - a[i] * dp[i - 1]) / den; }
        T[N - 1] = dp[N - 1];
        for (let i = N - 2; i >= 0; i--) T[i] = dp[i] - cp[i] * T[i + 1];
        if (cap != null) for (let i = 0; i < N; i++) if (T[i] > cap) { evap += rc * V[i] * (T[i] - cap); T[i] = cap; }
        t += dt;
      },
      centre() { return (9 * T[0] - T[1]) / 8; },
      // temperature at a radius r (m) by linear interpolation between cell centres
      at(r) {
        const x = r / dr - 0.5;
        if (x <= 0) return self.centre() + (T[0] - self.centre()) * Math.max(0, (r / (dr / 2)));
        if (x >= N - 1) return T[N - 1];
        const i = Math.floor(x), f = x - i; return T[i] * (1 - f) + T[i + 1] * f;
      },
      surface(Tinf, h) { const g = 2 * k / dr, s = (g * T[N - 1] + h * Tinf) / (g + h); return cap != null ? Math.min(cap, s) : s; },
      // heat content above T0 per unit face area (slab) or per body (sphere), in J; only used by tests
      energy(Tref) { let s = 0; for (let i = 0; i < N; i++) s += rc * V[i] * (T[i] - Tref); return s; }
    };
    return self;
  }
  // a sensible step: 1/800 of the diffusion time R²/α, capped at 5 s
  const autoDt = (R, F) => Math.min(5, R * R / alphaOf(F || MEAT) / 800);

  /* Cook in surroundings (Tinf, h) until the centre reaches target or tMax passes. Returns the crossing time
     (interpolated, Infinity if never), the centre history and the body at the end. */
  function cookTo(o, target, tMax) {
    const B = body(o), dt = o.dt || autoDt(o.R, o.food), tm = tMax || 6 * 3600;
    let prev = B.centre(), hit = Infinity;
    const hist = [[0, prev, B.surface(o.Tinf, o.h)]];
    while (B.t < tm) {
      B.step(dt, o.Tinf, o.h, o.q);
      const c = B.centre();
      hist.push([B.t, c, B.surface(o.Tinf, o.h)]);
      if (target != null && c >= target && prev < target) { hit = B.t - dt + dt * (target - prev) / (c - prev); break; }
      prev = c;
    }
    return { time: hit, hist, body: B };
  }

  /* ───────── analytic checks (series solutions) ─────────
     Constant surroundings, uniform start. θ = (T − T∞)/(T0 − T∞), Fo = αt/R², Bi = hR/k.
     slab:   λ tan λ = Bi, C = 4 sin λ / (2λ + sin 2λ), θ = Σ C e^(−λ²Fo) cos(λ r/R)
     sphere: 1 − λ cot λ = Bi, C = 4 (sin λ − λ cos λ) / (2λ − sin 2λ), θ = Σ C e^(−λ²Fo) sin(λ r/R)/(λ r/R)
     Bi = Infinity gives the pinned-surface case. */
  function eigen(shape, Bi, n) {
    const out = [];
    for (let j = 0; j < n; j++) {
      let lam;
      if (shape === 'slab') {
        if (!isFinite(Bi)) lam = (j + 0.5) * Math.PI;
        else lam = root(x => x * Math.tan(x) - Bi, j * Math.PI + 1e-12, (j + 0.5) * Math.PI - 1e-12, 200);
        out.push([lam, 4 * Math.sin(lam) / (2 * lam + Math.sin(2 * lam))]);
      } else {
        if (!isFinite(Bi)) lam = (j + 1) * Math.PI;
        else lam = root(x => 1 - x / Math.tan(x) - Bi, j * Math.PI + 1e-9, (j + 1) * Math.PI - 1e-9, 200);
        out.push([lam, 4 * (Math.sin(lam) - lam * Math.cos(lam)) / (2 * lam - Math.sin(2 * lam))]);
      }
    }
    return out;
  }
  function series(shape, Bi, Fo, rho, n) {
    const E = eigen(shape, Bi, n || 60);
    let s = 0;
    for (const [lam, C] of E) {
      const sp = shape === 'slab' ? Math.cos(lam * rho) : (rho === 0 ? 1 : Math.sin(lam * rho) / (lam * rho));
      s += C * Math.exp(-lam * lam * Fo) * sp;
    }
    return s;
  }

  /* ───────── ch1–2: a slab of meat in a medium ───────── */
  // centre target temperatures (doneness, °C): cooks' consensus values, see BRIEF.md
  const DONE = { rare: 52, mrare: 57, medium: 63, mwell: 66, well: 71 };
  function slabCook(o) {
    const P = Object.assign({ thickCm: 3, T0: 5, medium: 'water', target: DONE.mrare, shape: 'slab', bathT: 56 }, o || {});
    const Mx = MEDIA[P.medium], Tinf = P.medium === 'bath' ? P.bathT : Mx.T;
    const R = P.thickCm / 200;
    const r = cookTo({ shape: P.shape, R, T0: P.T0, Tinf, h: Mx.h, N: P.N || 40 }, P.target, 8 * 3600);
    // at the moment the centre arrives: how much of the thickness is above 70 °C ("grey band") and the surface temperature
    const B = r.body;
    let hot = 0; for (let i = 0; i < B.N; i++) if (B.T[i] > 70) hot++;
    return { time: r.time, hist: r.hist, body: B, Tinf, h: Mx.h, Bi: Mx.h * R / B.food.k, greyFrac: hot / B.N, surface: B.surface(Tinf, Mx.h) };
  }
  // cooking time against thickness: a sweep (minutes), and the local exponent d ln t / d ln L between L and 2L
  function timeMin(medium, thickCm, shape, T0, target) {
    return slabCook({ medium, thickCm, shape: shape || 'slab', T0: T0 == null ? 5 : T0, target: target || DONE.mrare, N: 30 }).time / 60;
  }
  function exponent(medium, thickCm, shape) {
    return Math.log(timeMin(medium, 2 * thickCm, shape) / timeMin(medium, thickCm, shape)) / Math.LN2;
  }

  /* ───────── ch3: an egg ─────────
     A sphere of the egg's volume, yolk a third of the mass (so its radius is (1/3)^(1/3) ≈ 0.69 of the egg's);
     egg properties uniform. Water at its boiling point (ch7) or set by the reader. Williams' one-term form:
     t = R²/(π²α) · ln(A·(T0 − Tw)/(Tx − Tw)), A = 2 sin(πρ)/(πρ) at ρ = r/R (A = 2 at the centre). */
  const EGGM = { yolkFrac: 1 / 3, h: 600 };
  const eggR = gram => Math.cbrt(3 * gram / 1000 / (4 * Math.PI * EGG.rho));
  const yolkRho = () => Math.cbrt(EGGM.yolkFrac);
  const williamsA = rho => rho === 0 ? 2 : 2 * Math.sin(Math.PI * rho) / (Math.PI * rho);
  function williams(gram, T0, Tw, Tx, rho) {
    const R = eggR(gram), A = williamsA(rho == null ? yolkRho() : rho);
    const arg = A * (T0 - Tw) / (Tx - Tw);
    return arg <= 1 ? 0 : R * R / (Math.PI * Math.PI * alphaOf(EGG)) * Math.log(arg);
  }
  // egg goals, each a point (fraction of the yolk radius) and a temperature: the yolk edge at 63 °C (the white is set
  // all the way in, the yolk still runs), four-fifths of the way out in the yolk at 65 °C (an outer rim of yolk has
  // thickened around a liquid heart: "jammy"), the centre at 70 °C (set through)
  const EGG_GOALS = { soft: { at: 1, T: 63 }, jammy: { at: 0.8, T: 65 }, hard: { at: 0, T: 70 } };
  function egg(o) {
    const P = Object.assign({ gram: 57, T0: 5, Tw: 100, goal: 'soft', tMax: 40 * 60 }, o || {});
    const R = eggR(P.gram), B = body({ shape: 'sphere', R, T0: P.T0, food: EGG, N: 40, cap: null }), dt = 1;
    const ry = yolkRho() * R, at = f => f === 0 ? B.centre() : B.at(f * ry);
    const hist = [[0, B.centre(), B.at(ry), B.at(0.85 * R)]];
    const keys = Object.keys(EGG_GOALS), times = {}, prev = {};
    keys.forEach(g => { times[g] = Infinity; prev[g] = at(EGG_GOALS[g].at); });
    while (B.t < P.tMax) {
      B.step(dt, P.Tw, EGGM.h);
      for (const g of keys) {
        const G = EGG_GOALS[g], v = at(G.at);
        if (times[g] === Infinity && v >= G.T && prev[g] < G.T) times[g] = B.t - dt + dt * (G.T - prev[g]) / (v - prev[g]);
        prev[g] = v;
      }
      if (B.t % 5 === 0) hist.push([B.t, B.centre(), B.at(ry), B.at(0.85 * R)]);
      if (keys.every(g => isFinite(times[g])) && B.t > times.hard * 1.15) break;
    }
    const G = EGG_GOALS[P.goal];
    return { R, ry, hist, times, time: times[P.goal], formula: williams(P.gram, P.T0, P.Tw, G.T, G.at * yolkRho()), reach: P.Tw > G.T };
  }

  /* ───────── ch4: collagen against water loss ─────────
     Two first-order processes in a piece held at T (°C) for t hours, both toys anchored on cooks' times.
     Collagen → gelatin: dX/dt = k(T)(1 − X), Arrhenius k = k95·exp(−(E/R)(1/T − 1/T95)), with k95 and E/R fitted to two
     recalled rules of thumb: a tough cut is tender (X = 0.9) after about 2.5 h at a 95 °C simmer and about 48 h at
     60 °C (sous-vide braising cuts). Water squeezed out by shrinking fibres: W(t) = Weq(T)(1 − e^(−t/τ)), Weq a
     logistic step from 5% to 35% centred at 62 °C, shaped like published cooking-loss curves for beef (illustrative). */
  const COLL = { tTender95: 2.5, tTender60: 48, X: 0.9 };
  COLL.k95 = -Math.log(1 - COLL.X) / COLL.tTender95;                                       // per hour
  COLL.EoR = Math.log(COLL.tTender60 / COLL.tTender95) / (1 / (60 + K0) - 1 / (95 + K0));  // K
  const kColl = T => COLL.k95 * Math.exp(-COLL.EoR * (1 / (T + K0) - 1 / (95 + K0)));
  const tenderH = T => -Math.log(1 - COLL.X) / kColl(T);
  const collagenX = (T, tH) => 1 - Math.exp(-kColl(T) * tH);
  const WATER = { lo: 0.05, span: 0.30, mid: 62, w: 4, tau: 0.5 };
  const weq = T => WATER.lo + WATER.span / (1 + Math.exp(-(T - WATER.mid) / WATER.w));
  const waterLoss = (T, tH) => weq(T) * (1 - Math.exp(-tH / WATER.tau));
  function braise(o) {
    const P = Object.assign({ T: 95 }, o || {});
    const tt = tenderH(P.T);
    return { tender: tt, lossAtTender: waterLoss(P.T, tt), eq: weq(P.T), k: kColl(P.T), q10: kColl(P.T + 10) / kColl(P.T) };
  }

  /* ───────── ch6: carry-over while resting ─────────
     Cook in the chosen medium until the centre reaches the pull temperature, then rest in kitchen air (MEDIA.air).
     The centre keeps rising while the outer layers, hotter than the centre, still hand heat inwards.
     On the board the wet surface loses heat three ways: convection (hc), radiation (hr) and evaporation. Evaporation
     uses the Lewis analogy, mass-transfer coefficient hc/(ρ_air·c_air), driven by the saturated vapour density at the
     surface (Antoine, ch7) against the kitchen's (22 °C, 50% humidity); it is folded into an effective h each step. */
  const REST = { hc: 5, hr: 6, Ta: 22, rh: 0.5, L: 2.35e6, rhoAir: 1.2, cAir: 1006, Mw: 0.018015, Rg: 8.314 };
  const vapourDensity = T => vapourKPa(T) * 1000 * REST.Mw / (REST.Rg * (T + K0));   // kg/m³, saturated
  function restH(Ts) {
    const hm = REST.hc / (REST.rhoAir * REST.cAir), rv = Math.max(0, vapourDensity(Ts) - REST.rh * vapourDensity(REST.Ta));
    const dT = Math.max(0.5, Ts - REST.Ta);
    return { conv: REST.hc, rad: REST.hr, evap: hm * REST.L * rv / dT, total: REST.hc + REST.hr + hm * REST.L * rv / dT };
  }
  function rest(o) {
    const P = Object.assign({ thickCm: 3, medium: 'pan', pull: 52, T0: 5, restMin: 30, shape: 'slab', evap: true }, o || {});
    const Mx = MEDIA[P.medium], R = P.thickCm / 200;
    const c = cookTo({ shape: P.shape, R, T0: P.T0, Tinf: Mx.T, h: Mx.h, N: 40 }, P.pull, 10 * 3600);
    const B = c.body, dt = Math.min(2, autoDt(R)), Ta = REST.Ta;
    const hist = c.hist.map(([t, cc, s]) => [t, cc, s]);
    const tPull = B.t, surfPull = c.hist[c.hist.length - 1][2];
    let peak = B.centre(), tPeak = 0, h = P.evap ? restH(surfPull).total : REST.hc + REST.hr;
    // rest at least restMin, and on until the centre has turned down (a minute past its peak; 3 h at most)
    while (B.t < tPull + P.restMin * 60 || (B.t - tPull - tPeak < 60 && B.t < tPull + 3 * 3600)) {
      B.step(dt, Ta, h);
      const cc = B.centre(), s = B.surface(Ta, h);
      if (P.evap) h = restH(s).total;
      if (cc > peak) { peak = cc; tPeak = B.t - tPull; }
      hist.push([B.t, cc, s]);
    }
    return { cookTime: tPull, peak, rise: peak - P.pull, tPeak, hist, pull: P.pull, surfPull };
  }

  /* ───────── ch7: boiling point against altitude and pressure ─────────
     Antoine equation for water (mmHg, °C; two published constant sets, 1–100 °C and 99–374 °C) and the
     International Standard Atmosphere below 11 km. */
  const ANT = [{ A: 8.07131, B: 1730.63, C: 233.426 }, { A: 8.14019, B: 1810.94, C: 244.485 }];
  function boilAtKPa(kpa) {
    const mm = kpa * 760 / 101.325, lo = ANT[0];
    const t = lo.B / (lo.A - Math.log10(mm)) - lo.C;
    if (t <= 100) return t;
    const hi = ANT[1]; return hi.B / (hi.A - Math.log10(mm)) - hi.C;
  }
  function vapourKPa(T) { const s = T <= 100 ? ANT[0] : ANT[1]; return Math.pow(10, s.A - s.B / (s.C + T)) * 101.325 / 760; }
  const pressureAt = m => 101.325 * Math.pow(1 - 2.25577e-5 * m, 5.25588);   // kPa
  const boilAtAltitude = m => boilAtKPa(pressureAt(m));
  // a pressure cooker adds its gauge pressure (kPa) to the air pressure
  const cookerT = (gaugeKPa, m) => boilAtKPa(pressureAt(m || 0) + gaugeKPa);

  /* ───────── ch8: a microwave as a heat source inside the solver ─────────
     Power absorbed per volume falls as e^(−x/δ) from each face of a slab (δ: power penetration depth); the total
     absorbed power per face area is fixed by the oven. The surface loses heat to the air in the cavity. Evaporation,
     standing waves and thawing are left out. */
  // watts: power absorbed by the food (a 700–1,000 W oven puts roughly half to two-thirds of its rating into a
  // plateful); gram: the food's mass, which with the thickness sets its face area
  function microwave(o) {
    const P = Object.assign({ thickCm: 4, deltaCm: 1, watts: 500, gram: 500, min: 2, T0: 5 }, o || {});
    const R = P.thickCm / 200, d = P.deltaCm / 100, N = 60;
    const area = P.gram / 1000 / (MEAT.rho * 2 * R);           // m², one face
    P.fluxW = P.watts / (2 * area);                             // W per m² of each face
    const B = body({ shape: 'slab', R, T0: P.T0, N });
    // cells run from the centre (i = 0) to the surface; depth from the nearer face x = R − r, plus the far face's share.
    // Each face's beam deposits its flux over the whole thickness: ∫₀^{2R} e^(−x/δ) dx = δ(1 − e^(−2R/δ)).
    const q = new Float64Array(N), norm = d * (1 - Math.exp(-2 * R / d));
    for (let i = 0; i < N; i++) {
      const r = (i + 0.5) * B.dr, x1 = R - r, x2 = R + r;
      q[i] = P.fluxW * (Math.exp(-x1 / d) + Math.exp(-x2 / d)) / norm;
    }
    const dt = 1;
    while (B.t < P.min * 60) B.step(dt, 22, 10, q);
    // share of the absorbed power deposited in the outer 1 cm of each face
    const outer = Math.min(1, (1 - Math.exp(-Math.min(0.01, R) / d)) / (1 - Math.exp(-2 * R / d)));
    return { centre: B.centre(), at1cm: B.at(Math.max(0, R - 0.01)), surface: B.surface(22, 10), outer, body: B };
  }

  /* ───────── ch9: lethality is temperature × time ─────────
     A D-value at a reference temperature and a z-value: one log reduction takes D·10^(−(T − Tref)/z) minutes at T.
     Anchored on a recalled point of the USDA-FSIS poultry tables for Salmonella (7 log reductions in about 26 min at
     60 °C) and z = 5.6 °C (the spacing of the same tables); real tables depend on fat content and are the authority.
     Integrated along the centre-temperature curve of the slab solver in a water bath. */
  const LETH = { Tref: 60, D: 26 / 7, z: 5.6, goal: 7 };
  const dMin = T => LETH.D * Math.pow(10, -(T - LETH.Tref) / LETH.z);
  const holdMin = (T, logs) => (logs == null ? LETH.goal : logs) * dMin(T);
  function pasteurise(o) {
    const P = Object.assign({ thickCm: 3, bathT: 60, T0: 5 }, o || {});
    const R = P.thickCm / 200, B = body({ shape: 'slab', R, T0: P.T0, N: 30 }), dt = 5;
    let logs = 0, tSafe = Infinity, tNear = Infinity;
    const hist = [[0, B.centre(), 0]];
    while (B.t < 12 * 3600) {
      const c0 = B.centre();
      B.step(dt, P.bathT, MEDIA.bath.h);
      const c1 = B.centre(), c = (c0 + c1) / 2;
      logs += dt / 60 / dMin(c);
      if (tNear === Infinity && c1 >= P.bathT - 0.5) tNear = B.t;
      if (tSafe === Infinity && logs >= LETH.goal) tSafe = B.t;
      if (B.t % 60 === 0) hist.push([B.t, c1, logs]);
      if (isFinite(tSafe) && isFinite(tNear) && B.t > Math.max(tSafe, tNear) * 1.2) break;
    }
    return { tNear, tSafe, hold: holdMin(P.bathT), hist };
  }

  return {
    fmt, K0, SIGMA, root, MEAT, EGG, MEDIA, alphaOf, hRad, GEOM, body, autoDt, cookTo, eigen, series,
    DONE, slabCook, timeMin, exponent,
    EGGM, eggR, yolkRho, williamsA, williams, EGG_GOALS, egg,
    COLL, kColl, tenderH, collagenX, WATER, weq, waterLoss, braise,
    REST, REST_H: restH, vapourDensity, rest, ANT, boilAtKPa, vapourKPa, pressureAt, boilAtAltitude, cookerT,
    microwave, LETH, dMin, holdMin, pasteurise
  };
});
