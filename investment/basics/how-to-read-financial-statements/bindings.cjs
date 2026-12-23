// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral. Amounts are in thousands.
module.exports = M => {
  const f = M.fmt, k0 = u => M.k(u, 0), pc = (x, d) => f(x * 100, d);
  const S = M.shop().end, S80 = M.shop({ credit: 80 }), S0 = M.shop({ credit: 0 }).end, SC = M.shop({ cap: 200 }).end;
  const up10 = M.accrual({ rec: 'up', life: 10 }), end3 = M.accrual({ rec: 'end', life: 3 }), sp3 = M.accrual();
  const G = M.growth(), G0 = M.growth({ g: 0 }), W = M.growth({ dso: 5, dio: 20, dpo: 60 });
  const D = Object.fromEntries(Object.keys(M.DUP_SETS).flatMap(s => [[s, M.dupont(M.DUP_SETS[s])], [s + 'B', M.dupont(Object.assign({ hit: 5 }, M.DUP_SETS[s]))]]));
  const B = M.buyback(), B25 = M.buyback({ price: 25 }), BS = M.buyback({ spend: 400, sbc: 400 });
  return {
    'ch1.ni': k0(S.ni), 'ch1.cash': k0(S.cash), 'ch1.cfoOut': k0(-S.cfo), 'ch1.low80': k0(-S80.path[7].cash), 'ch1.n80': f(S80.broke), 'ch1.cash0': k0(S0.cash),
    'ch2.assets': k0(S.assets), 'ch2.liabs': k0(S.liabs), 'ch2.equity': k0(S.equity), 'ch2.ar': k0(S.ar), 'ch2.arPct': pc(S.ar / S.assets, 0), 'ch2.cur': f((S.cash + S.ar + S.inv) / S.ap, 2), 'ch2.quick': f(S.cash / S.ap, 2),
    'ch3.gm': pc(S.gross / S.rev, 0), 'ch3.om': pc(S.ebit / S.rev, 0), 'ch3.nm': pc(S.ni / S.rev, 0), 'ch3.ebit': k0(S.ebit), 'ch3.ebitda': k0(S.ebit + S.dep),
    'ch4.dep': k0(S.dep), 'ch4.dar': k0(S.dAr), 'ch4.dinv': k0(S.dInv), 'ch4.dap': k0(S.dAp), 'ch4.fcf': k0(S.cfo + S.cfi), 'ch4.cff': k0(S.cff),
    'ch5.cash': k0(sp3.at.dcash), 'ch5.hi': k0(up10.at.ni), 'ch5.lo': k0(end3.at.ni), 'ch5.mid': k0(sp3.at.ni), 'ch5.total': k0(sp3.total),
    'ch6.ni1': k0(G.rows[0].ni), 'ch6.cfo1': k0(G.rows[0].cfo), 'ch6.capex1': k0(-G.rows[0].cfi), 'ch6.cash1': k0(G.rows[0].cash), 'ch6.ni2': k0(G.rows[1].ni), 'ch6.hole2': k0(-G.rows[1].cash),
    'ch6.star': pc(G.gStar, 1), 'ch6.ccc': f(G.ccc), 'ch6.n': pc(G.n, 1), 'ch6.m': pc(G.m, 1), 'ch6.flat': k0(G0.rows[0].dcash), 'ch6.cccS': f(-W.ccc), 'ch6.dso': f(S.ar / S.rev * 360),
    'ch7.roe': pc(D.grid.roe, 0), 'ch7.shopB': pc(D.shopB.roe, 1), 'ch7.brandB': pc(D.brandB.roe, 1), 'ch7.gridB': pc(D.gridB.roe, 1), 'ch7.shopN': pc(D.shop.net, 1), 'ch7.gridN': pc(D.grid.net, 1), 'ch7.brandN': pc(D.brand.net, 2),
    'ch8.fair': f(B.fair, 0), 'ch8.eps0': f(B.base.eps, 2), 'ch8.eps25': f(B25.epsPct, 1), 'ch8.eps40': f(B.epsPct, 1), 'ch8.val40': f(-B.valPct, 1), 'ch8.epsS': f(-BS.epsPct, 0), 'ch8.valS': f(-BS.valPct, 1), 'ch8.shS': f(BS.now.shares, 0), 'ch8.even': f(B.base.eps / M.BUY.yieldPct * 100, 0), 'ch8.yield': f(B.base.eps / B.fair * 100, 1),
    'ch9.pre': k0(S.pretax), 'ch9.preC': k0(SC.pretax), 'ch9.cfo': k0(S.cfo), 'ch9.cfoC': k0(SC.cfo),
  };
};
