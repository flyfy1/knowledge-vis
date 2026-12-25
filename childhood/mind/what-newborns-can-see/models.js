/* What newborns can see: the page's models. No DOM here, so tests/models.cjs runs them in Node.
   1 angles and stripes, 2 contrast curves, 3 the picture filter, 4 looking tests, 5 colour strength, 6 face-like patterns, 7 published acuities.
   Sources: BRIEF.md. Everything marked "own choice" is the page's, not a measurement. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.SeeModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const RAD = Math.PI / 180, lg = Math.log10, l2 = Math.log2;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return s.replace(/^-(0(\.0+)?)$/, '$1').replace('-', '−'); };
  /* a deterministic random source (mulberry32) */
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  /* ───────── 1 angles ───────── one cycle = one dark and one light stripe; small-angle rule, exact enough in the middle of the view */
  const cpd = (stripeCm, distCm) => distCm * RAD / (2 * stripeCm);
  const stripeAt = (f, distCm) => distCm * RAD / (2 * f);           /* width of one stripe, cm */
  const cpdOfCycles = (cycles, widthCm, distCm) => cycles / widthCm * distCm * RAD;
  const snellen = f => 600 / f;                                     /* 20/x when 20/20 is 30 cycles per degree */

  /* ───────── 2 contrast curves ─────────
     Measured, newborn: Brown, Opoku & Stenger 2018 (experiment II, medians): thresholds 0.458 at 0.083 and 0.330 at 0.303 cycles per degree,
     acuity 0.783 at contrast 0.86; their band-pass fit peaks at sensitivity 3.15 and 0.218 cycles per degree, flat 0.19 log units below the peak on the coarse side.
     Own choice: a parabola on log–log axes for the fall towards fine stripes; its width K comes from the peak and the acuity point only. */
  const CARD = 0.86, NB = { S: 3.15, f0: 0.218 }, NBPTS = [{ f: 0.083, c: 0.458 }, { f: 0.303, c: 0.330 }, { f: 0.783, c: CARD }];
  const K = (lg(NB.S) - lg(1 / CARD)) / Math.pow(lg(0.783 / NB.f0), 2), FLOOR = 0.19;
  const sens = (f, a) => { const d = lg(f / a.f0), drop = K * d * d; return Math.pow(10, lg(a.S) - (d < 0 ? Math.min(FLOOR, drop) : drop)); };
  const threshold = (f, a) => 1 / sens(f, a);
  const cutoff = (a, c = CARD) => a.f0 * Math.pow(10, Math.sqrt(Math.max(0, lg(a.S) - lg(1 / c)) / K));
  const fromCut = (S, cut) => ({ S, f0: cut / Math.pow(10, Math.sqrt((lg(S) - lg(1 / CARD)) / K)) });
  /* pooled acuity cards, both eyes, ages 0.5–36 months: 95% range of children (Neijzen et al. 2025, table A1); the middle is the geometric mean */
  const POOL = [[0.5, 0.241, 1.173], [0.602, 0.291, 1.403], [0.725, 0.352, 1.677], [0.873, 0.424, 2.004], [1.052, 0.511, 2.392], [1.267, 0.616, 2.853], [1.526, 0.741, 3.4], [1.838, 0.89, 4.045], [2.213, 1.067, 4.805], [2.665, 1.277, 5.697], [3.21, 1.526, 6.74], [3.866, 1.818, 7.956], [4.656, 2.161, 9.368], [5.607, 2.562, 10.999], [6.753, 3.023, 12.853], [8.133, 3.518, 14.819], [9.796, 4, 16.687], [11.797, 4.403, 18.195], [14.208, 4.735, 19.379], [17.112, 5.072, 20.562], [20.608, 5.519, 22.164], [24.82, 6.156, 24.486], [29.892, 6.986, 27.525], [36, 7.998, 31.21]]
    .map(([m, lo, hi]) => ({ m, lo, hi, mid: Math.sqrt(lo * hi) }));
  const poolAt = m => { let i = POOL.findIndex(p => p.m >= m); if (i < 0) i = POOL.length - 1; if (i === 0) return POOL[0]; const a = POOL[i - 1], b = POOL[i], u = (Math.log(m) - Math.log(a.m)) / (Math.log(b.m) - Math.log(a.m)), mix = k => Math.exp(Math.log(a[k]) * (1 - u) + Math.log(b[k]) * u); return { m, lo: mix('lo'), hi: mix('hi'), mid: mix('mid') }; };
  /* groups: newborn as measured; one and three months are put together by the page: height from Brown & Lindsey 2009 (three months about 15, range 10–25;
     "numerically near the age in weeks" for one month), cut-off from the pooled cards */
  const GROUPS = { nb: NB, m1: fromCut(4, poolAt(1).mid), m3: fromCut(15, poolAt(3).mid) };

  /* ───────── 3 the filter ───────── */
  function fft1(re, im, inv) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let len = 2; len <= n; len <<= 1) {
      const a = (inv ? 2 : -2) * Math.PI / len, h = len >> 1;
      for (let k = 0; k < h; k++) { const wr = Math.cos(a * k), wi = Math.sin(a * k); for (let i = k; i < n; i += len) { const j = i + h, xr = re[j] * wr - im[j] * wi, xi = re[j] * wi + im[j] * wr; re[j] = re[i] - xr; im[j] = im[i] - xi; re[i] += xr; im[i] += xi; } }
    }
    if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  function fft2(re, im, n, inv) {
    const r = new Float64Array(n), q = new Float64Array(n);
    for (let y = 0; y < n; y++) { r.set(re.subarray(y * n, y * n + n)); q.set(im.subarray(y * n, y * n + n)); fft1(r, q, inv); re.set(r, y * n); im.set(q, y * n); }
    for (let x = 0; x < n; x++) { for (let y = 0; y < n; y++) { r[y] = re[y * n + x]; q[y] = im[y * n + x]; } fft1(r, q, inv); for (let y = 0; y < n; y++) { re[y * n + x] = r[y]; im[y * n + x] = q[y]; } }
  }
  const radii = {};
  function radius(n) { if (!radii[n]) { const R = radii[n] = new Float64Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x > n / 2 ? x - n : x, v = y > n / 2 ? y - n : y; R[y * n + x] = Math.hypot(u, v); } } return radii[n]; }
  const spectrum = (px, n) => { const re = Float64Array.from(px), im = new Float64Array(n * n); fft2(re, im, n, false); return { re, im, n }; };
  /* two real pictures from one inverse transform */
  function back(F, g1, g2, F2) {
    const { n } = F, N = n * n, G = F2 || F, re = new Float64Array(N), im = new Float64Array(N);
    for (let i = 0; i < N; i++) { const a = g1[i], b = g2 ? g2[i] : 0; re[i] = F.re[i] * a - G.im[i] * b; im[i] = F.im[i] * a + G.re[i] * b; }
    fft2(re, im, n, true); return [re, im];
  }
  /* blur: a Gaussian that leaves half the contrast at the limit and a sixteenth at twice the limit (own choice). A steeper edge would add ripples that are not in the picture */
  const lowGain = (f, cut) => Math.pow(0.5, Math.pow(f / cut, 2));
  /* mean of a picture over a square window w wide, wrapping round the edges */
  function box(px, n, w) {
    const h = w >> 1, A = new Float64Array(n * n), B = new Float64Array(n * n);
    for (let y = 0; y < n; y++) { let s = 0; for (let i = 0; i < w; i++) s += px[y * n + ((i - h + n) % n)]; for (let x = 0; x < n; x++) { A[y * n + x] = s / w; s += px[y * n + ((x + w - h) % n)] - px[y * n + ((x - h + n) % n)]; } }
    for (let x = 0; x < n; x++) { let s = 0; for (let i = 0; i < w; i++) s += A[((i - h + n) % n) * n + x]; for (let y = 0; y < n; y++) { B[y * n + x] = s / w; s += A[((y + w - h) % n) * n + x] - A[((y - h + n) % n) * n + x]; } }
    return B;
  }
  /* largest value within h pixels each way (square window), wrapping round the edges */
  function spread(px, n, h) {
    const A = new Float64Array(n * n), B = new Float64Array(n * n), q = new Int32Array(n + 2 * h + 1);
    const run = (src, dst, at) => { let a = 0, b = 0; for (let i = -h; i < n + h; i++) { const v = src[at((i + n) % n)]; while (b > a && src[at((q[b - 1] + n) % n)] <= v) b--; q[b++] = i; const c = i - h; if (c >= 0) { while (q[a] < c - h) a++; dst[at(c)] = src[at((q[a] + n) % n)]; } } };
    for (let y = 0; y < n; y++) run(px, A, x => y * n + x);
    for (let x = 0; x < n; x++) run(A, B, y => y * n + x);
    return B;
  }
  /* bands one octave apart, raised cosine on a log axis; together with the rest they add up to the whole picture (after Peli 1990) */
  const bandGain = (r, k) => { if (r <= 0) return 0; const o = l2(r) - k; return Math.abs(o) >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * o); };
  /* what decides whether a band is seen: a slightly wider, flat-topped band, so that stripes between two band centres are not judged at half their contrast */
  const testGain = (r, k) => { if (r <= 0) return 0; const o = Math.abs(l2(r) - k); return o <= 0.5 ? 1 : o >= 0.75 ? 0 : 0.5 + 0.5 * Math.cos(4 * Math.PI * (o - 0.5)); };
  /* F: spectrum of linear luminance; scale: cycles per degree for one cycle per picture; a: contrast curve.
     opts.blur blurs around the cut-off, last; opts.contrast drops, place by place, each band whose local contrast is under the threshold at its middle frequency.
     Local contrast = the band's own departure from grey divided by the brightness of all coarser parts there; the peak counts for a quarter of a wavelength around it, so that waves are not chopped up.
     The border between kept and dropped places is smoothed over the same distance, and the blur comes last, so that the borders add no fine detail.
     What is above the threshold keeps its contrast until the blur. */
  function filterLum(F, scale, a, opts) {
    const n = F.n, N = n * n, R = radius(n), top = l2(n / 2), cut = cutoff(a, 1), pre = new Float64Array(N);
    const low = new Float64Array(N); for (let i = 0; i < N; i++) { pre[i] = 1; low[i] = lowGain(R[i] * scale, cut); }
    if (!opts.contrast) return back(F, opts.blur ? low : pre)[0];
    const G = []; for (let k = 0; k <= top + 1; k++) { const g = new Float64Array(N), h = new Float64Array(N); let any = false; for (let i = 0; i < N; i++) { g[i] = pre[i] * bandGain(R[i], k); h[i] = pre[i] * testGain(R[i], k); if (g[i] > 1e-9) any = true; } if (any) G.push({ k, g, h }); }
    const rest = new Float64Array(N); for (let i = 0; i < N; i++) { let s = 0; for (const b of G) s += b.g[i]; rest[i] = pre[i] - s; }
    const parts = [rest, ...G.flatMap(b => [b.g, b.h])], px = []; for (let i = 0; i < parts.length; i += 2) { const [p, q] = back(F, parts[i], parts[i + 1]); px.push(p); if (parts[i + 1]) px.push(q); }
    const below = Float64Array.from(px[0]), out = Float64Array.from(px[0]);
    G.forEach((b, j) => { const v = px[2 * j + 1], q = px[2 * j + 2], t = Math.min(1, threshold(Math.pow(2, b.k) * scale, a)); const quarter = Math.min(n >> 2, Math.ceil(n / Math.pow(2, b.k) / 4)), P = spread(q.map((e, i) => Math.abs(e) / Math.max(1e-4, below[i])), n, quarter); const keep = box(box(P.map(c => (c >= t ? 1 : 0)), n, 2 * quarter + 1), n, 2 * quarter + 1); for (let i = 0; i < N; i++) out[i] += v[i] * keep[i]; for (let i = 0; i < N; i++) below[i] += v[i]; });
    return opts.blur ? back(spectrum(out, n), low)[0] : out;
  }
  const rms = (px, ref) => { let m = 0; for (const v of px) m += v; m /= px.length; let s = 0; for (const v of px) s += (v - m) * (v - m); return Math.sqrt(s / px.length) / (ref || m); };

  /* ───────── 4 looking tests ───────── */
  const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const atLeast = (k, n) => { let s = 0; for (let i = k; i <= n; i++) s += choose(n, i); return s / Math.pow(2, n); };
  /* chance that the tester is right: half by guessing; the rest needs stripes that are seen and a baby that is looking. Slope: own choice, half an octave */
  const pRight = (f, limit, away) => 0.5 + 0.5 * (1 - away) / (1 + Math.exp(l2(f / limit) / 0.25));
  function session(f, limit, away, n, rnd) { const p = pRight(f, limit, away); let k = 0; for (let i = 0; i < n; i++) if (rnd() < p) k++; return k; }

  /* ───────── 5 colour strength ───────── CIE 1931 2° observer, 380–700 nm every 10 nm (CIE 015, as tabulated by CVRL, ciexyz31.csv) */
  const XB = [0.001368, 0.004243, 0.01431, 0.04351, 0.13438, 0.2839, 0.34828, 0.3362, 0.2908, 0.19536, 0.09564, 0.03201, 0.0049, 0.0093, 0.06327, 0.1655, 0.2904, 0.43345, 0.5945, 0.7621, 0.9163, 1.0263, 1.0622, 1.0026, 0.85445, 0.6424, 0.4479, 0.2835, 0.1649, 0.0874, 0.04677, 0.0227, 0.011359];
  const YB = [0.000039, 0.00012, 0.000396, 0.00121, 0.004, 0.0116, 0.023, 0.038, 0.06, 0.09098, 0.13902, 0.20802, 0.323, 0.503, 0.71, 0.862, 0.954, 0.99495, 0.995, 0.952, 0.87, 0.757, 0.631, 0.503, 0.381, 0.265, 0.175, 0.107, 0.061, 0.032, 0.017, 0.00821, 0.004102];
  const ZB = [0.00645, 0.02005, 0.06785, 0.2074, 0.6456, 1.3856, 1.7471, 1.7721, 1.6692, 1.2876, 0.81295, 0.46518, 0.272, 0.1582, 0.07825, 0.04216, 0.0203, 0.00875, 0.0039, 0.0021, 0.00165, 0.0011, 0.0008, 0.00034, 0.00019, 0.00005, 0.00002, 0, 0, 0, 0, 0, 0];
  const LOCUS = XB.map((x, i) => { const s = x + YB[i] + ZB[i]; return { l: 380 + 10 * i, x: x / s, y: YB[i] / s }; });
  const RGB2XYZ = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]];   /* sRGB, IEC 61966-2-1 */
  const mul = (m, v) => m.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
  const toLin = v => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)), toS = v => { v = clamp(v, 0, 1); return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; };
  const lum = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  const xyOf = c => { const v = mul(RGB2XYZ, c), s = v[0] + v[1] + v[2]; return s > 0 ? [v[0] / s, v[1] / s] : W; }, W = [0.3127, 0.3290];
  function hit(dx, dy, a, b) { const ex = b[0] - a[0], ey = b[1] - a[1], det = ex * dy - ey * dx; if (Math.abs(det) < 1e-12) return null; const ax = a[0] - W[0], ay = a[1] - W[1], t = (ex * ay - ey * ax) / det, u = (dx * ay - dy * ax) / det; return t > 0 && u >= -1e-9 && u <= 1 + 1e-9 ? { t, u } : null; }
  /* excitation purity: how far a colour lies on the way from white to the pure light of the same hue, 0 to 1 */
  function purity(c) {
    const p = xyOf(c), dx = p[0] - W[0], dy = p[1] - W[1]; if (Math.hypot(dx, dy) < 1e-4) return { p: 0, l: null };
    for (let i = 0; i < LOCUS.length - 1; i++) { const a = LOCUS[i], b = LOCUS[i + 1], h = hit(dx, dy, [a.x, a.y], [b.x, b.y]); if (h) return { p: Math.min(1, 1 / h.t), l: a.l + (b.l - a.l) * h.u }; }
    const a = LOCUS[0], b = LOCUS[LOCUS.length - 1], h = hit(dx, dy, [a.x, a.y], [b.x, b.y]); return { p: h ? Math.min(1, 1 / h.t) : 0, l: null, purple: h ? h.u : 0 };   /* u = 1 is the red end */
  }
  /* newborns told these from white only above this purity (Adams & Courage 1998, abstract); blue was not part of that study */
  const NEED = { red: 0.47, yellow: 0.65, green: 0.41, blue: null };
  /* share of 36 newborns who turned to a broad patch of the colour at every brightness of the grey (Adams, Courage & Mercer 1994, abstract) */
  const TURNED = { red: 0.74, green: 0.36, yellow: 0.25, blue: 0.14 };
  /* the hue borders are an own choice */
  const family = q => (q.l == null ? (q.purple > 0.5 ? 'red' : 'blue') : q.l < 500 ? 'blue' : q.l < 565 ? 'green' : q.l < 600 ? 'yellow' : 'red');
  const passes = q => { const n = NEED[family(q)]; return n != null && q.p >= n; };
  /* pure screen colours, linear light; the yellow is mixed to lie near 585 nm like the light of the study */
  const PURE = { red: [1, 0, 0], yellow: [1, 0.38, 0], green: [0, 1, 0], blue: [0, 0, 1] };
  const tint = (h, s) => { const c = PURE[h], y = lum(c), t = c.map(v => v * s + y * (1 - s)), m = Math.max(...t, 1e-9), k = Math.min(1 / m, 0.35 / y); return t.map(v => v * k); };

  /* ───────── 6 face-like patterns ───────── drawn by the page: a head shape with three equal squares, not the pictures of the studies */
  const HEAD = { cx: 0.5, cy: 0.5, rx: 0.33, ry: 0.42 };
  const flip = els => els.map(([x, y]) => [x, 1 - y]);
  const FACE = [[0.37, 0.38], [0.63, 0.38], [0.5, 0.66]], TOP = [[0.37, 0.34], [0.55, 0.34], [0.42, 0.66]], SCR = [[0.36, 0.5], [0.56, 0.3], [0.56, 0.7]];
  const PAT = { face: { els: FACE, face: 1 }, down: { els: flip(FACE) }, scr: { els: SCR }, top: { els: TOP }, bottom: { els: flip(TOP) }, nface: { els: FACE, face: 1, neg: 1 }, ndown: { els: flip(FACE), neg: 1 } };
  const EXPS = { e1: ['face', 'scr', 'a'], e2: ['face', 'down', 'a'], e3: ['top', 'bottom', 'a'], e4: ['face', 'top', 'none'], e5: ['nface', 'ndown', 'none'] };
  const HALF = 0.065;
  function patLum(id, n) { const p = PAT[id], out = new Float64Array(n * n), lo = 0.06, hi = 0.8, bg = 0.35; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = (x + 0.5) / n, v = (y + 0.5) / n, inHead = Math.pow((u - HEAD.cx) / HEAD.rx, 2) + Math.pow((v - HEAD.cy) / HEAD.ry, 2) <= 1; let L = bg; if (inHead) { const el = p.els.some(([a, b]) => Math.abs(u - a) <= HALF && Math.abs(v - b) <= HALF); L = el === !p.neg ? lo : hi; } out[y * n + x] = L; } return out; }
  /* "energy": contrast left when each frequency is weighted by the newborn curve, as in the rival explanation; w cm wide at d cm */
  const eMemo = {};
  function energy(id, w, d) { const key = [id, w, d].join(); if (eMemo[key] != null) return eMemo[key]; const n = 64, F = spectrum(patLum(id, n), n), R = radius(n), dc = F.re[0], s = cpdOfCycles(1, w, d); let e = 0; for (let i = 1; i < n * n; i++) { const g = Math.max(0, sens(R[i] * s, NB) - 1); e += (F.re[i] * F.re[i] + F.im[i] * F.im[i]) * g * g; } return (eMemo[key] = Math.sqrt(e) / dc); }
  const topShare = id => { let a = 0; for (const [, y] of PAT[id].els) a += clamp((0.5 - (y - HALF)) / (2 * HALF), 0, 1); return a / PAT[id].els.length; };
  const side = (a, b, tol) => (Math.abs(a - b) <= tol ? 'none' : a > b ? 'a' : 'b');
  const RULES = {
    energy: (a, b, w, d) => { const x = energy(a, w, d), y = energy(b, w, d); return side(x, y, 0.05 * Math.max(x, y)); },   /* own choice: under 5% counts as equal */
    top: (a, b) => side(topShare(a), topShare(b), 0.01),
    face: (a, b) => side(PAT[a].face || 0, PAT[b].face || 0, 0),
    dark: (a, b) => side(PAT[a].face && !PAT[a].neg ? 1 : 0, PAT[b].face && !PAT[b].neg ? 1 : 0, 0),
    both: (a, b) => side(PAT[a].neg ? 0 : topShare(a), PAT[b].neg ? 0 : topShare(b), 0.01)   /* put together after seeing the results */
  };
  const predict = (rule, e, w, d) => RULES[rule](EXPS[e][0], EXPS[e][1], w, d);
  const score = (rule, w, d) => Object.keys(EXPS).filter(e => predict(rule, e, w, d) === EXPS[e][2]).length;

  /* ───────── 7 published acuities ───────── [age in months, cycles per degree]; the age is the middle of the group; each value is in the abstract or text opened */
  const STUDIES = [
    { id: 'by86', kind: 'card', pts: [[0.12, 0.69]] }, { id: 'br18', kind: 'card', pts: [[0.12, 0.783], [0.12, 1.204]] }, { id: 'le14', kind: 'card', pts: [[7.5, 5.7], [31.5, 12.4]] }, { id: 'xi21', kind: 'card', pts: [[8, 4.37], [12, 3.73], [24, 7.35], [36, 12.01]] },
    { id: 'bs78', kind: 'look', pts: [[1, 2.4], [2, 2.8], [3, 4.0]] }, { id: 'gw80', kind: 'look', pts: [[0.92, 0.5], [12, 10]] },
    { id: 'nt85', kind: 'wave', pts: [[0.6, 4.5], [10.5, 20]] }, { id: 'nh90', kind: 'wave', pts: [[0.75, 5], [8, 16.3]] }];
  const inAge = (kinds, a, b) => STUDIES.filter(s => kinds.includes(s.kind)).flatMap(s => s.pts).filter(p => p[0] >= a && p[0] <= b).map(p => p[1]);

  return { fmt, clamp, rng, cpd, stripeAt, cpdOfCycles, snellen, CARD, NB, NBPTS, K, FLOOR, sens, threshold, cutoff, fromCut, POOL, poolAt, GROUPS, spectrum, radius, back, lowGain, bandGain, filterLum, rms, atLeast, pRight, session, toLin, toS, lum, xyOf, purity, NEED, TURNED, family, passes, PURE, tint, HEAD, HALF, PAT, EXPS, patLum, energy, topShare, RULES, predict, score, STUDIES, inAge };
});
