/* How buildings survive earthquakes: the page's models. SI units; accelerations in m/s², shares of weight in g. Sources are in BRIEF.md.
   Every "building" here is a few masses on springs. None of these models can judge a real building.
   - ch2  one mass on a spring, shaken by a recorded ground motion: exact step for a push that runs straight between samples.
   - ch3  response spectrum: the greatest response of such a mass for every natural period.
   - ch4  the same mass on a spring that yields (elastic–perfectly plastic): how far it goes and what is left.
   - ch5  three floors, one storey weaker: storey springs that yield.
   - ch8  a building on soft bearings: two masses; and the steady share of a push that gets through.
   - ch9  a tuned mass damper (Den Hartog's tuning, as on the bridge page) in a long wind and in a recorded earthquake.
   UMD: window.QuakeModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./records.js'));
  else root.QuakeModels = factory(root.QuakeRecords);
})(typeof self !== 'undefined' ? self : this, function (R) {
  'use strict';
  const G = 9.80665, PI2 = 2 * Math.PI;
  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    s = p.join('.');
    return (x < 0 && Number(Math.abs(x).toFixed(d)) !== 0 ? '−' : '') + s;
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const peak = a => { let m = 0; for (let i = 0; i < a.length; i++) { const v = Math.abs(a[i]); if (v > m) m = v; } return m; };
  const rms = a => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s / a.length); };

  /* ───────── the two records ───────── */
  const DT = R.dt, ground = {};
  for (const k of ['ktp', 'tvu']) ground[k] = Float64Array.from(R[k], v => v * R.unit);

  /* ───────── ch2: one mass, exact for a push that is straight between samples ─────────
     u'' + 2ζω u' + ω² u = −a(t). Over one step the push is p0 + s·t; the answer is a straight line plus a dying swing. */
  function linear(a, dt, T, z, sub) {
    const n = sub || 1, h = dt / n, w = PI2 / T, wd = w * Math.sqrt(1 - z * z), e = Math.exp(-z * w * h), S = Math.sin(wd * h), C = Math.cos(wd * h);
    const u = new Float64Array(a.length), acc = new Float64Array(a.length); let x = 0, v = 0;
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < n; j++) {
        const p0 = -(a[i] + (a[i + 1] - a[i]) * j / n), s = -(a[i + 1] - a[i]) / dt;
        const B = s / (w * w), A = p0 / (w * w) - 2 * z * s / (w * w * w); // particular part A + B·t
        const c1 = x - A, c2 = (v - B + z * w * c1) / wd;
        x = A + B * h + e * (c1 * C + c2 * S);
        v = B + e * (-z * w * (c1 * C + c2 * S) + wd * (c2 * C - c1 * S));
      }
      u[i + 1] = x; acc[i + 1] = -(2 * z * w * v + w * w * x); // acceleration of the mass itself, ground included
    }
    return { u, acc };
  }
  /* closed form for a sine push started from rest: ground acceleration A·sin(Ωt) */
  function sineClosed(t, A, Om, T, z) {
    const w = PI2 / T, wd = w * Math.sqrt(1 - z * z), d = Math.pow(w * w - Om * Om, 2) + Math.pow(2 * z * w * Om, 2);
    const s = -A * (w * w - Om * Om) / d, c = A * 2 * z * w * Om / d, c1 = -c, c2 = (z * w * c1 - s * Om) / wd;
    return s * Math.sin(Om * t) + c * Math.cos(Om * t) + Math.exp(-z * w * t) * (c1 * Math.cos(wd * t) + c2 * Math.sin(wd * t));
  }

  /* ───────── ch3: response spectrum ───────── */
  const DAMP = 0.05;
  function spectrum(site, T, z) {
    const a = typeof site === 'string' ? ground[site] : site, w = PI2 / T, D = peak(linear(a, DT, T, z == null ? DAMP : z, T < 0.4 ? 2 : 1).u);
    return { D, V: D * w, A: D * w * w / G }; // greatest travel (m), pseudo-velocity (m/s), spring force ÷ weight
  }
  const PER = []; for (let i = 0; i <= 120; i++) PER.push(0.2 * Math.pow(40, i / 120)); // 0.2 … 8 s
  const curves = {};
  function curve(site) { if (!curves[site]) curves[site] = PER.map(T => spectrum(site, T)); return curves[site]; }
  const STOREY = 0.1; // the rough rule: 0.1 s of period per storey

  /* ───────── masses joined by springs, average-acceleration steps with correction inside each step ─────────
     each storey i: stiffness k[i], damping c[i], yield force fy[i] (Infinity: never yields), between mass i − 1 (ground below 0) and i */
  function chain(a, dt, o) {
    const n = o.m.length, sub = o.sub || 4, h = dt / sub, m = o.m, k = o.k, c = o.c, fy = o.fy || k.map(() => Infinity), a0m = o.a0m || 0;
    const u = new Float64Array(n), v = new Float64Array(n), ac = new Float64Array(n), up = new Float64Array(n); // up: yielded part of each storey's sway
    for (let i = 0; i < n; i++) ac[i] = -a[0];
    const drift = m.map(() => new Float64Array(a.length)), force = m.map(() => new Float64Array(a.length)), top = new Float64Array(a.length);
    const un = new Float64Array(n), f = new Float64Array(n), kt = new Float64Array(n), q = new Float64Array(n), res = new Float64Array(n), L = new Float64Array(n), D = new Float64Array(n); let work = 0;
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 1; j <= sub; j++) {
        const ag = a[i] + (a[i + 1] - a[i]) * j / sub; un.set(u);
        for (let it = 0; it < 30; it++) {
          let big = 0;
          for (let r = 0; r < n; r++) {
            const d = un[r] - (r ? un[r - 1] : 0), tr = k[r] * (d - up[r]);
            if (Math.abs(tr) > fy[r]) { f[r] = Math.sign(tr) * fy[r]; kt[r] = 0; } else { f[r] = tr; kt[r] = k[r]; }
          }
          for (let r = 0; r < n; r++) q[r] = 2 / h * (un[r] - u[r]) - v[r];
          for (let r = 0; r < n; r++) {
            const an = 2 / h * (q[r] - v[r]) - ac[r], fd = c[r] * (q[r] - (r ? q[r - 1] : 0)), fu = r < n - 1 ? c[r + 1] * (q[r + 1] - q[r]) + f[r + 1] : 0;
            res[r] = -m[r] * (an + ag) - fd - f[r] + fu; big = Math.max(big, Math.abs(res[r]) / m[r]);
          }
          if (big < 1e-10) break;
          // tridiagonal solve for the correction
          for (let r = 0; r < n; r++) { const s = kt[r] + 2 / h * c[r]; D[r] = 4 / h / h * m[r] + s + (r < n - 1 ? kt[r + 1] + 2 / h * c[r + 1] : 0); L[r] = r ? -s : 0; }
          for (let r = 1; r < n; r++) { const w = L[r] / D[r - 1]; D[r] -= w * L[r]; res[r] -= w * res[r - 1]; }
          for (let r = n - 1; r >= 0; r--) { res[r] = (res[r] - (r < n - 1 ? L[r + 1] * res[r + 1] : 0)) / D[r]; un[r] += res[r]; }
        }
        for (let r = 0; r < n; r++) {
          const vn = 2 / h * (un[r] - u[r]) - v[r], d = un[r] - (r ? un[r - 1] : 0), tr = k[r] * (d - up[r]);
          if (Math.abs(tr) > fy[r]) { const nu = d - Math.sign(tr) * fy[r] / k[r]; work += fy[r] * Math.abs(nu - up[r]); up[r] = nu; }
          ac[r] = 2 / h * (vn - v[r]) - ac[r]; v[r] = vn; u[r] = un[r];
        }
      }
      for (let r = 0; r < n; r++) { const d = u[r] - (r ? u[r - 1] : 0); drift[r][i + 1] = d; force[r][i + 1] = clamp(k[r] * (d - up[r]), -fy[r], fy[r]); }
      top[i + 1] = ac[n - 1] + a[i + 1];
    }
    return { drift, force, top, left: Array.from(up), work };
  }

  /* ───────── ch4: a spring that yields ─────────
     strength: share of the force the same mass would feel if it never yielded */
  function yielding(site, T, share) {
    const a = ground[site], w = PI2 / T, k = w * w, el = chain(a, DT, { m: [1], k: [k], c: [2 * DAMP * w] }), Fe = peak(el.force[0]), fy = share >= 1 ? Infinity : share * Fe;
    const r = share >= 1 ? el : chain(a, DT, { m: [1], k: [k], c: [2 * DAMP * w], fy: [fy] }), dy = share * Fe / k, dm = peak(r.drift[0]);
    return { u: r.drift[0], f: r.force[0], de: peak(el.drift[0]), dm, dy, mu: dm / dy, left: Math.abs(r.left[0]), force: Math.min(share, 1) * Fe / G, work: r.work, elastic: el.drift[0] };
  }

  /* ───────── ch5: three equal floors, the ground storey weaker and softer by the same factor ─────────
     yield strength of the upper storeys: a share of the weight above, STRENGTH, in proportion to the shear each must carry */
  const FRAME = { T: 0.5, z: 0.05, strength: 0.35 };
  function frameParts(weak) {
    const m = [1, 1, 1], base = m.map(() => 1), T1 = Math.max(...periods(m, base)), k0 = Math.pow(T1 / FRAME.T, 2), k = [k0 * weak, k0, k0];
    const share = [1, 5 / 6, 1 / 2], fy = share.map((s, i) => FRAME.strength * 3 * G * s * (i ? 1 : weak)); // shear with floor forces growing 1 : 2 : 3 upwards
    const b = 2 * FRAME.z / (PI2 / FRAME.T); return { m, k, fy, c: [k0, k0, k0].map(q => q * b) };
  }
  function frame(site, weak) {
    const P = frameParts(weak), r = chain(ground[site], DT, P), d = r.drift.map(peak), sum = d[0] + d[1] + d[2], at = r.drift[0].reduce((q, v, i, A) => (Math.abs(v) > Math.abs(A[q]) ? i : q), 0);
    return { d, share: d[0] / sum, H: 3, left: r.left.map(Math.abs), yields: d.map((v, i) => v / (P.fy[i] / P.k[i])), shape: r.drift.map(q => q[at]), T: periods(P.m, P.k) };
  }
  /* natural periods of a chain: roots of the cubic of the 3 × 3 system, found by halving after counting sign changes (Sturm) */
  function periods(m, k) {
    const n = m.length, d = m.map((q, i) => (k[i] + (k[i + 1] || 0)) / q), e = m.map((q, i) => (i ? k[i] * k[i] / (m[i] * m[i - 1]) : 0));
    const below = x => { let c = 0, q = 1; for (let i = 0; i < n; i++) { q = d[i] - x - (i ? e[i] / (q || 1e-300) : 0); if (q < 0) c++; } return c; };
    const hi0 = 4 * Math.max(...k.map((q, i) => q / m[i])) + 1;
    return m.map((_, i) => { let lo = 0, hi = hi0; for (let s = 0; s < 80; s++) { const x = (lo + hi) / 2; if (below(x) > i) hi = x; else lo = x; } return PI2 / Math.sqrt((lo + hi) / 2); });
  }

  /* ───────── ch8: base isolation ───────── */
  const through = r => 1 / Math.abs(r * r - 1); // steady share of a push r times faster than the natural swing, no damping
  const ISO = { T: 0.5, z: 0.05, slab: 0.25, zb: 0.15 };
  function isolated(site, Tb) {
    const m = [ISO.slab, 1], M = m[0] + m[1], w = PI2 / ISO.T, wb = PI2 / Tb, a = ground[site];
    const r = chain(a, DT, { m, k: [M * wb * wb, w * w], c: [2 * ISO.zb * wb * M, 2 * ISO.z * w] }), f = chain(a, DT, { m: [1], k: [w * w], c: [2 * ISO.z * w] });
    return { fixed: peak(f.force[0]) / G, iso: peak(r.force[1]) / G, travel: peak(r.drift[0]), topF: f.top, topI: r.top, slide: r.drift[0], ratio: peak(r.force[1]) / peak(f.force[0]) };
  }

  /* ───────── ch9: a tuned mass damper ───────── */
  const denHartog = mu => ({ fr: 1 / (1 + mu), z: Math.sqrt(3 * mu / (8 * Math.pow(1 + mu, 3))) });
  /* steady movement of the main mass ÷ (force ÷ stiffness), force r times the natural frequency */
  function dampedPeak(r, mu, z1) {
    const D = denHartog(mu), f = D.fr, z = D.z, re = f * f - r * r, im = 2 * z * f * r;
    const a = [1 + mu * f * f - r * r, 2 * (z1 || 0) * r + 2 * mu * z * f * r], b = [mu * f * f, 2 * mu * z * f * r];
    const dr = a[0] * re - a[1] * im - (b[0] * b[0] - b[1] * b[1]) / mu, di = a[0] * im + a[1] * re - 2 * b[0] * b[1] / mu;
    return Math.hypot(re, im) / Math.hypot(dr, di);
  }
  const worst = (mu, z1) => { let m = 0; for (let i = 0; i <= 8000; i++) m = Math.max(m, dampedPeak(0.7 + 0.6 * i / 8000, mu, z1)); return m; };
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const TOWER = { z: 0.01, mu: 0.02, wind: 600, seed: 20261224 };
  /* invented wind push: 60 sine waves of random phase between 0.4 and 1.6 times the tower's frequency, ten minutes; size arbitrary */
  const winds = {};
  function windPush(T, seed) {
    const key = seed == null ? T : T + ":" + seed; if (winds[key]) return winds[key];
    const Q = rng(seed == null ? TOWER.seed : seed), n = Math.round(TOWER.wind / 0.05) + 1, a = new Float64Array(n), W = [];
    for (let i = 0; i < 60; i++) W.push([PI2 / T * (0.4 + 1.2 * (i + Q()) / 60), PI2 * Q()]);
    for (let i = 0; i < n; i++) { const t = i * 0.05; let s = 0; for (const [w, p] of W) s += Math.sin(w * t + p); a[i] = 0.01 * s * Math.min(1, t / 30); }
    return (winds[key] = a);
  }
  /* how far the cut in the largest swing depends on the invented wind: the same tower in 60 other winds, sorted */
  const windSpread = T => Array.from({ length: 60 }, (_, i) => tower('wind', T, null, 1001 + i).cutPeak).sort((a, b) => a - b);
  /* the tower with and without the damper; pushes on the main mass only (wind), or ground motion (both masses) */
  function tower(kind, T, mu, seed) {
    mu = mu == null ? TOWER.mu : mu;
    const wind = kind === 'wind', a = wind ? windPush(T, seed) : ground[kind], dt = wind ? 0.05 : DT, w = PI2 / T, D = denHartog(mu), w2 = w * D.fr;
    const bare = linear(a, dt, T, TOWER.z).u, u = new Float64Array(a.length), rel = new Float64Array(a.length);
    // state: x1, v1, y = x2 − x1, y'; classic Runge–Kutta, two sub-steps
    const f = (s, g) => { const c = 2 * D.z * w2 * s[3] + w2 * w2 * s[2], a1 = -g - 2 * TOWER.z * w * s[1] - w * w * s[0] + mu * c, a2 = -(wind ? 0 : g) - c; return [s[1], a1, s[3], a2 - a1]; };
    let s = [0, 0, 0, 0]; const sub = 2, h = dt / sub, ad = (p, q, k) => p.map((v, i) => v + k * q[i]);
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < sub; j++) { const g = q => a[i] + (a[i + 1] - a[i]) * (j + q) / sub, k1 = f(s, g(0)), k2 = f(ad(s, k1, h / 2), g(0.5)), k3 = f(ad(s, k2, h / 2), g(0.5)), k4 = f(ad(s, k3, h), g(1)); s = s.map((v, q) => v + h / 6 * (k1[q] + 2 * k2[q] + 2 * k3[q] + k4[q])); }
      u[i + 1] = s[0]; rel[i + 1] = s[2];
    }
    return { bare, u, rel, dt, cutPeak: 1 - peak(u) / peak(bare), cutRms: 1 - rms(u) / rms(bare), pb: peak(bare), pd: peak(u), stroke: peak(rel) };
  }

  return { G, fmt, clamp, peak, rms, DT, ground, linear, sineClosed, DAMP, spectrum, PER, curve, STOREY, chain, yielding, FRAME, frameParts, frame, periods, through, ISO, isolated, denHartog, dampedPeak, worst, rng, TOWER, windPush, windSpread, tower };
});
