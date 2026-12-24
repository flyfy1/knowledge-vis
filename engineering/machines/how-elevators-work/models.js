/* How elevators work: every number the labs and the prose show. No DOM, no text. Browser: window.LiftModels; Node: module.exports. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.LiftModels = m; })(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const G = 9.81;
  const fmt = (x, d = 0) => { const s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return s.join('.'); };

  /* the example lift used in the labs of chapters 2, 3 and 8 (own choice, kg) */
  const CAR = 1000, RATED = 1000;

  /* ch2: weight on the car side minus counterweight, kg */
  const imbalance = (load, cw) => CAR + load - cw;
  const worst = cw => Math.max(Math.abs(imbalance(0, cw)), Math.abs(imbalance(RATED, cw)));
  const liftWork = (dm, h) => dm * G * h; // J

  /* ch3: friction factor for the groove; beta = undercut angle, gamma = groove angle, radians (Mellor eq. 18; Revitt's general form) */
  const groove = (beta, gamma = 0) => 4 * (Math.cos(gamma / 2) - Math.sin(beta / 2)) / (Math.PI - beta - gamma - Math.sin(beta) + Math.sin(gamma));
  const rad = d => d * Math.PI / 180;
  const SHAPE = { flat: 1, round: groove(0), cut: groove(rad(105)) };
  const gripLimit = (mu, shape, wrapDeg) => Math.exp(mu * SHAPE[shape] * rad(wrapDeg));
  /* tension ratio, heavier side over lighter side, when the machine accelerates at a in the direction that is worse */
  function tensionRatio(load, cw, a) { const m1 = CAR + load, hi = Math.max(m1, cw), lo = Math.min(m1, cw); return hi * (G + a) / (lo * (G - a)); }

  /* ch4, ch5: California Title 8. Rated speed, governor trip limit (3036), rope safety factor (3042, 1:1 roping), stopping distances (3035), in ft/min and ft */
  const FPM = 0.3048 / 60, FT = 0.3048;
  const CLASS = {
    slow: { rated: 200, trip: 280, factor: 8.6, dmin: 4 / 12, dmax: 1 + 10 / 12 },
    mid: { rated: 500, trip: 625, factor: 10.25, dmin: 1 + 8 / 12, dmax: 5 + 8 / 12 },
    fast: { rated: 1000, trip: 1200, factor: 11.55, dmin: 6.25, dmax: 18.5 }
  };
  const DELAY = 0.1, PIT = 30; // own choices: seconds from trip to bite, metres of shaft below the car
  const left = (F, n, cut) => F * (n - cut) / n;
  /* car going down at rated speed when support is lost; free fall to the trip speed, DELAY more, then a constant net deceleration of b·g */
  function fall(cls, b, gear) {
    const c = CLASS[cls], v0 = c.rated * FPM, vt = c.trip * FPM, vp = vt + G * DELAY, d1 = (vp * vp - v0 * v0) / 2 / G, a = b * G, d2 = vp * vp / 2 / a;
    if (!gear) { const v = Math.sqrt(v0 * v0 + 2 * G * PIT); return { v0, vt, stops: false, v, d: PIT, t: (v - v0) / G }; }
    return { v0, vt, vp, stops: true, d1, d2, d: d1 + d2, t: (vp - v0) / G + vp / a, kin: vp * vp / 2, pot: G * d2, work: (G + a) * d2 }; // energies per kg
  }
  const speedAt = (r, x) => (!r.stops || x <= r.d1 ? Math.sqrt(r.v0 * r.v0 + 2 * G * x) : Math.sqrt(Math.max(0, r.vp * r.vp * (1 - (x - r.d1) / r.d2))));

  /* ch6: a jump inside a car in free fall from rest; t = seconds before the car lands, room = space above the head */
  const ROOM = 0.6;
  function jump(H, j, t) {
    const v = Math.sqrt(2 * G * H), u = Math.sqrt(2 * G * j), hit = u * t > ROOM; // in the car's frame the jumper drifts up at u
    const gap = hit ? ROOM : u * t, down = hit ? v : v - u; // height of the feet above the floor and speed towards the ground when the car lands; after hitting the ceiling you move with it
    const land = Math.sqrt(down * down + 2 * G * gap);
    return { v, u, hit, gap, land, same: land * land / 2 / G, best: v - u, bestH: (v - u) * (v - u) / 2 / G, window: u ? ROOM / u : Infinity };
  }

  /* ch8: hoist ropes. S = breaking load of one rope (N), w = kg per metre. rope: Certlift 8F, 13 mm; wire and carbon: the bridge page's materials, same breaking load */
  const S13 = 74300;
  const ROPE = { rope: { S: S13, w: 0.575 }, wire: { S: S13, w: S13 / (1770e6 / 7850) }, carbon: { S: S13, w: S13 / (2500e6 / 1600) } };
  const breakLength = k => ROPE[k].S / (ROPE[k].w * G);
  function hoist(k, H, F) {
    const R = ROPE[k], W = CAR + RATED, max = breakLength(k) / F, share = H / max;
    if (share >= 1) return { max, share, n: Infinity, mass: Infinity, ok: false };
    const n = Math.max(3, Math.ceil(F * W * G / (R.S - F * R.w * H * G) - 1e-9)), mass = n * R.w * H;
    return { max, share, n, mass, of: mass / (mass + W), factor: n * R.S / ((W + mass) * G), ok: true };
  }
  const idealMass = (k, H, F) => { const s = H / (breakLength(k) / F); return s < 1 ? (CAR + RATED) * s / (1 - s) : Infinity; };

  /* ch9: morning peak. Building and timings of the example in Sorsa, Table A1 */
  const B = { N: 13, tv: 1.6, ts: 10.8, tp: 1, P: 16, PC: 20 };
  const stopsMean = (N, P) => N * (1 - Math.pow(1 - 1 / N, P));
  const highMean = (N, P) => { let s = 0; for (let i = 1; i < N; i++) s += Math.pow(i / N, P); return N - s; };
  const roundTrip = (H, S, P, b = B) => 2 * H * b.tv + (S + 1) * b.ts + 2 * P * b.tp;
  const capacity5 = (L, N = B.N, P = B.P) => 300 * P * L / roundTrip(highMean(N, P), stopsMean(N, P), P);
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function arrivals(rate, T, N, seed) { const r = rng(seed), out = []; let t = 0; for (;;) { t -= Math.log(1 - r()) / rate; if (t >= T) return out; out.push({ t, f: 1 + Math.floor(r() * N) }); } }
  /* L cars, passengers in order of arrival. A free car takes those waiting. rule 'all': first come, first served, any floor.
     rule 'group': the longest-waiting passenger's floor, then floors in the order their first passenger came, up to b.Z floors in all. */
  function serve(people, L, rule, b = B) {
    const free = new Array(L).fill(0), q = people.map((p, i) => Object.assign({ i }, p)), done = [], trips = [];
    let wait = q;
    while (wait.length) {
      let c = 0; for (let i = 1; i < L; i++) if (free[i] < free[c]) c = i;
      const T = Math.max(free[c], wait[0].t), here = []; for (const p of wait) { if (p.t > T) break; here.push(p); }
      let take;
      if (rule === 'group') { const fl = []; for (const p of here) if (!fl.includes(p.f) && fl.length < b.Z) fl.push(p.f); take = here.filter(p => fl.includes(p.f)).slice(0, b.PC); }
      else take = here.slice(0, b.PC);
      const got = new Set(take.map(p => p.i)), fs = [...new Set(take.map(p => p.f))].sort((x, y) => x - y), n = take.length;
      let t = T + n * b.tp + b.ts, prev = 0; const path = [[T, 0], [t, 0]]; // boarding, doors and start at the lobby
      for (const f of fs) { t += (f - prev) * b.tv; prev = f; path.push([t, f]); const m = take.filter(p => p.f === f); for (const p of m) done.push({ w: T - p.t, j: t + m.length * b.tp - p.t, t: p.t }); t += m.length * b.tp + b.ts; path.push([t, f]); }
      t += prev * b.tv; path.push([t, 0]); trips.push({ c, T, end: t, fs, n, path }); free[c] = t; wait = wait.filter(p => !got.has(p.i));
    }
    return { done, trips };
  }
  const RUSH = 1800, DAYS = 30;
  const mean = (a, k) => (a.length ? a.reduce((s, x) => s + x[k], 0) / a.length : 0);
  /* average over DAYS seeded mornings, each a half-hour rush; everyone who came is carried */
  function morning(per5, L, rule) {
    const b = Object.assign({ Z: 3 }, B), all = [], trips = []; let first = null, late = 0;
    for (let d = 0; d < DAYS; d++) { const r = serve(arrivals(per5 / 300, RUSH, b.N, 20261224 + d), L, rule, b); if (!d) first = r; for (const x of r.done) all.push(x); for (const x of r.trips) trips.push({ s: x.fs.length, n: x.n }); }
    const s = [...all].map(x => x.w).sort((x, y) => x - y); late = s[Math.floor(0.95 * s.length)] || 0;
    return { wait: mean(all, 'w'), journey: mean(all, 'j'), p95: late, stops: mean(trips, 's'), load: mean(trips, 'n'), first };
  }
  const cache = new Map();
  const peak = (per5, L, rule) => { const k = per5 + '|' + L + '|' + rule; if (!cache.has(k)) cache.set(k, morning(per5, L, rule)); return cache.get(k); };

  return { G, fmt, CAR, RATED, imbalance, worst, liftWork, groove, rad, SHAPE, gripLimit, tensionRatio, FPM, FT, CLASS, DELAY, PIT, left, fall, speedAt, ROOM, jump, ROPE, breakLength, hoist, idealMass, B, stopsMean, highMean, roundTrip, capacity5, rng, arrivals, serve, RUSH, DAYS, peak };
});
