// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, L = o => M.ledger(o).total, S = M.fuel(M.FUELS.sugar), F = M.fuel(M.FUELS.fat), A = M.fuel(M.FUELS.alcohol);
  const max = L({ rule: 'ring8' }), low = L({ rule: 'ring8', leak: 0.2 });
  const kg = (kcal, perGlucose, mito) => f(M.turnover({ kcal, perGlucose, mito }).kg);
  const palm = 112.9;                                        // ATP per palmitate, Mookerjee et al. 2017
  return {
    'ch2.std': f(-M.atpValue({ ratio: 1, pi: 1 }), 1), 'ch2.cell': f(M.COST), 'ch2.mult': f(M.GLC.dH / M.COST),
    'ch2.restLo': kg(1800, low, 0.9), 'ch2.restHi': kg(1800, max, 1), 'ch2.dayLo': kg(2900, low, 0.9), 'ch2.dayHi': kg(2900, max, 1),
    'ch2.wLo': kg(2030, low, 0.9), 'ch2.wHi': kg(2030, max, 1),   // 60 kg woman, see tests
    'ch5.ph': f(M.mvPerPH()), 'ch5.got': f(M.battery({ mv: 170, dpH: 0 }).got), 'ch5.each': f(M.battery({ mv: 170, dpH: 0 }).each, 1),
    'ch6.h8': f(M.motor({ ring: 8 }).per, 1), 'ch6.h14': f(M.motor({ ring: 14 }).per, 1), 'ch6.all': f(M.perAtp('mito'), 1),
    'ch7.full': f(max, 1), 'ch7.cheap': f(L({ rule: 'ring8', shuttle: 'cheap' }), 1), 'ch7.leak': f(low, 1),
    'ch7.effStd': f(32 * 30.5 / M.GLC.dH * 100), 'ch7.effCell': f(32 * M.COST / M.GLC.dH * 100),
    'ch9.sugar': f(S.meas, 1), 'ch9.fat': f(F.meas, 1), 'ch9.alc': f(A.meas, 1), 'ch9.eS': f(S.e), 'ch9.eF': f(F.e), 'ch9.eA': f(A.e),
    'ch9.ratio': f((palm / F.m) / (max / S.m), 1), 'ch9.ox': f((max / 12 / (palm / 46) - 1) * 100),
  };
};
