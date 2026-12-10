'use strict';
// Pins the page's models against closed forms, numerical integration, enumeration and Monte Carlo, and the prose numbers
// ({=…} bindings and the literal source numbers the prose quotes) against independent recomputation. Also: copy parity,
// no CJK in English copy, diagram bars drawn to the published values, page.json without "status", reserved aliases not taken.
// Run: node childhood/parenting/discipline-that-works/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
const EMD = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const has = (name, s, md) => ok(name, (md || ZMD).includes(s), s);
const fmt = M.fmt, pc = x => fmt(x * 100, 0);
// an independent normal CDF (series for erf), so the page's Phi is checked against something else
function erf(x) { let s = 0, t = x, k = 0; while (Math.abs(t) > 1e-17 && k < 200) { s += t / (2 * k + 1); k++; t *= -x * x / k; } return 2 / Math.sqrt(Math.PI) * s; }
const Phi2 = x => 0.5 * (1 + erf(x / Math.SQRT2));
const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }

/* helpers */
for (const x of [-2, -0.5, 0, 0.33, 1, 1.96]) near(`Phi(${x}) against series`, M.Phi(x), Phi2(x), 2e-7);
near('PhiInv(0.975)', M.PhiInv(0.975), 1.959964, 1e-5);

/* ch1: regression in a diary */
{
  const R = M.regress({});
  near('ch1 share = 1 − Φ(1)', R.share, 1 - Phi2(1), 1e-7);
  near('ch1 mean on bad days = φ(1)/(1 − Φ(1))', R.mToday, pdf(1) / (1 - Phi2(1)), 1e-6);
  near('ch1 next = ρ × today', R.mNext, 0.5 * R.mToday, 1e-12);
  // Monte Carlo of the AR(1) diary: share of bad days followed by a better day, and the mean next-day score
  for (const rho of [0.3, 0.5, 0.8]) {
    const r = rng(17 + rho * 10), s = Math.sqrt(1 - rho * rho); let z = gauss(r), k = 0, b = 0, sum = 0;
    for (let i = 0; i < 600000; i++) { const z2 = rho * z + s * gauss(r); if (z > 1) { k++; if (z2 < z) b++; sum += z2; } z = z2; }
    const Rr = M.regress({ rho });
    near(`ch1 P(better next day) by simulation, ρ=${rho}`, Rr.better, b / k, 0.006);
    near(`ch1 mean next day by simulation, ρ=${rho}`, Rr.mNext, sum / k, 0.02);
  }
  eq('ch1 share', 'ch1.share', pc(1 - Phi2(1))); eq('ch1 week', 'ch1.week', fmt(7 * (1 - Phi2(1)), 1));
  eq('ch1 today', 'ch1.today', fmt(pdf(1) / (1 - Phi2(1)), 2)); eq('ch1 next', 'ch1.next', fmt(0.5 * pdf(1) / (1 - Phi2(1)), 2));
  eq('ch1 better', 'ch1.better', '80'); eq('ch1 better ρ=0.3', 'ch1.better3', '86'); eq('ch1 better ρ=0.8', 'ch1.better8', '69');
  ok('ch1 regression facts: lower ρ, more "success"', M.regress({ rho: 0.3 }).better > M.regress({}).better && M.regress({ rho: 0.8 }).better > 0.5);
}

