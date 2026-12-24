/* What caused the French Revolution: data and models. Plain script in the browser (window.RevolutionModels), module in Node. */
(function (root) {
  'use strict';
  const D = typeof module !== 'undefined' && module.exports ? require('./data.js') : root.RevolutionData;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  // fixed decimals, thousands separators, a true minus sign, no "-0"
  function fmt(x, d = 0) {
    if (!isFinite(x)) return '–';
    const s = Math.abs(x).toFixed(d), [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+$)/g, ',') + (f ? '.' + f : '');
  }
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;

  /* ───────── ch2: the king's ledger. Million livres a year; the settings are this page's own round numbers ───────── */
  const BOOK = { y0: 1775, y1: 1789, debt0: 2500, tax: 400, other: 270, i: 0.05, war: 1000, warFrom: 1778, warYears: 5, reformFrom: 1783 };
  function ledger(o = {}) {
    const P = { ...BOOK, extra: 0, ...o }, rows = []; let debt = P.debt0;
    for (let y = P.y0; y <= P.y1; y++) {
      const interest = debt * P.i, tax = P.tax + (y >= P.reformFrom ? P.extra : 0);
      const war = y >= P.warFrom && y < P.warFrom + P.warYears ? P.war / P.warYears : 0;
      const gap = interest + P.other + war - tax; // borrowed this year (negative: paid back)
      rows.push({ y, debt, interest, tax, war, gap, share: interest / tax });
      debt += gap;
    }
    const e = rows[rows.length - 1]; // the state of the books at the start of 1789
    return { rows, end: e, need: e.gap }; // need: extra revenue a year that would stop the debt from growing
  }

  /* ───────── ch4: the bread account. Sous a day; 1 livre = 20 sous ───────── */
  const BREAD = { loafKg: 1.814, needKg: 1.62, paid: 0.6, low: 9, high: 14.5 };
  // Derejski 2024, table 1 (some wages date from 1790): livres a day
  const TRADES = [['helper', 1.15], ['paper', 1.25], ['baker', 1.4], ['builder', 1.5], ['carpenter', 2.25], ['smith', 2.5], ['mason', 3], ['gold', 5]];
  function bread({ wage = 25, price = BREAD.high, other = 0, needKg = BREAD.needKg, paid = BREAD.paid } = {}) {
    const income = wage * paid + other, cost = price * needKg / BREAD.loafKg;
    return { income, cost, share: cost / income, left: income - cost };
  }

  /* ───────── ch5: Labrousse's regional wheat prices, 1787-1790 ───────── */
  const REG = D.regions, reg = k => { const [p87, p88, p89, p90, n, km2] = REG[k]; return { k, p87, p88, p89, p90, n, km2, rise: p89 / p87 - 1, rise1: p89 / p88 - 1, dens: 1e4 * n / km2 }; };
  // Languedoc fills two rows with one series, equal to Bordeaux's for 1787 and 1790 in the published file, so both are left out
  const regions = Object.keys(REG).filter(k => k !== 'montpellier' && k !== 'toulouse').map(reg);

  /* ───────── ch6: one motion, two ways of counting ───────── */
  const CLERGY_MAY = 114 / 247, NOBLES_MAY = 47 / 235, CLERGY_JUNE = 149 / 295; // 6 May 1789: for checking credentials together (133 to 114, 188 to 47); 19 June: signatures over the most who could have been present (Hutt)
  function vote({ clergy = CLERGY_MAY, nobles = NOBLES_MAY, third = 1, size = [300, 300, 600] } = {}) {
    const yes = [clergy, nobles, third].map((s, i) => Math.round(s * size[i])), total = size[0] + size[1] + size[2];
    const chamber = yes.map((v, i) => 2 * v > size[i]), orders = chamber.filter(Boolean).length, heads = yes[0] + yes[1] + yes[2];
    return { yes, size, chamber, orders, byOrder: orders >= 2, heads, total, byHead: 2 * heads > total, short: Math.max(0, Math.floor(total / 2) + 1 - heads) };
  }

  /* ───────── ch7: the Great Fear on its recorded links ───────── */
  const NODES = D.nodes, LINKS = D.links, FROM = 20, TO = 37, GUESS = 29; // 29 July: the middle date of the dated places
  const adj = NODES.map(() => []);
  LINKS.forEach(([a, b, km]) => { adj[a].push([b, km]); adj[b].push([a, km]); });
  const comps = (() => {
    const seen = new Set(), out = [];
    NODES.forEach((_, i) => { if (seen.has(i)) return; const c = [i], q = [i]; seen.add(i); while (q.length) for (const [b] of adj[q.pop()]) if (!seen.has(b)) { seen.add(b); q.push(b); c.push(b); } out.push(c); });
    return out;
  })();
  // each linked cluster starts at its earliest dated place; km along the links from there
  const START = [], DIST = NODES.map(() => null);
  for (const c of comps) {
    const dated = c.filter(i => NODES[i][2]); if (dated.length < 2) continue;
    const s = dated.reduce((a, b) => (NODES[b][2] < NODES[a][2] ? b : a)), best = new Map([[s, 0]]), left = new Set([s]), done = new Set(); START.push(s);
    while (left.size) {
      let a = null; for (const x of left) if (a === null || best.get(x) < best.get(a)) a = x;
      left.delete(a); done.add(a); DIST[a] = { km: best.get(a), s };
      for (const [b, w] of adj[a]) if (!done.has(b) && (!best.has(b) || best.get(a) + w < best.get(b))) { best.set(b, best.get(a) + w); left.add(b); }
    }
  }
  const TEST = NODES.map((n, i) => i).filter(i => NODES[i][2] && DIST[i] && DIST[i].s !== i);
  const guessErr = mean(TEST.map(i => Math.abs(NODES[i][2] - GUESS)));
  const arrive = (i, v) => (DIST[i] ? NODES[DIST[i].s][2] + DIST[i].km / v : null);
  function fear(v) { const e = TEST.map(i => arrive(i, v) - NODES[i][2]); return { err: mean(e.map(Math.abs)), late: mean(e) }; }
  const dated = NODES.filter(n => n[2]).length, heard = d => NODES.filter(n => n[2] && n[2] <= d).length;
  const both = LINKS.filter(([a, b]) => NODES[a][2] && NODES[b][2]).map(([a, b]) => NODES[b][2] - NODES[a][2]);
  const FEAR = { places: NODES.length, links: LINKS.length, dated, clusters: comps.length, tested: TEST.length, guessErr, both: both.length, same: both.filter(x => x === 0).length, back: both.filter(x => x < 0).length,
    sameKm: mean(LINKS.filter(([a, b]) => NODES[a][2] && NODES[a][2] === NODES[b][2]).map(l => l[2])), timed: D.speeds.length, speedMean: mean(D.speeds), speedMedian: [...D.speeds].sort((a, b) => a - b).slice(54, 56).reduce((a, b) => a + b) / 2 }; // speeds: the dataset's own, for links that took a day or more

  /* an invented road map for the figure in ch7: km by road, news at 40 km a day */
  const ROADS = { speed: 40, links: [['A', 'B', 40], ['A', 'C', 60], ['B', 'C', 30], ['B', 'D', 80], ['C', 'E', 40], ['D', 'E', 50], ['D', 'F', 30], ['E', 'F', 40]], km: { A: 0 }, used: [] };
  for (let pass = 0; pass < 6; pass++) for (const [a, b, w] of ROADS.links) for (const [x, y] of [[a, b], [b, a]]) if (ROADS.km[x] != null && !(ROADS.km[y] <= ROADS.km[x] + w)) ROADS.km[y] = ROADS.km[x] + w;
  ROADS.used = ROADS.links.filter(([a, b, w]) => Math.abs(ROADS.km[a] - ROADS.km[b]) === w).map(([a, b]) => a + b);

  /* ───────── ch8: who goes first. Each number: how many others must already be out ───────── */
  const TOWNS = { a: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], b: [0, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], c: [0, 1, 1, 2, 6, 6, 6, 6, 6, 6, 7, 7] };
  function crowd({ town = 'a', shift = 0 } = {}) {
    const need = TOWNS[town].map(x => Math.max(0, x + shift)), steps = [0]; let n = 0;
    for (;;) { const m = need.filter(x => x <= n).length; if (m === n) break; n = m; steps.push(n); }
    return { need, out: n, steps, sum: TOWNS[town].reduce((a, b) => a + b, 0) };
  }

  /* ───────── ch10: prices and the Fear, region by region ───────── */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function corr(a, b) { const x = mean(a), y = mean(b); let xy = 0, xx = 0, yy = 0; a.forEach((v, i) => { xy += (v - x) * (b[i] - y); xx += (v - x) ** 2; yy += (b[i] - y) ** 2; }); return xy / Math.sqrt(xx * yy); }
  const MEASURE = { level: r => r.p89, rise: r => 100 * r.rise, rise1: r => 100 * r.rise1 };
  const cache = {};
  function link({ by = 'level', noBrittany = false, shuffles = 4000 } = {}) {
    const key = [by, noBrittany, shuffles].join(); if (cache[key]) return cache[key];
    const rows = regions.filter(r => !(noBrittany && r.k === 'rennes')).map(r => ({ k: r.k, x: MEASURE[by](r), y: r.dens })), x = rows.map(r => r.x), y = rows.map(r => r.y), r = corr(x, y), rand = rng(1789);
    let hit = 0; for (let s = 0; s < shuffles; s++) { for (let i = y.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [y[i], y[j]] = [y[j], y[i]]; } if (Math.abs(corr(x, y)) >= Math.abs(r) - 1e-12) hit++; }
    return (cache[key] = { rows, r, luck: hit / shuffles, n: rows.length });
  }

  const M = { fmt, clamp, mean, BOOK, ledger, BREAD, TRADES, bread, reg, regions, CLERGY_MAY, NOBLES_MAY, CLERGY_JUNE, vote, NODES, LINKS, OUTLINE: D.outline, FROM, TO, GUESS, DIST, TEST, START, arrive, fear, heard, FEAR, ROADS, TOWNS, crowd, corr, link };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.RevolutionModels = M;
})(typeof self !== 'undefined' ? self : this);
