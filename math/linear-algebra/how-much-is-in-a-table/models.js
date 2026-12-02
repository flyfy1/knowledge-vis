/* How much is really in a big table: pure models (UMD: page and node).
   Matrices are arrays of rows (plain arrays of numbers). Sources for each model: Beltrami (1873) / Jordan (1874)
   and Golub–Kahan (1965) for the SVD, computed here by one-sided Jacobi rotations (Hestenes 1958; Demmel–Veselić
   1992); Eckart–Young (1936) best low-rank approximation; Pearson (1901) / Hotelling (1933) principal components;
   Legendre (1805) / Gauss (1809) least squares, Moore (1920) / Penrose (1955) pseudoinverse; Koren–Bell–Volinsky
   (2009) alternating least squares; Marchenko–Pastur (1967) bulk, Baik–Ben Arous–Péché (2005) and Paul (2007) for
   the spiked covariance model; Halko–Martinsson–Tropp (2011) randomised SVD; Roy–Vetterli (2007) effective rank.
   The picture is Leonardo da Vinci's Mona Lisa (public domain; Wikimedia Commons, C2RMF retouched file), shrunk to
   96 × 64 grey levels: a 96-row, 64-column table of numbers from 0 to 255. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.TableModels = M;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const sqrt = Math.sqrt, abs = Math.abs, ln = Math.log, exp = Math.exp;

  /* ───── helpers ───── */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(R) { let u = 0, v = 0; while (u === 0) u = R(); while (v === 0) v = R(); return sqrt(-2 * ln(u)) * Math.cos(2 * Math.PI * v); }
  function fmt(x, d) {
    if (!isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '—';
    d = d == null ? 0 : d; let s = abs(x).toFixed(d);
    if (+s === 0) return s;
    const [i, f] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
    return (x < 0 ? '−' : '') + s;
  }
  const sum = a => a.reduce((s, x) => s + x, 0);
  const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
  const norm = a => sqrt(dot(a, a));
  const zeros = (m, n) => Array.from({ length: m }, () => new Array(n).fill(0));
  const eye = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  const T = A => A[0].map((_, j) => A.map(r => r[j]));
  function mul(A, B) {
    const m = A.length, k = B.length, n = B[0].length, C = zeros(m, n);
    for (let i = 0; i < m; i++) for (let p = 0; p < k; p++) { const a = A[i][p]; if (a === 0) continue; const Bp = B[p], Ci = C[i]; for (let j = 0; j < n; j++) Ci[j] += a * Bp[j]; }
    return C;
  }
  const mv = (A, x) => A.map(r => dot(r, x));
  const frob2 = A => { let s = 0; for (const r of A) for (const x of r) s += x * x; return s; };
  const sub = (A, B) => A.map((r, i) => r.map((x, j) => x - B[i][j]));
  function median(a) { const s = a.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  // solve a small symmetric positive-definite system by Gaussian elimination with partial pivoting
  function solve(A, b) {
    const n = b.length, M = A.map((r, i) => r.concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (abs(M[r][c]) > abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      const d = M[c][c] || 1e-300;
      for (let r = c + 1; r < n; r++) { const f = M[r][c] / d; if (f) for (let j = c; j <= n; j++) M[r][j] -= f * M[c][j]; }
    }
    const x = new Array(n).fill(0);
    for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let j = r + 1; j < n; j++) s -= M[r][j] * x[j]; x[r] = s / (M[r][r] || 1e-300); }
    return x;
  }

  /* ───── SVD by one-sided Jacobi (Hestenes): rotate pairs of columns until they are orthogonal ─────
     A (m × n) = U Σ Vᵀ, U m × r, Σ = diag(s) descending, V n × r, r = min(m, n). Works for any shape. */
  function svd(A) {
    const m = A.length, n = A[0].length;
    if (m < n) { const r = svd(T(A)); return { U: r.V, s: r.s, V: r.U, sweeps: r.sweeps }; }
    const cols = Array.from({ length: n }, (_, j) => Float64Array.from(A, r => r[j]));
    const Vc = Array.from({ length: n }, (_, j) => { const v = new Float64Array(n); v[j] = 1; return v; });
    let sweeps = 0;
    for (; sweeps < 60; sweeps++) {
      let rot = 0;
      for (let i = 0; i < n - 1; i++) for (let j = i + 1; j < n; j++) {
        const ai = cols[i], aj = cols[j]; let al = 0, be = 0, ga = 0;
        for (let k = 0; k < m; k++) { al += ai[k] * ai[k]; be += aj[k] * aj[k]; ga += ai[k] * aj[k]; }
        if (ga === 0 || abs(ga) <= 1e-15 * sqrt(al * be)) continue;
        rot++;
        const ze = (be - al) / (2 * ga), t = (ze >= 0 ? 1 : -1) / (abs(ze) + sqrt(1 + ze * ze)), c = 1 / sqrt(1 + t * t), s = c * t;
        for (let k = 0; k < m; k++) { const x = ai[k], y = aj[k]; ai[k] = c * x - s * y; aj[k] = s * x + c * y; }
        const vi = Vc[i], vj = Vc[j];
        for (let k = 0; k < n; k++) { const x = vi[k], y = vj[k]; vi[k] = c * x - s * y; vj[k] = s * x + c * y; }
      }
      if (!rot) break;
    }
    const sv = cols.map(c => sqrt(c.reduce((a, x) => a + x * x, 0)));
    const ord = sv.map((_, i) => i).sort((a, b) => sv[b] - sv[a]);
    const s = ord.map(i => sv[i]);
    const U = zeros(m, n), V = zeros(n, n);
    ord.forEach((i, c) => {
      const nr = sv[i];
      for (let k = 0; k < m; k++) U[k][c] = nr > 1e-300 ? cols[i][k] / nr : 0;
      for (let k = 0; k < n; k++) V[k][c] = Vc[i][k];
    });
    // a zero singular value leaves a zero column in U; complete it to an orthonormal set (Gram–Schmidt on e_k)
    for (let c = 0; c < n; c++) if (s[c] <= 1e-12 * (s[0] || 1)) {
      for (let e = 0; e < m; e++) {
        const v = new Array(m).fill(0); v[e] = 1;
        for (let d = 0; d < n; d++) if (d !== c && (s[d] > 1e-12 * (s[0] || 1) || d < c)) { const p = U.reduce((a, r, k) => a + r[d] * v[k], 0); for (let k = 0; k < m; k++) v[k] -= p * U[k][d]; }
        const nv = norm(v); if (nv > 1e-6) { for (let k = 0; k < m; k++) U[k][c] = v[k] / nv; break; }
      }
    }
    return { U, s, V, sweeps };
  }
  // rebuild Σ_{i<k} σᵢ uᵢ vᵢᵀ
  function lowRank(S, k) {
    const m = S.U.length, n = S.V.length, B = zeros(m, n);
    for (let c = 0; c < k; c++) { const sc = S.s[c]; for (let i = 0; i < m; i++) { const a = sc * S.U[i][c]; if (!a) continue; const Bi = B[i]; for (let j = 0; j < n; j++) Bi[j] += a * S.V[j][c]; } }
    return B;
  }
  // relative Frobenius error of the best rank-k approximation: √(Σ_{i>k} σᵢ² / Σ σᵢ²) (Eckart–Young)
  function tailErr(s, k) { const all = sum(s.map(x => x * x)); return sqrt(sum(s.slice(k).map(x => x * x)) / all); }
  // smallest k whose relative error is at most e
  function kFor(s, e) { for (let k = 0; k <= s.length; k++) if (tailErr(s, k) <= e) return k; return s.length; }
  // effective rank (Roy & Vetterli 2007): exp of the entropy of σᵢ / Σσ
  function effRank(s) { const t = sum(s); let H = 0; for (const x of s) { const p = x / t; if (p > 0) H -= p * ln(p); } return exp(H); }
  const storage = (m, n, k) => k * (m + n + 1);

  /* ───── ch1: a 2 × 2 matrix ───── */
  function svd2(a, b, c, d) {
    const r = svd([[a, b], [c, d]]), det = a * d - b * c;
    const ang = v => Math.atan2(v[1], v[0]) * 180 / Math.PI;
    const u1 = [r.U[0][0], r.U[1][0]], v1 = [r.V[0][0], r.V[1][0]];
    let u2 = [r.U[0][1], r.U[1][1]], v2 = [r.V[0][1], r.V[1][1]];
    // σ₂u₂v₂ᵀ is unchanged when u₂ and v₂ both flip: choose the signs so that V is a pure rotation; any reflection is then in U
    if (v1[0] * v2[1] - v1[1] * v2[0] < 0) { u2 = u2.map(x => -x); v2 = v2.map(x => -x); }
    const detU = u1[0] * u2[1] - u1[1] * u2[0], detV = v1[0] * v2[1] - v1[1] * v2[0];
    return { s1: r.s[0], s2: r.s[1], det, u1, u2, v1, v2, detU, detV, angU: ang(u1), angV: ang(v1), reflect: det < 0, cond: r.s[1] > 0 ? r.s[0] / r.s[1] : Infinity };
  }
  // closed form: σ² are the eigenvalues of AᵀA
  function svd2Closed(a, b, c, d) {
    const p = a * a + c * c, q = a * b + c * d, r = b * b + d * d, tr = p + r, dt = p * r - q * q, disc = sqrt(Math.max(0, tr * tr / 4 - dt));
    return [sqrt(tr / 2 + disc), sqrt(Math.max(0, tr / 2 - disc))];
  }

  /* ───── ch2 / ch7: the picture ───── */
  const IMG_W = 64, IMG_H = 96;
  const IMG_B64 = 'Y2BcWlxeWl1aWV5eWVpUVlRVWVlZX19WXWRkZmZkYWVkX1tbW1lUWV1YVlVUU1FPU1NQVFVSU1RSU1RQTk5SU25sbGtra25wa2xpa21wbWpoZWZnbWhnaGZrbWxram5ubmtoaW5saWhoZWNjY2RgYWFgX2NkZGdnZWZramZna2p5c3Nybm9ycW1qbXBydnFucGtrbGxsbm9ubW1wbm1uc3Vyb29vb2xubWxua2hoamttbGtsampvb3Bwc3N0d3pyd3d0dG5vcG9wb3F1c25tb29pa21sbHJwcXBucHBwcHJycXFxcXFycnFxcWxsbHBvcW5vbm1rc3JydHd1dXl2b3d7d3l1d3VzcG1wc3Nwc25tbG1ub3BycnNxcnV1c3J1dXRzdHNzdHd3d3d0dXJzcnNydHNzdXt4eHl7e3t8dm90fXt5eH16dXZ5eXh2d3h0cm9xcnJ1dXh1c3N5enl5fHp6dHN1dHd4eHp5end2dnZ4eXd2d3yAfnt5e39/gn53dX59enx8ent+gICBfnl3d3l3d3d1eHh+end2en1+gYCFg3x7d3Z4eXyBgH16eHt8e3t7e32BgH9+fn59f4OBf3mDfnt5en98gIKAf4KEgoB9fX18e3+BgH16e399gIKBhoaDf317fH6Dg4F/fHt+fnx9f35/goGAgoKAgIOFhIJ/iIB8fX+DgoSDgIGChISFgoKCgn+CgoKBf4GDh4d+eXl9goKAfH6BgoODgXx8fX19fX+BgISCg4aGgoOGiYuFgYuChYiLhoSFhYGCgYODhYeKhICBg4SEhoSNf2ZQQz48PUFQZIGCgIOFhoJ8fXyAgICCgoOGh4eMiYaChouNh3+KhoaLjIODh4iFhYSFh42OjIuJiYmJiYyKcERFRTcyLiglKy06bIOFh4aCgICAgoSEiIWFioiMkIyKiIiNkYqAjYiFh4eGiIyMh4mKio2PjYyLjpCPjY6LbEZJV1NFQDguJR4kIB9diomKh4eBgYWJiY6NiYyNjY6Mi42MjpKKfoqJi4mLjo+RkI6OjpGRkZCNjZGRkZCWa0ROWGdbT0U5NCsgGhoYFF+PkI2Hg4WFiIuPjpCUkJCNjoyQjI6Ti3yHjZWVlJSWkZKRkY+TlJeTkI+Tk5aYgEhffpSakYJ1VjwuJh4XGRMXd4+NjY2MiouOkJKWlpGUj5CNj4+Rl4x9h4qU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';
  function b64bytes(s) {
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', out = [];
    let buf = 0, bits = 0;
    for (const ch of s) { const v = A.indexOf(ch); if (v < 0) continue; buf = (buf << 6) | v; bits += 6; if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 255); } }
    return out;
  }
  let imgCache = null;
  function image() { // 96 × 64, grey levels 0–255 as numbers
    if (!imgCache) { const b = b64bytes(IMG_B64); imgCache = Array.from({ length: IMG_H }, (_, i) => b.slice(i * IMG_W, (i + 1) * IMG_W)); }
    return imgCache.map(r => r.slice());
  }
  function noiseImage(seed) { const R = rng(seed); return Array.from({ length: IMG_H }, () => Array.from({ length: IMG_W }, () => Math.floor(R() * 256))); }
  const svdCache = {};
  function imageSVD(which, seed) { const key = which + ':' + (seed || 0); if (!svdCache[key]) svdCache[key] = svd(which === 'noise' ? noiseImage(seed || 1) : image()); return svdCache[key]; }

  /* ───── ch3: PCA of a 2-D point cloud ───── */
  function cloud(o) {
    const R = rng(o.seed), th = o.ang * Math.PI / 180, c = Math.cos(th), s = Math.sin(th), P = [];
    for (let i = 0; i < o.n; i++) { const a = gauss(R) * o.s1, b = gauss(R) * o.s2; P.push([o.cx + c * a - s * b, o.cy + s * a + c * b]); }
    return P;
  }
  function pca2(P) {
    const n = P.length, mx = sum(P.map(p => p[0])) / n, my = sum(P.map(p => p[1])) / n;
    let sxx = 0, syy = 0, sxy = 0;
    for (const [x, y] of P) { sxx += (x - mx) ** 2; syy += (y - my) ** 2; sxy += (x - mx) * (y - my); }
    sxx /= n - 1; syy /= n - 1; sxy /= n - 1;
    const tr = sxx + syy, disc = sqrt(((sxx - syy) / 2) ** 2 + sxy * sxy), l1 = tr / 2 + disc, l2 = tr / 2 - disc;
    let th = 0.5 * Math.atan2(2 * sxy, sxx - syy); // direction of the larger eigenvalue
    return { mx, my, sxx, syy, sxy, l1, l2, share: l1 / tr, ang: th * 180 / Math.PI, dir: [Math.cos(th), Math.sin(th)] };
  }
  // variance of the cloud's projection on the direction at angle deg: vᵀΣv
  function projVar(P, deg) { const q = pca2(P), t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return c * c * q.sxx + 2 * c * s * q.sxy + s * s * q.syy; }
  // the same cloud in other units: 'x10' multiplies the first column by 10, 'std' standardises both columns
  function unitPts(P, mode) {
    if (mode === 'x10') return P.map(p => [p[0] * 10, p[1]]);
    if (mode === 'std') { const q = pca2(P), a = sqrt(q.sxx), b = sqrt(q.syy); return P.map(p => [(p[0] - q.mx) / a, (p[1] - q.my) / b]); }
    return P.map(p => p.slice());
  }
  const angDiff =(a, b) => { let d = ((a - b) % 180 + 180) % 180; return d > 90 ? 180 - d : d; }; // between two lines

  /* ───── ch4: least squares as projection; the pseudoinverse ───── */
  function pinv(A, tol) {
    const S = svd(A), r = S.s.length, tl = tol == null ? 1e-12 * S.s[0] * Math.max(A.length, A[0].length) : tol;
    const m = A.length, n = A[0].length, P = zeros(n, m);
    for (let c = 0; c < r; c++) { if (S.s[c] <= tl) continue; const iv = 1 / S.s[c]; for (let i = 0; i < n; i++) { const a = S.V[i][c] * iv; for (let j = 0; j < m; j++) P[i][j] += a * S.U[j][c]; } }
    return P;
  }
  const lstsq = (A, b) => mv(pinv(A), b);
  function lineFit(P) {
    const A = P.map(p => [1, p[0]]), y = P.map(p => p[1]), x = lstsq(A, y), fit = mv(A, x), r = y.map((v, i) => v - fit[i]);
    const n = P.length, mx = sum(P.map(p => p[0])) / n, sxx = sum(P.map(p => (p[0] - mx) ** 2));
    return { a: x[0], b: x[1], r, rss: dot(r, r), lev: P.map(p => 1 / n + (p[0] - mx) ** 2 / sxx) };
  }
  function lsPoints(o, mx, my) { const P = o.base.map(p => p.slice()); P.push([mx, my]); return P; }
  // ridge: x = Σ σ/(σ² + λ) (uᵀb) v
  function ridge(A, b, lam) {
    const S = svd(A), n = A[0].length, x = new Array(n).fill(0);
    S.s.forEach((s, c) => { const ub = S.U.reduce((a, r, k) => a + r[c] * b[k], 0), f = s / (s * s + lam); for (let i = 0; i < n; i++) x[i] += f * ub * S.V[i][c]; });
    return x;
  }

  /* ───── ch5: completing a ratings table by alternating least squares ───── */
  function ratings(o) {
    const R = rng(o.seed), U = Array.from({ length: o.m }, () => Array.from({ length: o.r }, () => gauss(R))), V = Array.from({ length: o.n }, () => Array.from({ length: o.r }, () => gauss(R)));
    const truth = U.map(u => V.map(v => 3 + o.scale * dot(u, v)));
    const full = truth.map(r => r.map(x => x + o.noise * gauss(R)));
    return { truth, full };
  }
  // observed mask: a fixed random order of the cells, so a larger fraction keeps every cell a smaller one had
  function mask(o, frac) {
    const R = rng(o.seed * 7 + 1), cells = [];
    for (let i = 0; i < o.m; i++) for (let j = 0; j < o.n; j++) cells.push([i, j, R()]);
    cells.sort((a, b) => a[2] - b[2]);
    const k = Math.round(frac * o.m * o.n), Mk = zeros(o.m, o.n);
    for (let t = 0; t < k; t++) Mk[cells[t][0]][cells[t][1]] = 1;
    return Mk;
  }
  function als(Rt, Mk, k, lam, iters, seed) {
    const m = Rt.length, n = Rt[0].length, R = rng(seed);
    let cnt = 0, tot = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (Mk[i][j]) { cnt++; tot += Rt[i][j]; }
    const mu = cnt ? tot / cnt : 3;
    const U = Array.from({ length: m }, () => Array.from({ length: k }, () => 0.1 * gauss(R))), V = Array.from({ length: n }, () => Array.from({ length: k }, () => 0.1 * gauss(R)));
    const obj = () => { let s = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (Mk[i][j]) s += (Rt[i][j] - mu - dot(U[i], V[j])) ** 2; return s + lam * (frob2(U) + frob2(V)); };
    const hist = [obj()];
    const step = (X, Y, rowsObs) => {
      for (let i = 0; i < X.length; i++) {
        const G = zeros(k, k), h = new Array(k).fill(0);
        for (const [j, val] of rowsObs(i)) { const y = Y[j]; for (let a = 0; a < k; a++) { h[a] += y[a] * (val - mu); for (let b = 0; b < k; b++) G[a][b] += y[a] * y[b]; } }
        for (let a = 0; a < k; a++) G[a][a] += lam;
        X[i] = solve(G, h);
      }
    };
    for (let it = 0; it < iters; it++) {
      step(U, V, i => { const o = []; for (let j = 0; j < n; j++) if (Mk[i][j]) o.push([j, Rt[i][j]]); return o; });
      step(V, U, j => { const o = []; for (let i = 0; i < m; i++) if (Mk[i][j]) o.push([i, Rt[i][j]]); return o; });
      hist.push(obj());
    }
    const pred = U.map(u => V.map(v => mu + dot(u, v)));
    return { U, V, mu, pred, hist };
  }
  function rmseHidden(pred, full, Mk) { let s = 0, c = 0; for (let i = 0; i < full.length; i++) for (let j = 0; j < full[0].length; j++) if (!Mk[i][j]) { s += (pred[i][j] - full[i][j]) ** 2; c++; } return c ? sqrt(s / c) : 0; }
  function colMeanPred(Rt, Mk) {
    const m = Rt.length, n = Rt[0].length; let tot = 0, cnt = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (Mk[i][j]) { tot += Rt[i][j]; cnt++; }
    const g = cnt ? tot / cnt : 3, cm = [];
    for (let j = 0; j < n; j++) { let s = 0, c = 0; for (let i = 0; i < m; i++) if (Mk[i][j]) { s += Rt[i][j]; c++; } cm.push(c ? s / c : g); }
    return Rt.map(() => cm.slice());
  }
  // the naive alternative: fill the blanks with the column means, then keep the top k of an ordinary SVD
  function fillSVD(Rt, Mk, k) { const cm = colMeanPred(Rt, Mk), F = Rt.map((r, i) => r.map((x, j) => (Mk[i][j] ? x : cm[i][j]))); return lowRank(svd(F), k); }
  const dof = (m, n, r) => r * (m + n - r);
  function completion(o, frac, k, lam) {
    const d = ratings(o), Mk = mask(o, frac), A = als(d.full, Mk, k, lam, o.iters, o.seed + 11);
    return { d, Mk, A, rmse: rmseHidden(A.pred, d.full, Mk), base: rmseHidden(colMeanPred(d.full, Mk), d.full, Mk), naive: rmseHidden(fillSVD(d.full, Mk, k), d.full, Mk), floor: o.noise, obs: Math.round(frac * o.m * o.n) };
  }

  /* ───── ch6: noise has singular values too (Marchenko–Pastur; the spiked model) ─────
     Data X is n × p, rows i.i.d. N(0, I + θ·e₁e₁ᵀ); sample covariance S = XᵀX / n; aspect ratio γ = p / n ≤ 1. */
  const mpEdges = (g, s2) => { s2 = s2 == null ? 1 : s2; return [s2 * (1 - sqrt(g)) ** 2, s2 * (1 + sqrt(g)) ** 2]; };
  function mpDensity(x, g) { const [a, b] = mpEdges(g); if (x <= a || x >= b) return 0; return sqrt((b - x) * (x - a)) / (2 * Math.PI * g * x); }
  // where the top sample eigenvalue sits, and how much of the planted direction its eigenvector catches (squared cosine)
  function spike(th, g) {
    if (th <= sqrt(g)) return { lam: (1 + sqrt(g)) ** 2, ov: 0, seen: false };
    return { lam: (1 + th) * (1 + g / th), ov: (1 - g / (th * th)) / (1 + g / th), seen: true };
  }
  function spikedSample(n, p, th, seed) {
    const R = rng(seed), X = zeros(n, p), a = sqrt(1 + th);
    for (let i = 0; i < n; i++) { for (let j = 0; j < p; j++) X[i][j] = gauss(R); X[i][0] *= a; }
    const S = svd(X), ev = S.s.map(s => s * s / n);
    return { ev, top: ev[0], ov: S.V[0][0] ** 2, edge: mpEdges(p / n)[1] };
  }
  // pure noise: the largest singular value of an m × n matrix of i.i.d. N(0, σ²) entries is about σ(√m + √n)
  const noiseTop = (m, n, s) => s * (sqrt(m) + sqrt(n));

  /* ───── ch7: randomised SVD (Halko, Martinsson & Tropp 2011, Algorithms 4.1/4.3 + 5.1) ───── */
  function orth(Y) { // modified Gram–Schmidt on the columns of Y (m × l), twice for stability; returns columns as rows-of-m
    const m = Y.length, l = Y[0].length, Q = [];
    for (let c = 0; c < l; c++) {
      let v = Y.map(r => r[c]);
      for (let pass = 0; pass < 2; pass++) for (const q of Q) { const p = dot(q, v); for (let k = 0; k < m; k++) v[k] -= p * q[k]; }
      const nv = norm(v); if (nv > 1e-10) Q.push(v.map(x => x / nv));
    }
    return T(Q); // m × l'
  }
  function rsvd(A, k, p, q, seed) {
    const n = A[0].length, R = rng(seed), l = Math.min(k + p, n);
    const Om = Array.from({ length: n }, () => Array.from({ length: l }, () => gauss(R)));
    const At = T(A);
    let Q = orth(mul(A, Om));
    for (let i = 0; i < q; i++) { const W = orth(mul(At, Q)); Q = orth(mul(A, W)); }
    const B = mul(T(Q), A), S = svd(B), Uk = mul(Q, S.U);
    const out = { U: Uk, s: S.s, V: S.V };
    const Ak = lowRank(out, k), err = sqrt(frob2(sub(A, Ak)) / frob2(A));
    const proj = sqrt(frob2(sub(A, mul(Q, B))) / frob2(A)); // error of the rank-l range Q before truncation
    return { s: S.s.slice(0, k), err, proj, l: Q[0].length };
  }
  // HMT 2011 Theorem 10.5: E‖A − QQᵀA‖_F ≤ (1 + k/(p − 1))^½ (Σ_{j>k} σⱼ²)^½, p ≥ 2
  const hmtBound = (s, k, p) => sqrt(1 + k / (p - 1)) * sqrt(sum(s.slice(k).map(x => x * x)));
  // matrix-vector work: exact needs the whole SVD; the randomised one touches A about 2(q + 1) times with l vectors
  const rsvdPasses = q => 2 * q + 2;

  /* ───── defaults: one source for app.js and bindings.cjs ───── */
  const DEFAULTS = {
    ch1: { a: 3, b: 0, c: 4, d: 5 },
    ch2: { k: 10, noiseSeed: 1 },
    ch3: { n: 40, seed: 11, ang: 30, s1: 1.5, s2: 0.45, cx: 0, cy: 0, trial: 120 },
    ch4: { base: [[1, 1.6], [2, 1.8], [3, 2.7], [4, 2.9], [5, 3.6], [6, 3.9], [7, 4.4], [8, 5.2], [9, 5.4]], mx: 10, my: 2, near: [10, 6] },
    ch5: { m: 20, n: 16, r: 2, seed: 5, scale: 0.8, noise: 0.25, frac: 0.5, k: 2, lam: 1, iters: 60 },
    ch6: { p: 80, n: 320, th: 1.5, seed: 3, nAlt: 160 },
    ch7: { k: 10, p: 5, q: 1, seed: 2 }
  };

  return { rng, gauss, fmt, sum, dot, norm, zeros, eye, T, mul, mv, frob2, sub, median, solve,
    svd, lowRank, tailErr, kFor, effRank, storage, svd2, svd2Closed,
    IMG_W, IMG_H, image, noiseImage, imageSVD,
    cloud, pca2, projVar, unitPts, angDiff,
    pinv, lstsq, lineFit, lsPoints, ridge,
    ratings, mask, als, rmseHidden, colMeanPred, fillSVD, dof, completion,
    mpEdges, mpDensity, spike, spikedSample, noiseTop,
    orth, rsvd, hmtBound, rsvdPasses, DEFAULTS };
}));
