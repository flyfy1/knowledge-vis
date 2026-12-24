/* How does radar work: the page's models. Pure functions, no DOM; used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.RadarModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const CL = 299792458, KB = 1.38e-23, RE = 6371;                       // speed of light m/s, Boltzmann (rounded as in the course example), Earth's radius km
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const fmt = (x, d = 0) => { const s = Number(x).toFixed(d), p = s.replace(/^-(0(\.0+)?)$/, '$1').split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.').replace('-', '−'); };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const dB = x => 10 * Math.log10(x), un = d => Math.pow(10, d / 10);

  /* ── ch1: the echo clock ── */
  const range = sec => CL * sec / 2, delay = m => 2 * m / CL;

  /* ── ch2: echo strength. The airport radar of MIT Lincoln Laboratory's course (lecture 2), with its rounded inputs ── */
  const ASR = { P: 1.4e6, G: 2000, lam: 0.1, sigma: 1, R: 111e3, T: 950, B: 1.67e6, L: 6.3, pulses: 21 };
  const snr1 = ({ R = ASR.R, P = ASR.P } = {}) => P * ASR.G * ASR.G * ASR.lam * ASR.lam * ASR.sigma / (Math.pow(4 * Math.PI, 3) * Math.pow(R, 4) * KB * ASR.T * ASR.B * ASR.L);
  const NEED = 20, REF = 50;                                            // the page's own "clearly seen" line (13 dB); both curves are set equal at 50 km
  function echo({ km = 60, times = 1, rain = false } = {}) {
    const ref = snr1({ R: REF * 1e3 }) * ASR.pulses, s = times * ref * Math.pow(REF / km, rain ? 2 : 4), p = rain ? 2 : 4;
    return { s, reach: REF * Math.pow(times * ref / NEED, 1 / p), half: Math.pow(2, p) };
  }

  /* ── ch3: adding echoes. z = sum of N samples, each = amplitude a + complex noise of mean power 1; test |z|²/N > T ── */
  const CELLS = 120, HIDE = 71;
  const threshold = pfa => -Math.log(pfa);                              // noise alone: |z|²/N is exponential with mean 1
  function pd(total, pfa) {                                             // Marcum Q1(√(2·total), √(2T)) as a Poisson mixture
    const T = threshold(pfa); let w = Math.exp(-total), g = Math.exp(-T), term = g, sum = 0;
    if (total > 600) return 1;
    let cum = g; for (let k = 0; k < 4000; k++) { sum += w * cum; w *= total / (k + 1); term *= T / (k + 1); cum += term; if (k > total && w < 1e-16) break; }
    return Math.min(1, sum);
  }
  function listen({ n = 1, db = -8, pfa = 1e-4, seed = 1 } = {}) {
    const U = rng(seed * 7919), snr = un(db), out = [];
    const nz = () => { const r = Math.sqrt(-Math.log(1 - U())), a = 2 * Math.PI * U(); return [r * Math.cos(a), r * Math.sin(a)]; };   // complex, mean power 1
    for (let i = 0; i < CELLS; i++) { let x = 0, y = 0; for (let k = 0; k < n; k++) { const q = nz(); x += q[0]; y += q[1]; } if (i === HIDE) x += n * Math.sqrt(snr); out.push((x * x + y * y) / n); }
    const T = threshold(pfa), over = out.map((v, i) => (v > T ? i : -1)).filter(i => i >= 0);
    return { out, T, hit: over.includes(HIDE), wrong: over.filter(i => i !== HIDE).length, total: snr * n, p: pd(snr * n, pfa), falseAll: 1 - Math.pow(1 - pfa, CELLS - 1) };
  }

  /* ── ch4: output of the matched filter, amplitude, against distance offset x (m). Plain pulse: a triangle. Swept pulse: its exact envelope ── */
  const PULSE = { short: 1e-6, long: 10e-6 };
  function envelope(kind, x, B) {
    const T = kind === 'short' ? PULSE.short : PULSE.long, t = Math.abs(delay(x)); if (t >= T) return 0;
    if (kind !== 'sweep') return 1 - t / T;
    const q = Math.PI * B * t * (1 - t / T); return q < 1e-9 ? 1 - t / T : Math.abs(Math.sin(q) / (Math.PI * B * t));
  }
  const sweepB = (kind, B) => (kind === 'sweep' ? B : 1 / (kind === 'short' ? PULSE.short : PULSE.long)), resolve = (kind, B) => CL / (2 * sweepB(kind, B));
  const pair = (kind, B, sep, x) => Math.hypot(envelope(kind, x + sep / 2, B), envelope(kind, x - sep / 2, B));      // two equal targets, echoes a quarter cycle apart, so powers add
  function split(kind, B, sep) {                                        // depth of the valley midway: amplitude there against the lower peak
    let top = 0; for (let i = 0; i <= 400; i++) top = Math.max(top, pair(kind, B, sep, sep / 2 * (0.5 + i / 400)));
    return pair(kind, B, sep, 0) / top;
  }

  /* ── ch5: one pulse rate ── */
  const LAM = { s: 0.10, x: 0.032 };
  function fold({ prf = 1300, lam = LAM.s, km = 90, v = 20 } = {}) {
    const rmax = CL / (2 * prf) / 1e3, vmax = lam * prf / 4, r = km % rmax, w = Math.abs(v) <= vmax ? v : v - 2 * vmax * Math.round(v / (2 * vmax));
    return { rmax, vmax, r, v: w, farOk: km < rmax, fastOk: Math.abs(v) <= vmax, trip: Math.floor(km / rmax) + 1 };
  }

  /* ── ch6: rain. Z = a·R^b; Z in mm⁶/m³, R in mm/h ── */
  const ZR = { mp: [200, 1.6], conv: [300, 1.4], trop: [250, 1.2] };
  const rain = (dbz, k = 'mp') => Math.pow(un(dbz) / ZR[k][0], 1 / ZR[k][1]);
  /* beam height, km, above the antenna: distance along the beam km, tilt degrees, 4/3 of the Earth's radius */
  const beam = (km, tilt = 0.5) => Math.sqrt(km * km + Math.pow(4 / 3 * RE, 2) + 2 * km * (4 / 3 * RE) * Math.sin(tilt * Math.PI / 180)) - 4 / 3 * RE;

  /* ── ch7: a car's swept radar (example values of the Texas Instruments paper) ── */
  const CAR = { f: 77e9, B: 4e9, T: 40e-6 };
  const tone = m => CAR.B / CAR.T * delay(m), carLam = CL / CAR.f, carV = carLam / (4 * CAR.T);

  /* ── ch8: Sentinel-1 ── */
  const S1 = { f: 5.405e9 }; S1.lam = CL / S1.f; const LBAND = 0.24;
  function decode(Q) {
    const bin = typeof Buffer !== 'undefined' && Buffer.from ? Buffer.from(Q.b64, 'base64') : Uint8Array.from(atob(Q.b64), ch => ch.charCodeAt(0)), a = new Int16Array(Q.nx * Q.ny);
    for (let i = 0; i < a.length; i++) { const v = bin[2 * i] | (bin[2 * i + 1] << 8); a[i] = v > 32767 ? v - 65536 : v; } return a;
  }
  const ROW = 53, FROM = 0;
  function walk(Q, a, col) {                                            // from the west edge along one row; stops being countable at the first gap
    const v0 = a[ROW * Q.nx + FROM], v = a[ROW * Q.nx + col]; let gap = false; for (let i = FROM; i <= col; i++) if (a[ROW * Q.nx + i] === Q.none) gap = true;
    return { none: v === Q.none, gap, mm: v - v0, km: col * kmx(Q) };
  }
  const kmx = Q => (Q.east - Q.west) / Q.nx * 111.32 * Math.cos((Q.south + Q.north) / 2 * Math.PI / 180), kmy = Q => (Q.north - Q.south) / Q.ny * 111.13;

  return { CL, KB, RE, clamp, fmt, rng, dB, un, range, delay, ASR, snr1, NEED, REF, echo, CELLS, HIDE, threshold, pd, listen, PULSE, envelope, sweepB, resolve, pair, split, LAM, fold, ZR, rain, beam, CAR, tone, carLam, carV, S1, LBAND, decode, ROW, walk, kmx, kmy };
});
