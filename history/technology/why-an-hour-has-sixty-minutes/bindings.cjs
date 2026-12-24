// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, J = l => M.season(l, M.JUNE), W = l => M.season(l, M.DECEMBER), ours = M.design(24, 60, 60), fr = M.design(10, 100, 100);
  return {
    'ch2.d60': f(M.divisors(60).length), 'ch2.d100': f(M.divisors(100).length), 'ch2.men': f(M.cut(1152000, 7).q), 'ch2.left': f(M.cut(1152000, 7).r),
    'ch5.s30': f(J(30).day, 1), 'ch5.w30': f(W(30).day, 1), 'ch5.s51': f(J(51.5).day, 1), 'ch5.w51': f(W(51.5).day, 1),
    'ch6.ke100': f(1440 / 100, 1), 'ch6.ke96': f(1440 / 96), 'ch6.shift': f(20 / 2 * 14.4), 'ch6.s34': f(J(34.5).ke, 1), 'ch6.w34': f(W(34.5).ke, 1),
    'ch8.hour': f(M.DEC.hour), 'ch8.min': f(M.DEC.minute, 1), 'ch8.sec': f(M.DEC.second, 3), 'ch8.days': f(M.days([1794, 8, 22], [1795, 3, 7])), 'ch8.film': f(90 / 1.44, 1),
    'ch11.ours': f(ours.whole), 'ch11.fr': f(fr.whole),
  };
};
