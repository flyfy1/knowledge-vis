// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, out = M.mean(M.TOE.contact), inn = M.mean(M.TOE.flight), door = 20 * 0.8 ** 2 / 3;
  const L = M.TOP.I3 * 20 * M.TAU, day = M.LOD, big = M.VELA.filter(v => v[1] > 1000), t = k => f(M.roll({ k: M.ROLL[k], deg: 5 }).time, 2);
  return {
    'ch3.out': f(out, 2), 'ch3.in': f(inn, 2), 'ch3.ratio': f(out / inn, 1), 'ch3.rev': f(1800 / 360, 0),
    'ch4.door': f(door, 2), 'ch4.alpha': f(20 * 0.8 / door, 2),
    'ch5.ball': t('ball'), 'ch5.disc': t('disc'), 'ch5.hollow': t('hollow'), 'ch5.ring': t('ring'), 'ch5.grip': f(Math.ceil(M.roll({ k: 1, deg: 10 }).grip * 100) / 100, 2),
    'ch6.sleep': f(M.sleepRev, 0),
    'ch7.l': f(L, 4), 'ch7.tau': f(M.TOP.tip, 3), 'ch7.add': f(M.TOP.tip * 0.01, 5), 'ch7.part': f(M.TOP.tip * 0.01 / L * 100, 1) + '%', 'ch7.deg': f(M.TOP.tip * 0.01 / L / M.DEG, 1), 'ch7.rate': f(M.fast(20), 1), 'ch7.period': f(M.TAU / M.fast(20), 0),
    'ch7.earth': f(Math.round(M.PRECESS / 100) * 100, 0), 'ch7.arc': f(1296000 / M.PRECESS, 0),
    'ch8.gain': f(M.cycleGain(3), 0),
    'ch9.kmh': f(2.3 * 3.6, 0),
    'ch10.part': M.sci(M.inertiaPart(1), 1), 'ch10.short': f(1.6508, 2), 'ch10.now': f(day[day.length - 1], 2),
    'ch11.nu': f(M.NU, 1), 'ch11.n': f(M.VELA.length, 0), 'ch11.big': f(big.length, 0), 'ch11.days': f(M.undone(M.VELA[M.VELA.length - 1][1]), 0), 'ch11.share': f(M.velaShare() * 100, 1)
  };
};