/* ch2: matching, round by round */
{
  // iterate the strict matching map directly
  const iter = (pW, pA, s0, t) => { let s = s0; for (let i = 0; i < t; i++) s = s * pW / (s * pW + (1 - s) * pA); return s; };
  const firstAt = (pW, pA, s0, share) => { let s = s0; for (let t = 0; t < 1000; t++) { if (s >= share) return t; s = s * pW / (s * pW + (1 - s) * pA); } return Infinity; };
  near('ch2 path matches iteration', M.matchPath({}, 10)[10], iter(0.3, 0.2, 0.1, 10), 1e-12);
  near('ch2 odds multiply by pW/pA', (M.matchPath({}, 7)[7] / (1 - M.matchPath({}, 7)[7])), (0.1 / 0.9) * Math.pow(1.5, 7), 1e-9);
  ok('ch2 rounds to half (closed form = first crossing)', Math.ceil(M.matchRounds({}, 0.5)) === firstAt(0.3, 0.2, 0.1, 0.5));
  ok('ch2 rounds to 90% (closed form = first crossing)', Math.ceil(M.matchRounds({}, 0.9)) === firstAt(0.3, 0.2, 0.1, 0.9));
  ok('ch2 rounds at pW = 0.5', Math.ceil(M.matchRounds({ pW: 0.5 }, 0.5)) === firstAt(0.5, 0.2, 0.1, 0.5));
  ok('ch2 equal payoffs keep the split', Math.abs(M.matchPath({ pW: 0.2, pA: 0.2 }, 10)[10] - 0.1) < 1e-12);
  ok('ch2 tally: share of reinforcers equals next share', Math.abs(M.matchTally({}, 3).rShare - M.matchPath({}, 4)[4]) < 1e-12);
  eq('ch2 r50', 'ch2.r50', String(firstAt(0.3, 0.2, 0.1, 0.5))); eq('ch2 r90', 'ch2.r90', String(firstAt(0.3, 0.2, 0.1, 0.9)));
  eq('ch2 s10', 'ch2.s10', pc(iter(0.3, 0.2, 0.1, 10))); eq('ch2 r50 at 5/10', 'ch2.r50w5', String(firstAt(0.5, 0.2, 0.1, 0.5)));
  has('ch2 default ratio 1.5 in prose', '乘以 1.5');
}

/* ch3: two learners */
{
  const P = {};
  const S = M.coSaddle(P); const F = M.coField(S.x, S.y, P);
  near('ch3 saddle is a rest point (ẋ)', F[0], 0, 1e-12); near('ch3 saddle is a rest point (ẏ)', F[1], 0, 1e-12);
  near('ch3 saddle x = 1 − g', S.x, 0.3, 1e-12); near('ch3 saddle y = r', S.y, 0.4, 1e-12);
  // Jacobian at the saddle by finite differences: off-diagonal terms of the same sign and zero diagonal → a saddle
  const h = 1e-6, J = [[(M.coField(S.x + h, S.y, P)[0] - M.coField(S.x - h, S.y, P)[0]) / (2 * h), (M.coField(S.x, S.y + h, P)[0] - M.coField(S.x, S.y - h, P)[0]) / (2 * h)], [(M.coField(S.x + h, S.y, P)[1] - M.coField(S.x - h, S.y, P)[1]) / (2 * h), (M.coField(S.x, S.y + h, P)[1] - M.coField(S.x, S.y - h, P)[1]) / (2 * h)]];
  ok('ch3 interior rest point is a saddle (det J < 0)', J[0][0] * J[1][1] - J[0][1] * J[1][0] < 0, JSON.stringify(J));
  const Cn = M.coCorners(P);
  ok('ch3 both corners stable at the defaults', Cn.co.stable && Cn.calm.stable);
  // corner eigenvalues against finite differences
  { const e = 1e-6; const dx = (M.coField(1 - e, 1, P)[0] - 0) / -e; near('ch3 coercive corner, x-eigenvalue', dx, Cn.co.ex, 1e-4); }
  ok('ch3 coercive corner unstable once p > 1 − r', !M.coCorners({ p: 0.61 }).co.stable && M.coCorners({ p: 0.59 }).co.stable);
  near('ch3 threshold = 1 − r', M.coHoldThreshold({}), 0.6, 1e-12);
  ok('ch3 no start reaches the corner above the threshold', M.coBasin({ p: 0.65 }, 21) === 0);
  // basin share converges with grid refinement
  near('ch3 basin, 21 vs 41 grid', M.coBasin({}, 21), M.coBasin({}, 41), 0.02);
  ok('ch3 default start slides into the coercive corner', M.coEnd(M.CH3.x0, M.CH3.y0, {}) === 'co');
  ok('ch3 default start returns to calm with p = 0.3', M.coEnd(M.CH3.x0, M.CH3.y0, { p: 0.3 }) === 'calm');
  ok('ch3 default start returns to calm with r = 0.6', M.coEnd(M.CH3.x0, M.CH3.y0, { r: 0.6 }) === 'calm');
  ok('ch3 handles shrink the basin', M.coBasin({ p: 0.3 }, 21) < M.coBasin({}, 21) && M.coBasin({ r: 0.6 }, 21) < M.coBasin({}, 21));
  eq('ch3 basin', 'ch3.basin', pc(M.coBasin({}, 21))); eq('ch3 thr', 'ch3.thr', '60'); eq('ch3 sx', 'ch3.sx', '30'); eq('ch3 sy', 'ch3.sy', '40');
  ok('ch3 basin about seven in ten', Number(B['ch3.basin']) >= 68 && Number(B['ch3.basin']) <= 76, B['ch3.basin']);
}

