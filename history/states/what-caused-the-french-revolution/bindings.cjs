// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, L = M.ledger(), N = M.ledger({ war: 0 }), sh = (wage, price, other = 0) => f(100 * M.bread({ wage, price, other }).share, 0);
  let early = 0; while (M.ledger({ extra: early }).need > 0) early++;
  const r = k => f(100 * M.reg(k).rise, 0), v = M.vote(), s = M.vote({ size: [300, 300, 300] });
  const F = M.FEAR, best = [...Array(37)].map((_, i) => 20 + 5 * i).reduce((a, b) => (M.fear(b).err < M.fear(a).err ? b : a));
  const lk = o => M.link(o), sg = x => (x > 0 ? '+' : '') + f(x, 2);
  return {
    'ch2.share': f(100 * L.end.share, 0), 'ch2.need': f(L.need, 0), 'ch2.nshare': f(100 * N.end.share, 0), 'ch2.early': f(early),
    'ch4.p9': sh(25, 9), 'ch4.p14': sh(25, 14.5), 'ch4.b9': sh(30, 9), 'ch4.b14': sh(30, 14.5), 'ch4.wife': sh(25, 14.5, 5),
    'ch5.aix': r('aix'), 'ch5.paris': r('paris'), 'ch5.amiens': r('amiens'), 'ch5.mean': f(100 * M.mean(M.regions.map(x => x.rise)), 0), 'ch5.n': f(M.regions.length),
    'ch6.heads': f(v.heads), 'ch6.pct': f(100 * v.heads / v.total, 0), 'ch6.spct': f(100 * s.heads / s.total, 0), 'ch6.june': f(100 * M.CLERGY_JUNE, 0),
    'ch7.places': f(F.places), 'ch7.dated': f(F.dated), 'ch7.links': f(F.links), 'ch7.both': f(F.both), 'ch7.same': f(F.same), 'ch7.back': f(F.back), 'ch7.guess': f(F.guessErr, 1), 'ch7.timed': f(F.timed), 'ch7.tmean': f(F.speedMean, 0), 'ch7.tmed': f(F.speedMedian, 0), 'ch7.samekm': f(F.sameKm, 0), 'ch7.e45': f(M.fear(45).err, 1), 'ch7.best': f(best), 'ch7.ebest': f(M.fear(best).err, 1),
    'ch10.level': sg(lk({}).r), 'ch10.luck': f(100 * lk({}).luck, 0), 'ch10.luckb': f(100 * lk({ noBrittany: true }).luck, 0), 'ch10.rise': sg(lk({ by: 'rise' }).r),
  };
};
