// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, E = M.ekman({ wind: 8, lat: 35, A: 0.02 }), G = M.gyre(), F = M.gyre({ beta: 0 }), osc = M.oscStats(M.recharge({ mu: 2 / 3, years: 300 }));
  const drho = M.density(34.8, 14) - M.density(34.8, 28), obs = M.leadOf(M.ENSO.wwv, M.ENSO.n34), t = { oni: M.tally('oni', 0.5, 5), roni: M.tally('roni', 0.5, 5), rel: M.tally('rel', 0.8, 3) };
  const peak = k => Math.max(...M.ENSO[k].slice((2023 - 1950) * 12, (2025 - 1950) * 12)) / 100;          // the El Nino of 2023 to 2024
  return {
    'ch1.acc': f(M.cor(35) * 0.2 * 1e6, 0), 'ch1.per': f(2 * Math.PI / M.cor(35) / 3600, 0), 'ch1.v0': f(E.V0 * 100, 0), 'ch1.rev': f(E.reverse, 0),
    'ch2.hill': f(M.slopeAcross(30, 1, 1e5), 1),
    'ch3.west': f(G.west, 1), 'ch3.sv': f(G.max / 1e6, 0), 'ch3.flat': f(F.west, 1),
    'ch4.np': f(M.density(32.8, -1.8), 1), 'ch4.deep': f(M.density(34.6, 2), 1),
    'ch5.flush': f(Math.round(M.flushYears(1.335e9, 16.9) / 100) * 100, 0).replace(/^(\d)(\d{3})$/, '$1,$2'),
    'ch7.drho': f(drho / M.RHO * 100, 2), 'ch7.tilt': f(Math.round(0.5 / (drho / M.RHO) / 10) * 10, 0),
    'ch8.per': f(osc.period, 1), 'ch8.leadM': String(osc.lead), 'ch8.leadO': String(obs.months), 'ch8.r': f(obs.r, 1),
    'ch9.fold': f(M.box.strong(M.box.FOLD) * 100, 0), 'ch11.po': f(peak('oni'), 1), 'ch11.pr': f(peak('roni'), 1),
    'ch11.ow': String(t.oni.warm.length), 'ch11.oc': String(t.oni.cold.length), 'ch11.rw': String(t.roni.warm.length), 'ch11.rc': String(t.roni.cold.length), 'ch11.bw': String(t.rel.warm.length),
  };
};
