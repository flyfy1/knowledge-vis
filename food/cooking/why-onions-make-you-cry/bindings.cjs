// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const s = M.sig, o = p => s(M.opened(p).share * 100), w = p => M.fmt(M.lag(p).wait, 0);
  return {
    'ch2.dice': o({}),
    'ch2.mince': o({ size: 1 }),
    'ch2.blunt': o({ layers: 4 }),
    'ch4.small': M.fmt(M.toss({ um: 20, speed: 10 }).top * 1e3, 0),
    'ch4.mid': M.fmt(M.toss({ um: 200, speed: 10 }).top * 100, 0),
    'ch4.big': M.fmt(M.toss({ um: 200, speed: 40 }).top * 100, 0),
    'ch4.diff': M.fmt(M.spread(0.3) / 60, 0),
    'ch6.side': M.fmt(M.plume({ wind: 0.1, angle: 90 }).ratio * 100, 0),
    'ch7.base': s(M.brown().depth),
    'ch7.fast': s(M.brown({ use: 8 }).depth),
    'ch7.film': M.fmt(M.brown({ film: 5 }).flow * 100, 0),
    'ch8.w1': w({ vitc: 3 }),
    'ch8.w3': w({ vitc: 3, enzyme: 0.3 }),
  };
};
