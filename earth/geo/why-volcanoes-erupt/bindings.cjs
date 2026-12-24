// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral, except where zh counts in 万.
module.exports = M => {
  const f = M.fmt, r = (v, n) => { const p = Math.pow(10, Math.floor(Math.log10(v)) - n + 1); return f(Math.round(v / p) * p, 0); };
  const z100 = M.gpaAt(100), run = (kind, water, leak) => M.conduit({ kind, water, leak }), flow = run('basalt', 0.5, 0.99), foun = run('basalt', 1, 0), dome = run('rhyolite', 4, 0.98), blast = run('rhyolite', 4, 0), wide = M.conduit({ kind: 'rhyolite', water: 4, leak: 0, R: 25 });
  const eta = h => Math.pow(10, M.logEta(M.MELT.rhyolite, h, 850 + 273.15)), sci = v => { const e = Math.floor(Math.log10(v)), sup = [...String(e)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''); return f(v / Math.pow(10, e), 0) + ' × 10' + sup; };
  const gap = (2.1 - 0.64) / 2 * 1e6;
  return {
    'ch1.s0': f(M.solidus(0), 0), 'ch1.s100': f(M.solidus(z100), 0), 'ch1.r100': f(M.rising(100), 0), 'ch1.km': f(M.meltDepth(), 0),
    'ch2.pin': f(M.sol(220e6, 780 + 273.15), 1), 'ch2.b4': f(M.firstBubble(4) / 1000, 0), 'ch2.v200': f(M.parcel(4, 200).vol, 0),
    'ch3.wet': r(eta(4), 1), 'ch3.dry': sci(eta(0)), 'ch3.ratio': { zh: f(eta(0) / eta(4) / 1e4, 0) + ' 万', en: r(eta(0) / eta(4), 1) },
    'ch4.uflow': f(flow.u, 0), 'ch4.hfoun': r(foun.up, 2), 'ch4.fblast': f((M.PIPE.L - blast.frag.z) / 1000, 0), 'ch4.ublast': r(blast.u, 2), 'ch4.ddome': r(dome.u * 86400, 2), 'ch4.fwide': f((M.PIPE.L - wide.frag.z) / 1000, 1), 'ch4.sio2': '64.5',
    'ch5.sh': f(M.cone(40, 0, 3).slope, 1), 'ch5.ci': f(M.cone(40, 1, 3).slope, 0),
    'ch6.n': f(M.COLUMNS.length, 0), 'ch6.v': f(new Set(M.COLUMNS.map(e => e[0].trim())).size, 0), 'ch6.x20': f(Math.pow(20, 0.226), 1),
    'ch7.all': { zh: '约 27.8 万', en: 'about 278,000' },
    'ch8.gap': { zh: f(gap / 1e4, 0), en: f(gap, 0) }, 'ch8.odds': { zh: f(gap / 1e4, 0), en: '1 in ' + f(gap, 0) },
  };
};
