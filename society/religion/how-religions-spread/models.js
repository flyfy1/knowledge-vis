/* How religions spread: the page's models. TUNED marks values that are this page's own illustration, not estimates.
   - ch3  a group growing by a fixed percentage per decade, N(t) = N0 * (1 + g)^((t - 40) / 10), and the same rate slowed as the people left
          to join run out (logistic, ceiling 60 million). Stark 1996: 1,000 in the year 40, 40% a decade. Stepped rates: Ehrman 2018. Both as
          given by Lucero 2021. The 60 million is the round figure for the empire that Stark uses.
   - ch4  600 people in 30 circles of 20. Each knows 6 people in the circle and about 2 outside it. A year's chance of joining is
          1 - (1 - a)(1 - TIE)^(members known). Newcomers may drop their outside friends. All settings TUNED.
   - ch5  first arrival over a flat map of 100 km cells: the quickest path when a practice creeps overland at one speed and runs along a trade
          route between market towns at another. Map, towns and speeds TUNED.
   - ch7  share of a population in the new faith, a generation (25 years) at a time. Steady: a fixed share of the children of old-faith
          families change. Snowball: that share grows with the number already changed. Family sizes may differ. Settings TUNED; the steady case
          is also fitted to two dates in Saleh 2018 (Egypt: everyone non-Muslim in 641, 7% in 1897).
   - ch9  five-year cohort projection, both sexes together. Inputs for 2020 and 2070 (people, births per woman, life expectancy, median age,
          net switching) are Pew Research Center 2026. The age structure is a stable population fitted to the median age and the death rates
          are a Gompertz curve fitted to life expectancy: both are this page's stand-ins.
   - ch10 one generation: next = stay * births * size + joiners. Settings TUNED except where a preset names its source. */
