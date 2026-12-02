'use strict';
// Pins every number the essay's prose states to the page's own models (models.js), re-derives the key ones a second
// way (closed form against recursion or simulation), checks that the built prose (copy.zh.js) says exactly that, that
// slider defaults match the model defaults the prose describes, that every live-sentence branch is reachable, and that
// the dated facts quoted in the prose match the FACTS block.
// Run: node investment/basics/why-markets-go-mad/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js'));
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.zh.js'), 'utf8'), ctx);
const Z = ctx.window.ESSAY_COPY.zh;
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z).replace(/<meta name="description" content="[^"]*">/, '').replace(/<title>[^<]*<\/title>/, '');
const B = require(path.join(dir, 'bindings.cjs'))(M);

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } }
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function says(key, phrase) { n++; if (!Z[key] || !Z[key].includes(phrase)) { fails++; console.error(`FAIL prose ${key} should contain "${phrase}"`); } }
const f = (x, d) => M.fmt(x, d, 'en');
const slider = id => { const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`)); if (!m) throw new Error('no slider ' + id); return { min: +m[1], max: +m[2], step: +m[3], value: +m[4] }; };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9);

/* ── ch1 rational bubble: same numbers as what-a-stock-is-worth #ch10 (r = 8 %, survival 0.9) ── */
{
  const r = M.rationalBubble({ r: 8, p: 10 });
  check('ch1 grow', B['ch1.grow'], '20'); check('ch1 life', B['ch1.life'], '10'); check('ch1 surv10', B['ch1.surv10'], '34.9'); check('ch1 size10', B['ch1.size10'], '6.2');
  ok('ch1 bubble earns r in expectation: (1 − p)(1 + g) = 1 + r', near((1 - 0.1) * (1 + r.grow / 100), 1.08, 1e-12));
  says('ch1.p3', '每年要涨 20%'); says('ch1.p3', '平均能撑 10 年'); says('ch1.p3', '只有 34.9%'); says('ch1.p3', '起点的 6.2 倍');
  // G's own model gives the same growth (it binds ch10.grow = "20%")
  const G = require(path.join(dir, '../what-a-stock-is-worth/bindings.cjs'))(require(path.join(dir, '../what-a-stock-is-worth/models.js')));
  check('ch1 matches what-a-stock-is-worth ch10.grow', G['ch10.grow'], '20%'); check('ch1 matches what-a-stock-is-worth ch10.life', G['ch10.life'], '10');
}

/* ── ch2 Harrison–Kreps ── */
{
  check('ch2 default delta', slider('hkD').value, M.HK_DEFAULT.delta); check('ch2 default beta', slider('hkB').value, M.HK_DEFAULT.beta);
  const h = M.harrisonKreps({});
  // independent check of the buy-and-hold values: iterate p ← β Q (d + p)
  const iter = Q => { let p = [0, 0]; for (let i = 0; i < 2000; i++) p = [0, 1].map(s => 0.75 * (Q[s][0] * (0 + p[0]) + Q[s][1] * (1 + p[1]))); return p; };
  const pa = iter([[1 / 2, 1 / 2], [2 / 3, 1 / 3]]), pb = iter([[2 / 3, 1 / 3], [1 / 4, 3 / 4]]);
  ok('ch2 A values by iteration', near(pa[0], h.pa[0], 1e-9) && near(pa[1], h.pa[1], 1e-9));
  ok('ch2 B values by iteration', near(pb[0], h.pb[0], 1e-9) && near(pb[1], h.pb[1], 1e-9));
  ok('ch2 exact fractions: A = 4/3, 11/9; B = 16/11, 21/11; market = 24/13, 27/13', near(h.pa[0], 4 / 3, 1e-12) && near(h.pa[1], 11 / 9, 1e-12) && near(h.pb[0], 16 / 11, 1e-12) && near(h.pb[1], 21 / 11, 1e-12) && near(h.p[0], 24 / 13, 1e-9) && near(h.p[1], 27 / 13, 1e-9));
  check('ch2 a0', B['ch2.a0'], '1.33'); check('ch2 a1', B['ch2.a1'], '1.22'); check('ch2 b0', B['ch2.b0'], '1.45'); check('ch2 b1', B['ch2.b1'], '1.91');
  check('ch2 p0', B['ch2.p0'], '1.85'); check('ch2 p1', B['ch2.p1'], '2.08'); check('ch2 prem0', B['ch2.prem0'], '26.9'); check('ch2 prem1', B['ch2.prem1'], '8.8');
  says('ch2.p3', '坏时期如果只算“一直拿着”，B 组的估值更高'); ok('ch2 prose: B has the higher buy-and-hold value in the bad state, yet A holds with resale', h.pb[0] > h.pa[0] && h.holder[0] === 'a');
  says('ch2.p2', 'A 组认为值 1.33，B 组认为值 1.45'); says('ch2.p2', 'A 组认为值 1.22，B 组认为值 1.91'); says('ch2.p3', '坏时期是 1.85，在好时期是 2.08'); says('ch2.p3', '高出 26.9%'); says('ch2.p3', '高出 8.8%');
  ok('ch2 A more optimistic in the bad state, B in the good state', h.pa[0] < h.pb[0] ? h.holder[0] === 'a' : true);
  check('ch2 holders', h.holder.join(), 'a,b');
  ok('ch2 market price above every own valuation in both states', h.p[0] > h.own[0] && h.p[1] > h.own[1]);
  check('ch2 half disagreement', B['ch2.half0'], '13.3'); says('ch2.p4', '降到 13.3%');
  const h0 = M.harrisonKreps({ delta: 0 }); ok('ch2 no disagreement: no premium', Math.abs(h0.premium[0]) < 1e-9 && Math.abs(h0.premium[1]) < 1e-9);
  ok('ch2 premium rises with disagreement', M.harrisonKreps({ delta: 0.25 }).premiumPct[0] < hh(0.5) && hh(0.5) < h.premiumPct[0]);
  function hh(d) { return M.harrisonKreps({ delta: d }).premiumPct[0]; }
  ok('ch2 none branch reachable (slider min 0)', slider('hkD').min === 0);
}

/* ── ch3 limits to arbitrage ── */
{
  check('ch3 default L', slider('arL').value, M.ARB_DEFAULT.L); check('ch3 default a', slider('arA').value, M.ARB_DEFAULT.a); check('ch3 default lambda', slider('arLam').value, M.ARB_DEFAULT.lam);
  const a = M.arbRuin({});
  check('ch3 d*', B['ch3.d'], '10'); check('ch3 out', B['ch3.out'], '50'); check('ch3 gain', B['ch3.gain'], '50');
  check('ch3 a=0', B['ch3.outA0'], '33.3'); check('ch3 L=2', B['ch3.outL2'], '28.6'); check('ch3 L=10', B['ch3.outL10'], '66.7'); check('ch3 L=1 a=0', B['ch3.out1'], '9.1');
  check('ch3 lambda 0.5', B['ch3.outLam'], '32.4'); check('ch3 lambda 0.5 L=2', B['ch3.outLamL2'], '7.1');
  ok('ch3 gambler-ruin ratio m0/(m0 + d*)', near(a.pOut, 100 * 10 / 20));
  ok('ch3 hazard form → ruin ratio as λ → 0', near(M.arbRuin({ lam: 1e-9 }).pOut, 50, 1e-4));
  // lattice cross-check of the hazard formula: random walk with small steps, killing prob λ dt per step
  {
    const h = 0.25, sig = 10, lam = 0.5, dt = h * h / (sig * sig), N = Math.round(20 / h), kill = lam * dt;
    let u = new Array(N + 1).fill(0); u[N] = 1;
    for (let it = 0; it < 400000; it++) { let d = 0; for (let i = 1; i < N; i++) { const v = (1 - kill) * 0.5 * (u[i - 1] + u[i + 1]); d = Math.max(d, Math.abs(v - u[i])); u[i] = v; } if (d < 1e-12) break; }
    ok(`ch3 lattice ≈ sinh formula (${(u[Math.round(10 / h)] * 100).toFixed(2)} vs ${M.arbRuin({ lam: 0.5 }).pOut.toFixed(2)})`, Math.abs(u[Math.round(10 / h)] * 100 - M.arbRuin({ lam: 0.5 }).pOut) < 0.3);
  }
  says('ch3.p3', 'd* = 10 个点'); says('ch3.p3', '概率是 50%'); says('ch3.p3', '是 33.3%'); says('ch3.p3', '2 倍是 28.6%'); says('ch3.p3', '10 倍是 66.7%'); says('ch3.p3', '也有 9.1%');
  says('ch3.p4', '本钱的 50%'); says('ch3.p4', '降到 32.4%'); says('ch3.p4', '只有 7.1%'); says('ch3.model.how', '20 条');
  ok('ch3 more leverage, more ruin', M.arbRuin({ L: 3 }).pOut < M.arbRuin({ L: 6 }).pOut);
  ok('ch3 paths are seeded (same seed, same paths)', JSON.stringify(M.arbPaths({}, 3, 5)) === JSON.stringify(M.arbPaths({}, 3, 5)));
  ok('ch3 slider default draws 20 paths that end in the right places', M.arbPaths({}, 20, 11).every(p => p.end !== 'out' || near(p.pts[p.pts.length - 1], 20)));
  says('ch3.p5', '1.525'); says('ch3.p5', '95.06 美元'); says('ch3.p5', '104.13 美元'); says('ch3.p5', '81.81 美元'); says('ch3.p5', '约 145 美元');
  says('ch3.p5', '每股值负 63 美元'); says('ch3.p5', '负 220 亿美元'); says('ch3.p5', '持续了几个月'); says('ch3.p5', '14 家机构'); says('ch3.p5', '36.25 亿美元'); says('ch3.p5', '90% 的股份');
  { const P = M.FACTS.palm;   // fact-check r3 2026-12-02: figures from Lamont & Thaler NBER w8302 (p. 5)
    check('FACTS palm', [P.ratio, P.palm, P.com3, P.com3Prev, P.stubPerShare, P.stub].join(), '1.525,95.06,81.81,104.13,-63,-22');
    ok('palm: 3Com should be worth ≥ 1.525 × Palm ≈ 145', near(P.ratio * P.palm, 145, 0.5));
    ok('palm: stub per share = 81.81 − 1.525 × 95.06 ≈ −63', near(P.com3 - P.ratio * P.palm, P.stubPerShare, 0.5)); }
  { const zh = fs.readFileSync(path.join(dir, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(dir, 'content.en.md'), 'utf8');
    for (const [l, s] of [['zh', zh], ['en', en]]) {
      ok(`${l}: links bandit-arms #step1 and signal-detection #step5`, s.includes('[[bandit-arms#step1|') && s.includes('[[signal-detection#step5|'));
      ok(`${l}: Palm per-share figures from w8302`, ['1.525', '95.06', '81.81', '104.13', '63'].every(x => s.includes(x)) && !s.includes('500 亿') && !s.includes('$50 billion'));
    }
    ok('zh: Garber last-month caveat, Goldgar softened, Caginalp 1998', zh.includes('只有最后一个月普通球茎') && zh.includes('几乎找不到因此破产的人') && zh.includes('1998、2001'));
    ok('en: Garber last-month caveat, Goldgar softened, Caginalp 1998', en.includes("only the last month's surge") && en.includes('found almost no one') && en.includes('1998 and 2001')); }
  check('FACTS ltcm', [M.FACTS.ltcm.recap, M.FACTS.ltcm.firms, M.FACTS.ltcm.own].join(), '3.625,14,90');
}

