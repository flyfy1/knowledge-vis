// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, q = M.bet(M.PRESETS.queue);
  return {
    'ch3.queue': f(q.act, 1), 'ch3.queueEven': f(q.even * 100), 'ch3.two': f(M.bet(M.PRESETS.two).act), 'ch3.three': f(M.bet(M.PRESETS.three).act, 1)
  };
};
