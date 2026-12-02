'use strict';
// Pins the page's models against closed forms, hand derivations and independent recomputation, and every prose number
// ({=…} bindings) against the model. Also: copy parity, no hand-typed Chinese in index.html outside pre-fill, every
// literal key app.js uses exists, registry anchors.
// Run: node society/networks/how-small-choices-become-big-patterns/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eqB = (keys, want) => ok('bindings ' + keys.join(' '), keys.every((k, i) => B[k] === want[i]), keys.map(k => B[k]).join(' | '));

/* ch1: Schelling */
{
  const S = M.schellingInit({});
  let a = 0, b = 0, e = 0; for (const v of S.g) { if (v === 1) a++; else if (v === 2) b++; else e++; }
  ok('ch1 city: 1,600 cells, 160 empty, 720 + 720 agents', S.N === 1600 && e === 160 && a === 720 && b === 720, [a, b, e].join());
  const R0 = M.schellingRun({ tol: 0 });
  ok('ch1 tolerance 0: nobody moves', R0.rounds === 1 && R0.settled && Math.abs(R0.like - R0.start) < 1e-12);
  const R = M.schellingRun({});
  ok('ch1 default run settles with nobody discontented', R.settled && R.unhappy === 0);
  // every agent content at the end, checked by hand from the grid
  { const g = R.S.g, nn = R.S.n; let bad = 0;
    for (let i = 0; i < g.length; i++) { if (!g[i]) continue; const x = i % nn, y = (i - x) / nn; let s = 0, o = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const v = g[((y + dy + nn) % nn) * nn + (x + dx + nn) % nn]; if (v) { o++; if (v === g[i]) s++; } }
      if (o && s / o < 0.3 - 1e-12) bad++; }
    ok('ch1 hand check: every agent has ≥ 30% like neighbours', bad === 0, bad); }
  near('ch1 random start ≈ half like neighbours', R.start, 0.5, 0.03);
  ok('ch1 segregation rises with tolerance (0.25 < 0.3 < 0.5)', M.schellingRun({ tol: 0.25 }).like < R.like && R.like < M.schellingRun({ tol: 0.5 }).like);
  let lo = 1, hi = 0; for (let s = 1; s <= 12; s++) { const x = M.schellingRun({ seed: s }).like; lo = Math.min(lo, x); hi = Math.max(hi, x); }
  ok('ch1 12 seeds all end between 70% and 80%', lo > 0.7 && hi < 0.8, lo + ' ' + hi);
  eqB(['ch1.start', 'ch1.rounds', 'ch1.like', 'ch1.lo', 'ch1.hi', 'ch1.l25', 'ch1.l50'], ['50%', '6', '74%', '74%', '75%', '56%', '85%']);
}

/* ch2: thresholds */
{
  ok('ch2 0..99 → everyone, in 100 rounds', M.cascade(M.uniformTh(100)).final === 100 && M.cascade(M.uniformTh(100)).hist.length === 101);
  ok('ch2 one threshold 1 → 2 stops at 1', M.cascade(M.brokenTh(100)).final === 1);
  ok('ch2 all thresholds 5, nobody at 0 → nobody', M.cascade(new Array(100).fill(5)).final === 0);
  near('ch2 Φ(1.96)', M.Phi(1.96), 0.9750021, 2e-7); near('ch2 Φ(−1)', M.Phi(-1), 0.1586553, 2e-7); near('ch2 Φ(0)', M.Phi(0), 0.5, 1e-9);
  const c = M.criticalSigma(25);
  near('ch2 critical σ ≈ 12.2 (Granovetter 1978)', c, 12.2, 0.05);
  ok('ch2 just below / above critical σ', M.normalCascade(25, c - 0.05).final < 10 && M.normalCascade(25, c + 0.05).final > 99);
  // the fixed point satisfies r = 100·Φ((r − μ)/σ)
  const r = M.normalCascade(25, 10).final; near('ch2 fixed point', r, 100 * M.Phi((r - 25) / 10), 1e-6);
  eqB(['ch2.full', 'ch2.one', 'ch2.crit', 'ch2.s12', 'ch2.s123'], ['100', '1', '12.2', '4', '100']);
}

