// Prose numbers computed from models.js ({=name} in content.*.md).
module.exports = M => {
  const f = M.fmt, V = 3, N = M.sizeOf(V), area = N * N, tot = M.totalCodewords(V), code = l => M.encode(M.TEXT.dirt, { level: l, version: V }), max = l => M.promise(V, l) * M.BLOCKS[l][V - 1], pct = (x, d = 1) => f(x * 100, d);
  const out = { 'ch6.tot': f(tot), 'ch6.words': pct(tot * 8 / area, 0), 'ch6.h': f(max('H')), 'ch6.harea': pct(max('H') * 8 / area), 'ch6.hp': pct(max('H') / tot) };
  for (const l of ['M', 'H']) { const q = code(l), k = M.speckLimit(q), s = M.biggestPatch(q), p = l.toLowerCase(); if (l === 'M') out['ch7.mspeck'] = f(k); out[`ch7.${p}specka`] = pct(k / area); out[`ch7.${p}patcha`] = pct(s * s / area); }
  for (const l of M.LEVELS) { const s = M.biggestLogo(code(l)); out['ch9.' + l] = f(s); out[`ch9.${l}a`] = pct(s * s / area); }
  ['a', 'b', 'c'].forEach((k, i) => { out['dg.angle.' + k] = f(7 / Math.cos([0, 25, 45][i] * Math.PI / 180), 1); });
  out['dg.path.d'] = f(M.dataCodewords(1, 'M')); out['dg.path.e'] = f(M.totalCodewords(1) - M.dataCodewords(1, 'M'));
  for (const l of M.LEVELS) { out['dg.levels.' + l] = f(max(l)); out[`dg.levels.${l}p`] = pct(max(l) / tot); }
  const s = M.spots(); out['dg.spots.a'] = f(s.a); out['dg.spots.b'] = f(s.b); return out;
};
