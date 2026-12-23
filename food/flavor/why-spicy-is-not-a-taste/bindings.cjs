// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, sauce = M.dish({ grams: 10, heat: 2000, total: 500 });
  return {
    'ch2.t50': f(M.tempFor(0.5), 0),
    'ch2.y80': f(M.tempFor(0.5, 0, 80), 0),
    'ch2.shift': f(M.tempFor(0.5) - M.tempFor(0.5, 1), 0),
    'ch4.mg': f(5000 / M.HEAT.cap, 0),
    'ch5.double': f(M.DOUBLE, 1),
    'ch5.step2': f(M.LATER_STEP, 0),
    'ch5.m3': f(M.LATER[0][1], 0),
    'ch5.m6': f(M.LATER[1][1], 0),
    'ch5.m9': f(M.LATER[2][1], 0),
    'ch5.p3': f(M.burn(3), 0),
    'ch5.p6': f(M.burn(6), 0),
    'ch5.p9': f(M.burn(9), 0),
    'ch6.whole': f(M.fatOnly(3.25).drop, 0),
    'ch6.skim': f(M.fatOnly(0.3).drop, 0),
    'ch11.ppm': f(sauce.ppm, 1),
    'ch11.burn': f(sauce.burn, 0)
  };
};