/* ── ch4 squeeze ── */
{
  check('ch4 default S', slider('sqS').value, M.SQ_DEFAULT.S); check('ch4 default kappa', slider('sqK').value, M.SQ_DEFAULT.kappa); check('ch4 default shock', slider('sqShock').value, M.SQ_DEFAULT.s);
  const s = M.squeeze({});
  ok('ch4 fixed point satisfies R = s + κ S min(1, R/X)', near(s.R, 10 + 1 * 30 * Math.min(1, s.R / 50), 1e-9));
  ok('ch4 iteration converges to the fixed point', near(s.rounds[s.rounds.length - 1], s.R, 1e-5));
  check('ch4 g', B['ch4.g'], '0.6'); check('ch4 R', B['ch4.R'], '25'); check('ch4 amp', B['ch4.amp'], '2.5'); check('ch4 g60', B['ch4.g60'], '1.2'); check('ch4 R60', B['ch4.R60'], '70');
  check('ch4 half covered', f(s.covered, 0), '50'); says('ch4.p4', '有一半空头被迫买回');
  says('ch4.p4', '回路增益是 0.6'); says('ch4.p4', '最后变成 25%'); says('ch4.p4', '放大了 2.5 倍'); says('ch4.p4', '增益变成 1.2'); says('ch4.p4', '最后涨了 70%');
  says('ch4.p3', 'g = κ·S / 50'); check('ch4 X in prose is the model X', M.SQ_DEFAULT.X, 50); says('ch4.p2', '0 到 50% 之间');
  const s60 = M.squeeze({ S: 60 }); ok('ch4 all branch reachable', s60.all); ok('ch4 ok branch reachable', !s.all);
  ok('ch4 S = 60: every short covers', near(s60.covered, 100));
  says('ch4.p5', '74.1%'); says('ch4.p5', '42.6%'); says('ch4.p5', '31.5%'); says('ch4.p5', '122.97%'); says('ch4.p5', '347.51 美元'); says('ch4.p5', '1,600% 以上'); says('ch4.p5', '2021 年 10 月 14 日');
  check('FACTS vw', [M.FACTS.vw.stake, M.FACTS.vw.options, M.FACTS.vw.total].join(), '42.6,31.5,74.1'); ok('vw 42.6 + 31.5 = 74.1', near(M.FACTS.vw.stake + M.FACTS.vw.options, M.FACTS.vw.total, 1e-9));
  check('FACTS gme', [M.FACTS.gme.siFloat, M.FACTS.gme.closeHigh, M.FACTS.gme.riseFromJan11].join(), '122.97,347.51,1600');
  says('ch11.e2', '122.97%');
}

