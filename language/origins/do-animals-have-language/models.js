/* Models for "Do animals have language?". Language-neutral; no DOM. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.AnimalModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => { const [a, b] = Math.abs(x).toFixed(d || 0).split('.'), v = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); return (x < 0 && /[1-9]/.test(v) ? '−' : '') + v; };
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* ───── ch2: a waggle run read as direction and distance (km), three published calibrations ─────
   Kohl and Rutschmann 2021 (10.7717/peerj.11187): vf is their refit of von Frisch and Jander 1957 (a curve to 1.4 km, then a line);
   new is their own segmented model (break at 1.0328 km; measured to 1.7 km). sch: 0.17 s + 1.38 s/km (2019, data to 1.285 km) */
const CAL = { // seconds of waggle for d km
  vf: d => (d <= 1.4 ? 0.1096 + 1.7208 / 0.6272 * (1 - Math.exp(-0.6272 * d)) : 0.7198069 + 0.70947 * d),
  sch: d => 0.17 + 1.38 * d,
  new: d => (d <= 1.0328 ? 0.2917 + 1.4282 * d : 1.0767 + 0.6683 * d),
};
const reach = (cal, t) => { if (t <= CAL[cal](0)) return 0; let lo = 0, hi = 20; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (CAL[cal](m) < t) lo = m; else hi = m; } return (lo + hi) / 2; };
const heading = (sun, angle) => (((sun + angle) % 360) + 360) % 360; // degrees clockwise from north; angle < 0 is left of vertical
const compass = h => Math.round(h / 45) % 8;

/* ───── ch3: bits in a dance = uncertainty before minus uncertainty after (Schürch and Ratnieks 2015) ───── */
const bessel = k => { // ln I0(k) and I1(k)/I0(k)
  let a = 1, b = 0.5, s0 = 1, s1 = 0.5; const q = k * k / 4;
  for (let n = 1; n < 400; n++) { a *= q / (n * n); b *= q / (n * (n + 1)); s0 += a; s1 += b; if (a < s0 * 1e-17) break; }
  return { ln: Math.log(s0), A: k * s1 / s0 };
};
const bitsKappa = k => { const { ln, A } = bessel(k); return (k * A - ln) / Math.LN2; };
const kappa = sd => { const want = Math.exp(-((sd * Math.PI / 180) ** 2) / 2); let lo = 0, hi = 600; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (bessel(m).A < want) lo = m; else hi = m; } return (lo + hi) / 2; };
const dirBits = sd => bitsKappa(kappa(sd));
const MEAN = 1716; // metres, mean of 100 decoded dances in the paper
function distBits(sd, range) { // range in m; normal error cut off at 0 and at the range
  const N = 4000, h = range / N; let s = 0; const p = [];
  for (let i = 0; i < N; i++) { const x = (i + 0.5) * h, v = Math.exp(-((x - MEAN) ** 2) / (2 * sd * sd)); p.push(v); s += v; }
  let H = 0; for (const v of p) { const q = v / s; if (q > 0) H -= q * Math.log2(q); }
  return Math.log2(N) - H;
}

/* ───── ch4: two callers of unequal reliability; the listener learns after every call whether there was a predator ───── */
const CALLS = 60;
function trust(ra, rb, cut, knows, seed) {
  const f = rng(seed), hit = [1, 1], all = [2, 2], line = [[], []]; let needless = 0, ignored = 0;
  const est = i => (knows ? hit[i] / all[i] : (hit[0] + hit[1] - 1) / (all[0] + all[1] - 2));
  for (let n = 0; n < CALLS; n++) {
    const i = f() < 0.5 ? 0 : 1, real = f() < (i ? rb : ra), run = est(i) >= cut;
    if (run && !real) needless++; if (!run && real) ignored++;
    all[i]++; if (real) hit[i]++;
    line[0].push(est(0)); line[1].push(est(1));
  }
  return { line, needless, ignored, end: [est(0), est(1)], loss: needless * cut + ignored * (1 - cut) };
}

/* ───── ch5: three listeners, six playbacks. [scans round, comes closer]; X = ABC warning, D = recruit, F = another species' recruit ───── */
const TESTS = [['X', [1, 0]], ['D', [0, 1]], ['XD', [1, 1]], ['DX', [0, 0]], ['XF', [1, 1]], ['FX', [0, 0]]];
const KNOWN = { X: [1, 0], D: [0, 1], F: [0, 1] };
const LISTEN = {
  list: s => (s === 'XD' ? [1, 1] : KNOWN[s] || [0, 0]),
  any: s => [...s].reduce((a, c) => [a[0] | KNOWN[c][0], a[1] | KNOWN[c][1]], [0, 0]),
  rule: s => (s.length === 1 ? KNOWN[s] : s[0] === 'X' && s[1] !== 'X' ? [1, 1] : [0, 0]),
};
const judged = who => TESTS.map(([s, seen]) => { const p = LISTEN[who](s); return { s, seen, p, ok: p[0] === seen[0] && p[1] === seen[1] }; });
const messages = k => 2 * k + k * k; // k warnings, k recruit calls, and every warning followed by a recruit call
const learned = (who, k) => (who === 'list' ? messages(k) : 2 * k);

/* ───── ch6: codas ───── */
const RHYTHM = { r5: [1, 1, 1, 1], r113: [2, 2, 1, 1], r4: [1, 1, 1], r31: [1, 1, 2] }; // relative gaps, this page's own simplification of the names
const clicks = (r, dur, orn) => { const g = RHYTHM[r], sum = g.reduce((a, x) => a + x, 0), t = [0]; for (const x of g) t.push(t[t.length - 1] + x * dur / sum); if (orn) t.push(dur * 1.25); return t; };
const FEATURES = [18, 5, 3, 2]; // rhythms, tempos, duration rising / falling / level, extra click or not
const boxes = n => FEATURES.slice(0, n).reduce((a, x) => a * x, 1);

/* ───── ch9: listeners with limited memory ───── */
const PROBES = n => [['A'.repeat(n) + 'B'.repeat(n), true], ['AB'.repeat(n), false], ['A'.repeat(n + 1) + 'B'.repeat(n), false], ['A'.repeat(n) + 'B'.repeat(n + 1), false]];
function hear(who, m, s) {
  const cap = who === 'count' ? m : Infinity; let c = 0, down = false, low = false, back = false; const trace = [0];
  for (const x of s) { if (x === 'A') { if (down) back = true; c = Math.min(cap, c + 1); } else { down = true; c--; if (c < 0) { low = true; c = 0; } } trace.push(c); }
  if (who === 'order') return { yes: !back && down && s[0] === 'A', trace: s.split('').map(() => 0).concat(0) };
  return { yes: !back && !low && c === 0, trace };
}
const score = (who, m, n) => PROBES(n).filter(([s, y]) => hear(who, m, s).yes === y).length;

return { fmt, rng, CAL, reach, heading, compass, bessel, bitsKappa, kappa, dirBits, distBits, MEAN, CALLS, trust, TESTS, LISTEN, judged, messages, learned, RHYTHM, clicks, FEATURES, boxes, PROBES, hear, score };
});
