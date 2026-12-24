// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  return {
    'ch3.real10': f(M.freeze('nacl', 10), 1),
    'ch3.law10': f(M.law('nacl', 10), 1),
    'ch3.real30': f(M.freeze('nacl', 30), 1),
    'ch3.law30': f(M.law('nacl', 30), 1),
    'ch4.caheat': f(81.3 / 0.11098 / M.HEAT.melt, 1),
    'ch4.camax': f(M.ceiling('cacl2', -5), 0),
  };
};
