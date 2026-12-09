'use strict';
// Pins the page's models against closed forms, brute force (Monte Carlo, direct summation, an independent equilibrium
// solve) and hand derivations, and the prose numbers ({=…} bindings and the literal numbers in the prose) against
// independent recomputation. Also: copy parity, no hand-typed Chinese in index.html outside pre-fill, every literal key
// app.js uses exists, must-links present, aliases the brief reserves for other pages are not taken.
// Run: node economics/public-finance/what-carbon-should-cost/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, got, want) => ok(name, JSON.stringify(got) === JSON.stringify(want), `got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gauss(R) { const u = Math.max(1e-12, R()), v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

/* ch1: Pigou, by hand */
{
  // demand 120 − Q, private cost 30 + 0.5Q: market 1.5Q = 90; with damage 30, 1.5Q = 60
  const r0 = M.pigou({ t: 0 }), r30 = M.pigou({ t: 30 }), r15 = M.pigou({ t: 15 });
  near('ch1 market quantity 60', r0.Qm, 60, 1e-12); near('ch1 optimum 40', r0.Qs, 40, 1e-12);
  near('ch1 loss = ½·30·20 = 300', r0.loss, 0.5 * 30 * 20, 1e-9);
  // brute-force welfare: ∫ (D − MC − d) dQ from optimum to the taxed quantity
  const W = Q => { let s = 0; const N = 20000; for (let i = 0; i < N; i++) { const q = (i + 0.5) * Q / N; s += (120 - q - 30 - 0.5 * q - 30) * Q / N; } return s; };
  near('ch1 loss at t = 15 by integration', r15.loss, W(40) - W(r15.Qt), 1e-6);
  near('ch1 half the tax leaves a quarter of the loss', r15.loss / r0.loss, 0.25, 1e-12);
  near('ch1 buyers carry b/(b+s) = 2/3', r30.buyRise / 30, 2 / 3, 1e-12);
  near('ch1 revenue 30 × 40', r30.revenue, 1200, 1e-9);
  eq('ch1 bindings', ['d', 'qm', 'qs', 'over', 'buy', 'sell', 'half'].map(k => B['ch1.' + k]), ['30', '60', '40', '20', '20', '10', '15']);
  eq('ch1 money bindings zh 亿 / en million', [B['ch1.loss0'], B['ch1.rev'], B['ch1.loss15']], [{ zh: '3', en: '300' }, { zh: '12', en: '1,200' }, { zh: '0.75', en: '75' }]);
  ok('ch1 model inputs as stated in the footer', M.PIGOU.a === 120 && M.PIGOU.b === 1 && M.PIGOU.c === 30 && M.PIGOU.s === 0.5 && zh.includes('P = 120 − Q 与私人成本 30 + 0.5Q') && zh.includes('(损害 − 税)² ÷ 3'));
  ok('ch1 "demand twice as steep"', M.PIGOU.b === 2 * M.PIGOU.s && zh.includes('需求线比供给线陡一倍'));
}

/* ch2: Weitzman, closed form against Monte Carlo and the sign condition */
{
  for (const Bs of [0.25, 1, 4]) {
    const R = mulberry(7); let lt = 0, lc = 0, lh = 0; const N = 200000;
    for (let i = 0; i < N; i++) { const th = 15 * gauss(R), r = M.pq(Bs, th); lt += r.lTax; lc += r.lCap; lh += r.lHyb; }
    const e = M.pqExpected(Bs);
    near(`ch2 E[L_tax] Monte Carlo B=${Bs}`, lt / N, e.eTax, e.eTax * 0.02 + 0.05);
    near(`ch2 E[L_cap] Monte Carlo B=${Bs}`, lc / N, e.eCap, e.eCap * 0.02);
    near(`ch2 E[L_hybrid] Monte Carlo B=${Bs}`, lh / N, e.eHyb, e.eHyb * 0.03);
    near(`ch2 Weitzman Δ = σ²(C−B)/(2C²) B=${Bs}`, e.eCap - e.eTax, 225 * (1 - Bs) / 2, 1e-9);
  }
  // the ex-post optimum: MB = MC
  const r = M.pq(0.25, 15); near('ch2 ex-post optimum where MB = MC', r.b0 - 0.25 * r.qOpt, r.qOpt + 15, 1e-9);
  ok('ch2 tax wins iff damage flatter than cost', M.pqExpected(0.5).eTax < M.pqExpected(0.5).eCap && M.pqExpected(2).eTax > M.pqExpected(2).eCap);
  eq('ch2 bindings', ['th', 'qtax', 'qopt', 'qcap', 'pcap', 'ltax', 'lcap', 'sigma', 'etax', 'ecap', 'etax4', 'ecap4', 'collar', 'lhyb', 'ehyb'].map(k => B['ch2.' + k]),
    ['15', '35', '38', '50', '65', '5.6', '90.0', '15', '5.6', '90.0', '360', '22.5', '10', '30.6', '19.1']);
  ok('ch2 hybrid sits between at the default', r.lHyb > r.lTax && r.lHyb < r.lCap);
  for (const [Bs, th] of [[0.25, 15], [2, -10], [3.5, 25]]) { const q = M.pq(Bs, th); near(`ch2 loss ratio tax/cap = (B/C)² B=${Bs}`, q.lTax / q.lCap, Bs * Bs, 1e-9); }
  ok('ch2 prose states the (B/C)² ratio', zh.includes('两种错的比值正好是 (B/C)²'));
  ok('ch2 "a quarter" and "drag to 4"', zh.includes('损害线的斜率只有成本线的四分之一') && zh.includes('把斜率比拖到 4'));
}

