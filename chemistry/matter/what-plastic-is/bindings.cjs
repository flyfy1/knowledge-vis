// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, W = M.WEAR, half = (k, h) => M.wear({ h: h || 500, k }).half;
  return {
    'ch2.c98': f(M.carothers(0.98)), 'ch2.c99': f(M.carothers(0.99)),
    'ch3.w': f(M.WAX[2][0]), 'ch3.wt': f(M.melt(M.WAX[2][0])), 'ch3.kt': f(M.melt(1000)),
    'ch4.soft': f(M.soften(1 / 3)), 'ch4.forty': f(M.soften(40 / 140)),
    'ch7.uv': f(119627 / 300), 'ch7.bottle': f(half(W.hdpeSea[0])), 'ch7.fast': f(half(W.hdpeSea[2])), 'ch7.pet': f(half(W.petSun[0]), 1),
    'ch9.week': f(583 * 7 / 1000, 1),
    'ch10.world': f(M.loop({ c: 0.15, y: 0.6 }).total, 1), 'ch10.good': f(M.loop({ c: 0.9, y: 0.9, cap: 7 }).total, 1),
  };
};
