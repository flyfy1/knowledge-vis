// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, P = M.PHI, D = M.DATA, S = D.sunflower, par = D.parthenon, py = D.pyramid, sl = Math.hypot(py.high, py.base / 2);
  const A = M.addup(1, 1, 12), O = M.addup(29, 4, 10), g = M.gap(M.GOLDEN, 500), run = o => M.grow(Object.assign({ N: 200 }, o)), T = M.boxes(M.temple(1)).length;
  const pc = (t, l) => M.share(t, l), G = pc(P, 0.5), R2 = pc(Math.SQRT2, 0.5), R3 = pc(Math.sqrt(3), 0.5), two = pc(2, 0.5);
  return {
    'phi': f(P, 3), 'phi6': f(P, 6), 'inv': f(1 / P, 3),
    'ch1.root5': f(Math.sqrt(5), 3), 'ch1.long': f(100 / P, 1), 'ch1.short': f(100 - 100 / P, 1), 'ch1.c1': f(100 / 61.8, 3), 'ch1.c2': f(61.8 / 38.2, 3), 'ch1.other': f((1 - Math.sqrt(5)) / 2, 3),
    'ch1.lo': f(16.1 / 10.1, 2), 'ch1.hi': f(16.3 / 9.9, 2),
    'ch2.piErr': f(1e7 * Math.abs(Math.PI - 355 / 113), 1), 'ch2.phiErr': f(1e7 * Math.abs(P - 233 / 144) , 0),
    'ch3.r12': f(A.r[10], 5), 'ch3.e12': f(1e5 * Math.abs(A.err[10]), 1), 'ch3.odd2': f(O.r[1], 2), 'ch3.odd10': f(O.r[8], 3), 'ch3.phi2': f(P * P, 2),
    'ch4.cos': f(2 * Math.cos(Math.PI / 5), 3),
    'ch5.golden3': f(M.GOLDEN, 3), 'ch5.pct': f(100 * S.fib / S.counts, 0), 'ch5.any': f(100 * (S.fib + S.dbl + S.lucas + S.f4) / S.counts, 0), 'ch5.none': f(100 * (S.less + S.more + S.other) / S.counts, 0),
    'ch5.off1': f(S.less + S.more), 'ch5.gap': f(g, 2), 'ch5.g137': f(M.gap(137, 500), 2), 'ch5.g120': f(M.gap(120, 500), 2), 'ch5.g995': f(M.gap(99.5, 500), 2), 'ch5.hex': f(Math.sqrt(2 * Math.PI / Math.sqrt(3)), 2),
    'ch6.a1': f(run({ G: 1 }).last, 0), 'ch6.a7': f(run({ G: 0.7 }).last, 1), 'ch6.a01': f(run({ G: 0.1 }).last, 1), 'ch6.a001': f(run({ G: 0.01 }).last, 1), 'ch6.luc': f(run({ G: 0.01, start: 'other' }).last, 1), 'ch6.bare': f(run({ G: 0.3, start: 'sudden' }).last, 0), 'ch6.hold': f(run({ G: 0.3, start: 'sudden', force: { n: 12, turn: 100 } }).last, 0), 'ch6.luc3': f(run({ G: 0.01, lead: { G0: 0.3, tau: 6 }, hold: 30, force: { n: 12, turn: 100 }, N: 300 }).last, 1), 'ch6.gerb': f(100 * D.gerbera[0] / D.gerbera[1], 0),
    'ch7.turn': f(D.nautilus ** 4, 1), 'ch7.gturn': f(P ** 4, 2), 'ch7.half': f(P * P, 2), 'ch7.quarter': f(Math.sqrt(P), 3), 'ch7.err': f(100 * (1 - D.nautilus / P), 0), 'ch7.err2': f(100 * (D.nautilus / Math.sqrt(P) - 1), 0), 'ch7.crust': f(D.crusty ** 4, 1),
    'ch8.plan': f(par.len / par.wid, 2), 'ch8.front': f(par.wid / par.high, 2), 'ch8.need': f(par.wid / P, 1), 'ch8.apex': f(par.apex, 0), 'ch8.apr': f(par.wid / par.apex, 2), 'ch8.slant': f(sl, 1), 'ch8.pr': f(sl / (py.base / 2), 4), 'ch8.phi4': f(P, 4), 'ch8.pi': f(2 * py.base / py.high, 4), 'ch8.pi0': f(Math.PI, 4), 'ch8.perr': f(100 * (sl / (py.base / 2) / P - 1), 2), 'ch8.pierr': f(100 * (2 * py.base / py.high / Math.PI - 1), 2),
    'ch8.boxes': f(T), 'ch8.any': f(100 * G.any, 0), 'ch8.mean': f(G.mean, 1), 'ch8.thin': f(100 * pc(P, 0.1).any, 0), 'ch8.few': f(100 * M.share(P, 0.5, 1000, M.fewer).any, 0), 'ch8.m2': f(R2.mean, 1), 'ch8.m3': f(R3.mean, 1), 'ch8.mtwo': f(two.mean, 1),
    'ch9.mun': f(D.munster.E / D.munster.D, 3), 'ch9.cal': f(D.calcutta.E / D.calcutta.D, 3), 'ch9.munA': f(D.munster.B / D.munster.A, 2), 'ch9.calA': f(D.calcutta.B / D.calcutta.A, 2),
    'ch10.card': f(D.card[0] / D.card[1], 3), 'ch10.cardErr': f(100 * (1 - D.card[0] / D.card[1] / P), 0), 'ch10.dali': f(D.dali[0] / D.dali[1], 3), 'ch10.mri': f(180 / P, 2), 'ch10.steps': f(Math.ceil(Math.log(0.01) / Math.log(1 / P))), 'ch10.x1': f(100 - 100 / P, 1), 'ch10.x2': f(100 / P, 1),
  };
};
