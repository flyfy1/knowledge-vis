// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, part = (M.YEAR - 365) * 1440, moon12 = 12 * M.MONTH, gap = M.YEAR - moon12, heb = 235 / 19 * M.HPART / 25920;
  let lo = 99, hi = 0; for (let y = 1929; y <= 2100; y++) { const t = M.terms(y); for (let i = 0; i < 24; i++) { const d = t[i + 1].jd - t[i].jd; lo = Math.min(lo, d); hi = Math.max(hi, d); } }
  const leap = {}; let leaps = 0; for (let y = 1929; y <= 2100; y++) { const m = M.leapOf(y); if (m) { leap[m] = (leap[m] || 0) + 1; leaps++; } }
  // 19th birthdays: Gregorian date against Chinese date, every day of birth 1929-2081 (29 February and missing 30ths left out)
  let n = 0, same = 0, near = 0; for (let j = M.jdnG(1929, 1, 1); j <= M.jdnG(2081, 12, 31); j++) { const g = M.gOf(j); if (g.m === 2 && g.d === 29) continue; const q = M.toLunar(j), b = M.fromLunar(q.y + 19, q.m, false, q.d); if (b === null) continue; const e = Math.abs(b - M.jdnG(g.y + 19, g.m, g.d)); n++; if (e === 0) same++; if (e <= 1) near++; }
  return {
    'ch1.h': f(Math.floor(part / 60)), 'ch1.m': f(part % 60), 'ch1.none': f(M.drift('none', 100).end), 'ch1.j': f(M.drift('four', 100).perDay), 'ch1.l400': f(M.drift('full', 400).leaps),
    'ch2.y12': f(moon12, 2), 'ch2.gap': f(gap, 2), 'ch2.ratio': f(M.YEAR / M.MONTH, 2), 'ch2.e19': f(M.cycle(19).err * 24),
    'ch4.drift': f((1582 - 325) * (365.25 - M.YEAR)), 'ch5.round': f(moon12 / gap),
    'ch6.year': f(heb, 3), 'ch6.per': f(1 / (heb - M.YEAR)),
    'ch8.min': f(lo, 1), 'ch8.max': f(hi, 1), 'ch9.summer': f(leap[4] + leap[5] + leap[6]), 'ch9.winter': f(Math.max(leap[9], leap[10], leap[11])), 'ch9.leaps': f(leaps),
    'ch11.same': f(100 * same / n), 'ch11.near': f(100 * near / n),
  };
};
