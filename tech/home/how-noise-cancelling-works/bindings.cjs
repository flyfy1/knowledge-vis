// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, deg = x => x * 180 / Math.PI, t = 100e-6;
  const cup = M.cup(), lp = M.loop(), ad = (kind, late) => f(M.adapt({ kind, late }).final, 0);
  const on = s => M.worn({ sound: s }), off = s => M.worn({ sound: s, on: false });
  return {
    'ch2.p10': f(deg(M.phaseFor(10)), 0), 'ch2.p20': f(deg(M.phaseFor(20)), 1), 'ch2.p30': f(deg(M.phaseFor(30)), 1),
    'ch2.a30': f(100 * M.undB(-30), 0),

    'ch3.p100': f(deg(M.phase(100, t)), 1), 'ch3.r100': f(M.residual(1, M.phase(100, t)), 3), 'ch3.d100': f(M.reduction(100, t, 1), 0),
    'ch3.p1000': f(deg(M.phase(1000, t)), 0), 'ch3.r1000': f(M.residual(1, M.phase(1000, t)), 2), 'ch3.d1000': f(M.reduction(1000, t, 1), 1),
    'ch3.f20': f(M.freqFor(20, t), 0), 'ch3.f10': f(M.freqFor(10, t), 0), 'ch3.be': f(M.breakEven(t), 0),
    'ch3.mm': f(M.SOUND * t * 100, 1), 'ch3.w100': f(M.SOUND / 100, 2), 'ch3.w1000': f(M.SOUND / 1000 * 100, 0),
    'ch3.tauA': '86', 'ch3.gA': '92', 'ch3.mA': f(M.misfit('a', 86e-6, 0.92), 1), 'ch3.mB': f(M.misfit('b', 40e-6, 0.95), 1), 'ch3.mC': f(M.misfit('c', 234e-6, 0.80), 1),

    'ch4.dv': f(cup.dV * 1e9, 1), 'ch4.move': f(cup.move * 1e6, 1), 'ch4.q100': f(M.quietRadius(10, 100) * 100, 0),
    'ch4.w4': f(M.SOUND / 100 / 4 * 100, 0), 'ch4.z100': f(M.SOUND / 100 / 10 * 100, 0), 'ch4.z1000': f(M.SOUND / 1000 / 10 * 100, 1),

    'ch5.t2': f(0.02 / M.SOUND * 1e6, 0), 'ch5.t5': f(0.05 / M.SOUND * 1e6, 0), 'ch5.ts': f(1e6 / M.FS, 1),

    'ch6.low': f(lp.low, 0), 'ch6.fp': f(lp.fPeak / 1000, 0), 'ch6.peak': f(lp.peak, 0),
    'ch6.lim1': f(M.loopLimit({ tau: 100e-6, f0: M.LOOP.f0 }).k, 0), 'ch6.lim2': f(M.loopLimit({ tau: 200e-6, f0: M.LOOP.f0 }).k, 0),

    'ch7.hum1': ad('hum', 1), 'ch7.rum1': ad('rumble', 1), 'ch7.his1': ad('hiss', 1), 'ch7.hum4': ad('hum', 4), 'ch7.rum4': ad('rumble', 4),
    'ch7.s0': f(M.SETTLE.min, 0), 'ch7.s1': f(M.SETTLE.max, 0),

    'ch8.cab': f(on('cabin').drop - off('cabin').drop, 0), 'ch8.voi': f(on('voice').drop - off('voice').drop, 0),
    'ch8.rise': f(M.voiceOver({ on: true }) - M.voiceOver({ on: false }), 0),

    'ch9.n1': f(M.notch(1e-3), 0), 'ch9.n2': f(M.notch(1e-4), 0), 'ch9.r6': f(M.ripple(6), 0), 'ch9.r20': f(M.ripple(20), 1),
    'ch10.h90': f(M.hours(90), 1)
  };
};