(function (root) {
  'use strict';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (x, d = 0) => { if (!isFinite(x)) return '∞'; const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* ch3 */
  const EMPIRE = 60e6, T0 = 40;
  const grow = (n0, g, t) => n0 * Math.pow(1 + g, (t - T0) / 10);
  const slowed = (n0, g, t, K = EMPIRE) => { const r = Math.log(1 + g), z = (K / n0 - 1) * Math.exp(-r * (t - T0) / 10); return K / (1 + z); };
  const EHRMAN = [[30, 60, 3], [60, 100, 0.6], [100, 300, 0.34], [300, 400, 0.26]];
  function stepped(t, n0 = 20) { let n = n0; for (const [a, b, g] of EHRMAN) { if (t <= a) break; n *= Math.pow(1 + g, (Math.min(t, b) - a) / 10); } return n; }
  const rateFor = (n0, n1, years) => Math.pow(n1 / n0, 10 / years) - 1;
  const fills = (n0, g) => T0 + 10 * Math.log(EMPIRE / n0) / Math.log(1 + g);

  /* ch4 */
  const NET = { circles: 30, size: 20, inside: 6, outside: 1, years: 40, tie: 0.045, runs: 30 };
  function circlesNet(seed) {
    const R = rng(seed), P = NET, N = P.circles * P.size, inn = Array.from({ length: N }, () => new Set()), out = Array.from({ length: N }, () => new Set());
    for (let i = 0; i < N; i++) { const c = Math.floor(i / P.size) * P.size; let k = 0; while (k < P.inside / 2) { const j = c + Math.floor(R() * P.size); if (j !== i && !inn[i].has(j)) { inn[i].add(j); inn[j].add(i); k++; } }
      k = 0; while (k < P.outside) { const j = Math.floor(R() * N); if (Math.floor(j / P.size) !== Math.floor(i / P.size) && !out[i].has(j)) { out[i].add(j); out[j].add(i); k++; } } }
    return { N, inn: inn.map(s => [...s]), out: out.map(s => [...s]) };
  }
  // keep: chance that a newcomer keeps each friendship outside the circle; call: a stranger's yearly chance of joining
  function ties(o) {
    const { keep = 1, call = 0.0005, seed = 1, years = NET.years } = o, G = circlesNet(seed), R = rng(seed * 7919 + 13), N = G.N, on = new Int16Array(N).fill(-1), open = new Array(N).fill(true), count = [];
    const start = Math.floor(R() * NET.circles) * NET.size; for (let i = 0; i < 5; i++) on[start + i] = 0;
    let viaTie = 0, viaCall = 0; count.push(5);
    for (let i = 0; i < 5; i++) open[start + i] = R() < keep;
    for (let y = 1; y <= years; y++) {
      const join = [];
      for (let i = 0; i < N; i++) { if (on[i] >= 0) continue; let k = 0; for (const j of G.inn[i]) if (on[j] >= 0) k++; for (const j of G.out[i]) if (on[j] >= 0 && open[j]) k++;
        const no = Math.pow(1 - NET.tie, k), p = 1 - (1 - call) * no; if (R() < p) join.push([i, R() < (1 - no) / (1 - no + call)]); }
      for (const [i, t] of join) { on[i] = y; open[i] = R() < keep; t ? viaTie++ : viaCall++; }
      count.push(count[count.length - 1] + join.length);
    }
    return { on, count, viaTie, viaCall, N, end: count[years] };
  }
  const tieCache = {};
  function tiesMean(keep, call) { const k = keep + ':' + call; if (tieCache[k]) return tieCache[k]; let e = 0, t = 0, c = 0; for (let s = 1; s <= NET.runs; s++) { const r = ties({ keep, call, seed: s }); e += r.end; t += r.viaTie; c += r.viaCall; } return (tieCache[k] = { end: e / NET.runs, tieShare: t + c ? t / (t + c) : 0 }); }

  /* ch5: cells of 100 km, 36 by 20 */
  const LAND = { w: 36, h: 20, km: 100, towns: [[3, 14], [9, 10], [15, 13], [21, 7], [27, 10], [32, 5], [22, 16], [31, 16]], roads: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7]] };
  function arrive(o) {
    const { land = 1, road = 10, use = 'both' } = o, { w, h, km } = LAND, n = w * h, d = new Float64Array(n).fill(Infinity), done = new Uint8Array(n), id = (x, y) => y * w + x, T = LAND.towns.map(([x, y]) => id(x, y));
    const jump = T.map(() => []); if (use !== 'land') LAND.roads.forEach(([a, b]) => { const [x, y] = LAND.towns[a], [p, q] = LAND.towns[b], c = Math.hypot(x - p, y - q) * km / road; jump[a].push([b, c]); jump[b].push([a, c]); });
    d[T[0]] = 0;
    for (let s = 0; s < n; s++) { let u = -1; for (let i = 0; i < n; i++) if (!done[i] && (u < 0 || d[i] < d[u])) u = i; if (!isFinite(d[u])) break; done[u] = 1; const x = u % w, y = (u - x) / w;
      if (use !== 'road') for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const p = x + a, q = y + b; if ((a || b) && p >= 0 && q >= 0 && p < w && q < h) { const c = d[u] + Math.hypot(a, b) * km / land; if (c < d[id(p, q)]) d[id(p, q)] = c; } }
      const k = T.indexOf(u); if (k >= 0) for (const [j, c] of jump[k]) if (d[u] + c < d[T[j]]) d[T[j]] = d[u] + c; }
    const town = T.map(t => d[t]);
    return { d, town, at: y => ({ towns: town.filter(v => v <= y).length, land: d.reduce((a, v) => a + (v <= y ? 1 : 0), 0) / n }), last: Math.max(...town) };
  }

  /* ch7 */
  const GEN = 25;
  function shift(o) {
    const { rate = 0.05, kids = 1, mode = 'steady', start = 0.01, gens = 60 } = o, p = [start]; let s = start;
    for (let g = 1; g <= gens; g++) { const c = mode === 'steady' ? rate : Math.min(1, rate * s), a = s * kids + (1 - s) * c, b = (1 - s) * (1 - c); s = a / (a + b); p.push(s); }
    const when = v => { const i = p.findIndex(q => q >= v); if (i < 0) return Infinity; if (i === 0) return 0; return (i - 1 + (v - p[i - 1]) / (p[i] - p[i - 1])) * GEN; };
    return { p, half: when(0.5), most: when(0.9) };
  }
  const steadyFor = (left, years) => 1 - Math.pow(left, GEN / years);

  /* ch9: Pew Research Center 2026. millions; TFR 2020-25 and 2065-70; life expectancy 2020 and 2070; median age 2020; net switching 2020-70 */
  const PEW = {
    muslim: { n0: 2022.59, n1: 3639.21, tfr: [3.1, 2.2], e0: [68, 77], age: 24, sw: -7.68, nat: 1624.3 },
    christian: { n0: 2268.86, n1: 2955.56, tfr: [2.5, 2.1], e0: [71, 77], age: 31, sw: -104.9, nat: 791.61 },
    none: { n0: 1905.36, n1: 1724.18, tfr: [1.3, 1.5], e0: [78, 85], age: 37, sw: 117.47, nat: -298.65 },
    hindu: { n0: 1177.86, n1: 1377.16, tfr: [1.9, 1.7], e0: [70, 81], age: 29, sw: -1.04, nat: 200.34 },
    buddhist: { n0: 324.19, n1: 250.09, tfr: [1.6, 1.6], e0: [76, 82], age: 40, sw: -5.91, nat: -68.18 },
    other: { n0: 172.17, n1: 188.19, tfr: [2.1, 2.0], e0: [73, 80], age: 34, sw: 1.51, nat: 14.51 },
    jewish: { n0: 14.78, n1: 17.75, tfr: [2.3, 2.0], e0: [80, 87], age: 38, sw: 0.55, nat: 2.42 }
  };
  const WORLD = [7885.81, 10152.15], A = 22, GIRL = 0.488;
  const tableCache = {};
  function lifeTable(e0) { // people alive in each five-year band per birth (width 5); band 21 is 105 and over
    const k = e0.toFixed(2); if (tableCache[k]) return tableCache[k];
    const make = a => { const inf = Math.max(0.003, 0.003 + (80 - e0) * 0.0022), L = []; let l = 1, sum = 0; for (let x = 0; x < 110; x++) { const h = a * Math.exp(0.095 * (x + 0.5)) + 0.0004, q = x === 0 ? inf : 1 - Math.exp(-h), m = l * (1 - q / 2); if (x % 5 === 0) L.push(0); L[L.length - 1] += m; sum += m; l *= 1 - q; } return { L, e0: sum }; };
    let lo = 1e-7, hi = 1e-2; for (let i = 0; i < 60; i++) { const m = Math.sqrt(lo * hi); make(m).e0 > e0 ? lo = m : hi = m; }
    return (tableCache[k] = make(Math.sqrt(lo * hi)));
  }
  const medianAge = p => { const T = p.reduce((a, b) => a + b, 0) / 2; let s = 0; for (let i = 0; i < A; i++) { if (s + p[i] >= T) return 5 * (i + (T - s) / p[i]); s += p[i]; } return 110; };
  function ages(age, e0) { const L = lifeTable(e0).L, at = r => L.map((v, i) => v * Math.exp(-r * (5 * i + 2.5))); let lo = -0.06, hi = 0.08; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; medianAge(at(m)) > age ? lo = m : hi = m; } const p = at((lo + hi) / 2), s = p.reduce((a, b) => a + b, 0); return p.map(v => v / s); }
  const BEAR = (() => { const w = []; for (let i = 3; i < 10; i++) { const x = 5 * i + 2.5; w.push(Math.exp(-((x - 28.5) ** 2) / (2 * 6.2 * 6.2))); } const s = w.reduce((a, b) => a + b, 0); return w.map(v => v / s); })();
  function project(key, o = {}) {
    const P = PEW[key], tfr = o.tfr == null ? P.tfr : [P.tfr[0], o.tfr], age = o.age == null ? P.age : o.age, sw = o.sw === false ? 0 : P.sw;
    let p = ages(age, P.e0[0]).map(v => v * P.n0); const N = [P.n0], first = p.slice(); let births = 0, deaths = 0;
    for (let s = 0; s < 10; s++) {
      const f = s / 9, tf = tfr[0] + (tfr[1] - tfr[0]) * f, e = P.e0[0] + (P.e0[1] - P.e0[0]) * (s + 0.5) / 10, L = lifeTable(e).L, q = new Array(A).fill(0);
      for (let i = 0; i < A - 1; i++) q[i + 1] = p[i] * L[i + 1] / L[i];
      let b = 0; for (let i = 3; i < 10; i++) b += (p[i] + q[i]) / 2 * GIRL_SHARE * tf * BEAR[i - 3]; // births in five years
      q[0] = b * L[0] / 5; births += b; deaths += p.reduce((a, v) => a + v, 0) + b - q.reduce((a, v) => a + v, 0);
      for (let i = 3; i < 6; i++) q[i] += sw / 10 / 3;
      p = q; N.push(p.reduce((a, v) => a + v, 0));
    }
    return { N, end: N[10], first, last: p, births, deaths, pew: P.n1, start: P.n0 };
  }
  const GIRL_SHARE = 0.497; // women as a share of each age band
  const REPL = 2.1;

  /* ch10 */
  const need = stay => REPL / stay;
  function generations(o) { // size in units of the start; the rest of society replaces itself; joiners are a share of those outside
    const { stay = 0.85, births = 2.1, join = 0, share = 0.1, gens = 10 } = o, S = [share], Z = [1]; let a = share, b = 1 - share;
    for (let g = 0; g < gens; g++) { const ka = a * births / REPL, kb = b, na = ka * stay + kb * join, nb = kb * (1 - join) + ka * (1 - stay); a = na; b = nb; S.push(a / (a + b)); Z.push(a / share); }
    return { share: S, size: Z, mult: births / REPL * stay, rest: join / (join + 1 - stay) };
  }

  const api = { fmt, clamp, rng, EMPIRE, T0, grow, slowed, stepped, EHRMAN, rateFor, fills, NET, circlesNet, ties, tiesMean, LAND, arrive, GEN, shift, steadyFor, PEW, WORLD, lifeTable, medianAge, ages, project, REPL, need, generations };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.ReligionModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
