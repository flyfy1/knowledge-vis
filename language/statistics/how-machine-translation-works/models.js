/* Models for "How does Google Translate work". Language-neutral; no DOM. Every sentence and count here is this page's own. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.TranslationModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => { const [a, b] = Math.abs(x).toFixed(d || 0).split('.'), v = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); return (x < 0 && /[1-9]/.test(v) ? '−' : '') + v; };
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* ───── ch3: which word goes with which (IBM Model 1 without the empty word, t(English | German), flat start) ───── */
const PAIRS = [
  { g: ['der', 'Hund'], e: ['the', 'dog'] },
  { g: ['der', 'Ball'], e: ['the', 'ball'] },
  { g: ['ein', 'Ball'], e: ['a', 'ball'] },
  { g: ['ein', 'Hund'], e: ['a', 'dog'] },
  { g: ['ein', 'roter', 'Ball'], e: ['a', 'red', 'ball'] },
];
const TRUE = { der: 'the', Hund: 'dog', Ball: 'ball', ein: 'a', roter: 'red' };
function align(pairs, rounds) {
  const G = Object.keys(TRUE).filter(g => pairs.some(p => p.g.includes(g))), E = Object.values(TRUE).filter(e => pairs.some(p => p.e.includes(e)));
  let t = {}; const hist = [];
  for (const g of G) { t[g] = {}; for (const e of E) t[g][e] = 1 / E.length; }
  hist.push(t);
  for (let r = 0; r < rounds; r++) {
    const c = {}; for (const g of G) { c[g] = {}; for (const e of E) c[g][e] = 0; }
    for (const p of pairs) for (const e of p.e) { const z = p.g.reduce((a, g) => a + t[g][e], 0); for (const g of p.g) c[g][e] += t[g][e] / z; }
    const n = {}; for (const g of G) { const s = E.reduce((a, e) => a + c[g][e], 0); n[g] = {}; for (const e of E) n[g][e] = c[g][e] / s; }
    t = n; hist.push(t);
  }
  return { G, E, t, hist };
}
/* what the table says about one German word: its best English word, and whether another is level with it */
const best = (t, g) => { const L = Object.entries(t[g]).sort((a, b) => b[1] - a[1]); return { e: L[0][0], p: L[0][1], tie: L.length > 1 && L[0][1] - L[1][1] < 1e-9 }; };

/* ───── ch4: every order of the words, scored by which word followed which in a few English sentences ───── */
const TEXT = [
  'I have eaten the bread', 'today I bake bread', 'the man bites the apple', 'the dog sleeps',
  'I buy bread', 'you have eaten the apple', 'the man has the dog', 'today I have the ball',
  'I have the apple', 'the dog has eaten', 'today you buy bread', 'the man sleeps',
];
const JOBS = {
  eat: { g: 'Ich habe den Apfel gegessen', w: 'I have the apple eaten', right: 'I have eaten the apple' },
  buy: { g: 'Heute kaufe ich Brot', w: 'today buy I bread', right: 'today I buy bread' },
  bite: { g: 'Den Mann beißt der Hund', w: 'the man bites the dog', right: 'the dog bites the man' },
};
const STEP = 0.05; // added to every count, so an unseen neighbour is unlikely, not impossible
const VOC = [...new Set((TEXT.join(' ') + ' ' + Object.values(JOBS).map(j => j.w).join(' ')).split(' '))];
function follow(n) { const c = {}, s = {}; for (const line of TEXT.slice(0, n)) { const w = ['^', ...line.split(' '), '$']; for (let i = 1; i < w.length; i++) { const k = w[i - 1] + ' ' + w[i]; c[k] = (c[k] || 0) + 1; s[w[i - 1]] = (s[w[i - 1]] || 0) + 1; } } return (a, b) => ((c[a + ' ' + b] || 0) + STEP) / ((s[a] || 0) + STEP * (VOC.length + 1)); }
const chance = (f, words) => { const w = ['^', ...words, '$']; let p = 1; for (let i = 1; i < w.length; i++) p *= f(w[i - 1], w[i]); return p; };
function orders(words) { const out = new Set(), go = (l, r) => { if (!r.length) out.add(l.join(' ')); r.forEach((x, i) => go([...l, x], [...r.slice(0, i), ...r.slice(i + 1)])); }; go([], words); return [...out]; }
function rank(job, n) {
  const J = JOBS[job], f = follow(n), L = orders(J.w.split(' ')).map(s => ({ s, p: chance(f, s.split(' ')) })), z = L.reduce((a, x) => a + x.p, 0);
  L.forEach(x => { x.p /= z; }); L.sort((a, b) => b.p - a.p || (a.s < b.s ? -1 : 1));
  const right = L.find(x => x.s === J.right), above = L.filter(x => x.p > right.p * (1 + 1e-9)).length, level = L.filter(x => Math.abs(x.p / L[0].p - 1) < 1e-9).length;
  return { list: L, n: L.length, place: above + 1, right, level };
}

