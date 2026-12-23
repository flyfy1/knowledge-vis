/* How an engine moves a car: the page's models. SI units inside unless a name says otherwise.
   - ch2 otto     air-standard Otto cycle: compress adiabatically, add heat at constant volume, expand, reject heat.
                  Closed form eta = 1 - r^(1-g). The loop itself is also returned so that its area can be checked.
   - ch3 torque   mean-effective-pressure balance: indicated work (air breathed x fuel energy x indicated efficiency) minus
                  friction. Breathing and friction curves are illustrative, chosen so that the default engine passes through
                  the two published ratings of a 2.5 L engine (249 Nm at 4,800 rpm, 151 kW at 6,600 rpm; EPA benchmark paper).
   - ch4 wheel    the same engine through the published ratios of its 8-speed gearbox, and a 160 kW / 340 Nm motor through
                  one fixed ratio (its top speed set by the published 157 km/h); force at the tyre and a time-stepped 0-100 km/h run.
   - ch6 ledger   road load F = A + Bv + Cv^2 and inertia integrated over EPA's own speed traces (cycles.js) or at constant
                  speed; three powertrains, each a straight line with two or three constants (see PT). The constants were
                  fitted to three cars in EPA's 2025 test list; other cars in the list are used as the check.
   - ch8 wtw      greenhouse gas per km from consumption, fuel factor and grid intensity.
   - ch9 charge   charging power flat up to a knee, then falling in a straight line to full; time by integration.
   BRIEF.md gives the source of every constant. UMD: window.CarModels / module.exports. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./cycles.js'));
  else root.CarModels = factory(root.CarCycles);
})(typeof self !== 'undefined' ? self : this, function (CYC) {
  'use strict';
  const G0 = 9.81, MPH = 0.44704, LB = 0.45359237, LBF = 4.4482216, KWH_PER_L = 33.705 / 3.785411784;
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ───────── ch2: air-standard Otto cycle ───────── */
  const OTTO = { r: 13, q: 1400, g: 1.4, T1: 300, p1: 100 };   // q in kJ per kg of gas, p1 in kPa
  function otto(P) {
    const p = Object.assign({}, OTTO, P || {}), R = 0.287, cv = R / (p.g - 1);
    const T2 = p.T1 * Math.pow(p.r, p.g - 1), T3 = T2 + p.q / cv, T4 = T3 / Math.pow(p.r, p.g - 1);
    const eta = 1 - Math.pow(p.r, 1 - p.g), v1 = R * p.T1 / p.p1, v2 = v1 / p.r;   // m^3/kg
    const W = p.q * eta, p2 = R * T2 / v2, p3 = R * T3 / v2, p4 = R * T4 / v1;
    const comp = x => p.p1 * Math.pow(1 / x, p.g), expn = x => p4 * Math.pow(1 / x, p.g);   // x = V / V1
    return { p, T2, T3, T4, p2, p3, p4, v1, v2, eta, W, out: p.q - W, mep: W / (v1 - v2), carnot: 1 - p.T1 / T3, carnot2: 1 - p.T1 / T2, comp, expn };
  }

  /* ───────── ch3: torque of a 2.5 L engine at full throttle ───────── */
  const ENG = { Vd: 2.487e-3, eInd: 0.40, qAir: 3.47e6, n0: 5200, fr: 1, veMax: 1.03955, wLo: 0.035, sat: 0.196, wHi: 0.03015, idle: 1000, max: 6800 };
  // friction (bar) rises with speed; breathing falls off on both sides of the speed n0 the intake is tuned for
  const fmep = (n, fr) => { const k = n / 1000; return fr * (0.6 + 0.1 * k + 0.03 * k * k); };
  function engine(P) {
    const p = Object.assign({}, ENG, P || {});
    const ve = n => { const d = (n - p.n0) / 1000; return p.veMax - (d < 0 ? p.wLo * d * d / (1 + p.sat * d * d) : p.wHi * d * d); };
    const imep = n => ve(n) * p.eInd * p.qAir / 1e5;                      // bar
    const bmep = n => Math.max(0, imep(n) - fmep(n, p.fr));
    const T = n => bmep(n) * 1e5 * p.Vd / (4 * Math.PI);                  // four-stroke: one power stroke per two turns
    const kW = n => T(n) * n * 2 * Math.PI / 60 / 1000;
    let nT = p.idle, nP = p.idle; for (let n = p.idle; n <= p.max; n += 10) { if (T(n) > T(nT)) nT = n; if (kW(n) > kW(nP)) nP = n; }
    return { p, ve, imep, fmep: n => fmep(n, p.fr), bmep, T, kW, nT, nP, Tmax: T(nT), Pmax: kW(nP) };
  }

  /* ───────── ch4, ch5: force at the wheel ───────── */
  const BOX = { ratios: [5.250, 3.028, 1.950, 1.456, 1.220, 1.000, 0.808, 0.673], final: 2.802, rw: 0.334, eff: 0.93 };
  const MOTOR = { T: 340, kW: 160, max: 10600, ratio: 8.193, rw: 0.323, eff: 0.95 };
  const E0 = engine();
  const motorT = n => (n > MOTOR.max ? 0 : Math.min(MOTOR.T, MOTOR.kW * 1000 / Math.max(1e-6, n * 2 * Math.PI / 60)));
  const motorBase = MOTOR.kW * 1000 / MOTOR.T * 60 / (2 * Math.PI);
  const rpmAt = (g, v) => v / BOX.rw * BOX.ratios[g] * BOX.final * 60 / (2 * Math.PI);
  // below the lowest running speed the clutch or torque converter slips: use the torque at that speed, no multiplication
  function engF(g, v) { const n = rpmAt(g, v); if (n > ENG.max) return 0; return E0.T(Math.max(1500, n)) * BOX.ratios[g] * BOX.final * BOX.eff / BOX.rw; }
  const motRpm = v => v / MOTOR.rw * MOTOR.ratio * 60 / (2 * Math.PI);
  const motF = v => motorT(motRpm(v)) * MOTOR.ratio * MOTOR.eff / MOTOR.rw;
  function bestGear(v, set) { let b = set[0], f = -1; for (const g of set) { const x = engF(g, v); if (x > f) { f = x; b = g; } } return { g: b, F: f }; }
  const BODY = { m: 1700, A: 24.889 * LBF, B: 0.1738 * LBF / MPH, C: 0.020328 * LBF / (MPH * MPH) };
  const road = (v, b) => { b = b || BODY; return b.A + b.B * v + b.C * v * v; };
  // full-throttle run from rest. Tyre grip caps the force at half the weight; each upshift costs 0.2 s without drive.
  function sprint(P) {
    const p = Object.assign({ mode: 'eight', m: BODY.m, to: 100 / 3.6, grade: 0 }, P || {});
    const set = p.mode === 'first' ? [0] : p.mode === 'top' ? [7] : p.mode === 'three' ? [0, 1, 2] : [0, 1, 2, 3, 4, 5, 6, 7], dt = 0.005;
    let v = 0, t = 0, g = -1, gap = 0; const tr = [[0, 0]];
    while (t < 90 && v < p.to) {
      let F;
      if (p.mode === 'motor') F = motF(v);
      else { const b = bestGear(v, set); if (g >= 0 && b.g > g) gap = 0.2; g = Math.max(g, b.g); F = gap > 0 ? 0 : engF(g, v); gap -= dt; }
      F = Math.min(F, 0.5 * p.m * G0);
      const a = (F - road(v) - p.m * G0 * p.grade) / p.m; if (a <= 0 && F > 0) break; if (F === 0 && gap < -0.05) break;
      v = Math.max(0, v + a * dt); t += dt; tr.push([t, v]);
    }
    return { p, t: v >= p.to ? t : Infinity, vEnd: v, tr };
  }

  /* ───────── ch6, ch7: energy per 100 km ───────── */
  // petrol: fuel power = a x wheel power + b while the engine runs. hybrid: the same line after recovering a share r of the
  // braking work, and never worse than the petrol line (at motorway load the engine simply drives). electric: battery-to-wheel eta each way, share phi of braking caught, p kW of electronics, etaC charging.
  const PT = {
    petrol: { m: 1531, a: 2.27, b: 9.2 },
    hybrid: { m: 1531, a: 2.70, b: 2.5, r: 0.6 },
    ev: { m: 1814, eta: 0.905, phi: 0.9, aux: 0.3, etaC: 0.88 },
  };
  const coef = (lb, A, B, C) => ({ m: lb * LB, A: A * LBF, B: B * LBF / MPH, C: C * LBF / (MPH * MPH) });
  // work at the wheels along a speed trace, everything per 100 km in kWh
  function trace(name, b) {
    const s = CYC[name]; let d = 0, pos = 0, neg = 0, roll = 0, air = 0;
    for (let i = 1; i < s.length; i++) {
      const v0 = s[i - 1] / 10 * MPH, v1 = s[i] / 10 * MPH, v = (v0 + v1) / 2; d += v;
      const fr = v > 0 ? b.A + b.B * v : 0, fa = b.C * v * v, W = (fr + fa) * v + b.m * (v1 * v1 - v0 * v0) / 2;
      roll += fr * v; air += fa * v; if (W > 0) pos += W; else neg -= W;
    }
    const k = 1e5 / d / 3.6e6; return { km: d / 1000, h: (s.length - 1) / 3600 * 1e5 / d, pos: pos * k, neg: neg * k, roll: roll * k, air: air * k };
  }
  function steady(kmh, b) {
    const v = kmh / 3.6, k = 1e5 / 3.6e6, roll = (b.A + b.B * v) * k, air = b.C * v * v * k;
    return { km: 100, h: 100 / kmh, pos: roll + air, neg: 0, roll, air };
  }
  const LED = { pt: 'petrol', prof: 'city', v: 110, load: 0, regen: true, drag: 1 };
  function supply(pt, w, regen) {
    const c = PT[pt]; let input, brake;
    if (pt === 'petrol') { input = c.a * w.pos + c.b * w.h; brake = w.neg; }
    else if (pt === 'hybrid') { const r = regen ? c.r : 0; input = Math.min(c.a * (w.pos - r * w.neg) + c.b * w.h, PT.petrol.a * (w.pos - r * w.neg) + PT.petrol.b * w.h); brake = (1 - r) * w.neg; }
    else { const f = regen ? c.phi : 0; input = (w.pos / c.eta - f * c.eta * w.neg + c.aux * w.h) / c.etaC; brake = (1 - f) * w.neg; }
    return { input, brake, loss: input - w.roll - w.air - brake };
  }
  function ledger(P) {
    const p = Object.assign({}, LED, P || {}), b = { m: PT[p.pt].m + p.load, A: BODY.A * (1 + p.load / PT[p.pt].m), B: BODY.B, C: BODY.C * p.drag };
    const w = p.prof === 'steady' ? steady(p.v, b) : trace(p.prof, b), s = supply(p.pt, w, p.regen);
    return Object.assign({ p, w, share: (w.roll + w.air + s.brake) / s.input, L: p.pt === 'ev' ? null : s.input / KWH_PER_L }, s);
  }
  function bestSpeed(pt) { let b = 20, x = Infinity; for (let v = 20; v <= 160; v += 0.5) { const i = ledger({ pt, prof: 'steady', v }).input; if (i < x) { x = i; b = v; } } return { v: b, input: x }; }
  // cars from EPA's 2025 test list (weight lb, A, B, C, city and highway result). fit: used to set PT; the rest only check it.
  // The electric figures are kWh per 100 miles from the wall. For the small SUVs the list's column already holds that; for the
  // hatchback it holds MPGe (mean of two tests, 172.9 and 140.1). Both agree with fueleconomy.gov's unadjusted UCity and UHighway.
  const CARS = [
    { id: 'small SUV, petrol 2.0', pt: 'petrol', fit: true, c: coef(3375, 29.115, -0.02525, 0.022637), city: 36.9, hwy: 53.9 },
    { id: 'same, 1.6 turbo', pt: 'petrol', c: coef(3500, 23.841, 0.25842, 0.019987), city: 34.9, hwy: 51.2 },
    { id: 'compact saloon, petrol 2.0', pt: 'petrol', c: coef(3375, 24.992, 0.19062, 0.018321), city: 41.0, hwy: 58.7 },
    { id: 'compact SUV, petrol 2.0', pt: 'petrol', c: coef(3500, 24.254, 0.09452, 0.024514), city: 41.3, hwy: 53.6 },
    { id: 'small SUV, hybrid', pt: 'hybrid', fit: true, c: coef(3375, 18.648, 0.27366, 0.018706), city: 70.4, hwy: 66.7 },
    { id: 'compact saloon, hybrid 1.8 (2026)', pt: 'hybrid', c: coef(3375, 18.924, 0.25989, 0.015516), city: 77.1, hwy: 72.2 },
    { id: 'compact saloon, hybrid 2.0 (2026)', pt: 'hybrid', c: coef(3500, 16.14, 0.2698, 0.01724), city: 75.3, hwy: 68.9 },
    { id: 'small SUV, electric A', pt: 'ev', fit: true, c: coef(4000, 24.889, 0.1738, 0.020328), city: 18.4, hwy: 23.0 },
    { id: 'small SUV, electric B', pt: 'ev', c: coef(4000, 22.805, 0.18097, 0.019957), city: 18.3, hwy: 22.8 },
    { id: 'small SUV, electric B, 19-inch', pt: 'ev', c: coef(4250, 28.398, 0.15354, 0.020745), city: 19.6, hwy: 23.7 },
    { id: 'hatchback, electric', pt: 'ev', c: coef(4250, 32.62, 0.0854, 0.02288), city: 33.705 / 1.729, hwy: 33.705 / 1.401 },
  ];
  function check(car) {
    return ['city', 'hwy'].map(k => {
      const got = supply(car.pt, trace(k, car.c), true).input, mi100 = 100 / 1.609344;
      const meas = car.pt === 'ev' ? car[k] / 100 * mi100 : 33.705 / car[k] * mi100;
      return { k, got, meas, err: got / meas - 1 };
    });
  }

  /* ───────── ch8: well to wheel ───────── */
  // g CO2e/MJ: petrol burned 73.4, made and moved 19.9 (EU directive 2015/652 and JEC, as tabulated by ICCT 2025, table 8).
  // consumption: ICCT 2025 table 4, real-world averages for medium EU cars; the electric figure already includes charging loss
  const WTW = { petrol: 6.9, hybrid: 5.3, ev: 20.2, grid: 458, tail: 73.4, up: 19.9, td: 0.06 };
  function wtw(P) {
    const p = Object.assign({}, WTW, P || {}), MJ = KWH_PER_L * 3.6;
    const f = L => ({ tail: L / 100 * MJ * p.tail, up: L / 100 * MJ * p.up });
    const a = f(p.petrol), h = f(p.hybrid), ev = p.ev / 100 * p.grid / (1 - p.td);
    const sum = x => x.tail + x.up, be = x => sum(x) * (1 - p.td) / (p.ev / 100);
    return { p, petrol: a, hybrid: h, ev, sumP: sum(a), sumH: sum(h), beP: be(a), beH: be(h) };
  }
  // fuel burned at a power station so that the socket gets x kWh
  const plantFuel = (x, eff, td) => x / (1 - (td == null ? WTW.td : td)) / eff;

  /* ───────── ch9: fast charging ───────── */
  const CH = { kWh: 78, peak: 128, knee: 0.55, end: 12, s0: 0.1, s1: 0.8, v: 110, stop: 6 };
  function power(s, p) { return s <= p.knee ? p.peak : p.peak - (p.peak - p.end) * (s - p.knee) / (1 - p.knee); }
  function mins(a, b, P) {
    const p = Object.assign({}, CH, P || {}); let t = 0;
    const f = clamp(b, a, p.knee) - Math.min(a, p.knee); if (a < p.knee) t += f * p.kWh / p.peak;
    const x = Math.max(a, p.knee), y = Math.max(b, p.knee);
    if (y > x) { const k = (p.peak - p.end) / (1 - p.knee); t += p.kWh * (k < 1e-9 ? (y - x) / p.peak : Math.log(power(x, p) / power(y, p)) / k); }
    return t * 60;
  }
  // long trip: always arrive at s0, charge to s1, drive at v. Minutes per 100 km, all counted.
  function trip(P) {
    const p = Object.assign({}, CH, P || {}), L = ledger({ pt: 'ev', prof: 'steady', v: p.v }), use = L.input * PT.ev.etaC;  // from the battery
    const at = s1 => { const km = (s1 - p.s0) * p.kWh / use * 100, c = mins(p.s0, s1, p); return { km, c, per100: 6000 / p.v + (c + p.stop) / km * 100 }; };
    let best = p.s0 + 0.05; for (let s = p.s0 + 0.05; s <= 1.0001; s += 0.01) if (at(s).per100 < at(best).per100) best = s;
    return { p, use, at, now: at(p.s1), best, bestAt: at(best) };
  }

  return { fmt, clamp, KWH_PER_L, MPH, LB, LBF, CYC, OTTO, otto, ENG, engine, BOX, MOTOR, motorT, motorBase, rpmAt, engF, motRpm, motF, bestGear, BODY, road, sprint, PT, coef, trace, steady, supply, ledger, bestSpeed, CARS, check, WTW, wtw, plantFuel, CH, power, mins, trip };
});
