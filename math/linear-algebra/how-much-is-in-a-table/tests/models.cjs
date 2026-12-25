'use strict';
// Pins the models against independent identities (orthogonality, Eckart–Young, Moore–Penrose conditions, closed
// forms, published bounds) and the numbers written into the prose, plus page hygiene (no CJK in code, must-links).
// Run: node math/linear-algebra/how-much-is-in-a-table/tests/models.cjs
const path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const md = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const D = M.DEFAULTS;
const orthoErr = Q => { const G = M.mul(M.T(Q), Q); let e = 0; G.forEach((r, i) => r.forEach((x, j) => { e = Math.max(e, Math.abs(x - (i === j ? 1 : 0))); })); return e; };

/* SVD on random shapes: UᵀU = I, VᵀV = I, A = UΣVᵀ, σ descending and ≥ 0, Σσ² = ‖A‖² */
for (const [m, k, seed] of [[7, 4, 1], [4, 7, 2], [12, 12, 3], [30, 5, 4]]) {
  const R = M.rng(seed), A = Array.from({ length: m }, () => Array.from({ length: k }, () => M.gauss(R))), S = M.svd(A);
  ok(`svd ${m}x${k} U orthonormal`, orthoErr(S.U) < 1e-10, orthoErr(S.U)); ok(`svd ${m}x${k} V orthonormal`, orthoErr(S.V) < 1e-10, orthoErr(S.V));
  near(`svd ${m}x${k} reconstructs`, Math.sqrt(M.frob2(M.sub(A, M.lowRank(S, S.s.length)))), 0, 1e-10);
  ok(`svd ${m}x${k} sorted`, S.s.every((x, i) => x >= 0 && (i === 0 || x <= S.s[i - 1] + 1e-12)));
  near(`svd ${m}x${k} energy`, M.sum(S.s.map(x => x * x)), M.frob2(A), 1e-9);
}
// a rank-deficient matrix: exact rank, completed U still orthonormal
{ const A = [[1, 2, 3], [2, 4, 6], [1, 0, 1], [0, 2, 2]], S = M.svd(A); near('rank-2 matrix: σ3 = 0', S.s[2], 0, 1e-12); ok('rank-2 U orthonormal', orthoErr(S.U) < 1e-10); }

/* ch1: closed form, det = σ₁σ₂, shear gives the golden ratio, reflections live in U, singular case */
for (const [a, b, c, d] of [[3, 0, 4, 5], [1, 1, 0, 1], [1, 2, 2, 1], [-2, 1, 3, 0.5], [1, 2, 2, 4]]) {
  const s = M.svd2(a, b, c, d), cf = M.svd2Closed(a, b, c, d);
  near(`σ1 closed ${[a, b, c, d]}`, s.s1, cf[0], 1e-12); near(`σ2 closed ${[a, b, c, d]}`, s.s2, cf[1], 1e-9);
  near(`|det| = σ1σ2 ${[a, b, c, d]}`, s.s1 * s.s2, Math.abs(a * d - b * c), 1e-9);
  near(`V is a rotation ${[a, b, c, d]}`, s.detV, 1, 1e-9);
  if (s.s2 > 1e-9) near(`det U = sign det A ${[a, b, c, d]}`, s.detU, Math.sign(a * d - b * c), 1e-9);
  // A v_i = σ_i u_i
  const Av1 = [a * s.v1[0] + b * s.v1[1], c * s.v1[0] + d * s.v1[1]], Av2 = [a * s.v2[0] + b * s.v2[1], c * s.v2[0] + d * s.v2[1]];
  near(`Av1 = σ1u1 ${[a, b, c, d]}`, Math.hypot(Av1[0] - s.s1 * s.u1[0], Av1[1] - s.s1 * s.u1[1]), 0, 1e-9);
  near(`Av2 = σ2u2 ${[a, b, c, d]}`, Math.hypot(Av2[0] - s.s2 * s.u2[0], Av2[1] - s.s2 * s.u2[1]), 0, 1e-9);
}
near('Strang example σ1 = 3√5', M.svd2(3, 0, 4, 5).s1, 3 * Math.sqrt(5), 1e-12); near('σ2 = √5', M.svd2(3, 0, 4, 5).s2, Math.sqrt(5), 1e-12);
near('shear σ1 = φ', M.svd2(1, 1, 0, 1).s1, (1 + Math.sqrt(5)) / 2, 1e-12); near('shear σ2 = 1/φ', M.svd2(1, 1, 0, 1).s2, 2 / (1 + Math.sqrt(5)), 1e-12);
ok('ch1 binds', B['ch1.s1'] === '6.708' && B['ch1.s2'] === '2.236' && B['ch1.det'] === '15' && B['ch1.cond'] === '3.00' && B['ch1.shear1'] === '1.618' && B['ch1.shear2'] === '0.618' && B['ch1.angV'] === '45.0°');
ok('ch1 [[1,2],[2,1]] reflects', M.svd2(1, 2, 2, 1).reflect); ok('ch1 [[1,2],[2,4]] singular', M.svd2(1, 2, 2, 4).s2 < 1e-9);

