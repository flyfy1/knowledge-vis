'use strict';
// Pins the page's models against closed forms and hand derivations, and the prose numbers ({=…} bindings and the few
// literal source numbers) against independent recomputation. Also: copy parity, no hand-typed Chinese in index.html,
// literal keys used by app.js exist, registry anchors exist. English is a stub while the page is a draft (page.json
// "languages": {"en": "stub"}); the no-CJK-in-English check runs only once that field is gone.
// Run: node probability/inference/how-we-know-what-causes-what/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);

/* helpers */
{
  near('Phi(1.96)', M.Phi(1.96), 0.9750021, 2e-7);
  near('Phi(-0.96)', M.Phi(-0.96), 0.1685276, 2e-7);
  near('zCrit(0.05)', M.zCrit(0.05), 1.959964, 1e-5);
  near('zCrit(0.005)', M.zCrit(0.005), 2.807034, 1e-5);
}

/* ch1: population slopes from the structural equations, by hand */
{
  // X = aZ + e1, Y = cX + bZ + e2 (unit variances): Var X = a² + 1, Cov(X,Y) = c(a² + 1) + ab → slope = c + ab/(a² + 1)
  for (const [a, c] of [[1, 0], [1, 0.5], [0.5, 0.3], [2, 1], [0, 0.7]]) {
    const d = M.dag({ xy: c ? 'xy' : 'none', z: 'conf', s: a, c });
    near(`ch1 confounded slope s=${a} c=${c} = c + s²/(s² + 1)`, d.naive, c + a * a / (a * a + 1), 1e-12);
    near(`ch1 adjusting for a common cause recovers c (s=${a} c=${c})`, d.adj, c, 1e-12);
    near(`ch1 truth = c (s=${a} c=${c})`, d.truth, c, 1e-12);
  }
  // reverse: X = cY + e → slope of Y on X = c/(c² + 1), truth 0
  for (const c of [0.5, 1]) { const d = M.dag({ xy: 'yx', z: 'none', c }); near(`ch1 reverse slope c=${c}`, d.naive, c / (c * c + 1), 1e-12); near(`ch1 reverse truth c=${c}`, d.truth, 0, 1e-12); }
  // mediator X → Z → Y: slope s², adjusting removes it
  { const d = M.dag({ xy: 'none', z: 'med', s: 1.5 }); near('ch1 mediator slope = s²', d.naive, 2.25, 1e-12); near('ch1 mediator truth = s²', d.truth, 2.25, 1e-12); near('ch1 over-control → 0', d.adj, 0, 1e-12); }
  // collider Z = s(X + Y) + e: partial slope = −s²/(s² + 1)
  for (const s of [1, 0.5, 2]) { const d = M.dag({ xy: 'none', z: 'coll', s }); near(`ch1 collider naive s=${s}`, d.naive, 0, 1e-12); near(`ch1 collider adjusted s=${s} = −s²/(s² + 1)`, d.adj, -s * s / (s * s + 1), 1e-12); }
  ok('ch1 a mediator plus Y → X is a cycle', M.dag({ xy: 'yx', z: 'med' }).cyclic === true);
  // the sampler reproduces the population slope
  { const pts = M.dagSample({ xy: 'none', z: 'conf' }, 40000, 5); let sxy = 0, sxx = 0; for (const p of pts) { sxy += p.x * p.y; sxx += p.x * p.x; } near('ch1 sample slope ≈ population', sxy / sxx, 0.5, 0.02); }
  eq('ch1 naive', 'ch1.naive', '0.5'); eq('ch1 r', 'ch1.r', '0.5'); eq('ch1 adj', 'ch1.adj', '0'); eq('ch1 naiveXY', 'ch1.naiveXY', '1.0'); eq('ch1 adjXY', 'ch1.adjXY', '0.5');
  eq('ch1 rev', 'ch1.rev', '0.4'); eq('ch1 med', 'ch1.med', '1'); eq('ch1 medAdj', 'ch1.medAdj', '0'); eq('ch1 coll', 'ch1.coll', '0'); eq('ch1 collAdj', 'ch1.collAdj', '−0.5');
  ok('ch1 prose defaults match the lab defaults', M.CH1.s === 1 && M.CH1.c === 0.5 && M.CH1.z === 'conf' && M.CH1.xy === 'none');
}

