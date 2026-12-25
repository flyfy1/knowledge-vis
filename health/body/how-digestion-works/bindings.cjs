// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, a = s => M.area(s), w = M.water();
  return {
    'ch5.empty': f(M.EMPTY / 60, 1),
    'ch8.tube': f(a({ stage: 0 }).small, 1), 'ch8.fold': f(a({ stage: 1 }).small, 1),
    'ch8.lo': f(a({ factor: 60 }).small), 'ch8.hi': f(a({ factor: 120 }).small), 'ch8.large': f(a().large, 1),
    'ch8.half': f(a().half), 'ch8.tennis': f(a().tennis),
    'ch9.arrive': f(w.arrive, 1),
  };
};
