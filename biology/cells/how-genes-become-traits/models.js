/* How genes become traits: models. Pure functions, no DOM; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.GeneModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), [a, b] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); };
const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const gauss = R => { let u; do u = R(); while (u === 0); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * R()); };
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / a.length); };

/* normal curve: upper tail Q(z) with small relative error, density, inverse */
const Q = z => { if (z < 0) return 1 - Q(-z); const x = z / Math.SQRT2, t = 1 / (1 + 0.5 * x); return 0.5 * t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); };
const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const cdf = z => 1 - Q(z);
const Qinv = p => { let lo = -9, hi = 9; for (let k = 0; k < 70; k++) { const m = (lo + hi) / 2; if (Q(m) > p) lo = m; else hi = m; } return (lo + hi) / 2; };

/* ch1: the standard genetic code (NCBI table 1; letters in the order T C A G) and the first nine codons of human HBB (NM_000518.5) */
const AA64 = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', TCAG = 'TCAG';
const aa = codon => { const k = [...codon.replace(/U/g, 'T')].map(x => TCAG.indexOf(x)); return AA64[k[0] * 16 + k[1] * 4 + k[2]]; };
const HBB = 'ATGGTGCATCTGACTCCTGAGGAGAAG';
const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
const template = dna => [...dna].map(x => PAIR[x]).join('');
const transcribe = tpl => [...tpl].map(x => ({ A: 'U', T: 'A', G: 'C', C: 'G' }[x])).join('');
const codons = s => s.match(/.../g);
const translate = m => { const out = []; for (const c of codons(m)) { const a = aa(c); if (a === '*') break; out.push(a); } return out.join(''); };
const change = (pos, letter, dna = HBB) => { // pos counts from 1
  const d = dna.slice(0, pos - 1) + letter + dna.slice(pos), k = Math.floor((pos - 1) / 3), c0 = codons(transcribe(template(dna)))[k], c1 = codons(transcribe(template(d)))[k], a0 = aa(c0), a1 = aa(c1);
  return { dna: d, k, c0, c1, a0, a1, kind: d === dna ? 'none' : k === 0 ? 'start' : a1 === '*' ? 'stop' : a0 === a1 ? 'silent' : 'swap' };
};
const census = (dna = HBB) => { const n = { silent: 0, swap: 0, stop: 0, start: 0 }; for (let p = 1; p <= dna.length; p++) for (const x of 'TCAG') if (x !== dna[p - 1]) n[change(p, x, dna).kind]++; return n; };

/* ch3: two genes that shut each other off (Gardner, Cantor & Collins 2000, equations 1a and 1b).
   s1 = 1 means a signal disables protein v, s2 = 1 that it disables protein u. */
const hill = (x, n) => 1 / (1 + Math.pow(x, n));
const deriv = (u, v, p) => [p.a1 * hill(v * (1 - p.s1), p.b) - u, p.a2 * hill(u * (1 - p.s2), p.g) - v];
const rk = (u, v, p, h) => { const k1 = deriv(u, v, p), k2 = deriv(u + h * k1[0] / 2, v + h * k1[1] / 2, p), k3 = deriv(u + h * k2[0] / 2, v + h * k2[1] / 2, p), k4 = deriv(u + h * k3[0], v + h * k3[1], p); return [u + h * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6, v + h * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6]; };
const settle = (u, v, p, T = 400, h = 0.02) => { for (let t = 0; t < T; t += h) [u, v] = rk(u, v, p, h); return [u, v]; };
const pair = (a, n) => ({ a1: a, a2: a, b: n, g: n, s1: 0, s2: 0 });
const needed = n => { if (n <= 1) return Infinity; const x = Math.pow(n - 1, -1 / n); return x * (1 + Math.pow(x, n)); }; // weakest strength with two resting states
const SWITCH = { T: 40, on1: 5, on2: 24, h: 0.05 };
const toggle = (a, n, len) => {
  const p = pair(a, n); let [u, v] = settle(0.01, a, p, 200); const pts = [], S = SWITCH;
  for (let i = 0; i <= S.T / S.h; i++) { const t = i * S.h; pts.push([t, u, v]); p.s1 = t >= S.on1 - 1e-9 && t < S.on1 + len - 1e-9 ? 1 : 0; p.s2 = t >= S.on2 - 1e-9 && t < S.on2 + len - 1e-9 ? 1 : 0; [u, v] = rk(u, v, p, S.h); }
  const at = t => pts[Math.round(t / S.h)], side = q => (Math.abs(q[1] - q[2]) < 0.05 * a ? 0 : q[1] > q[2] ? 1 : -1);
  const before = at(S.on1), mid = at(S.on2), end = at(S.T);
  return { pts, before, mid, end, two: a > needed(n), kept: side(mid) === 1 && side(before) === -1, back: side(end) === -1 };
};
const shortest = (a, n) => { if (!(a > needed(n))) return null; const flips = L => { const p = pair(a, n); let [u, v] = settle(0.01, a, p, 200); p.s1 = 1; const h = 0.001; for (let t = 0; t < L; t += h) [u, v] = rk(u, v, p, h); return u > v; }; let lo = 0, hi = 10; for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; if (flips(m)) hi = m; else lo = m; } return hi; };
/* the published pTAK117 values (Gardner et al. 2000, Fig. 5): inducer I weakens repressor u by (1 + I/K)^eta */
const PTAK = { a1: 156.25, a2: 15.6, b: 2.5, g: 1, eta: 2.0015, K: 2.9618e-5 };
const iptgFlip = () => { // lowest concentration (mol/L) at which the low state (much u, little v) disappears
  const low = I => { const p = { a1: PTAK.a1, a2: PTAK.a2, b: PTAK.b, g: PTAK.g, s1: 0, s2: 1 - Math.pow(1 + I / PTAK.K, -PTAK.eta) }, [u, v] = settle(PTAK.a1, 0, p, 300, 0.02); return u > v; };
  let lo = 0, hi = 1e-3; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (low(m)) lo = m; else hi = m; } return (lo + hi) / 2;
};

