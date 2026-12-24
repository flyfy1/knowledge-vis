/* How prices are chosen: the models. No text, no DOM. Runs in the browser (window.PriceModels) and in node. */
(function (root) {
'use strict';
const fmt = (x, d) => { const s = Number(x).toFixed(d || 0), [a, b] = s.split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',').replace('-', '\u2212') + (b ? '.' + b : ''); };

/* ch1: ten people, each with a highest price; one price for all */
const TEN = [20, 18, 16, 14, 12, 10, 8, 6, 4, 2], TEN_COST = 2;
const one = p => { const n = TEN.filter(v => v >= p).length; return { p, n, profit: n * (p - TEN_COST) }; };
const bestOne = () => { let b = one(1); for (let p = 2; p <= 20; p++) { const x = one(p); if (x.profit > b.profit) b = x; } return b; };
const SURVEY = [['cost', 54], ['rival', 27], ['other', 18]]; // ECB working paper 535, table 4 (rounded there; adds to 99)

/* ch2: share of customers that can leave after a rise d (share of price) when margin m (share of price) */
const canLose = (m, d) => d / (m + d);
const lost = (e, d) => 1 - Math.pow(1 + d, -e); // constant elasticity e

/* ch3: three groups choose among three versions. Values in money; making another copy costs nothing. */
const GROUPS = [50, 35, 15];
const TASTES = { mixed: [[10, 12, 13], [14, 24, 26], [16, 30, 60]], scaled: [[8, 12, 16], [12, 18, 24], [24, 36, 48]] };
function values(taste, worse) { // worse: money taken off Basic for the two groups that use the removed features
  return TASTES[taste].map((v, g) => (taste === 'mixed' && g > 0 ? [v[0] - (worse || 0), v[1], v[2]] : v.slice()));
}
function pick(v, prices) { // best surplus; nobody buys at a loss; a tie goes to the dearer version
  let k = -1, s = 0, pr = -1;
  for (let i = 0; i < 3; i++) { if (prices[i] == null) continue; const x = v[i] - prices[i]; if (x > s + 1e-9 || (Math.abs(x - s) <= 1e-9 && prices[i] > pr)) { k = i; s = x; pr = prices[i]; } }
  return k;
}
function menu(o) {
  const p = Object.assign({ taste: 'mixed', worse: 0, prices: [10, 24, 60] }, o), V = values(p.taste, p.worse), who = V.map(v => pick(v, p.prices));
  const income = who.reduce((a, k, g) => a + (k < 0 ? 0 : p.prices[k] * GROUPS[g]), 0), keep = who.map((k, g) => (k < 0 ? 0 : V[g][k] - p.prices[k]));
  return { p, V, who, income, keep, sold: new Set(who.filter(k => k >= 0)).size, most: V.reduce((a, v, g) => a + Math.max(...v) * GROUPS[g], 0) };
}
const menuCache = {};
function bestMenu(taste, worse) { // every whole price 1 to 60 for each version; best income with exactly 1, 2 and 3 versions sold
  const key = taste + (worse || 0); if (menuCache[key]) return menuCache[key];
  const V = values(taste, worse), best = [null, null, null, null], pr = [0, 0, 0];
  for (let a = 1; a <= 60; a++) for (let b = 1; b <= 60; b++) for (let c = 1; c <= 60; c++) {
    pr[0] = a; pr[1] = b; pr[2] = c; let inc = 0, m = 0;
    for (let g = 0; g < 3; g++) { const k = pick(V[g], pr); if (k >= 0) { inc += pr[k] * GROUPS[g]; m |= 1 << k; } }
    const n = (m & 1) + (m >> 1 & 1) + (m >> 2 & 1);
    if (n && (!best[n] || inc > best[n].income)) best[n] = { income: inc, prices: pr.map((x, i) => (m >> i & 1 ? x : null)) };
  }
  return (menuCache[key] = best);
}
function bestCostly(taste, cost) { // best profit with exactly 1, 2 and 3 versions sold when each copy has a cost
  const V = values(taste, 0), best = [null, -Infinity, -Infinity, -Infinity], pr = [0, 0, 0];
  for (let a = 1; a <= 60; a++) for (let b = 1; b <= 60; b++) for (let c = 1; c <= 60; c++) {
    pr[0] = a; pr[1] = b; pr[2] = c; let x = 0, m = 0; for (let g = 0; g < 3; g++) { const k = pick(V[g], pr); if (k >= 0) { x += (pr[k] - cost[k]) * GROUPS[g]; m |= 1 << k; } }
    const n = (m & 1) + (m >> 1 & 1) + (m >> 2 & 1); if (n && x > best[n]) best[n] = x;
  }
  return best;
}
function menuCount(taste, worse, fee) { // which number of versions leaves most after a fee for each version beyond the first
  const b = bestMenu(taste, worse), net = [1, 2, 3].map(n => (b[n] ? b[n].income - fee * (n - 1) : -Infinity)); let k = 0; net.forEach((x, i) => { if (x > net[k] + 1e-9) k = i; });
  return { net, n: k + 1, best: b };
}

/* ch5: two goods. Values 1..n for each; r from -1 (tastes opposed) through 0 (unrelated) to 1 (the same). */
const STIGLER = { a: [8000, 2500], b: [7000, 3000] };
const weight = (a, b, r, n) => (1 - Math.abs(r)) / (n * n) + (r > 0 && a === b ? r / n : 0) + (r < 0 && a + b === n + 1 ? -r / n : 0);
function buy2(a, b, p, P) { // 0 nothing, 1 A, 2 B, 3 both (as bundle or singly). Ties: buy, and buy more.
  let k = 0, s = 0; const t = (x, i) => { if (x >= s - 1e-9) { s = x; k = i; } };
  if (p != null) { t(a - p, 1); if (b > a) t(b - p, 2); if (P == null) { k = (a >= p ? 1 : 0) + (b >= p ? 2 : 0); return k; } }
  if (P != null) t(a + b - P, 3);
  return k;
}
function bundle(o) {
  const q = Object.assign({ r: 0, c: 0, n: 10 }, o), n = q.n, U = 1; let sep = { profit: -1 }, bun = { profit: -1 };
  for (let p = 1; p <= n; p++) { const x = 2 * (p - q.c) * (n + 1 - p) / n; if (x > sep.profit) sep = { p, P: null, profit: x }; }
  const tail = new Float64Array(2 * n + 3); // share with a + b >= P
  const pm = new Float64Array(2 * n + 3); for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) pm[a + b] += weight(a, b, q.r, n);
  for (let P = 2 * n; P >= 2; P--) { tail[P] = tail[P + 1] + pm[P]; }
  for (let P = 2; P <= 2 * n; P++) { const x = tail[P] * (P - 2 * q.c); if (x > bun.profit) bun = { p: null, P, profit: x }; }
  let mix = { profit: -1 };
  for (let p = 1; p <= n; p += U) for (let P = p; P <= Math.min(2 * p, 2 * n); P++) {
    let x = 0; for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) { const w = weight(a, b, q.r, n); if (!w) continue; const k = buy2(a, b, p, P); if (k === 3) x += w * (P - 2 * q.c); else if (k) x += w * (p - q.c); }
    if (x > mix.profit + 1e-12) mix = { p, P, profit: x };
  }
  return { p: q, sep, bun, mix };
}

