'use strict';
// Pins the page's models against closed forms and hand derivations, and every prose number ({=…} binding) against an
// independent recomputation. Also: copy parity, no Chinese in index.html outside pre-fill, keys app.js uses exist.
// Run: node economics/markets/why-housing-costs-so-much/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (k, want) => { const v = B[k]; const s = typeof v === 'object' ? JSON.stringify(v) : v; ok(`binding ${k}`, s === (typeof want === 'object' ? JSON.stringify(want) : want), `got ${s}, expected ${typeof want === 'object' ? JSON.stringify(want) : want}`); };

/* ch1: monocentric city, by hand. edge = sqrt(N / (π θ D)); land(0) = A + t·edge / i; average uses edge / 3 */
{
  const edge = Math.sqrt(4e6 / (Math.PI * 0.3 * 1e4));
  const landC = 5 + 2000 * edge / 0.04 / 1e4, pc = 50 + landC, pa = 50 + 5 + 2000 * edge / 3 / 0.04 / 1e4;
  const r = M.city({});
  near('ch1 edge', r.edge, edge, 1e-9); near('ch1 centre price', r.pc, pc, 1e-9); near('ch1 average price', r.pa, pa, 1e-9);
  // the disc average of (edge − x) with households spread evenly: ∫0^R (R − x) 2πx dx / (πR²) = R/3
  let s = 0, w = 0; for (let k = 0; k < 20000; k++) { const x = (k + 0.5) / 20000 * edge; s += (edge - x) * x; w += x; }
  near('ch1 disc mean of (edge − x) is edge/3', s / w, edge / 3, 1e-4);
  near('ch1 land at the edge is farm land', r.land(r.edge), 5, 1e-9);
  ok('ch1 halving density raises edge by √2', Math.abs(M.city({ D: 5000 }).edge / edge - Math.SQRT2) < 1e-9);
  eq('ch1.edge', '20.6'); eq('ch1.rent', '41,200'); eq('ch1.pc', { zh: '158', en: '1.58' }); eq('ch1.pa', { zh: '89', en: '0.89' });
  eq('ch1.rc', (pc / 20).toFixed(1)); eq('ch1.ra', (pa / 20).toFixed(1)); eq('ch1.shc', String(Math.round(landC / pc * 100)));
  const e50 = Math.sqrt(5e5 / (Math.PI * 3000)), e1000 = Math.sqrt(1e7 / (Math.PI * 3000)), e5k = Math.sqrt(4e6 / (Math.PI * 1500));
  eq('ch1.edge50', e50.toFixed(1)); eq('ch1.rc50', ((55 + 2000 * e50 / 400) / 20).toFixed(1));
  eq('ch1.pc1000', { zh: String(Math.round(55 + 2000 * e1000 / 400)), en: (Math.round(55 + 2000 * e1000 / 400) / 100).toFixed(2) });
  eq('ch1.rc1000', ((55 + 2000 * e1000 / 400) / 20).toFixed(1)); eq('ch1.edge5k', e5k.toFixed(1)); eq('ch1.rc5k', ((55 + 2000 * e5k / 400) / 20).toFixed(1));
}

/* ch2: constant elasticities with a kink */
{
  for (const es of [4, 0.4, 1.3]) {
    const r = M.shock(0.3, es), p = Math.pow(1.3, 1 / (0.7 + es));
    near(`ch2 price es=${es}`, r.p, p, 1e-12);
    near(`ch2 market clears es=${es}`, 1.3 * Math.pow(r.p, -0.7), Math.pow(r.p, es), 1e-12);
  }
  const d = M.shock(-0.2, 4);
  near('ch2 downward shock: quantity unchanged', d.q, 1, 1e-12); near('ch2 downward shock independent of es', d.p, M.shock(-0.2, 0.4).p, 1e-15);
  ok('ch2 tighter supply → bigger price rise', M.shock(0.3, 0.4).dp > M.shock(0.3, 4).dp);
  eq('ch2.lp', ((Math.pow(1.3, 1 / 4.7) - 1) * 100).toFixed(1)); eq('ch2.tp', ((Math.pow(1.3, 1 / 1.1) - 1) * 100).toFixed(1));
  eq('ch2.lq', String(Math.round((1.3 * Math.pow(1.3, -0.7 / 4.7) - 1) * 100))); eq('ch2.tq', String(Math.round((1.3 * Math.pow(1.3, -0.7 / 1.1) - 1) * 100)));
  eq('ch2.lb', String(Math.round((1.3 * Math.pow(1.3, -0.7 / 4.7) - 1) / 0.3 * 100))); eq('ch2.tb', String(Math.round((1.3 * Math.pow(1.3, -0.7 / 1.1) - 1) / 0.3 * 100)));
  eq('ch2.down', ((1 - Math.pow(0.8, 1 / 0.7)) * 100).toFixed(1));
}

