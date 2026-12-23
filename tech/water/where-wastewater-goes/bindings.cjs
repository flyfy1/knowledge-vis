// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, full = M.speed(0.2, 0.004, 1), low = M.sewer({ D: 0.2, S: 0.004, Q: 0.002 }), big = M.sewer({ D: 0.5, S: 0.004, Q: 0.002 });
  const rain = { rain: 10, hours: 2 }, st = M.storm(rain), half = M.storm({ ...rain, keep: 0.5 }), none = M.steady(6, 0), good = M.steady(6, 0.975), raw = M.river({ Q: 1, bod: 400 }), mid = M.river({ Q: 1, bod: 280 }), clean = M.river({ Q: 1, bod: 25 }), hot = M.river({ Q: 1, bod: 400, T: 28 });
  const food = M.TOWN.people * M.TOWN.bod / 1000, fed = food * 0.7, o2 = fed * M.oxygenPer(10), nit = 100 * M.O2N, kwh = (o2 + nit) / M.AIR, gas = M.biogasPower * M.TOWN.people, sep = M.septic({ vol: 4, people: 3 });
  return {
    'ch1.food': f(food), 'ch1.raw': f(M.RAW), 'ch1.flow': f(M.FLOW), 'ch1.ls': f(M.QDRY * 1000, 0),
    'ch2.seal': f(M.seal(50), 0), 'ch2.full': f(full, 2), 'ch2.min': f(M.minSlope(0.2) * 100, 2), 'ch2.lowv': f(low.v, 2), 'ch2.bigv': f(big.v, 2), 'ch2.eight': f(Math.pow(2, 8 / 3), 1),
    'ch3.rain': f(st.total), 'ch3.spill': f(Math.round(st.spill / 100) * 100), 'ch3.sew': f(Math.round(st.sewage / 10) * 10), 'ch3.half': f(Math.round(half.spill / 100) * 100), 'ch3.day': f(st.sewage / M.FLOW * 100, 0),
    'ch4.kept': f(food * 0.3), 'ch4.left': f(fed), 'ch4.mgl': f(M.SETTLED), 'ch4.sludge': f(M.TOWN.people * 0.06 * 0.6), 'ch4.wet': f(M.TOWN.people * 0.06 * 0.6 / 20, 0),
    'ch5.vol': f(M.FLOW / 4), 'ch5.age0': f(M.age(6, 0), 2), 'ch5.food0': f(none.S, 0), 'ch5.age': f(M.age(6, 0.975), 0), 'ch5.food': f(good.S, 0), 'ch5.cells': f(Math.round(good.X / 100) * 100),
    'ch6.o2': f(Math.round(o2 / 10) * 10), 'ch6.nit': f(nit, 0), 'ch6.back': f(100 * M.O2BACK, 0), 'ch6.kwh': f(Math.round(kwh / 10) * 10), 'ch6.per': f(kwh / M.FLOW, 2), 'ch6.year': f(kwh * 365 / M.TOWN.people, 0),
    'ch7.sat': f(M.saturation(20), 1), 'ch7.mix': f(M.mix(1, 2, M.QDRY, 400), 1), 'ch7.ult': f(raw.L0, 1), 'ch7.low': f(raw.low.c, 1), 'ch7.km': f(raw.low.km, 0), 'ch7.day': f(raw.low.km * 1000 / M.SPEED / M.SECDAY, 1), 'ch7.mid': f(mid.low.c, 1), 'ch7.clean': f(clean.low.c, 1), 'ch7.hot': f(hot.low.c, 1),
    'ch8.gas': f(Math.round(M.TOWN.people * 0.0283168 / 10) * 10), 'ch8.kwh': f(Math.round(gas / 10) * 10), 'ch8.ocwd': f(Math.round(130 * 3785.41 / 1000) * 1000),
    'ch9.days': f(M.rest(4, 0, 3), 0), 'ch9.quarter': f(sep.quarter, 1), 'ch9.half': f(sep.half, 1), 'ch9.later': f(M.rest(4, 2, 3), 0),
  };
};
