// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, near = (x, step) => f(Math.round(x / step) * step), flat = M.flow(1.2, 1, 7e-5, 0.013), old = n => M.flow(1.2, 1, 1 / 3000, n).day, perHead = (m3, people) => near(M.supply(m3) * 1000 / people, 10);
  return {
    'u.share': f(100 * M.paces.under / M.paces.all), 'u.all': f(M.paces.all * M.PACE / 1000), 'u.over': f((M.paces.all - M.paces.under) * M.PACE / 1000),
    'm.rough': near(old(0.017), 1000), 'm.smooth': near(old(0.013), 1000), 'm.flat': near(flat.day, 1000), 'm.flatter': near(M.flow(1.2, 1, 3e-5, 0.013).day, 1000), 'm.re': near(M.reynolds(flat.v, flat.r), 10000),
    'q.headlow': perHead(32.8, 1e6), 'q.headhigh': perHead(41.5, 1e6), 'q.six': perHead(41.5, 6e5), 'q.sixlow': perHead(32.8, 6e5),
    'm.flatrough': near(M.flow(1.2, 1, 7e-5, 0.017).day, 1000), 'm.flatterrough': near(M.flow(1.2, 1, 3e-5, 0.017).day, 1000), 'm.shallow': f(M.depthFor(0.4, 1.2, 67e-5, 0.013), 1), 'm.deep': f(M.depthFor(0.4, 1.2, 7e-5, 0.013), 1), 's.bend': f(M.bend(122, 45), 1), 's.gentle': f(M.bend(122, 10), 1),
    's.bar': f(M.siphon(140, 18, -8).bar), 'c.left': f(100 * M.crust(1.2, 7, 200, 0.013).left),
  };
};
