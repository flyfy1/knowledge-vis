#!/usr/bin/env node
/* Checks for the models of biology/cells/how-cells-divide, against published figures or an independent calculation.
   Run: node biology/cells/how-cells-divide/tests/models.cjs */
'use strict';
const path = require('path'), fs = require('fs');
const M = require(path.join(__dirname, '..', 'models.js'));
let n = 0, fails = 0;
const ok = (name, c, note) => { n++; if (!c) fails++; console.log((c ? 'ok    ' : 'FAIL  ') + name + (note ? '  - ' + note : '')); };
const near = (a, b, t) => Math.abs(a - b) <= t;

/* ch1 */
{ const G = M.grow({}); let r = G.o.r0; const h = 0.001;
  for (let i = 0; i < 336 / h; i++) { const S = 4 * Math.PI * r * r, V = M.vol(r), dV = G.o.a * S - G.o.b * V; r += dV / S * h; }   // food in through the surface, spent in the volume
  ok('ch1 the exact growth curve matches a step-by-step integration', near(r, G.r(336), 1e-3), r.toFixed(4));
  ok('ch1 surface / volume is 3 / radius', near(4 * Math.PI * 81 / M.vol(9), G.sv(9), 1e-12));
  ok('ch1 one round takes about a day', G.cycle > 18 && G.cycle < 24, G.cycle.toFixed(1) + ' h');
  ok('ch1 ten times the distance takes 100 times as long', near(G.cross(10) / G.cross(1), 100, 1e-9));
  ok('ch1 crossing times follow the source: 1 um about 0.01 s, 20 um about 10 s', G.cross(10) > 5 && G.cross(10) < 15 && G.cross(0.5) > 0.005 && G.cross(0.5) < 0.03, G.cross(10) + ' s');
  for (const m of [2, 5, 20, 60]) for (const a of [0.08, 0.12, 0.2]) { const g = M.grow({ m, a }); if (isFinite(g.first)) { const e = 1e-6, b = g.split(g.first - e).total, c = g.split(g.first + e).total; ok('ch1 splitting conserves volume m=' + m + ' a=' + a, near(b, c, 1e-3 * m)); } else ok('ch1 a size out of reach is never reached m=' + m + ' a=' + a, Math.pow(g.rStar / 7, 3) <= m); }
}
/* ch2, ch3 */
ok('ch2 two sets of DNA are about 2 m', near(M.dnaMetres, 2.08, 0.01));
ok('ch1 cells a second', near(M.perSecond, 3.82e6, 1e4));
ok('ch3 46 blind throws come right once in 70 trillion', near(M.blindOdds / 1e12, 70.4, 0.1));
/* ch4: the rate formula against threads fired one at a time in three dimensions */
{ for (const bias of [false, true]) {
    const X = M.search({ n: 3, bias, rho: 0.4 }, 4), o = X.o, rnd = M.rng(77), N = 3e6;
    const q = X.k[0], p = [q.x - q.side * o.R, q.y, q.z]; let hits = 0, time = 0;
    for (let i = 0; i < N; i++) {
      const u = 2 * rnd() - 1, f = 2 * Math.PI * rnd(), s = Math.sqrt(1 - u * u), d = [u, s * Math.cos(f), s * Math.sin(f)];
      const into = -q.side * d[0], len = bias ? Math.max(0, 2 * o.R * into) : -8.5 * Math.log(1 - rnd());
      time += len / o.vg + len / o.vs + o.rest;
      const along = p[0] * d[0] + p[1] * d[1] + p[2] * d[2];
      if (along > 0 && along <= len && p[0] * p[0] + p[1] * p[1] + p[2] * p[2] - along * along < o.rho * o.rho) hits++;
    }
    const rate = 250 * hits / time;
    ok('ch4 rate against fired threads, ' + (bias ? 'favoured' : 'random'), Math.abs(rate / q.rate - 1) < 0.12, 'fired ' + rate.toFixed(4) + ', formula ' + q.rate.toFixed(4) + ' per min');
  }
  const X = M.search({ bias: true, move: true, rho: 0.2 }, 1);
  ok('ch4 full help matches Paul et al. 2009: two thirds by 6 min', near(X.share(6), 2 / 3, 0.03), X.share(6).toFixed(3));
  ok('ch4 full help matches Paul et al. 2009: nine tenths by 13 min', near(X.share(13), 0.9, 0.03), X.share(13).toFixed(3));
  ok('ch4 equal rates: the last takes H(92) times one', near(X.last * X.k[0].rate, M.harmonic(92), 0.02), (X.last * X.k[0].rate).toFixed(3));
  ok('ch4 no help is far too slow (Wollman et al. 2005)', M.search({}, 1).last > 120);
  for (let s = 1; s <= 9; s++) ok('ch4 arrangement ' + s + ': helpers always speed it up', M.search({ bias: true }, s).last < M.search({}, s).last && M.search({ bias: true, move: true }, s).last < M.search({ bias: true }, s).last);
  let m = 0; for (let s = 1; s <= 400; s++) m += M.search({ bias: true, move: true, rho: 0.2, n: 10 }, s).lastRun / 400;
  ok('ch4 the average last capture matches runs', Math.abs(m / M.search({ bias: true, move: true, rho: 0.2, n: 10 }, 1).last - 1) < 0.07);
}
/* ch5 */
{ const W = M.wait({}); ok('ch5 H(92) = 5.1', near(M.harmonic(92), 5.104, 0.001));
  const big = M.wait({ cells: 40000 }, 9), mean = big.last.reduce((a, b) => a + b, 0) / 40000;
  ok('ch5 mean of the slowest matches a run', near(mean, W.meanLast, 0.1), mean.toFixed(2) + ' against ' + W.meanLast.toFixed(2));
  ok('ch5 share cut too early matches a run', near(big.runEarly / 40000, W.early, 0.005), (W.early * 100).toFixed(2) + '%');
  ok('ch5 the timer for one in a thousand', near(W.earlyAt(W.need(0.001)), 0.001, 1e-9), W.need(0.001).toFixed(1) + ' min');
  for (let tau = 1; tau <= 8; tau += 0.5) for (let k = 8; k <= 120; k += 28) { const w = M.wait({ tau, n: k, cells: 1 }); ok('ch5 a timer that fails is always shorter than the one needed, tau ' + tau + ' n ' + k, [10, 40, 100].every(c => (w.earlyAt(c) >= 0.001) === (c <= w.need(0.001) + 1e-9))); } }
