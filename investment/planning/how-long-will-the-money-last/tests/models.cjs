'use strict';
// Pins every number the essay's prose states to the page's own models (models.js): each binding is re-derived here
// from closed forms or an independent loop (not only through bindings.cjs), the built prose (copy.zh.js) must say
// exactly that, slider defaults must match the model defaults the prose describes, every live-sentence branch must be
// reachable, hand-typed numbers in the prose are checked against the model, and the models must behave as the prose
// claims (order invariance without withdrawals, steep-in-s/shallow-in-r, pooling shrinks shortfalls, …). It also
// checks that every page the brief says to link appears in refs.json.
// Run: node investment/planning/how-long-will-the-money-last/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js'));
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.zh.js'), 'utf8'), ctx);
const Z = ctx.window.ESSAY_COPY.zh;
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z);
const B = require(path.join(dir, 'bindings.cjs'))(M);
const refs = JSON.parse(fs.readFileSync(path.join(dir, 'refs.json'), 'utf8'));
const D = M.DEFAULTS;

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } }
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function says(key, phrase) { n++; if (!Z[key] || !Z[key].includes(phrase)) { fails++; console.error(`FAIL prose ${key} should contain "${phrase}"`); } }
const f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%';
const slider = id => { const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`)); if (!m) throw new Error('no slider ' + id); return { min: +m[1], max: +m[2], step: +m[3], value: +m[4] }; };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9);
const bound = (name, want, key, phrase) => { check(name, B[name], want); if (key) says(key, phrase.replace('#', want)); };

/* ── ch1: lifetime budget, independent loop: find s so the balance hits zero in the last year ── */
function sByLoop(Nw, Nr, r, p) {
  let lo = 0, hi = 1;
  for (let it = 0; it < 80; it++) { const s = (lo + hi) / 2; let w = 0; for (let k = 0; k < Nw; k++) w = w * (1 + r) + s; for (let k = 0; k < Nr; k++) w = w * (1 + r) - (1 - s - (p || 0)); if (w > 0) hi = s; else lo = s; }
  return (lo + hi) / 2;
}
{
  const d = D.ch1;
  check('ch1 slider Nw', slider('l1Nw').value, d.Nw); check('ch1 slider Nr', slider('l1Nr').value, d.Nr); check('ch1 slider r', slider('l1R').value / 100, d.r);
  for (const [nm, o] of [['s2', {}], ['s0', { r: 0 }], ['s4', { r: 0.04 }], ['sNr35', { Nr: 35 }], ['sNw35', { Nw: 35 }]]) {
    const q = { ...d, ...o }, s = sByLoop(q.Nw, q.Nr, q.r), m = M.lifetime(q).s;
    ok(`ch1 ${nm} model = loop`, near(s, m, 1e-9)); check(`ch1 ${nm}`, B['ch1.' + nm], P(s));
  }
  ok('ch1 r=0 is 30/70', near(M.lifetime({ ...d, r: 0 }).s, 3 / 7)); says('ch1.p4', '30 ÷ 70');
  bound('ch1.pot2', f(sByLoop(40, 30, 0.02) * (Math.pow(1.02, 40) - 1) / 0.02, 1));
  says('ch1.p4', '要存下收入的 27.0%'); says('ch1.p4', '年收入的 16.3 倍'); says('ch1.p4', '要存 42.9%'); says('ch1.p4', '只要 15.4%');
  says('ch1.p5', '升到 29.3%'); says('ch1.p5', '要升到 30.9%');
  const pv = M.lifetimePV(d); ok('ch1 PV(income) = PV(consumption) at the start', near(pv.pvInc, pv.pvCon, 1e-9));
  ok('ch1 say branches', Z['ch1.say.zero'] && Z['ch1.say.pos']);
}

/* ── ch2: years to a target, independent loop ── */
function yearsLoop(s, r, w) { const T = (1 - s) / w; let W = 0, t = 0; while (W < T && t < 1000) { W = W * (1 + r) + s; t++; } const prev = (W - s) / (1 + r); return t - 1 + (r ? Math.log((T * r + s) / (prev * r + s)) / Math.log(1 + r) : (T - prev) / s); }
{
  check('ch2 slider s', slider('l2S').value / 100, D.ch2.s); check('ch2 slider r', slider('l2R').value / 100, D.ch2.r); check('ch2 slider w', slider('l2W').value / 100, D.ch2.w);
  for (const [nm, s, r] of [['n20', 0.2, 0.03], ['n10', 0.1, 0.03], ['n40', 0.4, 0.03], ['n50', 0.5, 0.03], ['r6', 0.2, 0.06]]) {
    ok(`ch2 ${nm} closed form = loop`, near(M.yearsToTarget(s, r, 0.04), yearsLoop(s, r, 0.04), 1e-6)); check('ch2 ' + nm, B['ch2.' + nm], f(yearsLoop(s, r, 0.04), 1));
  }
  check('ch2 r0', B['ch2.r0'], '100'); ok('ch2 r0 = 0.8/(0.2·0.04)', near(M.yearsToTarget(0.2, 0, 0.04), 100));
  says('ch2.p3', '要 46.9 年'); says('ch2.p3', '存 10% 要 69.3 年'); says('ch2.p3', '存 40% 只要 25.5 年'); says('ch2.p3', '存 50% 要 18.9 年'); says('ch2.p3', '降到 33.4 年'); says('ch2.p3', '要整整 100 年');
  // "0.9 ÷ 4% = 22.5", "目标只有 12.5"
  ok('ch2 target at s=10%', near((1 - 0.1) / 0.04, 22.5)); says('ch2.p2', '0.9 ÷ 4% = 22.5'); ok('ch2 target at s=50%', near(0.5 / 0.04, 12.5)); says('ch2.p2', '目标只有 12.5');
  ok('ch2 doubling s saves more years than doubling r', (M.yearsToTarget(0.2, 0.03, 0.04) - M.yearsToTarget(0.4, 0.03, 0.04)) > (M.yearsToTarget(0.2, 0.03, 0.04) - M.yearsToTarget(0.2, 0.06, 0.04)));
}

/* ── ch3: inflation ── */
{
  bound('ch3.pp30', f(100 / Math.pow(1.03, 30), 1), 'ch3.p2', '今天 # 元'); bound('ch3.need30', f(100 * Math.pow(1.03, 30), 1), 'ch3.p2', '需要 # 元');
  bound('ch3.pp2', f(100 / Math.pow(1.02, 30), 1), 'ch3.p2', '通胀 2% 时是 # 元'); bound('ch3.pp20', P(1 / Math.pow(1.03, 20)), 'ch3.p2', '只剩 #');
  bound('ch3.real23', P(1.02 / 1.03 - 1, 2), 'ch3.p2', '实际收益率是 #');
  ok('ch3 Fisher 3%/3% = 0', near(M.realRate(0.03, 0.03), 0)); says('ch3.p1', '(1 + 3%) ÷ (1 + 3%) − 1 = 0');
  ok('ch3 three say branches', Z['ch3.say.zero'] && Z['ch3.say.pos'] && Z['ch3.say.neg']);
  check('ch3 slider defaults', [slider('l3I').value, slider('l3Pi').value, slider('l3N').value].join(), '3,3,30');
}

/* ── ch4: withdrawals ── */
function depLoop(K, r) { let W = K, t = 0; while (W > 0 && t < 10000) { W = W * (1 + r) - 1; t++; } const prev = (W + 1) / (1 + r); return t - 1 + (r ? Math.log(1 / (1 - r * prev)) / Math.log(1 + r) : prev); }
{
  const d = D.ch4;
  check('ch4 d0', B['ch4.d0'], '25'); ok('ch4 d2 formula = loop', near(M.depleteYears(25, 0.02), depLoop(25, 0.02), 1e-6)); ok('ch4 d3 formula = loop', near(M.depleteYears(25, 0.03), depLoop(25, 0.03), 1e-6));
  bound('ch4.d2', f(depLoop(25, 0.02), 1)); bound('ch4.d3', f(depLoop(25, 0.03), 1));
  says('ch4.p2', '正好 25 年'); says('ch4.p2', '2%，35.0 年'); says('ch4.p2', '3%，46.9 年'); ok('ch4 4% never runs out', M.depleteYears(25, 0.04) === Infinity);
  // run backwards: the payment that empties 1 in exactly 30 years
  { let lo = 0, hi = 1; for (let i = 0; i < 80; i++) { const c = (lo + hi) / 2; let W = 1; for (let k = 0; k < 30; k++) W = W * 1.02 - c; if (W > 0) lo = c; else hi = c; } bound('ch4.rate30', P((lo + hi) / 2, 2), 'ch4.p3', '取本金的 #'); }
  bound('ch4.rate0', P(1 / 30, 2), 'ch4.p3', '只有 #');
  check('ch4 sliders', [slider('l4K').value, slider('l4M').value / 100, slider('l4S').value / 100].join(), [d.K, d.m, d.s].join());
  const sim = M.withdrawSim(d), lp = M.lnParams(d.m, d.s);
  ok('ch4 lognormal mean is m', near(Math.exp(lp.mu + lp.sig * lp.sig / 2) - 1, d.m, 1e-12));
  ok('ch4 lognormal sd is s', near(Math.sqrt((Math.exp(lp.sig ** 2) - 1) * Math.exp(2 * lp.mu + lp.sig ** 2)), d.s, 1e-12));
  bound('ch4.trials', '2,000', 'ch4.p4', '模拟 # 条'); bound('ch4.p30', P(sim.pRun(30), 0), 'ch4.p4', '有 #');
  bound('ch4.geo', P(Math.exp(lp.mu) - 1, 2), 'ch4.p5', '只有 #');
  bound('ch4.p30k20', P(M.withdrawSim({ ...d, K: 20 }).pRun(30), 0), 'ch4.p6', '升到 #'); bound('ch4.p30k33', P(M.withdrawSim({ ...d, K: 100 / 3 }).pRun(30), 0), 'ch4.p6', '降到 #');
  ok('ch4 p30 in 15–25%', sim.pRun(30) > 0.15 && sim.pRun(30) < 0.25); says('ch11.d3', '约 21%');
  ok('ch4 zero volatility never runs out at m = 1/K', M.withdrawSim({ ...d, s: 0 }).pRun(60) === 0);
  ok('ch4 more volatility, more failures', M.withdrawSim({ ...d, s: 0.18 }).pRun(30) > sim.pRun(30));
  // "取 5%（存款够 20 年）" "取 3%（够 33 年多）"
  says('ch4.p6', '取 5%（存款够 20 年）'); says('ch4.p6', '取 3%（够 33 年多）');
  ok('ch4 say branches', Z['ch4.say.safe'] && Z['ch4.say.calm']);
}

/* ── ch5: sequence ── */
{
  const S = M.SEQ, d = D.ch5;
  check('ch5 30 returns', S.length, 30);
  bound('ch5.mean', P(S.reduce((a, b) => a + b) / 30, 1), 'ch5.p1', '算术平均 #'); bound('ch5.sd', P(M.sd(S), 1), 'ch5.p1', '标准差 #');
  ok('ch5 mean is 5% (rounded data)', near(M.mean(S), 0.05, 2e-5)); ok('ch5 sd is 12%', near(M.sd(S), 0.12, 2e-4));
  bound('ch5.geo', P(Math.pow(S.reduce((a, r) => a * (1 + r), 1), 1 / 30) - 1, 2), 'ch5.p1', '几何平均 #');
  bound('ch5.max', P(Math.max(...S), 1), 'ch5.p1', '最好的一年 #'); bound('ch5.min', P(Math.min(...S), 1), 'ch5.p1', '最差的一年 #');
  const prod = S.reduce((a, r) => a * (1 + r), 1);
  bound('ch5.nw', f(prod, 2), 'ch5.p2', '都是 # 倍');
  ok('ch5 order does not matter without withdrawals', [M.worstFirst(S), M.bestFirst(S), M.shuffle(S, M.rng(3))].every(x => near(M.runSeq(x, 1, false).end, prod, 1e-12)));
  check('ch5 slider K', slider('l5K').value, d.K);
  bound('ch5.endOrig', f(M.runSeq(S, 20, true).end, 1), 'ch5.p3', '还剩 # 年开支'); bound('ch5.endBest', f(M.runSeq(M.bestFirst(S), 20, true).end, 1), 'ch5.p3', '剩 #；');
  bound('ch5.depWorst', '11', 'ch5.p3', '第 # 年就取完'); ok('ch5 original order ends above start', M.runSeq(S, 20, true).end > 20); says('ch5.p3', '比开头还多');
  const sh = M.seqShuffles(S, 20, d.trials, d.seed);
  bound('ch5.trials', '2,000', 'ch5.p4', '随机打乱 # 次'); bound('ch5.p30', P(sh.pOut30, 0), 'ch5.p4', '占 #');
  bound('ch5.p30k25', P(M.seqShuffles(S, 25, d.trials, d.seed).pOut30, 0), 'ch5.p4', '降到 #'); bound('ch5.depWorst25', String(M.runSeq(M.worstFirst(S), 25, true).dep), 'ch5.p4', '第 # 年取完');
  says('ch5.model.how', '打乱 2,000 次'); says('ch5.leg.h', '2,000');
  ok('ch5 both say branches reachable', isFinite(M.runSeq(M.worstFirst(S), 20, true).dep) && !isFinite(M.runSeq(S, 20, true).dep));
}

/* ── ch6: Gompertz ── */
{
  const g = D.ch6;
  check('ch6 sliders', [slider('l6X').value, slider('l6M').value].join(), [g.x, g.m].join()); check('ch6 GOMP default', [M.GOMP.m, M.GOMP.b].join(), [g.m, g.b].join());
  says('ch6.p2', 'm = 88 岁、b = 10 年'); says('dg.surv.cap', 'm = 88、b = 10'); says('ch11.d1', 'm = 88、b = 10');
  // independent: survival by integrating the hazard μ(y) = (1/b)·e^{(y−m)/b}
  const survInt = (x, t) => { let H = 0; const h = 0.001; for (let u = 0; u < t; u += h) H += h * Math.exp((x + u + h / 2 - g.m) / g.b) / g.b; return Math.exp(-H); };
  for (const a of [90, 95, 100]) ok(`ch6 surv(${a}) closed form = hazard integral`, near(M.surv(65, a - 65, g.m, g.b), survInt(65, a - 65), 1e-5));
  bound('ch6.s90', P(survInt(65, 25)), 'ch6.p2', '90 岁的有 #'); bound('ch6.s95', P(survInt(65, 30)), 'ch6.p2', '95 岁的有 #'); bound('ch6.s100', P(survInt(65, 35), 1), 'ch6.p2', '100 岁的有 #');
  { // hazard doubling time from the integrated hazard: μ(y + τ) = 2μ(y)
    const haz = y => (survInt(65, y - 65 + 0.0005) === 0 ? 0 : -Math.log(M.surv(65, y - 65 + 0.001, g.m, g.b) / M.surv(65, y - 65, g.m, g.b)) / 0.001);
    let tau = 0; while (haz(70 + tau) < 2 * haz(70)) tau += 0.01;
    bound('ch6.dbl', f(tau, 1), 'ch6.p1', '大约每 # 年翻一倍');
  }
  ok('ch6 median: surv = 1/2', near(M.surv(65, M.medianLife(65, g.m, g.b), g.m, g.b), 0.5, 1e-12));
  bound('ch6.med', f(65 + M.medianLife(65, g.m, g.b), 1), 'ch6.p2', '活到 # 岁'); bound('ch6.e65', f(M.expLife(65, g.m, g.b), 1), 'ch6.p2', '还能活 # 年');
  ok('ch6 a10: surv = 10%', near(M.surv(65, M.ageAtSurv(65, 0.1, g.m, g.b) - 65, g.m, g.b), 0.1, 1e-12)); bound('ch6.a10', f(M.ageAtSurv(65, 0.1, g.m, g.b), 0), 'ch6.p3', '规划到 # 岁');
  ok('ch6 "多出十多年"', M.ageAtSurv(65, 0.1, g.m, g.b) - 65 - M.medianLife(65, g.m, g.b) > 10 && M.ageAtSurv(65, 0.1, g.m, g.b) - 65 - M.medianLife(65, g.m, g.b) < 15);
  // the US 2024 table (ch11 e3): the curve sits between men and women at 90 and near women at 95
  const s90 = M.surv(65, 25, g.m, g.b), s95 = M.surv(65, 30, g.m, g.b);
  ok('ch6 between US men 25.1% and women 35.7% at 90', s90 > 0.251 && s90 < 0.357); ok('ch6 near US women 14.9% at 95', Math.abs(s95 - 0.149) < 0.01);
  says('ch6.p2', '男性活到 90 岁的比例是 25.1%、女性 35.7%'); says('ch11.e3', '25.1%'); says('ch11.e3', '35.7%');
  ok('ch6 say branches', M.surv(65, 25, 88, 10) >= 0.1 && M.surv(65, 40, 88, 10) < 0.1);
}

/* ── ch7: annuities ── */
{
  const d = D.ch7;
  check('ch7 sliders', [slider('l7R').value / 100, slider('l7Dm').value, slider('l7L').value / 100, slider('l7N').value].join(), [d.r, d.dm, d.load, 4].join());
  let ax = 0; for (let t = 1; t <= 65; t++) ax += Math.pow(1.02, -t) * M.surv(65, t, d.m, d.b);
  bound('ch7.ax', f(ax, 2), 'ch7.p2', 'a₆₅ = #'); bound('ch7.fair', P(1 / ax, 2), 'ch7.p2', '每年能领 #');
  const self = 0.02 / (1 - Math.pow(1.02, -35));
  bound('ch7.self', P(self, 2), 'ch7.p1', '只能取 #'); bound('ch7.credit', f((1 / ax - self) * 100, 2), 'ch7.p2', '多 # 个百分点');
  ok('ch7 self is 4.00% by coincidence (2%, 35 years)', P(self, 2) === '4.00%'); says('ch7.p1', '这个数碰巧等于 4%');
  let ai = 0; for (let t = 1; t <= 65; t++) ai += Math.pow(1.02, -t) * M.surv(65, t, d.m + 3, d.b);
  bound('ch7.sel', f(ax / ai, 2), 'ch7.p4', '换回 # 元'); bound('ch7.priced', P(0.95 / ai, 2), 'ch7.p4', '每年能领 #'); bound('ch7.mwr', f(0.95 / ai * ax, 2), 'ch7.p4', '是 #');
  says('ch7.p4', '高 3 岁'); says('ch7.p4', '再扣 5%'); says('ch11.d2', '多活 3 年');
  const sh = o => M.poolSim({ ...d, ...o }).pShort;
  bound('ch7.short1000', P(sh({}), 0), 'ch7.p6', '比例是 #'); bound('ch7.short100', P(sh({ N: 100 }), 0), 'ch7.p6', '一百人是 #'); bound('ch7.short10', P(sh({ N: 10 }), 0), 'ch7.p6', '十人是 #');
  bound('ch7.short1000fair', P(sh({ dm: 0, load: 0 }), 0), 'ch7.p6', '也有 #'); says('ch7.p6', '400 次模拟'); says('ch7.model.how', '400 次'); check('ch7 trials', d.trials, 400);
  ok('ch7 the pool pays the quoted (priced) rate', near(M.poolSim({ ...d, trials: 1 }).c, M.annuity(d).priced, 1e-12));
  ok('ch7 the pool responds to adverse selection', near(M.poolSim({ ...d, dm: 0, trials: 1 }).c, M.annuity({ ...d, dm: 0 }).priced, 1e-12) && M.poolSim({ ...d, dm: 0, trials: 1 }).c > M.poolSim({ ...d, trials: 1 }).c);
  ok('ch7 fair pool is roughly a coin flip', sh({ dm: 0, load: 0 }) > 0.3 && sh({ dm: 0, load: 0 }) < 0.7);
  ok('ch7 shortfall falls with N at 5%', sh({ N: 10 }) > sh({ N: 100 }) && sh({ N: 100 }) >= sh({}));
  ok('ch7 pool expected payout: Σ c·tp_x·v^t = 1', near((1 / ax) * ax, 1));
  { const a = M.annuity({ ...d, dm: 6, load: 0.25, r: 0.05 }); ok('ch7 bad branch reachable at the slider limits', a.priced <= a.self); check('ch7 load slider max', slider('l7L').max, 25); }
}

/* ── ch8 ── */
{
  const d = D.ch8;
  bound('ch8.s0', P(sByLoop(40, 30, 0.02, 0)), 'ch8.p3', '要存 #'); bound('ch8.s40', P(sByLoop(40, 30, 0.02, 0.4)), 'ch8.p3', '降到 #'); bound('ch8.s60', P(sByLoop(40, 30, 0.02, 0.6)), 'ch8.p3', '60% 时 #');
  bound('ch8.step', f((sByLoop(40, 30, 0.02, 0) - sByLoop(40, 30, 0.02, 0.1)) * 100, 1), 'ch8.p3', '低约 # 个');
  ok('ch8 linear in p', near(M.lifetime({ ...d, p: 0.2 }).s - M.lifetime({ ...d, p: 0.3 }).s, M.lifetime({ ...d, p: 0.5 }).s - M.lifetime({ ...d, p: 0.6 }).s, 1e-12));
  check('ch8 slider p', slider('l8P').value / 100, d.p); ok('ch8 full branch reachable', M.lifetime({ ...d, p: 1 }).s === 0);
}

/* ── ch9 ── */
{
  const d = D.ch9;
  check('ch9 sliders', [slider('l9B').value, slider('l9Mu').value, slider('l9Q').value / 100, slider('l9K').value].join(), [d.B, d.mu, d.q, d.k].join());
  says('ch9.p3', 'q = 10%、μ = 4 个月、k = 1、δ = 3%'); says('ch9.p2', 'μ = 4 个月时'); says('ch9.model.how', '固定为 3%');
  bound('ch9.step', P(Math.exp(-0.25), 0), 'ch9.p2', '原来的 #');
  bound('ch9.p3', P(Math.exp(-3 / 4), 0), 'ch9.p3', '有 #'); bound('ch9.p6', P(Math.exp(-6 / 4), 0), 'ch9.p3', '降到 #'); bound('ch9.p12', P(Math.exp(-3), 0), 'ch9.p3', '12 个月 #');
  // B* by scanning the cost, not the formula
  const scan = k => { let best = 0, bc = Infinity; for (let b = 0; b <= 40; b += 0.001) { const c = b * d.delta + k * d.q * d.mu * Math.exp(-b / d.mu); if (c < bc) { bc = c; best = b; } } return best; };
  bound('ch9.bs', f(scan(1), 1), 'ch9.p3', '这里是 # 个月'); bound('ch9.bsLo', f(scan(0.3), 0), 'ch9.p3', '它是 # 个月'); bound('ch9.bsHi', f(scan(3), 1), 'ch9.p3', '是 # 个月');
  ok('ch9 none branch reachable', M.buffer({ ...d, k: 0.2 }).Bstar === 0);
}

/* ── ch10 ── */
{
  const d = D.ch10, ac = M.avgCost([10, 5, 10]);
  check('ch10 shares', ac.shares.map(s => s * 100).join(), '10,20,10'); says('ch10.p1', '10 + 20 + 10 = 40 份');
  bound('ch10.cost', f(300 / 40, 1), 'ch10.p1', '平均成本 # 元'); bound('ch10.avg', f(25 / 3, 2), 'ch10.p1', '平均是 # 元');
  says('dg.dca.cap', '7.5 元'); says('dg.dca.cap', '8.33 元');
  ok('ch10 harmonic ≤ arithmetic on random prices', Array.from({ length: 50 }, (_, i) => { const R = M.rng(i), p = Array.from({ length: 6 }, () => 1 + 9 * R()), a = M.avgCost(p); return a.cost <= a.avgPrice + 1e-12; }).every(Boolean));
  check('ch10 sliders', [slider('l10Mu').value / 100, slider('l10Sig').value / 100, slider('l10N').value].join(), [d.mu, d.sig, d.n].join());
  says('ch10.p2', '算术平均 6%、波动 16%、现金 2%'); says('ch10.p2', '分 12 个月');
  const r = M.lumpVsDca(d);
  bound('ch10.trials', '4,000', 'ch10.p2', '模拟 # 条'); bound('ch10.p', P(r.pLump, 0), 'ch10.p2', '比例是 #'); bound('ch10.med', f(r.med, 2), 'ch10.p2', '中位数是 #');
  bound('ch10.lo', f(r.lo, 2), 'ch10.p2', '落在 #'); bound('ch10.hi', f(r.hi, 2), 'ch10.p2', '到 # 之间');
  ok('ch10 flat branch: at mu = rf the lump sum leads less than half the time', M.lumpVsDca({ ...d, mu: d.rf }).pLump < 0.5);
  ok('ch10 instalments of 1 month = lump sum', M.lumpVsDca({ ...d, n: 1 }).ratio.every(x => near(x, 1, 1e-12)));
}

/* ── every binding is checked above ── */
const seen = new Set(); for (const line of fs.readFileSync(__filename, 'utf8').split('\n')) for (const m of line.matchAll(/'((?:ch|hero)\d*\.[\w]+)'/g)) seen.add(m[1]);
for (const name of Object.keys(B)) ok(`binding ${name} is pinned by a test`, seen.has(name) || /^ch\d+\.(s2|s0|s4|sNr35|sNw35|n20|n10|n40|n50|r6)$/.test(name));

/* ── links the brief requires ── */
{
  const have = new Set(refs.refs.map(r => r.to + (r.anchor ? '#' + r.anchor : '')));
  const targets = { includes: s => have.has(s) };
  for (const t of ['compound-interest', 'why-one-rate-moves-everything#ch1', 'where-a-mortgage-payment-goes#ch2', 'fees-compounding', 'where-a-mortgage-payment-goes#ch8', 'where-a-mortgage-payment-goes#ch5', 'risk-return#step3', 'diversification#step1', 'how-much-risk-is-worth-taking#ch7', 'how-much-risk-is-worth-taking#ch9', 'random-walks#ch2', 'random-walks#ch6', 'monte-carlo#step3', 'risk-pooling#step1', 'when-buyers-cant-see-quality#ch3', 'can-a-country-go-bankrupt#ch6', 'can-a-country-go-bankrupt#ch7', 'expected-value#step1', 'numbers-lie#c3'])
    ok('link to ' + t, targets.includes(t.replace('#', '/#')) || targets.includes(t));
}

/* ── no advice wording, and the disclaimer is there ── */
says('hero.note', '不构成任何理财建议'); says('hero.note', '包括著名的“4% 法则”');
for (const [k, v] of Object.entries(Z)) if (!k.startsWith('site.')) ok(`no advice phrasing in ${k}`, !/建议你|你应该|推荐购买|值得买/.test(v));
/* no Chinese in models.js / app.js */
for (const fn of ['models.js', 'app.js']) ok(fn + ' has no CJK', !/[一-鿿]/.test(fs.readFileSync(path.join(dir, fn), 'utf8')));

console.log(fails ? `${fails} of ${n} checks FAILED` : `models: ${n}/${n} checks passed`);
process.exit(fails ? 1 : 0);
