// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, c = M.clock;
  const F = M.recFit(), Y = M.mine();
  const G = M.fick(), T = M.fick(M.TRAINED), SVo = M.fick({ sv: M.TRAINED.sv });
  const P0 = M.run3({}), BT = M.bestTaper({}), ST = M.run3({ mode: 'stop' });
  const W = M.wbal({}), WL = M.wbal({ restS: 300 });
  const K = M.cohort({}), K1 = M.cohort({ h: 1 });
  const H = M.weight({}), Hc = M.weight({ comp: 0.5 });
  const stopBest = ST.best - M.CH3.stopAt;
  return {
    'ch1.cs': f(F.cs, 2), 'ch1.pace': c(1000 / F.cs), 'ch1.dp': f(F.dp, 0), 'ch1.hold': f(M.holdFor(F, 6.5) / 60, 0),
    'ch1.p800': c(M.timeFor(F, 800)), 'ch1.pmar': c(M.timeFor(F, 42195)),
    'ch1.mycs': f(Y.F.cs, 2), 'ch1.my10': c(Y.t10),
    'ch2.cao2': f(G.cao2, 0), 'ch2.avd': f(G.avd, 0), 'ch2.hr': f(G.hr, 0), 'ch2.q': f(G.q, 1), 'ch2.vo2': f(G.vo2, 1),
    'ch2.rel': f(G.rel, 0), 'ch2.relT': f(T.rel, 0), 'ch2.cross': f(G.cross, 0),
    'ch3.zero': f(M.zeroDay(), 0), 'ch3.peak': f(M.peakDay(), 0), 'ch3.bestNo': f(P0.best, 0), 'ch3.after': f(P0.best - M.CH3.race, 0),
    'ch3.taper': f(BT.days, 0),
    'ch4.svOnly': f(SVo.rel, 0), 'ch4.svGain': f((SVo.rel / G.rel - 1) * 100, 0), 'ch4.gain': f((T.rel / G.rel - 1) * 100, 0),
    'ch6.tlim': c(M.tlim(300)), 'ch6.tau': f(W.tau, 0), 'ch6.fail': f(W.fail.rep, 0), 'ch6.into': f(W.fail.into, 0),
    'ch6.rec2': f((1 - Math.exp(-120 / W.tau)) * 100, 0), 'ch6.long': f(WL.fail ? WL.fail.rep - 1 : WL.done, 0),
    'ch7.rise': f(stopBest, 0), 'ch7.half': f(M.halfLife(M.BAN.t1), 0), 'ch7.fat': f(M.halfLife(M.BAN.t2), 0),
    'ch8.rr': f(K.rr, 2), 'ch8.low': f((1 - K.rr) * 100, 0), 'ch8.rr1': f(K1.rr, 2), 'ch8.low1': f((1 - K1.rr) * 100, 0),
    'ch8.illA': f(K.illA * 100, 0), 'ch8.illI': f(K.illI * 100, 0),
    'ch9.burn': f(H.burn, 0), 'ch9.y1': f(H.y1, 1), 'ch9.eq': f(H.eq, 1), 'ch9.naive': f(H.naive1, 1), 'ch9.y1c': f(Hc.y1, 1),
    'ch9.tau': f(H.tau, 0), 'ch9.run5': f(5 * 70 * M.WT.perKgKm, 0),
  };
};
