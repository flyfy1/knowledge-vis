// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, P = M.PUB, tall = h => M.fallTime(h) * M.FPS;
  return {
    'ch1.t': f(M.fallTime(1), 2),
    'ch3.p1': f(tall(1), 0), 'ch3.p10': f(tall(10), 0), 'ch3.s1': f(M.fallTime(1), 2), 'ch3.s10': f(M.fallTime(10), 2), 'ch3.x': f(M.fallTime(10) / M.fallTime(1), 1),
    'ch8.ones': f(M.drawings(90, 1)), 'ch8.twos': f(M.drawings(90, 2)),
    'ch9.poses': f(P.secPerWeek * P.posesPerSec, 0),
    'ch11.m': f(M.G * (5 / 12) ** 2 / 2, 1),
    'ch10.x': f(P.manual / P.assisted, 1)
  };
};