/* ch5: n equal genes, each person carrying 0, 1 or 2 "taller" copies of each (each copy common in half of all cases) */
const BODY = { mean: 170, sd: 6.5 };
const binom = N => { const p = [Math.pow(0.5, N)]; for (let k = 1; k <= N; k++) p.push(p[k - 1] * (N - k + 1) / k); return p; };
const crowd = (n, env) => {
  const N = 2 * n, pr = binom(N), sg = BODY.sd * Math.sqrt(1 - env), se = BODY.sd * Math.sqrt(env), step = sg / Math.sqrt(n / 2), g = pr.map((_, k) => BODY.mean + (k - n) * step);
  const below = x => pr.reduce((s, p, k) => s + p * (se > 0 ? cdf((x - g[k]) / se) : x > g[k] + 1e-9 ? 1 : Math.abs(x - g[k]) <= 1e-9 ? 0.5 : 0), 0);
  const bins = []; for (let x = 145; x < 195; x++) bins.push({ x, p: below(x + 1) - below(x), q: cdf((x + 1 - BODY.mean) / BODY.sd) - cdf((x - BODY.mean) / BODY.sd) });
  const peak = Math.max(...bins.map(b => b.q));
  return { pr, g, step, se, sg, bins, kinds: N + 1, gap: Math.max(...bins.map(b => Math.abs(b.p - b.q))) / peak };
};
const family = (n, env, seed, kids = 200) => {
  const R = rng(seed), c = crowd(n, env), geno = () => Array.from({ length: n }, () => [R() < 0.5 ? 1 : 0, R() < 0.5 ? 1 : 0]);
  const val = g => BODY.mean + (g.reduce((s, x) => s + x[0] + x[1], 0) - n) * c.step, a = geno(), b = geno(), G = [], P = [];
  for (let i = 0; i < kids; i++) { const k = a.map((x, j) => [x[R() < 0.5 ? 0 : 1], b[j][R() < 0.5 ? 0 : 1]]), v = val(k); G.push(v); P.push(v + c.se * gauss(R)); }
  return { a: val(a), b: val(b), mid: (val(a) + val(b)) / 2, G, P, mean: mean(P), sdG: sd(G), sdP: sd(P) };
};
const familySpread = 1 / Math.SQRT2; // average spread of children's genetic values inside a family, as a share of the crowd's (random mating, additive)

/* ch6: an association scan. 10,000 independent sites, 400 of them real, together responsible for 40% of the spread */
const SCAN = { M: 10000, real: 400, total: 0.4 };
const sites = (seed = 7) => { const R = rng(seed), at = new Set(); while (at.size < SCAN.real) at.add(Math.floor(R() * SCAN.M)); const q = new Float64Array(SCAN.M); let s = 0; for (const i of at) { q[i] = -Math.log(1 - R()); s += q[i]; } for (const i of at) q[i] *= SCAN.total / s; return q; };
const zCut = p => Qinv(p / 2);
const power = (N, q, cut) => Q(cut - Math.sqrt(N * q)) + Q(cut + Math.sqrt(N * q));
const study = (q, N, seed) => { const R = rng(seed), z = new Float64Array(q.length); for (let i = 0; i < q.length; i++) z[i] = Math.sqrt(N * q[i]) + gauss(R); return z; };
const judge = (q, z, N, p, z2) => { const c = zCut(p), o = { hit: 0, fake: 0, miss: 0, caught: 0, est: 0, hit2: 0, fake2: 0, cut: c }; for (let i = 0; i < q.length; i++) { const h = Math.abs(z[i]) > c, again = z2 && Math.abs(z2[i]) > zCut(0.05) && z2[i] * z[i] > 0; if (q[i] > 0) { if (h) { o.hit++; o.caught += q[i]; o.est += z[i] * z[i] / N; if (again) o.hit2++; } else o.miss++; } else if (h) { o.fake++; if (again) o.fake2++; } } return o; };
const expect = (q, N, p) => { const c = zCut(p), o = { hit: 0, fake: (q.length - q.filter(x => x > 0).length) * p, caught: 0 }; for (const x of q) if (x > 0) { const w = power(N, x, c); o.hit += w; o.caught += w * x; } return o; };

