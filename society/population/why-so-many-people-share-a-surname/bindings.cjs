// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const p0 = v => M.fmt(v * 100, 0), int = v => M.fmt(v, 0);
  return {
    'ch1.us1': M.pc(M.cover('us', 0)), 'ch1.us10': M.pc(M.cover('us', 7)), 'ch1.us1000': p0(M.cover('us', 19)), 'ch1.usq': int(M.need('us', 25)),
    'ch1.tw1': p0(M.cover('tw', 0)), 'ch1.tw10': p0(M.cover('tw', 7)), 'ch1.twq': int(M.need('tw', 25)),
    'ch3.q1': p0(M.gone(1, 1)), 'ch3.q10': p0(M.gone(1, 10)), 'ch3.q30': p0(M.gone(1, 30)), 'ch3.live': p0(1 - M.gone(1.2, 5000)),
    'ch4.k10': p0(M.gone(1, 10, 10)), 'ch4.k30': M.fmt(M.gone(1, 10, 30) * 100, 1),
    'ch4.drift': M.fmt(M.wander(0.07, 1e6, 100) * 100, 1),
    'ch7.tw': int(1 / M.meet('tw')), 'ch7.us': int(Math.round(1 / M.meet('us') / 100) * 100), 'ch7.cn': int(1 / 0.026), 'ch7.kr': int(Math.floor((0.215 ** 2 + 0.147 ** 2 + 0.084 ** 2) * 100)),
    'ch9.z1': int(70125), 'ch9.z2': int(122053)
  };
};