/* ch3: user cost */
{
  eq('ch3.u', '6.0'); eq('ch3.pr', '16.7'); eq('ch3.y', '2.0'); eq('ch3.gneed', '6.0'); eq('ch3.l1', '20'); eq('ch3.l1low', '33');
  const r = M.userCost({ obs: 25 }); near('ch3 obs = 1/u needs exactly g', M.userCost({ obs: 1 / 0.06 }).gNeed, 0.02, 1e-12);
  ok('ch3 lower yield needs higher growth', M.userCost({ obs: 50 }).gNeed > r.gNeed);
  ok('ch3 u ≤ 0 → infinite ratio', M.userCost({ g: 0.09 }).pr === Infinity);
}

/* ch4: annuity and the two limits */
{
  const ann = (r, T) => { const i = r / 12; let s = 0; for (let k = 1; k <= 12 * T; k++) s += Math.pow(1 + i, -k); return s; };
  for (const r of [0.02, 0.04, 0.07]) near(`ch4 annuity factor r=${r}`, M.annuityMonths(r, 30), ann(r, 30), 1e-8);
  const pay = r => 2 + 0.3 / 12 * ann(r, 30);
  eq('ch4.pay4', pay(0.04).toFixed(2)); eq('ch4.down4', (2 / 0.3).toFixed(2)); eq('ch4.pay7', pay(0.07).toFixed(2)); eq('ch4.pay2', pay(0.02).toFixed(2));
  eq('ch4.ltv85', Math.min(pay(0.04), 2 / 0.15).toFixed(2));
  ok('ch4 default binds on the down payment', M.afford({}).bind === 'down'); ok('ch4 7% binds on the payment', M.afford({ r: 0.07 }).bind === 'pay');
  eq('ch4.share', String(Math.round(0.7 * 10 * 12 / ann(0.04, 30) * 100))); eq('ch4.dy', '3'); eq('ch4.share7', String(Math.round(0.7 * 10 * 12 / ann(0.07, 30) * 100)));
  // a loan of loanMax with payment phi/12 per month really costs phi of income
  const a = M.afford({}); near('ch4 loanMax pays phi', a.loanMax / M.annuityMonths(0.04, 30) * 12, 0.3, 1e-12);
}

/* ch5: stock-flow by hand */
{
  const rows = []; let stock = null;
  for (let t = 0; t <= 40; t++) {
    const want = 100 * Math.pow(0.998, t) * (0.75 - 0.2 * Math.exp(-0.06 * t)) * (40 - 12 * Math.exp(-0.06 * t));
    if (stock == null) { stock = want; rows.push(null); continue; }
    const grow = Math.max(0, want - stock), repl = 0.015 * stock; stock += grow; rows.push({ grow, repl, build: grow + repl });
  }
  eq('ch5.r20', String(Math.round(rows[20].build / rows[1].build * 100))); eq('ch5.r40', String(Math.round(rows[40].build / rows[1].build * 100)));
  eq('ch5.repl20', String(Math.round(rows[20].repl / rows[20].build * 100)));
  const r = M.need({}); near('ch5 starting need = 100 × 0.55 × 28', r.rows[0].want, 1540, 1e-9);
  ok('ch5 faster population fall → less building at year 20', M.need({ n: -0.01 }).ratio20 < r.ratio20);
  ok('ch5 r20n binding', B['ch5.r20n'] === String(Math.round(M.need({ n: -0.01 }).ratio20 * 100)));
}

/* ch6: the loop, closed form for the peak: s (1 − m^H) / (1 − m) */
{
  for (const [ltv, th] of [[0.7, 0.8], [0.9, 0.8], [0.5, 0.5]]) {
    const m = ltv * th, r = M.loop({ ltv, theta: th });
    near(`ch6 peak closed form ltv=${ltv}`, r.peak, 0.1 * (1 - Math.pow(m, 5)) / (1 - m), 1e-12);
    near(`ch6 decay after the shock ltv=${ltv}`, r.end, r.peak * Math.pow(m, 10), 1e-12);
  }
  const r = M.loop({}), r9 = M.loop({ ltv: 0.9 });
  eq('ch6.m', '0.56'); eq('ch6.mult', (1 / 0.44).toFixed(2)); eq('ch6.peak', (r.peak * 100).toFixed(1));
  eq('ch6.keep', String(Math.round(((1 + r.end) - 0.7 * (1 + r.peak)) / (0.3 * (1 + r.peak)) * 100)));
  eq('ch6.m90', '0.72'); eq('ch6.mult90', (1 / 0.28).toFixed(2)); eq('ch6.peak90', (r9.peak * 100).toFixed(1));
  ok('ch6 LTV 90% ends in negative equity', r9.equity < 0); ok('ch6 LTV 70% keeps some equity', r.equity > 0);
}