/* ch7: spread split into genes (a), a home shared by twins (c) and the rest (e), all as standard deviations in cm;
   extra = extra shared variance for identical twins only, as a share of the total */
const TW = { a: 5.8, c: 1.5, e: 2.5, extra: 0, lift: 0 };
const twins = o => { const p = { ...TW, ...o }, A = p.a ** 2, Cc = p.c ** 2, E = p.e ** 2, T = A + Cc + E, h2 = T ? A / T : 0, k = Math.min(p.extra, T ? E / T : 0), mz = T ? (A + Cc) / T + k : 0, dz = T ? (A / 2 + Cc) / T : 0; return { ...p, T, sd: Math.sqrt(T), h2, k, mz, dz, est: 2 * (mz - dz), mean: 170 + p.lift }; };
const twinPairs = (o, seed, n = 160) => { const p = twins(o), R = rng(seed), s = Math.sqrt, A = p.a, K = s(p.k * p.T), e = s(Math.max(0, p.e ** 2 - p.k * p.T)), mz = [], dz = []; for (let i = 0; i < n; i++) { const g = A * gauss(R), c = p.c * gauss(R), k = K * gauss(R); mz.push([p.mean + g + c + k + e * gauss(R), p.mean + g + c + k + e * gauss(R)]); const f = A * s(0.5) * gauss(R), c2 = p.c * gauss(R), one = () => p.mean + f + A * s(0.5) * gauss(R) + c2 + p.e * gauss(R); dz.push([one(), one()]); } return { mz, dz }; };
const corr = P => { const mx = mean(P.map(p => p[0])), my = mean(P.map(p => p[1])); let a = 0, b = 0, c = 0; for (const [x, y] of P) { a += (x - mx) * (y - my); b += (x - mx) ** 2; c += (y - my) ** 2; } return a / Math.sqrt(b * c); };

/* ch9: a score that explains a share r2 of the liability to a disease with frequency K in the group studied */
const risk = (r2, K, pct) => { const T = Qinv(K), x = Math.sqrt(r2) * -Qinv(pct); return Q((T - x) / Math.sqrt(1 - r2)); };
const overBand = (r2, K, lo, hi, n = 400) => { let s = 0; for (let i = 0; i < n; i++) s += risk(r2, K, lo + (hi - lo) * (i + 0.5) / n); return s / n; };
const auc = (r2, K, n = 2000) => { let cum = 0, a = 0; for (let i = 0; i < n; i++) { const r = risk(r2, K, (i + 0.5) / n), c = r / n / K, d = (1 - r) / n / (1 - K); a += c * (cum + d / 2); cum += d; } return a; };
const caseMedian = (r2, K, sick = true) => { let c = 0; const n = 20000; for (let i = 0; i < n; i++) { const r = risk(r2, K, (i + 0.5) / n); c += (sick ? r / K : (1 - r) / (1 - K)) / n; if (c >= 0.5) return (i + 1) / n; } return 1; };
const fitR2 = (K, top) => { let lo = 0.001, hi = 0.9; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (overBand(m, K, 0.99, 1) < top) lo = m; else hi = m; } return (lo + hi) / 2; };
const fitLow = (K, low) => { let lo = 0.001, hi = 0.9; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (overBand(m, K, 0, 0.01) > low) lo = m; else hi = m; } return (lo + hi) / 2; }; // the other way to set it: from the lowest hundredth
const CAD = { K: 0.03, top: 0.111, low: 0.008, cases: 69, controls: 49 }; // Khera et al. 2018, UK Biobank testing set
const LESS = { hispanic: 1.6, southAsian: 1.7, eastAsian: 2.5, african: 4.9 }; // Martin et al. 2019: how many times lower the accuracy was

return { fmt, rng, gauss, mean, sd, Q, Qinv, phi, cdf, AA64, aa, HBB, template, transcribe, codons, translate, change, census, settle, pair, needed, SWITCH, toggle, shortest, PTAK, iptgFlip, BODY, binom, crowd, family, familySpread, SCAN, sites, zCut, power, study, judge, expect, TW, twins, twinPairs, corr, risk, overBand, auc, caseMedian, fitR2, fitLow, CAD, LESS };
});