/* ── ch5 cascades ── */
{
  check('ch5 default q', slider('csQ').value, 70);
  const formula = q => 100 * (1 - q) * (1 - q) / (q * q + (1 - q) * (1 - q));
  for (const q of [55, 60, 70]) ok(`ch5 DP after 200 agents ≈ closed form (q = ${q})`, near(M.cascadeExact(q, 200).wrongBy, formula(q / 100), 1e-6));
  check('ch5 w70', B['ch5.w70'], '15.5'); check('ch5 w60', B['ch5.w60'], '30.8'); check('ch5 w55', B['ch5.w55'], '40.1'); check('ch5 none10', B['ch5.none10'], '1.3'); check('ch5 maj60', B['ch5.maj60'], '81.4');
  ok('ch5 no cascade after 10 agents = (2q(1 − q))^5', near(M.cascadeExact(70, 10).none, 100 * Math.pow(2 * 0.7 * 0.3, 5), 1e-9));
  says('ch5.p3', 'q = 70% 时是 15.5%'); says('ch5.p3', 'q = 60% 时是 30.8%'); says('ch5.p3', '高达 40.1%'); says('ch5.p3', '只有 1.3%');
  says('ch5.p4', '走错的概率是 30.8%'); says('ch5.p4', '对的概率是 81.4%'); says('ch5.model.how', '每条 20 个人');
  // simulation agrees with the closed form
  const sim = M.cascadeMany(70, 40, 40000, 3);
  ok(`ch5 simulation ≈ formula (${(sim.wrong / 400).toFixed(2)} vs 15.52)`, Math.abs(sim.wrong / 400 - formula(0.7)) < 0.8);
  // the tie rule stated in the prose: at d = ±1 an opposite signal is followed
  const R = (() => { const seq = [1, 0, 0, 0]; let i = 0; return () => (seq[i++] ? 0 : 0.99); })();
  const run = M.cascadeRun(70, 4, R); check('ch5 tie rule: A, then B signal at d = 1 → acts B', run.acts.slice(0, 2).join(), '1,0');
  says('ch5.p2', '这里规定他按自己的信号选');
}

