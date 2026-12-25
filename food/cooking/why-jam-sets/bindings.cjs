// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  const shareAt = d => { let a = 40, b = 85; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (M.rise(c) < d) a = c; else b = c; } return a; };
  return {
    'ch3.aw55': f(M.activity(55), 2),
    'ch3.aw65': f(M.activity(65), 2),
    'ch5.law65': f(M.simpleRise(65), 1),
    'ch5.real60': f(M.rise(60), 1),
    'ch5.real65': f(M.rise(65), 1),
    'ch5.real70': f(M.rise(70), 1),
    'ch5.share': f(M.ruleShare(0), 0),
    'ch5.lo': f(shareAt(M.RULE - 0.5), 0),
    'ch5.hi': f(shareAt(M.RULE + 0.5), 0),
    'ch5.lhasaW': f(M.boilKPa(M.air(3650)), 1),
    'ch5.lhasa': f(M.boil(65, 3650), 1),
    'ch5.sea': f(M.boil(65, 0), 1),
    'ch8.fall': f(M.hoursToFall(1, M.firstSpan(M.grid(3))), 1),
  };
};
