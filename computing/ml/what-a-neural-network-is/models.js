/* What is a neural network: pure models, no DOM. UMD: window.NetModels in the page, module.exports in Node.
   Every random number comes from a seeded generator, so each run repeats exactly. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.NetModels = m; })(typeof window !== 'undefined' ? window : globalThis, () => {
'use strict';
const M = {};
M.clamp = (x, a, b) => Math.min(b, Math.max(a, x));
M.fmt = (x, d = 0) => {
  let s = Math.abs(x).toFixed(d); const neg = x < 0 && Number(s) !== 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '−' : '') + p.join('.');
};
M.rng = seed => {
  let a = seed >>> 0;
  const u = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
  return { u, n, between: (lo, hi) => lo + (hi - lo) * u(), int: k => Math.floor(u() * k) };
};
M.relu = x => (x > 0 ? x : 0);
M.sigmoid = x => 1 / (1 + Math.exp(-x));
M.step = x => (x > 0 ? 1 : 0);

/* ───────── ch2: one neuron ───────── */
// Invented data. x = [how deep the thump sounds, how yellow the ground spot is], both 0–10; label 1 = ripe.
M.MELONS = [
  [1.2, 2.1, 0], [2.4, 1.0, 0], [0.9, 4.6, 0], [3.1, 3.2, 0], [4.6, 1.6, 0], [2.0, 6.1, 0], [5.4, 2.6, 0], [3.8, 4.4, 0], [1.4, 7.4, 0], [6.6, 1.2, 0],
  [8.6, 7.9, 1], [7.4, 8.8, 1], [9.1, 5.2, 1], [6.2, 7.0, 1], [7.9, 4.9, 1], [5.1, 8.3, 1], [8.8, 3.4, 1], [6.9, 5.8, 1], [4.2, 9.2, 1], [5.6, 6.1, 1]
];
M.XORPTS = [[1, 1, 0], [9, 9, 0], [1, 9, 1], [9, 1, 1]];
M.NEURON = { w1: 1, w2: 0, b: -3 };
M.sumOf = (P, x, y) => P.w1 * x + P.w2 * y + P.b;
M.score = (P, pts) => pts.filter(p => (M.sumOf(P, p[0], p[1]) > 0 ? 1 : 0) === p[2]).length;
// Rosenblatt's rule: look at the examples in turn; on a mistake, add (or subtract) that example to the weights.
M.PERC = { rate: 0.1, bScale: 10 };
M.percStep = (P, pts, from = 0) => {
  for (let k = 0; k < pts.length; k++) {
    const i = (from + k) % pts.length, p = pts[i];
    const out = M.sumOf(P, p[0], p[1]) > 0 ? 1 : 0;
    if (out !== p[2]) {
      const e = (p[2] - out) * M.PERC.rate;
      return { P: { w1: P.w1 + e * p[0], w2: P.w2 + e * p[1], b: P.b + e * M.PERC.bScale }, at: i, next: (i + 1) % pts.length };
    }
  }
  return null; // no mistakes left
};
M.percRun = (P, pts, max = 1000) => {
  let from = 0, n = 0, best = M.score(P, pts);
  while (n < max) { const r = M.percStep(P, pts, from); if (!r) return { P, n, done: true, best }; P = r.P; from = r.next; n++; best = Math.max(best, M.score(P, pts)); }
  return { P, n, done: false, best };
};

