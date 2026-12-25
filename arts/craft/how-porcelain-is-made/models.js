/* How porcelain is made: the page's models, used by the labs, the prose numbers, the figures and the tests.
   Measured inputs: Sugiyama et al. 1996 (light), Cubbon et al. 1982 as given in Kian 2001, University of Sheffield (plate shrinkage),
   Kurbanbayev et al. 2025, Materials 18:2991 (shrinkage on firing), NIST-JANAF tables (oxides, CO, CO2). */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.PorcelainModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return (/^-0(\.0+)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
  const smooth = (x, a, b) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const lerp = (tab, x) => { if (x <= tab[0][0]) return tab[0][1]; for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) { const [a, p] = tab[i - 1], [b, q] = tab[i]; return p + (q - p) * (x - a) / (b - a); } return tab[tab.length - 1][1]; };

  /* ── the kiln clock ── */
  const MASS = { Al: 26.982, Si: 28.085, O: 15.999, H: 1.008 };
  const KAOLINITE = 2 * MASS.Al + 2 * MASS.Si + 9 * MASS.O + 4 * MASS.H; /* Al2Si2O5(OH)4 */
  const WATER = 2 * (2 * MASS.H + MASS.O) / KAOLINITE;                    /* share of kaolinite's mass that leaves as water */
  /* what happens where, in °C; the ranges overlap on purpose and differ between sources (BRIEF.md) */
  const BANDS = [['free', 20, 200], ['bound', 400, 700], ['quartz', 565, 581], ['mullite', 1100, 1450], ['melt', 985, 1450], ['shrink', 1070, 1300], ['bloat', 1380, 1450]];
  const waterOut = T => smooth(T, 400, 700);
  const SHRINK = [[400, 0], [1000, 5.5], [1070, 5.5], [1300, 15], [1450, 15]]; /* % of length: 5–6 up to 1000 °C, 14–16 at 1250–1300 °C; between them drawn, not measured */
  function kiln(T, share) {
    const all = 100 * share * WATER;
    return { all, gone: all * waterOut(T), left: 100 - all * waterOut(T), shrink: lerp(SHRINK, T), on: BANDS.filter(b => T >= b[1] && T <= b[2]).map(b => b[0]),
      stage: T < 200 ? 'dry' : T < 400 ? 'wait' : T < 700 ? 'bound' : T < 985 ? 'chalk' : T < 1200 ? 'melt' : T <= 1410 ? 'dense' : 'over' };
  }

  /* ── shrinking to fit ── */
  const WARE = { equal: null, earthenware: [8.8, 13.8], hotel: [8.8, 12.6], bone: [10.8, 20.0], hard: [11.3, 20.5] }; /* % across, % through the thickness */
  function shrink(across, through) { const a = 1 - across / 100, t = 1 - through / 100; return { volume: 100 * a * a * t, lost: 100 * (1 - a * a * t), make: x => x / a }; }

  /* ── light through a wall ── */
  const BODY = { a: { T1: 18.9, k: 0.95, mix: [30, 35, 35] }, b: { T1: 27.4, k: 0.61, mix: [30, 50, 20] }, c: { T1: 10.2, k: 1.90, mix: [30, 20, 50] } }; /* % through 1 mm; per mm; stone, feldspar, clay */
  const light = (b, d) => BODY[b].T1 * Math.exp(-BODY[b].k * (d - 1));
  const halving = b => Math.LN2 / BODY[b].k;

  /* ── glaze and body cooling together ── */
  const GLAZE = { E: 70000, nu: 0.22, dT: 600, thin: 0.05 }; /* MPa; page's own round numbers; glaze layer over body thickness, on each face */
  function glaze(ab, ag, o = {}) { const { E, nu, dT, thin } = { ...GLAZE, ...o }, miss = (ag - ab) * 1e-6 * dT, s = E / (1 - nu) * miss / (1 + 2 * thin); return { miss, stress: s, micron: miss * 1e5 }; }
  const glazeSays = (s, tear) => (s > tear ? 'craze' : s > 0.5 ? 'pull' : s >= -0.5 ? 'even' : s > -150 ? 'press' : 'hard');

  /* ── the air in the kiln ── */
  const K = [1200, 1300, 1400, 1500, 1600, 1700]; /* log10 of the formation constants, NIST-JANAF */
  const LOG = { CO: [9.481, 9.101, 8.774, 8.488, 8.236, 8.013], CO2: [17.242, 15.919, 14.784, 13.800, 12.939, 12.178], Fe2O3: [22.303, 19.590, 17.271, 15.265, 13.513, 11.968], Fe3O4: [31.869, 28.197, 25.057, 22.341, 19.968, 17.876], CuO: [2.165, 1.668, 1.230, 0.832, 0.486, 0.182], Cu2O: [3.535, 2.979, 2.474, 2.000, 1.704, 1.468] };
  const lk = (s, T) => lerp(K.map((t, i) => [-1 / t, LOG[s][i]]), -1 / T); /* straight in 1/T */
  /* oxygen pressure (log10, bar) at which each pair of solids is in balance; T in kelvin */
  const border = { iron: T => 4 * lk('Fe3O4', T) - 6 * lk('Fe2O3', T), copper1: T => 2 * lk('Cu2O', T) - 4 * lk('CuO', T), copper2: T => -2 * lk('Cu2O', T) };
  /* kiln gas: free oxygen in %, or carbon monoxide per carbon dioxide */
  const GAS = [{ o2: 21 }, { o2: 5 }, { o2: 1 }, { o2: 0.1 }, { co: 0.001 }, { co: 0.01 }, { co: 0.1 }, { co: 0.3 }, { co: 1 }];
  const oxygen = (g, T) => (g.o2 ? Math.log10(g.o2 / 100) : -2 * (lk('CO2', T) - lk('CO', T) + Math.log10(g.co)));
  function air(metal, C, i) {
    const T = C + 273.15, p = oxygen(GAS[i], T);
    if (metal === 'cobalt') return { p, form: 'co2' };
    if (metal === 'iron') return { p, form: p > border.iron(T) ? 'fe3' : 'fe2', at: border.iron(T) };
    return { p, form: p > border.copper1(T) ? 'cu2' : p > border.copper2(T) ? 'cu1' : 'cu0', at: border.copper1(T), at2: border.copper2(T) };
  }
  const airTemp = f => { let a = 930, b = 1420; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(m + 273.15) < Math.log10(0.21)) a = m; else b = m; } return a; }; /* °C where the higher oxide gives way in plain air */

  return { clamp, fmt, smooth, lerp, KAOLINITE, WATER, BANDS, SHRINK, waterOut, kiln, WARE, shrink, BODY, light, halving, GLAZE, glaze, glazeSays, GAS, LOG, K, lk, border, oxygen, air, airTemp };
});