/* ch2: randomised versus self-selected */
{
  // E[H | H + u > 0] = (1/√2)·φ(0)/Φ(0)
  near('ch2 health gap = 2·φ(0)/(√2·½)', M.selfHGap(), 2 * Math.SQRT1_2 * 0.3989422804 / 0.5, 1e-9);
  near('ch2 bias = β × gap', M.selfBias(), 2 * M.selfHGap(), 1e-12);
  near('ch2 SE formula n=20', M.rctSE(20), Math.sqrt(5 * 4 / 20), 1e-12);
  for (const nn of [20, 200, 2000]) {
    const R = M.rctMany(nn, 'random'), S = M.rctMany(nn, 'self');
    ok(`ch2 randomised sd within 15% of √(20/n) (n=${nn})`, Math.abs(R.sd / M.rctSE(nn) - 1) < 0.15, R.sd);
    ok(`ch2 randomised mean within 3 SE/√200 of 1 (n=${nn})`, Math.abs(R.mean - 1) < 3 * M.rctSE(nn) / Math.sqrt(200) + 0.01, R.mean);
    ok(`ch2 self-selected mean near 1 + bias (n=${nn})`, Math.abs(S.mean - (1 + M.selfBias())) < 0.12, S.mean);
  }
  { const R = M.rctMany(2000, 'random'); ok('ch2 health gap sd at n=2000 ≈ 2/√n', Math.abs(R.gapSd / (2 / Math.sqrt(2000)) - 1) < 0.15, R.gapSd); }
  { const d = M.rctDraw(20, 'random', 3); ok('ch2 coin toss treats exactly half', d.n1 === 10 && d.n0 === 10); }
  eq('ch2 gap', 'ch2.gap', '1.13'); eq('ch2 bias', 'ch2.bias', '2.26'); eq('ch2 selfEst', 'ch2.selfEst', '3.26');
  eq('ch2 se20', 'ch2.se20', '1.00'); eq('ch2 se2000', 'ch2.se2000', '0.10'); eq('ch2 lo20', 'ch2.lo20', '−1.0'); eq('ch2 hi20', 'ch2.hi20', '3.0');
  eq('ch2 gap20', 'ch2.gap20', '0.45'); eq('ch2 gap2000', 'ch2.gap2000', '0.045');
}

/* ch3: difference in differences */
{
  for (const [tau, delta] of [[1, 0], [1, 0.5], [-2, 0.3], [0, -1]]) {
    const d = M.did({ tau, delta });
    near(`ch3 DiD = τ + δ (τ=${tau}, δ=${delta})`, d.did, tau + delta, 1e-12);
    near(`ch3 pre-period gap change = 3δ (δ=${delta})`, d.preGapChange, 3 * delta, 1e-12);
    near(`ch3 before-after = τ + g + δ`, d.before, tau + M.CH3.g + delta, 1e-12);
  }
  eq('ch3 bef', 'ch3.bef', '0'); eq('ch3 cross', 'ch3.cross', '−3'); eq('ch3 did', 'ch3.did', '1'); eq('ch3 did5', 'ch3.did5', '1.5'); eq('ch3 pre5', 'ch3.pre5', '1.5');
  ok('ch3 prose: the two towns differ by 4', M.CH3.c0 - M.CH3.t0 === 4);
  // Card and Krueger: the four means, the two changes, the difference
  near('ch3 CK DiD', M.ckDid(), (21.03 - 20.44) - (21.17 - 23.33), 1e-12);
  eq('ch3 ck', 'ch3.ck', '2.75'); eq('ch3 ck1', 'ch3.ck1', '1.75'); eq('dg ck cf', 'dg.ck.cf', '18.28');
  for (const s of ['20.44', '21.03', '23.33', '21.17', '0.59', '2.16', '4.25', '5.05']) ok(`ch3 prose holds ${s}`, ZMD.includes(s));
  near('ch3 prose NJ change 0.59', M.CK.nj1 - M.CK.nj0, 0.59, 1e-9); near('ch3 prose PA change 2.16', M.CK.pa0 - M.CK.pa1, 2.16, 1e-9);
  // the diagram is drawn to scale: y = 40 + (24 − v) × 40
  const dg = fs.readFileSync(path.join(DIR, 'figures', 'dg-did.html'), 'utf8'), Y = v => +(40 + (24 - v) * 40).toFixed(1);
  for (const v of [M.CK.pa0, M.CK.pa1, M.CK.nj0, M.CK.nj1, M.CK.nj0 + M.CK.pa1 - M.CK.pa0]) ok(`dg-did point at ${v.toFixed(2)} is to scale`, dg.includes(`"${Y(v)}"`), Y(v));
}

