/* How cheese is made: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.CheeseModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}

/* ───── ch2: rennet. Cutting is first order: share = 1 − exp(−k·E·t). The visible clot comes a fixed time after the needed share is cut
   (Holter/Foltmann: tc = ta + C/E). The review gives about 85 % cut at 60 % of the visible clotting time; the 30 minutes are this page's own. ───── */
const REN = { need: 0.85, at: 0.6, clot: 30 };              // share, share of clotting time, minutes at one dose
REN.C = REN.at * REN.clot; REN.wait = REN.clot - REN.C; REN.k = -Math.log(1 - REN.need) / REN.C;
const cut = (t, E = 1) => 1 - Math.exp(-REN.k * E * t);
function rennet({ t = 0, E = 1 } = {}) {
  const tNeed = REN.C / E, tClot = tNeed + REN.wait;
  return { share: cut(t, E), tNeed, tClot, state: t < tNeed ? 'cut' : t < tClot ? 'stick' : 'set' };
}
/* acid: published marks only, no curve. Milk 6.5–6.7; acid curd 4.6–4.8; casein least soluble at 4.6 */
const ACID = { milk: [6.5, 6.7], curd: [4.6, 4.8], iso: 4.6 };
const acid = pH => (pH >= ACID.milk[0] ? 'milk' : pH > ACID.curd[1] ? 'way' : pH >= ACID.curd[0] ? 'curd' : 'past');

/* ───── ch4: milk in, cheese and whey out. Van Slyke & Price 1908 as printed by Hill & Ferrer: (0.93 F + C − 0.1) × 1.09 / (1 − M); C = 0.78 × protein ───── */
const VS = { fat: 0.93, casein: 0.78, lost: 0.1, other: 1.09, sugar: 5.0, ash: 0.7 };
function cheese({ milk = 10, fat = 3.8, protein = 3.4, moist = 38 } = {}) {   // kg; per cent by weight
  const q = milk / 100, F = VS.fat * fat * q, C = (VS.casein * protein - VS.lost) * q, solids = (F + C) * VS.other, y = solids / (1 - moist / 100);
  return { y, fat: F, casein: C, other: solids - F - C, water: y - solids, whey: milk - y, per: milk / y, fatShare: F / y, share: y / milk };
}

/* ───── ch5: eight test cheeses, cow's milk, halloumi type (Zhao et al. 2025, tables 1 and 2; height left of a 1.0 cm plug after 1 h at 105 °C, given in the text for four) ───── */
const ZHAO = [
  { pH: 4.40, ca: 72.13, left: 0.89 }, { pH: 4.69, ca: 93.97, left: 0.88 }, { pH: 5.33, ca: 513.04, left: 0.55 }, { pH: 5.48, ca: 553.06 },
  { pH: 5.82, ca: 614.13 }, { pH: 5.97, ca: 600.13 }, { pH: 6.41, ca: 653.27 }, { pH: 6.53, ca: 680.47, left: 0.87 }];
const WIN = { culture: [5.0, 5.5], direct: [5.5, 5.7] };    // published stretching ranges (Gonçalves & Cardarelli 2021): 5.0–5.5 overall, best 5.2–5.3 or 5.2–5.5; direct acid 5.5–5.7
function stretch({ pH = 5.2, way = 'culture' } = {}) {
  const w = WIN[way], x = Math.round(pH * 100) / 100, near = ZHAO.reduce((a, b) => (Math.abs(b.pH - x) < Math.abs(a.pH - x) ? b : a));
  const gap = x > ZHAO[1].pH && x < ZHAO[2].pH;             // calcium falls fivefold between these two, and nothing was measured there
  const i = ZHAO.findIndex((z, k) => k < 7 && x >= z.pH && x <= ZHAO[k + 1].pH), a = ZHAO[i], b = ZHAO[i + 1];
  const ca = gap || i < 0 ? null : a.ca + (b.ca - a.ca) * (x - a.pH) / (b.pH - a.pH);
  return { w, near, gap, ca, state: x < w[0] ? 'sour' : x <= w[1] ? 'in' : 'sweet' };
}

/* ───── ch7: the same gas shared by n starting points in one litre of cheese ───── */
const EYE = { good: [1.9, 2.5], grow: [15, 20] };           // cm; per cent (Hill & Ferrer)
const eyes = ({ gas = 150, n = 32 } = {}) => ({ each: n ? gas / n : 0, d: n && gas ? Math.cbrt(6 * gas / (Math.PI * n)) : 0, state: !gas ? 'nogas' : !n ? 'blind' : null });
const molar = T => 8.314462 * (T + 273.15) / 101325 * 1000;  // litres of gas per mole at one atmosphere
/* fixed places in a 10 cm cube: a jittered lattice wide enough that the largest holes never touch */
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
function places(n, gasMax = 200) {
  if (!n) return [];
  const k = Math.ceil(Math.cbrt(n) - 1e-9), gap = 10 / k, r = Math.cbrt(6 * gasMax / (Math.PI * n)) / 2, q = rng(20261224 + n), sites = [];
  for (let x = 0; x < k; x++) for (let y = 0; y < k; y++) for (let z = 0; z < k; z++) sites.push([x, y, z]);
  if (n === 2) return [[r, r, r], [10 - r, 10 - r, 10 - r]];
  if (n === 4) return [[0, 0, 0], [1, 1, 0], [1, 0, 1], [0, 1, 1]].map(p => p.map(v => (v ? 10 - r : r)));
  for (let i = sites.length - 1; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [sites[i], sites[j]] = [sites[j], sites[i]]; }
  const free = Math.max(0, gap / 2 - r) * 0.95;
  return sites.slice(0, n).map(p => p.map(v => (v + 0.5) * gap + (q() * 2 - 1) * free));
}
return { fmt, REN, cut, rennet, ACID, acid, VS, cheese, ZHAO, WIN, stretch, EYE, eyes, molar, places };
});