/* ch2: the picture, Eckart–Young against explicit reconstruction and against random rank-k competitors */
const IMG = M.image(), S = M.imageSVD('img');
ok('image is 96 × 64', IMG.length === 96 && IMG.every(r => r.length === 64)); ok('grey levels 0–255', IMG.every(r => r.every(x => x >= 0 && x <= 255 && Number.isInteger(x))));
for (const k of [1, 5, 10, 30]) near(`Eckart–Young identity k=${k}`, Math.sqrt(M.frob2(M.sub(IMG, M.lowRank(S, k))) / M.frob2(IMG)), M.tailErr(S.s, k), 1e-10);
{ // no rank-10 matrix built from other bases beats the truncated SVD
  const R = M.rng(17), best = M.frob2(M.sub(IMG, M.lowRank(S, 10)));
  for (let t = 0; t < 20; t++) {
    const W = Array.from({ length: 64 }, () => Array.from({ length: 10 }, () => M.gauss(R))), Q = M.orth(W), P = M.mul(M.mul(IMG, Q), M.T(Q)); // project rows on a random 10-dim subspace
    ok('random rank-10 projection is worse', M.frob2(M.sub(IMG, P)) >= best - 1e-6);
  }
  // perturbing the optimal subspace slightly makes it worse
  const V10 = S.V.map(r => r.slice(0, 10)), Rr = M.rng(5), Vp = M.orth(V10.map(r => r.map(x => x + 0.01 * M.gauss(Rr)))), Pp = M.mul(M.mul(IMG, Vp), M.T(Vp));
  ok('perturbed optimal subspace is worse', M.frob2(M.sub(IMG, Pp)) >= best - 1e-6);
}
ok('storage break-even 38', M.storage(96, 64, 38) <= 6144 && M.storage(96, 64, 39) > 6144 && md.includes('k 超过 38 以后'));
ok('ch2 binds', B['ch2.e10'] === '8.8%' && B['ch2.st10'] === '1,610' && B['ch2.sh10'] === '26%' && B['ch2.k10'] === '9' && B['ch2.k5'] === '18');
ok('noise needs most layers', +B['ch2.nk10'] > 40 && parseFloat(B['ch2.ne10']) > 30, B['ch2.nk10'] + ' ' + B['ch2.ne10']);
near('effective rank of a flat spectrum = n', M.effRank([1, 1, 1, 1]), 4, 1e-12); near('effective rank of one value = 1', M.effRank([5, 0, 0]), 1, 1e-12);
ok('6,144 = 96 × 64 in prose', md.includes('6,144 个') && 96 * 64 === 6144);

