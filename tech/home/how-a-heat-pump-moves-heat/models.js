/* How a heat pump moves heat: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Units: temperatures in °C unless a name ends in K; pressures in bar (absolute); specific enthalpy in kJ/kg,
   specific entropy in kJ/(kg·K); powers in kW (W/K for heat-loss coefficients); energy in kWh; money in yuan.
   Sources for every constant are listed in BRIEF.md. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HeatPumpModels = factory();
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
  const K0 = 273.15;

  /* bisection for a root of a monotone f on [a, b] */
  function root(f, a, b, n) {
    let fa = f(a);
    for (let i = 0; i < (n || 100); i++) {
      const m = (a + b) / 2, fm = f(m);
      if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m;
    }
    return (a + b) / 2;
  }

  /* ───────── ch1: boiling point against pressure, latent heat ─────────
     Clausius–Clapeyron with a constant B = L·M/R, pinned at one point of each fluid's saturation table; the latent
     heat of propane follows Watson's rule hfg ∝ (Tcrit − T)^0.38. Sensible heats are constant specific heats. */
  const WATER = { tb: 100, p0: 1.01325, hfg: 2257, cp: 4.18, M: 18.015 };
  WATER.B = WATER.hfg * WATER.M / 8.314;             // K
  const R290 = {
    name: 'R-290', M: 44.10, tcrit: 96.74,           // °C
    t0: 0, p0: 4.7446, t40: 40, p40: 13.694,         // two saturation points (NIST Webbook), bar
    hfg0: 374.87,                                    // kJ/kg at 0 °C (NIST: 574.87 − 200)
    cpl: 2.68, cpv: 2.10,                            // liquid (NIST h_l from 0 to 40 °C) and superheated-vapour specific heats, kJ/(kg·K)
    h0: 200, s0: 1                                   // IIR reference: saturated liquid at 0 °C
  };
  R290.B = Math.log(R290.p40 / R290.p0) / (1 / (R290.t0 + K0) - 1 / (R290.t40 + K0));   // K
  function psat(t, F) { F = F || R290; return F.p0 * Math.exp(-F.B * (1 / (t + K0) - 1 / (F.t0 + K0))); }
  function tsat(p, F) { F = F || R290; return 1 / (1 / (F.t0 + K0) - Math.log(p / F.p0) / F.B) - K0; }
  function waterBoil(p) { return 1 / (1 / (WATER.tb + K0) - Math.log(p / WATER.p0) / WATER.B) - K0; }
  function waterPsat(t) { return WATER.p0 * Math.exp(-WATER.B * (1 / (t + K0) - 1 / (WATER.tb + K0))); }
  function hfg(t, F) { F = F || R290; return t >= F.tcrit ? 0 : F.hfg0 * Math.pow((F.tcrit - t) / (F.tcrit - F.t0), 0.38); }
  const hl = (t, F) => { F = F || R290; return F.h0 + F.cpl * (t - F.t0); };
  const hv = (t, F) => hl(t, F) + hfg(t, F);
  const sl = (t, F) => { F = F || R290; return F.s0 + F.cpl * Math.log((t + K0) / (F.t0 + K0)); };
  const sv = (t, F) => sl(t, F) + hfg(t, F) / (t + K0);
  // ch1 readouts for a pressure p (bar): both boiling points, propane's latent heat there, and how many kelvin of
  // liquid-water warming the same kilogram of evaporating propane is worth
  function boilAt(p) {
    const tp = tsat(p), L = hfg(tp);
    return { tw: waterBoil(p), tp, L, waterK: L / WATER.cp, ratioWater: WATER.hfg / WATER.cp };
  }

  /* ───────── ch2: the vapour-compression cycle on a pressure–enthalpy chart ─────────
     1 suction (saturated vapour + superheat) → 2 compressor (isentropic, then divided by its isentropic efficiency)
     → 3 condenser outlet (liquid, minus subcooling) → 4 expansion valve (constant enthalpy) → 1 evaporator.
     Superheated vapour: s(T, p) = sv(Tsat(p)) + cpv·ln(T/Tsat). */
  const CYCLE = { te: 0, tc: 40, eta: 0.7, sh: 0, sc: 0 };
  function cycle(o) {
    const P = Object.assign({}, CYCLE, o || {});
    const pe = psat(P.te), pc = psat(P.tc);
    const t1 = P.te + P.sh, h1 = hv(P.te) + R290.cpv * P.sh;
    const s1 = sv(P.te) + R290.cpv * Math.log((t1 + K0) / (P.te + K0));
    let h2s, t2s, wet = false;
    if (s1 >= sv(P.tc)) {   // ends superheated: isentropic line in the vapour region
      t2s = (P.tc + K0) * Math.exp((s1 - sv(P.tc)) / R290.cpv) - K0;
      h2s = hv(P.tc) + R290.cpv * (t2s - P.tc);
    } else {                // ends inside the dome
      const x = (s1 - sl(P.tc)) / (sv(P.tc) - sl(P.tc));
      h2s = hl(P.tc) + x * hfg(P.tc); t2s = P.tc; wet = true;
    }
    const w = (h2s - h1) / P.eta, h2 = h1 + w;
    const t2 = h2 >= hv(P.tc) ? P.tc + (h2 - hv(P.tc)) / R290.cpv : P.tc;
    const h3 = hl(P.tc - P.sc), h4 = h3;
    const qe = h1 - h4, qc = h2 - h3;
    const x4 = (h4 - hl(P.te)) / hfg(P.te);
    const carnotH = (P.tc + K0) / (P.tc - P.te), carnotC = (P.te + K0) / (P.tc - P.te);
    return { pe, pc, ratio: pc / pe, h1, h2s, h2, h3, h4, t1, t2s, t2, wet, w, wIs: h2s - h1, qe, qc, x4,
      copH: qc / w, copC: qe / w, carnotH, carnotC, etaII: (qc / w) / carnotH };
  }
  function dome(t0, t1, dt) {
    const out = [];
    for (let t = t0; t <= t1 + 1e-9; t += dt) out.push({ t, p: psat(t), hl: hl(t), hv: hv(t) });
    return out;
  }

  /* ───────── ch3: COP against the two temperatures ─────────
     Carnot heating COP from the outdoor (source) and flow (sink) temperatures; the cycle above with heat-exchanger
     approaches; and a regression of manufacturers' data for real machines: Ruhnau, Hirth & Praktiknjo 2019
     (Scientific Data 6:189, eq. 4), COP = a + b·ΔT + c·ΔT², ΔT = sink − source. */
  const COPM = { appE: 6, appC: 5, eta: 0.7 };
  const COPFIT = { ashp: [6.08, -0.09, 0.0005], gshp: [10.29, -0.21, 0.0012] };
  function carnotHeat(tout, tflow) { return (tflow + K0) / (tflow - tout); }
  function cycleCop(tout, tflow, o) { const P = Object.assign({}, COPM, o || {}); return cycle({ te: tout - P.appE, tc: tflow + P.appC, eta: P.eta }).copH; }
  function fitCop(dT, kind) { const c = COPFIT[kind || 'ashp']; return c[0] + c[1] * dT + c[2] * dT * dT; }
  function realCop(tout, tflow) { return fitCop(tflow - tout, 'ashp'); }

  /* ───────── ch4: when it is colder outside ─────────
     House demand is linear in the outdoor temperature below the heating threshold; the unit's maximum output falls
     linearly with outdoor temperature from its rating at 7 °C, and it stops at its low-temperature limit. Electric
     resistance (COP 1) covers what the heat pump cannot. Unit shapes are illustrative (BRIEF.md). */
  const COLD = { design: 8, tdesign: -15, tbase: 16, flow: 45,
    units: { std: { cap7: 8, slope: 0.025, tmin: -20 }, cc: { cap7: 8, slope: 0.006, tmin: -30 } } };
  function demand(tout) { return Math.max(0, COLD.design * (COLD.tbase - tout) / (COLD.tbase - COLD.tdesign)); }
  function capacity(tout, kind) {
    const u = COLD.units[kind || 'std'];
    if (tout < u.tmin) return 0;
    return u.cap7 * Math.min(1.1, 1 - u.slope * (7 - tout));
  }
  function coldPoint(tout, kind) {
    const d = demand(tout), cap = capacity(tout, kind), cop = Math.max(1, realCop(tout, COLD.flow));
    const hp = Math.min(d, cap), backup = d - hp;
    const elec = hp / cop + backup;
    return { d, cap, hp, backup, cop, elec, eff: d > 0 ? d / elec : cop };
  }
  function balancePoint(kind) {
    const u = COLD.units[kind || 'std'];
    const f = t => capacity(t, kind) - demand(t);
    if (f(u.tmin) >= 0) return u.tmin;   // never short above its limit: the limit is the balance point
    return root(f, u.tmin, COLD.tbase);
  }

  /* ───────── ch5: how much heat a house loses, and what it costs ─────────
     A two-storey box: 50 m² footprint per 100 m² of floor, 2.7 m storeys, windows 20% of the floor area.
     UA = Σ U·A + 0.34·n·V (W/K; 0.34 Wh/(m³·K) is air's volumetric heat capacity). Annual heat = UA·HDD·24. */
  const LEVELS = {
    old: { wall: 1.5, roof: 1.0, floor: 0.8, win: 2.8, ach: 0.8 },
    code: { wall: 0.45, roof: 0.3, floor: 0.4, win: 1.8, ach: 0.5 },
    passive: { wall: 0.15, roof: 0.1, floor: 0.15, win: 0.8, ach: 0.1 }
  };
  const HOUSE = { area: 100, level: 'code', tin: 20, tdesign: -12, hdd: 2699, storeys: 2, h: 2.7, winShare: 0.2 };
  function house(o) {
    const P = Object.assign({}, HOUSE, o || {}), L = Object.assign({}, LEVELS[P.level], P.ach != null ? { ach: P.ach } : {});
    const foot = P.area / P.storeys, side = Math.sqrt(foot), win = P.winShare * P.area;
    const wallGross = 4 * side * P.h * P.storeys, wall = wallGross - win, V = P.area * P.h;
    const parts = { wall: L.wall * wall, roof: L.roof * foot, floor: L.floor * foot, win: L.win * win, air: 0.34 * L.ach * V };
    const ua = parts.wall + parts.roof + parts.floor + parts.win + parts.air;
    const design = ua * (P.tin - P.tdesign) / 1000, annual = ua * P.hdd * 24 / 1000;
    return { ua, parts, design, annual, perM2: annual / P.area, areas: { wall, roof: foot, floor: foot, win }, V };
  }
  const PRICE = { elec: 0.5, gas: 2.6, gasKwh: 10, boiler: 0.9, scop: 3 };
  function running(heat, o) {
    const P = Object.assign({}, PRICE, o || {});
    const gasM3 = heat / P.boiler / P.gasKwh, gasCost = gasM3 * P.gas;
    const elecKwh = heat / P.scop, hpCost = elecKwh * P.elec;
    const ratio = P.elec / (P.gas / P.gasKwh);            // price of a kWh of electricity over a kWh of gas
    const breakEven = P.scop / P.boiler;                  // the ratio at which the two cost the same
    const elecBE = breakEven * P.gas / P.gasKwh;          // the electricity price at which they cost the same
    return { gasM3, gasCost, elecKwh, hpCost, ratio, breakEven, elecBE, save: gasCost - hpCost };
  }

  /* ───────── ch6: the refrigerant's own climate bill ─────────
     Lifetime CO2-equivalent of the charge = charge · GWP100 · (annual leak · years + end-of-life loss), against the
     CO2 the heat pump avoids each year compared with a gas boiler. GWP100 values from IPCC AR4 (the Kigali basis). */
  const REFS = {
    r22: { gwp: 1810, odp: 0.055 }, r410a: { gwp: 2088, odp: 0 }, r32: { gwp: 675, odp: 0 },
    r134a: { gwp: 1430, odp: 0 }, r290: { gwp: 3, odp: 0 }, r744: { gwp: 1, odp: 0 }
  };
  const LEAK = { charge: 2, leak: 0.04, eol: 0.3, years: 15, heat: null, scop: 3, grid: 0.57, gasCo2: 0.202, boiler: 0.9 };
  function refrigerantBill(ref, o) {
    const P = Object.assign({}, LEAK, o || {}), g = REFS[ref].gwp;
    if (P.heat == null) P.heat = house().annual;                               // the ch5 default house
    const lost = P.charge * (P.leak * P.years + P.eol);                         // kg of refrigerant over the life
    const life = lost * g;                                                     // kg CO2e
    const gasCo2 = P.heat / P.boiler * P.gasCo2, hpCo2 = P.heat / P.scop * P.grid;
    const avoided = gasCo2 - hpCo2;                                            // kg CO2 a year
    return { lost, life, perYear: life / P.years, gasCo2, hpCo2, avoided, share: avoided > 0 ? (life / P.years) / avoided : Infinity,
      net: avoided * P.years - life };
  }
  // grid intensity at which the heat pump stops saving CO2 before counting the refrigerant
  function gridBreakEven(o) { const P = Object.assign({}, LEAK, o || {}); return P.scop * P.gasCo2 / P.boiler; }

  /* ───────── ch7: the house as a heat battery ─────────
     A one-node house: C dT/dt = −UA (T − Tout). Preheat to tin, switch the heat pump off, and it coasts down by
     `drop` kelvin in τ·ln((tin − tout)/(tin − drop − tout)) hours, where τ = C/UA. The heat it banked is C·drop. */
  // internal heat capacity per m² of floor, kJ/(m²·K): the classes of EN ISO 13790:2008 Table 12
  const MASS = { light: 110, medium: 165, heavy: 260 };
  const COAST = { level: 'code', mass: 'medium', area: 100, tin: 22, tout: 0, drop: 2, cop: 3 };
  function coast(o) {
    const P = Object.assign({}, COAST, o || {});
    const ua = house({ level: P.level, area: P.area }).ua;
    const C = MASS[P.mass] * P.area / 3600;              // kWh/K
    const tau = C * 1000 / ua;                           // hours
    const a = P.tin - P.tout, b = P.tin - P.drop - P.tout;
    const hours = b > 0 ? tau * Math.log(a / b) : Infinity;
    const banked = C * P.drop, elec = banked / P.cop;
    return { ua, C, tau, hours, banked, elec, temp: t => P.tout + a * Math.exp(-t / tau) };
  }

  return {
    fmt, root, K0,
    WATER, R290, psat, tsat, waterBoil, waterPsat, hfg, hl, hv, sl, sv, boilAt,
    CYCLE, cycle, dome,
    COPM, COPFIT, carnotHeat, cycleCop, fitCop, realCop,
    COLD, demand, capacity, coldPoint, balancePoint,
    LEVELS, HOUSE, house, PRICE, running,
    REFS, LEAK, refrigerantBill, gridBreakEven,
    MASS, COAST, coast
  };
});
