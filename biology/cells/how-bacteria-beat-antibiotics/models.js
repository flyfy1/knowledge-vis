/* How bacteria become resistant: the page's models. All of them are generic, in invented units; none describes a real drug,
   a real species or a real course of treatment.
   - ch3  fluctuation test. One cell doubles G times; at each doubling every new cell turns resistant with chance mu, before any
          contact with the killer, and its descendants stay resistant. The rival idea: nothing happens until contact, then each
          cell has the same small chance, so counts are Poisson. Both are set to the same average. REAL holds the printed
          counts of Luria & Delbrück 1943 (Table 1, experiment 10a; Table 2, experiment 16), where the killer was a virus.
   - ch5  a resistance gene on a plasmid in two neighbouring species. p, q = share of carriers. Copying to neighbours of the
          same species (beta), across species (chi), a growth cost (c), an advantage while a drug is present (d), loss (lam).
   - ch6  share of resistant bacteria under drug use: logit(share) changes at the steady rate k*use - c.
   - ch7  an infection (sensitive + resistant cells, immune response, drug level pulsing and decaying) and, at the same time,
          the bystander bacteria of the gut, which follow the ch6 rule with use replaced by the drug's action.
   - ch8  a ward: patients come and go, some arrive as carriers, carriers pass the bacterium on.
   UMD: window.ResistModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ResistModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function poisson(R, lam) { const L = Math.exp(-lam); let k = 0, p = R(); while (p > L) { k++; p *= R(); } return k; }
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const variance = a => { const m = mean(a); return a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1); };
  const logit = p => Math.log(p / (1 - p)), expit = x => 1 / (1 + Math.exp(-x));

  /* ───────── ch3 ───────── */
  const REAL = {
    same: [14, 15, 13, 21, 15, 14, 26, 16, 20, 13],                                  // ten samples of one culture
    apart: [1, 0, 3, 0, 0, 5, 0, 5, 0, 6, 107, 0, 0, 0, 1, 0, 0, 64, 0, 35],         // twenty separate cultures
  };
  const G = 20, DISHES = 20;
  const rate = avg => avg / (G * Math.pow(2, G));                                    // chance per new cell that gives this average
  function dish(R, avg, how) {
    if (how === 'after') return poisson(R, avg);
    const mu = rate(avg); let n = 0;
    for (let i = 1; i <= G; i++) n += poisson(R, mu * Math.pow(2, i)) * Math.pow(2, G - i);
    return n;
  }
  const dishes = (avg, how, seed) => { const R = rng(seed * 7919 + 13); return [...Array(DISHES)].map(() => dish(R, avg, how)); };
  const zeroChance = (avg, how) => Math.exp(how === 'after' ? -avg : -rate(avg) * (Math.pow(2, G + 1) - 2));
  // share of whole experiments (20 dishes each) whose variance is at least k times the mean
  function wild(avg, how, k, runs, seed) {
    const R = rng(seed || 5); let hit = 0;
    for (let r = 0; r < runs; r++) { const d = [...Array(DISHES)].map(() => dish(R, avg, how)), m = mean(d); if (m > 0 && variance(d) >= k * m) hit++; }
    return hit / runs;
  }

  /* ───────── ch5 ───────── */
  const PL = { beta: 0.12, cost: 0.05, cross: 0.002, drug: 0.15, lam: 0.005, p0: 0.01, T: 200 };
  function plasmid(P) {
    const o = Object.assign({ on: false }, PL, P || {}), d = o.on ? o.drug : 0, h = 0.25, A = [o.p0], B = [0];
    const f = (p, q) => [(o.beta + d - o.cost) * p * (1 - p) + o.cross * q * (1 - p) - o.lam * p, (o.beta + d - o.cost) * q * (1 - q) + o.cross * p * (1 - q) - o.lam * q];
    let p = o.p0, q = 0;
    for (let t = 0; t < o.T; t++) {
      for (let k = 0; k < 1 / h; k++) {
        const a = f(p, q), b = f(p + h / 2 * a[0], q + h / 2 * a[1]), c = f(p + h / 2 * b[0], q + h / 2 * b[1]), e = f(p + h * c[0], q + h * c[1]);
        p += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + e[0]); q += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + e[1]);
      }
      A.push(p); B.push(q);
    }
    const half = S => S.findIndex(x => x >= 0.5);
    return { o, A, B, halfA: half(A), halfB: half(B), net: o.beta + d - o.cost - o.lam };
  }

  /* ───────── ch6 ───────── */
  const SEL = { k: 0.013, cost: 0.25, use: 100, use2: 10, years: 5, r0: 0.01, T: 40 };
  function share(P) {
    const o = Object.assign({}, SEL, P || {}), up = o.k * o.use - o.cost, down = o.k * o.use2 - o.cost, L0 = logit(o.r0);
    const at = t => expit(L0 + up * Math.min(t, o.years) + down * Math.max(0, t - o.years));
    const peak = at(o.years);
    // years after the change until the share is back to a tenth
    const back = peak <= 0.1 ? 0 : down >= 0 ? Infinity : (logit(0.1) - logit(peak)) / down;
    const reach = up <= 0 ? Infinity : (logit(0.1) - L0) / up;                       // years of use until a tenth is reached
    return { o, up, down, at, peak, back, reach, edge: o.cost / o.k };
  }

  /* ───────── ch7 ───────── */
  // times are "ticks", one dose per tick. grow, imm (greatest immune kill), kill (greatest drug kill) per tick.
  const CASES = {
    quick: { grow: 1.2, imm: 1.9, tau: 1, kill: 3, L0: 1e7 },
    slow: { grow: 0.5, imm: 0.3, tau: 2, kill: 1.4, L0: 1e7 },
  };
  const CO = { which: 'quick', dose: 2, days: 5, few: false, half: 0.4, ec: 0.35, resist: 30, resCost: 0.05, K: 1e9, sick: 1e5, gutSel: 0.45, gutCost: 0.02, g0: 0.01, T: 60, few0: 100 };
  function level(o, t) {                                                             // sum of earlier doses, each halving every `half` ticks
    let c = 0; const last = Math.min(o.days - 1, Math.floor(t + 1e-9));
    for (let k = 0; k <= last; k++) c += o.dose * Math.pow(0.5, (t - k) / o.half);
    return c;
  }
  const hit = (c, ec) => c * c / (c * c + ec * ec);
  function course(P) {
    const o = Object.assign({}, CO, P || {}), C = Object.assign({}, CASES[o.which], P && P.over), h = 0.02, per = 5, n = Math.round(o.T / h);
    let s = C.L0 - (o.few ? o.few0 : 0), r = o.few ? o.few0 : 0, g = o.g0; const out = { t: [0], s: [s], r: [r], gut: [g], c: [level(o, 0)] };
    let clear = null, better = null, peakGut = g, worse = null;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * h, c = level(o, t), imm = C.imm * t / (t + C.tau), room = 1 - (s + r) / o.K, e = hit(c, o.ec);
      // exact exponential step with rates frozen at the midpoint
      s *= Math.exp(h * (C.grow * room - C.kill * e - imm)); r *= Math.exp(h * (C.grow * room - o.resCost - C.kill * hit(c, o.ec * o.resist) - imm));
      if (s < 1) s = 0; if (r < 1) r = 0;
      g = expit(logit(g) + h * (o.gutSel * e - o.gutCost)); if (g > peakGut) peakGut = g;
      const now = (i + 1) * h, L = s + r;
      if (L === 0 && clear == null) clear = now;
      if (L < o.sick && better == null) better = now;
      if (better != null && L >= o.sick && worse == null) worse = now;
      if ((i + 1) % per === 0) { out.t.push(now); out.s.push(s); out.r.push(r); out.gut.push(g); out.c.push(level(o, now)); }
    }
    const end = s + r, k = clear != null ? 'gone' : worse != null ? 'back' : 'there';
    return Object.assign(out, { o, C, clear, better, worse, peakGut, end, resEnd: end ? r / end : 0, state: k });
  }
  // drug level at which drug kill just balances growth, before the immune response counts
  const threshold = (C, ec) => (C.kill <= C.grow ? Infinity : ec * Math.sqrt(C.grow / (C.kill - C.grow)));

  /* ───────── ch8 ───────── */
  const WARD = { beta: 0.4, out: 0.2, arrive: 0.04, hyg: 0, beds: 24, T: 180 };
  function ward(P) {
    const o = Object.assign({}, WARD, P || {}), b = o.beta * (1 - o.hyg), R = b * (1 - o.out) / o.out;
    // same daily steps as wardSim, averaged: a patient leaves with chance out and is replaced; the others may catch it
    let eq = o.arrive; for (let i = 0; i < 5000; i++) eq = o.out * o.arrive + (1 - o.out) * (eq + (1 - eq) * (1 - Math.exp(-b * eq)));
    return { o, b, R, eq };
  }
  function wardSim(P, seed) {
    const { o, b } = ward(P), Q = rng(seed * 104729 + 7), bed = [...Array(o.beds)].map(() => Q() < o.arrive), hist = [bed.filter(Boolean).length];
    for (let t = 0; t < o.T; t++) {
      const p = bed.filter(Boolean).length / o.beds, inf = 1 - Math.exp(-b * p);
      for (let i = 0; i < o.beds; i++) { if (Q() < o.out) bed[i] = Q() < o.arrive; else if (!bed[i]) bed[i] = Q() < inf; }
      hist.push(bed.filter(Boolean).length);
    }
    return { bed, hist };
  }

  /* ch9: a new drug kept in reserve, invented money */
  const PAY = { fixed: 100, price: 1, few: 20, many: 200 };

  return { fmt, rng, mean, variance, logit, expit, REAL, G, DISHES, rate, dish, dishes, zeroChance, wild, PL, plasmid, SEL, share, CASES, CO, level, hit, course, threshold, WARD, ward, wardSim, PAY };
});