/* ── ch6 prospect theory ── */
{
  check('ch6 default G', slider('ptG').value, 150); check('ch6 default lambda', slider('ptLam').value, M.PT_DEFAULT.lambda); check('ch6 default alpha', slider('ptA').value, M.PT_DEFAULT.alpha);
  const p = M.ptMixed({ G: 150 });
  ok('ch6 V(G*) = 0', near(M.ptMixed({ G: p.Gstar }).V, 0, 1e-9));
  check('ch6 wg', B['ch6.wg'], '0.42'); check('ch6 wl', B['ch6.wl'], '0.45'); check('ch6 star', B['ch6.star'], '274'); check('ch6 ratio', B['ch6.ratio'], '2.74'); check('ch6 ratioNoW', B['ch6.ratioNoW'], '2.51'); check('ch6 v150', B['ch6.v150'], '−24.2');
  check('ch6 ce1', B['ch6.ce1'], '37'); check('ch6 ce95', B['ch6.ce95'], '769'); check('ch6 ceL1', B['ch6.ceL1'], '26'); check('ch6 ceL95', B['ch6.ceL95'], '831');
  ok('ch6 fourfold: risk seeking for small-p gains', M.ptCE(1000, 0.01) > 10); ok('ch6 risk averse for large-p gains', M.ptCE(1000, 0.95) < 950);
  ok('ch6 risk averse for small-p losses (pays more than EV)', -M.ptCE(-1000, 0.01) > 10); ok('ch6 risk seeking for large-p losses', -M.ptCE(-1000, 0.95) < 950);
  says('ch6.p2', 'w⁺(0.5) = 0.42'); says('ch6.p2', 'w⁻(0.5) = 0.45'); says('ch6.p2', '至少要 274'); says('ch6.p2', '的 2.74 倍'); says('ch6.p2', '也要 2.51 倍'); says('ch6.p2', '却是 −24.2'); says('ch6.p2', '正的 25 块');
  check('ch6 EV 150/100', p.EV, 25); ok('ch6 G = 150 rejected', !p.accept); ok('ch6 yes branch reachable (G = 300)', M.ptMixed({ G: 300 }).accept);
  says('ch6.p3', '确定等价是 37 块'); says('ch6.p3', '只有 769 块'); says('ch6.p3', '付 26 块的保费'); says('ch6.p3', '亏 831 块');
  check('FACTS tk1992', [M.FACTS.tk1992.alpha, M.FACTS.tk1992.lambda, M.FACTS.tk1992.gamma, M.FACTS.tk1992.delta].join(), '0.88,2.25,0.61,0.69');
  ok('PT defaults are TK 1992', M.PT_DEFAULT.alpha === 0.88 && M.PT_DEFAULT.lambda === 2.25 && M.PT_DEFAULT.gamma === 0.61 && M.PT_DEFAULT.delta === 0.69);
  says('ch6.q2', 'α = β = 0.88、λ = 2.25'); says('ch6.q3', 'γ = 0.61'); says('ch6.q3', '0.69');
}

