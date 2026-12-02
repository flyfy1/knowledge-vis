// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral except the nuclide names and the
// large-time-span numbers, which are per language { zh, en }: zh writes 亿 / 万 (scripts/lib/num-format.cjs), en writes
// billion / million / plain digits, so the units stay in the prose of each language.
const NF = require('../../../scripts/lib/num-format.cjs');
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d == null ? 0 : d);
  const NAME = { sr90: { zh: '锶-90', en: 'strontium-90' }, cs137: { zh: '铯-137', en: 'caesium-137' }, am241: { zh: '镅-241', en: 'americium-241' }, pu240: { zh: '钚-240', en: 'plutonium-240' }, pu239: { zh: '钚-239', en: 'plutonium-239' }, tc99: { zh: '锝-99', en: 'technetium-99' }, np237: { zh: '镎-237', en: 'neptunium-237' }, i129: { zh: '碘-129', en: 'iodine-129' } };
  const E = M.fissionEnergy();
  const top = 365 * 86400, dh = t => M.decayHeat(t, top);
  const sf = M.spentFuel();
  const pol = M.feedbackPoles({ alphaT: -2e-5 });
  const pos = M.feedbackRun({ alphaT: 1e-5 });
  const L = o => M.lcoe(o);
  return {
    'ch1.n10': f(Math.pow(2, 10), 0), 'ch1.p10': f(M.remaining(10, 1) * 100, 3),
    'ch1.peak': f(M.daughterPeak(66, 6), 0), 'ch1.eq': f(M.eqRatio(66, 6), 1),
    'ch1.u238': { zh: NF.yi(M.HALF.u238, 2), en: NF.billion(M.HALF.u238, 2) }, 'ch1.u235': { zh: NF.yi(M.HALF.u235, 2), en: NF.million(M.HALF.u235, 0) }, 'ch1.i131': f(M.HALF.i131d, 2), 'ch1.cs137': f(M.HALF.cs137, 2),
    'ch2.mwd': f(E.mwdPerGram, 2), 'ch2.coal': f(E.coalKg / 1000, 1),
    'ch2.q105': pc(1 - M.extinction(1.05), 1) + '%', 'ch2.q110': pc(1 - M.extinction(1.10), 1) + '%',
    'ch2.g1001': f(M.growth(1.001, 1e-4, 1), 0), 'ch2.carnot': pc(M.carnot(285, 30), 0),
    'ch3.nH': f(M.collisions(1), 0), 'ch3.nD': f(M.collisions(2), 0), 'ch3.nC': f(M.collisions(12), 0), 'ch3.nU': f(M.collisions(238), 0),
    'ch3.maxC': pc(M.maxLoss(12), 0),
    'ch4.gen': f(M.meanGen(), 3), 'ch4.slow': f(M.meanGen() / M.KIN.Lam, 0),
    'ch4.T100': f(M.period(100e-5), 0), 'ch4.Tp100': f(M.period(100e-5, null, false), 1), 'ch4.e10': f(Math.exp(10), 0),
    'ch4.pj100': f(M.promptJump(100e-5), 2), 'ch4.n10': f(M.stepN(100e-5, 10), 2), 'ch4.T500': f(M.period(500e-5), 1), 'ch4.T800': f(M.period(800e-5) * 1000, 0),
    'ch5.dth': f(M.feedbackSteady({}).dth, 0), 'ch5.n': f(M.feedbackSteady({}).n, 2), 'ch5.crit1': f(pos.crit, 0),
    'ch5.p1': f(pol.re[0], 3), 'ch5.p2': f(pol.re[1], 2),
    'ch6.f1s': pc(dh(1), 1), 'ch6.mw1s': f(dh(1) * 3000, 0), 'ch6.f1h': pc(dh(3600), 1), 'ch6.mw1h': f(dh(3600) * 3000, 0),
    'ch6.f1d': pc(dh(86400), 2), 'ch6.f1w': pc(dh(7 * 86400), 2),
    'ch6.boil1h': f(M.boilOff(dh(3600) * 3000), 0), 'ch6.boil1d': f(M.boilOff(dh(86400) * 3000), 0),
    'ch7.l100': NAME[M.loudest(100)], 'ch7.l1e4': NAME[M.loudest(1e4)],
    'ch7.cs1000': f(M.yearsToFraction('cs137', 1e-3), 0), 'ch7.pu1000': { zh: NF.wan(M.yearsToFraction('pu239', 1e-3), 0), en: NF.num(Math.round(M.yearsToFraction('pu239', 1e-3) / 1e4) * 1e4, 0) },
    'ch7.mwd': f(sf.mwd, 0), 'ch7.t': f(sf.tonnes, 1), 'ch7.fis': f(sf.fissioned, 2), 'ch7.share': pc(sf.share, 1),
    'ch8.l6': f(L({}).total, 0), 'ch8.cap': pc(L({}).capShare, 0), 'ch8.idc': pc(L({}).idc / L({}).K, 0),
    'ch8.l12': f(L({ years: 12 }).total, 0), 'ch8.r3': f(L({ r: 0.03 }).total, 0), 'ch8.r10': f(L({ r: 0.10 }).total, 0),
  };
};
