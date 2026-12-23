/* Why 3D prints fail: the models behind the five labs. Runs in the browser (window.PrintModels) and in node. No text here. */
(function (root, make) { const M = make(); if (typeof module === 'object' && module.exports) module.exports = M; else root.PrintModels = M; })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d); return (x < 0 && Number(s) !== 0 ? '−' : '') + s; };

  /* Softening point (°C) and expansion (1/K). ABS: Tg by DSC (Seppala and Migler 2016), expansion of printed ABS (Matsika-Klossa et al. 2024).
     PLA: both from Matsika-Klossa et al. 2024 (fibre sensor inside a printed bar, 0° direction). */
  const MAT = { abs: { Tg: 106.4, a: 86e-6, Tn: 230 }, pla: { Tg: 62, a: 96e-6, Tn: 205 } };

  /* ch2: a fresh layer on a stack of older ones, one road wide, losing heat from both sides. Explicit finite volumes along the height. */
  const HEAT = { k: 0.18, rc: 2.1e6, w: 0.4e-3 };                       // W/(m K), J/(m³ K), road width in m: rounded, this page's own settings
  const aT = T => Math.pow(10, -4.65 * (T - 230) / (200.9 + (T - 230)));  // WLF shift for ABS, reference 230 °C (Seppala et al. 2017)
  function weld({ Tn = 230, L = 0.3, Ts = 90, h = 50, Ta = 25, Tg = 106.4, n = 12, under = 8, tEnd = 6 } = {}) {
    const dz = L * 1e-3 / n, N = n * (under + 1), al = HEAT.k / HEAT.rc, dt = 0.4 * dz * dz / al, side = 2 * h / (HEAT.w * HEAT.rc), top = h / (HEAT.rc * dz);
    let T = new Float64Array(N).fill(Ts); for (let i = 0; i < n; i++) T[i] = Tn;                     // index 0 is the top of the new layer
    const g = al * dt / dz / dz, mean = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += T[i]; return s / (b - a); };
    const rec = []; let teq = 0, above = 0, peak1 = Ts, peak2 = Ts, nextT = 0, cold = false;
    for (let t = 0; t <= tEnd + dt; t += dt) {
      const joint = (T[n - 1] + T[n]) / 2, l0 = mean(0, n), l1 = mean(n, 2 * n), l2 = mean(2 * n, 3 * n);
      peak1 = Math.max(peak1, l1); peak2 = Math.max(peak2, l2);
      if (t >= nextT - 1e-12) { rec.push({ t, joint, l0, l1, l2 }); nextT += 0.01; }
      if (!cold && joint > Tg) { above = t + dt; teq += dt / aT(joint); } else cold = true;
      const X = new Float64Array(N);
      for (let i = 0; i < N; i++) { const up = i ? T[i - 1] : T[i], dn = i < N - 1 ? T[i + 1] : Ts; X[i] = T[i] + g * (up - 2 * T[i] + dn) - dt * side * (T[i] - Ta) - (i ? 0 : dt * top * (T[i] - Ta)); }
      T = X;
    }
    const at = (key, t) => { const i = Math.min(rec.length - 1, Math.max(0, Math.round(t / 0.01))); return rec[i][key]; };
    return { rec, at, above, teq, peak1, peak2, start: (Tn + Ts) / 2 };
  }

  const WELD0 = { Tn: 230, L: 0.3, Ts: 85, h: 60, Tg: MAT.abs.Tg };        // the lab's starting point; Ts and h chosen with the NIST films in view

  /* ch4: elastic strip held flat, one layer shrinking at a time, then let go. Thin-plate result; same as Armillotta et al. 2018, equation (3). mm */
  function warp({ l = 100, H = 3.5, t = 0.254, mat = 'abs', Tc = 75, Tg, a } = {}) {
    const m = MAT[mat], dT = Math.max(0, (Tg == null ? m.Tg : Tg) - Tc), eps = (a == null ? m.a : a) * dT, kappa = 6 * eps * t * Math.max(0, H - t) / H ** 3;
    return { dT, eps, kappa, lift: kappa * l * l / 8, shrink: eps * l, R: kappa ? 1 / kappa : Infinity };
  }

  /* Flatness error of ABS plates, mm, by thickness: [length, mean of the two repeats]. 0.254 mm layers, 20 mm wide, 75 °C chamber (Armillotta et al. 2018). */
  const PLATES = { 1.5: [[20, 0.22], [60, 0.375], [100, 0.58], [140, 0.925]], 3.5: [[20, 0.265], [60, 0.445], [100, 0.67], [140, 1.045]], 5.5: [[20, 0.23], [60, 0.415], [100, 0.675], [140, 0.965]] };

  /* ch5: melt stored under pressure in the hot end leaks away with one time constant K (seconds), the "pressure advance" of printer firmware. */
  const FIL = Math.PI * 1.75 ** 2 / 4;                                   // filament cross-section, mm²
  function ooze({ Q = 5, K = 0.05, dist = 30, v = 150, r = 0 } = {}) {
    const stored = K * Q, left = Math.max(0, stored - r * FIL), t = dist / v, V = left * (1 - Math.exp(-t / K)), gap = Math.max(0, r * FIL - stored);
    return { stored, storedMm: stored / FIL, left, t, V, gap, d: Math.sqrt(4 * V / Math.PI / dist) };
  }

  /* ch7: a line of length L from rest to rest: trapezoid, or triangle when it is too short to reach full speed. seconds */
  const move = (L, v, a) => (L >= v * v / a ? L / v + v / a : 2 * Math.sqrt(L / a));
  function job({ S = 40, H = 20, w = 0.45, h = 0.2, v = 100, a = 3000, Qmax = 12, fill = 0.2, walls = 2 } = {}) {
    const layers = Math.round(H / h), cap = Qmax / (w * h), ve = Math.min(v, cap), inner = Math.max(0, S - 2 * walls * w), lines = Math.max(1, inner * fill / w);
    let t = 0, len = 0;
    for (let i = 0; i < walls; i++) { const s = S - (2 * i + 1) * w; t += 4 * move(s, ve, a); len += 4 * s; }
    t += lines * move(inner, ve, a); len += lines * inner;
    const T = t * layers, vol = len * layers * w * h;
    return { layers, T, vol, len: len * layers, Q: vol / T, cap, ve, peak: ve * w * h, capped: cap < v, top: ve * ve / a };
  }
  /* a solid triangular prism drawn as parallel lines at the melting limit (Go and Hart 2017: 74.5 mm sides, 0.5 mm nozzle, 0.2 mm layers, 141 cm³/h, 10 m/s²). cm³/h */
  function prism({ side = 74.5, w = 0.5, h = 0.2, Qmax = 141, a = 1e4 } = {}) {
    const v = Qmax / 3.6 / (w * h), H = side * Math.sqrt(3) / 2; let t = 0, len = 0;
    for (let y = w / 2; y < H; y += w) { const L = side * (1 - y / H); t += move(L, v, a); len += L; }
    return len * w * h / t * 3.6;
  }
  const gains = q => { const p = { v: 100, a: 3000, h: 0.2, Qmax: 12, ...q }, b = job(p).T; return { flow: 1 - job({ ...p, Qmax: 2 * p.Qmax }).T / b, acc: 1 - job({ ...p, a: 2 * p.a }).T / b, speed: 1 - job({ ...p, v: 2 * p.v }).T / b, layer: 1 - job({ ...p, h: 1.5 * p.h }).T / b }; };

  /* ch8: the head stops one axis at a corner (constant braking a for v/a seconds) on a springy frame. x'' + 2ζωx' + ω²x = −a_frame. mm */
  function ring({ v = 100, a = 3000, f = 50, z = 0.05 } = {}) {
    const w = 2 * Math.PI * f, wd = w * Math.sqrt(1 - z * z), tp = v / a, A = a / (w * w);
    const step = t => (t <= 0 ? 0 : A * (1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t))));
    const x = t => step(t) - step(t - tp);                               // displacement of the nozzle, t from the start of braking
    let amp = 0; for (let i = 0; i <= 400; i++) amp = Math.max(amp, Math.abs(x(tp + i / 400 / f)));
    return { x, tp, amp, space: v / f, still: A, fade: Math.log(10) / (z * w), fadeMm: v * Math.log(10) / (z * w) };
  }

  return { fmt, MAT, HEAT, aT, WELD0, weld, warp, PLATES, ooze, FIL, move, job, prism, gains, ring };
});
