/* How children learn to read: the page's models and the printed figures it draws.
   - ch2  a made-up script, three ways. Eight signs can be learnt. (reg) every letter keeps one sound; (exc) the same letters,
          but six words are said otherwise; (cmp) each word is one sign with a mark for its meaning and a part for its sound,
          and the part is exact, near (same vowel) or off, eight words each. What can be read is counted from the word lists.
   - ch4  Seymour, Aro and Erskine 2003, tables 2, 5 and 6: mean age at testing, children, words and nonwords right.
   - ch5  self-teaching. 300 words, frequency proportional to 1/rank. A running text of N words meets word r N x f(r) times on
          average; each meeting succeeds with chance p; k successes make it known. Successes are Poisson with mean N f(r) p.
   - ch6  two or three clues to an unknown printed word: which spoken words does each clue leave? The sound clue is computed from
          pronunciations: same consonants in the same order (English), same rhyme of the syllable, tone ignored (Chinese).
   - ch8  words read out x speech understood.
   - ch9  a window of legible letters; the eyes jump half of what they can see ahead.
   UMD: window.ReadModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ReadModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const fmt = (x, d) => { const s = Math.abs(x).toFixed(d || 0); const [i, f] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };

  /* ch2 */
  const LETTERS = ['a', 't', 's', 'm', 'i', 'n', 'u', 'k'];
  const WORDS = 'ta sa mi nu ku ma tam sit man nis kut sun tik mak nat sim kan mus tin kam sut nik muk tas'.split(' ');
  const ODD = { ta: 'tu', sa: 'si', mi: 'ma', nu: 'na', ku: 'ki', ma: 'mu' }; // the first six words, as they are really said in "exc"
  const PARTS = ['ta', 'si', 'mu', 'na', 'ki', 'ma', 'tu', 'sa'];
  // for each sound part, the three signs that hold it: said the same, said with the same vowel, said quite differently
  const FAMILY = [['ta', 'ka', 'mi'], ['si', 'ni', 'ku'], ['mu', 'tu', 'sa'], ['na', 'ma', 'ti'], ['ki', 'mi', 'nu'], ['ma', 'sa', 'su'], ['tu', 'nu', 'ka'], ['sa', 'na', 'mu']];
  const SIGNS = FAMILY.flatMap((f, p) => f.map((said, m) => ({ p, m, said }))); // m: meaning mark 0..2
  const near = (a, b) => a !== b && a.slice(1) === b.slice(1);
  // known: Set of indexes 0..7. Returns one state per word: null (cannot try), 'ok', 'near' or 'off', with what the rule says
  function script(mode, known) {
    if (mode === 'cmp') return SIGNS.map(s => { const rule = PARTS[s.p]; return { rule, said: s.said, state: !known.has(s.p) ? null : rule === s.said ? 'ok' : near(rule, s.said) ? 'near' : 'off' }; });
    return WORDS.map(w => { const said = mode === 'exc' && ODD[w] ? ODD[w] : w; return { rule: w, said, state: ![...w].every(c => known.has(LETTERS.indexOf(c))) ? null : said === w ? 'ok' : 'off' }; });
  }
  const tally = list => { const n = { ok: 0, near: 0, off: 0 }; list.forEach(x => { if (x.state) n[x.state]++; }); return n; };
  const first = k => new Set(Array.from({ length: k }, (_, i) => i));

  /* ch4: [key, grade, children, mean age in years, words % right, nonwords % right] in the order of the paper's tables */
  const EURO = [['fi', 1, 70, 7.87, 98.29, 95.04], ['el', 1, 44, 6.75, 97.60, 92.05], ['it', 1, 38, 6.89, 95.32, 89.40], ['es', 1, 40, 6.84, 94.72, 88.82], ['pt', 1, 38, 7.01, 73.54, 76.90], ['fr', 1, 45, 6.69, 79.07, 84.94], ['fr2', 2, 29, 7.94, 99.23, 97.42],
    ['at', 1, 57, 7.55, 97.47, 91.91], ['de', 1, 28, 7.40, 97.72, 94.35], ['no', 1, 40, 7.94, 91.81, 90.76], ['is', 1, 37, 6.86, 94.07, 86.49], ['sv', 1, 25, 7.48, 95.11, 87.67], ['nl', 1, 28, 6.97, 95.44, 82.24], ['da', 1, 65, 7.65, 71.07, 53.72], ['da2', 2, 40, 8.55, 92.57, 81.25], ['sc', 1, 30, 5.59, 33.89, 29.26], ['sc2', 2, 30, 6.56, 76.39, 63.52]]
    .map(([key, grade, n, age, word, non]) => ({ key, grade, n, age, word, non }));
  const euro = k => EURO.find(g => g.key === k);
  function corr(list, f, g) { const n = list.length, mx = list.reduce((s, r) => s + r[f], 0) / n, my = list.reduce((s, r) => s + r[g], 0) / n; let a = 0, b = 0, c = 0; list.forEach(r => { a += (r[f] - mx) * (r[g] - my); b += (r[f] - mx) ** 2; c += (r[g] - my) ** 2; }); return a / Math.sqrt(b * c); }
  const ageLink = (what, dropScots) => corr(EURO.filter(g => g.grade === 1 && !(dropScots && g.key === 'sc')), 'age', what);

  /* ch5 */
  const VOCAB = 300, H = Array.from({ length: VOCAB }, (_, i) => 1 / (i + 1)).reduce((a, b) => a + b);
  const freq = r => 1 / r / H;
  function tail(lam, k) { let t = Math.exp(-lam), s = 0; for (let j = 0; j < k; j++) { s += t; t *= lam / (j + 1); } return Math.max(0, 1 - s); } // P(Poisson >= k)
  const knownWord = (r, N, p, k) => tail(N * freq(r) * p, k);
  function selfTeach(N, p, k) { let words = 0, text = 0; for (let r = 1; r <= VOCAB; r++) { const q = knownWord(r, N, p, k); words += q; text += q * freq(r); } return { words, text, wins: N * p }; }

  /* ch6: print = what the print says (consonants or rhyme); words = [consonants or rhyme, meaning part fits, sentence fits] */
  const ITEMS = [
    { key: 'a', kind: 'en', print: 'b r', words: [['b r', 0, 1], ['b r', 0, 0], ['b r', 0, 0], ['b r', 0, 0], ['k t', 0, 1], ['s k w r l', 0, 1], ['m ng k', 0, 1], ['b', 0, 1]], answer: 0 },
    { key: 'b', kind: 'zh', print: 'ing', words: [['ing', 1, 1], ['iang', 1, 1], ['ei', 0, 1], ['eng', 0, 1], ['ing', 0, 0], ['ing', 0, 0], ['ing', 0, 0], ['an', 0, 1]], answer: 0 },
    { key: 'c', kind: 'en', print: 'g r t', words: [['g r t', 0, 1], ['g r t', 0, 0], ['g r t', 0, 0], ['g d', 0, 1], ['f n', 0, 1], ['l ng', 0, 1], ['s d', 0, 1], ['g t', 0, 0]], answer: 0 },
    { key: 'd', kind: 'zh', print: 'u', words: [['u', 1, 1], ['e', 1, 1], ['ai', 1, 1], ['iang', 1, 1], ['u', 0, 0], ['u', 0, 0], ['u', 0, 0], ['an', 0, 1]], answer: 0 },
    { key: 'e', kind: 'en', print: 'n', words: [['w n', 0, 1], ['n', 0, 1], ['n', 0, 0], ['n', 0, 0], ['n', 0, 0], ['dh s', 0, 1], ['h r', 0, 1], ['t', 0, 0]], answer: 0 },
    { key: 'f', kind: 'zh', print: 'ong', words: [['iang', 1, 1], ['e', 1, 1], ['ai', 1, 1], ['ong', 0, 1], ['ong', 0, 0], ['ong', 0, 0], ['ong', 0, 0], ['ang', 0, 1]], answer: 0 },
  ];
  const left = (item, on) => item.words.map((w, i) => i).filter(i => { const [s, m, c] = item.words[i]; return (!on.sound || s === item.print) && (!on.part || item.kind !== 'zh' || m) && (!on.sentence || c); });

  /* ch8 */
  const understood = (w, l) => w * l, START8 = { w: 0.6, l: 0.8 };

  /* ch9 */
  const jump = right => right / 2; // the slider moves in twos, so this is a whole number
  function stops(len, right) { const out = [0]; while (out[out.length - 1] + right < len - 1) out.push(Math.min(len - 1, out[out.length - 1] + jump(right))); return out; }

  /* printed figures */
  const FIG = {
    phone: { cn: { yes: [12, 83], no: [18, 21] }, pt: { yes: [30, 72], no: [30, 19] } }, // Read et al. 1986 table 3; Morais et al. 1979
    phonics: { nrp: 0.41, early: 0.55, late: 0.27, camilli: 0.24, five: [0.22, 0.30], seven: 0.07 },
    home: { dialogic: 0.59, shared: 0.194, active: 0.028 },
    span: { en: [4, 15], zh: [1, 2] },
  };
  return { fmt, LETTERS, WORDS, ODD, PARTS, FAMILY, SIGNS, script, tally, first, EURO, euro, corr, ageLink, VOCAB, freq, tail, knownWord, selfTeach, ITEMS, left, understood, START8, jump, stops, FIG };
});