/* ch6: a population that really doubles, counted */
{ ok('ch6 last hour of 24 shows as 2.9 %', near(M.shareGrow(23, 24, 24), Math.pow(2, 1 / 24) - 1, 1e-12) && near(M.shareGrow(23, 24, 24), 0.0293, 1e-4));
  ok('ch6 all ages add up to one', near(M.shareGrow(0, 24, 24), 1, 1e-12));
  const end = 24 * 9.37;
  // smear the start over a cycle by weighting each founder with its expected share, so that the counting moment does not matter
  let num = 0, den = 0; for (let i = 0; i < 24000; i++) { const phase = i / 1000, k = Math.floor((end + phase) / 24), age = end + phase - 24 * k, w = Math.pow(2, k) * Math.pow(2, -phase / 24); den += w; if (age >= 23) num += w; }
  ok('ch6 founders weighted by their number of descendants give the same share', near(num / den, 0.0293, 2e-4), (num / den * 100).toFixed(2) + '%');
  let c = 0; for (let s = 1; s <= 200; s++) c += M.snap({}, s).count / 200000; ok('ch6 pictures average to the share', near(c, 0.0293, 0.0012), (c * 100).toFixed(2) + '%');
  for (const d of [0.5, 1, 4]) for (const T of [10, 24, 30]) { ok('ch6 growing: always too low d=' + d + ' T=' + T, M.snap({ d, T }).naive < d); ok('ch6 level: exact d=' + d + ' T=' + T, near(M.snap({ d, T, grow: false }).naive, d, 1e-9)); } }
