// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, s = M.sig, W = M.FLUID.water, H = M.FLUID.honey;
  const card = k => M.FLUID[k].mu * 0.01 / 0.001 * 0.01; // 10 × 10 cm card, 1 mm film, 1 cm/s
  const T = M.tap(0.3, 0.015, 0.2), V = M.venturi({ Q: 0.5e-3, D2: 0.01, fric: false });
  const needle = R => M.poiseuille(R, 1, 0.013, W.mu); // flow per pascal
  const pr = R => 1e-6 / 30 / needle(R);
  const fog = M.fall('rain', 1e-5), r1 = M.fall('rain', 1e-3), r48 = M.fall('rain', 4.8e-3);
  const P = M.plate('air', 5, 0.3), S = M.plate('water', 7, 300), B = M.BENCH;
  return {
    'ch1.cardH': f(card('honey'), 1),
    'ch1.cardW': f(card('water'), 4),
    'ch1.h13': f(M.HONEY_T[0][1], 0),
    'ch1.h48': f(M.HONEY_T[4][1], 1),
    'ch1.t90h': f(M.shear('honey', 1).t90 * 1000, 1),
    'ch1.t90a': f(M.shear('air', 1).t90, 1),
    'ch1.t90w': f(M.shear('water', 1).t90, 0),
    'ch1.nuRatio': f(M.FLUID.air.nu / W.nu, 0),
    'ch2.v': f(T.v, 1),
    'ch2.d': f(T.d * 1000, 1),
    'ch3.v1': f(V.in.v, 2),
    'ch3.v2': f(V.thr.v, 2),
    'ch3.ideal': f(V.drop / 1000, 1),
    'ch3.head': f(V.drop / W.rho / M.G, 1),
    'ch5.needle': f(pr(1e-4) / 1000, 0),
    'ch5.needle2': f(pr(0.5e-4) / 1000, 0),
    'ch5.atm': f(pr(0.5e-4) / 101325, 1),
    'ch5.r80': f(Math.pow(0.8, 4) * 100, 0),
    'ch6.tap': s(M.pipe({ ...W, D: 0.015, V: 1 }).Re, 2),
    'ch6.honey': s(M.pipe({ ...H, D: 0.015, V: 0.01 }).Re, 2),
    'ch6.rey': s(M.pipe(M.REY).Re, 3),
    'ch7.st': f(B.st100, 2),
    'ch7.st3': f(B.st100, 3),
    'ch7.per': f(1 / B.st100, 1),
    'ch7.cd20': f(B.cd20, 2),
    'ch7.cd100': f(B.cdMax100, 2),
    'ch7.err': f((B.cdMax100 / B.ref.cdMax100 - 1) * 100, 1),
    'ch8.fog': f(fog.v * 1000, 0),
    'ch8.fogH': f(100 / fog.v / 3600, 0),
    'ch8.r1': f(r1.v, 1),
    'ch8.jump': s(r1.v / fog.v, 2),
    'ch8.over': f((r48.v / 9.07 - 1) * 100, 0),
    'ch9.re': s(P.Re, 2),
    'ch9.d': f(P.d99 * 1000, 1),
    'ch9.ship': f(S.cTur / S.cLam, 0),
    'ch9.cdA': f(M.cdSphere(3.3e5), 1),
  };
};