/* ───── ch6: overlap with a reference (BLEU's recipe on one sentence, no smoothing) ───── */
const REFS = ['the man did not bite the dog', 'the dog was not bitten by the man'];
const CANDS = [
  { id: 'swap', s: 'the dog did not bite the man', ok: false },
  { id: 'mix', s: 'bite the dog the man did not', ok: false },
  { id: 'lost', s: 'the man did bite the dog', ok: false },
  { id: 'pass', s: 'the dog was not bitten by the man', ok: true },
  { id: 'free', s: 'that man never bit that dog', ok: true },
];
const grams = (w, n) => { const m = new Map(); for (let i = 0; i + n <= w.length; i++) { const k = w.slice(i, i + n).join(' '); m.set(k, (m.get(k) || 0) + 1); } return m; };
function bleu(cand, refs, max) {
  const c = cand.split(' '), R = refs.map(r => r.split(' ')), P = [];
  for (let n = 1; n <= max; n++) { let hit = 0, all = 0; for (const [k, v] of grams(c, n)) { all += v; hit += Math.min(v, Math.max(...R.map(r => grams(r, n).get(k) || 0))); } P.push({ hit, all }); }
  const len = R.map(r => r.length).sort((a, b) => Math.abs(a - c.length) - Math.abs(b - c.length) || a - b)[0], brief = c.length >= len ? 1 : Math.exp(1 - len / c.length);
  return { P, brief, score: P.some(p => !p.hit) ? 0 : brief * Math.exp(P.reduce((a, p) => a + Math.log(p.hit / p.all), 0) / max) };
}
const scores = (two, max) => CANDS.map(c => Object.assign({}, c, bleu(c.s, two ? REFS : REFS.slice(0, 1), max)));

/* ───── ch7: through a language that does not say he or she. p = share of "he", c = share of sentences whose words settle it ───── */
function back(p, c, how) {
  const open = 1 - c;
  if (how === 'major') return { right: c + open * p, wrong: open * (1 - p), ask: 0, he: c * p + open, she: c * (1 - p) };
  if (how === 'draw') return { right: c + open * (p * p + (1 - p) * (1 - p)), wrong: 2 * open * p * (1 - p), ask: 0, he: p, she: 1 - p };
  return { right: c, wrong: 0, ask: open, he: c * p, she: c * (1 - p) };
}

/* ───── ch8: the same method on an invented language: 40 words, word r used in proportion to 1/r, five words a sentence ───── */
const WORDS = 40, LEN = 5, SIZES = [10, 20, 50, 100, 200, 500, 1000], TURNS = 12;
const HARM = Array.from({ length: WORDS }, (_, i) => 1 / (i + 1)).reduce((a, x) => a + x, 0), share = r => 1 / (r + 1) / HARM;
const CUM = []; { let s = 0; for (let i = 0; i < WORDS; i++) { s += share(i); CUM.push(s); } }
function pairsOf(n, bad, seed) { // the first n pairs of one endless list; a bad pair gets the translation of some other sentence
  const f = rng(seed), g = rng(seed + 1000), draw = h => { const x = h(); let i = 0; while (i < WORDS - 1 && CUM[i] < x) i++; return i; }, out = [];
  for (let k = 0; k < n; k++) { const s = Array.from({ length: LEN }, () => draw(f)), u = g(), o = Array.from({ length: LEN }, () => draw(g)); out.push([s, u < bad ? o : s]); }
  return out;
}
function learn(n, bad, seed) {
  const D = pairsOf(n, bad, seed), W = WORDS; let t = new Float64Array(W * W).fill(1 / W); const seen = new Array(W).fill(false);
  for (const [s] of D) for (const x of s) seen[x] = true;
  for (let r = 0; r < TURNS; r++) {
    const c = new Float64Array(W * W);
    for (const [s, e] of D) for (const y of e) { let z = 0; for (const x of s) z += t[x * W + y]; if (z) for (const x of s) c[x * W + y] += t[x * W + y] / z; }
    for (let x = 0; x < W; x++) { let z = 0; for (let y = 0; y < W; y++) z += c[x * W + y]; for (let y = 0; y < W; y++) t[x * W + y] = z ? c[x * W + y] / z : 0; }
  }
  const state = seen.map((v, x) => { if (!v) return 'never'; let b = -1, tie = false; for (let y = 0; y < W; y++) { const d = b < 0 ? 1 : t[x * W + y] - t[x * W + b]; if (d > 1e-9) { b = y; tie = false; } else if (Math.abs(d) <= 1e-9) tie = true; } return b === x && !tie ? 'right' : 'wrong'; });
  return { state, right: state.filter(v => v === 'right').length, wrong: state.filter(v => v === 'wrong').length, never: state.filter(v => v === 'never').length };
}

/* published figures drawn on this page */
const PUB = {
  gnmt: { old: 3.694, neural: 4.263, human: 4.636 }, // Wu and others 2016, table 10, Chinese to English, scale 0 to 6
  parity: { sentence: [50, 9, 41], document: [37, 11, 52] }, // Läubli and others 2018, figure 1a: machine, level, human (%)
  wmt: [['ende', 73.0, 79.1], ['enja', 86.0, 90.6], ['zhja', 79.6, 78.1], ['enis', 87.5, 84.9], ['enlij', 84.7, 66.0]], // Kocmi and others 2026: human, best system
};
const closed = q => (q.neural - q.old) / (q.human - q.old);

return { fmt, rng, PAIRS, TRUE, align, best, TEXT, JOBS, follow, chance, orders, rank, REFS, CANDS, bleu, scores, back, WORDS, LEN, SIZES, share, learn, pairsOf, PUB, closed };
});