/* ch3: PCA = SVD of centred data; units and standardisation */
const CL = M.cloud(D.ch3), q = M.pca2(CL);
{
  const X = CL.map(p => [p[0] - q.mx, p[1] - q.my]), Sx = M.svd(X);
  near('λ1 = σ1²/(n−1)', Sx.s[0] ** 2 / (CL.length - 1), q.l1, 1e-10); near('λ2 = σ2²/(n−1)', Sx.s[1] ** 2 / (CL.length - 1), q.l2, 1e-10);
  near('PC1 = right singular vector', Math.abs(Sx.V[0][0] * q.dir[0] + Sx.V[1][0] * q.dir[1]), 1, 1e-10);
  let best = 0; for (let a = 0; a < 180; a += 0.1) best = Math.max(best, M.projVar(CL, a)); near('PC1 maximises projected variance', best, q.l1, 1e-4);
}
near('standardised PC1 at ±45°', Math.abs(Math.abs(M.pca2(M.unitPts(CL, 'std')).ang) - 45), 0, 1e-9);
{ const r = q.sxy / Math.sqrt(q.sxx * q.syy); near('standardised share = (1+|r|)/2', M.pca2(M.unitPts(CL, 'std')).share, (1 + Math.abs(r)) / 2, 1e-12); }
ok('x10 turns PC1 towards the x axis', Math.abs(M.pca2(M.unitPts(CL, 'x10')).ang) < Math.abs(q.ang));
ok('ch3 binds', B['ch3.ang'] === '26.7°' && B['ch3.sh'] === '88.2%' && B['ch3.angx'] === '2.4°' && B['ch3.shx'] === '99.8%' && B['ch3.angs'] === '45.0°');

/* ch4: Moore–Penrose conditions, normal equations, Pythagoras, leverage, conditioning */
for (const [m, k, seed] of [[10, 2, 1], [3, 5, 2], [6, 6, 3]]) {
  const R = M.rng(seed), A = Array.from({ length: m }, () => Array.from({ length: k }, () => M.gauss(R))), P = M.pinv(A);
  const e = (X, Y) => Math.sqrt(M.frob2(M.sub(X, Y)));
  near(`MP1 AA⁺A = A ${m}x${k}`, e(M.mul(M.mul(A, P), A), A), 0, 1e-9); near(`MP2 A⁺AA⁺ = A⁺ ${m}x${k}`, e(M.mul(M.mul(P, A), P), P), 0, 1e-9);
  const AP = M.mul(A, P), PA = M.mul(P, A); near(`MP3 (AA⁺)ᵀ = AA⁺ ${m}x${k}`, e(AP, M.T(AP)), 0, 1e-9); near(`MP4 (A⁺A)ᵀ = A⁺A ${m}x${k}`, e(PA, M.T(PA)), 0, 1e-9);
}
{
  const Pt = M.lsPoints(D.ch4, D.ch4.mx, D.ch4.my), A = Pt.map(p => [1, p[0]]), y = Pt.map(p => p[1]), F = M.lineFit(Pt);
  const At = M.T(A); near('residual ⊥ column 1', M.dot(At[0], F.r), 0, 1e-10); near('residual ⊥ column 2', M.dot(At[1], F.r), 0, 1e-10);
  const fit = y.map((v, i) => v - F.r[i]); near('Pythagoras ‖b‖² = ‖p‖² + ‖r‖²', M.dot(y, y), M.dot(fit, fit) + F.rss, 1e-9);
  // leverage = diagonal of the hat matrix A(AᵀA)⁻¹Aᵀ
  const H = M.mul(A, M.pinv(A)); F.lev.forEach((h, i) => near('leverage ' + i, h, H[i][i], 1e-10)); near('leverages sum to 2', M.sum(F.lev), 2, 1e-10);
  // closed-form slope
  const mx = M.sum(Pt.map(p => p[0])) / 10, my = M.sum(y) / 10, b = M.sum(Pt.map(p => (p[0] - mx) * (p[1] - my))) / M.sum(Pt.map(p => (p[0] - mx) ** 2)); near('slope closed form', F.b, b, 1e-12);
}
ok('ch4 binds', B['ch4.b9'] === '0.497' && B['ch4.b'] === '0.279' && B['ch4.bm'] === '0.484' && B['ch4.lev'] === '0.35' && B['ch4.levm'] === '0.10');
ok('ch4 conditioning', B['ch4.cond'] === '402' && B['ch4.j1'] === '0.00' && B['ch4.j2'] === '2.00' && md.includes('解是 (1, 1)'));
{ const x = M.lstsq([[1, 1], [1, 1.01]], [2, 2.01]); near('exact (1,1)', x[0], 1, 1e-9); near('exact (1,1) y', x[1], 1, 1e-9); }
{ // ridge = (AᵀA + λI)⁻¹Aᵀb
  const A = [[1, 1], [1, 1.01]], b = [2, 2.02], lam = 0.01, G = M.mul(M.T(A), A); G[0][0] += lam; G[1][1] += lam; const x = M.solve(G, M.mv(M.T(A), b)), r = M.ridge(A, b, lam);
  near('ridge via SVD = normal form', Math.hypot(x[0] - r[0], x[1] - r[1]), 0, 1e-10);
}
// the minimum-norm property: an underdetermined system
{ const A = [[1, 1, 1]], x = M.lstsq(A, [3]); near('min-norm solution', Math.hypot(x[0] - 1, x[1] - 1, x[2] - 1), 0, 1e-12); }