/* ch3: the abatement curve */
{
  const total = M.MEASURES.reduce((s, m) => s + m.pot, 0);
  near('ch3 total potential 30 Gt', total, 30, 1e-12);
  // cheapest-first = adopted cost when the target is exactly what the price buys
  const a = M.macAtPrice(50, 0); near('ch3 cheapest-first equals adopted cost', M.macCheapest(a.A, 0), a.cost, 1e-9);
  // by hand: eff −20×3, meth 10×2, solar 15×8, forest 30×4
  near('ch3 cost at $50 by hand', a.cost, -60 + 20 + 120 + 120, 1e-9); near('ch3 A at $50', a.A, 17, 1e-12);
  let u = 0; for (const m of M.MEASURES) u += (17 / 30) * m.pot * (m.gross - m.saving); near('ch3 uniform split by hand', M.macUniform(17, 0), u, 1e-9);
  // equimarginal: no other split of 17 Gt is cheaper (random feasible splits)
  const R = mulberry(3); let worse = 0;
  for (let i = 0; i < 2000; i++) { const w = M.MEASURES.map(() => R()), s = w.reduce((x, y) => x + y, 0); let c = 0, okk = true; M.MEASURES.forEach((m, j) => { const q = 17 * w[j] / s; if (q > m.pot) okk = false; c += q * (m.gross - m.saving); }); if (okk && c < a.cost - 1e-9) worse++; }
  ok('ch3 no random split beats cheapest-first', worse === 0, worse);
  near('ch3 solar after two doublings 60·0.8² − 45', M.macCost(M.MEASURES[2], 2), 60 * 0.64 - 45, 1e-12);
  eq('ch3 bindings', ['p', 'ratio', 'solar0', 'solar2', 'eff'].map(k => B['ch3.' + k]), ['50', '7.3', '15', '−6.6', '20']);
  eq('ch3 per-language amounts', [B['ch3.a'], B['ch3.a2'], B['ch3.cost'], B['ch3.unif']], [{ zh: '170', en: '17' }, { zh: '200', en: '20' }, { zh: '2,000', en: '200' }, { zh: '14,677', en: '1,468' }]);
  ok('ch3 learning 20% as stated', M.MEASURES[2].lr === 0.2 && zh.includes('每翻一倍便宜 20%'));
}

