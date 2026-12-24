// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, c = M.cadence(60, 24), p = M.filmPlan();
  return {
    'ch1.gap24': f(1000 / 24, 0), 'ch1.min': String(c.min), 'ch1.max': String(c.max), 'ch1.k120': String(M.cadence(120, 24).min),
    'ch2.f48': String(M.flashes(24, 2)), 'ch2.f72': String(M.flashes(24, 3)),
    'ch7.shots': String(M.FILM.length), 'ch7.cuts': String(p.cuts.length), 'ch7.sec': f(p.total, 0),
    'ch9.sigma': f(M.SIGMA, 2), 'ch9.sigmaSilent': f(M.SIGMA_SILENT, 2), 'ch9.med': f(M.lengths(M.ASL.early, M.SIGMA).median, 1), 'ch9.x': f(M.ASL.early / M.ASL.late, 1),
    'ch11.asl': f(p.asl, 1)
  };
};
