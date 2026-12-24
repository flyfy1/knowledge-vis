/* How we see inside the body: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Units: lengths in cm unless a name says mm or m; photon energies in keV; times in ms (MRI) or µs (ultrasound);
   frequencies in Hz unless a name says MHz; doses in mSv.
   Every physical constant below is a typical textbook value written from memory (BRIEF.md lists them as such);
   the tests pin the logic and the numbers derived from these inputs, not the inputs themselves. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ImagingModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* number formatting shared by page and bindings: thousands separators, fixed decimals, U+2212 minus */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const out = parts.join('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + out;
  }

  /* ───────── ch1: X-ray attenuation (Beer–Lambert) ─────────
     I = I0 · exp(−Σ μᵢ dᵢ), μ = (μ/ρ)·ρ. Mass attenuation coefficients in cm²/g at a few energies, typical values of
     the kind tabulated by NIST (XCOM / Hubbell–Seltzer), recalled, not re-read; log–log interpolation between them. */
  const MU_E = [20, 30, 40, 50, 60, 80, 100, 150];
  const MAT = {
    soft: { rho: 1.05, mu: [0.809, 0.376, 0.268, 0.227, 0.206, 0.184, 0.171, 0.151] },  // water-like soft tissue
    fat:  { rho: 0.95, mu: [0.560, 0.300, 0.228, 0.202, 0.187, 0.170, 0.159, 0.140] },
    bone: { rho: 1.92, mu: [4.000, 1.330, 0.665, 0.424, 0.315, 0.223, 0.186, 0.148] },  // cortical bone
    lung: { rho: 0.26, mu: [0.809, 0.376, 0.268, 0.227, 0.206, 0.184, 0.171, 0.151] },  // inflated lung: tissue + air
    air:  { rho: 0.0012, mu: [0.778, 0.354, 0.244, 0.208, 0.188, 0.166, 0.154, 0.136] }
  };
  function massMu(mat, E) {
    const m = MAT[mat].mu;
    if (E <= MU_E[0]) return m[0];
    if (E >= MU_E[MU_E.length - 1]) return m[m.length - 1];
    let i = 0; while (MU_E[i + 1] < E) i++;
    const a = Math.log(MU_E[i]), b = Math.log(MU_E[i + 1]), u = (Math.log(E) - a) / (b - a);
    return Math.exp(Math.log(m[i]) + u * (Math.log(m[i + 1]) - Math.log(m[i])));
  }
  const mu = (mat, E) => massMu(mat, E) * MAT[mat].rho;       // linear attenuation coefficient, 1/cm
  // fraction transmitted through a stack [[material, cm], …]
  function transmit(stack, E) { let s = 0; for (const [m, d] of stack) s += mu(m, E) * d; return Math.exp(-s); }
  const halfValue = (mat, E) => Math.LN2 / mu(mat, E);           // cm that halves the beam
  // three paths of the lab: soft tissue only; the same with `bone` cm of bone in it; the same with `lung` cm of lung
  const XRAY = { E: 60, body: 20, bone: 1, lung: 10 };
  function xray(o) {
    const P = Object.assign({}, XRAY, o || {});
    const soft = transmit([['soft', P.body]], P.E);
    const bone = transmit([['soft', P.body - P.bone], ['bone', P.bone]], P.E);
    const lung = transmit([['soft', P.body - P.lung], ['lung', P.lung]], P.E);
    // depth profiles for the chart: intensity after x cm of each path (bone and lung placed in the middle)
    const at = (path, x) => {
      const mid0 = (P.body - (path === 'bone' ? P.bone : P.lung)) / 2, w = path === 'bone' ? P.bone : P.lung;
      if (path === 'soft') return transmit([['soft', x]], P.E);
      const a = Math.min(x, mid0), b = Math.max(0, Math.min(x - mid0, w)), c = Math.max(0, x - mid0 - w);
      return transmit([['soft', a + c], [path, b]], P.E);
    };
    return { soft, bone, lung, boneContrast: 1 - bone / soft, lungRatio: lung / soft, at,
      hvl: halfValue('soft', P.E), hu: hounsfield('bone', P.E) };
  }
  // CT number: 1000 (μ − μ_water) / μ_water, here at one effective energy
  function hounsfield(mat, E) { const w = massMu('soft', E) * 1.0; return 1000 * (mu(mat, E) - w) / w; }

  /* ───────── ch2: CT, the Radon transform and (filtered) back-projection ─────────
     The modified Shepp–Logan head phantom (Toft's contrast-enhanced values): ellipses [value, a, b, x0, y0, φ°]
     on the square [−1, 1]². Projections are exact line integrals of the ellipses. */
  const PHANTOM = [
    [1.0, 0.69, 0.92, 0, 0, 0], [-0.8, 0.6624, 0.874, 0, -0.0184, 0],
    [-0.2, 0.11, 0.31, 0.22, 0, -18], [-0.2, 0.16, 0.41, -0.22, 0, 18],
    [0.1, 0.21, 0.25, 0, 0.35, 0], [0.1, 0.046, 0.046, 0, 0.1, 0], [0.1, 0.046, 0.046, 0, -0.1, 0],
    [0.1, 0.046, 0.023, -0.08, -0.605, 0], [0.1, 0.023, 0.023, 0, -0.606, 0], [0.1, 0.023, 0.046, 0.06, -0.605, 0]
  ];
  const DISC = [[1.0, 0.6, 0.6, 0, 0, 0]];
  function phantomAt(x, y, ells) {
    let v = 0;
    for (const [A, a, b, x0, y0, ph] of ells || PHANTOM) {
      const p = ph * Math.PI / 180, dx = x - x0, dy = y - y0;
      const u = dx * Math.cos(p) + dy * Math.sin(p), w = -dx * Math.sin(p) + dy * Math.cos(p);
      if ((u * u) / (a * a) + (w * w) / (b * b) <= 1) v += A;
    }
    return v;
  }
  // line integral along the line x cosθ + y sinθ = s
  function projection(theta, s, ells) {
    let p = 0;
    for (const [A, a, b, x0, y0, ph] of ells || PHANTOM) {
      const q = theta - ph * Math.PI / 180;
      const a2 = a * a * Math.cos(q) ** 2 + b * b * Math.sin(q) ** 2;
      const t = s - (x0 * Math.cos(theta) + y0 * Math.sin(theta));
      if (t * t < a2) p += 2 * A * a * b * Math.sqrt(a2 - t * t) / a2;
    }
    return p;
  }
  const CT = { n: 96 };                                   // image n × n over [−1, 1]²
  function ctGeometry(n) {
    n = n || CT.n;
    const ds = 2 / n, half = Math.ceil(Math.SQRT2 / ds) + 1, nd = 2 * half + 1;
    const s = []; for (let i = 0; i < nd; i++) s.push((i - half) * ds);
    return { n, ds, nd, half, s };
  }
  function sinogram(K, ells, n) {
    const g = ctGeometry(n), rows = [];
    for (let k = 0; k < K; k++) { const th = k * Math.PI / K; rows.push(g.s.map(s => projection(th, s, ells))); }
    return { g, K, rows, theta: k => k * Math.PI / K };
  }
  // Ram–Lak (ramp) filter in the spatial domain (Kak & Slaney eq. 3.61): h0 = 1/(4ds²), h_odd = −1/(n²π²ds²)
  function rampKernel(nd, ds) {
    const h = new Float64Array(2 * nd - 1);
    for (let i = 0; i < h.length; i++) {
      const m = i - (nd - 1);
      h[i] = m === 0 ? 1 / (4 * ds * ds) : (m % 2 ? -1 / (m * m * Math.PI * Math.PI * ds * ds) : 0);
    }
    return h;
  }
  function filterRow(row, h, ds) {
    const nd = row.length, out = new Float64Array(nd);
    for (let i = 0; i < nd; i++) { let a = 0; for (let j = 0; j < nd; j++) a += row[j] * h[i - j + nd - 1]; out[i] = a * ds; }
    return out;
  }
  // back-project K rows (filtered or not) into an n × n image; row index → θ = kπ/K
  function backproject(rows, g) {
    const K = rows.length, n = g.n, img = new Float64Array(n * n);
    const cs = [], sn = []; for (let k = 0; k < K; k++) { cs.push(Math.cos(k * Math.PI / K)); sn.push(Math.sin(k * Math.PI / K)); }
    for (let iy = 0; iy < n; iy++) {
      const y = 1 - (iy + 0.5) * g.ds;
      for (let ix = 0; ix < n; ix++) {
        const x = -1 + (ix + 0.5) * g.ds; let a = 0;
        for (let k = 0; k < K; k++) {
          const t = (x * cs[k] + y * sn[k]) / g.ds + g.half, i0 = Math.floor(t), u = t - i0, r = rows[k];
          if (i0 >= 0 && i0 + 1 < g.nd) a += r[i0] * (1 - u) + r[i0 + 1] * u;
        }
        img[iy * n + ix] = a * Math.PI / K;
      }
    }
    return img;
  }
  function truthImage(ells, n) {
    n = n || CT.n; const ds = 2 / n, img = new Float64Array(n * n);
    for (let iy = 0; iy < n; iy++) for (let ix = 0; ix < n; ix++) img[iy * n + ix] = phantomAt(-1 + (ix + 0.5) * ds, 1 - (iy + 0.5) * ds, ells);
    return img;
  }
  // RMS error against the truth inside the unit disc; for plain back-projection the image is first scaled by the
  // least-squares factor (it has the wrong units and a huge blur, so only its shape is compared)
  function rmsError(img, truth, n, fitScale) {
    const ds = 2 / n; let sxy = 0, sxx = 0, cnt = 0;
    const inside = (ix, iy) => { const x = -1 + (ix + 0.5) * ds, y = 1 - (iy + 0.5) * ds; return x * x + y * y < 1; };
    for (let iy = 0; iy < n; iy++) for (let ix = 0; ix < n; ix++) if (inside(ix, iy)) { const i = iy * n + ix; sxy += img[i] * truth[i]; sxx += img[i] * img[i]; cnt++; }
    const k = fitScale ? (sxx > 0 ? sxy / sxx : 0) : 1; let e = 0;
    for (let iy = 0; iy < n; iy++) for (let ix = 0; ix < n; ix++) if (inside(ix, iy)) { const i = iy * n + ix; e += (k * img[i] - truth[i]) ** 2; }
    return { rms: Math.sqrt(e / cnt), scale: k };
  }
  function ctRecon(o) {
    const P = Object.assign({ K: 90, filter: true, ells: PHANTOM, n: CT.n }, o || {});
    const sg = sinogram(P.K, P.ells, P.n), g = sg.g;
    const rows = P.filter ? (() => { const h = rampKernel(g.nd, g.ds); return sg.rows.map(r => filterRow(r, h, g.ds)); })() : sg.rows;
    const img = backproject(rows, g), truth = truthImage(P.ells, P.n), err = rmsError(img, truth, P.n, !P.filter);
    return { img, truth, sino: sg.rows, g, rms: err.rms, scale: err.scale };
  }

  /* ───────── ch3: ultrasound echo timing and acoustic impedance ─────────
     Z = ρc; intensity reflected at a flat interface R = ((Z₂ − Z₁)/(Z₂ + Z₁))²; attenuation α in dB/(cm·MHz).
     Typical textbook values, recalled. The scanner assumes c = 1540 m/s everywhere. */
  const TISSUE = {
    fat:   { rho: 950,  c: 1450, a: 0.6 },
    liver: { rho: 1060, c: 1550, a: 0.5 },
    muscle:{ rho: 1070, c: 1580, a: 1.0 },
    blood: { rho: 1060, c: 1570, a: 0.18 },
    cyst:  { rho: 1010, c: 1520, a: 0.05 },
    bone:  { rho: 1900, c: 4080, a: 20 },
    air:   { rho: 1.2,  c: 343,  a: 12 }
  };
  const C0 = 1540;
  const impedance = k => TISSUE[k].rho * TISSUE[k].c;               // rayl (kg m⁻² s⁻¹)
  function reflect(a, b) { const z1 = impedance(a), z2 = impedance(b); return ((z2 - z1) / (z2 + z1)) ** 2; }
  // the lab: gel/skin → fat (d1 cm) → organ (d2 cm) → a back structure; f in MHz
  const ECHO = { fat: 2, organ: 'liver', d2: 6, back: 'bone', f: 3.5 };
  function echo(o) {
    const P = Object.assign({}, ECHO, o || {});
    const L = [['fat', P.fat], [P.organ, P.d2]];
    const out = []; let t = 0, depth = 0, trans = 1, dB = 0;
    for (let i = 0; i < L.length; i++) {
      const [k, d] = L[i], next = i + 1 < L.length ? L[i + 1][0] : P.back;
      t += 2 * d / 100 / TISSUE[k].c * 1e6;                         // µs, round trip
      depth += d; dB += 2 * TISSUE[k].a * P.f * d;                   // round-trip attenuation so far
      const R = reflect(k, next);
      const amp = trans * R * Math.pow(10, -dB / 10);                // echo intensity relative to the pulse
      out.push({ from: k, to: next, t, trueDepth: depth, shownDepth: C0 * t * 1e-6 / 2 * 100, R, dB, amp,
        level: 10 * Math.log10(amp) });
      trans *= (1 - R) * (1 - R);                                    // through the interface both ways
    }
    const maxPRF = C0 / (2 * depth / 100);                            // pulses per second if each waits for its deepest echo
    return { echoes: out, maxPRF, err: out[out.length - 1].shownDepth - depth, wavelength: C0 / (P.f * 1e6) * 1000 };
  }
  // pulse lines per second and frames per second at a depth (cm) and a number of lines per frame
  const frameRate = (depthCm, lines) => C0 / (2 * depthCm / 100) / lines;

  /* ───────── ch4: Doppler (reuses the ch3 timing: the deepest echo sets the pulse rate) ───────── */
  const dopplerShift = (fMHz, v, thetaDeg, c) => 2 * fMHz * 1e6 * v * Math.cos(thetaDeg * Math.PI / 180) / (c || C0);
  // the largest speed pulsed Doppler can read without aliasing at this depth: shift ≤ PRF/2
  function nyquistSpeed(fMHz, depthCm, thetaDeg) {
    const prf = C0 / (2 * depthCm / 100);
    return prf / 2 * C0 / (2 * fMHz * 1e6 * Math.cos(thetaDeg * Math.PI / 180));
  }
  // what pulsed Doppler reports: the true shift folded into [−PRF/2, PRF/2)
  function aliased(shift, prf) { let s = ((shift + prf / 2) % prf + prf) % prf - prf / 2; return s; }

  /* ───────── ch5 & ch7: spins, precession, T1 and T2 ─────────
     γ/2π = 42.577 MHz/T for ¹H. Thermal excess fraction ≈ tanh(γħB/2kT). Spin-echo signal S = PD(1 − e^(−TR/T1))e^(−TE/T2)
     (90° pulses, TR ≫ TE). Tissue values: typical figures at 1.5 T, recalled; published values spread by a third. */
  const GBAR = 42.577, GAMMA = 2 * Math.PI * GBAR * 1e6, HBAR = 1.054571817e-34, KB = 1.380649e-23;
  const larmor = B => GBAR * B;                                         // MHz
  const excess = (B, T) => Math.tanh(GAMMA * HBAR * B / (2 * KB * (T || 310)));
  const RELAX = {
    wm:  { pd: 0.70, t1: 650, t2: 75 },
    gm:  { pd: 0.82, t1: 1000, t2: 95 },
    csf: { pd: 1.00, t1: 4000, t2: 2000 },
    fat: { pd: 0.90, t1: 260, t2: 85 }
  };
  function signal(k, TR, TE) { const r = RELAX[k]; return r.pd * (1 - Math.exp(-TR / r.t1)) * Math.exp(-TE / r.t2); }
  const mz = (k, t) => RELAX[k].pd * (1 - Math.exp(-t / RELAX[k].t1));         // recovery after a 90° pulse
  const mxy = (k, t, m0) => m0 * Math.exp(-t / RELAX[k].t2);                  // decay of what was tipped
  function weighting(TR, TE) {
    const s = {}; for (const k of Object.keys(RELAX)) s[k] = signal(k, TR, TE);
    const order = Object.keys(s).sort((a, b) => s[b] - s[a]);
    return { s, order, brightest: order[0], darkest: order[order.length - 1] };
  }
  const protonsPerMl = () => 2 * (1 / 18.015) * 6.02214076e23;               // ¹H in 1 mL of water
  // scan time (s) for a 2-D spin echo: TR × phase-encode lines × averages ÷ echo-train length
  const scanTime = (TRms, lines, nex, etl) => TRms / 1000 * lines * (nex || 1) / (etl || 1);

  /* ───────── ch6: gradients and k-space (1-D) ─────────
     With a gradient G (mT/m) the frequency at x (mm) shifts by γ̄·G·x. A 1-D object of N samples; its DFT is k-space;
     the image is the inverse DFT of whatever lines were kept. The object is a row of the ch2 phantom. */
  const gradShift = (GmTm, xmm) => GBAR * 1e6 * GmTm * 1e-3 * xmm * 1e-3;     // Hz
  const KS = { N: 128, fov: 240, row: 0.1 };
  function profile(N, row) { N = N || KS.N; row = row == null ? KS.row : row; const out = []; for (let i = 0; i < N; i++) out.push(phantomAt(-1 + (i + 0.5) * 2 / N, row)); return out; }
  function dft(x) {
    const N = x.length, re = new Float64Array(N), im = new Float64Array(N);
    for (let k = 0; k < N; k++) { let a = 0, b = 0; for (let n = 0; n < N; n++) { const p = -2 * Math.PI * k * n / N; a += x[n] * Math.cos(p); b += x[n] * Math.sin(p); } re[k] = a; im[k] = b; }
    return { re, im };
  }
  function idft(re, im) {
    const N = re.length, out = new Float64Array(N);
    for (let n = 0; n < N; n++) { let a = 0; for (let k = 0; k < N; k++) { const p = 2 * Math.PI * k * n / N; a += re[k] * Math.cos(p) - im[k] * Math.sin(p); } out[n] = a / N; }
    return out;
  }
  // signed frequency index of DFT bin k
  const kIndex = (k, N) => (k <= N / 2 ? k : k - N);
  // which bins are kept: 'centre' keeps the K lines −K/2 ≤ k < K/2 (as a scanner's phase-encode table does);
  // 'edges' drops exactly those (the reader's "drop the centre"); 'skip' keeps every other line (half the scan,
  // the field of view halves and the object wraps). The image is the real part of the inverse DFT.
  function kmask(N, K, mode) {
    const m = new Uint8Array(N), mid = j => j >= -K / 2 && j < K / 2;
    for (let k = 0; k < N; k++) {
      const j = k < N / 2 ? k : k - N;
      if (mode === 'centre') m[k] = mid(j) ? 1 : 0;
      else if (mode === 'edges') m[k] = mid(j) ? 0 : 1;
      else if (mode === 'skip') m[k] = (j % 2 === 0) ? 1 : 0;
      else m[k] = 1;
    }
    return m;
  }
  function kspace(o) {
    const P = Object.assign({ K: 32, mode: 'centre', N: KS.N, obj: null }, o || {});
    const x = P.obj || profile(P.N), F = dft(x), m = kmask(P.N, P.K, P.mode);
    const re = F.re.map((v, k) => v * m[k]), im = F.im.map((v, k) => v * m[k]);
    // skipping every other line keeps the sum over even k only; scaling by 2 restores the amplitude of the folded copy
    const y = idft(re, im).map(v => (P.mode === 'skip' ? 2 * v : v));
    let e = 0; for (let i = 0; i < P.N; i++) e += (y[i] - x[i]) ** 2;
    const kept = m.reduce((s, v) => s + v, 0);
    return { x, y, F, m, kept, rms: Math.sqrt(e / P.N), pixel: P.mode === 'centre' ? KS.fov / Math.min(P.K, P.N) : KS.fov / P.N, timeShare: kept / P.N };
  }
  // the overshoot next to a unit step when only the central K lines are kept (Gibbs)
  function gibbs(K, N) {
    N = N || 512; const step = []; for (let i = 0; i < N; i++) step.push(i >= N / 4 && i < 3 * N / 4 ? 1 : 0);
    const r = kspace({ K, mode: 'centre', N, obj: step });
    return Math.max(...r.y) - 1;
  }

  /* ───────── ch8: PET ─────────
     F-18 half-life 109.8 min; annihilation photons of m_e c²; time-of-flight localisation Δx = cΔt/2. */
  const F18 = 109.8;
  const remaining = (tMin, half) => Math.pow(2, -tMin / (half || F18));
  const ME = 9.1093837e-31, CL = 2.99792458e8, EV = 1.602176634e-19;
  const annihilationKeV = () => ME * CL * CL / EV / 1000;
  const tofCm = ps => CL * ps * 1e-12 / 2 * 100;
  const PET = { mbq: 370, coef: 0.019 };                 // typical adult FDG activity; effective dose per MBq (mSv)
  const petDose = (mbq, coef) => (mbq == null ? PET.mbq : mbq) * (coef == null ? PET.coef : coef);

  /* ───────── ch9: doses in plain units ─────────
     Typical adult effective doses (mSv), checked 2026-12-24 against UKHSA (2026-09) and RadiologyInfo (2025-04); real doses vary
     by machine, body size and protocol, often by a factor of two. */
  const EXAMS = {
    dental: 0.005, limb: 0.001, chest: 0.02, mammo: 0.3, headCT: 2, lowCT: 1.5, chestCT: 7, abdCT: 10,
    pet: petDose(), us: 0, mri: 0
  };
  const BG = 2.4;                 // world-average natural background, mSv per year (UNSCEAR)
  const FLIGHT = 0.005;           // mSv per hour at cruising altitude, a typical mid-latitude figure
  const RISK = 0.05;              // nominal cancer risk per Sv used in radiation protection (ICRP order of magnitude)
  const bgDays = (mSv, bg) => mSv / (bg || BG) * 365;
  const flightHours = (mSv, rate) => mSv / (rate || FLIGHT);
  function year(o) {
    const P = Object.assign({ bg: BG, hours: 20, rate: FLIGHT, exams: [] }, o || {});
    const med = P.exams.reduce((s, k) => s + EXAMS[k], 0), fl = P.hours * P.rate, total = P.bg + fl + med;
    return { bg: P.bg, flight: fl, medical: med, total, medShare: total > 0 ? med / total : 0, medDays: bgDays(med, P.bg),
      nominalRisk: total * 1e-3 * RISK };
  }

  return {
    fmt,
    MU_E, MAT, massMu, mu, transmit, halfValue, XRAY, xray, hounsfield,
    PHANTOM, DISC, phantomAt, projection, CT, ctGeometry, sinogram, rampKernel, filterRow, backproject, truthImage, rmsError, ctRecon,
    TISSUE, C0, impedance, reflect, ECHO, echo, frameRate,
    dopplerShift, nyquistSpeed, aliased,
    GBAR, larmor, excess, RELAX, signal, mz, mxy, weighting, protonsPerMl, scanTime,
    gradShift, KS, profile, dft, idft, kIndex, kmask, kspace, gibbs,
    F18, remaining, annihilationKeV, tofCm, PET, petDose,
    EXAMS, BG, FLIGHT, RISK, bgDays, flightHours, year
  };
});
