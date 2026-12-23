/* How to read financial statements: the page's models.
   Everything runs on one double-entry ledger in whole units of 0.1 thousand, so a figure shown with one decimal is
   exact and every column on the page adds up without rounding. A posting debits one account and credits another by the
   same whole amount; the three statements are read off the postings and never plugged.
   - shop    ch1: ten transactions of an invented coffee roaster (ch2, ch3, ch4 and ch9 reuse the result)
   - accrual ch5: three-year service contracts and one machine over a ten-year life; revenue timing and depreciation
                  life are choices. No income tax, so that cash is the same under every choice.
   - growth  ch6: a wholesaler growing at rate g with receivable, inventory and payable days
   - dupont  ch7: return on equity = net margin x asset turnover x equity multiplier, with interest on the debt
   - buyback ch8: buybacks and stock pay, earnings per share against value per share
   Every parameter is invented. UMD: window.StatementModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.StatementModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  // ledger units (0.1 thousand) to text in thousands: one decimal, or none when d = 0
  const k = (u, d) => fmt(u / 10, d == null ? 1 : d);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ───────── the ledger ───────── */
  const ASSETS = ['cash', 'ar', 'inv', 'ppe', 'other'];
  const LIABS = ['ap', 'cl', 'debt'];           // cl: contract liability (cash received for work not yet done)
  const EQUITY = ['cap', 'tre', 're'];          // tre: shares bought back (negative equity)
  const INCOME = ['rev', 'inc'];
  const EXPENSE = ['cogs', 'opex', 'sbc', 'dep', 'int', 'tax'];
  const ALL = [].concat(ASSETS, LIABS, EQUITY, INCOME, EXPENSE);
  const FLOWS = ['cfo', 'cfi', 'cff'];
  const zero = () => Object.fromEntries(ALL.map(a => [a, 0]));

  class Ledger {
    // opening balances are given as positive numbers on their natural side (tre is negative)
    constructor(open) {
      this.b = zero();                          // signed balances, debit positive
      for (const [a, v] of Object.entries(open || {})) this.b[a] = ASSETS.includes(a) ? v : -v;
      this.start();
    }
    start() { this.open = Object.assign({}, this.b); this.flow = { cfo: 0, cfi: 0, cff: 0 }; this.div = 0; }
    // debit dr, credit cr; a posting that touches cash must say which kind of cash flow it is
    post(dr, cr, amt, flow) {
      if (!Number.isInteger(amt)) throw new Error('posting is not a whole number of units: ' + amt);
      if ((dr === 'cash') !== (cr === 'cash') ? !FLOWS.includes(flow) : flow != null) throw new Error('cash flow kind missing or not needed');
      if (!(dr in this.b) || !(cr in this.b)) throw new Error('unknown account');
      this.b[dr] += amt; this.b[cr] -= amt;
      if (dr === 'cash') this.flow[flow] += amt;
      if (cr === 'cash') this.flow[flow] -= amt;
      return this;
    }
    dividend(amt) { this.div += amt; return this.post('re', 'cash', amt, 'cff'); }
    // the three statements for the period so far
    report() {
      const b = this.b, o = this.open, r = {};
      for (const a of ASSETS) r[a] = b[a];
      for (const a of [].concat(LIABS, EQUITY, INCOME)) r[a] = -b[a] + 0;
      for (const a of EXPENSE) r[a] = b[a];
      r.gross = r.rev - r.cogs;
      r.ebit = r.gross - r.opex - r.sbc - r.dep;
      r.pretax = r.ebit + r.inc - r.int;
      r.ni = r.pretax - r.tax;
      r.reEnd = r.re + r.ni;                    // retained earnings once this period's profit is added
      r.assets = ASSETS.reduce((s, a) => s + r[a], 0);
      r.liabs = LIABS.reduce((s, a) => s + r[a], 0);
      r.equity = r.cap + r.tre + r.reEnd;
      r.cfo = this.flow.cfo; r.cfi = this.flow.cfi; r.cff = this.flow.cff;
      r.dcash = r.cfo + r.cfi + r.cff;
      r.cash0 = o.cash; r.re0 = -o.re + 0;
      // the indirect route: start from profit, undo what was not cash
      r.dAr = b.ar - o.ar; r.dInv = b.inv - o.inv; r.dAp = -(b.ap - o.ap); r.dCl = -(b.cl - o.cl);
      r.cfoInd = r.ni + r.dep + r.sbc - r.dAr - r.dInv + r.dAp + r.dCl;
      r.div = this.div;
      r.res = {
        balance: r.assets - r.liabs - r.equity,
        cash: r.cash - r.cash0 - r.dcash,
        operating: r.cfo - r.cfoInd,
        retained: r.reEnd - (-o.re) - r.ni + r.div,
      };
      return r;
    }
    // close the period: profit moves into retained earnings and the flow accounts restart at zero
    close() {
      const r = this.report();
      for (const a of [].concat(INCOME, EXPENSE)) { this.b.re += this.b[a]; this.b[a] = 0; }
      this.start();
      return r;
    }
  }
  const reconciles = r => Object.values(r.res).every(v => v === 0);

  /* ───────── ch1: ten transactions ───────── */
  const SHOP = {
    credit: 60, supplier: 40, steps: 10, cap: 0,  // % of sales on credit, % of beans bought on credit
    paidIn: 1100, loan: 1000, machine: 1200, life: 5, beans: 1500, sales: 3000, used: 1100, opex: 1000, collect: 400, interest: 60, taxRate: 25,
  };
  function shop(P) {
    const p = Object.assign({}, SHOP, P || {}), L = new Ledger();
    const onCredit = p.sales * p.credit / 100, owed = p.beans * p.supplier / 100;
    const collected = Math.min(p.collect, onCredit);
    const dep = p.machine / p.life;
    const taxable = p.sales - p.used - p.opex - dep - p.interest;   // the tax return does not follow the ch9 choice (cap)
    const tax = Math.max(0, Math.round(taxable * p.taxRate / 100));
    const tx = [
      () => L.post('cash', 'cap', p.paidIn, 'cff'),
      () => L.post('cash', 'debt', p.loan, 'cff'),
      () => L.post('ppe', 'cash', p.machine, 'cfi'),
      () => { L.post('inv', 'cash', p.beans - owed, 'cfo'); L.post('inv', 'ap', owed); },
      () => { L.post('cash', 'rev', p.sales - onCredit, 'cfo'); L.post('ar', 'rev', onCredit); },
      () => L.post('cogs', 'inv', p.used),
      () => { L.post('opex', 'cash', p.opex - p.cap, 'cfo'); if (p.cap) L.post('ppe', 'cash', p.cap, 'cfi'); },
      () => L.post('cash', 'ar', collected, 'cfo'),
      () => L.post('dep', 'ppe', dep + p.cap / p.life),
      () => { L.post('int', 'cash', p.interest, 'cfo'); L.post('tax', 'cash', tax, 'cfo'); },
    ];
    const path = [L.report()];
    tx.slice(0, p.steps).forEach(f => { f(); path.push(L.report()); });
    const broke = path.findIndex(r => r.cash < 0);
    return { p, path, end: path[path.length - 1], onCredit, owed, collected, tax, broke: broke < 0 ? null : broke };
  }

  /* ───────── ch5: accrual choices over a whole life ───────── */
  const ACC = { rec: 'spread', life: 3, year: 1, price: 900, term: 3, cost: 200, sold: 8, years: 10, machine: 1200, paidIn: 1000 };
  function accrual(P) {
    const p = Object.assign({}, ACC, P || {}), L = new Ledger({ cash: p.paidIn, cap: p.paidIn }), rows = [];
    for (let y = 1; y <= p.years; y++) {
      if (y === 1) L.post('ppe', 'cash', p.machine, 'cfi');
      if (y <= p.sold) L.post('cash', 'cl', p.price, 'cfo');        // paid in full on day one of the contract
      let active = 0;
      for (let s = 1; s <= p.sold; s++) {
        const age = y - s + 1;                                       // 1, 2, 3 while the contract runs
        if (age < 1 || age > p.term) continue;
        active++;
        if (p.rec === 'spread') L.post('cl', 'rev', p.price / p.term);
        if (p.rec === 'up' && age === 1) L.post('cl', 'rev', p.price);
        if (p.rec === 'end' && age === p.term) L.post('cl', 'rev', p.price);
      }
      L.post('opex', 'cash', active * p.cost, 'cfo');
      const booked = n => Math.round(p.machine * Math.min(n, p.life) / p.life);
      const d = booked(y) - booked(y - 1);
      if (d) L.post('dep', 'ppe', d);
      rows.push(L.close());
    }
    const sum = f => rows.reduce((s, r) => s + r[f], 0);
    return { p, rows, at: rows[p.year - 1], total: sum('ni'), totalCash: sum('dcash') };
  }

  /* ───────── ch6: growth eats cash ───────── */
  const GRO = { g: 40, dso: 90, dio: 75, dpo: 30, years: 6, rev0: 10000, cash0: 2000, cogs: 0.6, opex: 0.28, dep: 0.02, ppe: 0.2, tax: 0.25 };
  function growth(P) {
    const p = Object.assign({}, GRO, P || {}), R = Math.round;
    const lvl = rev => { const c = R(rev * p.cogs); return { rev, c, ar: R(rev * p.dso / 360), inv: R(c * p.dio / 360), ap: R(c * p.dpo / 360), ppe: R(rev * p.ppe) }; };
    let a = lvl(p.rev0);
    // the owners' paid-in capital is whatever the opening assets were financed with; from here on nothing is set by difference
    const L = new Ledger({ cash: p.cash0, ar: a.ar, inv: a.inv, ppe: a.ppe, ap: a.ap, cap: p.cash0 + a.ar + a.inv + a.ppe - a.ap });
    const rows = [];
    for (let y = 1; y <= p.years; y++) {
      const b = lvl(R(a.rev * (100 + p.g) / 100));
      L.post('ar', 'rev', b.rev); L.post('cash', 'ar', a.ar + b.rev - b.ar, 'cfo');
      const buy = b.c + b.inv - a.inv;
      L.post('inv', 'ap', buy); L.post('cogs', 'inv', b.c); L.post('ap', 'cash', a.ap + buy - b.ap, 'cfo');
      L.post('opex', 'cash', R(b.rev * p.opex), 'cfo');
      const d = R(b.rev * p.dep);
      L.post('ppe', 'cash', b.ppe - a.ppe + d, 'cfi'); L.post('dep', 'ppe', d);
      const pre = L.report().pretax;
      L.post('tax', 'cash', Math.max(0, R(pre * p.tax)), 'cfo');
      rows.push(L.close()); a = b;
    }
    // self-funded growth: profit m per unit of sales pays for net operating assets n per unit of extra sales,
    // m(1 + g) = n g, so g* = m / (n - m); no limit when n <= m
    const m = (1 - p.cogs - p.opex - p.dep) * (1 - p.tax);
    const n = (p.dso + p.cogs * (p.dio - p.dpo)) / 360 + p.ppe;
    const broke = rows.findIndex(r => r.cash < 0);
    return { p, rows, m, n, gStar: n > m ? m / (n - m) : Infinity, ccc: p.dso + p.dio - p.dpo, broke: broke < 0 ? null : broke + 1, low: Math.min(p.cash0, ...rows.map(r => r.cash)) };
  }

  /* ───────── ch7: DuPont ───────── */
  const DUP = { margin: 17, turn: 0.5, lev: 4, rate: 5, hit: 0, assets: 10000, tax: 0.25 };
  const DUP_SETS = { shop: { margin: 4, turn: 3, lev: 2 }, brand: { margin: 19, turn: 1, lev: 1 }, grid: { margin: 17, turn: 0.5, lev: 4 } };
  function dupont(P) {
    const p = Object.assign({}, DUP, P || {}), R = Math.round;
    const eq = R(p.assets / p.lev), debt = p.assets - eq;
    const L = new Ledger({ other: p.assets, debt, cap: eq });
    const rev = R(p.assets * p.turn), ebit = R(rev * p.margin / 100) - R(p.assets * p.hit / 100);
    L.post('cash', 'rev', rev, 'cfo'); L.post('opex', 'cash', rev - ebit, 'cfo');
    L.post('int', 'cash', R(debt * p.rate / 100), 'cfo');
    L.post('tax', 'cash', Math.max(0, R(L.report().pretax * p.tax)), 'cfo');
    const ni = L.report().ni;
    if (ni > 0) L.dividend(ni);                 // the whole profit is paid out, so equity starts every year the same
    const r = L.report();
    return { p, r, eq, debt, net: ni / rev, turn: rev / p.assets, mult: p.assets / eq, roe: ni / eq, roa: ebit / p.assets };
  }
  // the same without rounding to units, for the curve
  function roeCurve(roa, lev, rate, tax) { const x = roa * lev - rate * (lev - 1); return x > 0 ? x * (1 - tax) : x; }

  /* ───────── ch8: buybacks and stock pay ───────── */
  const BUY = { spend: 1000, price: 40, sbc: 0, cash: 5000, other: 10000, profit: 1600, yieldPct: 2, shares: 100, business: 20000 };
  function buyback(P) {
    const p = Object.assign({}, BUY, P || {});
    const run = (spend, sbc) => {
      const L = new Ledger({ cash: p.cash, other: p.other, cap: 9000, re: 6000 });
      if (spend) L.post('tre', 'cash', spend, 'cff');
      if (sbc) L.post('sbc', 'cap', sbc);
      L.post('cash', 'rev', p.profit, 'cfo');                        // after-tax profit of the business, received in cash
      L.post('cash', 'inc', Math.round((p.cash - spend) * p.yieldPct / 100), 'cfo');
      const r = L.report(), bought = spend / 10 / p.price, issued = sbc / 10 / p.price;   // thousands of shares
      const shares = p.shares - bought + issued;
      // value per share at the start of the year: business worth plus the cash left, shared among the holders
      return { r, bought, issued, shares, eps: r.ni / 10 / shares, value: (p.business + p.cash - spend) / 10 / shares };
    };
    const base = run(0, 0), now = run(p.spend, p.sbc);
    return { p, base, now, fair: base.value, epsPct: (now.eps / base.eps - 1) * 100, valPct: (now.value / base.value - 1) * 100 };
  }

  return { fmt, k, clamp, Ledger, reconciles, ASSETS, LIABS, SHOP, shop, ACC, accrual, GRO, growth, DUP, DUP_SETS, dupont, roeCurve, BUY, buyback };
});
