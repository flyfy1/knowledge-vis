// Prose numbers computed from models.js ({=name} in content.*.md). Large counts are per language { zh, en }.
module.exports = M => {
  const f = M.fmt, g = M.curve('ngc3198', 0.5, 0, 5), R = M.D.GAL.ngc3198.pts, last = R[R.length - 1], KLY = 3.26156;
  const zw = M.zwicky(8e11, 1e24), vr = 1000 / zw, dist = 0.023997 * M.C_SI / 1e3 / M.H0 * KLY;   // million light-years; redshift of Coma from NED
  const L = M.lensDist(0.042, 0.406), D = L.l * L.s / L.ls, ring = M.ringMass(2.5, L.l, L.s, L.ls), as = Math.PI / 648000;
  const B = M.lensDist(0.296, 1), k100 = M.crit(B.l, B.s, B.ls) * Math.PI * 0.01, see = [5.5 + 0.54, 2.7 + 0.58], bul = [0.36, 0.20].map((k, i) => k * k100 / 1e12 / see[i]);
  const eV = 1.602177e-19, rhoLoc = 0.3e9 * eV / M.C_SI ** 2 * 1e6, rhoC = 3 * (M.H0 * 1e3 / (M.KPC * 1e3)) ** 2 / (8 * Math.PI * M.G_SI), rhoL = 0.685 * rhoC, rhoM = 0.315 * rhoC;
  const C = M.D.CAMB, peak = (a, lo, hi) => Math.max(...a.filter((_, i) => C.l0 + i * C.dl >= lo && C.l0 + i * C.dl <= hi)), md = M.mond('ngc3198', 0.5, M.A0);
  return {
    'ch1.sun': f(M.weigh(29.8, 1.496e11) / 1e30, 2),
    'ch2.kly': { zh: f(last[0] * KLY / 10, 1) + ' 万', en: f(Math.round(last[0] * KLY) * 1000, 0) }, 'ch2.kpc': f(last[0], 2), 'ch2.inside': { zh: f(g.inside / 1e8, 0) + ' 亿个', en: f(g.inside / 1e9, 1) + ' billion' }, 'ch2.vis': { zh: f(g.vis / 1e8, 0) + ' 亿', en: f(g.vis / 1e9, 1) + ' billion' }, 'ch2.ratio': f(g.ratio, 1),
    'ch3.zw': f(zw, 0), 'ch3.vr': f(vr, 1), 'ch3.sq': f(vr * vr, 0), 'ch3.sq3': f(3 * vr * vr, 0), 'ch3.dist': { zh: f(dist / 100, 1), en: f(Math.round(dist / 10) * 10, 0) }, 'ch3.far': f(dist / 45, 0), 'ch3.now': f(1 / 0.15, 1),
    'ch4.coin': { zh: f(Math.round(0.0125 / (2.5 * as) / 10) * 10, 0), en: f(Math.round(0.01213 / (2.5 * as) / 10) * 10, 0) }, 'ch4.rad': f(2.5 * as * 1e5, 2), 'ch4.d': f(D, 0), 'ch4.dm': f(D * M.KPC * 1e3 / 1e24, 1), 'ch4.m': { zh: f(Math.round(ring / 1e9) * 10, 0), en: f(ring / 1e9, 0) },
    'ch5.s': f((0.36 + 0.20) * k100 / 1e12 / (0.54 + 0.58), 0), 'ch5.r': f((bul[0] + bul[1]) / 2, 0),
    'ch6.obs': f(2518 / 2586 * 100, 0) + '%', 'ch6.none': f(peak(C.none, 1100, 1300) / peak(C.none, 700, 850) * 100, 0) + '%', 'ch6.share': f(0.12 / 0.1424 * 100, 0), 'ch6.bbn': '0.02205', 'ch6.cmb': '0.02237', 'ch6.diff': f((0.02237 / 0.02205 - 1) * 100, 1),
    'ch7.dens': { zh: f(rhoLoc / rhoM / 1e4, 0), en: f(Math.round(rhoLoc / rhoM / 1e4) * 1e4, 0) },
    'ch7.none': f(M.grow(0, 1).times, 0),
    'ch8.rs': f(2 * M.G_SI * 1e14 / M.C_SI ** 2 * 1e13, 1), 'ch8.nax': f(0.3e9 / 3.3e-6 / 1e12, 0), 'ch8.nwimp': f(0.3 / 40 * 1000, 1), 'ch8.au': f(4 / 3 * Math.PI * 1.496e11 ** 3 * rhoLoc / 1e12, 1),
    'ch9.reach': f(M.reach(40, 4.2) / 1e-48, 1),
    'ch10.year': f(Math.round(1.4 / M.A0 / 3.15576e7 / 10) * 10, 0), 'ch10.mb': { zh: f(g.vis / 1e8, 0), en: f(g.vis / 1e9, 1) }, 'ch10.flat': f(md.flat, 0), 'ch10.cl': f(2.02e-9 / 1.2e-10, 0), 'ch10.over': f(md.end.all - md.end.v, 0),
    'ch11.prot': f(rhoL / 1.67262e-27, 1), 'ch11.denser': { zh: f(rhoLoc / rhoL / 1e4, 0), en: f(Math.round(rhoLoc / rhoL / 1e4) * 1e4, 0) },
  };
};
