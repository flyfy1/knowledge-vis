// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, g = n => String(n).replace(/\B(?=(\d{3})+$)/g, ','), p = x => f(M.num(x) * 100, 1), L = M.lastDiminisher(M.TASTES.mixed).table, lie = 610;
  const cart = m => ((m & 3) === 3 ? (m & 4 ? 150 : 120) : 0), S = M.shapley(cart, 3).value;
  return {
    'ch1.gain': f(M.cutChoose(74, 'nuts').you, 1),
    'ch2.a': p(L[0][0]), 'ch2.b': p(L[1][1]), 'ch2.c': p(L[2][2]), 'ch2.e': p(L[1][0]), 'ch2.n': g(M.COUNTS.cakes), 'ch2.envy': g(M.COUNTS.cakesWithEnvy),
    'ch3.e': p(L[1][0]), 'ch3.own': p(L[1][1]), 'ch3.cuts': String(M.selfridgeConway(M.TASTES.mixed).cuts),
    'ch4.homes': g(M.COUNTS.homes), 'ch4.none': g(M.COUNTS.homesNotEnough), 'ch4.allfour': g(M.COUNTS.homesAllFour),
    'ch7.helper': f(S[2]), 'ch7.key': f(S[0]),
    'ch9.honest': f(M.twoRooms(700, 600).price), 'ch9.say': String(lie), 'ch9.price': f(M.twoRooms(lie, 600).price), 'ch9.gain': f(M.lieGain(lie)), 'ch9.lose': f(-M.lieGain(590)), 'ch9.people': String(136 + 114)
  };
};