/* ───────── ch3: XOR with a 2-2-1 network ───────── */
M.XOR = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
// Hand-set solution (Goodfellow, Bengio & Courville, ch. 6): h1 = relu(x1+x2), h2 = relu(x1+x2−1), y = h1 − 2 h2
M.xorHand = (a, b) => { const h1 = M.relu(a + b), h2 = M.relu(a + b - 1); return { h1, h2, y: h1 - 2 * h2 }; };
M.XT = { seed: 1, steps: 4000, lr: 0.5, every: 20 };
// p = [w11,w12,b1, w21,w22,b2, v1,v2,c]; hidden gate tanh (or none), output sigmoid, cross-entropy, full-batch gradient descent
M.xorFwd = (p, a, b, gate) => {
  const g = gate ? Math.tanh : x => x;
  const h1 = g(p[0] * a + p[1] * b + p[2]), h2 = g(p[3] * a + p[4] * b + p[5]);
  return { h1, h2, y: M.sigmoid(p[6] * h1 + p[7] * h2 + p[8]) };
};
M.xorLoss = (p, gate) => M.XOR.reduce((s, [a, b, t]) => { const y = M.clamp(M.xorFwd(p, a, b, gate).y, 1e-12, 1 - 1e-12); return s - (t ? Math.log(y) : Math.log(1 - y)); }, 0) / 4;
M.xorGrad = (p, gate) => {
  const d = new Array(9).fill(0);
  for (const [a, b, t] of M.XOR) {
    const f = M.xorFwd(p, a, b, gate), e = (f.y - t) / 4;
    const e1 = e * p[6] * (gate ? 1 - f.h1 * f.h1 : 1), e2 = e * p[7] * (gate ? 1 - f.h2 * f.h2 : 1);
    d[0] += e1 * a; d[1] += e1 * b; d[2] += e1; d[3] += e2 * a; d[4] += e2 * b; d[5] += e2; d[6] += e * f.h1; d[7] += e * f.h2; d[8] += e;
  }
  return d;
};
M.xorTrain = (o = {}) => {
  const { seed, steps, lr, every, gate } = Object.assign({ gate: true }, M.XT, o), r = M.rng(seed * 7919);
  let p = Array.from({ length: 9 }, () => r.n());
  const snaps = [{ step: 0, p: p.slice(), loss: M.xorLoss(p, gate) }];
  for (let s = 1; s <= steps; s++) { const d = M.xorGrad(p, gate); p = p.map((v, i) => v - lr * d[i]); if (s % every === 0) snaps.push({ step: s, p: p.slice(), loss: M.xorLoss(p, gate) }); }
  const right = M.XOR.filter(([a, b, t]) => (M.xorFwd(p, a, b, gate).y > 0.5 ? 1 : 0) === t).length;
  return { snaps, p, gate, loss: M.xorLoss(p, gate), right };
};
M.xorRate = (n, gate = true) => { let ok = 0; for (let s = 1; s <= n; s++) if (M.xorTrain({ seed: s, gate, every: 4000 }).right === 4) ok++; return ok; };

/* ───────── ch4: one hidden layer fits a curve ───────── */
M.FIT = { n: 81, seed: 1, lr: 0.01, steps: 6000, width: 8, widths: [1, 2, 4, 8, 16, 32] };
M.fitX = i => -1 + 2 * i / (M.FIT.n - 1);
M.TARGETS = {
  wave: x => 0.55 * Math.sin(5 * x) + 0.25 * Math.cos(9 * x),
  step: x => (x < -0.35 ? -0.6 : x < 0.3 ? 0.55 : -0.1),
  bump: x => 1.2 * Math.exp(-18 * x * x) - 0.5
};
M.targetArr = k => Array.from({ length: M.FIT.n }, (_, i) => M.TARGETS[k](M.fitX(i)));
// f(x) = c + s·x·0 + Σ v_i · relu(w_i x + b_i); Adam on the mean squared error over the 81 points
M.fitNet = (N, target, o = {}) => {
  const { seed, lr } = Object.assign({}, M.FIT, o), r = M.rng(seed * 104729 + N);
  const w = new Float64Array(N), b = new Float64Array(N), v = new Float64Array(N); let c = 0;
  for (let i = 0; i < N; i++) { const k = -1 + 2 * (i + r.u()) / N, s = r.u() < 0.5 ? -1 : 1; w[i] = s * r.between(0.8, 1.6); b[i] = -w[i] * k; v[i] = r.n() * 0.3 / Math.sqrt(N); }
  const P = 3 * N + 1, m = new Float64Array(P), q = new Float64Array(P), g = new Float64Array(P);
  const S = { N, step: 0, target, w, b, v };
  S.f = x => { let y = c; for (let i = 0; i < N; i++) { const z = w[i] * x + b[i]; if (z > 0) y += v[i] * z; } return y; };
  S.rmse = () => { let s = 0; for (let i = 0; i < M.FIT.n; i++) { const e = S.f(M.fitX(i)) - S.target[i]; s += e * e; } return Math.sqrt(s / M.FIT.n); };
  S.folds = () => { const out = []; for (let i = 0; i < N; i++) { const k = -b[i] / w[i]; if (k > -1 && k < 1) out.push(k); } return out.sort((x, y) => x - y); };
  S.params = P;
  S.run = n => {
    for (let t = 0; t < n; t++) {
      g.fill(0);
      for (let j = 0; j < M.FIT.n; j++) {
        const x = M.fitX(j), e = 2 * (S.f(x) - S.target[j]) / M.FIT.n;
        for (let i = 0; i < N; i++) { const z = w[i] * x + b[i]; if (z > 0) { g[i] += e * v[i] * x; g[N + i] += e * v[i]; g[2 * N + i] += e * z; } }
        g[3 * N] += e;
      }
      S.step++;
      const l = lr * (S.step > 0.6 * M.FIT.steps ? 0.2 : 1), c1 = 1 - Math.pow(0.9, S.step), c2 = 1 - Math.pow(0.999, S.step);
      for (let i = 0; i < P; i++) {
        m[i] = 0.9 * m[i] + 0.1 * g[i]; q[i] = 0.999 * q[i] + 0.001 * g[i] * g[i];
        const d = l * (m[i] / c1) / (Math.sqrt(q[i] / c2) + 1e-8);
        if (i < N) w[i] -= d; else if (i < 2 * N) b[i - N] -= d; else if (i < 3 * N) v[i - 2 * N] -= d; else c -= d;
      }
    }
    return S;
  };
  return S;
};
// Staircase guarantee: a curve never steeper than K on an interval of length L, cut into n steps, is missed by at most K·L/(2n)
M.stair = (K, L, n) => K * L / (2 * n);

