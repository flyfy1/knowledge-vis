'use strict';
// The toy sentence of the attention page: cat, chased, ball, it, tired. Every list and table here is invented by hand.
// Pure functions, no page access: app.js draws from them and tests/models.cjs checks the text against them.
(function (root) {
  var N = 5, D = 4, ROOT_D = 2, IT = 3;
  // Five yes/no facts per word: alive, named thing, event, stand-in, rolls.
  var X = [[1, 1, 0, 0, 0], [0, 0, 1, 0, 0], [0, 1, 0, 0, 1], [0, 0, 0, 1, 0], [1, 0, 1, 0, 0]];
  // One row per fact. A word's list is the sum of the rows of the facts it has.
  var WQ = [[0, 0, 0, 2], [0, 0, 2, 0], [2, 2, 0, 0], [2, 2, -2, 0], [0, 0, 0, 0]];
  var WK = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1], [0, 0, 0, 0]];
  var WV = [[4, 0], [0, 0], [1, 1], [0, 0], [0, 4]];
  var WQ2 = [[0, 0, 2, 0], [0, 0, 2, 0], [0, 2, 0, 0], [0, 0, 4, 0], [0, 0, 0, 0]]; // the query table of head 2

  function dot(a, b) { return a.reduce(function (s, v, i) { return s + v * b[i]; }, 0); }
  function times(x, W) { return W[0].map(function (_, c) { return x.reduce(function (s, v, r) { return s + v * W[r][c]; }, 0); }); }
  var Q = X.map(function (x) { return times(x, WQ); }), Q2 = X.map(function (x) { return times(x, WQ2); });
  var K = X.map(function (x) { return times(x, WK); }), V = X.map(function (x) { return times(x, WV); });
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function argmax(a) { var m = 0; a.forEach(function (v, i) { if (v > a[m]) m = i; }); return m; }

  // The stages of softmax, one by one. z may hold -Infinity (a masked place); its share is then exactly 0.
  function shares(z) {
    var raised = z.map(function (v) { return v === -Infinity ? 0 : Math.exp(v); }), total = sum(raised);
    return { raised: raised, total: total, w: raised.map(function (v) { return v / total; }) };
  }
  // The same shares without huge numbers in between, for the lab with long lists.
  function softmax(z) { var m = Math.max.apply(null, z); return shares(z.map(function (v) { return v - m; })).w; }
  function blend(w, vals) { return vals[0].map(function (_, c) { return sum(w.map(function (a, j) { return a * vals[j][c]; })); }); }

  // Word i asks the words in "seen" (their numbers in the sentence).
  function attend(i, seen, queries) {
    var q = (queries || Q)[i], s = seen.map(function (j) { return dot(q, K[j]); }), z = s.map(function (v) { return v / ROOT_D; });
    var e = shares(z), vals = seen.map(function (j) { return V[j]; });
    return { q: q, seen: seen, s: s, z: z, raised: e.raised, total: e.total, w: e.w, o: blend(e.w, vals) };
  }
  function before(i) { var a = []; for (var j = 0; j <= i; j++) a.push(j); return a; }
  var ALL = before(N - 1);
  function matrix(mask) {
    return Q.map(function (_, i) {
      var seen = mask ? before(i) : ALL, r = attend(i, seen);
      return ALL.map(function (j) { var p = seen.indexOf(j); return p < 0 ? 0 : r.w[p]; });
    });
  }

  // Step 6: "it" asks after the three other words in a given order; m points are taken off per word of distance.
  function ordered(order, m) {
    var seq = order.concat([IT]), z = seq.map(function (j, p) { return dot(Q[IT], K[j]) / ROOT_D - m * (seq.length - 1 - p); });
    var e = shares(z);
    return { seq: seq, z: z, raised: e.raised, total: e.total, w: e.w, o: blend(e.w, seq.map(function (j) { return V[j]; })) };
  }

  // Step 4: every place of a query and a key is +1 or -1 by the toss of a coin (fixed seed).
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var DIMS = [1, 4, 16, 64, 256], KEYS8 = 8, TRIALS = 400;
  function coinRow(r, d) { var a = []; for (var i = 0; i < d; i++) a.push(r() < 0.5 ? -1 : 1); return a; }
  // One draw: 8 keys against one query; path[k][n] is the running score after n places.
  function draw(d, seed) {
    var r = rng(seed * 7919 + d), q = coinRow(r, d), paths = [];
    for (var k = 0; k < KEYS8; k++) { var key = coinRow(r, d), run = 0, p = [0]; for (var i = 0; i < d; i++) { run += q[i] * key[i]; p.push(run); } paths.push(p); }
    var s = paths.map(function (p2) { return p2[d]; });
    return { paths: paths, s: s, raw: softmax(s), scaled: softmax(s.map(function (v) { return v / Math.sqrt(d); })) };
  }
  // Averages over many draws. react = w(1 - w): how much the largest share moves per point of its own score.
  function study(d) {
    var sq = 0, a = 0, b = 0, ra = 0, rb = 0;
    for (var t = 1; t <= TRIALS; t++) {
      var g = draw(d, t), x = Math.max.apply(null, g.raw), y = Math.max.apply(null, g.scaled);
      sq += sum(g.s.map(function (v) { return v * v; })) / KEYS8; a += x; b += y; ra += x * (1 - x); rb += y * (1 - y);
    }
    return { spread: Math.sqrt(sq / TRIALS), raw: a / TRIALS, scaled: b / TRIALS, reactRaw: ra / TRIALS, reactScaled: rb / TRIALS };
  }

  var api = { N: N, D: D, ROOT_D: ROOT_D, IT: IT, X: X, WQ: WQ, WK: WK, WV: WV, WQ2: WQ2, Q: Q, Q2: Q2, K: K, V: V, ALL: ALL, dot: dot, times: times, sum: sum, argmax: argmax,
    shares: shares, softmax: softmax, blend: blend, attend: attend, before: before, matrix: matrix, ordered: ordered, DIMS: DIMS, KEYS8: KEYS8, TRIALS: TRIALS, draw: draw, study: study };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ATT = api;
})(typeof window !== 'undefined' ? window : globalThis);