/* ch4: extinction after intermittent reward */
{
  for (const p of [1, 0.5, 0.25, 0.1]) near(`ch4 tries = k/p at p=${p}`, M.extinctTries(p), 3 / p, 1e-12);
  ok('ch4 omitted rewards constant: tries × p = k', [1, 0.5, 0.25, 0.1].every(p => Math.abs(M.extinctTries(p) * p - 3) < 1e-12));
  // a run quits at ceil(k / p̂) with p̂ from its own history
  for (const s of [1, 2, 3]) { const R = M.extinctRun(0.25, {}, s); const got = R.tries.reduce((a, b) => a + b, 0); ok(`ch4 run ${s} quits at ceil(k/p̂)`, R.quit === Math.ceil(3 / (Math.max(got, 1) / 30))); }
  eq('ch4 e', 'ch4.e', '12'); eq('ch4 e1', 'ch4.e1', '3'); eq('ch4 e10', 'ch4.e10', '30');
  for (const s of ['113 组', '24%', '36%', '12%', '41 组']) has('ch4 Lerman figures', s);
}

/* ch5: effect size */
{
  for (const d of [0.14, 0.33, 0.69, 1.2]) {
    const O = M.overlap(d);
    // overlap by integrating min of two densities
    let ov = 0; const N = 20000, a = -9, b = 9 + d, dx = (b - a) / N; for (let i = 0; i < N; i++) { const x = a + (i + 0.5) * dx; ov += Math.min(pdf(x), pdf(x - d)) * dx; }
    near(`ch5 overlap d=${d}`, O.ovl, ov, 1e-5);
    near(`ch5 U3 d=${d}`, O.u3, Phi2(d), 2e-7);
    // probability of superiority by Monte Carlo
    const r = rng(5 + d * 100); let w = 0; const K = 400000; for (let i = 0; i < K; i++) if (gauss(r) + d > gauss(r)) w++;
    near(`ch5 superiority d=${d}`, O.ps, w / K, 0.004);
  }
  near('ch5 r→d→r round trip', M.dToR(M.rToD(0.07)), 0.07, 1e-12);
  eq('ch5 u3', 'ch5.u3', pc(Phi2(0.33))); eq('ch5 ps', 'ch5.ps', pc(Phi2(0.33 / Math.SQRT2))); eq('ch5 ovl', 'ch5.ovl', pc(2 * Phi2(-0.165)));
  eq('dg overlap', 'dg.overlap.ovl', B['ch5.ovl']); eq('ch5 per', 'ch5.per', fmt(100 * (Phi2(0.33) - 0.5), 0));
  eq('ch5 d(.14)', 'ch5.d14', fmt(0.28 / Math.sqrt(1 - 0.0196), 2)); eq('ch5 d(.07)', 'ch5.d07', fmt(0.14 / Math.sqrt(1 - 0.0049), 2));
  eq('ch8 per d=.21', 'ch8.per21', fmt(100 * (Phi2(0.21) - 0.5), 0)); eq('ch8 per d=.69', 'ch8.per69', fmt(100 * (Phi2(0.69) - 0.5), 0));
  // published presets
  ok('ch5 presets from the sources', M.CH5.sp === 0.33 && M.CH5.spLo === 0.29 && M.CH5.spHi === 0.38 && M.CH5.fergRaw === 0.14 && M.CH5.fergAdj === 0.07 && M.CH5.uni === 0.21 && M.CH5.sel === 0.27 && M.CH5.ind === 0.55 && M.CH5.cli === 0.69);
}