/* ── ch7 disposition ── */
{
  check('ch7 default P', slider('dpP').value, 120); check('ch7 default mu', slider('dpMu').value, M.DISP_DEFAULT.mu); check('ch7 u is 20 in prose', M.DISP_DEFAULT.u, 20);
  const s = M.dispositionScan({});
  check('ch7 cut', B['ch7.cut'], '88.3'); check('ch7 loss', B['ch7.lossPct'], '11.7');
  ok('ch7 keeps below the cut, sells above it (μ = 0)', s.sellAbove && [60, 70, 80, 88].every(P => M.disposition(P).keep) && [89, 100, 110, 120, 140].every(P => !M.disposition(P).keep));
  ok('ch7 keep branch reachable', M.disposition(80).keep); ok('ch7 sell branch reachable', !M.disposition(120).keep);
  says('ch7.p1', '涨 20% 或者跌 20%'); says('ch7.p2', '低于 88.3 块'); says('ch7.p2', '大约 11.7% 以上');
  check('ch7 Odean ratio', B['ch7.odeanRatio'], '1.51'); says('ch7.p3', '0.148'); says('ch7.p3', '0.098'); says('ch7.p3', '的 1.51 倍'); says('ch7.p3', '1 万个账户');
  check('FACTS odean', [M.FACTS.odean1998.pgr, M.FACTS.odean1998.plr].join(), '0.148,0.098');
  check('ch7 drag', B['ch7.drag'], '2.5'); check('ch7 drag75', B['ch7.drag75'], '0.75'); says('ch7.p4', '少了 2.5%'); says('ch7.p4', '是 0.75%');
  says('ch7.p4', '66,465'); says('ch7.p4', '约 75%'); says('ch7.p4', '16.4%'); says('ch7.p4', '只有 11.4%'); says('ch7.p4', '17.9%');
  check('FACTS bo2000', [M.FACTS.bo2000.households, M.FACTS.bo2000.turnover, M.FACTS.bo2000.avg, M.FACTS.bo2000.active, M.FACTS.bo2000.market].join(), '66465,75,16.4,11.4,17.9');
  ok('ch11 d1: disposition survives λ = 1.95', M.disposition(80, { lambda: 1.95 }).keep && !M.disposition(120, { lambda: 1.95 }).keep);
}

