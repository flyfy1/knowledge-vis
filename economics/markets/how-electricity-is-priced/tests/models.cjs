'use strict';
// Pins every number the essay's prose states to the page's own models (models.js), checks that the built prose
// (copy.zh.js) says exactly that, that slider defaults match the defaults the prose describes, that every
// live-sentence branch is reachable, and that the models behave as the prose claims (gas matters only when marginal,
// pay-as-bid converges to uniform, storage profit falls toward zero, capture price falls with its own share, …).
// Run: node economics/markets/how-electricity-is-priced/tests/models.cjs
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
const ctxE = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.en.js'), 'utf8'), ctxE);
const E = ctxE.window.ESSAY_COPY.en;
function saysEn(key, phrase) { n++; if (!E[key] || !E[key].includes(phrase)) { fails++; console.error(`FAIL en prose ${key} should contain "${phrase}"`); } }
// money bindings are per-language { zh, en }: zh 万元, en million yuan (same rounded figure)
const pin = (name, got, zh, en) => check(name, JSON.stringify(got), JSON.stringify({ zh, en }));
const f = (x, d) => M.fmt(x, d, 'en');
const slider = id => { const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`)); if (!m) throw new Error('no slider ' + id); return { min: +m[1], max: +m[2], step: +m[3], value: +m[4] }; };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9);
const P = id => M.PLANTS.find(p => p.id === id);

/* ── ch2 merit order ── */
{
  check('ch2 default D', slider('moD').value, M.MO_DEFAULT.D); check('ch2 default gas', slider('moGas').value, M.MO_DEFAULT.gas);
  check('ch2 default vre', slider('moVre').value, M.MO_DEFAULT.vre); check('ch2 default carbon', slider('moCarbon').value, 0);
  says('ch2.model.how', '65 吉瓦的需求'); says('ch2.model.how', '风光只有 6 吉瓦'); says('ch2.model.how', '气价 300');
  says('ch2.p2', '水电 6 吉瓦，核电 8 吉瓦，较新的煤电 25 吉瓦，较老的煤电 15 吉瓦，联合循环燃气 12 吉瓦，单循环燃气（调峰机组）6 吉瓦');
  check('fleet caps', M.PLANTS.map(p => p.cap).join(), '6,8,25,15,12,6');
  says('ch2.p2', '煤每兆瓦时热量 140 元、气每兆瓦时热量 300 元'); check('fuel defaults', [M.FUEL.coal, M.FUEL.gas].join(), '140,300');
  check('mc hydro', B['ch2.mcHydro'], '5'); check('mc nuclear', B['ch2.mcNuc'], '60'); check('mc coalA', B['ch2.mcCoalA'], '353');
  check('mc coalB', B['ch2.mcCoalB'], '414'); check('mc ccgt', B['ch2.mcCcgt'], '560'); check('mc ocgt', B['ch2.mcOcgt'], '887');
  says('ch2.p2', '约为 5、60、353、414、560 和 887 元/兆瓦时');
  ok('mc = fuel/eta + vom', near(M.mcOf(P('ccgt')), 300 / 0.55 + 15, 1e-9) && near(M.mcOf(P('coalA')), 140 / 0.42 + 20, 1e-9));
  const mo = M.meritOrder({});
  check('ch2 marginal', mo.marginal, 'ccgt'); says('ch2.p3', '最后一台被用上的是联合循环燃气');
  check('ch2 P', B['ch2.P'], '556'); says('ch2.p3', '电价 556 元/兆瓦时');
  ok('ch2 price is the marginal unit\'s bid', mo.segs.some(s => s.id === 'ccgt' && near(s.bid, mo.P, 1e-9)));
  check('ch2 gas output', B['ch2.gasQ'], '5'); check('ch2 gas share', B['ch2.gasShare'], '7.7'); says('ch2.p3', '只发了 5 吉瓦，占全部发电的 7.7%');
  check('ch2 P600', B['ch2.P600'], '1,097'); check('ch2 rise', B['ch2.rise600'], '97'); says('ch2.p3', '跳到 1,097，涨了 97%');
  check('ch2 P55', B['ch2.P55'], '424'); says('ch2.p3', '仍是 424');
  ok('ch2 gas doubling leaves the D=55 price unchanged', near(M.meritOrder({ D: 55 }).P, M.meritOrder({ D: 55, gas: 600 }).P, 1e-9));
  ok('ch2 marginal at D=55 is coal', M.meritOrder({ D: 55 }).marginal === 'coalB');
  check('ch2 carbon switch B', B['ch2.swB'], '252'); check('ch2 carbon switch A', B['ch2.swA'], '465');
  says('ch2.limit', '超过约 252 元/吨'); says('ch2.limit', '超过约 465 元/吨');
  ok('ch2 at the switch price, CCGT and old coal cost the same', near(M.mcOf(P('ccgt'), { carbon: M.fuelSwitch('coalB') }), M.mcOf(P('coalB'), { carbon: M.fuelSwitch('coalB') }), 1e-9));
  ok('ch2 more VRE never raises the price', [0, 6, 12, 20, 30, 40].every((v, i, a) => i === 0 || M.meritOrder({ vre: v }).P <= M.meritOrder({ vre: a[i - 1] }).P + 1e-9));
  const shed = M.meritOrder({ D: 85 }); ok('ch2 shed branch reachable (D=85)', shed.shed > 0 && shed.P === M.CAP);
  ok('ch2 a gas price that puts units above the cap sheds instead', M.meritOrder({ D: 70, gas: 900 }).P === M.CAP);
}

/* ── ch3 uniform vs pay-as-bid ── */
{
  check('ch3 default D', slider('rnD').value, 65); check('ch3 default margin', slider('rnM').value, M.MO_DEFAULT.margin); says('ch3.model.how', '默认余量 30 元/兆瓦时');
  pin('ch3 uniform', B['ch3.uni'], '3,614', '36.14'); pin('ch3 at cost', B['ch3.cost'], '1,822', '18.22'); says('ch3.p2', '一共付 3,614 万元'); says('ch3.p2', '只有 1,822 万元');
  saysEn('ch3.p2', 'pay 36.14 million yuan in total'); saysEn('ch3.p2', 'only 18.22 million yuan');
  { const bad = Object.keys(E).filter(k => /ten thousand/i.test(E[k])); ok('en has no "ten thousand" (' + bad.join(', ') + ')', bad.length === 0); }
  const mo = M.meritOrder({});
  ok('ch3 "一半左右是租金": rent share 40–60%', mo.rentTotal / mo.uniform > 0.4 && mo.rentTotal / mo.uniform < 0.6);
  ok('ch3 uniform = cost + rent', near(mo.uniform, mo.atCost + mo.rentTotal, 1e-6));
  pin('ch3 pay-as-bid learned', B['ch3.pab'], '3,424', '34.24'); saysEn('ch3.p4', 'bill is 34.24 million yuan'); check('ch3 saving', B['ch3.save'], '5.3'); says('ch3.p4', '3,424 万元'); says('ch3.p4', '只少 5.3%');
  ok('ch3 atCost ≤ learned ≤ uniform', mo.atCost <= mo.learned + 1e-9 && mo.learned <= mo.uniform + 1e-9);
  ok('ch3 margin → 0 gives the uniform bill', near(M.meritOrder({ margin: 0 }).learned, mo.uniform, 1e-6));
  ok('ch3 smaller margin, closer to uniform', M.meritOrder({ margin: 10 }).learned > M.meritOrder({ margin: 100 }).learned);
  says('ch3.p3', '核电不会再报 60 元');
}

/* ── ch4 scarcity ── */
{
  check('ch4 default eps', slider('scE').value, -0.1); check('ch4 default short', slider('scS').value, 5); says('ch4.model.how', '默认弹性 −0.1、缺口 5%');
  check('ch4 e=-1', B['ch4.m1'], '1.05'); check('ch4 e=-0.1', B['ch4.m01'], '1.67'); check('ch4 e=-0.05', B['ch4.m005'], '2.79'); check('ch4 e=-0.02', B['ch4.m002'], '13.0');
  says('ch4.p2', '原来的 1.05 倍'); says('ch4.p2', '要涨到 1.67 倍'); says('ch4.p2', '−0.05，2.79 倍'); says('ch4.p2', '−0.02，13.0 倍');
  ok('ch4 closed form 0.95^-10', near(M.scarcity(-0.1, 0.05), Math.pow(0.95, -10), 1e-12));
  ok('ch4 constant elasticity: Δln Q / Δln P = ε', near(Math.log(0.95) / Math.log(M.scarcity(-0.05, 0.05)), -0.05, 1e-12));
}

/* ── ch5 a day ── */
{
  check('ch5 default solar', slider('dySolar').value, 40); check('ch5 default wind', slider('dyWind').value, M.DAY_DEFAULT.wind * 100);
  says('ch5.model.how', '默认光伏 40 吉瓦、风电出力 30%'); says('ch5.p1', '凌晨的 44 吉瓦升到傍晚的 70 吉瓦'); says('ch5.p1', '风电装机 20 吉瓦，按 30% 的出力');
  check('load min/max', [Math.min(...M.LOAD), Math.max(...M.LOAD)].join(), '44,70'); check('wind cap', M.VRE.wind, 20);
  check('ch5 noon0', B['ch5.noon0'], '444'); check('ch5 eve0', B['ch5.eve0'], '592'); check('ch5 avg0', B['ch5.avg0'], '464');
  says('ch5.p2', '12 点的电价是 444，19 点是 592，全天平均 464');
  check('ch5 zero hours', B['ch5.zeroH'], '5'); check('ch5 avg40', B['ch5.avg40'], '331'); check('ch5 eve40', B['ch5.eve40'], '592'); check('ch5 curt40', B['ch5.curt40'], '8.7');
  says('ch5.p2', '中午有 5 个小时电价跌到零附近，全天平均降到 331'); says('ch5.p2', '还是 592'); says('ch5.p2', '有 8.7 吉瓦时只能弃掉');
  ok('ch5 evening price does not depend on solar', [0, 20, 40, 80].every(s => near(M.day({ solar: s }).eve, M.day({ solar: 0 }).eve, 1e-9)));
  ok('ch5 average price falls with solar', [0, 20, 40, 60].every((s, i, a) => i === 0 || M.day({ solar: s }).avg < M.day({ solar: a[i - 1] }).avg));
  ok('ch5 curt branch and ok branch reachable', M.day({ solar: 0 }).curtail === 0 && M.day({ solar: 40 }).curtail > 0.05);
}

/* ── ch6 negative prices ── */
{
  check('ch6 defaults', [slider('ngSolar').value, slider('ngSub').value, slider('ngMust').value].join(), '50,0,10'); says('ch6.model.how', '默认光伏 50 吉瓦、补贴为零、煤电最小出力 10 吉瓦');
  check('ch6 must-run default', M.DAY_DEFAULT.mustRun, 10); says('ch6.p2', '核电愿意在 −50 元/兆瓦时以上'); says('ch6.p2', '在 −100 元以上也不停');
  check('ch6 bids', [M.DAY_DEFAULT.nucBid, M.DAY_DEFAULT.restart].join(), '50,100');
  check('ch6 min0', B['ch6.min0'], '0'); check('ch6 curt0', B['ch6.curt0'], '55.5'); says('ch6.p3', '停在 0 元，一天弃掉 55.5 吉瓦时');
  check('ch6 h50', B['ch6.h50'], '7'); check('ch6 min50', B['ch6.min50'], '−50'); says('ch6.p3', '有 7 个小时是负电价，最低 −50 元/兆瓦时');
  check('ch6 min150', B['ch6.min150'], '−100'); check('ch6 curt150', B['ch6.curt150'], '0.0'); says('ch6.p3', '跌到 −100 元'); says('ch6.p3', '弃光降到 0.0 吉瓦时');
  check('ch6 curt mr0', B['ch6.curtMr0'], '8.1'); check('ch6 curt mr20', B['ch6.curtMr20'], '129.9'); says('ch6.p4', '从 55.5 降到 8.1 吉瓦时'); says('ch6.p4', '弃掉 129.9 吉瓦时');
  ok('ch6 without subsidy the price never goes below zero', [20, 50, 80].every(s => M.day({ solar: s }).minPrice >= 0));
  ok('ch6 with subsidy S below the restart cost, the floor is −S or the nuclear bid', near(M.day({ solar: 50, subsidy: 30 }).minPrice, -30, 1e-9));
  ok('ch6 the floor never goes below the cheapest stop cost when subsidy is large', near(M.day({ solar: 50, subsidy: 200 }).minPrice, -100, 1e-9));
}

/* ── ch7 storage ── */
{
  check('ch7 default P', slider('stP').value, 10); check('ch7 default H', slider('stH').value, M.DAY_DEFAULT.storH); check('ch7 eta', M.DAY_DEFAULT.eta, 0.85);
  says('ch7.model.how', '默认光伏 40 吉瓦、2 小时电池、往返效率 85%');
  check('ch7 p05', B['ch7.p05'], '412'); check('ch7 p10', B['ch7.p10'], '382'); check('ch7 p20', B['ch7.p20'], '36'); check('ch7 p30', B['ch7.p30'], '12');
  says('ch7.p3', '平均每千瓦一年能赚 412 元'); says('ch7.p3', '降到 382 元'); says('ch7.p3', '只剩 36 元'); says('ch7.p3', '30 吉瓦，12 元');
  check('ch7 s0', B['ch7.s0'], '592'); check('ch7 s30', B['ch7.s30'], '85'); check('ch7 s20', B['ch7.s20'], '109'); says('ch7.p3', '从 592 元/兆瓦时收窄到 85');
  const sw = M.storageSweep({ solar: 40 }, [0.5, 10, 20, 30]);
  ok('ch7 profit per kW falls as storage grows', sw.every((s, i) => i === 0 || s.perKWyr < sw[i - 1].perKWyr));
  ok('ch7 spread narrows', sw.every((s, i) => i === 0 || s.spread <= sw[i - 1].spread + 1e-9));
  ok('ch7 marginal gain of the last step falls toward zero', sw[3].lastGain < 0.05 * sw[0].lastGain);
  ok('ch7 at 30 GW the residual spread ≈ efficiency loss: p_eve·η ≈ p_noon within 5%', Math.abs(sw[3].eve * 0.85 - sw[3].noon) / sw[3].noon < 0.05);
  // Reviewer 2026-12-02: on the slider's own grid (0.5..30 step 0.5) the per-kW curve never rises by more than 2% from one
  // slider step to the next (dq quantisation), falls slowly at first and collapses in the teens, as ch7.p4 says.
  const grid = []; for (let p = 0.5; p <= 30 + 1e-9; p += 0.5) grid.push(+p.toFixed(1));
  const gs = M.storageSweep({ solar: 40 }, grid), at = P => gs.find(s => s.P === P).perKWyr;
  ok('ch7 per-kW revenue is non-increasing on the slider grid (2% tolerance)', gs.every((s, i) => i === 0 || s.perKWyr <= gs[i - 1].perKWyr * 1.02));
  ok('ch7 slow at first: 10 GW keeps > 85% of the first 0.5 GW', at(10) > 0.85 * at(0.5));
  ok('ch7 cliff in the teens: 20 GW keeps < 15% of 10 GW', at(20) < 0.15 * at(10));
  says('ch7.p4', '到十几吉瓦时一下子塌下去'); says('ch11.d2', '从第一批 0.5 吉瓦时的 412 元降到 20 吉瓦时的 36 元'); says('ch11.d2', '从 592 收窄到 109');
  const d10 = M.day({ solar: 40, storP: 10 });
  ok('ch7 energy limit respected (discharge ≤ P·H)', d10.st.out <= 10 * 2 + 1e-9);
  ok('ch7 power limit respected every hour', d10.st.ch.every(q => q <= 10 + 1e-9) && d10.st.dis.every(q => q <= 10 + 1e-9));
  ok('ch7 energy balance: discharged = η × charged', near(M.sum(d10.st.dis), 0.85 * M.sum(d10.st.ch), 1e-6));
  ok('ch7 zero branch reachable at 30 GW, ok branch at 10 GW', M.day({ solar: 40, storP: 30 }).spread * 0.85 < 120 && d10.spread * 0.85 >= 120);
}

/* ── ch8 missing money ── */
{
  check('ch8 defaults', [slider('mmCap').value, slider('mmH').value, slider('mmF').value].join(), [M.MM_DEFAULT.cap, M.MM_DEFAULT.H, M.MM_DEFAULT.F].join());
  says('ch8.model.how', '默认价格上限 1,500 元/兆瓦时、一年 50 个稀缺小时、调峰机组固定成本 500 元/千瓦·年');
  check('ch8 mc', B['ch8.mc'], '887'); check('ch8 margin', B['ch8.margin'], '30.6'); check('ch8 gap', B['ch8.gap'], '469');
  check('ch8 capStar', B['ch8.capStar'], '10,887'); check('ch8 hStar', B['ch8.hStar'], '816');
  says('ch8.p3', '边际成本是 887 元/兆瓦时'); says('ch8.p3', '只能挣 30.6 元/千瓦·年'); says('ch8.p3', '差 469 元'); says('ch8.p3', '上限得是 10,887 元/兆瓦时'); says('ch8.p3', '要有 816 个小时');
  const r = M.missingMoney({}), rs = M.missingMoney({ cap: r.capStar });
  ok('ch8 at cap* the peaker exactly breaks even', near(rs.margin, 500, 1e-9));
  ok('ch8 at h* the peaker exactly breaks even', near(M.missingMoney({ H: r.hStar }).margin, 500, 1e-9));
  ok('ch8 "平时电价的二十倍上下": cap* / no-solar day average in 15–30', r.capStar / M.day({ solar: 0 }).avg > 15 && r.capStar / M.day({ solar: 0 }).avg < 30);
  ok('ch8 ok branch reachable (cap 20,000)', M.missingMoney({ cap: 20000 }).built); ok('ch8 gap branch by default', !r.built);
  check('ch11 h10k', B['ch11.h10k'], '55'); says('ch11.d1', '只要 55 个小时'); says('ch11.d1', '要 816 个稀缺小时');
}

/* ── ch9 two nodes ── */
{
  check('ch9 defaults', [slider('nwT').value, slider('nwW').value].join(), [M.NET_DEFAULT.T, M.NET_DEFAULT.W].join());
  says('ch9.model.how', '北方用电 10 吉瓦，有风电和 20 吉瓦煤电（成本 340）'); says('ch9.model.how', '南方用电 40 吉瓦，只有燃气（成本 560）');
  check('ch9 pN', B['ch9.pN'], '340'); check('ch9 pS', B['ch9.pS'], '560'); pin('ch9 rent', B['ch9.rent'], '220', '2.2'); pin('ch9 redispatch', B['ch9.redis'], '330', '3.3');
  saysEn('ch9.p2', 'congestion rent of 2.2 million yuan per hour'); saysEn('ch9.p2', 'spends 3.3 million yuan more an hour');
  says('ch9.p2', '煤电的 340 元'); says('ch9.p2', '燃气的 560 元'); says('ch9.p2', '220 万元的阻塞租金'); says('ch9.p2', '多花 330 万元');
  check('ch9 curt W30', B['ch9.curtW30'], '10'); check('ch9 pN W30', B['ch9.pNW30'], '0'); check('ch9 T30', B['ch9.pT30'], '560');
  says('ch9.p2', '弃掉 10 吉瓦，北方电价跌到 0'); says('ch9.p2', '两边都是 560 元');
  const r = M.twoNode({});
  ok('ch9 rent = (pS − pN) × T', near(r.rent, (r.pS - r.pN) * 10, 1e-9));
  ok('ch9 supply = demand at both nodes', near(r.gN - r.flow, M.NET_DEFAULT.dN, 1e-9) && near(r.gS + r.flow, M.NET_DEFAULT.dS, 1e-9));
  ok('ch9 wider line never raises total cost', [5, 10, 20, 30].every((T, i, a) => i === 0 || M.twoNode({ T }).cost <= M.twoNode({ T: a[i - 1] }).cost + 1e-9));
  ok('ch9 all three branches reachable', !M.twoNode({ T: 30 }).binding && M.twoNode({}).binding && M.twoNode({}).curtail === 0 && M.twoNode({ W: 30 }).curtail > 0);
}

/* ── ch10 LCOE and capture ── */
{
  check('ch10 defaults', [slider('lcR').value, slider('lcCapex').value, slider('lcSolar').value].join(), '6,3000,30');
  says('ch10.model.how', '默认 6% 折现率、每千瓦投资 3,000 元、光伏 30 吉瓦');
  says('ch10.p2', '每千瓦投资 3,000 元，每年运维 45 元，每千瓦一年发 1,300 度，寿命 25 年');
  check('LCOE defaults', [M.LCOE_DEFAULT.capex, M.LCOE_DEFAULT.om, M.LCOE_DEFAULT.hours, M.LCOE_DEFAULT.life, M.LCOE_DEFAULT.r].join(), '3000,45,1300,25,6');
  check('ch10 L6', B['ch10.L6'], '215'); check('ch10 L3', B['ch10.L3'], '167'); check('ch10 L10', B['ch10.L10'], '289');
  says('ch10.p2', 'LCOE 是 215 元/兆瓦时'); says('ch10.p2', '3% 时是 167，10% 时是 289');
  const A = r => (1 - Math.pow(1 + r, -25)) / r;
  ok('ch10 LCOE = (capex + om·A)/(MWh·A) closed form', near(M.lcoe({}), (3000 + 45 * A(0.06)) / (1.3 * A(0.06)), 1e-9));
  check('ch10 shares', [B['ch10.sh20'], B['ch10.sh30'], B['ch10.sh40']].join(), '12,18,24');
  check('ch10 capture', [B['ch10.c20'], B['ch10.c30'], B['ch10.c40']].join(), '383,314,159');
  check('ch10 value factor', [B['ch10.v20'], B['ch10.v30'], B['ch10.v40']].join(), '0.91,0.80,0.48');
  says('ch10.p4', '20 吉瓦（电量占全天用电的 12%）时，捕获价格是 383 元/兆瓦时，价值系数 0.91'); says('ch10.p4', '30 吉瓦（18%）时是 314，价值系数 0.80');
  says('ch10.p4', '40 吉瓦（24%）时跌到 159，价值系数 0.48，已经低于 215 的度电成本');
  const cs = M.captureSweep([10, 20, 30, 40, 50, 60, 80]);
  ok('ch10 capture price falls as solar\'s own share grows', cs.every((x, i) => i === 0 || x.capture < cs[i - 1].capture));
  ok('ch10 value factor falls too', cs.every((x, i) => i === 0 || x.vf < cs[i - 1].vf));
  ok('ch10 above and below branches reachable', M.day({ solar: 20 }).capture > M.lcoe({}) && M.day({ solar: 40 }).capture < M.lcoe({}));
}

/* ── frontier facts quoted in the prose (sources in BRIEF.md) ── */
{
  says('ch11.e1', '2023 年 301 个'); says('ch11.e1', '2024 年 457 个，2025 年 573 个'); ok('573 of 8,760 ≈ 6.5%', f(573 / 8760 * 100, 1) === '6.5'); says('ch11.e1', '约占全年的 6.5%');
  says('ch11.e2', '−500 欧元/兆瓦时'); says('ch11.e2', '+4,000 欧元/兆瓦时');
  says('ch11.e3', '每兆瓦时 5,000 美元');
  says('ch11.e4', '每年每千瓦 330 元'); says('ch11.e4', '30% 左右'); says('ch11.e4', '不低于 50%');
  says('ch11.e5', '发改价格〔2025〕136 号'); says('ch11.e5', '2025 年 6 月 1 日');
  says('ch11.e6', '2025 年底前基本实现电力现货市场全覆盖');
  says('ch11.e8', '21,112 兆瓦'); says('ch11.e8', '1.36 亿千瓦');
  says('ch11.e9', '333.44 美元'); says('ch11.e9', '6,623 兆瓦'); says('ch11.e9', '每兆瓦·天 325 美元'); says('ch11.e9', '约 6,800 兆瓦');
  says('ch11.e9', '据转述'); says('ch11.e7', '据转述'); says('ch11.e7', '7 月 16 日生效');
  says('ch11.e3', '2,000 美元的低上限'); says('ch11.e6', '七个省区的现货市场已转入正式运行');
  says('ch11.c1', '约 415 太瓦时'); says('ch11.c1', '约 945 太瓦时'); says('ch11.c1', '485 太瓦时、2030 年约 950 太瓦时');
}

/* ── markup hygiene ── */
ok('no CJK left in index.html after unprefill (except the toggle)', !/[一-鿿]/.test(html.replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/>中</g, '><')));
const appSrc = fs.readFileSync(path.join(dir, 'app.js'), 'utf8'), modSrc = fs.readFileSync(path.join(dir, 'models.js'), 'utf8');
ok('no CJK in app.js', !/[一-鿿]/.test(appSrc)); ok('no CJK in models.js', !/[一-鿿]/.test(modSrc));
const figs = fs.readdirSync(path.join(dir, 'figures')).filter(x => x.startsWith('dg-'));
ok(`at least 6 diagrams (${figs.length})`, figs.length >= 6);
const pj = JSON.parse(fs.readFileSync(path.join(dir, 'page.json'), 'utf8'));
ok('page.json status live', pj.status === 'live');
for (const k of Object.keys(B)) { n++; const zv = typeof B[k] === 'object' ? B[k].zh : B[k]; const used = Object.values(Z).some(v => typeof v === 'string' && v.includes(zv)); if (!used) { fails++; console.error('FAIL binding value not found in prose ' + k); } }

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