/* ch5: ALS never increases the regularised objective; prose numbers; degrees of freedom */
{
  const o = D.ch5, c = M.completion(o, o.frac, o.k, o.lam);
  ok('ALS objective non-increasing', c.A.hist.every((v, i) => i === 0 || v <= c.A.hist[i - 1] + 1e-9));
  ok('ALS beats column means at 50 %', c.rmse < c.base && c.rmse < c.naive);
  ok('mask nested', (() => { const a = M.mask(o, 0.3), b = M.mask(o, 0.5); return a.every((r, i) => r.every((x, j) => !x || b[i][j])); })());
  ok('dof = k(m+n−k)', M.dof(20, 16, 2) === 68);
  // every observed count matches the fraction
  ok('observed count', c.obs === 160 && M.mask(o, 0.5).flat().filter(Boolean).length === 160);
  ok('ch5 binds', B['ch5.e50'] === '0.48' && B['ch5.b50'] === '0.95' && B['ch5.n50'] === '0.84' && B['ch5.e20'] === '1.01' && B['ch5.b20'] === '1.04' && B['ch5.obs20'] === '64');
  ok('20 % is below the dof', 64 < 68);
  // a noise-free table (3 + rank 2; after the observed mean is removed, rank ≤ 3) is recovered almost exactly
  const o0 = Object.assign({}, o, { noise: 0, iters: 300 }), c0 = M.completion(o0, 0.8, 3, 0.001);
  ok('noise-free completion near exact', c0.rmse < 0.05, c0.rmse);
}
ok('Netflix numbers', B['ch5.nfFill'] === '1.18%' && B['ch5.nfImp'] === '10.06%' && B['ch5.nfR'].zh === '1.00' && B['ch5.nfR'].en === '100' && B['ch5.nfU'].zh === '48' && B['ch5.nfU'].en === '480');

