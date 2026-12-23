// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, alt = M.A_GPS - M.AE, far = Math.sqrt(M.A_GPS ** 2 - M.AE ** 2), g = b => M.planeGuess(b), S = k => M.dop(M.SKIES[k]);
  const B = o => M.budget(o || {}), st = M.street(), us = x => f(M.usDay(x), 1);
  const all = M.relFix({ mode: 'all', days: 1 }), mon = M.relFix({ mode: 'all', days: 30 }), one = M.relFix({ mode: 'one', days: 1 }), hr = M.relFix({ mode: 'one', days: 1 / 24 }), ecc = M.relFix({ mode: 'ecc' });
  const each = Array.from({ length: all.n }, (_, k) => M.relFix({ mode: 'one', days: 1, which: k }).err); // each visible satellite in turn left uncorrected
  // ch7.room: the broadcast clock-rate field a_f1 is 16 bits, two's complement, step 2^-43 s/s (IS-GPS-200N table 20-I), so it reaches 2^-28
  // ch7.fill: the clock-offset field a_f0 is 22 bits, step 2^-31 s, so it reaches 2^-10 s
  const seen = M.sky(M.HERE.lat, M.HERE.lon, M.HERE.t, M.HERE.mask);
  const T = o => M.tunnel(o || {}), t0 = T(), t1 = T({ imu: false }), t3 = T({ map: true, beacon: true });
  return {
    'ch1.alt': f(Math.round(alt / 1e5) * 100, 0), 'ch1.ms0': f(alt / M.C * 1000, 0), 'ch1.ms1': f(far / M.C * 1000, 0), 'ch1.v': f(Math.sqrt(M.GM / M.A_GPS) / 1000, 1),
    'ch2.x0': f(g(0).x, 2), 'ch2.y0': f(g(0).y, 2), 'ch2.d0': f(Math.hypot(g(0).x, g(0).y), 2), 'ch2.d1': f(Math.hypot(g(1).x, g(1).y), 2), 'ch2.us': f(2000 / M.C * 1e6, 1),
    'ch3.w': f(Math.round(10 ** (-M.snr(0) / 10)), 0), 'ch3.db': f(-M.snr(0), 0), 'ch3.chip': f(M.CHIP, 0), 'ch3.km': f(M.C * 1e-3 / 1000, 0),
    'ch4.h0': f(S('open').h, 1), 'ch4.v0': f(S('open').v, 1), 'ch4.h1': f(S('bunch').h, 0), 'ch4.h2': f(S('street').h, 1), 
    'ch5.tecu': f(M.TEC1, 2), 'ch5.raw': f(B().raw, 1), 'ch5.r50': f(B().r50, 1), 'ch5.r95': f(B().r95, 1), 'ch5.st95': f(Math.round(B({ hdop: Number(f(S('street').h, 1)) }).r95 / 10) * 10, 0), 'ch5.k': f(M.IF.k, 1), 'ch5.d95': f(B({ rx: 'dual' }).r95, 1), 'ch5.s95': f(B({ tec: 80 }).r95, 0), 'ch5.sd95': f(B({ tec: 80, rx: 'dual' }).r95, 1), 'ch5.flip': f(M.dualFlip().noise, 1), 'ch5.flipT': f(M.dualFlip().tec, 0), 'ch5.q95d': f(B({ noise: 0.5, rx: 'dual' }).r95, 1), 'ch5.q95m': f(B({ noise: 0.5 }).r95, 1), 'ch5.q': f(M.KP(0.95) / M.KP(0.5), 1), 'ch5.q68': f(M.KP(0.68) / M.KP(0.5), 1),
    'ch6.x': f(Math.abs(st.across), 0), 'ch6.extra': f(Math.max(...st.R.map(r => r.extra)), 0), 'ch6.ns': f(st.R.find(r => r.kind === 'echo').extra / M.C * 1e9, 0),
    'ch7.g': us(M.REL.grav), 'ch7.v': us(M.REL.speed), 'ch7.spin': us(M.REL.spin), 'ch7.net': us(M.REL.net), 'ch7.km': f(all.shift / 1000, 1), 'ch7.err': f(all.err * 100, 0), 'ch7.errm': f(mon.err, 1), 'ch7.km30': f(mon.shift / 1000, 0), 'ch7.move': f(Math.max(...seen.map(s => { const a = M.satPos(s.i, -1), b = M.satPos(s.i, 1); return Math.hypot(...a.map((v, j) => b[j] - v)) / 2; })) * M.REL.net * M.DAY * 100, 0), 'ch7.fill': f(2 ** -10 / (M.REL.net * M.DAY), 0), 'ch7.one': f(one.err / 1000, 1), 'ch7.hr': f(Math.round(hr.err / 10) * 10, 0), 'ch7.ecc': f(ecc.err, 0), 'ch7.em': f(Math.abs(M.eccTerm(0.02, Math.PI / 2)) * M.C, 0), 'ch7.ens': f(Math.abs(M.eccTerm(0.02, Math.PI / 2)) * 1e9, 0), 'ch7.nts': f(442.5e-12 * 86400e6, 1), 'ch7.times': f(Math.round(M.usDay(M.REL.net) * 1000 / 30 / 100) * 100, 0), 'ch7.lo': f(Math.min(...each) / 1000, 0), 'ch7.hi': f(Math.max(...each) / 1000, 0), 'ch7.room': f(2 ** -28 / M.REL.net, 0),
    'ch8.s': f(t0.secs, 0), 'ch8.a0': f(t1.worst[0], 0), 'ch8.a1': f(t0.worst[0], 0), 'ch8.c1': f(t0.worst[1], 0), 'ch8.a3': f(t3.worst[0], 0),
    'ch10.wl': f(M.C / M.L1 * 100, 0), 'ch10.gal': f(Math.round((29599801 - M.AE) / 1e5) * 100, 0)
  };
};