/* ───────── ch5: softmax and cross-entropy ───────── */
M.SOFT = { z: [3, 1.5, 0.5, -1], T: 1, truth: 0 };
M.softmax = (z, T = 1) => { const mx = Math.max(...z), e = z.map(v => Math.exp((v - mx) / T)), s = e.reduce((a, b) => a + b, 0); return e.map(v => v / s); };
M.xent = (p, k) => -Math.log(Math.max(p[k], 1e-300));
// how the loss changes when each score is raised a little: (p − truth)/T
M.softGrad = (z, T, k) => M.softmax(z, T).map((p, i) => (p - (i === k ? 1 : 0)) / T);

/* ───────── ch1, 6, 7: digits drawn by a program ───────── */
const arc = (cx, cy, rx, ry, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
// Strokes in a unit box, x to the right, y down; several ways of writing most digits.
M.GLYPHS = [
  [[arc(.5, .5, .3, .45, -90, 270, 24)], [arc(.5, .5, .4, .42, -70, 290, 24)]],
  [[[[.5, .05], [.5, .95]]], [[[.32, .25], [.52, .05], [.52, .95]]], [[[.32, .25], [.52, .05], [.52, .95]], [[.28, .95], [.76, .95]]]],
  [[arc(.5, .3, .28, .25, -170, 40).concat([[.22, .95], [.8, .95]])], [arc(.48, .28, .3, .23, -160, 60).concat([[.2, .85], [.35, .8], [.6, .95], [.85, .88]])]],
  [[arc(.45, .28, .28, .23, -150, 85).concat(arc(.45, .72, .32, .23, -85, 150))], [[[.2, .06], [.75, .06], [.45, .42]].concat(arc(.45, .69, .32, .26, -80, 150))]],
  [[[[.3, .05], [.2, .6], [.85, .6]], [[.62, .3], [.62, .95]]], [[[.62, .95], [.62, .05], [.14, .66], [.88, .66]]]],
  [[[[.76, .06], [.3, .06], [.26, .45]].concat(arc(.47, .67, .3, .27, -120, 150))], [[[.3, .06], [.27, .45]].concat(arc(.47, .67, .3, .27, -120, 150)), [[.3, .06], [.78, .08]]]],
  [[[[.68, .05], [.4, .3], [.24, .62]].concat(arc(.5, .7, .27, .24, 180, -180, 22))], [[[.4, .04], [.26, .4], [.23, .7]].concat(arc(.49, .72, .26, .22, 170, -170, 22))]],
  [[[[.18, .07], [.8, .07], [.42, .95]]], [[[.18, .07], [.8, .07], [.42, .95]], [[.3, .5], [.76, .5]]]],
  [[arc(.5, .28, .23, .22, 90, 450, 20), arc(.5, .72, .29, .23, -90, 270, 20)], [arc(.5, .28, .25, .22, -20, -270, 16).concat(arc(.5, .73, .28, .23, -90, 180, 16)).concat([[.24, .66], [.5, .5], [.73, .22]])]],
  [[arc(.48, .3, .26, .24, 0, -360, 22).concat([[.73, .5], [.66, .95]])], [arc(.48, .3, .26, .24, 0, -360, 22).concat([[.74, .6]]).concat(arc(.48, .7, .26, .25, 0, 130, 10))]]
];
M.PX = 14; M.BOX = 10.5;
// Same preparation for generated digits and for what the reader draws: scale the ink to fit a 10.5-pixel box, centre it, draw it on 14×14 pixels.
M.render = (strokes, half = 0.75) => {
  const N = M.PX, out = new Float64Array(N * N); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, any = false;
  for (const s of strokes) for (const [x, y] of s) { any = true; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (!any) return out;
  const k = M.BOX / Math.max(x1 - x0, y1 - y0, 1e-6), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const seg = strokes.map(s => s.map(([x, y]) => [(x - cx) * k + N / 2, (y - cy) * k + N / 2]));
  for (const s of seg) for (let i = 0; i < Math.max(1, s.length - 1); i++) {
    const a = s[i], b = s[Math.min(i + 1, s.length - 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, R = half + 1;
    const c0 = Math.max(0, Math.floor(Math.min(a[0], b[0]) - R)), c1 = Math.min(N - 1, Math.ceil(Math.max(a[0], b[0]) + R));
    const r0 = Math.max(0, Math.floor(Math.min(a[1], b[1]) - R)), r1 = Math.min(N - 1, Math.ceil(Math.max(a[1], b[1]) + R));
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
      const px = c + .5, py = r + .5, t = L ? M.clamp(((px - a[0]) * dx + (py - a[1]) * dy) / L, 0, 1) : 0;
      const v = M.clamp(half + .5 - Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy), 0, 1);
      if (v > out[r * N + c]) out[r * N + c] = v;
    }
  }
  return out;
};
// One random digit: pick a way of writing it, then bend, slant, stretch, turn and shake it, and vary the pen.
M.digitStrokes = (d, r) => {
  const g = M.GLYPHS[d][r.int(M.GLYPHS[d].length)];
  const th = r.n() * 0.22, sh = r.n() * 0.25, sx = r.between(0.62, 1.3), sy = r.between(0.82, 1.18), ax = r.n() * 0.065, ay = r.n() * 0.065, f1 = r.between(0, 6.283), f2 = r.between(0, 6.283);
  const ct = Math.cos(th), st = Math.sin(th);
  return g.map(s => { const ox = r.n() * 0.025, oy = r.n() * 0.025; return s.map(([x, y]) => {
    let u = x - .5 + ax * Math.sin(5 * y + f1) + ox + r.n() * 0.008, v = y - .5 + ay * Math.sin(5 * x + f2) + oy + r.n() * 0.008;
    u = u * sx + sh * v; v *= sy; return [ct * u - st * v, st * u + ct * v];
  }); });
};
M.digit = (d, r) => { const x = M.render(M.digitStrokes(d, r), r.between(0.4, 1.15)); for (let i = 0; i < x.length; i++) x[i] = M.clamp(x[i] + r.n() * 0.1, 0, 1); return x; };
M.digitSet = (n, seed) => { const r = M.rng(seed), X = [], Y = []; for (let i = 0; i < n; i++) { const d = i % 10; X.push(M.digit(d, r)); Y.push(d); } return { X, Y }; };

M.DIG = { hidden: 24, train: 30000, test: 5000, steps: 16000, batch: 32, lr: 0.002, decay: 0.03, seedTrain: 101, seedTest: 202, seedInit: 3, sizes: [10, 30, 100, 300, 1000, 3000, 10000, 30000] };
M.dims = H => (H ? 196 * H + H + H * 10 + 10 : 196 * 10 + 10);
M.newNet = (H, seed) => { const r = M.rng(seed), p = new Float64Array(M.dims(H)); if (H) { for (let i = 0; i < 196 * H; i++) p[i] = r.n() * 0.1; const o = 197 * H; for (let i = 0; i < 10 * H; i++) p[o + i] = r.n() * 0.2; } return p; };
// Layout: W1 (H rows of 196), b1 (H), W2 (10 rows of H), b2 (10). H = 0 means no hidden layer.
M.netFwd = (p, H, x) => {
  let h = x, o = 0, I = 196;
  if (H) { h = new Float64Array(H); for (let j = 0; j < H; j++) { let s = p[196 * H + j]; const q = j * 196; for (let i = 0; i < 196; i++) if (x[i]) s += p[q + i] * x[i]; h[j] = s > 0 ? s : 0; } o = 197 * H; I = H; }
  const z = new Array(10); for (let k = 0; k < 10; k++) { let s = p[o + 10 * I + k]; for (let i = 0; i < I; i++) s += p[o + k * I + i] * h[i]; z[k] = s; }
  return { h, z, p: M.softmax(z) };
};
M.argmax = a => { let b = 0; for (let i = 1; i < a.length; i++) if (a[i] > a[b]) b = i; return b; };
M.evalNet = (p, H, D, n = D.X.length) => { let ok = 0, L = 0; for (let i = 0; i < n; i++) { const q = M.netFwd(p, H, D.X[i]).p; if (M.argmax(q) === D.Y[i]) ok++; L += M.xent(q, D.Y[i]); } return { acc: ok / n, loss: L / n, wrong: n - ok }; };
// Mini-batch Adam with hand-written backpropagation. freeze = keep the random first layer and train only the output layer.
M.trainNet = (D, o = {}) => {
  const c = Object.assign({}, M.DIG, o), H = c.hidden, p = M.newNet(H, c.seedInit), n = D.X.length, r = M.rng(c.seedInit + 1000);
  const P = p.length, g = new Float64Array(P), m = new Float64Array(P), v = new Float64Array(P), o2 = H ? 197 * H : 0, I = H || 196, first = c.freeze ? o2 : 0;
  for (let s = 1; s <= c.steps; s++) {
    g.fill(0);
    for (let b = 0; b < c.batch; b++) {
      const k0 = r.int(n), x = D.X[k0], f = M.netFwd(p, H, x), dz = f.p; dz[D.Y[k0]] -= 1;
      for (let k = 0; k < 10; k++) { const q = o2 + k * I, e = dz[k]; for (let i = 0; i < I; i++) g[q + i] += e * f.h[i]; g[o2 + 10 * I + k] += e; }
      if (H && !c.freeze) for (let j = 0; j < H; j++) if (f.h[j] > 0) { let e = 0; for (let k = 0; k < 10; k++) e += dz[k] * p[o2 + k * H + j]; const q = j * 196; for (let i = 0; i < 196; i++) if (x[i]) g[q + i] += e * x[i]; g[196 * H + j] += e; }
    }
    const lr = c.lr * (0.02 + 0.98 * 0.5 * (1 + Math.cos(Math.PI * s / c.steps))), c1 = 1 - Math.pow(0.9, s), c2 = 1 - Math.pow(0.999, s);
    for (let i = first; i < P; i++) { const gi = g[i] / c.batch; m[i] = 0.9 * m[i] + 0.1 * gi; v[i] = 0.999 * v[i] + 0.001 * gi * gi; p[i] -= lr * (m[i] / c1 / (Math.sqrt(v[i] / c2) + 1e-8) + c.decay * p[i]); }
    if (c.log && (s === 1 || c.log.includes(s))) c.onLog(s, p);
  }
  return p;
};
M.pack = p => { const f = Float32Array.from(p), b = new Uint8Array(f.buffer); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s); };
M.unpack = s => { const t = atob(s), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return Float64Array.from(new Float32Array(b.buffer)); };
// Not digits: a square with a cross in it, and a zigzag. The classifier must still choose one of ten answers.
M.NOTDIGIT = [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0], [1, 1]], [[1, 0], [0, 1]]];

/* ───────── ch9–10: counting ───────── */
M.layerParams = (a, b) => a * b + b;
// Trainable parameters, order of magnitude from the papers
M.SCALE = [['lenet', 1998, 6e4], ['alexnet', 2012, 6e7], ['gpt2', 2019, 1.5e9], ['gpt3', 2020, 1.75e11]];
return M;
});