/* ch3: Watts–Strogatz */
{
  const ring = M.wsStats({ p: 0 });
  near('ch3 ring clustering = 3(k−2)/4(k−1) = 0.6', ring.C, 0.6, 1e-12);
  near('ch3 ringC0(6)', M.ringC0(6), 0.6, 1e-15);
  // ring distance by hand: offset d is ceil(min(d, n−d)/3) steps
  let s = 0; for (let d = 1; d < 400; d++) s += Math.ceil(Math.min(d, 400 - d) / 3);
  near('ch3 ring mean path by hand', ring.L, s / 399, 1e-9);
  const adj = M.ws({ p: 0.1, seed: 2 }); let deg = 0; adj.forEach(a => { deg += a.length; });
  ok('ch3 rewiring keeps 1,200 links', deg === 2400);
  const cv = M.wsCurve({}, 3), at = p => cv.find(x => x.p === p);
  ok('ch3 small world at p = 0.01: L below half, C above 90%', at(0.01).l < 0.5 && at(0.01).c > 0.9);
  ok('ch3 random end: C small', at(1).c < 0.1);
  near('ch3 ln 8e9 / ln 150', M.randomDistance(8e9, 150), Math.log(8e9) / Math.log(150), 1e-12);
  eqB(['ch3.L0', 'ch3.C0', 'ch3.l01', 'ch3.c01', 'ch3.l10', 'ch3.c10', 'ch3.six'], ['33.8', '0.60', '40%', '97%', '15%', '73%', '4.6']);
}

/* ch4: preferential attachment */
{
  const BA = M.degreeStats(M.grow({ a: 1 })), UN = M.degreeStats(M.grow({ a: 0 }));
  near('ch4 mean degree = 2·(3 + 2·1997)/2000', BA.mean, 2 * (3 + 2 * 1997) / 2000, 1e-12);
  near('ch4 BA: share with k = m is 2/(m+2) = 0.5', BA.atMin(2), M.baPk(2, 2), 0.03);
  near('ch4 uniform: share with k = m is 1/(m+1)', UN.atMin(2), M.uniPk(2, 2), 0.03);
  let sBA = 0, sU = 0; for (let k = 2; k < 100000; k++) { sBA += M.baPk(k, 2); sU += M.uniPk(k, 2); }
  near('ch4 BA P(k) sums to 1', sBA, 1, 1e-6); near('ch4 uniform P(k) sums to 1', sU, 1, 1e-9);
  // average over seeds: P(k ≥ 10) against theory
  let tail = 0; const tailTh = 1 - [2, 3, 4, 5, 6, 7, 8, 9].reduce((a, k) => a + M.baPk(k, 2), 0);
  for (let s = 1; s <= 5; s++) { const d = M.degrees(M.grow({ seed: s })); tail += d.filter(x => x >= 10).length / d.length; }
  near('ch4 BA tail P(k ≥ 10) ≈ theory', tail / 5, tailTh, 0.012);
  ok('ch4 hubs only with preferential attachment', BA.max > 5 * UN.max);
  eqB(['ch4.mean', 'ch4.maxPA', 'ch4.topPA', 'ch4.maxU', 'ch4.topU', 'ch4.medPA', 'ch4.atMin'], ['4.0', '140', '11%', '19', '3.7%', '2', '51%']);
}

/* ch5: friendship paradox */
{
  const star = M.fromEdges(5, [[0, 1], [0, 2], [0, 3], [0, 4]]), F = M.friendship(star);
  near('ch5 star mean 1.6', F.mean, 1.6, 1e-12); near('ch5 star along an edge 2.5', F.friendEdge, 2.5, 1e-12); near('ch5 star local 3.4', F.friendLocal, 3.4, 1e-12);
  const adj = M.grow({}), FB = M.friendship(adj);
  let s = 0, c = 0; adj.forEach(nb => nb.forEach(j => { s += adj[j].length; c++; }));
  near('ch5 friendEdge = mean degree over all link ends (brute force)', FB.friendEdge, s / c, 1e-9);
  const smp = M.sampleFriends(adj, 20000, 3);
  near('ch5 sampling a random person then a random friend ≈ friendLocal', M.mean(smp.map(x => x[1])), FB.friendLocal, 0.6);
  near('ch5 sampled people ≈ mean degree', M.mean(smp.map(x => x[0])), FB.mean, 0.15);
  eqB(['ch5.mean', 'ch5.edge', 'ch5.local', 'ch5.fewer', 'ch5.edgeU', 'ch5.fewerU'], ['4.0', '12.3', '14.6', '88%', '5.5', '71%']);
}

