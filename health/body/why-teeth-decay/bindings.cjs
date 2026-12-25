// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, crit = k => M.critical(M.FLUID[k]).toFixed(1), day = k => f(M.day(k, 'slight', M.DIP.line).min), dip = g => f(M.below(g, [0], M.DIP.line).min);
  return {
    'ch1.kp': crit('plaque'), 'ch1.kr': crit('poor'), 'ch1.ks': crit('rich'),
    'ch2.slight': dip('slight'), 'ch2.marked': dip('marked'),
    'ch3.three': day('three'), 'ch3.ten': day('ten'), 'ch3.sip': day('sip'),
    'ch5.f': M.critical({ ...M.FLUID.plaque, F: 0.1 }, 'fap').toFixed(1)
  };
};