/* ch6: Marchenko–Pastur density integrates to 1, its mean is 1; spike formulae; simulation near theory */
for (const g of [0.25, 0.5]) {
  const [a, b] = M.mpEdges(g); let s = 0, m1 = 0; const N = 200000;
  for (let i = 0; i < N; i++) { const x = a + (b - a) * (i + 0.5) / N; s += M.mpDensity(x, g) * (b - a) / N; m1 += x * M.mpDensity(x, g) * (b - a) / N; }
  near('MP mass 1, γ=' + g, s, 1, 2e-3); near('MP mean 1, γ=' + g, m1, 1, 2e-3);
}
{ const g = 0.25, sp = M.spike(1.5, g); near('BBP location', sp.lam, 2.5 * (1 + 0.25 / 1.5), 1e-12); ok('below threshold hidden', !M.spike(0.5, g).seen && M.spike(0.51, g).seen); near('continuity at threshold', M.spike(0.5000001, g).lam, (1 + Math.sqrt(g)) ** 2, 1e-5); }
{ // pure noise: eigenvalue spread matches the band (finite-size tolerance), averaged over seeds
  let mx = 0, mn = 0; for (let s = 1; s <= 5; s++) { const r = M.spikedSample(400, 100, 0, s); mx += r.ev[0] / 5; mn += r.ev[r.ev.length - 1] / 5; }
  near('noise top ≈ (1+√γ)²', mx, 2.25, 0.15); near('noise bottom ≈ (1−√γ)²', mn, 0.25, 0.06);
  const r = M.spikedSample(D.ch6.n, D.ch6.p, D.ch6.th, D.ch6.seed), sp = M.spike(D.ch6.th, 0.25); near('spike top ≈ theory', r.top, sp.lam, 0.12); near('spike overlap ≈ theory', r.ov, sp.ov, 0.1);
  // largest singular value of an m × n noise matrix ≈ √m + √n
  const R = M.rng(8), Z = Array.from({ length: 300 }, () => Array.from({ length: 100 }, () => M.gauss(R))); near('noise σ_max ≈ √m + √n', M.svd(Z).s[0], M.noiseTop(300, 100, 1), 1);
}
ok('ch6 binds', B['ch6.lo1'] === '0.25' && B['ch6.hi1'] === '2.25' && B['ch6.loS'] === '0.086' && B['ch6.hiS'] === '2.91' && B['ch6.top'] === '2.90' && B['ch6.ov'] === '0.72' && B['ch6.olow'] === '0.04');
ok('ten times underestimated', 1 / M.mpEdges(0.5)[0] > 10 && md.includes('小十倍以上'));
near('Gavish–Donoho 4/√3', 4 / Math.sqrt(3), 2.309, 5e-4);

/* ch7: randomised SVD; HMT Theorem 10.5 on average; more passes never hurt much */
{
  for (const [k, p] of [[10, 5], [5, 3], [20, 4]]) {
    let acc = 0; for (let s = 1; s <= 40; s++) acc += M.rsvd(IMG, k, p, 0, s).proj * Math.sqrt(M.frob2(IMG)); acc /= 40;
    ok(`HMT bound k=${k} p=${p}`, acc <= M.hmtBound(S.s, k, p), `${acc} vs ${M.hmtBound(S.s, k, p)}`);
  }
  const opt = M.tailErr(S.s, 10), r0 = M.rsvd(IMG, 10, 5, 0, 2).err, r1 = M.rsvd(IMG, 10, 5, 1, 2).err, r2 = M.rsvd(IMG, 10, 5, 2, 2).err;
  ok('never below optimum', r0 >= opt - 1e-12 && r1 >= opt - 1e-12 && r2 >= opt - 1e-12); ok('power iteration helps', r1 < r0 && r2 <= r1 + 1e-4);
  ok('ch7 binds', B['ch7.r1'] === '1.005' && B['ch7.r0'] === '1.33');
}

