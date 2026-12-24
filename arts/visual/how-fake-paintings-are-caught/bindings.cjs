'use strict';
// Numbers in the prose that come from the models. {=ch3.r20} in content.<lang>.md is replaced by the value here.
module.exports = M => {
  const f = M.fmt, p = o => f(M.passed(o).good * 100), base = { g: 0.5, q: 0.3, d: 0.7 };
  return {
    'ch3.r20': f(M.ratio(20, 10), 1), 'ch3.r100': f(M.ratio(100, 10), 1), 'ch3.r300': f(M.ratio(300, 10), 1),
    'ch3.floor': f(M.FLOOR, 2),
    'ch7.p3': p({ ...base, n: 3 }), 'ch7.p8': p({ ...base, n: 8 }), 'ch7.roof': f(M.passed({ ...base, n: 8 }).roof * 100),
    'ch10.prox': '95.4', 'ch10.imi': '52.6', 'ch10.ref': '84.2', // Schaerf and others 2023, tables 5 and 6, Swin-Tiny
  };
};
