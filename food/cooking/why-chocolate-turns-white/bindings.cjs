// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, half = (share, size) => f(M.seeding({ share, size }).reach(), 0), up = high => f(M.swing({ low: 20, high }).melted, 0);
  return {
    'ch5.big': half(1, 50),
    'ch5.mid': half(1, 25),
    'ch5.dbl': half(2, 25),
    'ch7.m29': up(29),
    'ch7.m32': up(32),
    'ch11.dew': f(M.dew(25, 60), 1),
  };
};