/* ch4: instrumental variables (medians and quantiles only: the just-identified IV has no finite mean) */
{
  for (const pi of [0.3, 0.5, 1]) {
    const r = M.ivMany(pi);
    near(`ch4 strong instrument median near β (π=${pi})`, r.med, 0.5, 0.03);
    near(`ch4 OLS median near its limit β + 1/(π² + 2) (π=${pi})`, r.olsMed, M.olsLimit(pi), 0.01);
    ok(`ch4 median first-stage F within 10% of 1 + nπ²/2 (π=${pi})`, Math.abs(r.fMed / M.expectedF(pi) - 1) < 0.1, r.fMed);
  }
  const meds = M.CH4.pis.map(p => M.ivMany(p).med);
  ok('ch4 weaker instrument, median drifts toward OLS (monotone over the grid, allowing 0.02 noise)', meds.every((m, i) => i === 0 || m <= meds[i - 1] + 0.02), meds.map(m => m.toFixed(3)).join());
  const spread = M.CH4.pis.map(p => { const r = M.ivMany(p); return r.q95 - r.q05; });
  ok('ch4 weaker instrument, wider 90% range', spread.every((s, i) => i === 0 || s <= spread[i - 1] * 1.05), spread.map(s => s.toFixed(2)).join());
  eq('ch4 F5', 'ch4.F5', '63'); eq('ch4 med5', 'ch4.med5', '0.51'); eq('ch4 ols5', 'ch4.ols5', '0.94');
  eq('ch4 F1', 'ch4.F1', '2.9'); eq('ch4 med1', 'ch4.med1', '0.58'); eq('ch4 q05_1', 'ch4.q05_1', '−1.4'); eq('ch4 q95_1', 'ch4.q95_1', '1.9'); eq('ch4 far1', 'ch4.far1', '20');
  eq('ch4 F2', 'ch4.F2', '11'); eq('ch4 q05_2', 'ch4.q05_2', '−0.3'); eq('ch4 q95_2', 'ch4.q95_2', '0.9'); eq('ch4 med02', 'ch4.med02', '0.90'); eq('ch4 ols02', 'ch4.ols02', '1.00');
  ok('ch4 prose: F at π = 0.2 is just over 10', M.ivMany(0.2).fMed > 10 && M.ivMany(0.2).fMed < 12);
}

/* ch5: regression discontinuity */
{
  // closed form for the expected bias of two local linear fits to a cubic: LS fit of t³ on [0, 1] has intercept −0.2
  for (const h of [20, 40]) { const r = M.rdMany({ h, k: 1 }); near(`ch5 simulated bias matches −0.4·k·(h/20)³ (h=${h})`, r.bias, M.rdBiasCubic({ h, k: 1 }), 0.1); }
  { const r = M.rdMany({ h: 40, k: 0 }); near('ch5 no curvature, no bias even at h=40', r.bias, 0, 0.1); }
  // boundary intercept variance: σ²·4/n per side, jump sd ≈ σ·√(2·4/n_side), n_side = N·h/80
  for (const h of [10, 40]) { const r = M.rdMany({ h, k: 0 }), ns = M.CH5.N * h / 80; ok(`ch5 sd near σ·√(8/n_side) (h=${h})`, Math.abs(r.sd / (M.CH5.sigma * Math.sqrt(8 / ns)) - 1) < 0.15, r.sd); }
  { const a = M.rdMany({ h: 3 }).sd, b = M.rdMany({ h: 10 }).sd, c = M.rdMany({ h: 40 }).sd; ok('ch5 narrower window, more noise', a > b && b > c, [a, b, c].join()); }
  { const r = M.rdMany({ h: 10, manip: true }); ok('ch5 manipulation biases the jump upward by more than 1', r.bias > 1, r.bias); }
  { const bins = M.rdBins(M.rdData({ manip: true }, 301), {}, 2), below = bins.find(b => b.s0 === 58).n, above = bins.find(b => b.s0 === 60).n; ok('ch5 manipulation leaves a hole below and a bump above the cut-off', below < 40 && above > 55, [below, above].join()); }
  eq('ch5 bias10', 'ch5.bias10', '−0.12'); eq('ch5 sd10', 'ch5.sd10', '0.55'); eq('ch5 bias40', 'ch5.bias40', '−3.2'); eq('ch5 cf40', 'ch5.cf40', '−3.2'); eq('ch5 sd40', 'ch5.sd40', '0.28');
  eq('ch5 sd3', 'ch5.sd3', '1.04'); eq('ch5 biasM', 'ch5.biasM', '1.7');
  ok('ch5 prose: true jump 3, 2,000 people, window 10, curvature 1', M.CH5.tau === 3 && M.CH5.N === 2000 && M.CH5.h === 10 && M.CH5.k === 1);
}