/* worked examples written out in the text (2026-12-25): recomputed here, and the printed result must stand in both languages */
{
  const en = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8'), f = (x, d) => M.fmt(x, d);
  const both = (name, ...ss) => ss.forEach(s => ok(name + ' printed: ' + s, md.includes(s) && en.includes(s)));
  // ch1: A(1,1), A(−1,1), the two layers
  const s = M.svd2(3, 0, 4, 5), cell = (sg, u, v) => u.map(x => v.map(y => Math.round(sg * x * y * 1e9) / 1e9)), L1 = cell(s.s1, s.u1, s.v1), L2 = cell(s.s2, s.u2, s.v2);
  ok('A(1,1) = (3,9), A(−1,1) = (−3,1)', JSON.stringify([M.mv([[3, 0], [4, 5]], [1, 1]), M.mv([[3, 0], [4, 5]], [-1, 1])]) === '[[3,9],[-3,1]]');
  near('σ1 = √90/√2', s.s1, Math.sqrt(90) / Math.sqrt(2), 1e-12); near('σ2 = √10/√2', s.s2, Math.sqrt(10) / Math.sqrt(2), 1e-12);
  ok('layers of [[3,0],[4,5]]', JSON.stringify([L1, L2]) === '[[[1.5,1.5],[4.5,4.5]],[[1.5,-1.5],[-0.5,0.5]]]'); both('ch1', '[[1.5, 1.5], [4.5, 4.5]]', '[[1.5, −1.5], [−0.5, 0.5]]', '≈ ' + f(s.s1, 3), '≈ ' + f(s.s2, 3));
  // ch2: error of one layer, another rank-1 candidate, storage, effective rank
  near('dropping layer 2 costs 5', M.frob2(L2), 5, 1e-12); near('whole table 50', M.frob2([[3, 0], [4, 5]]), 50, 1e-12); both('ch2 relative error', f(100 * M.tailErr([s.s1, s.s2], 1), 1) + '%');
  ok('storage', M.storage(96, 64, 10) === 1610 && M.storage(96, 64, 38) === 6118 && M.storage(96, 64, 39) === 6279); both('storage', '1,610', '6,118', '6,279');
  const q = s.s1 / (s.s1 + s.s2), H = -(q * Math.log(q) + (1 - q) * Math.log(1 - q)); near('shares 0.75', q, 0.75, 1e-12); near('effective rank of the 2 × 2', M.effRank([s.s1, s.s2]), Math.exp(H), 1e-12); both('entropy', '= ' + f(H, 3), '≈ ' + f(Math.exp(H), 2), '= ' + f(Math.log(2), 3));
  // ch3: three points
  const X = [[1, 2], [-2, -1], [1, -1]], sv = M.svd(X).s; ok('XᵀX', JSON.stringify(M.mul(M.T(X), X)) === '[[6,3],[3,6]]'); near('σ1² = 9', sv[0] ** 2, 9, 1e-9); near('σ2² = 3', sv[1] ** 2, 3, 1e-9);
  const pc = M.pca2(X); near('λ1 = 4.5', pc.l1, 4.5, 1e-9); near('λ2 = 1.5', pc.l2, 1.5, 1e-9); near('share 75 %', pc.share, 0.75, 1e-9);
  // ch4: three points and a line; leverage; the pseudoinverse; the ill-conditioned pair; ridge factors
  const F = M.lineFit([[0, 1], [1, 1], [2, 4]]); near('a = 0.5', F.a, 0.5, 1e-9); near('b = 1.5', F.b, 1.5, 1e-9); near('RSS 1.5', F.rss, 1.5, 1e-9); both('ch4 line', 'y = 0.5 + 1.5x', '18 = 16.5 + 1.5');
  const xs = M.lsPoints(D.ch4, D.ch4.mx, D.ch4.my).map(p => p[0]), sq = xs.reduce((t, x) => t + (x - 5.5) ** 2, 0); near('82.5', sq, 82.5, 1e-9); near('leverage formula', 0.1 + 4.5 ** 2 / sq, M.lineFit(M.lsPoints(D.ch4, 10, 2)).lev[9], 1e-12); both('leverage', '0.245 = ' + f(0.1 + 4.5 ** 2 / sq, 3));
  const xh = M.lstsq([[3, 0], [4, 5]], [0, 10]); near('A⁺b = (0, 2)', Math.hypot(xh[0], xh[1] - 2), 0, 1e-9); both('u·b', f(30 / Math.sqrt(10), 3), f(10 / Math.sqrt(10), 3), f(30 / Math.sqrt(10) / s.s1, 3));
  const c = M.svd([[1, 1], [1, 1.01]]).s, rf = c.map(x => x / (x * x + 0.01)); both('ridge factors', f(1 / c[0], 3), f(1 / c[1], 1), f(c[1], 7)); ok('both ridge factors 0.498', f(rf[0], 3) === '0.498' && f(rf[1], 3) === '0.498');
  near('they agree because λ = σ1σ2', c[0] * c[1], 0.01, 1e-12); { const g = c.map(x => x / (x * x + 0.001)); both('λ = 0.001', f(g[0], 3), f(g[1], 2)); }
  { const z = M.svd2(1, 1, 1, 1.01), part = Math.abs(0.01 * z.u2[1]); near('part of the shift along u2', part, 0.00705, 5e-6); both('shift, jump, damped', f(part, 5), f(part / c[1], 2), f(part * rf[1], 4)); near('the jump is √2', part / c[1], Math.SQRT2, 1e-4); }
  // ch5: the λ example, degrees of freedom, growth of the threshold
  near('ridge user number', 0.15 / 1.01, 0.1485, 1e-4); ok('prediction 3.65', f(3.5 + 0.15 / 1.01, 2) === '3.65'); ok('72 − 4', 2 * 36 - 4 === M.dof(20, 16, 2)); ok('threshold grows about 21 times', Math.round(10 ** 1.2 * Math.log(1e4) / Math.log(1e3)) === 21); ok('λ = 1 in the model', D.ch5.lam === 1);
  // ch6: band for n = 640, density at 1, the spike, finance, threshold
  const e2 = M.mpEdges(80 / 640); both('band n = 640', f(e2[0], 2), f(e2[1], 2)); near('(√n + √p)²/n', (Math.sqrt(320) + Math.sqrt(80)) ** 2 / 320, 2.25, 1e-12); both('density at 1', '= ' + f(M.mpDensity(1, 0.25), 2));
  const sp = M.spike(1.5, 0.25); both('spike', '= ' + f(sp.lam, 2), '= ' + f(sp.ov, 2), f(Math.acos(Math.sqrt(sp.ov)) * 180 / Math.PI, 0) + '°'); both('finance', f(M.mpEdges(0.5)[0], 4), f(1 / M.mpEdges(0.5)[0], 1)); both('threshold', f(10 * 4 / Math.sqrt(3), 1)); near('noise top of 100 × 100', M.noiseTop(100, 100, 1), 20, 1e-12);
  // ch7: LoRA count
  ok('LoRA 1/256', 4096 * 4096 / (2 * 4096 * 8) === 256); both('LoRA', '16,777,216', '65,536');
}

