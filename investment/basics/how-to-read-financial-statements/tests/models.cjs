'use strict';
// Proves that the three statements reconcile exactly in every state the page's controls can reach (ranges are read
// from figures/*.html, so the test and the page cannot drift), recomputes the results by routes that do not use the
// ledger, pins every {=...} prose number, and checks copy parity and REGISTRY.json.
// Run: node investment/basics/how-to-read-financial-statements/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const is = (name, got, want) => ok(name, got === want, `got ${got}, expected ${want}`);
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want}`);

/* every value a range control can take, from its own markup */
const values = (ch, id) => {
  const html = fs.readFileSync(path.join(DIR, `figures/ch${ch}-model.html`), 'utf8');
  const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`));
  const [lo, hi, st] = m.slice(1, 4).map(Number), out = [];
  for (let i = 0; lo + i * st <= hi + 1e-9; i++) out.push(Number((lo + i * st).toFixed(6)));
  out.def = Number(m[4]); return out;
};

/* The identities, added up here from the reported lines rather than taken from the model's own residuals.
   Integers only and ===, so there is no tolerance. Returns the name of the first one that fails. */
const LINES = ['cash', 'ar', 'inv', 'ppe', 'other', 'ap', 'cl', 'debt', 'cap', 'tre', 'reEnd', 'rev', 'cogs', 'opex', 'sbc', 'dep', 'int', 'inc', 'tax', 'ni', 'cfo', 'cfi', 'cff'];
function broken(r) {
  for (const l of LINES) if (!Number.isInteger(r[l])) return 'not whole: ' + l;
  const left = r.cash + r.ar + r.inv + r.ppe + r.other, right = r.ap + r.cl + r.debt + r.cap + r.tre + r.reEnd;
  if (left !== right) return 'assets = liabilities + equity';
  if (left !== r.assets || right !== r.liabs + r.equity) return 'totals';
  if (r.rev + r.inc - r.cogs - r.opex - r.sbc - r.dep - r.int - r.tax !== r.ni) return 'income statement adds up';
  if (r.cash - r.cash0 !== r.cfo + r.cfi + r.cff) return 'change in cash = three sections';
  if (r.cfo !== r.ni + r.dep + r.sbc - r.dAr - r.dInv + r.dAp + r.dCl) return 'direct = indirect operating cash flow';
  if (!Number.isInteger(r.re0) || r.reEnd !== r.re0 + r.ni - r.div) return 'retained earnings = opening + net income - dividends';
  if (!M.reconciles(r)) return 'the page would show a failed check';
  return null;
}
// consecutive periods: this year must open exactly where last year closed
const chained = rows => { for (let i = 1; i < rows.length; i++) { const a = rows[i - 1], b = rows[i]; if (b.cash0 !== a.cash || b.ar - b.dAr !== a.ar || b.inv - b.dInv !== a.inv || b.ap - b.dAp !== a.ap || b.cl - b.dCl !== a.cl || b.re0 !== a.reEnd) return 'year ' + (i + 1) + ' does not open where the last closed'; } return null; };
function sweep(name, gen) {
  let states = 0, reports = 0, bad = null;
  for (const [tag, rows, extra] of gen) { states++; for (const r of rows) { reports++; if (!bad) { const b = broken(r); if (b) bad = `${tag}: ${b}`; } } if (!bad && extra) bad = `${tag}: ${extra}`; if (bad) break; }
  ok(`${name}: exact in every state`, !bad, bad);
  console.log(`  ${name}: ${states} control states, ${reports} statement sets, all exact`);
}

/* the checks can fail: an unbalanced opening, a fractional posting, an unlabelled cash movement */
{
  const L = new M.Ledger({ cash: 100, cap: 99 });
  ok('an unbalanced ledger is caught', broken(L.report()) === 'assets = liabilities + equity' && !M.reconciles(L.report()));
  const bad = (f) => { try { f(); return false; } catch (e) { return true; } };
  ok('a fractional posting is refused', bad(() => new M.Ledger({}).post('ar', 'rev', 0.5)));
  ok('cash without a kind of cash flow is refused', bad(() => new M.Ledger({}).post('cash', 'rev', 5)));
  is('fmt minus', M.fmt(-0.001, 1), '0.0'); is('fmt thousands', M.fmt(12345.6, 1), '12,345.6');
}

