// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0), k = x => f(x * 1000, 0);
  const H = M.healthyUser({}), Hs = M.healthyUser({ s: 0.05 });
  const N = M.nnt({}), Nlo = M.nnt({ b: 0.01 }), Nhi = M.nnt({ b: 0.2 });
  const S0 = M.surrogate({}), Soff = M.surrogate({ d: 1.5, c: 1, h: 1.6 });
  const L = M.leadTime({}), Lo = M.leadTime({ o: 0 }), Lk = M.leadTime({ k: 0.2 });
  const G = M.subgroups({}), G20 = M.subgroups({ rr: 1, K: 20 });
  const T = M.trials({}), pub = M.pool(T.filter(t => t.pub)), all = M.pool(T), LR = M.drawerLongRun({});
  return {
    'ch2.riskT': pc(H.riskT, 1), 'ch2.riskU': pc(H.riskU, 1), 'ch2.crude': f(H.crude, 2), 'ch2.crudePct': pc(1 - H.crude),
    'ch2.adj': f(H.adjusted, 2), 'ch2.adjPct': pc(1 - H.adjusted), 'ch2.sick': f(Hs.crude, 2),
    'ch3.nnt': f(N.nnt, 0), 'ch3.nnh': f(N.nnh, 0), 'ch3.nntLo': f(Nlo.nnt, 0), 'ch3.nntHi': f(Nhi.nnt, 0), 'ch3.cross': k(N.cross),
    'ch4.base': k(S0.evBase), 'ch4.clean': k(S0.evAct), 'ch4.offPred': k(Soff.evPred), 'ch4.offAct': k(Soff.evAct),
    'ch5.s0': pc(L.s0), 'ch5.s1': pc(L.s1), 'ch5.dx1': f(L.dx1, 0), 'ch5.s1o': pc(Lo.s1), 'ch5.s1k': pc(Lk.s1),
    'ch6.lo': f(G.loAll, 2), 'ch6.hi': f(G.hiAll, 2), 'ch6.sigPct': pc(G.sig), 'ch6.nonN': f(G.expNonsig, 1), 'ch6.wrongN': f(G.expWrong, 1),
    'ch6.any12': pc(G.anyFalse), 'ch6.any20': pc(G20.anyFalse),
    'ch7.k': String(T.filter(t => t.pub).length), 'ch7.pub': f(pub.est, 2), 'ch7.pubLo': f(pub.lo, 2), 'ch7.pubHi': f(pub.hi, 2),
    'ch7.all': f(all.est, 2), 'ch7.allLo': f(all.lo, 2), 'ch7.allHi': f(all.hi, 2), 'ch7.lr': f(LR.pub, 2),
  };
};
