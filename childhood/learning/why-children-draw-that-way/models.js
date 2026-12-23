/* Why children draw the way they do: the page's models.
   - ch2  planning a page. A person is drawn part by part. The first part's size is a mix of a "comfortable" size that
          ignores the page and the size a plan would give; the parts that follow keep the proportions the child is after
          while there is room, and are squeezed together (in the same proportions) when there is not. Nothing in the rules
          says "big head": it appears only when the smallest part is drawn first, unplanned, on a page that runs out.
          All settings are this page's own; only the direction is compared with Thomas & Tsalimi (1988).
   - ch3  a cup on a turntable, seen by one eye at the height of its middle. Round wall of radius R, a handle that is a
          flat slab (length e, thickness TH) and a flower on the wall opposite the handle. Drawn width on a window pane =
          real size x eye-to-glass / eye-to-object (chapter 1 of the perspective essay).
   - ch5  Fitts' law as used by Sanchez et al. (2025): ID = log2(2A/W), time = ID / TP. The published mean throughputs of
          three age groups; run backwards, it gives the size of target a group can hit in a given time.
   - ch7  a weak test: drawing score and IQ score as a bivariate normal with correlation r (the function owned by the
          self-control essay's lab, rewritten here).
   - ch8  a warning sign counted in 1,000 children. All three inputs are the reader's.
   UMD: window.DrawModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DrawModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const fmt = (x, d) => { const s = Math.abs(x).toFixed(d || 0); const [i, f] = s.split('.'); const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + g + (f ? '.' + f : ''); };
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) { // series near zero, continued fraction in the tails
    if (x < 0) return 1 - Phi(-x);
    if (x < 3) { let s = x, u = x; for (let k = 1; k < 80; k++) { u *= x * x / (2 * k + 1); s += u; } return 0.5 + phi(x) * s; }
    let f = 0; for (let k = 40; k > 0; k--) f = k / (x + f); return 1 - phi(x) / (x + f);
  }
  function PhiInv(p) { let a = -8, b = 8; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; }

  /* ───────── ch2: planning a page ───────── */
  const PLAN = { first: 32, look: 0, aim: 'child' };     // TUNED: size of an unplanned first part, % of the page height
  const AIMS = { child: { head: 1 / 6, trunk: 0.38 }, adult: { head: 1 / 7.5, trunk: 0.37 } }; // TUNED: rough proportions
  function plan(o) {
    const P = AIMS[o.aim || 'child'], share = { head: P.head, trunk: P.trunk, legs: 1 - P.head - P.trunk };
    const lead = o.order === 'trunk' ? 'trunk' : 'head', look = o.look / 100;
    const size = { [lead]: look * share[lead] * 100 + (1 - look) * o.first };
    const rest = Object.keys(share).filter(k => k !== lead), restShare = rest.reduce((s, k) => s + share[k], 0);
    const want = size[lead] * restShare / share[lead], room = 100 - size[lead], got = Math.min(want, room);
    rest.forEach(k => { size[k] = got * share[k] / restShare; });
    const total = size[lead] + got;
    return { head: size.head, trunk: size.trunk, legs: size.legs, total, share: size.head / total, aim: P.head, squeezed: want > room + 1e-9, times: size.head / total / P.head };
  }

  /* ───────── ch3: the turned cup (cm) ───────── */
  const CUP = { R: 4, H: 9, TH: 1, PANE: 25 };           // TUNED: a mug 8 cm across; glass 25 cm from the eye
  const rad = d => d * Math.PI / 180;
  // handle direction th degrees away from the viewer (0 = pointing at the viewer, 180 = straight behind)
  function cup(o) {
    const { R, TH, PANE } = CUP, D = o.dist, e = o.len, t = rad(o.th), s = Math.sin(t), k = Math.cos(t);
    // plan view: eye at (0, D) looking down; the handle's four corners
    const corners = [[R, -TH / 2], [R, TH / 2], [R + e, -TH / 2], [R + e, TH / 2]].map(([a, b]) => [a * s + b * k, a * k - b * s]);
    const ang = corners.map(([x, y]) => Math.atan2(x, D - y)), edge = Math.asin(R / D);
    const lo = Math.min(...ang), hi = Math.max(...ang), inFront = k > R / D && k > 0;
    const past = Math.max(0, hi - edge) > 0 ? 'r' : lo < -edge ? 'l' : '';
    const w = a => PANE * Math.tan(a);                    // where a direction meets the glass
    const show = past === 'r' ? w(hi) - w(Math.max(edge, lo)) : past === 'l' ? w(Math.min(-edge, hi)) - w(lo) : 0;
    const fk = -k, fs = -s;                               // the flower sits opposite the handle
    const flower = fk > R / D;
    return { lo, hi, edge, past, side: show, half: w(edge), inFront, flower, fx: w(Math.atan2(R * fs, D - R * fk)), fw: Math.max(0, fk),
      visible: past !== '' || inFront, height: CUP.H * PANE / D };
  }
  function hiddenArc(dist, len) { let n = 0; const step = 0.25; for (let a = 0; a < 360; a += step) if (!cup({ th: a, dist, len }).visible) n++; return n * step; }

  /* ───────── ch5: a steady hand ───────── */
  const TP = { child: 3.84, teen: 5.88, adult: 6.46 };    // bits per second: Sanchez et al. 2025
  const id = (A, W) => Math.log2(2 * A / W);
  const time = (A, W, who) => id(A, W) / TP[who];
  const hit = (A, T, who) => 2 * A / Math.pow(2, TP[who] * T); // width of the target reached in time T
  const HAND = { A: 50, W: 5, T: 0.7 };                   // TUNED

  /* ───────── ch7: a weak test ───────── */
  // P(second score > b | first score < a), standard normal scores with correlation r, by Simpson's rule
  function above(r, a, b) {
    const lo = -9, n = 2000, h = (a - lo) / n, g = x => phi(x) * (1 - Phi((b - r * x) / Math.sqrt(1 - r * r)));
    let s = g(lo) + g(a); for (let i = 1; i < n; i++) s += g(lo + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3 / Phi(a);
  }
  const lowestAboveMedian = (r, q) => above(r, PhiInv(q), 0);
  const lowestAlsoLowest = (r, q) => 1 - above(r, PhiInv(q), PhiInv(q));
  // share of the lowest q2 on the second score that a lowest-q1 cut on the first one catches
  const caught = (r, q1, q2) => (1 - above(r, PhiInv(q1), PhiInv(q2))) * q1 / q2;
  function sample(r, n, seed) { const R = rng(seed), a = []; for (let i = 0; i < n; i++) { const x = gauss(R); a.push([x, r * x + Math.sqrt(1 - r * r) * gauss(R)]); } return a; }
  const IMUTA = { n: 100, r: 0.30, flagged: 20, high: 10, both: 5 }; // published counts, superior range

  /* ───────── ch8: a sign counted in 1,000 children ───────── */
  const SIGN = { base: 5, hit: 60, fa: 20 };              // TUNED, invented on purpose
  function sign(o) {
    const N = 1000, yes = Math.round(N * o.base / 100), no = N - yes, tp = Math.round(yes * o.hit / 100), fp = Math.round(no * o.fa / 100);
    return { yes, no, tp, fp, missed: yes - tp, flagged: tp + fp, ppv: tp + fp ? tp / (tp + fp) : 0, clear: no - fp, npvMiss: yes - tp + no - fp ? (yes - tp) / (yes - tp + no - fp) : 0 };
  }

  // how rarely the other children may draw the sign if half of those who draw it are to be affected
  const evenFalse = (base, hit) => base * hit / (1 - base);

  /* ───────── published numbers drawn to scale in the static diagrams ───────── */
  const FIG = {
    room: { y30: 77, y25: 15, shrink: 76 },               // DeLoache et al. 1998: % errorless retrieval
    // Long et al. 2024, figure data: share recognised by a classifier, ages 2..10; low / middle / high tracing tercile
    ages: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    all: [30.9, 28.6, 30.8, 38.5, 43.5, 46.9, 49.0, 48.1, 49.6],
    low: [28.5, 26.0, 27.1, 35.0, 38.1, 36.6, 34.1, 35.9, 40.8],
    mid: [42.2, 32.6, 33.1, 37.5, 42.7, 45.1, 47.7, 45.2, 45.7],
    high: [36.6, 38.9, 38.5, 42.7, 46.4, 49.6, 54.8, 52.1, 52.9],
    tall: 1.44,                                           // Liebertz, cited by Gernhardt et al. 2015
  };
  return { clamp, fmt, rng, phi, Phi, PhiInv, PLAN, AIMS, plan, CUP, cup, hiddenArc, TP, id, time, hit, HAND,
    above, lowestAboveMedian, lowestAlsoLowest, caught, sample, IMUTA, SIGN, sign, evenFalse, FIG };
});