/* ch6: child-driven effects */
{
  const A = M.adjust({});
  near('ch6 fitted λ reproduces the published partial r', M.partialR(0.14, A.lamObs, 0.6), 0.07, 1e-9);
  // simulate the fitted structure and recover the two published correlations
  const corr = (x, y) => { const n = x.length; let mx = 0, my = 0; for (let i = 0; i < n; i++) { mx += x[i]; my += y[i]; } mx /= n; my /= n; let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; } return sxy / Math.sqrt(sxx * syy); };
  for (const rel of [1, 0.8]) {
    const Q = M.adjust({ rel }); const r = rng(99 + rel * 10); const d0 = [], s = [], d1 = [], w = [];
    const vE = 1 - (Q.rho * Q.rho + Q.beta * Q.beta + 2 * Q.rho * Q.beta * Q.lam);
    for (let i = 0; i < 300000; i++) { const a = gauss(r), b = Q.lam * a + Math.sqrt(1 - Q.lam * Q.lam) * gauss(r), c = Q.rho * a + Q.beta * b + Math.sqrt(vE) * gauss(r); d0.push(a); s.push(b); d1.push(c); w.push(Math.sqrt(rel) * a + Math.sqrt(1 - rel) * gauss(r)); }
    near(`ch6 simulated raw r (rel=${rel})`, corr(s, d1), 0.14, 0.006);
    near(`ch6 simulated observed partial r (rel=${rel})`, M.partialR(corr(s, d1), corr(s, w), corr(w, d1)), 0.07, 0.006);
    near(`ch6 simulated true partial r (rel=${rel})`, M.partialR(corr(s, d1), corr(s, d0), corr(d0, d1)), Q.partTrue, 0.006);
  }
  eq('ch6 lam', 'ch6.lam', fmt(A.lam, 2)); eq('ch6 adj at 0.8', 'ch6.adj8', fmt(M.adjust({ rel: 0.8 }).partTrue, 3)); eq('ch6 adj at 0.7', 'ch6.adj7', fmt(M.adjust({ rel: 0.7 }).partTrue, 3));
  ok('ch6 less reliable measurement leaves less', M.adjust({ rel: 0.7 }).partTrue < M.adjust({ rel: 0.8 }).partTrue && M.adjust({ rel: 0.8 }).partTrue < 0.07);
  for (const s of ['160,927', '1,574', '75 项研究', 'd = 0.33', '0.29 到 0.38', '17 种结果里有 13 种', '102 个', '78 个', '0.25', '0.38', '1.13', 'r = 0.14 降到 0.07', '0.18 降到 0.08', '26 项', '13 种替代办法里的 10 种', '12,112', '69 项', '336 对', '342 名', '1,662', '57.5%', '2,518', '23% 到 40%', '56 项', '32 项']) has('ch6 source figure', s);
}

/* ch7–ch10 literal source figures */
for (const s of ['1,435 项', '7,836', '50 位', '428 项', '444 个', '45.0%', '27.8%', '206 个', '严慈相济，关心爱护与严格要求并重', '不得实施家庭暴力', '幼儿做错事时要冷静处理，不厉声斥责，更不能打骂', '154 项', '398 个', 'd = 0.21', '0.27', '0.55', '0.69', '26 种', '42 项', '50 项研究平均 d = 0.27', '0.50', '24 项', '41 项', '32 项', '0.61', '42 个家庭', '39 个', '70 个', '25 个', '1979', '56 个国家', '56,371', '37% 降到 32%', '72% 升到 77%', '45% 降到 35%', '1,696', '13.5 分', '10.9 到 16.1', '58%', '7 项', '718', '0.44', '0.21 到 0.66']) has('source figure', s);

