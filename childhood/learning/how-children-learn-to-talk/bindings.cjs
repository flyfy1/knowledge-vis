// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0) + '%', pn = x => f(x, 0);
  const E = M.tpExact(4);
  const N = { shape: 'normal' }, r16 = M.rate(N, 16), r24 = M.rate(N, 24);
  const en24 = M.wbRow('en', 24), en18 = M.wbRow('en', 18);
  const L = M.twoPredictors(M.WF.rYD, M.WF.rYO, M.WF.rDO);
  const W = M.wobble29();
  const c30 = M.corePreset(30), R30 = M.countBoth(c30);
  const o = k => M.overlap(M.PRESETS[k]);
  const wan = k => f(Math.round(M.hrTotal(k) / 1e4) * 1e4, 0); // four-year totals, rounded to the nearest 10,000
  return {
    'dg.stream.ac': f(E.across, 2), 'ch1.ac': f(E.across, 2),
    'ch1.r10': pc(M.meanRecall(4, 10, 120)), 'ch1.r20': pc(M.meanRecall(4, 20, 120)),
    'ch1.s45': f(45 / (M.SAFFRAN.tokens / (M.SAFFRAN.minutes * 60)), 0),
    'ch3.mu': f(M.CH3.mu, 1), 'ch3.sd': f(M.CH3.s, 1), 'ch3.r16': pn(r16), 'ch3.r24': pn(r24), 'ch3.x': f(r24 / r16, 1),
    'ch4.en10': pn(en24[2]), 'ch4.en90': pn(en24[6]), 'ch4.enx': f(en24[6] / en24[2], 0), 'ch4.en10a': pn(en18[2]), 'ch4.en90a': pn(en18[6]),
    'ch4.en50': pn(en24[4]), 'ch4.u50': pc(M.WB.en.under50at24, 1), 'ch4.zh50': pn(M.wbRow('zh', 24)[4]), 'ch4.tw50': pn(M.wbRow('tw', 24)[4]),
    // ch3's model reused: the difficulty centre that puts a child at the 90th / 10th percentile at 24 months
    'ch4.mulo': f(24 - M.FIT.s * M.PhiInv(en24[6] / M.CH3.N), 0), 'ch4.muhi': f(24 - M.FIT.s * M.PhiInv(en24[2] / M.CH3.N), 0),
    'ch4.sexd': f(M.WB.en.sexD, 2), 'ch4.sexr2': pc(M.WB.en.sexR2, 1),
    'ch5.y4p': wan('p'), 'ch5.y4w': wan('w'), 'ch5.y4s': wan('s'), 'ch5.gap': f(Math.round((M.hrTotal('p') - M.hrTotal('s')) / 1e4) * 1e4, 0),
    'dg.gap.p': wan('p'), 'dg.gap.w': wan('w'), 'dg.gap.s': wan('s'),
    'ch5.bd': f(L.bD, 2), 'ch5.bo': f(L.bO, 2), 'ch5.r2': pc(L.r2), 'ch5.lo': f(W.lo, 2), 'ch5.hi': f(W.hi, 2), 'ch5.neg': pc(W.neg),
    'ch5.k5': f(M.leftAfter(M.WF.rYD, 0.5), 2), 'ch5.kz': f(Math.sqrt(M.WF.rYD), 2),
    'ch6.pe': f(R30.pEng.p, 0), 'ch6.pt': f(R30.pTotal.p, 0), 'ch6.pc': f(R30.pConcept.p, 0), 'ch6.pm': f(M.percentileOf('en', 30, c30.mono).p, 0),
    'ch6.chance': f(M.chancePairs(c30.eng, c30.other), 0), 'ch6.pairs': pn(c30.both),
    'ch9.sex': f(M.PRESETS.sex, 2), 'ch9.sexo': pc(o('sex').ovl), 'ch9.sexp': pc(o('sex').ps),
    'ch9.noble': f(M.PRESETS.noble, 2), 'ch9.noblep': pc(o('noble').ps), 'ch9.coach': f(M.PRESETS.coach, 2), 'ch9.coachp': pc(o('coach').ps),
    'dg.scale.oom': f(Math.log10(M.FIG.scale.llm / M.FIG.scale.child5), 0),
  };
};
