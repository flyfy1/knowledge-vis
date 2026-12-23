// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d || 0);
  const T50 = M.threshold({ p: 0.5 }), T90 = M.threshold(), T3 = M.threshold({ d: 3 });
  const pan = (id, c) => M.panel({ n: M.RULES[id][0], k: M.RULES[id][1], c }), S = M.session({ fav: M.SES.un + 2.2 / M.gammaMean });
  return {
    'ch3.wrong50': f(T50.wrong), 'ch3.freed50': f(T50.freed), 'ch3.wrong90': f(T90.wrong), 'ch3.freed90': f(T90.freed), 'ch3.wrongd3': f(T3.wrong), 'ch3.freedd3': f(T3.freed),
    'ch5.others': f(M.match().others), 'ch5.prob': p(M.match().prob), 'ch5.prob2': p(M.match({ r: 2 }).prob),
    'ch7.cn0': p(pan('cn7', 0).wrong, 1), 'ch7.de0': p(pan('de5', 0).wrong, 1), 'ch7.demiss0': p(pan('de5', 0).missed), 'ch7.floor': p(0.1 * 0.2), 'ch7.us1': p(pan('us12', 0.1).wrong, 1), 'ch7.usmiss1': p(pan('us12', 0.1).missed),
    'ch9.min': f(M.settle().min), 'ch9.max': f(M.settle().max), 'ch9.gap': f(M.settle().gap), 'ch9.gapl': f(M.settle({ loser: true }).gap),
    'ch10.first': p(S.first), 'ch10.last': p(S.last), 'ch10.drop': String(Math.round(S.first * 100) - Math.round(S.last * 100))
  };
};
