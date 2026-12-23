// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  const W = M.win(), W2 = M.win({ d: 2 }), Wb = M.win({ s: 10 });
  const B = M.box();
  const F = M.floor(), F8 = M.floor({ D: 8 });
  const S = M.scroll();
  const A = M.shot(), near = M.shot({ D: 2, f: 20 }), far = M.shot({ D: 20, f: 200 }), step = M.shot({ D: 10 });
  const G = M.ana();
  return {
    'ch1.near': f(W.near * 100, 0), 'ch1.far': f(W.far * 100, 1), 'ch1.ratio': f(W.ratio, 1),
    'ch1.near2': f(W2.near * 100, 0), 'ch1.far2': f(W2.far * 100, 0), 'ch1.ratio2': f(W2.ratio, 1),
    'ch1.ratioB': f(Wb.ratio, 1),
    'ch2.g5': f(W.railGap(5) * 100, 1), 'ch2.g50': f(W.railGap(50) * 100, 1), 'ch2.g500': f(W.railGap(500) * 100, 2),
    'ch3.left': f(-B.vps[1][0], 2), 'ch3.right': f(B.vps[0][0], 2),
    'ch4.y1': f(100 * F.T[1] / 3, 0), 'ch4.y2': f(100 * F.T[2] / 3, 0), 'ch4.y4': f(100 * F.T[4] / 3, 0),
    'ch4.s1': f(F.stepT[0], 2), 'ch4.s8': f(F.stepT[1], 2), 'ch4.lim': f(F.limitPct, 0), 'ch4.limD': f(F.limitDepth, 0),
    'ch4.s1far': f(F8.stepT[0], 2),
    'ch5.angle': f(S.angle(264), 0), 'ch5.dist': f(S.dist(264) / 100, 1), 'ch5.end': f(S.side(S.end), 1), 'ch5.mid': f(S.side(5), 2),
    'ch6.person': f(A.person, 0), 'ch6.house': f(A.house, 0), 'ch6.r': f(A.ratio, 2), 'ch6.rStep': f(step.ratio, 2),
    'ch6.selfie': f(100 * (M.nose(304.8 + 21.1 + 98.7, 98.7) - 1), 0), 'ch6.selfie5': f(100 * (M.nose(1524 + 21.1 + 98.7, 98.7) - 1), 0),
    'ch6.edge': f(100 * (M.edgeStretch(45) - 1), 0), 'ch6.v50': f(M.viewDist(50, 36), 0), 'ch6.v200': f(M.viewDist(200, 36) / 100, 0), 'ch6.v24': f(M.viewDist(24, 36), 0),
    'ch7.fNear': f(near.p.f, 0), 'ch7.fFar': f(far.p.f, 0), 'ch7.hNear': f(near.house, 1), 'ch7.hFar': f(far.house, 0), 'ch7.times': f(far.house / near.house, 1), 'ch7.fovNear': f(near.fov, 0), 'ch7.fovFar': f(far.fov, 0),
    'ch8.c1': f(100 * M.haze(1, 10), 0), 'ch8.c3': f(100 * M.haze(3, 10), 0), 'ch8.c5': f(100 * M.haze(5, 10), 0),
    'ch8.st2': f(M.stereo(2, 2.5, 0.063), 0), 'ch8.st100': f(M.stereo(100, 125, 0.063), 1), 'ch8.stR': f(M.stereo(2, 2.5, 0.063) / M.stereo(100, 125, 0.063), 0),
    'ch9.len': f(G.len, 1), 'ch9.wide': f(G.wide, 1),
    'ch11.door': f(M.byHorizon(1.6, 5, 4), 1), 'ch11.stand': f(M.standAt(30, 48), 0),
  };
};
