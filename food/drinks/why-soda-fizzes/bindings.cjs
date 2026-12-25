// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, b = (v, T) => M.bottle(v, T), c20 = b(3.5, 20);
  const rc = T => M.survive(1, T, 6.5).rc, vol = (c, T, h) => Math.pow(M.rise(c, T, h).d, 3);
  // champagne test: 750 mL and 25 mL of space, 12 °C, 6 atm at the start; one opening, then 500 or 250 mL left
  const champ = ml => { const T = 12, VL = ml / 1000, VG = 0.775 - VL, k = M.kH(T), P0 = 6; return P0 * k * VL / (k * VL + M.gas(T) * VG); };
  return {
    'ch2.gl': f(3.5 * M.VOL, 1),
    'ch2.cold': f(M.kH(4) / M.kH(20), 1),
    'ch2.p4': f(b(3.5, 4).P, 1),
    'ch2.p20': f(c20.P, 1),
    'ch2.can35': f(c20.P - M.ATM, 1),
    'ch2.can4': f(b(4, 20).P - M.ATM, 1),
    'ch2.fr35': f(c20.P - b(3.5, 4).P, 1),
    'ch2.fr4': f(b(4, 20).P - b(4, 4).P, 1),
    'ch3.total': f(c20.total / 2, 1),
    'ch3.in': f(100 - 100 * c20.share, 0),
    'ch3.out': f(100 * c20.share, 0),
    'ch3.c': f(c20.inDrink, 1),
    'ch3.h': f(M.hold(20), 1),
    'ch4.r4': f(rc(4), 1),
    'ch4.r20': f(rc(20), 1),
    'ch5.ratio': f(vol(5.2, 6, 10) / vol(8, 10, 10), 2),
    'ch11.k4': f(M.flat(50, 4, 1).keep, 0),
    'ch11.k20': f(M.flat(50, 20, 1).keep, 0),
    'ch11.ch500': f(champ(500), 1),
    'ch11.ch250': f(champ(250), 1),
  };
};
