// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, D = M.DAY, L = M.litres;
  return {
    'ch2.share': f(D.blood / D.cardiac * 100), 'ch2.men': f(L(D.men)), 'ch2.women': f(L(D.women)), 'ch2.cup': f(L(D.cupMl / 2)), 'ch2.nfp': f(55 - 15 - 30),
    'ch3.salt': f(M.saltKg(180), 1), 'ch3.glu': f(180 * D.glucose * D.glucoseG / 1000), 'ch3.one': f(M.saltKg(180) * 10),
    'ch4.ff': f(M.FF * 100), 'ch5.four': f(M.loopLimit(4, 200)), 'ch6.min': f(M.DUCT.start / 1200 * 100), 'ch8.hco3': f(D.hco3 * 180),
    'ch9.donor': f(M.reserve({ share: 0.5, harder: true }).filter * 100)
  };
};
