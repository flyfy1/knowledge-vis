/* Why farming began: the page's models. TUNED marks values that are this page's own illustration, not estimates.
   - ch2  which foods are worth stopping for (the optimal diet rule). Return after encounter, kcal per hour: Hill et al. 1987, Table 2
          (Aché of Paraguay). Cultivated cereals: 1,041 kcal per hour of all labour, the mean in Bowles 2011. How often each food is met is
          TUNED so that the total comes to about the 1,340 kcal an hour recorded for Aché men; only the ranking is a test.
   - ch4  a tough (non-shattering) ear in a self-fertilising annual, one gene, one generation a year:
          p' = (1 - w) * p*Ht / (p*Ht + (1-p)*Hb) + w*P0, with w the share of seed corn topped up from wild stands. All settings TUNED.
   - ch7  what a cemetery shows. (a) lesions: share of skeletons = hit * (1 - kill). (b) ages: deaths at age x are in proportion to
          d(x) * e^(-r x) in a population growing at rate r. Death rates by age TUNED.
   - ch8  a village after it takes up farming: births * share of girls * survival = daughters who become mothers; r = ln(NRR)/T, slowed as
          the fields fill. All settings TUNED except the two extra births, which follow Bocquet-Appel 2011.
   - ch9  a front of farmers along a line, one step a generation: recruit local foragers, grow, move (bell curve). Growth 0.032 a year,
          a generation of 32 years and movement of 900 to 2,200 km^2 a generation are from Pinhasi et al. 2005; forager density, the
          recruiting rule and the cut-off are TUNED. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
    return v.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  }

  /* ───────── ch2: which foods are worth stopping for ───────── */
  // v: kcal per hour once found (Hill et al. 1987, Table 2). a: hours spent on it per hour of searching if always taken (TUNED). big: scaled by the slider.
  const FOODS = [
    { k: 'honey', v: 22411, a: 0.014, big: 1 }, { k: 'deer', v: 15398, a: 0.012, big: 1 }, { k: 'armadillo', v: 13782, a: 0.016, big: 1 },
    { k: 'peccary', v: 5323, a: 0.057, big: 1 }, { k: 'paca', v: 4705, a: 0.045, big: 1 }, { k: 'fibre', v: 2246, a: 0.22 }, { k: 'nut', v: 2243, a: 0.08 },
    { k: 'monkey', v: 1370, a: 0.05, big: 1 }, { k: 'palmlarva', v: 1331, a: 0.03 }, { k: 'bamboolarva', v: 936, a: 0.05 }];
  const GRAIN = 1041, ACHE = 1340;
  function diet(x) {
    const s = x == null ? 1 : x, rows = FOODS.map(f => ({ k: f.k, v: f.v, a: f.a * (f.big ? s : 1) })).sort((p, q) => q.v - p.v);
    let e = 0, h = 1, n = 0;
    for (const r of rows) { r.take = r.v > e / h; if (!r.take) break; e += r.a * r.v; h += r.a; n++; }
    const R = e / h; rows.forEach((r, i) => { r.take = i < n; r.near = Math.abs(r.v / R - 1) < 0.05; }); // near: too close to the line for TUNED settings to decide
    return { rows, R, n, grain: GRAIN > R };
  }
  // the point on the slider where a season of growing cereals first pays as well as foraging
  function grainPoint() { let a = 0.001, b = 1; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (diet(m).R < GRAIN) a = m; else b = m; } return (a + b) / 2; }

  /* ───────── ch4: tough ears ───────── */
  const P0 = 0.001; // TUNED: one plant in a thousand
  const HARVEST = { // share of its grain that a plant of each kind gives to the basket (TUNED)
    beat: [0.45, 0.60], green: [0.80, 0.80], sickle: [0.90, 0.50], slight: [0.8028, 0.80] };
  function ears(o) {
    const p = Object.assign({ way: 'slight', wild: 0, years: 4000, p0: P0 }, o), [t, b] = HARVEST[p.way], w = p.wild, out = [p.p0];
    let x = p.p0; for (let i = 0; i < p.years; i++) { const kept = x * t / (x * t + (1 - x) * b); x = (1 - w) * kept + w * P0; out.push(x); }
    const reach = q => { const i = out.findIndex(v => v >= q); return i < 0 ? Infinity : i; };
    return { p: out, half: reach(0.5), most: reach(0.9), s: t / b - 1, end: x };
  }
  const TIAN = { from: 0.274, to: 0.388, years: 300 }; // Fuller et al. 2009
  const tian = o => ears(Object.assign({}, o, { p0: TIAN.from, years: TIAN.years })).end;

  /* ───────── ch7: a cemetery ───────── */
  const bones = (hit, kill) => ({ seen: hit * (1 - kill), hit, died: hit * kill });
  // yearly chance of dying by age (TUNED): high in infancy, low in youth, rising with age
  const haz = x => 0.24 * Math.exp(-0.9 * x) + 0.011 + 0.0008 * Math.exp(0.075 * x);
  function graves(r) {
    let l = 1, e0 = 0, W = 0, A = 0, young = 0, over5 = 0, A20 = 0, W20 = 0; const d = [];
    for (let x = 0; x < 90; x++) { const q = x === 89 ? 1 : 1 - Math.exp(-haz(x + 0.5)), dx = l * q, m = x + 0.5, g = dx * Math.exp(-r * m); e0 += dx * m; W += g; A += g * m; if (x >= 5) { over5 += g; if (x < 20) young += g; } d.push(g); l -= dx; }
    return { e0, mean: A / W, young: young / over5, d: d.map(v => v / W) };
  }

  /* ───────── ch8: the ratchet ───────── */
  const VILLAGE = { f0: 4.5, l0: 1 / (4.5 * 0.488), T: 27, start: 60, wild: 100, farm: 1500 }; // foragers here just replace themselves
  function village(o) {
    const p = Object.assign({ extra: 2, surv: 0.38, years: 1000 }, o), V = VILLAGE, nrr = (V.f0 + p.extra) * 0.488 * p.surv, r = Math.log(nrr) / V.T, N = [V.start];
    for (let t = 1; t <= p.years; t++) { const n = N[t - 1]; N.push(n + (r > 0 ? r * n * (1 - n / V.farm) : r * n)); }
    const i = N.findIndex(v => v > V.wild), j = N.findIndex(v => v > 2 * V.wild), end = N[p.years];
    return { nrr, r, N, over: i < 0 ? Infinity : i, half: j < 0 ? Infinity : j, end, stuck: Math.max(0, end - V.wild), even: 1 / ((V.f0 + p.extra) * 0.488) };
  }

  /* ───────── ch9: the front ───────── */
  const WAVE = { a: 0.032, T: 32, L: 4000, dx: 10, P0: 0.05, cut: 0.001, front: 0.1 };
  // m: mean squared move per generation in the plane, km^2 (so m/2 along the line). C: foragers brought in per farmer per generation.
  function wave(o) {
    const p = Object.assign({ m: 1550, C: 0.002, gens: 260 }, WAVE, o), n = Math.round(p.L / p.dx) + 1, R0 = Math.exp(p.a * p.T), sig = Math.sqrt(p.m / 2);
    const reach = Math.max(1, Math.ceil(5 * sig / p.dx)), ker = []; let s = 0; for (let j = -reach; j <= reach; j++) { const v = Math.exp(-0.5 * Math.pow(j * p.dx / sig, 2)); ker.push(v); s += v; } for (let j = 0; j < ker.length; j++) ker[j] /= s;
    let A = new Float64Array(n), H = new Float64Array(n); const P = new Float64Array(n).fill(p.P0), at = new Array(n).fill(Infinity), snaps = [];
    for (let i = 0; i * p.dx <= 100; i++) { A[i] = 1; P[i] = 0; }
    const move = x => { const y = new Float64Array(n); for (let i = 0; i < n; i++) { const v = x[i]; if (!v) continue; for (let j = -reach; j <= reach; j++) { let k = i + j; if (k < 0) k = -k; if (k >= n) k = 2 * (n - 1) - k; y[k] += v * ker[j + reach]; } } return y; };
    for (let g = 0; g <= p.gens; g++) {
      snaps.push({ A: Float64Array.from(A), H: Float64Array.from(H) });
      for (let i = 0; i < n; i++) if (at[i] === Infinity && A[i] + H[i] >= p.front) { let f = g; if (g > 0) { const b = snaps[g - 1], q = b.A[i] + b.H[i]; f = g - 1 + (p.front - q) / (A[i] + H[i] - q); } at[i] = f * p.T; }
      for (let i = 0; i < n; i++) { const F = A[i] + H[i]; if (!F) continue; const d = Math.min(P[i], p.C * F * P[i] / (P[i] + F)); H[i] += d; P[i] -= d; const G = F + d, k = Math.min(R0, 1 / G); A[i] *= k; H[i] *= k; }
      A = move(A); H = move(H); for (let i = 0; i < n; i++) if (A[i] + H[i] < p.cut) { A[i] = 0; H[i] = 0; }
    }
    const i1 = 1000 / p.dx, i2 = 3000 / p.dx, speed = isFinite(at[i2]) ? 2000 / (at[i2] - at[i1]) : NaN;
    // ancestry among the farmers at a place, ten generations after the front passes
    const local = km => { const i = km / p.dx; if (!isFinite(at[i])) return NaN; const z = snaps[Math.min(snaps.length - 1, Math.ceil(at[i] / p.T) + 10)]; return z.H[i] / (z.A[i] + z.H[i]); };
    return { p, at, snaps, speed, local, R0 };
  }
  // speed of the leading edge of the same process without a cut-off, from the travelling-wave condition: min over q of (ln R + sigma^2 q^2 / 2) / q
  const edge = (m, C, a, T) => Math.sqrt(2 * Math.log(Math.exp((a || WAVE.a) * (T || WAVE.T)) * (1 + C)) * m / 2) / (T || WAVE.T);

  const api = { fmt, clamp, FOODS, GRAIN, ACHE, diet, grainPoint, P0, HARVEST, ears, TIAN, tian, bones, haz, graves, VILLAGE, village, WAVE, wave, edge };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.FarmingModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
