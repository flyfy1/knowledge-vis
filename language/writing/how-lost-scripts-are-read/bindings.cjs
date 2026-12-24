// Prose numbers computed from models.js and data.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const D = require('./data.js'), f = M.fmt, g = M.growth(D.kana), at = n => M.LENS.indexOf(n);
  let k87 = 0; for (let i = 2; i <= 87; i++) k87 += Math.log2(i);
  return {
    kana100: f(g[100]), kana100r: f(100 - g[100]), kana100e: f(M.mackay(100, g[100])), kanaAll: f(g[1500]),
    keybits: f(M.KEYBITS), uni: f(M.unicity(M.KEYBITS, M.H0, 1)), key87: f(k87), key87x: f(k87 / M.KEYBITS),
    p200: f(100 * D.curve.pairs[at(200)]), c200: f(100 * D.curve.count[at(200)]),
  };
};
