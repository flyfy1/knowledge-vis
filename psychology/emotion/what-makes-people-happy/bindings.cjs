// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0);
  const S4 = M.relSlopes({}), S41 = M.relSlopes({ g: 1 }), S40 = M.relSlopes({ g: 0 });
  const A = M.adaptStats({}), Ad = M.adaptStats({ pattern: 'down', lam: 2 });
  const T0 = M.adaptStats({ pattern: 'raises', rho: 0 }), U0 = M.adaptStats({ pattern: 'up', rho: 0 });
  const B = M.burden({}), B1 = M.burden({ lam: 1 });
  const P0 = M.peakEnd({}), P1 = M.peakEnd({ tail: 3 });
  return {
    'ch2.b': f(M.CH2.b, 1), 'ch2.l25': f(M.ladder(25000), 1), 'ch2.l100': f(M.ladder(100000), 1),
    'ch2.g20': f(M.raiseGain(20000, 10000), 2), 'ch2.g100': f(M.raiseGain(100000, 10000), 2),
    'ch2.ineq': f((M.ladder(20000) + M.ladder(180000)) / 2, 2), 'ch2.eq': f(M.sameGainRaise(20000, 10000, 100000), 0), 'ch2.ratio': f(M.raiseGain(20000, 10000) / M.raiseGain(100000, 10000), 1),
    'ch3.b25': pc(M.badShare(25000)), 'ch3.b50': pc(M.badShare(50000)), 'ch3.b100': pc(M.badShare(100000)), 'ch3.b400': pc(M.badShare(400000)),
    'ch3.m': f(M.meanH(400000) - M.meanH(100000), 2), 'ch3.m0': f(M.meanH(400000, { qU: 0 }) - M.meanH(100000, { qU: 0 }), 2),
    'ch4.own': f(S4.own, 2), 'ch4.all': f(S4.all, 2), 'ch4.per': f(S4.period, 2), 'ch4.per1': f(S41.period, 2), 'ch4.per0': f(S40.period, 2),
    'ch5.y1': pc(A.y1 / A.now), 'ch5.y2': pc(A.left2), 'ch5.half': f(A.half, 1), 'ch5.down': f(Ad.now, 1),
    'ch5.end0': f(U0.H[60], 2), 'ch5.end': f(A.H[60], 2), 'ch5.r60': f(T0.H[60], 2),
    'ch6.c': f(B.avgC, 2), 'ch6.i': f(B.avgI, 2), 'ch6.bad': f(B.badDay, 2), 'ch6.x': f(B.avgI / B.avgC, 1), 'ch6.i1': f(B1.avgI, 2),
    'ch6.sf': f(M.ratioWorth(M.SF.ratio), 2),
    'ch8.a0': f(P0.area, 0), 'ch8.a1': f(P1.area, 1), 'ch8.pe0': f(P0.pe, 1), 'ch8.pe1': f(P1.pe, 1),
    'ch8.up': pc(P1.area / P0.area - 1), 'ch8.avg0': f(P0.avg, 1), 'ch8.avg1': f(P1.avg, 1),
    'dg.lottery.a': f(M.BCJ.winners, 2), 'dg.lottery.b': f(M.BCJ.controls, 2), 'dg.lottery.c': f(M.BCJ.victims, 2),
  };
};