/* ch7: n seats, N people look during the selling time, highest prices exponential with mean m that may rise with time.
   s runs from 0 (sale opens) to 1 (departure); mean at s is m(1 + g(s - 1/2)). Best price = mean + value of keeping the seat. */
const STEPS = 400;
function seats(o) {
  const q = Object.assign({ n: 10, N: 60, m: 150, g: 0 }, o), mean = s => q.m * (1 + q.g * (s - 0.5)), h = 1 / STEPS;
  const V = [new Float64Array(q.n + 1)]; // V[i][k]: value of k seats with i steps left
  const f = (v, s) => { const M = mean(s), d = new Float64Array(q.n + 1); for (let k = 1; k <= q.n; k++) d[k] = q.N * M * Math.exp(-1 - (v[k] - v[k - 1]) / M); return d; };
  const add = (v, d, x) => v.map((y, i) => y + d[i] * x);
  for (let i = 0; i < STEPS; i++) { const v = V[i], s = 1 - i * h, a = f(v, s), b = f(add(v, a, h / 2), s - h / 2), c = f(add(v, b, h / 2), s - h / 2), d = f(add(v, c, h), s - h); V.push(v.map((y, j) => y + h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j]))); }
  const price = (k, s) => { const x = Math.min(STEPS, Math.max(0, (1 - s) * STEPS)), i = Math.floor(x), w = x - i, a = V[i], b = V[Math.min(STEPS, i + 1)], D = (1 - w) * (a[k] - a[k - 1]) + w * (b[k] - b[k - 1]); return mean(s) + D; };
  const fixedAt = p => { let L = 0; const K = 200; for (let i = 0; i < K; i++) L += Math.exp(-p / mean((i + 0.5) / K)); L *= q.N / K; let pm = Math.exp(-L), left = 1, e = 0; for (let k = 0; k < q.n; k++) { left -= pm; e += left; pm *= L / (k + 1); } return p * e; }; // E[min(n, sales)] = sum over k<n of P(sales > k)
  let lo = q.m * 0.3, hi = q.m * 12; const G = (Math.sqrt(5) - 1) / 2; for (let i = 0; i < 70; i++) { const a = hi - G * (hi - lo), b = lo + G * (hi - lo); if (fixedAt(a) > fixedAt(b)) hi = b; else lo = a; }
  const fp = (lo + hi) / 2;
  return { p: q, mean, price, dyn: V[STEPS][q.n], fixed: fixedAt(fp), fixedPrice: fp, fixedAt, start: price(q.n, 0), V };
}
const exactSeats = (n, L, m) => { let t = 1, s = 1; for (let i = 1; i <= n; i++) { t *= L / i; s += t; } return m * Math.log(s); }; // Gallego and van Ryzin: L = N/e x share of time left
function meanPrice(S) { // average asking price over time while seats remain: chances of each seat count moved forward in time
  const { n, N } = S.p, K = 800, h = 1 / K; let q = new Float64Array(n + 1); q[n] = 1; const out = [];
  for (let i = 0; i <= K; i++) { const s = i * h, M = S.mean(s), left = 1 - q[0]; if (i % 40 === 0) { let a = 0; for (let k = 1; k <= n; k++) a += q[k] * S.price(k, s); out.push([s, a / left, q[0]]); } const d = q.slice(); for (let k = 1; k <= n; k++) { const x = q[k] * h * N * Math.exp(-S.price(k, s) / M); d[k] -= x; d[k - 1] += x; } q = d; }
  return out;
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function run(S, seed) { // one set of customers meets the moving price and the best single price
  const r = rng(seed), P = []; let s = 0; for (;;) { s -= Math.log(1 - r()) / S.p.N; if (s >= 1) break; P.push([s, -S.mean(s) * Math.log(1 - r())]); }
  let k = S.p.n, inc = 0, kf = S.p.n, incF = 0; const sales = [], path = []; let j = 0;
  for (let i = 0; i <= 200; i++) { const x = i / 200; while (j < P.length && P[j][0] <= x) { const [z, w] = P[j++]; if (k > 0) { const c = S.price(k, z); if (w >= c) { sales.push([z, c]); inc += c; k--; } } if (kf > 0 && w >= S.fixedPrice) { incF += S.fixedPrice; kf--; } } path.push([x, k > 0 ? S.price(k, x) : null]); }
  return { sales, path, income: inc, incomeFixed: incF, left: k, leftFixed: kf, lookers: P.length };
}

/* ch8: the first digit counts for more. Felt price = (1 - t) x price + t x whole units. */
const felt = (p, t) => (1 - t) * p + t * Math.floor(p + 1e-9);
const centFeels = t => ((1 - t) * 0.01 + t) * 100; // cents, going from x.99 to the next whole unit
const digitProfit = (p, o) => (p - o.c) * Math.pow(felt(p, o.t), -o.e);
function digit(o) {
  const q = Object.assign({ t: 0.2, e: 3, c: 3.4 }, o), plain = q.c * q.e / (q.e - 1); let b = 0, at = 0;
  for (let k = Math.round(q.c * 100) + 1; k <= 3000; k++) { const p = k / 100, y = digitProfit(p, q); if (y > b * (1 + 1e-12)) { b = y; at = p; } }
  const near = Math.round(plain * 100) / 100; // what a seller who ignores the first digit would charge
  return { p: q, plain: near, best: at, profit: b, gain: b / digitProfit(near, q) - 1, cent: centFeels(q.t), units: Math.pow(felt(at, q.t), -q.e) };
}

/* ch11: two prices, n visitors each, true shares who buy. Which side takes in more? Exact binomial sums. */
function pmf(n, a) { const v = new Float64Array(n + 1), m = Math.floor((n + 1) * a), top = Math.min(n, m); v[top] = 1; for (let k = top; k > 0; k--) v[k - 1] = v[k] * k / (n - k + 1) * (1 - a) / a; for (let k = top; k < n; k++) v[k + 1] = v[k] * (n - k) / (k + 1) * a / (1 - a); let s = 0; for (let k = 0; k <= n; k++) s += v[k]; for (let k = 0; k <= n; k++) v[k] /= s; return v; }
function right(q, n) { // chance the side that truly earns more also shows more; and chance of a draw
  const hi = q.p2 * q.a2 >= q.p1 * q.a1, [P, A, Q, B] = hi ? [q.p2, q.a2, q.p1, q.a1] : [q.p1, q.a1, q.p2, q.a2], x = pmf(n, A), y = pmf(n, B); let cum = 0, j = 0, win = 0, tie = 0;
  for (let k = 0; k <= n; k++) { const inc = k * P; while (j <= n && j * Q < inc - 1e-9) cum += y[j++]; win += x[k] * cum; if (j <= n && Math.abs(j * Q - inc) < 1e-9) tie += x[k] * y[j]; }
  return { win, tie, wrong: Math.max(0, 1 - win - tie) };
}
function test(o) {
  const q = Object.assign({ p1: 10, p2: 12, a1: 0.05, a2: 0.046, n: 200 }, o), e1 = q.p1 * q.a1, e2 = q.p2 * q.a2, d = Math.abs(e2 - e1), vr = q.p1 ** 2 * q.a1 * (1 - q.a1) + q.p2 ** 2 * q.a2 * (1 - q.a2);
  return { p: q, e1, e2, same: d < 1e-9, now: right(q, q.n), need: d < 1e-9 ? Infinity : vr * (1.6449 / d) ** 2, level: q.p1 * q.a1 / q.p2 }; // need: visitors a side to point the right way 95% of the time (normal approximation)
}

const M = { fmt, TEN, TEN_COST, one, bestOne, SURVEY, canLose, lost, GROUPS, TASTES, values, pick, menu, bestMenu, bestCostly, menuCount, STIGLER, weight, buy2, bundle, seats, exactSeats, meanPrice, run, felt, centFeels, digitProfit, digit, pmf, right, test };
if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.PriceModels = M;
})(typeof window !== 'undefined' ? window : globalThis);