/* ch4: the social cost of carbon */
{
  // carbon cycle: Joos IRF starts at 1 and keeps ~22% forever
  near('ch4 airborne(0) = 1', M.airborne(0), 1, 1e-4); near('ch4 airborne(∞) = a0', M.airborne(1e6), 0.2173, 1e-9);
  // two-box: a step forcing F2x settles at S (direct Euler integration of the boxes)
  { const S = 3, q = M.SCC.box.w.map(w => w * S / M.SCC.F2x), d = M.SCC.box.d; const T = [0, 0]; const dt = 0.01;
    for (let i = 0; i < 400000; i++) for (let j = 0; j < 2; j++) T[j] += dt * (q[j] * M.SCC.F2x - T[j]) / d[j];
    near('ch4 two-box equilibrium = sensitivity', T[0] + T[1], S, 0.02); }
  // pulse warming per 1000 Gt is of the order of AR6 TCRE (0.27–0.63 °C per 1000 Gt CO2, best 0.45)
  const w = M.pulseWarming(3); ok('ch4 pulse warming within the AR6 TCRE range at 50 y', w[50] * 1e12 > 0.27 && w[50] * 1e12 < 0.63, w[50] * 1e12);
  // SCC by an independent direct sum
  const P = { S: 3, r: 0.02, a3: 0.03 }; let s = 0; const a = 0.03 / 9;
  for (let k = 1; k <= 300; k++) s += 2 * a * M.baseT(k, 3) * w[k] * 110e12 * Math.pow(1.015, k) / Math.pow(1.02, k);
  near('ch4 SCC equals the direct sum', M.scc(P).scc, s, 1e-6);
  near('ch4 SCC linear in the damage coefficient', M.scc({ a3: 0.06 }).scc / M.scc({ a3: 0.03 }).scc, 2, 1e-12);
  ok('ch4 lower rate, higher SCC', M.scc({ r: 0.014 }).scc > M.scc({ r: 0.02 }).scc && M.scc({ r: 0.02 }).scc > M.scc({ r: 0.044 }).scc);
  near('ch4 Ramsey Stern 0.1% + 1×1.3% = 1.4%', M.ramsey(0.001, 1, 0.013), 0.014, 1e-12);
  near('ch4 Ramsey DICE-2016R 1.5% + 1.45×2% = 4.4%', M.ramsey(0.015, 1.45, 0.02), 0.044, 1e-12);
  near('ch4 $100 in 100 y at 1.4%', M.pv100(0.014), 100 / Math.pow(1.014, 100), 1e-9);
  eq('ch4 bindings', ['s20', 'late20', 's14', 's44', 'ratio', 'sS45', 'sA6', 'warm50', 'pv14', 'pv44'].map(k => B['ch4.' + k]),
    ['122', '65%', '285', '23', '13', '227', '243', '0.43', '24.9', '1.35']);
  ok('ch4 law "three points, more than tenfold"', zh.includes('折现率差三个百分点，答案相差十倍以上') && 0.044 - 0.014 > 0.0299 && M.scc({ r: 0.014 }).scc / M.scc({ r: 0.044 }).scc > 10);
  ok('ch4 S 3 → 4.5 is "one to two times", r is an order of magnitude', M.scc({ S: 4.5 }).scc / M.scc({}).scc < 2);
  ok('ch4 inputs as stated', M.SCC.Y0 === 110e12 && M.SCC.g === 0.015 && M.SCC.H === 300 && M.SCC.F2x === 3.93 && zh.includes('110 万亿美元、每年增长 1.5%') && zh.includes('425.6 ppm'));
  // Ramsey diagram bars: 35 units per percentage point
  const dg = fs.readFileSync(path.join(DIR, 'figures', 'dg-ramsey.html'), 'utf8');
  ok('ch4 Ramsey diagram bar heights 3.5 / 45.5 / 52.5 / 101.5', ['height="3.5"', 'height="45.5"', 'height="52.5"', 'height="101.5"'].every(s => dg.includes(s)));
}

/* ch5: the tail */
{
  const F = M.fAR6(); near('ch5 f mean from AR6 net feedback', F.mu, 1 - 1.16 / 3.22, 1e-12);
  // Monte Carlo against the quadrature
  const R = mulberry(11), N = 400000; let eD = 0, eU = 0, p45 = 0;
  for (let i = 0; i < N; i++) { const f = F.mu + F.sd * gauss(R); let S = f >= 1 ? Infinity : M.dT0() / (1 - f); if (S > 4.5) p45++; S = Math.min(S, 10); const d = M.DAMAGE.steep(S); eD += d; eU += 1 / (1 - d); }
  const T = M.tail({ cap: 10, dmg: 'steep' });
  near('ch5 E[damage] Monte Carlo', eD / N, T.eD, 0.003);
  near('ch5 P(S > 4.5) Monte Carlo', p45 / N, T.p45, 0.003);
  near('ch5 certainty-equivalent (η = 2) Monte Carlo', 1 - 1 / (eU / N), T.ce, 0.01);
  ok('ch5 CE rises with the cap (dismal theorem)', M.tail({ cap: 10 }).ce < M.tail({ cap: 20 }).ce && M.tail({ cap: 20 }).ce < M.tail({ cap: 50 }).ce);
  near('ch5 Weitzman damage at 3 °C ≈ 2.9%', M.DAMAGE.steep(3), 0.029, 0.002);
  near('ch5 quadratic damage at 3 °C ≈ 3%', M.DAMAGE.quad(3), 0.03 / 1.03, 1e-12);
  eq('ch5 bindings', ['med', 'p45', 'p6', 'edQ', 'dmQ', 'edS', 'dmS', 'tailS', 'ce10', 'ce20'].map(k => B['ch5.' + k]),
    ['3.4', '23%', '10%', '5.4%', '3.7%', '15.1%', '4.5%', '78%', '56%', '97%']);
  ok('ch5 "more than three times"', T.eD / T.dMedian > 3 && T.eD / T.dMedian < 4 && zh.includes('三倍多'));
  ok('ch5 feedback arithmetic in the prose', Math.abs(M.dT0() / 0.4 - 3) < 0.1 && Math.abs(M.dT0() / 0.3 - 4) < 0.1 && Math.abs(M.dT0() / 0.2 - 6) < 0.15 && zh.includes('f 从 0.6 到 0.7，敏感度从 3 度跳到 4 度'));
}

