// Prose numbers computed from models.js ({=name} in content.*.md). Chapter 9 differs by language: the two passages have different lengths.
const fs = require('fs'), path = require('path');
const passage = l => fs.readFileSync(path.join(__dirname, `content.${l}.md`), 'utf8').match(/^text: (.*)$/m)[1].length;
module.exports = M => {
  const f = M.fmt, pc = x => f(x * 100, 0) + '%', reg = k => M.tally(M.script('reg', M.first(k))).ok, S = M.selfTeach(1000, 0.8, 3), D = M.START8;
  const phi = z => { let s = z, t = z; for (let i = 1; i < 60; i++) { t *= z * z / (2 * i + 1); s += t; } return 0.5 + s * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); };
  const st = r => ({ zh: f(M.stops(passage('zh'), r).length), en: f(M.stops(passage('en'), r).length) }), w = k => f(M.euro(k).word) + '%';
  return {
    'ch2.four': f(reg(4)), 'ch2.all': f(reg(8)), 'ch2.last': f(reg(8) - reg(7)), 'ch3.ps': pc(phi(M.FIG.phonics.nrp / Math.SQRT2)),
    'ch4.fi': w('fi'), 'ch4.da': w('da'), 'ch4.sc': w('sc'), 'ch4.sc2': w('sc2'), 'ch4.r': f(M.ageLink('word', false), 2), 'ch4.rx': f(M.ageLink('word', true), 2),
    'ch5.words': f(S.words), 'ch5.text': pc(S.text), 'ch6.exact': f(M.tally(M.script('cmp', M.first(8))).ok), 'ch7.low': f(M.selfTeach(1000, 0.4, 3).words), 'ch8.w': pc(D.w), 'ch8.l': pc(D.l), 'ch8.a': pc(M.understood(D.w, D.l)),
    'ch9.two': st(2), 'ch9.four': st(4), 'ch9.eight': st(8), 'ch9.twelve': st(12),
  };
};