/* ch1: every step, credit share and supplier share */
{
  const st = values(1, 'c1Step'), cr = values(1, 'c1Credit'), su = values(1, 'c1Supplier');
  sweep('ch1 shop', (function* () { for (const steps of st) for (const credit of cr) for (const supplier of su) { const R = M.shop({ steps, credit, supplier }); yield [`${steps}/${credit}/${supplier}`, R.path, R.path.length !== steps + 1 ? 'path length' : steps === 10 && R.end.ni !== 450 ? 'net income moved with credit terms' : null]; } })());
  is('ch1 slider defaults are the model defaults', [st.def, cr.def, su.def].join(), [M.SHOP.steps, M.SHOP.credit, M.SHOP.supplier].join());
  const r = M.shop().end, want = { cash: 390, ar: 1400, inv: 400, ppe: 960, ap: 600, debt: 1000, cap: 1100, reEnd: 450, rev: 3000, cogs: 1100, opex: 1000, dep: 240, int: 60, tax: 150, ni: 450, cfo: -510, cfi: -1200, cff: 2100 };
  for (const [k, v] of Object.entries(want)) is(`ch1 default ${k} by hand`, r[k], v);
  is('ch1 at 80% credit runs out at transaction 7', M.shop({ credit: 80 }).broke, 7);
  is('ch1 profit is positive when it does', M.shop({ credit: 80 }).path[7].ni > 0, true);
  const c = M.shop({ cap: 200 }).end;
  is('ch9 recording 20 as an asset still reconciles', broken(c), null);
  is('ch9 total cash unchanged', c.cash, r.cash); is('ch9 pre-tax +16', c.pretax - r.pretax, 160); is('ch9 operating +20', c.cfo - r.cfo, 200); is('ch9 investing -20', c.cfi - r.cfi, -200);
}

/* ch5: every recognition method, life and year */
{
  const lives = values(5, 'c5Life'), years = values(5, 'c5Year'), cash = M.accrual().rows.map(r => r.cash).join();
  sweep('ch5 accrual', (function* () { for (const rec of ['spread', 'up', 'end']) for (const life of lives) for (const year of years) { const R = M.accrual({ rec, life, year }); yield [`${rec}/${life}/${year}`, R.rows, chained(R.rows) || (R.rows.map(r => r.cash).join() !== cash ? 'cash moved' : R.total !== 1200 || R.totalCash !== 1200 ? 'lifetime total' : R.rows[9].cl || R.rows[9].ppe ? 'something left at the end' : R.at !== R.rows[year - 1] ? 'year' : null)]; } })());
  is('ch5 default', lives.def, M.ACC.life);
  let lo = Infinity, hi = -Infinity; for (const rec of ['spread', 'up', 'end']) for (const life of lives) for (const r of M.accrual({ rec, life }).rows) { lo = Math.min(lo, r.ni); hi = Math.max(hi, r.ni); }
  ok('ch5 every bar fits the chart (-108 to 112)', lo >= -1080 && hi <= 1120, `${lo} ${hi}`);
}

/* ch6: every growth rate and every combination of days */
{
  const g = values(6, 'c6G'), dso = values(6, 'c6Dso'), dio = values(6, 'c6Dio'), dpo = values(6, 'c6Dpo');
  sweep('ch6 growth', (function* () { for (const a of g) for (const b of dso) for (const c of dio) for (const d of dpo) { const R = M.growth({ g: a, dso: b, dio: c, dpo: d }); yield [`${a}/${b}/${c}/${d}`, R.rows, chained(R.rows)]; } })());
  is('ch6 defaults', [g.def, dso.def, dio.def, dpo.def].join(), [M.GRO.g, M.GRO.dso, M.GRO.dio, M.GRO.dpo].join());
  const G = M.growth(); near('ch6 self-funded growth = 7.5 / 45', G.gStar, 1 / 6, 1e-12);
  // at g* the first year's cash change is zero, up to whole-unit rounding of a handful of postings
  near('ch6 cash is flat at g*', M.growth({ g: 100 / 6 }).rows[0].dcash, 0, 4);
  ok('ch6 cash rises below g* and falls above it', M.growth({ g: 16 }).rows.every(r => r.dcash > 0) && M.growth({ g: 18 }).rows.every(r => r.dcash < 0));
  ok('ch6 at zero growth cash rises by net income', M.growth({ g: 0 }).rows.every(r => r.dcash === r.ni));
  is('ch6 default runs out in year 2', G.broke, 2); ok('ch6 while profit grows every year', G.rows.every((r, i) => !i || r.ni > G.rows[i - 1].ni));
  const W = M.growth({ dso: 5, dio: 20, dpo: 60 }); ok('ch6 supermarket cash rises at 40%', W.ccc === -35 && W.rows.every(r => r.dcash > 0)); ok('ch6 supermarket limit reads over 100%', W.gStar > 1);
}