/* ch6: leakage, against an independent closed-form solve */
{
  // free trade, both supplies positive: P = 600 + 0.1·τ·eH / (0.1 + bF + 0.3)
  for (const [tau, bF] of [[80, 0.1], [150, 0.3], [40, 0.02]]) {
    const L = M.leakage({ tau, bF }), P = 600 + 0.1 * tau * 1.4 / (0.4 + bF);
    near(`ch6 world price τ=${tau} bF=${bF}`, L.now.pF, P, 1e-6);
    near(`ch6 leakage rate formula τ=${tau} bF=${bF}`, L.rate, M.leakRateFormula({ bF }), 1e-6);
  }
  // with CBAM, while Home imports: (bF + 0.4)·x = −0.15·τ·eF − 0.1·τ·(eF − eH)
  { const tau = 80, x = (-0.15 * tau * 1.8 - 0.1 * tau * (1.8 - 1.4)) / (0.1 + 0.4), L = M.leakage({ tau, cbam: true });
    near('ch6 CBAM foreign price by hand', L.now.pF, 600 + x, 1e-6); near('ch6 CBAM home price = pF + τ·eF', L.now.pH, 600 + x + tau * 1.8, 1e-6); ok('ch6 Home still imports', L.now.M > 0); }
  // market clearing in every case
  for (const o of [{ tau: 80 }, { tau: 150, cbam: true, eF: 2.6 }, { tau: 150, cbam: true, eF: 0.8 }, { tau: 0 }]) {
    const r = M.leak(o); near(`ch6 world output = world demand ${JSON.stringify(o)}`, r.yH + r.yF, r.cH + r.cF, 1e-6);
  }
  const L = M.leakage({ tau: 80, cbam: true, eF: 1.4 }); near('ch6 equal intensities: CBAM is neutral, home and foreign cut alike', L.dHome, L.dFor, 1e-6);
  eq('ch6 bindings', ['eH', 'eF', 'tau', 'dh', 'df', 'rate', 'dw', 'rate3', 'dhC', 'dfC', 'dwC', 'phC', 'ph'].map(k => B['ch6.' + k]),
    ['1.4', '1.8', '80', '12.5', '4.0', '32%', '8.5', '64%', '2.5', '8.9', '11.4', '694', '622']);
  const b0 = M.leak({ tau: 0 }); ok('ch6 starting point 80 bought, 50 made, 30 imported, price 600', Math.abs(b0.cH - 80) < 1e-6 && Math.abs(b0.yH - 50) < 1e-6 && Math.abs(b0.M - 30) < 1e-6 && Math.abs(b0.pH - 600) < 1e-6 && zh.includes('本国一年用钢 80 百万吨，自己生产 50，进口 30') && zh.includes('钢价从 600 美元'));
}

/* frontier: the dated figures in ch7 as quoted (sources in BRIEF.md) */
{
  ok('ch7 World Bank 2026 figures', zh.includes('共 87 个') && zh.includes('29% 多一点') && zh.includes('超过 {=ch7.rev} 亿美元') && zh.includes('每吨 21 美元'));
  eq('ch7 per-language amounts', [B['ch7.rev'], B['ch7.cn0'], B['ch7.cn1'], B['ch7.ets']], [{ zh: '1,070', en: '107' }, { zh: '50', en: '5' }, { zh: '30', en: '3' }, { zh: '10', en: '1' }]);
  ok('ch7 China ETS figures', zh.includes('105.66 元') && zh.includes('67.51 元') && zh.includes('70.78 元') && zh.includes('约 1,500 家企业、每年约 {=ch7.cn1} 亿吨'));
  ok('ch7 built copy carries the bound numbers', /1,070 亿美元/.test(Z['ch7.e1']) && /107/.test(E['ch7.e1']) && /50 亿吨/.test(Z['ch7.e5']));
  ok('ch7 SCC figures', zh.includes('约值 190 美元') && zh.includes('185 美元，区间 44 到 413 美元') && zh.includes('51 美元') && zh.includes('66 美元'));
}

