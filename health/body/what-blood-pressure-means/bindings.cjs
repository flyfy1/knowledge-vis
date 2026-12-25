// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, blood = 1060 * 9.81 / 133.322; // mmHg under one metre of blood
  const b = M.wave(), st = M.wave(M.PRESET.stiff), c40 = M.coronary(0.4), c70 = M.coronary(0.7), c0 = M.coronary(0), S = M.trial('sprint');
  const wrong = (n, lift) => f(M.average({ mean: 134, n, lift }).wrong * 100);
  return {
    'ch1.col': f(120 / blood, 1),
    'ch1.hales': f(Math.round(99 * 0.0254 * blood / 10) * 10),
    'ch1.e72': f(M.cuff({ rate: 3, HR: 72 }).worst, 1),
    'ch1.e40': f(M.cuff({ rate: 3, HR: 40 }).worst, 1),
    'ch2.sys': f(b.sys), 'ch2.dia': f(b.dia), 'ch2.mean': f(b.mean), 'ch2.ssys': f(st.sys), 'ch2.sdia': f(st.dia),
    'ch3.r95': f((M.resist(0.95) - 1) * 100), 'ch3.r90': f((M.resist(0.9) - 1) * 100),
    'ch5.a40': f(c40.area * 100), 'ch5.k40': f(c40.max / c0.max * 100), 'ch5.a70': f(c70.area * 100), 'ch5.k70': f(c70.max / c0.max * 100),
    'ch6.w1': wrong(1), 'ch6.w6': wrong(6), 'ch6.l6': wrong(6, 10),
    'ch8.low': f(S.low), 'ch8.high': f(S.high), 'ch8.few': f(S.fewer), 'ch8.rel': f(S.rel),
    'ch11.arm': f(0.1 * blood, 1)
  };
};