/* ch6: power, PPV, exaggeration and replication */
{
  near('ch6 power d=0.5, n=64 (textbook ≈ 0.80)', M.power(0.5, 64, 0.05), 0.807, 0.002);
  near('ch6 power default = Φ(0.3·√15 − z) + Φ(−0.3·√15 − z), z = 1.959964', M.power(0.3, 30, 0.05), M.Phi(0.3 * Math.sqrt(15) - 1.959964) + M.Phi(-0.3 * Math.sqrt(15) - 1.959964), 1e-6);
  const S = M.study({});
  near('ch6 PPV = πβ/(πβ + (1 − π)α)', S.ppv, 0.2 * S.power / (0.2 * S.power + 0.8 * 0.05), 1e-12);
  ok('ch6 nFor(0.3, 80%) = ⌈2(z₀.₉₇₅ + z₀.₈)²/d²⌉', M.nFor(0.3, 0.8, 0.05) === Math.ceil(2 * Math.pow((1.959964 + 0.841621) / 0.3, 2)), M.nFor(0.3, 0.8, 0.05));
  // exaggeration ratio by Monte Carlo: mean |estimate| among significant real effects ÷ d
  { const r = M.rng(77), se = M.seOf(30), c = M.zCrit(0.05) * se; let s = 0, k = 0; for (let i = 0; i < 400000; i++) { const e = 0.3 + M.gauss(r) * se; if (Math.abs(e) > c) { s += Math.abs(e); k++; } } near('ch6 exaggeration ratio (Monte Carlo)', s / k / 0.3, S.exag, 0.02); }
  // replication rate by Monte Carlo
  { const r = M.rng(78), se = M.seOf(30), c = M.zCrit(0.05) * se; let sig = 0, rep = 0; for (let i = 0; i < 400000; i++) { const real = r() < 0.2, mu = real ? 0.3 : 0, e1 = mu + M.gauss(r) * se; if (Math.abs(e1) > c) { sig++; const e2 = mu + M.gauss(r) * se; if (Math.abs(e2) > c && Math.sign(e2) === Math.sign(e1)) rep++; } } near('ch6 same-size replication rate (Monte Carlo)', rep / sig, S.rep, 0.01); }
  eq('ch6 pow', 'ch6.pow', '21'); eq('ch6 ppv', 'ch6.ppv', '52'); eq('ch6 exag', 'ch6.exag', '2.2'); eq('ch6 rep', 'ch6.rep', '12');
  eq('ch6 pow300', 'ch6.pow300', '96'); eq('ch6 ppv300', 'ch6.ppv300', '83'); eq('ch6 exag300', 'ch6.exag300', '1.03'); eq('ch6 rep300', 'ch6.rep300', '80');
  eq('ch6 pow005', 'ch6.pow005', '5'); eq('ch6 ppv005', 'ch6.ppv005', '71'); eq('ch6 n80', 'ch6.n80', '175');
  ok('ch6 prose: one in five', Math.round(1 / S.power) === 5);
  eq('funnel t8', 'dg.fun.t8', '80'); eq('funnel f', 'dg.fun.f', '45'); eq('funnel ppv8', 'dg.fun.ppv8', '64'); eq('funnel t2', 'dg.fun.t2', '20'); eq('funnel ppv2', 'dg.fun.ppv2', '31');
  eq('funnel s8', 'dg.fun.s8', '125'); eq('funnel s2', 'dg.fun.s2', '65');
  // the funnel bars are drawn to scale: 150 units split by true and false significant results
  const dg = fs.readFileSync(path.join(DIR, 'figures', 'dg-funnel.html'), 'utf8');
  ok('dg-funnel bars to scale', dg.includes('width="96"') && dg.includes('width="54"') && dg.includes('width="46.2"') && dg.includes('width="103.8"'));
  near('dg-funnel bar 80/125', 150 * 80 / 125, 96, 1e-9); near('dg-funnel bar 20/65', 150 * 20 / 65, 46.15, 0.06);
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  if (!(PJ.languages && PJ.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/;
    const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const html = unprefill(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const idx = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && idx.includes(`id="${c.anchor.slice(1)}"`)));
  ok('seven concepts, the closing chapter is not one', reg.concepts.length === 7 && !reg.concepts.some(c => c.anchor === '#ch8'));
  // At registration (graph round 3, wave 2) RCT, confounder, 混杂因素, 随机对照试验 and 双重差分 / difference in
  // differences moved here; 相关不等于因果 and random assignment stay on simpsons-paradox.
  const banned = ['相关不等于因果', 'random assignment', '随机分配'];
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no alias reserved for another page', banned.every(b => !all.includes(b.toLowerCase())), banned.filter(b => all.includes(b.toLowerCase())).join());
  const moved = { 'confounding-causal-diagram': ['混杂因素', 'confounder'], 'randomised-controlled-trial': ['随机对照试验', 'RCT', 'randomized controlled trial'], 'difference-in-differences': ['双重差分', 'difference in differences'] };
  ok('moved aliases sit on their chapters', Object.entries(moved).every(([id, as]) => { const c = reg.concepts.find(x => x.id === id); return c && as.every(a => [...c.aliases.zh, ...c.aliases.en].includes(a)); }));
  ok('page.json status live (registered)', PJ.status === 'live');
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