/* ch7: every combination; the product must be ROE and debt must help exactly when assets earn more than interest */
{
  const mg = values(7, 'c7Margin'), tu = values(7, 'c7Turn'), lv = values(7, 'c7Lev'), rt = values(7, 'c7Rate'), ht = values(7, 'c7Hit');
  let prod = 0, curve = 0, sign = 0;
  sweep('ch7 dupont', (function* () {
    for (const margin of mg) for (const turn of tu) for (const lev of lv) for (const rate of rt) for (const hit of ht) {
      const R = M.dupont({ margin, turn, lev, rate, hit });
      prod = Math.max(prod, Math.abs(R.net * R.turn * R.mult - R.roe));
      const x = M.roeCurve(R.roa * 100, lev, rate, 0.25) / 100; curve = Math.max(curve, Math.abs(x - R.roe));
      const one = M.roeCurve(R.roa * 100, 1, rate, 0.25), d = R.roa * 100 - rate;
      if (lev > 1 && Math.abs(d) > 1e-9 && Math.sign(M.roeCurve(R.roa * 100, lev, rate, 0.25) - one) !== Math.sign(d)) sign++;
      yield [`${margin}/${turn}/${lev}/${rate}/${hit}`, [R.r], null];
    }
  })());
  ok('ch7 margin x turnover x multiplier = ROE', prod < 1e-12, prod);
  ok('ch7 the drawn curve is the ledger within rounding', curve < 0.001, curve);
  is('ch7 debt helps exactly when assets earn more than the interest rate', sign, 0);
  is('ch7 defaults', [mg.def, tu.def, lv.def, rt.def, ht.def].join(), [M.DUP.margin, M.DUP.turn, M.DUP.lev, M.DUP.rate, M.DUP.hit].join());
  for (const s of Object.keys(M.DUP_SETS)) near(`ch7 ${s} earns 14.25%`, M.dupont(M.DUP_SETS[s]).roe, 0.1425, 0.0002);
}

/* ch8: every combination */
{
  const sp = values(8, 'c8Spend'), pr = values(8, 'c8Price'), sb = values(8, 'c8Sbc');
  let wrong = 0;
  sweep('ch8 buyback', (function* () { for (const s of sp) for (const price of pr) for (const b of sb) { const R = M.buyback({ spend: s * 10, price, sbc: b * 10 }); if (s && !b && Math.sign(Math.round(R.valPct * 1e9)) !== Math.sign(25 - price)) wrong++; if (s && !b && R.epsPct <= 0) wrong++; yield [`${s}/${price}/${b}`, [R.base.r, R.now.r], null]; } })());
  is('ch8 a buyback alone always lifts EPS here, and lifts value only below 25', wrong, 0);
  near('ch8 EPS stops rising at 1.70 / 2% = 85', M.buyback({ price: 85 }).epsPct, 0, 1e-9);
  is('ch8 defaults', [sp.def * 10, pr.def, sb.def * 10].join(), [M.BUY.spend, M.BUY.price, M.BUY.sbc].join());
}

