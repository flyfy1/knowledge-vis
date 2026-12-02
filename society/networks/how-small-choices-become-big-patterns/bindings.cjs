// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral. Every random model uses the
// page's fixed seeds, so these strings are exactly what the labs show at their default settings.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0) + '%';
  const run = o => M.schellingRun(o);
  const R = run({}), seeds = [1, 2, 3, 4, 5].map(s => run({ seed: s }).like);
  const curve = M.wsCurve({}, 3), at = p => curve.find(c => c.p === p), ring = M.wsStats({ p: 0 });
  const BA = M.degreeStats(M.grow({ a: 1 })), UN = M.degreeStats(M.grow({ a: 0 }));
  const FB = M.friendship(M.grow({ a: 1 })), FU = M.friendship(M.grow({ a: 0 }));
  const E = M.net('er'), B = M.net('ba');
  const simple = M.complexCurve(1, 10), cx = M.complexCurve(2, 10), cp = (c, p) => c.find(x => x.p === p);
  const K0 = M.market({ w: 0 }), K9 = M.market({ w: 0.9 }), S = M.CH7.S;
  return {
    'ch1.start': pc(R.start), 'ch1.rounds': String(R.rounds), 'ch1.like': pc(R.like),
    'ch1.lo': pc(Math.min(...seeds)), 'ch1.hi': pc(Math.max(...seeds)),
    'ch1.l25': pc(run({ tol: 0.25 }).like), 'ch1.l50': pc(run({ tol: 0.5 }).like),
    'ch2.full': String(M.cascade(M.uniformTh(100)).final), 'ch2.one': String(M.cascade(M.brokenTh(100)).final),
    'ch2.crit': f(M.criticalSigma(25), 1), 'ch2.s12': f(M.normalCascade(25, 12).final, 0), 'ch2.s123': f(M.normalCascade(25, 12.3).final, 0),
    'ch3.L0': f(ring.L, 1), 'ch3.C0': f(ring.C, 2),
    'ch3.l01': pc(at(0.01).l), 'ch3.c01': pc(at(0.01).c), 'ch3.l10': pc(at(0.1).l), 'ch3.c10': pc(at(0.1).c),
    'ch3.six': f(M.randomDistance(8e9, 150), 1),
    'ch4.mean': f(BA.mean, 1), 'ch4.maxPA': String(BA.max), 'ch4.topPA': pc(BA.topShare), 'ch4.maxU': String(UN.max), 'ch4.topU': pc(UN.topShare, 1),
    'ch4.medPA': String(BA.median), 'ch4.atMin': pc(BA.atMin(2)),
    'ch5.mean': f(FB.mean, 1), 'ch5.edge': f(FB.friendEdge, 1), 'ch5.local': f(FB.friendLocal, 1), 'ch5.fewer': pc(FB.fewer),
    'ch5.edgeU': f(FU.friendEdge, 1), 'ch5.fewerU': pc(FU.fewer),
    'ch6.tcER': f(M.tc(E), 3), 'ch6.tcBA': f(M.tc(B), 3), 'ch6.maxBA': String(M.degreeStats(B).max), 'ch6.maxER': String(M.degreeStats(E).max),
    'ch6.er20': pc(M.attack(E, 0.2), 1), 'ch6.ba20': pc(M.attack(B, 0.2)), 'ch6.er40': pc(M.attack(E, 0.4)), 'ch6.ba40': pc(M.attack(B, 0.4)),
    'ch6.vERr': pc(M.coverageNeeded(E, 0.4, 'random', 0.02)), 'ch6.vERf': pc(M.coverageNeeded(E, 0.4, 'friends', 0.02)),
    'ch6.vBAr': pc(M.coverageNeeded(B, 0.4, 'random', 0.02)), 'ch6.vBAf': pc(M.coverageNeeded(B, 0.4, 'friends', 0.02)),
    'ch6.sR0': f(cp(simple, 0).rounds, 0), 'ch6.sR10': f(cp(simple, 0.1).rounds, 0), 'ch6.cR0': f(cp(cx, 0).rounds, 0),
    'ch6.c30': pc(cp(cx, 0.3).share), 'ch6.c100': pc(cp(cx, 1).share),
    'ch7.win0': String(K0.winners), 'ch7.g0': f(K0.gini, 2), 'ch7.u0': pc(K0.U * S), 'ch7.g9': f(K9.gini, 2), 'ch7.u9': pc(K9.U * S),
    'ch7.win9': String(K9.winners), 'ch7.b9lo': String(Math.min(...K9.bestRanks)), 'ch7.b9hi': String(Math.max(...K9.bestRanks)),
  };
};