/* links, aliases and copy hygiene */
{
  const must = ['externalities#step3', 'supply-demand#step0', 'scarcity-moves#c6', 'scarcity-moves#c5', 'scarcity-moves#c4', 'where-taxes-fall#ch2', 'where-taxes-fall#ch4',
    'why-the-planet-warms#ch4', 'why-the-planet-warms#ch5', 'why-the-planet-warms#ch6', 'why-the-planet-warms#ch7', 'carbon-cycle#step2', 'why-the-planet-warms#ch1',
    'random-walks#ch5', 'expected-value#step1', 'when-buyers-cant-see-quality#ch1', 'where-money-comes-from#ch6', 'why-one-rate-moves-everything#ch11', 'why-one-rate-moves-everything#ch1',
    'how-electricity-is-priced#ch2', 'how-electricity-is-priced#ch10', 'why-some-countries-got-rich#ch7', 'who-pays-a-tariff#ch2', 'who-pays-a-tariff#ch3',
    'auction-basics#step2', 'mechanism-design', 'prisoners-dilemma#step3', 'game-theory#step0', 'veil-of-ignorance'];
  const missing = must.filter(m => !zh.includes('[[' + m));
  ok('all 29 must-links are in content.zh.md', missing.length === 0 && must.length === 29, missing.join());
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en]).map(s => s.toLowerCase());
  const reserved = ['外部性', '公地悲剧', '庇古税', 'pigouvian tax', 'externality', '学习曲线', 'learning curve', '赖特定律', "wright's law", 'lcoe', '度电成本', '贴现', '折现', '肥尾', 'fat tails', '气候敏感度', 'climate sensitivity', '关税', 'tariff'];
  const taken = reserved.filter(r => all.includes(r.toLowerCase()));
  ok('no alias reserved for other pages', taken.length === 0, taken.join());
  const own = ['碳税', '碳定价', '碳交易', '碳排放权', '碳的社会成本', '边际减排成本', '碳泄漏', '碳边境调节机制', 'carbon tax', 'carbon pricing', 'emissions trading', 'cap and trade', 'social cost of carbon', 'marginal abatement cost', 'carbon leakage', 'cbam'];
  ok('every alias the brief assigns is owned', own.every(a => all.includes(a.toLowerCase())), own.filter(a => !all.includes(a.toLowerCase())).join());
  ok('at most 8 concepts (+ frontier)', reg.concepts.length <= 9);
  ok('frontier has an application edge from a teaching concept', reg.proposedEdges.some(e => /^[^>]+>carbon-pricing-frontier:application$/.test(e)));
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status live (registered in w3)', pj.status === 'live');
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
  const miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', miss.length === 0, miss.join());
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && raw.includes(`id="${c.anchor.slice(1)}"`)));
  ok('every model control exists', ['c1D', 'c1T', 'c2B', 'c2Th', 'c3P', 'c3N', 'c4R', 'c4S', 'c4A', 'c5W', 'c5Cap', 'c6Tau', 'c6Bf', 'c6Ef', 'c6Cb'].every(id => raw.includes(`id="${id}"`)));
  // lab defaults match the prose
  const val = id => Number((raw.match(new RegExp(`id="${id}"[^>]*value="([^"]+)"`)) || [])[1]);
  ok('lab defaults match the prose', val('c1D') === 30 && val('c1T') === 0 && val('c2B') === 0.25 && val('c2Th') === 15 && val('c3P') === 50 && val('c3N') === 0 && val('c4R') === 2 && val('c4S') === 3 && val('c4A') === 3 && val('c5W') === 1 && val('c5Cap') === 10 && val('c6Tau') === 80 && val('c6Bf') === 0.1 && val('c6Ef') === 1.8);
  ok('no "should" in live sentences', !Object.entries(Z).some(([k, v]) => /\.say\./.test(k) && /应该|应当/.test(v)));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
