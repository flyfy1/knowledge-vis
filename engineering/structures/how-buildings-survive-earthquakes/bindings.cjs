// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, S = (s, T) => M.spectrum(s, T), pc = x => f(100 * x);
  const y2 = M.yielding('tvu', 2, 0.5), y05 = M.yielding('tvu', 0.5, 0.35), a = M.frame('tvu', 1), b = M.frame('tvu', 0.5);
  const ik = M.isolated('ktp', 3), it = M.isolated('tvu', 3), D = M.denHartog(0.02), w = M.tower('wind', 5), k = M.tower('ktp', 5), t = M.tower('tvu', 5), ws = M.windSpread(5);
  return {
    'ch2.pgak': f(M.peak(M.ground.ktp) / M.G, 2), 'ch2.pga': f(M.peak(M.ground.tvu) / M.G, 2), 'ch2.k02': pc(S('ktp', 0.2).A), 'ch2.t02': pc(S('tvu', 0.2).A), 'ch2.k3': pc(S('ktp', 3).A), 'ch2.t3': pc(S('tvu', 3).A), 'ch2.r3': f(S('tvu', 3).A / S('ktp', 3).A),
    'ch4.r2': f(y2.dm / y2.de, 2), 'ch4.left': f(100 * y2.left), 'ch4.mu05': f(y05.mu),
    'ch5.s100': pc(a.share), 'ch5.s50': pc(b.share), 'ch5.d100': f(100 * a.d[0], 1), 'ch5.d50': f(100 * b.d[0], 1),
    'ch8.rk': pc(ik.ratio), 'ch8.dk': f(100 * ik.travel), 'ch8.rt': pc(it.ratio), 'ch8.dt': f(100 * it.travel),
    'ch9.fr': f(D.fr, 2), 'ch9.z': f(100 * D.z, 1), 'ch9.peak': f(M.worst(0.02, 0)), 'ch9.pw': pc(w.cutPeak), 'ch9.pk': pc(k.cutPeak), 'ch9.pt': pc(t.cutPeak), 'ch9.wlo': pc(ws[0]), 'ch9.whi': pc(ws[59]), 'ch9.wmid': pc((ws[29] + ws[30]) / 2)
  };
};