/* every remaining prose number pinned to its value, and the literals in the prose that come from DEFAULTS */
{
  const want = { 'ch2.s1': '6,569', 'ch2.s10': '259', 'ch2.ns2': '1,266', 'ch2.nsl': '132', 'ch2.eff': '12.8', 'ch2.neff': '41.6', 'ch2.ne10': '39.5%', 'ch2.nk10': '48',
    'ch3.shs': '84.5%', 'ch4.cs1': '2.005', 'ch4.cs2': '0.0050', 'ch4.r1': '0.995', 'ch4.r2': '1.005', 'ch5.obs': '160', 'ch5.dof': '68', 'ch5.nfM': '17,770', 'ch5.nfWin': '0.8567',
    'ch5.nfCine': '0.9525', 'ch6.g1': '0.25', 'ch6.gS': '0.5', 'ch6.pred': '2.92', 'ch6.opred': '0.76', 'ch6.tlow': '2.33' };
  for (const [k, v] of Object.entries(want)) ok('pinned ' + k, B[k] === v, B[k]);
  ok('noise 48 of 64 = three quarters', 48 / 64 === 0.75 && md.includes('四分之三'));
  ok('40 points', D.ch3.n === 40 && md.includes('40 个点')); ok('20 × 16 table', D.ch5.m === 20 && D.ch5.n === 16 && md.includes('20 × 16'));
  ok('noise sd 0.25', D.ch5.noise === 0.25 && md.includes('标准差 0.25')); ok('80 columns', D.ch6.p === 80 && md.includes('n × 80'));
  ok('θ = 1.5, n = 320 defaults', D.ch6.th === 1.5 && D.ch6.n === 320 && md.includes('默认 θ = 1.5、n = 320'));
  ok('ch7 defaults k=10 p=5 q=1', D.ch7.k === 10 && D.ch7.p === 5 && D.ch7.q === 1 && md.includes('默认 k = 10、p = 5、q = 1'));
  ok('ch4 default point (10, 2)', D.ch4.mx === 10 && D.ch4.my === 2 && md.includes('默认金点在 (10, 2)'));
  const o = D.ch5, e = [2, 3, 4].map(k => M.completion(o, o.frac, k, o.lam).rmse);
  ok('at the default fraction, ranks 3 and 4 fit worse than 2', e[1] > e[0] && e[2] > e[0] && md.includes('默认的比例下，秩取 3、4 时误差不降反升'), e.join(' '));
  // lab partial defaults match DEFAULTS (the sliders start where the prose says)
  const part = f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8'), v = (html, id) => +(html.match(new RegExp('id="' + id + '"[^>]*value="([^"]+)"')) || [])[1];
  const p1 = part('ch1-model.html'), p2 = part('ch2-model.html'), p4 = part('ch4-model.html'), p5 = part('ch5-model.html'), p6 = part('ch6-model.html'), p7 = part('ch7-model.html');
  ok('partial ch1 = DEFAULTS', v(p1, 'c1A') === D.ch1.a && v(p1, 'c1B') === D.ch1.b && v(p1, 'c1C') === D.ch1.c && v(p1, 'c1D') === D.ch1.d);
  ok('partial ch2 = DEFAULTS', v(p2, 'c2K') === D.ch2.k); ok('partial ch4 = DEFAULTS', v(p4, 'c4X') === D.ch4.mx && v(p4, 'c4Y') === D.ch4.my);
  ok('partial ch5 = DEFAULTS', v(p5, 'c5F') === D.ch5.frac && /name="c5K" value="2" checked/.test(p5)); ok('partial ch6 = DEFAULTS', v(p6, 'c6T') === D.ch6.th && /name="c6N" value="320" checked/.test(p6));
  ok('partial ch7 = DEFAULTS', v(p7, 'c7K') === D.ch7.k && v(p7, 'c7P') === D.ch7.p && /name="c7Q" value="1" checked/.test(p7));
}