/* ch6: spreading */
{
  const E = M.net('er'), Bn = M.net('ba');
  near('ch6 ER mean degree 4', M.degreeStats(E).mean, 4, 1e-9);
  near('ch6 ER threshold ≈ 1/⟨k⟩ = 0.25', M.tc(E), 0.25, 0.01);
  ok('ch6 BA threshold well below ER', M.tc(Bn) < 0.5 * M.tc(E));
  // above threshold on ER: final size = giant component of the percolated graph, S = 1 − exp(−4T·S)
  let S = 0.5; for (let i = 0; i < 200; i++) S = 1 - Math.exp(-4 * 0.5 * S);
  near('ch6 ER at T = 0.5 against percolation theory', M.attack(E, 0.5), S, 0.03);
  ok('ch6 ER below threshold stays small', M.attack(E, 0.15) < 0.02);
  ok('ch6 vaccinating friends beats random on the hub network', M.coverageNeeded(Bn, 0.4, 'friends', 0.02) < M.coverageNeeded(Bn, 0.4, 'random', 0.02));
  const vac = M.vaccinate(Bn, 'friends', 0.2, M.rng(1)); let nv = 0, kv = 0; vac.forEach((v, i) => { if (v) { nv++; kv += Bn[i].length; } });
  ok('ch6 friend vaccination covers 20% and hits above-average degrees', nv === 400 && kv / nv > 6, kv / nv);
  ok('ch6 simple contagion always reaches everyone', M.complexCurve(1, 10).every(q => q.share === 1));
  ok('ch6 complex contagion fails on random networks', M.complexSpread({ p: 1, need: 2, seed: 1 }).share < 0.1);
  ok('ch6 complex contagion still full at 10% rewiring (prose)', M.complexCurve(2, 10).find(q => q.p === 0.1).full === 1);
  eqB(['ch6.tcER', 'ch6.tcBA', 'ch6.maxBA', 'ch6.maxER', 'ch6.er20', 'ch6.ba20', 'ch6.er40', 'ch6.ba40'], ['0.252', '0.088', '140', '13', '1.3%', '14%', '65%', '64%']);
  eqB(['ch6.vERr', 'ch6.vERf', 'ch6.vBAr', 'ch6.vBAf'], ['45%', '33%', '61%', '17%']);
  eqB(['ch6.sR0', 'ch6.sR10', 'ch6.cR0', 'ch6.c30', 'ch6.c100'], ['66', '7', '98', '43%', '3%']);
  ok('ch6 the hub network in ch6 is the ch4 network', B['ch6.maxBA'] === B['ch4.maxPA']);
}

/* ch7: cultural market */
{
  const K0 = M.market({ w: 0, U: 20000 }), qs = K0.q.reduce((a, b) => a + b, 0);
  let err = 0; K0.q.forEach((q, i) => { err = Math.max(err, Math.abs(M.mean(K0.worlds.map(w => w[i])) - q / qs)); });
  ok('ch7 no influence: shares → appeal shares', err < 0.004, err);
  near('ch7 Gini of equal shares is 0', M.gini([1, 1, 1, 1]), 0, 1e-12); near('ch7 Gini of one winner of 4 is 0.75', M.gini([0, 0, 0, 1]), 0.75, 1e-12);
  const g = [0, 0.5, 0.9].map(w => M.market({ w })), mean3 = ws => ws.map(w => [1, 2, 3].map(s => M.market({ w, seed: s })));
  ok('ch7 unpredictability rises with influence', g[0].U < g[1].U && g[1].U < g[2].U);
  const avgG = mean3([0, 0.9]).map(ms => M.mean(ms.map(m => m.gini)));
  ok('ch7 inequality rises with influence (3 seeds)', avgG[0] < avgG[1], avgG.join());
  eqB(['ch7.win0', 'ch7.g0', 'ch7.u0', 'ch7.g9', 'ch7.u9', 'ch7.win9', 'ch7.b9lo', 'ch7.b9hi'], ['2', '0.27', '16%', '0.40', '80%', '7', '7', '34']);
}

/* literal model inputs stated in the prose */
{
  const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
  ok('inputs: 40 × 40, one tenth empty, 30%', zh.includes('40 × 40') && M.CH1.n === 40 && M.CH1.empty === 0.1 && M.CH1.tol === 0.3);
  ok('inputs: 400 people, 6 neighbours', zh.includes('400 个人、每人 6 个近邻') && M.CH3.n === 400 && M.CH3.k === 6);
  ok('inputs: 2,000 nodes, 2 links each', zh.includes('2,000') && M.CH4.N === 2000 && M.CH4.m === 2 && M.CH6.N === 2000 && M.CH6.k === 4);
  ok('inputs: 48 songs, 8 worlds, 2,000 listeners', zh.includes('48 首歌') && M.CH7.S === 48 && M.CH7.W === 8 && M.CH7.U === 2000);
  ok('star arithmetic in ch5 prose', zh.includes('(4 + 1 + 1 + 1 + 1) ÷ 5 = 1.6') && zh.includes('÷ 8 = 2.5') && zh.includes('÷ 5 = 3.4'));
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status live (registered)', pj.status === 'live');
  if (!(pj.languages && pj.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/; const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(raw, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js / models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && raw.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most 8 concepts (+ frontier)', reg.concepts.length <= 9);
  ok('every model control exists', ['c1Tol', 'c1Run', 'c2N', 'c2Sd', 'c3P', 'c4A', 'c5Draw', 'c6T', 'c6Fr', 'c6xP', 'c6xC', 'c7W'].every(id => raw.includes(`id="${id}"`)));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
