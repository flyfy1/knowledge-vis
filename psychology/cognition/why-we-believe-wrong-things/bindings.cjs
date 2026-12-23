// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d = 0) => f(x * 100, d), P = M.PUB;
  const narrow = M.overlap('up2', 'up', 12), broad = M.overlap('up', 'up2', 12);
  const fair = M.belief({ share: 0.7 }), half = M.belief({ w: 0.5 }), six = M.belief({ w: 0.5, share: 0.6 });
  const c = P.cream, D = M.dk(), D0 = M.dk({ lift: 0 }), e = M.repeat, two = P.repeat.two;
  const spot = M.spot(), sus = M.spot({ doubt: 0.7 }), eye = M.spot({ eye: 1.6 });
  return {
    'ch1.all': f(narrow.all), 'ch1.fit': f(narrow.fit), 'ch1.not': f(narrow.not), 'ch1.expose': f(narrow.notExposes),
    'ch1.exposePct': pc(narrow.notExposes / narrow.not),
    'ch1.bfit': f(broad.fit), 'ch1.bexpose': f(broad.fitExposes), 'ch1.bpct': pc(broad.fitExposes / broad.fit), 'ch1.bnot': f(broad.not),
    'ch1.left': f(M.standing('up', [[8, 10, 12], [20, 22, 24], [100, 102, 104]]).length),
    'ch3.fa': pc(fair.a), 'ch3.fb': pc(fair.b), 'ch3.ha': pc(half.a), 'ch3.hb': pc(half.b),
    'ch3.sixb': pc(six.b), 'ch3.need': pc(half.need),
    'ch4.used': f(c.usedBetter + c.usedWorse), 'ch4.none': f(c.noBetter + c.noWorse),
    'ch4.usedPct': pc(c.usedBetter / (c.usedBetter + c.usedWorse), 1), 'ch4.nonePct': pc(c.noBetter / (c.noBetter + c.noWorse), 1),
    'ch5.beats': pc(M.beats(0.37)), 'ch5.miss': f(Math.max(...two.map(r => Math.abs(e.at(r[0]) - r[1]))), 2),
    'ch6.beats': pc(M.beats(0.39)),
    'ch8.sd': f(M.S1.sd, 1), 'ch8.scatter': f(M.S1.scatter, 0), 'ch8.pred': f(M.S1.bottom, 0),
    'ch8.b': f(D.byScore[0].guess, 0), 'ch8.t': f(D.byScore[3].guess, 0), 'ch8.b0': f(D0.byScore[0].guess, 0),
    'ch8.gap': f(D.gap, 0), 'ch8.gap0': f(D0.gap, 0),
    'ch8.gg': f(D.byGuess[3].guess, 0), 'ch8.gs': f(D.byGuess[3].score, 0),
    'ch8.iq1': f(M.IQ.gap[0], 1), 'ch8.iq2': f(M.IQ.gap[1], 1), 'ch8.iq3': f(M.IQ.gap[2], 1), 'ch8.iq4': f(M.IQ.gap[3], 1),
    'ch8.iqmiss': f(Math.max(...M.IQ.gap.map((g, i) => Math.abs(g - P.iq.gap[i]))), 1),
    'ch10.c': pc(spot.caught), 'ch10.w': pc(spot.wrong),
    'ch10.sc': pc(sus.caught), 'ch10.sw': pc(sus.wrong), 'ch10.sr': pc(sus.right), 'ch10.ec': pc(eye.caught), 'ch10.ew': pc(eye.wrong),
    'ch11.hart': pc(M.beats(0.36)), 'ch11.read': pc(M.beats(0.42)),
    'ch9.fact': pc(M.beats(0.29)),
  };
};