/* ch7: readings put into the models */
{
  const u0 = 0.0623 + 0.005 + 0.02 + 0.015 - 0.02, u1 = 0.0721 + 0.04 - 0.02 - 0.0000;
  near('ch7 u1 by hand', M.userCost({ r: 0.0721 }).u, 0.0721 + 0.005 + 0.02 + 0.015 - 0.02, 1e-12); void u1;
  eq('ch7.u0', (u0 * 100).toFixed(2)); eq('ch7.u1', '9.21'); eq('ch7.pr0', (1 / u0).toFixed(1)); eq('ch7.pr1', (1 / 0.0921).toFixed(1));
  eq('ch7.prd', ((1 - u0 / 0.0921) * 100).toFixed(1));
  const ann3 = M.annuityMonths(0.03, 30), pay3 = S => S + 0.3 / 12 * ann3;
  eq('ch7.s1a', Math.min(pay3(1), 1 / 0.25).toFixed(2)); eq('ch7.s1b', Math.min(pay3(1), 1 / 0.15).toFixed(2)); eq('ch7.s2', Math.min(pay3(2), 2 / 0.15).toFixed(2));
  ok('ch7 two-year saver: 25% → 15% leaves the cap unchanged', M.afford({ r: 0.03, ltv: 0.75, S: 2 }).max === M.afford({ r: 0.03, ltv: 0.85, S: 2 }).max);
  eq('ch7.cs', String(Math.round((336.74 / 212.43 - 1) * 100))); eq('ch7.land', String(Math.round((1 - 41518 / 87051) * 100)));
}

/* per-language money and quantity bindings: zh in 万 / 亿, en in yuan / million / billion */
{
  eq('ch1.N', { zh: '400', en: '4' }); eq('ch1.N50', { zh: '50', en: '0.5' }); eq('ch1.N1000', { zh: '1,000', en: '10' }); eq('ch1.D', { zh: '1', en: '10,000' });
  eq('ch1.C', { zh: '50', en: '500,000' }); eq('ch1.A', { zh: '5', en: '50,000' }); eq('ch1.y', { zh: '20', en: '200,000' });
  const c20 = M.city({ N: 1000e4, D: 5000, t: 3000 }); eq('ch1.rc20', c20.ratioC.toFixed(1)); eq('ch1.ra20', c20.ratioAvg.toFixed(1));
  ok('ch1 the opening "twenty times" is reached', Math.abs(c20.ratioC - 20) < 0.5, c20.ratioC);
  eq('ch3.rent', { zh: '5', en: '50,000' }); eq('ch3.price', { zh: '100', en: '1,000,000' });
  eq('ch6.price', { zh: '100', en: '1,000,000' }); eq('ch6.debt', { zh: '70', en: '700,000' }); eq('ch6.eq0', { zh: '30', en: '300,000' });
  eq('ch6.eq1', { zh: '10', en: '100,000' }); eq('ch6.lost', '67');
  eq('ch7.inv25', { zh: '82,788', en: '8,279' }); eq('ch7.area25', { zh: '88,101', en: '881' }); eq('ch7.val25', { zh: '83,937', en: '8,394' });
  eq('ch7.inv26', { zh: '57,215', en: '5,722' }); eq('ch7.area26', { zh: '61,358', en: '614' });
  eq('ch7.land21', { zh: '87,051', en: '8,705' }); eq('ch7.land24', { zh: '48,699', en: '4,870' }); eq('ch7.land25', { zh: '41,518', en: '4,152' });
  eq('ch7.hh', { zh: '5,000', en: '50' });
  // dg-usercost labels hard-code the ch3 defaults
  const C3 = M.CH3; ok('dg-usercost labels match CH3 defaults', C3.r === 0.04 && C3.tax === 0.005 && C3.keep === 0.02 && C3.risk === 0.015 && C3.g === 0.02 && Math.abs(M.userCost({}).u - 0.06) < 1e-12);
}

/* every binding is pinned above */
{
  const pinned = new Set(); const src = fs.readFileSync(__filename, 'utf8');
  for (const m of src.matchAll(/eq\('([\w.]+)'/g)) pinned.add(m[1]);
  pinned.add('ch5.r20n');
  const unpinned = Object.keys(B).filter(k => !pinned.has(k));
  ok('every binding is pinned', unpinned.length === 0, unpinned.join());
}

/* copy and markup */
{
  const zk = Object.keys(Z), ek = Object.keys(E);
  ok('zh and en copy have the same keys', zk.length === ek.length && zk.every(k => k in E), zk.filter(k => !(k in E)).concat(ek.filter(k => !(k in Z))).slice(0, 5).join());
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), models = fs.readFileSync(path.join(DIR, 'models.js'), 'utf8');
  ok('no Chinese in app.js or models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(models));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status live (registered)', pj.status === 'live');
  for (const [pre, ks] of Object.entries(pj.dynamicKeys)) for (const k of ks) ok(`dynamic key ${pre}.${k}`, Z[`${pre}.${k}`] != null);
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && html.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most 9 concepts', reg.concepts.length <= 9);
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