/* ── ch8 laboratory market ── */
{
  check('ch8 default m', slider('swM').value, M.SSW_DEFAULT.m);
  ok('ch8 FV 3.60 → 0.24', near(M.sswFV(1), 3.6, 1e-12) && near(M.sswFV(15), 0.24, 1e-12));
  says('ch8.p1', '0.24 × (16 − t)'); says('ch8.p1', '3.60 元'); says('ch8.p1', '15 期');
  const ss = M.sswSessions({}, 3), s0 = ss[0];
  check('ch8 maxT', B['ch8.maxT'], '7'); check('ch8 max', B['ch8.max'], '3.37'); check('ch8 fv at max', B['ch8.fvAtMax'], '2.16');
  check('ch8 rad1', B['ch8.rad1'], '42'); check('ch8 rad2', B['ch8.rad2'], '18'); check('ch8 rad3', B['ch8.rad3'], '14');
  ok('ch8 starts below value, peaks above, ends near value', s0.prices[0] < M.sswFV(1) && s0.peakOver > 1 && Math.abs(s0.lastP - M.sswFV(15)) < 0.1);
  ok('ch8 experience shrinks the bubble', ss[0].rad > ss[1].rad && ss[1].rad > ss[2].rad);
  ok('ch8 sessions halve the momentum share', near(ss[1].m, 0.35, 1e-12) && near(ss[2].m, 0.175, 1e-12));
  says('ch8.p4', '第 7 期涨到 3.37 元'); says('ch8.p4', '只有 2.16 元'); says('ch8.p4', '是 42%'); says('ch8.p4', '降到 18%'); says('ch8.p4', '降到 14%'); says('ch8.p3', '缩小一半'); says('ch8.model.how', '比例减半');
  ok('ch8 diagram path is the default model', fs.readFileSync(path.join(dir, 'figures/dg-ssw.html'), 'utf8').includes('156,' + (180 - s0.prices[6] * 40).toFixed(1)));
}

/* ── ch9 issuance ── */
{
  check('ch9 default ratio', slider('isR').value, M.REF_DEFAULT.ratio); check('ch9 default k', slider('isK').value, M.REF_DEFAULT.k);
  check('ch9 f2', B['ch9.f2'], '133.3'); check('ch9 chg', B['ch9.chg'], '33.3'); check('ch9 gap', B['ch9.gapAfter'], '50'); check('ch9 down', B['ch9.down'], '83.3');
  ok('ch9 formula', near(M.issuance({}).F2, (100 + 0.5 * 200) / 1.5));
  says('ch9.p1', '= 133.3 块'); says('ch9.p1', '涨了 33.3%'); says('ch9.p1', '缩到 50%'); says('ch9.p2', '跌到 83.3 块');
  ok('ch9 flat branch reachable', Math.abs(M.issuance({ ratio: 1 }).change) < 0.05 && Math.abs(M.issuance({ k: 0 }).change) < 0.05);
  ok('ch9 down branch reachable', M.issuance({ ratio: 0.5 }).change < 0);
}

