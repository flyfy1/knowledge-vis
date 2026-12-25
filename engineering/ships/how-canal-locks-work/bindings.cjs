// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, near = (x, step) => f(Math.round(x / step) * step), one = M.chamber(6, 1, 4200), k = d => { const q = M.mitre(d, 6, true); return f(q.thrust / q.all, 1); };
  return {
    'one.gate': near(one.lower, 10), 'one.fill': f(one.through),
    'pan.transit': f(M.PAN.transit), 'pan.gallon': f(M.PAN.transit / M.PAN.gallon / 1e6), 'pan.step': f(M.FLIGHT.lift / 3, 1), 'pan.lake': f(M.PAN.lake / 1e6),
    'gate.ten': k(10), 'gate.twenty': k(20),
    'fill.tail': near(100 * Math.sqrt(M.BIG.tail / 9), 1), 'fill.push': near(M.push(15.1, 15) * 33.5, 10),
    'gorge.step': f(M.GORGE.total / M.GORGE.steps, 1), 'pan.min': near(M.fill(M.FLIGHT.lift / 3, 2 * Math.PI * (18 * M.FT / 2) ** 2, 0.001).T / 60, 1), 'pan.basin': near(100 * M.basins(3, 70 / 55).saved, 1), 'salt.v': f(M.slide(13, 0.02), 1), 'tank.water': near(M.TANK.water, 100),
  };
};
