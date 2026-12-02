// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral except the cycle counts of ch7,
// which are per language { zh, en }: zh writes 万, en writes million (scripts/lib/num-format.cjs).
const NF = require('../../../scripts/lib/num-format.cjs');
module.exports = M => {
  const f = M.fmt;
  // ch1: 100 kN at the middle bottom joint, no dead load
  const t = M.trussSolve({}, M.trussLoads({}, 0, 100, 3));
  const comp = Math.max(...t.mem.filter(m => m.kind === 'top').map(m => -m.F));
  const tens = Math.max(...t.mem.filter(m => m.kind === 'bot').map(m => m.F));
  const diag = Math.max(...t.mem.filter(m => m.kind === 'diag').map(m => Math.abs(m.F)));
  const zero = t.mem.filter(m => m.F === 0).length;
  const t1 = M.trussSolve({}, M.trussLoads({}, 0, 100, 1)), v1 = t1.mem.find(m => m.kind === 'vert' && m.a === 1).F;
  // ch2
  const S = k => M.section(M.SECTIONS[k]);
  const sig = k => M.stress(M.mMax(), S(k).S);
  // ch3
  const c = M.column(), cF = M.column({ K: 0.5 }), cC = M.column({ K: 2 });
  // ch4
  const c10 = M.cable(0.1, 'deck'), c20 = M.cable(0.05, 'deck');
  const mCir = M.archMaxM(0.25, 'circle');
  // ch6
  const dh = M.denHartog(M.FOOT.mu);
  const lat = N => M.latDamping(N) * 100;
  const env = (N, s) => Math.exp(-M.latDamping(N) * 2 * Math.PI * M.LAT.f * s);
  // ch7
  const p2 = M.pFail({ gamma: 2 }).pf, p25 = M.pFail({ gamma: 2.5 }).pf, p25g = M.pFail({ gamma: 2.5, tail: 'gum' }).pf;
  const cyc = n => ({ zh: NF.wan(n, 0) + ' 万', en: NF.million(n, 2) + ' million' });
  return {
    'ch1.j': f(t.g.J.length, 0), 'ch1.m': f(t.mem.length, 0), 'ch1.eq': f(t.eqs, 0),
    'ch1.R': f(t.R.y0, 0), 'ch1.top': f(comp, 1), 'ch1.bot': f(tens, 0), 'ch1.diag': f(diag, 0), 'ch1.zero': f(zero, 0), 'ch1.v1': f(v1, 0),
    'ch2.M': f(M.mMax(), 0), 'ch2.M1': f(M.mMax({ a: 1 }), 1),
    'ch2.sSq': f(sig('sq'), 0), 'ch2.sTall': f(sig('tall'), 0), 'ch2.sIb': f(sig('ibeam'), 1),
    'ch2.iRatio': f(S('ibeam').I / S('sq').I, 1),
    'ch2.dSq': f(M.maxDeflect({}, S('sq').I), 0), 'ch2.dIb': f(M.maxDeflect({}, S('ibeam').I), 1),
    'ch3.lamC': f(M.lamC(), 0), 'ch3.lam': f(c.lam, 0), 'ch3.pcr': f(c.Pcr, 1), 'ch3.py': f(c.Py, 0),
    'ch3.share': f(c.Pcr / c.Py * 100, 0), 'ch3.pcrFix': f(cF.Pcr, 0), 'ch3.pcrCan': f(cC.Pcr, 1), 'ch3.pf': f(c.Pfail, 1),
    'ch4.H10': f(c10.H, 2), 'ch4.T10': f(c10.T, 2), 'ch4.H20': f(c20.H, 1), 'ch4.gap10': f(M.catParGap(0.1) * 100, 1),
    'ch4.mCir': f(mCir, 4), 'ch4.mCirPct': f(mCir / 0.125 * 100, 0),
    'ch5.bmax': f(M.beamMaxSpan(), 0), 'ch5.b100': f(M.beamSelfStress(100) / M.MAT.steel.beam * 100, 0),
    'ch5.blSteel': f(M.breakingLength() / 1000, 0), 'ch5.cmax': f(M.cableMaxSpan() / 1000, 1), 'ch5.blCf': f(M.breakingLength('cfrp') / 1000, 0),
    'ch6.a1': f(M.walkersAcc(1, true), 2), 'ch6.a10r': f(M.walkersAcc(10, false), 2), 'ch6.a10s': f(M.walkersAcc(10, true), 1),
    'ch6.tune': f(dh.fr * 100, 0), 'ch6.cut': f(M.sdofAmp(M.FOOT.f, 1) / M.tmdPeak(), 1),
    'ch6.ncrit': f(M.latCritical(), 0), 'ch6.z150': f(lat(150), 2), 'ch6.z250': f(lat(250), 2), 'ch6.x250': f(env(250, 60), 1),
    'ch7.pf2': f(p2 * 100, 2) + '%', 'ch7.one2': f(Math.round(1 / p2 / 10) * 10, 0),
    'ch7.pf25': f(p25 * 100, 3) + '%', 'ch7.pf25g': f(p25g * 100, 3) + '%', 'ch7.gumX': f(p25g / p25, 1),
    'ch7.ex100': f(M.exceedOnce(100, 100) * 100, 0),
    'ch7.life': f(M.fatigueLife(), 0), 'ch7.life120': f(M.fatigueLife({ ds: 120 }), 1), 'ch7.life30': f(M.fatigueLife({ ds: 30 }), 0),
    'ch7.n60': cyc(M.snCycles(60, 71)), 'ch7.n120': cyc(M.snCycles(120, 71))
  };
};
