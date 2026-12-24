// Prose numbers computed from models.js ({=name} in content.*.md).
const Q = require('./data.js');
module.exports = M => {
  const f = M.fmt, lo = M.fold({ prf: 320 }), hi = M.fold({ prf: 1300 }), w = M.walk(Q, M.decode(Q), 60), r = (z, k) => f(M.rain(z, k), 0);
  return {
    'ch1.us': f(M.delay(1e5) * 1e6, 0),
    'ch2.reach': f(M.echo({}).reach, 0), 'ch2.reach16': f(M.echo({ times: 16 }).reach, 0), 'ch2.one': f(M.snr1(), 2), 'ch2.dwell': f(M.snr1() * M.ASR.pulses, 0),
    'ch3.p64': f(100 * M.pd(64 * M.un(-8), 1e-4), 0),
    'ch4.r5': f(M.resolve('sweep', 5e6), 0), 'ch4.nws': f(M.range(1.57e-6), 0),
    'ch5.lowr': f(lo.rmax, 0), 'ch5.lowv': f(lo.vmax * 3.6, 0), 'ch5.highr': f(hi.rmax, 0), 'ch5.highv': f(hi.vmax * 3.6, 0),
    'ch6.a40': r(40, 'mp'), 'ch6.b40': r(40, 'conv'), 'ch6.c40': r(40, 'trop'), 'ch6.a50': r(50, 'mp'), 'ch6.b50': r(50, 'conv'), 'ch6.c50': r(50, 'trop'),
    'ch6.h100': f(M.beam(100), 1), 'ch6.h200': f(M.beam(200), 1),
    'ch7.tone': f(M.tone(50) / 1e6, 0), 'ch7.res': f(100 * M.CL / (2 * M.CAR.B), 2), 'ch7.lam': f(M.carLam * 1e3, 1), 'ch7.v': f(M.carV, 0),
    'ch8.real': f(M.S1.lam / 12.3 * 880, 0), 'ch8.half': f(M.S1.lam * 50, 1), 'ch8.n': f(w.mm / (M.S1.lam * 500), 0), 'ch8.mm': f(w.mm / 10, 0)
  };
};
