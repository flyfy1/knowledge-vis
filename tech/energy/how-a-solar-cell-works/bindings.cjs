// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d == null ? 0 : d);
  const si = M.spectrumSplit(M.GAPS.si), sqSi = M.sq(M.GAPS.si), best = M.sqBest(1);
  const c = M.cellIV(), cI = M.cellIV({ rs: 0, rsh: Infinity }), c100 = M.cellIV({ G: 100 });
  const L = M.lossChain();
  const y = M.yieldOf(), des = M.yieldOf({ lat: 25, sky: 0.85, tilt: M.bestTilt({ lat: 25 }).tilt }), nor = M.yieldOf({ lat: 52, sky: 0.5, tilt: M.bestTilt({ lat: 52 }).tilt });
  const t = M.tandem(M.GAPS.pvkWide, M.GAPS.si), tb = M.tandemBestTop(M.GAPS.si, 2);
  return {
    'ch1.peak': f(M.peakEnergy(), 2), 'ch1.peakNm': f(M.nmOf(M.peakEnergy()), 0), 'ch1.nmSi': f(M.nmOf(M.GAPS.si), 0),
    'ch1.below': pc(si.below), 'ch1.therm': pc(si.therm), 'ch1.use': pc(si.usable),
    'ch1.useGe': pc(M.spectrumSplit(M.GAPS.ge).usable), 'ch1.belowWide': pc(M.spectrumSplit(M.GAPS.pvkWide).below),
    'ch2.jsc': f(c.jsc * 1000, 1), 'ch2.voc': f(c.voc, 3), 'ch2.ff': pc(c.ff), 'ch2.eff': pc(c.eff, 1),
    'ch2.effIdeal': pc(cI.eff, 1), 'ch2.rs2': pc(M.cellIV({ rs: 2 }).eff, 1), 'ch2.voc100': f(c100.voc, 3), 'ch2.g100': pc(c100.eff, 1),
    'ch3.bestEg': f(best.x, 2), 'ch3.best': pc(best.f, 1), 'ch3.si': pc(sqSi.eff, 1), 'ch3.siVoc': f(sqSi.voc, 2),
    'ch3.vloss': pc(sqSi.vloss, 1), 'ch3.ffloss': pc(sqSi.ffloss, 1), 'ch3.x1000': pc(M.sqBest(1000).f, 1),
    'ch4.p0': f(M.moduleMpp(0, true).P, 0), 'ch4.p50': f(M.moduleMpp(0.5, true).P, 0), 'ch4.po50': f(M.perturbObserve(0.5, true).P, 0),
    'ch4.po75': f(M.perturbObserve(0.75, true).P, 0), 'ch4.heat75': f(M.moduleMpp(0.75, true).heat, 0),
    'ch4.heatNo': f(M.moduleMpp(0.75, false).heat, 0), 'ch4.pNo': f(M.moduleMpp(0.75, false).P, 0),
    'ch4.tc': f(M.cellTemp(), 0), 'ch4.temp': pc(1 - L.temp, 0),
    'ch4.cell': pc(L.cell, 1), 'ch4.mod': pc(L.module, 1), 'ch4.ac': pc(L.ac, 1), 'ch4.pr': pc(L.pr, 0),
    'ch5.poa': f(y.poa, 0), 'ch5.kwh': f(y.kwh, 0), 'ch5.cf': pc(y.cf, 1), 'ch5.best': f(M.bestTilt({}).tilt, 0),
    'ch5.flat': f(M.yieldOf({ tilt: 0 }).kwh, 0), 'ch5.wall': f(M.yieldOf({ tilt: 90 }).kwh, 0),
    'ch5.desert': f(des.kwh, 0), 'ch5.cfDesert': pc(des.cf, 1), 'ch5.north': f(nor.kwh, 0), 'ch5.cfNorth': pc(nor.cf, 1),
    'ch6.jt': f(t.jTop / 10, 1), 'ch6.jb': f(t.jBot / 10, 1), 'ch6.e2': pc(t.eff2, 1), 'ch6.e4': pc(t.eff4, 1),
    'ch6.bestEg': f(tb.x, 2), 'ch6.best': pc(tb.f, 1), 'ch6.e150': pc(M.tandem(1.5, M.GAPS.si).eff2, 1),
    'ch7.cross': f(Math.ceil(M.crossYear()), 0), 'ch7.gain': pc(M.lifeRatio() - 1, 0), 'ch7.be': pc(M.breakEvenD(), 1),
    'ch7.gain1': pc(M.lifeRatio({ dT: 0.01 }) - 1, 0), 'ch7.r5': pc(M.lifeRatio({ dT: 0.05 }), 0),
    'ch7.t80Si': f(M.t80(M.LIFE.dSi), 0), 'ch7.t80T': f(M.t80(M.LIFE.dT), 0),
  };
};