/* ch9 */
{ // two chromosomes of a loose pair each pick a side
  const rnd = M.rng(21); let bad = 0; const N = 200000;
  for (let c = 0; c < N; c++) { let wrong = false; for (let i = 0; i < 23; i++) if (rnd() < 0.01 && (rnd() < 0.5) === (rnd() < 0.5)) wrong = true; if (wrong) bad++; }
  ok('ch9 share with a wrong pair matches runs', near(bad / N, M.anyWrong(23, 0.01), 0.003), (bad / N * 100).toFixed(2) + '%');
  ok('ch9 no loose pairs, no mistakes', M.anyWrong(23, 0) === 0);
  // the formula of Morris et al. 2002, written out again
  const f = a => { const inner = 1 + Math.exp(-0.282 * (a - 37.23)); return 1 / (1 + Math.exp(7.330 - 4.211 / inner)); };
  ok('ch9 Morris table', [20, 25, 30, 35, 40, 45].every(a => near(f(a), M.morris(a), 1e-15)), [20, 25, 30, 35, 40, 45].map(a => Math.round(f(a) * 1e4)).join(' ')); }
/* the paper's printed table, as quoted on Wikipedia (Down syndrome): 1 in 1,441 at 20, 959 at 30, 84 at 40 */
for (const [a, x] of [[20, 1441], [30, 959], [40, 84]]) ok('ch9 formula within 5% of the printed table at ' + a, Math.abs(1 / M.morris(a) / x - 1) < 0.05, '1 in ' + Math.round(1 / M.morris(a)));
ok('ch9 at every age in the table more than 97% are born without it', [20, 25, 30, 35, 40, 45].every(a => 1 - M.morris(a) > 0.97));
for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(__dirname, '..', 'content.' + l + '.md'), 'utf8'); ok(l + ' names Henrietta Lacks if it names HeLa', !s.includes('HeLa') || s.includes('Henrietta Lacks')); }
/* ch10 */
{ for (const e of [-0.05, 0, 0.05]) { let alive = 0, total = 0; for (let s = 1; s <= 30; s++) { const x = M.tissue({ e, weeks: 52 }, s).at(52); alive += x.alive / 12000; total += x.total / 12000; } const X = M.familyExact(0.1, e, 52);
    ok('ch10 families left, e=' + e, near(alive, X.alive, 0.012), alive.toFixed(3) + ' against ' + X.alive.toFixed(3)); ok('ch10 total, e=' + e, Math.abs(total / X.mean - 1) < 0.1, total.toFixed(2) + ' against ' + X.mean.toFixed(2)); }
  ok('ch10 balanced: 1 / (1 + r t)', near(M.familyExact(0.1, 0, 52).alive, 1 / 6.2, 1e-12)); ok('ch10 a tiny tip is continuous with balance', near(M.familyExact(0.1, 1e-9, 52).alive, 1 / 6.2, 1e-5)); }
/* bound numbers appear in both languages; nothing unpublished is linked */
{ const dir = path.join(__dirname, '..'), B = require(path.join(dir, 'bindings.cjs'))(M);
  const want = { 'ch1.sec': '3,800,000', 'ch1.max': '79', 'ch2.dna': '2.1', 'ch3.odds': '70', 'ch4.slow': '28', 'ch4.six': '67%', 'ch4.thirteen': '91%', 'ch4.last': '28', 'ch5.h': '5.1', 'ch5.need': '46', 'ch5.cut': '43', 'ch6.share': '2.9%', 'ch9.w': '11%', 'age.w40': '116', 'age.n40': '9,884', 'age.ratio': '16', 'age.p40': '99%', 'age.p45': '97%', 'ch10.alive': '16%', 'ch10.size': '6.2' };
  for (const k in want) ok('bound ' + k, B[k] === want[k], B[k]);
  for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(dir, 'content.' + l + '.md'), 'utf8'); ok(l + ' does not link the unpublished page on cancer', !s.includes('how-cancer-starts')); ok(l + ' says no doctor reviewed it before the subtitle', s.indexOf('{#nodoc') > 0 && s.indexOf('{#nodoc') < s.indexOf('{.sub}')); } }
console.log((n - fails) + '/' + n + ' model checks passed'); process.exit(fails ? 1 : 0);