/* diagram bars drawn to the values */
{
  const bars = (file, scale) => { const h = fs.readFileSync(path.join(DIR, 'figures', file), 'utf8'); return [...h.matchAll(/<rect[^>]*width="([\d.]+)"[^>]*data-w="([\d.]+)"/g)].map(m => [Number(m[1]), Number(m[2]) * scale]); };
  for (const [w, want] of bars('dg-sizes.html', 400)) near('dg-sizes bar width', w, want, 0.6);
  for (const [w, want] of bars('dg-levels.html', 260)) near('dg-levels bar width', w, want, 0.6);
  ok('dg-sizes data-w match the sources', fs.readFileSync(path.join(DIR, 'figures', 'dg-sizes.html'), 'utf8').includes(`data-w="${fmt(M.rToD(0.14), 4)}"`) && fs.readFileSync(path.join(DIR, 'figures', 'dg-sizes.html'), 'utf8').includes(`data-w="${fmt(M.rToD(0.07), 4)}"`));
  const bh = fs.readFileSync(path.join(DIR, 'figures', 'dg-burst.html'), 'utf8');
  ok('dg-burst bars 24/36/12 at 5 units per %', /width="120"/.test(bh) && /width="180"/.test(bh) && /width="60"/.test(bh));
  // overlap figure curves: the drawn peaks sit at x = 0 and x = 0.33 on its own scale
  const X = x => 30 + (x + 3.2) / 6.8 * 300;
  const oh = fs.readFileSync(path.join(DIR, 'figures', 'dg-overlap.html'), 'utf8');
  ok('dg-overlap guide lines at the two means', oh.includes(`x1="${Math.round(X(0))}"`) && oh.includes(`x1="${Math.round(X(0.33))}"`));
}

/* copy parity, English, page.json, registry */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys identical', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !(k in E)).concat(ke.filter(k => !(k in Z))).join(','));
  const cjk = /[㐀-鿿＀-￯　-〿]/;
  const bad = ke.filter(k => !/^site\./.test(k) && cjk.test(E[k]));
  ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join(','));
  ok('page.json status live (registered 2026-12-10)', PJ.status === 'live');
  ok('page.json layout essay', PJ.layout === 'essay');
  ok('at most 6 concepts + frontier', REG.concepts.length <= 7);
  const reserved = ['发脾气', '崩溃大哭', '情绪调节', '表扬', '奖励', '贴纸', '强化', 'reinforcement', '依恋', '自控力', '表扬了就变差', '批评了就变好', '激励', 'tantrum', 'praise', 'rewards'];
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en]);
  const taken = all.filter(a => reserved.includes(a));
  ok('reserved aliases not taken', taken.length === 0, taken.join(','));
  ok('effect-size concept id', REG.concepts.some(c => c.id === 'effect-size-overlap' && c.anchor === '#ch5'));
  ok('title and desc match the front matter', ZMD.includes('# ' + REG.title.zh + ' {#hero}') && EMD.includes('# ' + REG.title.en + ' {#hero}'));
  const fm = (md, k) => (md.match(new RegExp('^' + k + ': (.*)$', 'm')) || [])[1];
  ok('registry desc = zh front matter', REG.desc.zh === fm(ZMD, 'desc'));
  ok('registry desc = en front matter', REG.desc.en === fm(EMD, 'desc'));
  const dyn = PJ.dynamicKeys || {};
  for (const [pre, list] of Object.entries(dyn)) for (const k of list) ok(`dynamic key ${pre}.${k} exists`, (pre + '.' + k) in Z && (pre + '.' + k) in E);
}

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