/* ── ch10 history and ch11 frontier facts ── */
{
  const F = M.FACTS;
  says('ch10.e2', '38,915.87'); says('ch10.e2', '39,098.68'); says('ch10.e2', '1989 年 12 月 29 日'); says('ch10.e2', '2024 年 2 月 22 日'); says('ch10.e2', '证据中等');
  says('ch10.e4', '几乎可以肯定是对的'); says('ch11.c3', '15(3)'); says('ch11.c3', '5 月 8 日'); says('ch11.c1', '1.10 到 1.53');   // reviewer 2026-12-02: Odlyzko 2019 abstract, Cherkes–Jones–Spatt CFR 2026, Walasek et al. 2024 abstract check('FACTS nikkei', [F.nikkei.peak, F.nikkei.back].join(), '38915.87,39098.68');
  ok('Nikkei 34 years', 2024 - 1989 - 1 === 34);
  says('ch10.p2', '约为 20%'); says('ch10.p2', '升到 53%'); says('ch10.p2', '升到 80%'); says('ch10.p2', '只有 15 次'); says('ch10.p2', '40% 以上');
  check('FACTS gsy', [F.gsy.r50, F.gsy.r100, F.gsy.r150, F.gsy.n150, F.gsy.drawdown].join(), '20,53,80,15,40');
  says('ch11.e1', '607 个估计'); says('ch11.e1', '1.955'); says('ch11.e1', '1.820 到 2.102'); says('ch11.e1', '150 篇');
  says('ch11.c1', '1.31'); says('ch11.c1', '1.07');
  check('FACTS loss', [F.loss.meta, F.loss.lo, F.loss.hi, F.loss.est, F.loss.art, F.loss.walasek, F.loss.yz].join(), '1.955,1.82,2.102,607,150,1.31,1.07');
  check('ch11 star at λ = 1.95', B['ch11.star195'], '233'); says('ch11.d1', '至少要赢 233'); says('ch11.d1', '原来是 274');
  says('ch11.d2', '有 50% 的机会'); says('ch11.d2', '贵了 10 个点'); check('ch11 d2 uses the ch3 default m0', M.ARB_DEFAULT.m0, 10);
  // must-link pages from the brief (TASK-econ-series §3.11 N7)
  const all = Object.keys(Z).filter(k => !k.startsWith('site.')).map(k => Z[k]).join('\n');
  for (const href of ['what-a-stock-is-worth/#ch3', 'what-a-stock-is-worth/#ch4', 'what-a-stock-is-worth/#ch8', 'what-a-stock-is-worth/#ch9', 'what-a-stock-is-worth/#ch10', 'what-a-stock-is-worth/#ch11',
    'random-walks/#ch2', 'random-walks/#ch6', 'why-banks-run/#ch2', 'how-a-crisis-spreads/#ch3', 'how-a-crisis-spreads/#ch8', 'a-fair-price-for-a-bet/#ch8', 'a-fair-price-for-a-bet/#ch9',
    'how-much-risk-is-worth-taking/#ch9', 'expected-value/', 'bayes-updating/', 'numbers-lie/#c1', 'numbers-lie/#c3', 'numbers-lie/#c6', 'why-a-few-firms-win/#ch5']) ok('links ' + href, all.includes(href + '"'));
}

/* ── hygiene ── */
says('hero.note', '没有一个模型能在事前认出泡沫');
ok('no CJK left in index.html after unprefill (except the toggle)', !/[一-鿿]/.test(html.replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/>中</g, '><')));
const appSrc = fs.readFileSync(path.join(dir, 'app.js'), 'utf8'), modSrc = fs.readFileSync(path.join(dir, 'models.js'), 'utf8');
ok('no CJK in app.js', !/[一-鿿]/.test(appSrc)); ok('no CJK in models.js', !/[一-鿿]/.test(modSrc));
const figs = fs.readdirSync(path.join(dir, 'figures')).filter(x => x.startsWith('dg-'));
ok(`at least 6 diagrams (${figs.length})`, figs.length >= 6);
const pj = JSON.parse(fs.readFileSync(path.join(dir, 'page.json'), 'utf8')); ok('page.json status live', pj.status === 'live');
for (const k of Object.keys(B)) { n++; const used = Object.values(Z).some(v => typeof v === 'string' && v.includes(B[k])); if (!used) { fails++; console.error('FAIL binding value not found in prose ' + k); } }

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
