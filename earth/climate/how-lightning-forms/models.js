/* How does lightning form: the page's models. Pure functions, no DOM; used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.LightningModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const K = 8.9875e9, C_SOUND = 343;
  const fmt = (x, d = 0) => { const s = Number(x).toFixed(d), p = s.replace(/^-(0(\.0+)?)$/, '$1').split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.').replace('-', '−'); };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const gauss = U => Math.sqrt(-2 * Math.log(1 - U())) * Math.cos(2 * Math.PI * U());

  /* ── ch1: three point charges above flat, conducting ground. Own settings: main charges as in early balloon soundings (−20 C, +24 C), heights chosen here ── */
  const CLOUD = { low: 1, lowH: 2.5, neg: -20, negH: 6, pos: 24, posH: 10, fair: 0.1 };          // C, km; fair-weather field in kV/m
  const layers = ({ low = CLOUD.low, negH = CLOUD.negH } = {}) => [{ q: low, h: CLOUD.lowH }, { q: CLOUD.neg, h: negH }, { q: CLOUD.pos, h: CLOUD.posH }];
  /* field at the ground, kV/m, counted upwards: > 0 pulls positive charge to the surface. Each charge plus its mirror image below the ground */
  const groundField = (ls, r) => ls.reduce((s, c) => s - 2 * K * c.q * c.h * 1e3 / Math.pow((c.h * c.h + r * r) * 1e6, 1.5), 0) / 1e3;
  /* which charge decides at distance r: 'low' when the field would point the other way without the patch at the base */
  const cause = (ls, r) => { const e = groundField(ls, r); return Math.abs(e) < CLOUD.fair ? 'zero' : e > 0 ? 'pos' : groundField(ls.slice(1), r) > 0 ? 'low' : 'far'; };
  /* field anywhere on the axis, kV/m, upwards, images included */
  const axisField = (ls, z) => ls.reduce((s, c) => { const a = (z - c.h) * 1e3, b = (z + c.h) * 1e3; return s + K * c.q * Math.sign(a) / (a * a) - K * c.q / (b * b); }, 0) / 1e3;
  function flips(ls, far = 30) { const out = []; let p = groundField(ls, 0); for (let r = 0.01; r <= far; r += 0.01) { const e = groundField(ls, r); if (e * p < 0) out.push(r); p = e; } return out; }

  /* ── ch2: measured cloud fields against the field that breaks down air, V/m (Rakov and Uman 2016, chapter abstract) ── */
  const FIELD = { fair: 100, usual: [1e5, 2e5], record: 4e5, air: 1e6 };

  /* ── ch2: a branching path on a grid (dielectric breakdown model): each new cell is a free neighbour of the path, chosen with weight (pull)^eta ── */
  function solve(V, fixed, W, H, sweeps) {                                                        // Laplace, Gauss–Seidel with over-relaxation; closed sides
    const w = 1.6;
    for (let s = 0; s < sweeps; s++) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x; if (fixed[i]) continue;
      const a = x ? V[i - 1] : V[i + 1], b = x < W - 1 ? V[i + 1] : V[i - 1], c = y ? V[i - W] : V[i + W], d = y < H - 1 ? V[i + W] : V[i - W];
      V[i] += w * ((a + b + c + d) / 4 - V[i]);
    }
  }
  function grow({ eta = 1, seed = 1, W = 61, H = 61, radial = false, max = 1e9, sweeps = 3, start = 400 } = {}) {
    const U = rng(seed), V = new Float64Array(W * H), fixed = new Uint8Array(W * H), par = new Int32Array(W * H).fill(-1), inP = new Uint8Array(W * H), cand = new Map(), cells = [];
    const cx = (W - 1) / 2, cy = (H - 1) / 2, goal = i => (radial ? Math.hypot(i % W - cx, Math.floor(i / W) - cy) >= cx - 0.5 : i >= W * (H - 1));
    for (let i = 0; i < W * H; i++) { if (goal(i)) { fixed[i] = 1; V[i] = 1; } else V[i] = radial ? 0.5 : Math.floor(i / W) / (H - 1); }
    const add = (i, p) => {
      inP[i] = 1; fixed[i] = 1; V[i] = 0; par[i] = p; cells.push(i); cand.delete(i);
      const x = i % W, y = Math.floor(i / W); if (x) see(i - 1, i); if (x < W - 1) see(i + 1, i); if (y) see(i - W, i); if (y < H - 1) see(i + W, i);
    };
    const see = (j, i) => { if (!inP[j] && !cand.has(j)) cand.set(j, i); };
    add(radial ? cy * W + cx : cx, -1); if (eta > 0) solve(V, fixed, W, H, start);
    let end = -1;
    while (cells.length < max && cand.size) {
      let sum = 0; const js = [], ws = []; for (const j of cand.keys()) { const g = eta === 0 ? 1 : Math.pow(Math.max(V[j], 1e-12), eta); js.push(j); ws.push(g); sum += g; }
      let u = U() * sum, k = 0; while (k < js.length - 1 && (u -= ws[k]) > 0) k++;
      const j = js[k], hit = goal(j); add(j, cand.get(j)); if (hit) { end = j; break; }
      if (eta > 0) solve(V, fixed, W, H, sweeps);
    }
    const main = []; for (let i = end; i >= 0; i = par[i]) main.push(i); main.reverse();
    return { W, H, cells, par, main, end, V, wasted: end >= 0 ? 1 - main.length / cells.length : 0, detour: end >= 0 ? (main.length - 1) / (H - 1) : 0 };
  }

  /* ── ch6: forty flashes of one storm that stays where it is. Each lands at random round the centre; spread set so that successive flashes are 9 km apart in the middle case ── */
  const SEP = 9, SIGMA = SEP / (Math.SQRT2 * Math.sqrt(2 * Math.log(2)));                          // Lopez and Holle 1998, quoted by the US National Weather Service
  function storm({ centre = 10, seed = 1, n = 40 } = {}) {
    const U = rng(seed * 7919 + 13), pts = []; for (let i = 0; i < n; i++) pts.push([centre + SIGMA * gauss(U), SIGMA * gauss(U)]);
    const d = pts.map(p => Math.hypot(p[0], p[1])); let closer = 0; for (let i = 1; i < n; i++) if (d[i] < d[i - 1]) closer++;
    return { pts, d, closer, pairs: n - 1 };
  }
  const lag = km => km * 1e3 / C_SOUND;                                                            // seconds from flash to thunder

  /* ── ch5: thunder from a crooked channel. The listener stands at the origin; every 10 m of channel gives one pulse at the same moment ── */
  const CH = { top: 6, run: 10, step: 10 };                                                        // km, km, m; own settings
  function channel({ shape = 'up', dist = 3, crook = 0.5, seed = 4 } = {}) {
    const way = shape === 'cloud' ? [[dist, 0, CH.top], [dist + CH.run, 0, CH.top]] : shape === 'away' ? [[dist, 0, 0], [dist, 0, CH.top], [dist + CH.run, 0, CH.top]] : [[dist, 0, 0], [dist, 0, CH.top]];
    const len = []; let L = 0; for (let i = 1; i < way.length; i++) { L += Math.hypot(...way[i].map((v, k) => v - way[i - 1][k])); len.push(L); }
    const U = rng(seed), N = Math.round(L / 0.2), dev = [[0, 0, 0]]; for (let i = 1; i <= N; i++) dev.push(dev[i - 1].map(v => v * 0.93 + gauss(U) * 0.11));   // kinks every 200 m
    const pts = [], M = Math.round(L * 1e3 / CH.step);
    for (let i = 0; i <= M; i++) {
      const s = L * i / M; let k = 0; while (k < len.length - 1 && s > len[k]) k++; const s0 = k ? len[k - 1] : 0, a = (s - s0) / (len[k] - s0), q = s / 0.2, j = Math.min(N - 1, Math.floor(q)), b = q - j;
      const p = way[k].map((v, m) => v + a * (way[k + 1][m] - v) + crook * (dev[j][m] + b * (dev[j + 1][m] - dev[j][m]))); p[2] = Math.max(0, p[2]); pts.push(p);
    }
    return pts;
  }
  function thunder(o = {}) {
    const pts = channel(o), r = pts.map(p => Math.hypot(...p)); let near = Infinity, far = 0; for (const x of r) { near = Math.min(near, x); far = Math.max(far, x); }
    const t0 = lag(near), t1 = lag(far), dt = 0.1, bins = new Float64Array(Math.floor((t1 - t0) / dt) + 1);
    for (const x of r) bins[Math.floor((lag(x) - t0) / dt)] += 1 / (x * x);                       // sound energy falls with the square of the distance
    let peak = 0; for (let i = 0; i < bins.length; i++) if (bins[i] > bins[peak]) peak = i;
    return { pts, near, far, t0, t1, dur: t1 - t0, dt, bins, peak: t0 + (peak + 0.5) * dt };
  }
  /* synthetic sound of the same arrivals: noise whose strength follows the bins, muffled, never louder than LOUD */
  const LOUD = 0.15;
  function rumble(T, rate = 11025, seed = 9) {
    const U = rng(seed), n = Math.ceil((T.dur + 0.6) * rate), out = new Float32Array(n); let mx = 0, a = 0, b = 0, env = 0, top = 0; for (const x of T.bins) mx = Math.max(mx, x);
    for (let i = 0; i < n; i++) { const k = Math.floor(i / rate / T.dt), e = k < T.bins.length ? Math.sqrt(T.bins[k] / mx) : 0; env += (e - env) * 0.004; a += (U() * 2 - 1 - a) * 0.06; b += (a - b) * 0.06; out[i] = b * env; top = Math.max(top, Math.abs(out[i])); }
    for (let i = 0; i < n; i++) out[i] *= LOUD / top;
    return out;
  }

  /* ── ch8: rolling sphere over one slice through a garden: a tree, a house, a rod on the ridge. Lengths in metres ── */
  const radius = I => 10 * Math.pow(I, 0.65);                                                     // I: peak current in kA
  const LEVELS = [[3, 20], [5, 30], [10, 45], [16, 60]];                                           // IEC 62305: smallest current, sphere radius
  const YARD = { tree: [30, 12, 4], house: [70, 86, 5, 9], ridge: 78, x0: 0, x1: 120 };
  const CURRENTS = [2, 3, 5, 10, 16, 30, 60, 100];
  function skyline(rod = 3) {                                                                      // sample points that a sphere may touch
    const p = [], Y = YARD, [a, b, wall, top] = Y.house;
    for (let x = -260; x <= 380; x += 0.5) p.push({ x, y: 0, k: x > a && x < b ? 'in' : 'ground' });
    for (let y = 0; y <= Y.tree[1]; y += 0.5) p.push({ x: Y.tree[0], y, k: 'tree' });
    for (let y = 0; y <= wall; y += 0.5) p.push({ x: a, y, k: 'wall' }, { x: b, y, k: 'wall' });
    for (let x = a; x <= b + 1e-9; x += 0.25) p.push({ x, y: top - (top - wall) * Math.abs(x - Y.ridge) / (Y.ridge - a), k: 'roof' });
    if (rod > 0) p.push({ x: Y.ridge, y: top + rod, k: 'rod' });
    return p.filter(q => q.k !== 'in');
  }
  function roll({ I = 10, rod = 3 } = {}) {
    const r = radius(I), P = skyline(rod), path = [], hit = new Set();
    for (let x = -30; x <= 150 + 1e-9; x += 0.25) {
      let best = -1, z = -Infinity; for (let i = 0; i < P.length; i++) { const d = x - P[i].x; if (Math.abs(d) > r) continue; const h = P[i].y + Math.sqrt(r * r - d * d); if (h > z) { z = h; best = i; } }
      path.push([x, z]); hit.add(best);
      for (let i = 0; i < P.length; i++) { const d = x - P[i].x; if (Math.abs(d) <= r && P[i].y + Math.sqrt(r * r - d * d) > z - 0.004) hit.add(i); }
    }
    const touched = [...hit].map(i => P[i]);
    return { r, path, touched, roof: touched.some(p => p.k === 'roof' || p.k === 'wall'), rodHit: touched.some(p => p.k === 'rod'), tree: touched.some(p => p.k === 'tree') };
  }

  /* ── ch7: energy of a flash and of a year of flashes ── */
  const FLASH = { J: 1e9, us: 20e6, usArea: 8.08e6, mara: 233, world: 44 };                         // J; ground flashes a year, 48 states; km²; flashes per km² a year, cloud and ground; flashes a second worldwide
  const PV = 1300 / 8766 * 1e3;                                                                    // W: 1 kW of panels giving 1,300 kWh a year, as in how-a-solar-cell-works ch5
  const KWH = 3.6e6, YEAR = 365.25 * 86400, LITRE = 4186 * 80 / KWH;                                // kWh to heat a litre of water from 20 to 100 °C
  function harvest({ GJ = 1, dens = 2.5, share = 1 } = {}) { const J = GJ * 1e9; return { kwh: J / KWH, litres: J / KWH / LITRE, watts: J * dens * share / YEAR, lamps: J * dens * share / YEAR / 10, yearKwh: J * dens * share / KWH }; }

  return { K, C_SOUND, fmt, rng, gauss, CLOUD, layers, groundField, cause, axisField, flips, FIELD, solve, grow, SEP, SIGMA, storm, lag, CH, channel, thunder, LOUD, rumble, radius, LEVELS, YARD, CURRENTS, skyline, roll, FLASH, PV, KWH, YEAR, LITRE, harvest };
});
