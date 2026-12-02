// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral, except round yuan amounts, which are
// per-language { zh, en } (scripts/lib/template.cjs): zh in 10,000 yuan with the unit in the prose, en in yuan or
// millions. Pinned in tests/models.cjs.
const NF = require('../../../scripts/lib/num-format.cjs');
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d == null ? 0 : d);
  const wanYuan = x => ({ zh: NF.wan(x), en: f(x, 0) });   // zh 50 (wan yuan), en 500,000
  const c2 = M.CH2, i = M.incidence(c2.ed, c2.es, c2.t, 'seller'), iB = M.incidence(c2.ed, c2.es, c2.t, 'buyer');
  const iE = M.incidence(2, c2.es, c2.t), pr = M.incidence(M.PAYROLL.ed, M.PAYROLL.es, M.PAYROLL.t);
  const i20 = M.incidence(c2.ed, c2.es, 20), i5 = M.incidence(c2.ed, c2.es, 5);
  const rb = M.ramseyBest(), ru = M.ramseyUniform(), rh = M.ramsey(0.5);
  const cv = M.curve(c2.ed, c2.es, 0), c50 = M.curve(c2.ed, c2.es, 50), c10 = M.curve(c2.ed, c2.es, 10), c100 = M.curve(c2.ed, c2.es, 100);
  const S = M.FRONTIER.ssg, Lx = M.laffer(S.eEx, S.a, S.tauEx), star = e => pc(M.laffer(e, S.a, 0).star, 1);
  const I = M.iit(500000), N = M.bonusNotches(), cliff = M.iit(95000, { benefit: { B: 6000, cut: 95000 } });
  const V = M.vat('vat', 0.13), T = M.vat('turnover', 0.13), Tm = M.vat('turnover', 0.13, [30, 70]), Xm = M.vat('exMid', 0.13), Xl = M.vat('exLast', 0.13);
  const sb = M.incidence(M.CH7.ed, M.CH7.es, M.CH7.t);
  const C = M.cap(), C10 = C.path[10];
  const Ld = M.land(M.LAND.r, M.LAND.tau, M.LAND.share), l0 = M.incidence(c2.ed, 0, c2.t);
  const F = M.FRONTIER;
  return {
    'ch2.pb': f(i.pb, 1), 'ch2.ps': f(i.ps, 1), 'ch2.buy': pc(i.share), 'ch2.sell': pc(i.sellerShare), 'ch2.q': f(i.q, 2),
    'ch2.rev': f(i.rev, 1), 'ch2.dwl': f(i.dwl, 2), 'ch2.tagB': f(iB.posted, 1), 'ch2.tagS': f(i.posted, 1),
    'ch2.pbE': f(iE.pb, 1), 'ch2.buyE': pc(iE.share, 1),
    'ch2.prEmp': f(pr.pb, 1), 'ch2.prWk': f(pr.ps, 1), 'ch2.prShare': pc(pr.sellerShare, 1),
    'ch3.dwl20': f(i20.dwl, 0), 'ch3.dwl5': f(i5.dwl, 2), 'ch3.rev20': f(i20.rev, 0),
    'ch3.best': pc(rb.s, 1), 'ch3.bestD': f(rb.dwl, 2), 'ch3.uniD': f(ru.dwl, 2), 'ch3.halfD': f(rh.dwl, 2),
    'ch3.tA': f(rb.r.tA, 2), 'ch3.tB': f(rb.r.tB, 2), 'ch3.uniT': f(ru.t, 2), 'ch3.ratio': f(rb.r.kB / rb.r.kA, 2), 'ch3.tRatio': f(rb.r.tA / rb.r.tB, 2),
    'ch4.tMax': f(cv.tMax, 1), 'ch4.tPeak': f(cv.tPeak, 1), 'ch4.rPeak': f(cv.Rpeak, 1), 'ch4.tCross': f(cv.tCross, 1),
    'ch4.r50': f(c50.R, 1), 'ch4.d50': f(c50.D, 2), 'ch4.m50': f(c50.mcf, 2), 'ch4.m10': f(c10.mcf, 2), 'ch4.m100': f(c100.mcf, 1),
    'ch4.eLo': f(S.lo, 2), 'ch4.eHi': f(S.hi, 1), 'ch4.a': f(S.a, 1), 'ch4.s12': star(0.12), 'ch4.s25': star(0.25), 'ch4.s40': star(0.4), 'ch4.s50': star(0.5),
    'ch4.eEx': f(S.eEx, 1), 'ch4.tauEx': pc(S.tauEx), 'ch4.lost': pc(Lx.lost, 1), 'ch4.meb': pc(Lx.meb),
    'ch5.inc': wanYuan(500000), 'ch5.ti': wanYuan(I.ti), 'ch5.tax': f(I.tax, 0), 'ch5.avg': pc(I.avg, 1), 'ch5.marg': pc(I.marg), 'ch5.avgTi': pc(I.tax / I.ti, 1),
    'ch5.b0': f(N[0].before, 0), 'ch5.b1': f(N[0].after, 1), 'ch5.j1': f(N[0].jump, 1), 'ch5.e1': f(N[0].end, 2),
    'ch5.j2': f(N[1].jump, 1), 'ch5.e2': f(N[1].end, 0), 'ch5.cliff': pc(cliff.implied),
    'ch6.vat': f(V.total, 0), 'ch6.final': f(V.final, 0), 'ch6.s1': f(V.stage[0].collected, 1), 'ch6.s2': f(V.stage[1].collected, 1), 'ch6.s3': f(V.stage[2].collected, 1),
    'ch6.t2': f(V.stage[1].tax, 1), 'ch6.turn': f(T.total, 2), 'ch6.merge': f(Tm.total, 2), 'ch6.exMid': f(Xm.total, 2), 'ch6.exMidP': f(Xm.final, 2), 'ch6.exLast': f(Xl.total, 1), 'ch6.exLastP': f(Xl.final, 1),
    'ch7.sell': pc(sb.sellerShare), 'ch7.ps': f(sb.ps, 0), 'ch7.pb': f(sb.pb, 0), 'ch7.cost': f(-sb.rev, 0), 'ch7.dwl': f(sb.dwl, 0), 'ch7.cut': f(M.P0 - sb.pb, 0),
    'ch8.d': f(C.D, 1), 'ch8.q': f(C.path[0].Q, 1), 'ch8.short': f(C.path[0].shortage, 0), 'ch8.sh': f(C.path[0].shadow, 0), 'ch8.gap': f(M.P0 - C.o.pbar, 0),
    'ch9.q1': f(C.path[1].Q, 2), 'ch9.q10': f(C10.Q, 1), 'ch9.short10': f(C10.shortage, 1), 'ch9.sh10': f(C10.shadow, 1), 'ch9.target': f(C.target, 0), 'ch9.shInf': f(C.closed.shadow, 0),
    'ch10.drop': pc(Ld.drop), 'ch10.p': f(Ld.P, 0), 'ch10.pv': f(Ld.pvTax, 0), 'ch10.tax': f(Ld.taxYear, 2), 'ch10.house': pc(Ld.house), 'ch10.sell0': pc(l0.sellerShare),
    'ch11.asym': f(F.bckh.asym, 0), 'ch11.fnsN': f(F.fns.products, 0), 'ch11.fnsDrop': f(F.fns.drop, 1), 'ch11.fnsPass': f(F.fns.pass, 0),
    'ch11.pass7': f(-M.fullPass(F.fns.red0, F.fns.red1) * 100, 2), 'ch11.pass19': f(-M.fullPass(F.fns.std0, F.fns.std1) * 100, 2),   // size of the fall
    'ch11.dmqStay': f(F.dmq.stay, 0), 'ch11.dmqSup': f(F.dmq.supply, 0), 'ch11.dmqRent': f(F.dmq.rent, 1),
    'ch11.fpsN': f(F.fps.changes, 0), 'ch11.fpsY': f(F.fps.years, 0),
    'ch11.sszO': f(F.ssz.owners, 0), 'ch11.sszW': f(F.ssz.workersLo, 0) + '–' + f(F.ssz.workersHi, 0), 'ch11.sszL': f(F.ssz.landLo, 0) + '–' + f(F.ssz.landHi, 0),
    'ch11.sssFrom': f(F.sss.from, 0), 'ch11.sssTo': f(F.sss.to, 0), 'ch11.sssAge': f(F.sss.age, 0), 'ch11.sssEmp': f(F.sss.empLo, 0) + '–' + f(F.sss.empHi, 0),
    'ch11.p2min': f(F.p2.min, 0), 'ch11.vatSmall': { zh: f(F.vatSmall, 0), en: NF.million(F.vatSmall * 1e4) } /* F.vatSmall is in 10,000 yuan: zh "500 (wan yuan)", en "¥5 million" */, 'ch11.levy': f(F.cn.levy, 0)
  };
};
