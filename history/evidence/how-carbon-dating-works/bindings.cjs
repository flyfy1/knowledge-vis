// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral, except where zh counts in 万 or writes the era first.
module.exports = M => {
  const f = M.fmt, r100 = x => f(Math.round(x / 100) * 100), r10 = x => f(Math.round(x / 10) * 10), atoms = M.LAB.perMg * M.LAB.ratio;
  const early = M.curveAt(M.toBP(30)).age, F0 = M.share(early), fire = M.share(M.curveAt(M.toBP(1532)).age);
  const list = (m, s) => { const L = M.calibrate({ m, s }).list.map(r => [-M.year(r[0]), -M.year(r[1])]); // BC ranges only
    return { zh: '公元前 ' + L.map(([a, b]) => `${a}–${b}`).join('、') + ' 年', en: L.map(([a, b]) => `${a}–${b}`).join(', ').replace(/, ([^,]*)$/, ' and $1') + ' BC' }; };
  const adList = (m, s) => { const L = M.calibrate({ m, s }).list.map(r => `${M.year(r[0])}–${M.year(r[1])}`); return { zh: '公元 ' + L.join('、') + ' 年', en: 'AD ' + L.join(' and ') }; };
  const half = M.lastAtom(M.EARTHMASS);
  return {
    'ch3.atoms': { zh: f(Math.round(atoms / 1e6) * 100) + ' 万', en: f(atoms / 1e6) + ' million' }, 'ch3.day': f(M.count({ t: 0, mg: 1 }).decays), 'ch3.pct': f((M.NOW / M.LIBBY - 1) * 100, 1),
    'ch4.o10': r100(10000 - M.curveAt(10000).age), 'ch4.o20': r100(20000 - M.curveAt(20000).age),
    'ch5.otzi': list(4550, 27), 'ch5.steep': f(M.calibrate({ m: 2650, s: 27 }).width), 'ch5.flat': f(M.calibrate({ m: 2450, s: 27 }).width),
    'ch7.s15': r10(M.seafood({ part: 0.15 }).shift), 'ch7.s32': r10(M.seafood({ part: 0.32 }).shift),
    'ch8.old': r100(M.dirty(50000, 0.01)), 'ch8.mid': r10(5000 - M.dirty(5000, 0.01)), 'ch8.dead': r10(M.dirty(0, 0.01, 'dead')), 'ch8.t30': r10(early), 'ch8.first': f(M.needed(early, 691) * 100), 'ch8.fire': f((M.share(691) - F0) / (fire - F0) * 100),
    'ch8.shroud': adList(691, 31),
    'ch9.f50': f(M.left(50000) * 100, 1), 'ch9.halv': { zh: f(M.halvings(66e6) / 1e4, 1) + ' 万', en: r100(M.halvings(66e6)) }, 'ch9.last': f(half),
    'ch10.coal': r10(M.looks(-20)), 'ch10.high': r100(M.looks(-230)),
    'ch11.list': list(3150, 40),
  };
};
