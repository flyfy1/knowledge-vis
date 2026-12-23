/* What the Black Death changed: the page's models. TUNED marks values that are this page's own illustration, not estimates.
   - ch2  three ways plague can pass (people's own fleas and lice; rats and their fleas; the lungs). Equations and fixed values as printed
          in Dean et al. 2018, PNAS 115(6), 1304-1309, Table 2. The transmission rates, which the paper fitted to each outbreak, are
          TUNED here inside its stated ranges; so are the town of 10,000 and the starting conditions.
   - ch3  earliest arrival over a network of towns (Dijkstra). Speeds by land, river and sea are the averages in Boerner and Severgnini
          2014 (LSE working paper 212, p. 24). Coordinates are rounded; the links between towns are this page's choice. Not fitted.
   - ch4  counting the dead (plain arithmetic): deaths = people before x (share covered by records x rate there + the rest x rate there).
          The settings are the reader's; the presets quote published figures.
   - ch6  land, labour and wages: Y = T^phi L^(1-phi), so wage = output per head = l^-phi and rent = l^(1-phi), all relative to 1348.
          Population either follows the English estimates of Broadberry et al. or this page's own path (TUNED): one blow, growth
          eta*ln(wage) as on the Britain page, and later epidemics every GAP years. Wage data: Clark 2004, Table 4, helpers' real wage.
   - ch7  a legal wage ceiling (own model, TUNED, rules after the 1349 Ordinance): the penalty is double the sum paid.
   - ch8  lords who hold together or compete (own model, TUNED): two resting points and a tipping point between them. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
    return v.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  }
  function rk4(f, y, h) {
    const n = y.length, add = (a, k, s) => a.map((v, i) => v + s * k[i]);
    const k1 = f(y), k2 = f(add(y, k1, h / 2)), k3 = f(add(y, k2, h / 2)), k4 = f(add(y, k3, h));
    const o = new Array(n); for (let i = 0; i < n; i++) o[i] = y[i] + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    return o;
  }

  /* ───────── ch2: three routes in one town ───────── */
  const DEAN = { town: 10000, seed: 5, sigInv: 8, gamInv: 2, g: 0.4, rl: 0.11, bl: 0.05, glInv: 3, gpInv: 2.5, ghInv: 10, grInv: 5.2, gr: 0.1, rf: 0.0084, Kf: 6, dfInv: 5, aNum: 3,
    /* TUNED, inside the paper's ranges */ blow: 0.02, bhigh: 0.5, br: 0.08, bh: 0.1 };
  // each returns the derivative; the last entry of the state is cumulative deaths of people
  const ROUTES = {
    lice: (P, x) => { const K = x; return { y0: [P.town - P.seed, 0, P.seed, 0, K * P.town, 0, 0], f: y => {
      const [S, A, B, R, u, v] = y, N = S + A + B + R, inf = P.bl * S * v / N, bite = (P.blow * A + P.bhigh * B) * u / N;
      return [-inf, inf - A / P.sigInv, (1 - P.g) * A / P.sigInv - B / P.gamInv, P.g * A / P.sigInv, P.rl * u * (1 - (u + v) / (K * N)) - bite, bite - v / P.glInv, B / P.gamInv]; } }; },
    lungs: (P, x) => { const b = x / P.gpInv; return { y0: [P.town - P.seed, P.seed, 0], f: y => { const N = y[0] + y[1]; const inf = N > 1e-9 ? b * y[0] * y[1] / N : 0; return [-inf, inf - y[1] / P.gpInv, y[1] / P.gpInv]; } }; },
    rats: (P, x) => { const n0 = x / 100 * P.town, a = P.aNum / n0, sick = Math.max(1, n0 / 1000); return { y0: [n0 - sick, sick, 0, P.Kf, 0, P.town, 0, 0], f: y => {
      const [S, I, R, H, F, Sh, Ih] = y, N = S + I + R, out = Math.exp(-a * N), rat = P.br * S * F / N * (1 - out), man = P.bh * Sh * F / (P.town - y[7]) * out;
      return [-rat, rat - I / P.grInv, P.gr * I / P.grInv, P.rf * H * (1 - H / P.Kf), (1 - P.gr) * I / P.grInv * H - F / P.dfInv, -man, man - Ih / P.ghInv, (1 - P.g) * Ih / P.ghInv]; } }; }
  };
  const ROUTE0 = { lice: 15, rats: 20, lungs: 1.1 };
  function town(route, x, o) {
    const P = Object.assign({}, DEAN, o), sys = ROUTES[route](P, x == null ? ROUTE0[route] : x), h = 0.05, days = P.days || 365, per = Math.round(1 / h);
    let y = sys.y0; const daily = []; let last = 0;
    for (let d = 0; d < days; d++) { for (let i = 0; i < per; i++) y = rk4(sys.f, y, h); const D = y[y.length - 1]; daily.push(D - last); last = D; }
    const top = Math.max(...daily);
    return { daily, dead: last / P.town, peak: daily.indexOf(top) + 1, top, y };
  }
  // people infected by one patient, at the start, when the go-between is the patient's own lice
  const licePass = (K, o) => { const P = Object.assign({}, DEAN, o); return K * (P.blow * P.sigInv + (1 - P.g) * P.bhigh * P.gamInv) * P.bl * P.glInv; };

  /* ───────── ch3: a network of towns ───────── */
  // [longitude, latitude, recorded arrival from, to] in months counted from January 1347 = 0 (a fraction inside the month)
  const TOWNS = {
    constantinople: [29.0, 41.0, 4, 6], messina: [15.6, 38.2, 8, 10], alexandria: [29.9, 31.2, 8, 11], genoa: [8.9, 44.4, 10, 13], marseille: [5.4, 43.3, 10, 13],
    pisa: [10.4, 43.7, 12, 13], venice: [12.3, 45.4, 12, 13], florence: [11.25, 43.8, 14, 15], tunis: [10.2, 36.8, 15, 16], toulouse: [1.4, 43.6, 15, 16], lyon: [4.8, 45.8, 15, 16],
    bordeaux: [-0.6, 44.8, 14, 18], paris: [2.35, 48.9, 17, 20], weymouth: [-2.5, 50.6, 16, 18], london: [-0.1, 51.5, 20, 23], vienna: [16.4, 48.2, 28, 29], strasbourg: [7.75, 48.6, 30, 31],
    bergen: [5.3, 60.4, 30, 32], cologne: [6.95, 50.9, 35, 36], lubeck: [10.7, 53.9, 40, 43], stockholm: [18.1, 59.3, 43, 44], moscow: [37.6, 55.8, 72, 84] };
  const LINKS = [ // [from, to, l land / r river / s sea]
    ['constantinople', 'messina', 's'], ['constantinople', 'alexandria', 's'], ['messina', 'tunis', 's'], ['messina', 'genoa', 's'], ['messina', 'marseille', 's'], ['messina', 'venice', 's'], ['messina', 'pisa', 's'],
    ['genoa', 'pisa', 's'], ['genoa', 'marseille', 's'], ['pisa', 'florence', 'l'], ['venice', 'florence', 'l'], ['florence', 'genoa', 'l'], ['marseille', 'lyon', 'r'], ['marseille', 'toulouse', 'l'],
    ['toulouse', 'bordeaux', 'r'], ['lyon', 'paris', 'l'], ['bordeaux', 'paris', 'l'], ['bordeaux', 'weymouth', 's'], ['weymouth', 'london', 'l'], ['weymouth', 'london', 's'], ['paris', 'london', 's'], ['venice', 'vienna', 'l'], ['lyon', 'strasbourg', 'l'],
    ['strasbourg', 'cologne', 'r'], ['paris', 'cologne', 'l'], ['vienna', 'strasbourg', 'l'], ['london', 'bergen', 's'], ['bergen', 'lubeck', 's'], ['cologne', 'lubeck', 'l'], ['lubeck', 'stockholm', 's'], ['stockholm', 'moscow', 'l'], ['lubeck', 'moscow', 'l'], ['vienna', 'moscow', 'l'], ['constantinople', 'vienna', 'l'], ['marseille', 'genoa', 'l'] ];
  const SPEED = { l: 3.5, r: 7.2, s: 10 }, MONTH = 365.25 / 12;
  function km(a, b) { const r = Math.PI / 180, [x1, y1] = TOWNS[a], [x2, y2] = TOWNS[b], h = Math.sin((y2 - y1) * r / 2) ** 2 + Math.cos(y1 * r) * Math.cos(y2 * r) * Math.sin((x2 - x1) * r / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(h)); }
  function spread(o) {
    const P = Object.assign({ land: SPEED.l, river: SPEED.r, sea: SPEED.s, ships: true, start: 'constantinople', t0: 5 }, o), v = { l: P.land, r: P.river, s: P.sea };
    const adj = {}; for (const k in TOWNS) adj[k] = [];
    // when the ships stop, a sea link can still be made on foot only where the page also draws a road
    for (const [a, b, m] of LINKS) { if (m === 's' && !P.ships) continue; const w = km(a, b) / v[m] / MONTH; adj[a].push([b, w, m]); adj[b].push([a, w, m]); }
    const at = {}, from = {}, done = new Set(); for (const k in TOWNS) at[k] = Infinity; at[P.start] = P.t0;
    for (;;) { let u = null; for (const k in at) if (!done.has(k) && at[k] < Infinity && (u === null || at[k] < at[u])) u = k; if (u === null) break; done.add(u);
      for (const [b, w, m] of adj[u]) if (at[u] + w < at[b]) { at[b] = at[u] + w; from[b] = [u, m]; } }
    const rows = Object.keys(TOWNS).map(k => { const [, , a, b] = TOWNS[k], t = at[k]; return { k, t, a, b, miss: t < a ? t - a : t > b ? t - b : 0, from: from[k] }; });
    const cmp = rows.filter(r => r.k !== P.start && isFinite(r.t));
    return { p: P, rows, at, from, hits: cmp.filter(r => Math.abs(r.miss) <= 2).length, n: rows.length - 1, reached: cmp.length, avg: cmp.reduce((s, r) => s + Math.abs(r.miss), 0) / cmp.length };
  }

  /* ───────── ch4: counting ───────── */
  function count(o) { const P = Object.assign({ pop: 80, cover: 0.5, rec: 0.5, rest: 0.3 }, o), rate = P.cover * P.rec + (1 - P.cover) * P.rest; return { p: P, rate, dead: P.pop * rate, naive: P.pop * P.rec }; }

  /* ───────── ch6: land, labour, wages ───────── */
  // Broadberry, Campbell, van Leeuwen et al.: England, millions
  const POP = [[1300, 4.73], [1315, 4.69], [1348, 4.81], [1351, 2.60], [1377, 2.50], [1400, 2.08], [1450, 1.90], [1490, 2.14], [1541, 2.83], [1560, 3.02], [1600, 4.11]];
  // Clark 2004, Table 4: real day wage of building helpers, by decade (his index)
  const CLARK = [[1300, 43.3], [1310, 39.7], [1320, 40.9], [1330, 48.1], [1340, 47.6], [1350, 53.0], [1360, 61.1], [1370, 66.6], [1380, 74.8], [1390, 70.0], [1400, 76.5], [1410, 73.6], [1420, 82.6], [1430, 82.3], [1440, 93.8], [1450, 96.8], [1460, 94.2], [1470, 90.9], [1480, 86.7], [1490, 91.5], [1500, 92.1], [1510, 90.5], [1520, 78.5], [1530, 77.2], [1540, 74.9], [1550, 63.3], [1560, 68.4], [1570, 64.5], [1580, 58.7], [1590, 48.6]];
  const REAL = CLARK.map(([y, w]) => ({ y: y + 5, w: w / 47.6 }));
  const LAND = { phi: 0.4, blow: 0.46, eta: 0.05, gap: 12, hit: 0.15, stop: 1480 };
  function popAt(y) { if (y <= POP[0][0]) return POP[0][1]; for (let i = 1; i < POP.length; i++) if (y <= POP[i][0]) { const [a, p] = POP[i - 1], [b, q] = POP[i]; return p * Math.pow(q / p, (y - a) / (b - a)); } return POP[POP.length - 1][1]; }
  function land(o) {
    const P = Object.assign({ path: 'england' }, LAND, o), pts = [];
    let x = 0; // ln(population / population of 1348)
    for (let y = 1300; y <= 1600; y++) {
      if (P.path === 'england') x = Math.log(popAt(y) / popAt(1348));
      else if (y === 1349) x = Math.log(1 - P.blow);
      else if (y > 1349) { x *= Math.exp(-P.eta * P.phi); if (P.path === 'again' && y <= P.stop && (y - 1349) % P.gap === 0) x += Math.log(1 - P.hit); }
      pts.push({ y, l: Math.exp(x), w: Math.exp(-P.phi * x), rent: Math.exp((1 - P.phi) * x) });
    }
    return { p: P, pts, at: y => pts[y - 1300] };
  }

  /* ───────── ch7: a ceiling on wages ───────── */
  // legal wage = 1; m = what an extra worker is worth to an employer; places differ in the chance p of being fined, spread evenly from 0 to 2*risk.
  // Paying b off the books costs b(1 + 2p), because the fine is double the sum paid. Employers bid until b(1 + 2p) = m.
  function ceiling(o) {
    const P = Object.assign({ m: 1.45, risk: 0.15 }, o), cut = (P.m - 1) / 2, top = 2 * P.risk;
    const out = top <= 0 ? (cut > 0 ? 1 : 0) : clamp(cut / top, 0, 1), pm = Math.min(cut, top);
    const paid = out === 0 ? 1 : top <= 0 ? P.m : (P.m * Math.log(1 + 2 * pm) / 2 + (top - pm)) / top;
    return { p: P, cut, out, paid, need: cut, pay: p => (p < cut ? P.m / (1 + 2 * p) : 1) };
  }

  /* ───────── ch8: hold together or compete ───────── */
  // h = share of lords who hold their serfs to the old terms. Gain from holding over competing: D = (1 + s)h - (s + t - p).
  // s labour shortage, t ways out for serfs (towns, free land, rival lords), p backing from the ruler and the law.
  function lords(o) {
    const P = Object.assign({ h0: 0.5, s: 0.6, t: 0.5, p: 0.2, k: 0.1, years: 200 }, o), tip = (P.s + P.t - P.p) / (1 + P.s);
    const f = ([h]) => [P.k * h * (1 - h) * ((1 + P.s) * h - (P.s + P.t - P.p))], pts = []; let y = [P.h0];
    for (let t = 0; t <= P.years; t++) { pts.push(y[0]); for (let i = 0; i < 10; i++) y = rk4(f, y, 0.1); }
    return { p: P, tip, pts, end: pts[pts.length - 1], calm: (P.t - P.p) };
  }

  const api = { count, POP, CLARK, REAL, LAND, popAt, land, ceiling, lords, TOWNS, LINKS, SPEED, MONTH, km, spread, clamp, fmt, rk4, DEAN, ROUTES, ROUTE0, town, licePass };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PlagueModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
