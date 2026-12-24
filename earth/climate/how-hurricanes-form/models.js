/* How do hurricanes form: the page's models. Pure functions, no DOM; used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.HurricaneModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const G = 9.81, OMEGA = 7.2921e-5, RHO = 1025, CP_SEA = 3990;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const fmt = (x, d = 0) => { const s = Number(x).toFixed(d), p = s.replace(/^-(0(\.0+)?)$/, '$1').split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.').replace('-', '−'); };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const gauss = U => Math.sqrt(-2 * Math.log(1 - U())) * Math.cos(2 * Math.PI * U());

  /* ── ch1: wind classes, metres per second, each on its agency's own averaging time ── */
  const kmh = v => v / 3.6;
  const SCALES = {
    us: { min: 1, steps: [119, 154, 178, 209, 252].map(kmh) },      // Saffir–Simpson, lower edges printed in km/h by the US National Weather Service
    cn: { min: 2, steps: [32.7, 41.5, 51.0] },                       // GB/T 19201-2006
    jp: { min: 10, steps: [33, 44, 54] },                            // JMA
    hk: { min: 10, steps: [118, 150, 185].map(kmh) }                 // HKO
  };
  const K10 = 0.93;                                                  // 1 min → 10 min at sea, Harper et al. 2010 (Typhoon Committee manual, 2023 edition, table 2)

  /* ── ch4: a ring of air drawn inwards. M = r·v + f·r²/2. Friction: a bulk drag on a layer of depth h while the ring drifts in at speed u ── */
  const cor = lat => 2 * OMEGA * Math.sin(lat * Math.PI / 180);
  const RING = { cd: 1.5e-3, h: 1000, u: 8 };
  function ring({ lat = 15, r0 = 400, r1 = 40, drag = false } = {}) {
    const f = cor(lat), R0 = r0 * 1e3, R1 = r1 * 1e3, N = 4000, pts = [], M0 = f * R0 * R0 / 2;
    const vOf = (M, r) => M / r - f * r / 2, loss = (M, r) => { const v = Math.max(0, vOf(M, r)); return drag ? RING.cd * v * v * r / (RING.h * RING.u) : 0; };
    let M = M0, r = R0; const d = (R0 - R1) / N;
    for (let i = 0; i <= N; i++) {
      if (i % 40 === 0) pts.push([r / 1e3, vOf(M, r)]);
      if (i === N) break;
      const k1 = loss(M, r), k2 = loss(M - k1 * d / 2, r - d / 2); M -= k2 * d; r -= d;      // midpoint rule
    }
    return { f, M0, M, v: vOf(M, R1), kept: M0 > 0 ? M / M0 : 1, pts };
  }

  /* ── ch6: income and spending of the heat engine (constants as on the page how-weather-is-forecast, ch7) ── */
  const PI = { To: 200, RH: 0.8, CkCd: 0.9, p: 1015, Lv: 2.5e6, rho: 1.15, cd: 1.5e-3 };
  const esat = Tc => 6.112 * Math.exp(17.67 * Tc / (Tc + 243.5));
  const qsat = (Tc, p = PI.p) => { const e = esat(Tc); return 0.622 * e / (p - 0.378 * e); };
  function engine({ sst = 28, to = -73.15, rh = PI.RH } = {}) {
    const Ts = sst + 273.15, To = to + 273.15, dk = PI.Lv * qsat(sst) * (1 - rh), eff = (Ts - To) / Ts;
    const spend = V => PI.rho * PI.cd * V ** 3;                                                // friction at the sea surface, W/m²
    const heat = V => PI.rho * PI.cd * PI.CkCd * V * dk;                                       // heat from the sea, W/m²
    const income = V => eff * (heat(V) + spend(V));                                            // friction's heat goes back into the engine
    return { Ts, To, dk, eff, V: Math.sqrt(PI.CkCd * (Ts - To) / To * dk), V86: Math.sqrt(PI.CkCd * eff * dk), spend, heat, income };
  }
  /* Published potential intensity (pyPI sample output, monthly means of MERRA-2 for 2004, 30° S to 30° N, all months): sea temperature, 10 %, median, 90 % */
  const PUBLISHED = [[24, 20.9, 36.2, 47.5], [25, 34.6, 43.4, 53.5], [26, 48.4, 54.5, 61.2], [27, 62.5, 67.1, 70.7], [28, 69.2, 75.0, 79.8], [29, 74.0, 79.4, 84.4], [30, 82.6, 86.1, 89.6]];

  /* ── ch7: a storm stirs the sea (Price 2009, eq. 5: mix down until the bulk Richardson number reaches 0.6) ── */
  const SEA = { top: 29.5, grad: 0.15, deep: 10, alpha: 3.2e-4, Rh: 35e3, tau: 5.5, S: 1.2, C: 0.6, Q: 5e7, Uref: 5.5, shelf: 30 };
  const profile = (z, layer) => (z <= layer ? SEA.top : Math.max(SEA.deep, SEA.top - SEA.grad * (z - layer)));
  function stir({ layer = 40, speed = 5.5, bottom = 400 } = {}) {
    const dz = 0.25, stop = SEA.C * (4 * SEA.Rh / speed * SEA.S * SEA.tau / RHO) ** 2; let sum = 0, d = 0, Td = SEA.top;
    while (d < bottom - 1e-9) { sum += profile(d + dz / 2, layer) * dz; d += dz; Td = sum / d; if (G * SEA.alpha * (Td - profile(d, layer)) * d ** 3 >= stop) break; }
    const Q = SEA.Q * SEA.Uref / speed, drink = Q / (RHO * CP_SEA * d);                       // heat taken by the storm, scaled with its time overhead
    return { d, Td, mix: SEA.top - Td, drink, cool: SEA.top - Td + drink, Q, T: Td - drink, hitBottom: d >= bottom - 1e-9 };
  }
  /* heat offered by a sea of temperature T to air that was in balance with the undisturbed sea (80 % humid, same temperature) */
  const offer = T => PI.Lv * (qsat(T) - PI.RH * qsat(SEA.top)) + 1005 * (T - SEA.top);
  const offerShare = T => Math.max(0, offer(T) / offer(SEA.top));

  /* ── ch8: the cone. Circle radii of the US National Hurricane Center for the Atlantic, 2026, nautical miles ── */
  const NMI = 1.852, HOURS = [0, 12, 24, 36, 48, 60, 72, 96, 120], CIRC = [0, 25, 39, 49, 62, 77, 95, 134, 200].map(x => x * NMI);
  const HKO = { 24: 100, 48: 170, 72: 255, 96: 345, 120: 465 };                              // km, 70 %
  const STEP = 3, STEPS = 120 / STEP, NODE = 12, KEEP = 0.99;                                  // hours; KEEP: how much of an error is still there 12 h later (own setting, chosen so that the whole track stays inside 60–70 % of the time)
  const lerp = (xs, ys, x) => { let i = 1; while (i < xs.length - 1 && xs[i] < x) i++; const a = (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[i - 1] + a * (ys[i] - ys[i - 1]); };
  const SCALE90 = Math.sqrt(Math.log(10) / Math.log(3));                                       // from a circle that holds 2/3 to one that holds 9/10, for round errors
  const radius = (h, ninety = false) => lerp(HOURS, CIRC, h) * (ninety ? SCALE90 : 1);
  const centre = h => { const a = h / 120, s = 18 * h; return [-s * (1 - 0.42 * a), s * (0.28 + 0.42 * a)]; };   // forecast track, km: west-north-west, then turning north
  function track(U) {                                                                          // one real track = forecast + a slowly changing error
    let x = gauss(U), y = gauss(U); const out = [], n = Math.sqrt(1 - KEEP * KEEP), node = [[x, y], [x, y]];
    for (let h = 2 * NODE; h <= 120; h += NODE) { x = KEEP * x + n * gauss(U); y = KEEP * y + n * gauss(U); node.push([x, y]); }
    for (let i = 0; i <= STEPS; i++) {
      const h = i * STEP, j = Math.min(node.length - 2, Math.floor(h / NODE)), a = h / NODE - j, s = radius(h) / Math.sqrt(2 * Math.log(3)), c = centre(h), e = k => node[j][k] + a * (node[j + 1][k] - node[j][k]);
      out.push([c[0] + s * e(0), c[1] + s * e(1)]);
    }
    return out;
  }
  const LINE = []; for (let h = 0; h <= 120; h++) LINE.push([h, ...centre(h)]);
  const inCone = (p, ninety) => LINE.some(([h, x, y]) => Math.hypot(p[0] - x, p[1] - y) <= radius(h, ninety) + 1e-6);
  const inCircle = (tr, h, ninety) => { const p = tr[h / STEP], c = centre(h); return Math.hypot(p[0] - c[0], p[1] - c[1]) <= radius(h, ninety); };
  const wholeIn = (tr, ninety) => tr.every(p => inCone(p, ninety));
  function cone({ seed = 1, n = 100, hour = 72, ninety = false } = {}) {
    const U = rng(seed), tracks = []; for (let i = 0; i < n; i++) tracks.push(track(U));
    const whole = tracks.map(t => wholeIn(t, ninety));
    return { tracks, whole, at: tracks.filter(t => inCircle(t, hour, ninety)).length, all: whole.filter(Boolean).length };
  }

  /* ── ch9: steady wind set-up over a shelf of even depth, plus the lift under low pressure ── */
  const SURGE = { tau: 2.7 / 1600, perHpa: 0.01 };                                             // Stewart: 40 m/s ↔ 2.7 Pa; 1 cm per hPa (JMA)
  function surge({ wind = 40, depth = 20, width = 100, drop = 60 } = {}) {
    const tau = SURGE.tau * wind * wind, k = 2 * tau / (RHO * G), at = x => Math.sqrt(depth * depth + k * x * 1e3) - depth;
    const push = at(width), lift = SURGE.perHpa * drop;
    return { tau, push, lift, total: push + lift, line: tau * width * 1e3 / (RHO * G * depth), at };
  }

  return { G, OMEGA, RHO, CP_SEA, clamp, fmt, rng, gauss, SCALES, K10, cor, RING, ring, PI, esat, qsat, engine, PUBLISHED, SEA, profile, stir, offer, offerShare, NMI, HOURS, CIRC, HKO, STEP, KEEP, SCALE90, radius, centre, track, inCone, inCircle, wholeIn, cone, SURGE, surge };
});