/* page hygiene: no CJK in code; every must-link of the brief is present in the Chinese text */
for (const f of ['models.js', 'app.js', 'bindings.cjs']) ok('no CJK in ' + f, !/[㐀-鿿]/.test(fs.readFileSync(path.join(DIR, f), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')));
for (const f of fs.readdirSync(path.join(DIR, 'figures'))) ok('no CJK in figures/' + f, !/[㐀-鿿]/.test(fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')));
const MUST = ['linear-transform#step0', 'linear-transform#step2', 'eigenvectors#step1', 'regression-correlation#step1', 'what-standard-deviation-means#ch4', 'central-limit-theorem#step1',
  'embeddings#step0', 'how-a-chatbot-writes#ch4', 'what-a-frontier-model-takes#ch7', 'how-hybrid-attention-remembers#ch3', 'how-hybrid-attention-remembers#ch2', 'what-the-yield-curve-says#ch8',
  'what-a-stock-is-worth#ch7', 'diversification#step1', 'how-much-risk-is-worth-taking#ch6', 'how-much-risk-is-worth-taking#ch2', 'pagerank#step2', 'inside-a-phone#compress',
  'how-pixels-reach-a-screen#ch7', 'kalman#step2', 'kalman#step5', 'what-a-frontier-model-takes#ch9', 'pythagoras#step1'];
for (const m of MUST) ok('must-link ' + m, md.includes('[[' + m));
// every {=binding} in the prose exists and every binding is used
const used = new Set((md.match(/\{=([\w.]+)\}/g) || []).map(s => s.slice(2, -1)));
for (const u of used) ok('binding exists ' + u, B[u] != null); for (const k of Object.keys(B)) ok('binding used ' + k, used.has(k));

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
