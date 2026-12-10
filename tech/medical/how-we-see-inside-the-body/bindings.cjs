// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d == null ? 0 : d);
  const sci = x => { const e = Math.floor(Math.log10(x)); return { m: f(x / Math.pow(10, e), 1), e: String(e) }; };

  // ch1
  const x60 = M.xray(), x30 = M.xray({ E: 30 }), x100 = M.xray({ E: 100 });
  // ch2: the slider's angle counts; the first count at which filtered beats plain back-projection
  const KS = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 45, 60, 90, 180];
  const run = (K, filter) => M.ctRecon({ K, filter }).rms;
  const bp180 = run(180, false), bp8 = run(8, false);
  const cross = KS.find(K => run(K, true) < run(K, false));
  const disc = M.ctRecon({ K: 180, filter: true, ells: M.DISC }), n = M.CT.n;
  // ch3
  const e = M.echo(), deep = e.echoes[1], first = e.echoes[0];
  // ch5
  const t1w = M.weighting(500, 15), t2w = M.weighting(4000, 100);
  const pml = sci(M.protonsPerMl()), xml = sci(M.protonsPerMl() * M.excess(1.5));
  // ch6
  const k32 = M.kspace({ K: 32 }), k64 = M.kspace({ K: 64 }), kSkip = M.kspace({ mode: 'skip' }), kEdge = M.kspace({ K: 16, mode: 'edges' });
  // ch9
  const ct = M.EXAMS.chestCT;

  return {
    'ch1.soft': pc(x60.soft, 1), 'ch1.hvl': f(x60.hvl, 1), 'ch1.con': pc(x60.boneContrast), 'ch1.con30': pc(x30.boneContrast),
    'ch1.soft30': pc(x30.soft, 2), 'ch1.con100': pc(x100.boneContrast), 'ch1.lung': f(x60.lungRatio, 1),
    'ch1.mammo': pc(M.transmit([['soft', 5]], 20), 1),
    'ch1.fat20': pc(1 - Math.exp(-(M.mu('soft', 20) - M.mu('fat', 20)))), 'ch1.fat60': pc(1 - Math.exp(-(M.mu('soft', 60) - M.mu('fat', 60))), 1),

    'ch2.bp': f(bp180, 2), 'ch2.bp8': f(bp8, 2), 'ch2.fbp1': f(run(1, true), 2), 'ch2.fbp4': f(run(4, true), 2), 'ch2.fbp32': f(run(32, true), 2),
    'ch2.fbp180': f(run(180, true), 2), 'ch2.cross': String(cross), 'ch2.disc': f(disc.img[(n / 2) * n + n / 2], 2), 'ch2.n': String(n),
    'ch2.hu': f(Math.round(x60.hu / 100) * 100, 0),

    'ch3.rAir': pc(M.reflect('liver', 'air'), 1), 'ch3.rFat': pc(M.reflect('fat', 'liver'), 2), 'ch3.rBone': pc(M.reflect('liver', 'bone')),
    'ch3.rCyst': pc(M.reflect('liver', 'cyst'), 2), 'ch3.t10': f(2 * 0.1 / M.C0 * 1e6, 0), 'ch3.fps': f(M.frameRate(15, 128), 0),
    'ch3.lines': f(M.C0 / 0.3, 0), 'ch3.t1': f(first.t, 1), 'ch3.t2': f(deep.t, 0), 'ch3.err': f(deep.shownDepth * 10 - deep.trueDepth * 10, 1),
    'ch3.err1': f(first.shownDepth * 10 - first.trueDepth * 10, 1), 'ch3.lv1': f(first.level, 0), 'ch3.lv2': f(deep.level, 0),
    'ch3.att5': f(2 * 0.5 * 5 * 10, 0), 'ch3.att3': f(2 * 0.5 * 3 * 10, 0), 'ch3.lam': f(e.wavelength, 2), 'ch3.lam10': f(M.C0 / 10e6 * 1000, 2),

    'ch4.fd': f(M.dopplerShift(5, 0.5, 60), 0), 'ch4.vny': f(M.nyquistSpeed(5, 8, 60), 1), 'ch4.prf': f(M.C0 / 0.16, 0),
    'ch4.fd4': f(M.dopplerShift(2, 4, 0), 0), 'ch4.alias': f(M.aliased(M.dopplerShift(2, 4, 0), M.C0 / 0.16), 0), 'ch4.vny2': f(M.nyquistSpeed(2, 8, 0), 1),
    'ch4.fd90': f(M.dopplerShift(5, 0.5, 90), 0),

    'ch5.f15': f(M.larmor(1.5), 1), 'ch5.f3': f(M.larmor(3), 1), 'ch5.f064': f(M.larmor(0.064), 1),
    'ch5.x15': f(M.excess(1.5) * 1e6, 1), 'ch5.x3': f(M.excess(3) * 1e6, 1), 'ch5.pm': pml.m, 'ch5.pe': pml.e, 'ch5.xm': xml.m, 'ch5.xe': xml.e,
    'ch5.t1fat': f(t1w.s.fat, 2), 'ch5.t1wm': f(t1w.s.wm, 2), 'ch5.t1gm': f(t1w.s.gm, 2), 'ch5.t1csf': f(t1w.s.csf, 2),
    'ch5.t2csf': f(t2w.s.csf, 2), 'ch5.t2gm': f(t2w.s.gm, 2), 'ch5.t2wm': f(t2w.s.wm, 2),

    'ch6.df': f(M.gradShift(10, 1), 0), 'ch6.bw': f(M.gradShift(10, 240) / 1000, 0), 'ch6.px32': f(k32.pixel, 1), 'ch6.px128': f(M.KS.fov / 128, 1),
    'ch6.err32': f(k32.rms, 2), 'ch6.err64': f(k64.rms, 2), 'ch6.gibbs': pc(M.gibbs(32)), 'ch6.skip': f(kSkip.rms, 2), 'ch6.edge': f(kEdge.rms, 2),

    'ch7.t1': f(M.scanTime(500, 256) / 60, 1), 'ch7.t2': f(M.scanTime(4000, 256) / 60, 0), 'ch7.tse': f(M.scanTime(4000, 256, 1, 16), 0),

    'ch8.r60': pc(M.remaining(60)), 'ch8.r120': pc(M.remaining(120)), 'ch8.kev': f(M.annihilationKeV(), 0), 'ch8.tof500': f(M.tofCm(500), 1),
    'ch8.tof200': f(M.tofCm(200), 1), 'ch8.dose': f(M.petDose(), 1), 'ch8.day': f(M.remaining(24 * 60) * 1e4, 1),

    'ch9.chestDays': f(M.bgDays(M.EXAMS.chest), 0), 'ch9.ctYears': f(M.bgDays(ct) / 365, 1), 'ch9.ctFlight': f(M.flightHours(ct), 0),
    'ch9.ctChest': f(ct / M.EXAMS.chest, 0), 'ch9.nyc': f(13 * M.FLIGHT, 3), 'ch9.nycDays': f(M.bgDays(13 * M.FLIGHT), 0), 'ch9.headMonths': f(M.bgDays(M.EXAMS.headCT) / 30.4, 0),
    'ch9.abdYears': f(M.bgDays(M.EXAMS.abdCT) / 365, 1), 'ch9.petYears': f(M.bgDays(M.EXAMS.pet) / 365, 1),
    'ch9.risk10': f(10e-3 * M.RISK * 1e4, 0), 'ch9.dentalH': f(M.flightHours(M.EXAMS.dental), 0)
  };
};
