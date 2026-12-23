// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, km = (x, d) => f(x / 1000, d), A = M.ascent(), S = n => M.stages({ n }), one = S(1), two = S(2);
  const up = M.ascent({ tilt: 90, up: 90, end: 90 }), at = (s, i) => A.ev.filter(e => e.s === s)[i];
  const e1 = at(1, 1), e2 = at(2, 0), e3 = at(2, 2), geo = M.transfer(), moon = M.transfer({ h2: 384400e3 - M.RE });
  const N = o => M.nozzle(o), R = o => M.reuse(o || {}), LEO = 400e3, prop1 = 100 * (1 - one.r), dry1 = prop1 * 0.08 / 0.92;
  const vG = Math.sqrt(M.MU / M.RE), hop = M.kePerKg(M.vHop(LEO)), orb = M.kePerKg(M.vCirc(LEO));
  return {
    'ch1.v1': km(M.throws({ R: 3, n: 1 }).v, 2), 'ch1.v5': km(M.throws({ R: 3, n: 5 }).v, 2), 'ch1.v100': km(M.throws({ R: 3, n: 100 }).v, 2), 'ch1.lim': km(M.dv(3000, 3), 2),
    'ch2.k2': f(Math.log(2) / -Math.log(0.99), 0), 'ch2.k10': f(Math.log(10) / -Math.log(0.99), 0), 'ch2.ln2': f(Math.log(2), 3), 'ch2.ln10': f(Math.log(10), 3),
    'ch2.r': f(M.ratio(9300, 3300), 1), 'ch2.p': f(100 * (1 - 1 / M.ratio(9300, 3300)), 0), 'ch2.rh': f(M.ratio(9300, 4300), 1), 'ch2.ph': f(100 * (1 - 1 / M.ratio(9300, 4300)), 0), 'ch2.d2': km(M.dv(3000, 2), 2),
    'ch3.v1': km(vG, 1), 'ch3.fall': f(M.drop(0, vG), 1), 'ch3.v400': km(M.vCirc(LEO), 1), 'ch3.kmh': f(Math.round(M.vCirc(LEO) * 3.6 / 1000) * 1000, 0), 'ch3.hop': km(M.vHop(LEO), 1), 'ch3.eh': f(hop / 1e6, 1), 'ch3.eo': f(orb / 1e6, 1), 'ch3.sh': f(100 * hop / (hop + orb), 0),
    'ch3.g': f(100 * M.gAt(LEO) / M.gAt(0), 0), 'ch3.min': f(M.period(LEO) / 60, 0), 'ch3.esc': km(M.vEsc(0), 1), 'ch3.eq': f(2 * Math.PI * 6378137 / 86164, 0),
    'ch4.p1': f(prop1, 1), 'ch4.l1': f(100 - prop1, 1), 'ch4.d1': f(dry1, 1), 'ch4.p2a': f(100 * two.bars[0].prop, 1), 'ch4.d2a': f(100 * two.bars[0].dry, 1), 'ch4.l2a': f(100 * two.f, 1), 'ch4.pay2': f(100 * two.pay, 1), 'ch4.pay3': f(100 * S(3).pay, 1), 'ch4.pay4': f(100 * S(4).pay, 1),
    'ch4.h1': f(100 * M.stages({ n: 1, c: 4300 }).pay, 1),
    'ch5.t': f(A.t, 0), 'ch5.id': f(A.L.ideal, 0), 'ch5.gr': f(A.L.grav, 0), 'ch5.dr': f(A.L.drag, 0), 'ch5.st': f(A.L.steer, 0), 'ch5.pr': f(A.L.press, 0), 'ch5.v': f(A.v, 0), 'ch5.vi': f(A.vi, 0), 'ch5.rot': f(A.vi - A.v, 0), 'ch5.m': km(A.m, 1), 'ch5.xo': km(A.x, 0),
    'ch5.v1': f(e1.v, 0), 'ch5.x1': km(e1.x, 0), 'ch5.z2': km(e2.z, 0), 'ch5.v2': f(e2.vi, 0), 'ch5.v3': f(e3.vi, 0), 'ch5.z3': km(e3.z, 0), 'ch5.q': f(A.qMax / 1000, 1), 'ch5.tq': f(A.tq, 0),
    'ch5.upg': f(up.L.grav, 0), 'ch5.upz': f(Math.round(up.apo / 1e5) * 100, 0), 'ch5.tw': f((13260 * 2980 - 50.5 * 101325) / (2899008 * 9.80665), 2),
    'ch6.f1': f(100 * N({ e: 16, h: 0 }).cf / N({ e: 16 }).vac, 0), 'ch6.rs': f(100 * N({ e: 69, h: 0, pc: 2994 * 6894.757 }).cf / N({ e: 69, pc: 2994 * 6894.757 }).vac, 0), 'ch6.b0': f(M.bestBell({ h: 0 }), 0), 'ch6.b10': f(M.bestBell({ h: 10e3 }), 0), 'ch6.b20': f(M.bestBell({ h: 20e3 }), 0),
    'ch6.jet': f(265 * M.G0 / 1000, 1),
    'ch7.d1': km(geo.d1, 2), 'ch7.d2': km(geo.d2, 2), 'ch7.sum': km(geo.sum, 2), 'ch7.hr': f(geo.half / 3600, 1), 'ch7.v1': km(geo.v1, 2), 'ch7.v2': km(geo.v2, 2), 'ch7.fuel': f(100 * geo.fuel, 0),
    'ch7.tli': km(M.vOn(M.RE + 320900, M.RE + 320900, 384400e3), 2), 'ch7.half': km(M.vOn(M.RE + 320900, M.RE + 320900, 384400e3 / 2), 2), 'ch7.esc': km(M.vEsc(320900), 2), 'ch7.mday': f(moon.half / 86400, 0),
    'ch8.deo': f(Math.round(M.deorbit(LEO, 60e3) / 10) * 10, 0), 'ch8.leo': f(orb / 1e6, 0), 'ch8.moon': f(M.kePerKg(M.CM.v) / 1e6, 0), 'ch8.tnt': f(orb / 4.184e6, 0), 'ch8.v': km(M.CM.v, 1), 'ch8.stop': f(Math.round(M.CM.v ** 2 / 2 / (6.56 * M.G0) / 5e4) * 50, 0), 'ch8.bst': f(100 * (e1.v / M.vCirc(LEO)) ** 2, 0),
    'ch9.r1': f(R({ n: 1 }).now, 0), 'ch9.r2': f(R({ n: 2 }).now, 0), 'ch9.r10': f(R().now, 0), 'ch9.r40': f(R({ n: 40 }).now, 0), 'ch9.fl': f(R().floor, 0), 'ch9.e40': f(R({ loss: 0.4 }).even, 0), 'ch9.up': f(100 * 40 / R().launch(40), 0),
  };
};
