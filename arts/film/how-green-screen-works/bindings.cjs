// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, T = M.THINGS, W = M.WALLS, dark = M.scene('dark'), half = M.mix(T.grey, W.green, 0.5);
  const keyed = (wall, o, shot) => M.report(M.key(M.shoot(dark, wall, shot), wall, o), dark);
  const kept = (wall, who) => f(100 * M.keyAlpha(M.CHART[who], W[wall], wall, 'one'));
  const lit = (u, lo, hi) => M.report(M.key(M.shoot(dark, 'green', { noise: M.NOISE, uneven: u }), 'green', { lo, hi }), dark);
  const cut = (wall, mode) => f(M.report(M.key(M.coarse(M.shoot(dark, wall), M.W, M.H, mode), wall), dark).soft, 1);
  const rim = d => { const c = M.rim(T.grey, 3, d, 'green').C; return f(100 * (c[1] / c[0] - 1)); };
  const two = (w2, o) => M.report(M.liftTwo(M.shoot(dark, 'green'), M.shoot(dark, w2, o), 'green', w2).al, dark);
  return {
    'ch2.light': String(M.byte(0.5 * M.dec(200 / 255) + 0.5 * M.dec(40 / 255))), 'ch2.min': f(Math.ceil(100 * M.alphaMin(half, W.green))),
    'ch2.grey': String(M.byte(T.grey[0])), 'ch2.bad': M.unmixStored(half, W.green, 0.5).map(v => Math.round(255 * v)).join(' '),
    'ch3.redLight': kept('red', 'light'), 'ch3.redDark': kept('red', 'dark'), 'ch3.leakLight': f(100 - kept('green', 'light')), 'ch3.leakDark': f(100 - kept('green', 'dark')),
    'ch3.skinRed': f(100 * M.keeps('red', 'one').skin), 'ch3.blond': f(100 * M.keeps('green', 'one').blond),
    'ch3.softOne': f(keyed('green', { rule: 'one' }).soft, 1), 'ch3.softBoth': f(keyed('green', { rule: 'both' }).soft, 1), 'ch3.luma': f(100 * M.KG), 'ch3.lumaBlue': f(100 * M.KB),
    'ch4.even': f(lit(0.1, 0.1, 1).hair), 'ch4.uneven': f(lit(0.4, 0.4, 0.95).hair), 'ch4.leftOver': f(lit(0.4, 0.1, 1).left),
    'ch5.half': rim(0.5), 'ch5.two': rim(2), 'ch5.three': rim(3),
    'ch6.gFull': cut('green', 'full'), 'ch6.gQ': cut('green', 'quarter'), 'ch6.bFull': cut('blue', 'full'), 'ch6.bQ': cut('blue', 'quarter'),
    'ch8.one': f(keyed('green').soft, 1), 'ch8.two': f(two('blue').soft, 1), 'ch8.shift': f(two('blue', { shift: 1 }).soft, 1), 'ch8.leak': f(two('black', { gain: 0.9 }).holes), 'ch8.cancel': f(two('blue', { gain: 0.9 }).holes)
  };
};
