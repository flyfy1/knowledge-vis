/* How small choices become big patterns: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md. Every random model takes a seed (mulberry32), so the
   numbers the prose quotes are reproducible and pinned by tests/models.cjs. Sources are listed in BRIEF.md. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NetModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* number formatting shared by page and bindings: thousands separators, fixed decimals, true minus sign */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + parts.join('.');
  }

  /* seeded RNG (mulberry32) */
  function rng(seed) {
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const ri = (r, n) => Math.floor(r() * n);
  function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = ri(r, i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  const mean = a => { let s = 0; for (const x of a) s += x; return a.length ? s / a.length : 0; };

  /* ───────── ch1: Schelling's segregation model ─────────
     An n×n torus. Cells are empty (0) or hold an agent of type 1 or 2. An agent is content when at least `tol` of its
     occupied Moore neighbours (up to 8) are its own type; an agent with no neighbours is content. Each round every
     discontented agent, in random order, moves to a random empty cell where it would be content; if there is none, to
     a random empty cell. The run stops when a round moves nobody (settled) or after maxRounds. */
  const CH1 = { n: 40, empty: 0.1, share: 0.5, tol: 0.3, seed: 1, maxRounds: 150 };
  function schellingInit(o) {
    const P = Object.assign({}, CH1, o), n = P.n, N = n * n, r = rng(P.seed);
    const g = new Uint8Array(N), nE = Math.round(N * P.empty), nA = Math.round((N - nE) * P.share);
    for (let i = 0; i < N; i++) g[i] = i < nE ? 0 : i < nE + nA ? 1 : 2;
    shuffle(g, r);
    const nb = new Int32Array(N * 8);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let k = 0; const i = y * n + x;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) nb[i * 8 + k++] = ((y + dy + n) % n) * n + (x + dx + n) % n;
    }
    return { P, n, N, g, nb, r, round: 0, moved: -1 };
  }
  // same-type and occupied neighbour counts of cell i for an agent of type t; `skip` is treated as empty
  function counts(S, i, t, skip) {
    let s = 0, o = 0;
    for (let k = 0; k < 8; k++) { const j = S.nb[i * 8 + k]; if (j === skip) continue; const v = S.g[j]; if (v) { o++; if (v === t) s++; } }
    return [s, o];
  }
  const content = (s, o, tol) => o === 0 || s / o >= tol - 1e-12;
  function schellingStep(S, tol) {
    const empties = [], agents = [];
    for (let i = 0; i < S.N; i++) (S.g[i] ? agents : empties).push(i);
    shuffle(agents, S.r);
    let moved = 0;
    for (const i of agents) {
      const t = S.g[i]; if (!t) continue;
      const [s, o] = counts(S, i, t, -1);
      if (content(s, o, tol)) continue;
      const order = shuffle(empties.map((e, k) => k), S.r);
      let pick = -1;
      for (const k of order) { const [s2, o2] = counts(S, empties[k], t, i); if (content(s2, o2, tol)) { pick = k; break; } }
      if (pick < 0) pick = order[0];
      const e = empties[pick];
      S.g[e] = t; S.g[i] = 0; empties[pick] = i; moved++;
    }
    S.round++; S.moved = moved;
    return moved;
  }
  // segregation = mean share of an agent's occupied neighbours that are its own type; unhappy = share discontented
  function schellingStats(S, tol) {
    let sum = 0, cnt = 0, un = 0, ag = 0;
    for (let i = 0; i < S.N; i++) {
      const t = S.g[i]; if (!t) continue; ag++;
      const [s, o] = counts(S, i, t, -1);
      if (o) { sum += s / o; cnt++; }
      if (!content(s, o, tol)) un++;
    }
    return { like: cnt ? sum / cnt : 0, unhappy: ag ? un / ag : 0 };
  }
  function schellingRun(o) {
    const S = schellingInit(o), tol = S.P.tol, start = schellingStats(S, tol), hist = [start.like];
    let settled = false;
    while (S.round < S.P.maxRounds) { const m = schellingStep(S, tol); hist.push(schellingStats(S, tol).like); if (m === 0) { settled = true; break; } }
    const end = schellingStats(S, tol);
    return { start: start.like, like: end.like, unhappy: end.unhappy, rounds: S.round, settled, hist, S };
  }

  /* ───────── ch2: Granovetter's threshold model ─────────
     Person i joins once at least θ_i others have joined. Starting from nobody, the crowd after each round is the number
     of people whose threshold is at most the current crowd; it stops at the first fixed point. */
  function cascade(th) {
    let r = 0; const hist = [0];
    for (let it = 0; it <= th.length + 1; it++) { let c = 0; for (const x of th) if (x <= r) c++; if (c === r) break; r = c; hist.push(r); }
    return { final: r, hist };
  }
  const uniformTh = N => Array.from({ length: N }, (_, i) => i);
  const brokenTh = N => uniformTh(N).map(x => (x === 1 ? 2 : x));
  // normal CDF (Abramowitz–Stegun 7.1.26 through erf; error < 1.5e-7)
  function Phi(z) {
    const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
    const e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return z >= 0 ? 0.5 * (1 + e) : 0.5 * (1 - e);
  }
  // Granovetter's continuous version: N people with normally distributed thresholds, r_{t+1} = N·Φ((r_t − μ)/σ)
  function normalCascade(mu, sigma, N) {
    N = N || 100; let r = 0; const hist = [0];
    for (let it = 0; it < 5000; it++) { const nx = N * Phi((r - mu) / sigma); hist.push(nx); if (Math.abs(nx - r) < 1e-9) { r = nx; break; } r = nx; }
    return { final: r, hist };
  }
  // the σ at which the outcome jumps from a few people to nearly everyone (bisection on the final crowd)
  function criticalSigma(mu, N) {
    N = N || 100; let lo = 0.5, hi = 60;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (normalCascade(mu, m, N).final > N / 2) hi = m; else lo = m; }
    return (lo + hi) / 2;
  }

  /* ───────── graphs ───────── */
  function fromEdges(N, edges) { const adj = Array.from({ length: N }, () => []); for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); } return adj; }
  function bfs(adj, s, dist) {
    dist.fill(-1); dist[s] = 0; const q = [s]; let h = 0, sum = 0, cnt = 0;
    while (h < q.length) { const u = q[h++]; for (const v of adj[u]) if (dist[v] < 0) { dist[v] = dist[u] + 1; sum += dist[v]; cnt++; q.push(v); } }
    return [sum, cnt];
  }
  // mean shortest path over reachable pairs, and the share of pairs that are reachable
  function pathLength(adj) {
    const N = adj.length, d = new Int32Array(N); let s = 0, c = 0;
    for (let i = 0; i < N; i++) { const [a, b] = bfs(adj, i, d); s += a; c += b; }
    return { L: c ? s / c : 0, reach: c / (N * (N - 1)) };
  }
  // average local clustering: the share of a node's neighbour pairs that are themselves linked
  function clustering(adj) {
    const N = adj.length, mark = new Int32Array(N).fill(-1); let tot = 0;
    for (let i = 0; i < N; i++) {
      const nb = adj[i], k = nb.length; if (k < 2) continue;
      for (const v of nb) mark[v] = i;
      let links = 0; for (const v of nb) for (const w of adj[v]) if (mark[w] === i) links++;
      tot += links / (k * (k - 1));
    }
    return tot / N;
  }
  const degrees = adj => adj.map(a => a.length);

  /* ───────── ch3: Watts–Strogatz ─────────
     A ring of n people, each linked to the k/2 nearest on each side; each link's far end is rewired to a random person
     with probability p (no self-links, no duplicates). */
  const CH3 = { n: 400, k: 6 };
  function ws(o) {
    const P = Object.assign({}, CH3, { p: 0, seed: 1 }, o), n = P.n, h = P.k / 2, r = rng(P.seed);
    const has = new Set(), key = (a, b) => a < b ? a * n + b : b * n + a, edges = [];
    for (let i = 0; i < n; i++) for (let j = 1; j <= h; j++) { const b = (i + j) % n; has.add(key(i, b)); edges.push([i, b]); }
    for (const e of edges) {
      if (r() >= P.p) continue;
      for (let tries = 0; tries < 50; tries++) {
        const c = ri(r, n); if (c === e[0] || has.has(key(e[0], c))) continue;
        has.delete(key(e[0], e[1])); e[1] = c; has.add(key(e[0], c)); break;
      }
    }
    return fromEdges(n, edges);
  }
  const ringC0 = k => 3 * (k - 2) / (4 * (k - 1));
  function wsStats(o) { const adj = ws(o), pl = pathLength(adj); return { L: pl.L, reach: pl.reach, C: clustering(adj) }; }
  const P_GRID = [0, 0.0001, 0.0003, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1];
  // averaged over `seeds` graphs per p, normalised by the ring (p = 0)
  function wsCurve(o, seeds) {
    seeds = seeds || 3; const base = wsStats(Object.assign({}, o, { p: 0 }));
    return P_GRID.map(p => {
      let L = 0, C = 0; for (let s = 1; s <= seeds; s++) { const st = wsStats(Object.assign({}, o, { p, seed: s })); L += st.L; C += st.C; }
      return { p, L: L / seeds, C: C / seeds, l: L / seeds / base.L, c: C / seeds / base.C };
    });
  }
  // "six degrees" back of the envelope: in a random graph the typical distance is about ln N / ln k
  const randomDistance = (N, k) => Math.log(N) / Math.log(k);

  /* ───────── ch4: growth with preferential attachment ─────────
     Start from m+1 people who all know each other. Each newcomer makes m links to distinct existing people: each link,
     with probability a, goes to a person chosen in proportion to how many links they already have (pick a random
     link end); otherwise to a person chosen uniformly. a = 1 is Barabási–Albert, a = 0 is uniform growth. */
  const CH4 = { N: 2000, m: 2, a: 1, seed: 1 };
  function grow(o) {
    const P = Object.assign({}, CH4, o), r = rng(P.seed), m = P.m, edges = [], ends = [];
    for (let i = 0; i <= m; i++) for (let j = i + 1; j <= m; j++) { edges.push([i, j]); ends.push(i, j); }
    for (let v = m + 1; v < P.N; v++) {
      const pick = new Set();
      while (pick.size < m) pick.add(r() < P.a ? ends[ri(r, ends.length)] : ri(r, v));
      for (const u of pick) { edges.push([v, u]); ends.push(v, u); }
    }
    return fromEdges(P.N, edges);
  }
  // exact BA degree distribution in the large-N limit (Dorogovtsev–Mendes–Samukhin; Bollobás et al.)
  const baPk = (k, m) => k < m ? 0 : 2 * m * (m + 1) / (k * (k + 1) * (k + 2));
  // uniform growth: geometric, P(k) = (1/(m+1)) (m/(m+1))^(k−m)
  const uniPk = (k, m) => k < m ? 0 : Math.pow(m / (m + 1), k - m) / (m + 1);
  function degreeStats(adj) {
    const d = degrees(adj).sort((a, b) => b - a), N = d.length, tot = d.reduce((s, x) => s + x, 0);
    const top = Math.max(1, Math.round(N / 100)); let topSum = 0; for (let i = 0; i < top; i++) topSum += d[i];
    let k2 = 0; for (const x of d) k2 += x * x;
    const asc = d.slice().reverse(), med = N % 2 ? asc[(N - 1) / 2] : (asc[N / 2 - 1] + asc[N / 2]) / 2;
    // complementary CDF: share of people with at least k links, for each k that occurs
    const ccdf = []; for (let i = 0; i < N; i++) if (i === N - 1 || d[i + 1] !== d[i]) ccdf.push([d[i], (i + 1) / N]);
    const atMin = (m) => d.filter(x => x === m).length / N;
    return { N, mean: tot / N, median: med, max: d[0], topShare: topSum / tot, k2: k2 / N, ccdf, atMin };
  }

  /* ───────── ch5: the friendship paradox ─────────
     friendEdge: the mean degree of a friend reached by following a random link = <k²>/<k> (exact identity).
     friendLocal: each person's average over their own friends, averaged over people (Feld's local version).
     fewer: the share of people with fewer friends than their friends have on average. */
  function friendship(adj) {
    const d = degrees(adj), N = d.length; let s1 = 0, s2 = 0, loc = 0, cnt = 0, fewer = 0, more = 0;
    for (let i = 0; i < N; i++) {
      s1 += d[i]; s2 += d[i] * d[i]; if (!d[i]) continue;
      let a = 0; for (const j of adj[i]) a += d[j]; a /= d[i];
      loc += a; cnt++; if (d[i] < a) fewer++; else if (d[i] > a) more++;
    }
    return { mean: s1 / N, friendEdge: s2 / s1, friendLocal: loc / cnt, fewer: fewer / cnt, more: more / cnt };
  }
  // live sampling: `count` random people and, for each, one random friend
  function sampleFriends(adj, count, seed) {
    const r = rng(seed), out = [];
    for (let i = 0; i < count; i++) { let p = ri(r, adj.length); while (!adj[p].length) p = ri(r, adj.length); const f = adj[p][ri(r, adj[p].length)]; out.push([adj[p].length, adj[f].length, p, f]); }
    return out;
  }

  /* ───────── ch6: spreading on a network ─────────
     Simple contagion (SIR, discrete generations): each infected person passes it to each susceptible friend once, with
     probability T (the transmissibility), then recovers. The final outbreak is bond percolation; on a large random
     network a big outbreak is possible only when T·(<k²> − <k>)/<k> > 1, so T_c = <k>/(<k²> − <k>). */
  function er(N, kMean, seed) {
    const r = rng(seed), M = Math.round(N * kMean / 2), has = new Set(), edges = [];
    while (edges.length < M) { const a = ri(r, N), b = ri(r, N); if (a === b) continue; const k = a < b ? a * N + b : b * N + a; if (has.has(k)) continue; has.add(k); edges.push([a, b]); }
    return fromEdges(N, edges);
  }
  function tc(adj) { const d = degrees(adj); let s1 = 0, s2 = 0; for (const x of d) { s1 += x; s2 += x * x; } return s1 / (s2 - s1); }
  function rNet(adj, T) { return T / tc(adj); }
  // who gets vaccinated: none, a random share v, or ("friends") a random friend of a random person until v is covered
  function vaccinate(adj, strategy, v, r) {
    const N = adj.length, out = new Uint8Array(N), want = Math.round(v * N); let n = 0;
    if (strategy === 'random') { const idx = shuffle(Array.from({ length: N }, (_, i) => i), r); for (let i = 0; i < want; i++) out[idx[i]] = 1; return out; }
    if (strategy === 'friends') {
      let guard = 0;
      while (n < want && guard++ < N * 50) { const p = ri(r, N); if (!adj[p].length) continue; const f = adj[p][ri(r, adj[p].length)]; if (!out[f]) { out[f] = 1; n++; } }
    }
    return out;
  }
  function sir(adj, T, vac, r, nSeeds) {
    const N = adj.length, st = new Uint8Array(N); // 0 S, 1 I, 2 R, 3 vaccinated
    if (vac) for (let i = 0; i < N; i++) if (vac[i]) st[i] = 3;
    let cur = [];
    for (let g = 0; g < 1000 && cur.length < (nSeeds || 5); g++) { const s = ri(r, N); if (st[s] === 0) { st[s] = 1; cur.push(s); } }
    let total = cur.length; const curve = [cur.length];
    while (cur.length) {
      const nx = [];
      for (const u of cur) { for (const v of adj[u]) if (st[v] === 0 && r() < T) { st[v] = 1; nx.push(v); } st[u] = 2; }
      total += nx.length; curve.push(nx.length); cur = nx;
    }
    return { share: total / N, curve };
  }
  // mean final share over `runs` outbreaks (each with its own vaccination draw and 5 seeds)
  function attack(adj, T, o) {
    o = o || {}; const r = rng(o.seed || 7), runs = o.runs || 40; let s = 0;
    for (let i = 0; i < runs; i++) { const vac = o.strategy && o.strategy !== 'none' ? vaccinate(adj, o.strategy, o.v || 0, r) : null; s += sir(adj, T, vac, r, 5).share; }
    return s / runs;
  }
  // smallest coverage (grid 1%) that keeps the mean outbreak under `cap` of the population
  function coverageNeeded(adj, T, strategy, cap, o) {
    for (let v = 0; v <= 0.95 + 1e-9; v += 0.01) if (attack(adj, T, Object.assign({ strategy, v }, o)) < cap) return Math.round(v * 100) / 100;
    return 1;
  }
  const CH6 = { N: 2000, k: 4, seedER: 3, seedBA: 1 };
  const nets = {};
  function net(kind) {
    if (!nets[kind]) nets[kind] = kind === 'er' ? er(CH6.N, CH6.k, CH6.seedER) : grow({ N: CH6.N, m: CH6.k / 2, a: 1, seed: CH6.seedBA });
    return nets[kind];
  }

  /* complex contagion (Centola–Macy): a person adopts once at least `need` friends have; synchronous rounds. Seeded
     with person 0 and its k nearest ring neighbours, on the Watts–Strogatz ring of ch3. */
  function complexSpread(o) {
    const P = Object.assign({ n: 400, k: 6, p: 0, need: 2, seed: 1 }, o), adj = ws(P), n = P.n, on = new Uint8Array(n);
    const h = P.k / 2; for (let j = -h; j <= h; j++) on[(j + n) % n] = 1;
    let rounds = 0, count = P.k + 1;
    for (; rounds < 4 * n; rounds++) {
      const add = [];
      for (let i = 0; i < n; i++) if (!on[i]) { let c = 0; for (const v of adj[i]) if (on[v]) c++; if (c >= P.need) add.push(i); }
      if (!add.length) break; for (const i of add) on[i] = 1; count += add.length;
    }
    return { share: count / n, rounds, on };
  }
  function complexCurve(need, seeds, o) {
    seeds = seeds || 10;
    return P_GRID.map(p => { let s = 0, t = 0, full = 0; for (let i = 1; i <= seeds; i++) { const x = complexSpread(Object.assign({ p, need, seed: i }, o)); s += x.share; t += x.rounds; if (x.share > 0.99) full++; } return { p, share: s / seeds, rounds: t / seeds, full: full / seeds }; });
  }

  /* ───────── ch7: a cultural market (after Salganik, Dodds and Watts 2006) ─────────
     S songs with a fixed appeal q_i. In each of W independent "worlds", U listeners arrive one by one; each picks a song
     with probability (1 − w)·q_i/Σq + w·(d_i + 1)/Σ(d + 1), where d are the downloads so far in that world, and downloads
     it. w = 0 is no social influence; w = 1 is pure copying. Inequality is the Gini of the final download shares;
     unpredictability is Salganik's U, the mean over songs and over pairs of worlds of |share_a − share_b|. */
  const CH7 = { S: 48, W: 8, U: 2000, w: 0.5, seed: 3 };
  function appeal(S, seed) { const r = rng(seed * 7919 + 1), q = []; for (let i = 0; i < S; i++) q.push(0.2 + 0.8 * r() * r()); return q; }
  function gini(x) { const a = x.slice().sort((p, q) => p - q), n = a.length; let s = 0, t = 0; for (let i = 0; i < n; i++) { s += (2 * (i + 1) - n - 1) * a[i]; t += a[i]; } return t ? s / (n * t) : 0; }
  function market(o) {
    const P = Object.assign({}, CH7, o), q = appeal(P.S, P.seed), qs = q.reduce((s, x) => s + x, 0), worlds = [];
    for (let w = 0; w < P.W; w++) {
      const r = rng(P.seed * 1000 + w + 1), d = new Array(P.S).fill(0);
      for (let u = 0; u < P.U; u++) {
        const x = r(), dsum = u + P.S; let acc = 0, pick = P.S - 1;
        for (let i = 0; i < P.S; i++) { acc += (1 - P.w) * q[i] / qs + P.w * (d[i] + 1) / dsum; if (x < acc) { pick = i; break; } }
        d[pick]++;
      }
      worlds.push(d.map(v => v / P.U));
    }
    let U = 0, pairs = 0;
    for (let a = 0; a < P.W; a++) for (let b = a + 1; b < P.W; b++) { let s = 0; for (let i = 0; i < P.S; i++) s += Math.abs(worlds[a][i] - worlds[b][i]); U += s / P.S; pairs++; }
    const G = mean(worlds.map(gini));
    const best = q.indexOf(Math.max(...q)), rankOf = (sh, i) => sh.filter(v => v > sh[i]).length + 1;
    const bestRanks = worlds.map(sh => rankOf(sh, best));
    const winners = new Set(worlds.map(sh => sh.indexOf(Math.max(...sh)))).size;
    const qRank = q.map((v, i) => q.filter(x => x > v).length + 1);
    return { q, qRank, worlds, gini: G, U: U / pairs, best, bestRanks, winners, P };
  }

  return {
    fmt, rng, shuffle, mean,
    CH1, schellingInit, schellingStep, schellingStats, schellingRun,
    cascade, uniformTh, brokenTh, Phi, normalCascade, criticalSigma,
    fromEdges, pathLength, clustering, degrees,
    CH3, ws, ringC0, wsStats, P_GRID, wsCurve, randomDistance,
    CH4, grow, baPk, uniPk, degreeStats,
    friendship, sampleFriends,
    CH6, er, tc, rNet, vaccinate, sir, attack, coverageNeeded, net, complexSpread, complexCurve,
    CH7, appeal, gini, market
  };
});