/* prose numbers, each worked out here by hand */
{
  const want = { 'ch1.ni': '45', 'ch1.cash': '39', 'ch1.cfoOut': '51', 'ch1.low80': '40', 'ch1.n80': '7', 'ch1.cash0': '179', 'ch2.assets': '315', 'ch2.liabs': '160', 'ch2.equity': '155', 'ch2.ar': '140', 'ch2.arPct': '44', 'ch2.cur': '3.65', 'ch2.quick': '0.65',
    'ch3.gm': '63', 'ch3.om': '22', 'ch3.nm': '15', 'ch3.ebit': '66', 'ch3.ebitda': '90', 'ch4.dep': '24', 'ch4.dar': '140', 'ch4.dinv': '40', 'ch4.dap': '60', 'ch4.fcf': '−171', 'ch4.cff': '210',
    'ch5.cash': '−50', 'ch5.hi': '58', 'ch5.lo': '−60', 'ch5.mid': '−30', 'ch5.total': '120', 'ch6.ni1': '105', 'ch6.cfo1': '3', 'ch6.capex1': '108', 'ch6.cash1': '95', 'ch6.ni2': '147', 'ch6.hole2': '52', 'ch6.star': '16.7', 'ch6.ccc': '135', 'ch6.n': '52.5', 'ch6.m': '7.5', 'ch6.flat': '75', 'ch6.cccS': '35', 'ch6.dso': '168',
    'ch7.roe': '14', 'ch7.shopB': '6.7', 'ch7.brandB': '10.5', 'ch7.gridB': '−1.0', 'ch7.shopN': '2.4', 'ch7.gridN': '7.1', 'ch7.brandN': '14.25', 'ch8.fair': '25', 'ch8.eps0': '1.70', 'ch8.eps25': '2.9', 'ch8.eps40': '1.4', 'ch8.val40': '1.5', 'ch8.epsS': '24', 'ch8.valS': '1.6', 'ch8.shS': '100', 'ch8.yield': '6.8', 'ch8.even': '85',
    'ch9.pre': '60', 'ch9.preC': '76', 'ch9.cfo': '−51', 'ch9.cfoC': '−31' };
  for (const [k, v] of Object.entries(want)) is(`prose ${k}`, B[k], v);
  is('every bound number is pinned', Object.keys(B).filter(k => !(k in want)).join(), '');
  // figures typed into diagram descriptions and transaction texts, which cannot be bound at run time
  const S = M.shop().end, C = M.shop({ cap: 200 }).end, P = M.SHOP, num = u => M.k(u, 0);
  for (const T of [Z, E]) {
    const has = (key, us) => us.forEach(u => ok(`${key} states ${num(u)}`, T[key].includes(num(u)), T[key]));
    has('dg.income.aria', [S.rev, S.cogs, S.gross, S.opex, S.dep, S.int, S.tax, S.ni]); has('dg.bridge.aria', [S.ni, S.dep, S.dAr, S.dInv, S.dAp, S.cfo]);
    has('dg.capex.aria', [S.pretax, S.cfo, S.cfi, S.cash, C.pretax, C.cfo, C.cfi]);
    for (const [i, u] of [[1, P.paidIn], [2, P.loan], [3, P.machine], [4, P.beans], [5, P.sales], [6, P.used], [7, P.opex], [9, S.dep], [10, P.interest]]) ok(`transaction ${i} states ${M.k(u)}`, T['ch1.tx.t' + i].includes(M.k(u)));
  }
}

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.join() === ek.join());
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in the scripts', ![app, fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')].some(s => /[\u4e00-\u9fff]/.test(s)));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  is('every literal key app.js uses exists', [...new Set(used)].filter(k => Z[k] == null).join(), '');
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  ok('page.json has no status while a draft', PJ.layout === 'essay' && PJ.status == null);
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  for (const c of REG.concepts) ok(`anchor ${c.anchor}`, raw.includes(`id="${c.anchor.slice(1)}"`));
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), taken = new Map();
  is('no duplicate alias', all.filter((a, i) => all.indexOf(a) !== i).join(), '');
  for (const [id, c] of Object.entries(SR.concepts)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  if (!SR.pages[REG.slug]) {
    is('no alias collides with a live concept', all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join(), '');
    ok('no concept id already taken', REG.concepts.every(c => !SR.concepts[c.id]));
  }
  ok('relatedPages are live', REG.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
