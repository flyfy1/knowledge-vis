/* Models for "How were hieroglyphs deciphered?". Language-neutral; no DOM. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.ScriptModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => { const [a, b] = Math.abs(x).toFixed(d || 0).split('.'), v = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); return (x < 0 && /[1-9]/.test(v) ? '−' : '') + v; };
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map(p => [x, ...p]));

/* ───── the invented signs: connected strokes on a 3 × 3 grid of points, all different ───── */
const SEG = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { const p = y * 3 + x; if (x < 2) SEG.push([p, p + 1]); if (y < 2) SEG.push([p, p + 3]); if (x < 2 && y < 2) SEG.push([p, p + 4]); if (x > 0 && y < 2) SEG.push([p, p + 2]); }
const bits = m => { let k = 0; while (m) { k += m & 1; m >>>= 1; } return k; };
const GLYPHS = (() => {
  const r = rng(77), out = [], seen = new Set();
  const connected = s => { const q = [s[0]], on = new Set(q); while (q.length) { const a = SEG[q.pop()]; for (const t of s) if (!on.has(t) && SEG[t].some(p => a.includes(p))) { on.add(t); q.push(t); } } return on.size === s.length; };
  let tries = 0;
  while (out.length < 520) {
    tries++; const k = 3 + Math.floor(r() * 3), s = shuffle(SEG.map((_, i) => i), r).slice(0, k); if (!connected(s)) continue;
    // crossing diagonals of one square are allowed; a dot or ring marks half of the signs
    const pts = new Set(s.flatMap(i => SEG[i])); if ([...pts].some(p => p % 3 === 0) + [...pts].some(p => p % 3 === 2) + [...pts].some(p => p < 3) + [...pts].some(p => p > 5) < 4) continue;
    const mark = Math.floor(r() * 3), free = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(p => !pts.has(p)); if (mark && !free.length) continue;
    const g = { m: s.reduce((a, i) => a | (1 << i), 0), dot: mark === 1 ? free[Math.floor(r() * free.length)] : -1, ring: mark === 2 ? free[Math.floor(r() * free.length)] : -1 };
    const dist = h => bits(g.m ^ h.m) + (g.dot !== h.dot ? 1 : 0) + (g.ring !== h.ring ? 1 : 0), need = out.length < 45 ? 5 : 1;
    if (seen.has(g.m + '/' + g.dot + '/' + g.ring) || out.slice(0, need === 5 ? 45 : 0).some(h => dist(h) < need)) continue;
    seen.add(g.m + '/' + g.dot + '/' + g.ring); out.push(g);
  }
  return out;
})();
/* parts of sign i in a box of side s: lines [x1,y1,x2,y2], dots and rings [x,y,r] */
function glyph(i, s) {
  const g = GLYPHS[i], a = s * 0.16, u = (s - 2 * a) / 2, P = p => [a + (p % 3) * u, a + Math.floor(p / 3) * u], lines = [];
  SEG.forEach(([p, q], k) => { if (g.m & (1 << k)) lines.push([...P(p), ...P(q)]); });
  return { lines, dot: g.dot < 0 ? null : [...P(g.dot), s * 0.075], ring: g.ring < 0 ? null : [...P(g.ring), s * 0.1] };
}

/* ───── lab 1: how many different signs ───── */
function growth(seq) { const seen = new Set(), g = [0]; seq.forEach(x => { seen.add(x); g.push(seen.size); }); return g; }
/* Mackay's rough estimate of the whole inventory from L signs of which M are different: L²/(L − M) − L = LM/(L − M) */
const mackay = (L, M) => L > M ? L * M / (L - M) : Infinity;
const kindOf = n => n < 40 ? 'letters' : n <= 150 ? 'syllables' : 'words';

/* ───── lab 2: three royal names. Signs in reading order; the last two of the queen's cartouche are a feminine ending, not sounds of the name ───── */
const CARTS = [
  { id: 'c1', signs: ['p', 't1', 'o', 'l', 'm', 'i', 'i', 's'], tail: [], name: 'PTOLMEES' },
  { id: 'c2', signs: ['k1', 'l', 'i', 'o', 'p', 'a', 't2', 'r', 'a'], tail: ['t1', 'egg'], name: 'KLEOPATRA' },
  { id: 'c3', signs: ['a', 'l', 'k2', 's', 'i', 'n', 't2', 'r', 's2'], tail: [], name: 'ALKSENTRS' },
];
const NAMELIST = ['PTOLMEES', 'ARSINOE', 'BERENIKE', 'KLEOPATRA', 'PHILIPPOS', 'ALKSENTRS'];
/* picks: a name or '' per cartouche. A sign must keep one letter everywhere; two signs may share a letter. */
function tryNames(picks) {
  const val = {}, bad = new Set(), rows = CARTS.map((c, i) => ({ long: picks[i] ? picks[i].length - c.signs.length : 0 }));
  CARTS.forEach((c, i) => { if (picks[i]) c.signs.forEach((g, k) => { const x = picks[i][k]; if (!x) return; (val[g] = val[g] || new Set()).add(x); if (val[g].size > 1) bad.add(g); }); });
  const letter = {}; for (const g of Object.keys(val)) letter[g] = [...val[g]].join('/');
  return { letter, bad: [...bad], rows, known: Object.keys(letter).filter(g => !bad.has(g)).length, ok: !bad.size && rows.every(r => !r.long) };
}

/* ───── lab 3: the grid. Three endings and four stems of an invented language; four headings, one of them a town ───── */
const CONS = ['k', 'm', 'n', 't'], VOW = ['a', 'i', 'u'];
const GRID = (() => {
  const syl = []; CONS.forEach(c => VOW.forEach(v => syl.push(c + v)));
  const sign = {}; shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], rng(5)).forEach((g, i) => { sign[syl[i]] = g; });
  const w = s => s.match(/../g).map(x => sign[x]);
  const stems = ['tamik', 'kunam', 'mitun', 'nukit'];           // each noun in the three cases -a, -i, -u
  const families = stems.map(st => VOW.map(v => w(st + v)));
  const headings = ['tanimu', 'kimatuni', 'numakati', 'matukini'].map(w); // signs per heading: 3 or 4
  return { syl, sign, stems, families, headings, town: ['ki', 'ma', 'tu', 'ni'], townAt: 1, headText: ['tanimu', 'kimatuni', 'numakati', 'matukini'] };
})();
/* clues a reader can see: the last sign of the three forms of one noun share a consonant; the last signs in one case share a vowel */
function gridClues(G) { return { rows: G.families.map(f => f.map(x => x[x.length - 1])), cols: VOW.map((_, c) => G.families.map(f => f[c][f[c].length - 1])) }; }
/* cells: array of 12 (row × 3 + column) holding sign numbers or null */
function judgeGrid(cells, G) {
  const K = gridClues(G), at = {}; cells.forEach((g, i) => { if (g != null) at[g] = i; });
  const same = (list, f) => list.every(g => at[g] != null) && new Set(list.map(g => f(at[g]))).size === 1;
  const rows = K.rows.filter(l => same(l, i => Math.floor(i / 3))).length, cols = K.cols.filter(l => same(l, i => i % 3)).length;
  return { placed: Object.keys(at).length, rows, cols, ok: rows === 4 && cols === 3 };
}
/* all ways to give the rows consonants and the columns vowels so that heading h spells the town */
function namings(cells, heading, town) {
  const at = {}; cells.forEach((g, i) => { if (g != null) at[g] = i; }); const out = [];
  if (heading.length !== town.length) return out;
  for (const cp of perms(CONS)) for (const vp of perms(VOW)) if (heading.every((g, i) => at[g] != null && cp[Math.floor(at[g] / 3)] + vp[at[g] % 3] === town[i])) out.push({ cp, vp });
  return out;
}
const readWord = (w, cells, nm) => w.map(g => { const i = cells.indexOf(g); return nm.cp[Math.floor(i / 3)] + nm.vp[i % 3]; }).join('');

/* ───── lab 4: a letter-for-letter cipher ───── */
const KEYBITS = (() => { let s = 0; for (let i = 2; i <= 26; i++) s += Math.log2(i); return s; })();
const H0 = Math.log2(26);
const unicity = (keyBits, perLetterRandom, perLetterReal) => keyBits / (perLetterRandom - perLetterReal);
function encipher(text, seed) { const k = shuffle([...Array(26).keys()], rng(seed)); return { key: k, c: [...text].map(ch => k[ch.charCodeAt(0) - 97]) }; }
function byCounts(c, uni) { // most frequent sign ↔ most frequent letter
  const n = new Array(26).fill(0); c.forEach(x => n[x]++);
  const a = [...Array(26).keys()].sort((x, y) => n[y] - n[x] || x - y), b = [...Array(26).keys()].sort((x, y) => uni[y] - uni[x]); const d = []; a.forEach((x, i) => { d[x] = b[i]; }); return d; // sign → letter
}
function logBig(big) { const L = []; for (let i = 0; i < 26; i++) { let s = 0; for (let j = 0; j < 26; j++) s += big[i * 26 + j] + 0.3; for (let j = 0; j < 26; j++) L.push(Math.log((big[i * 26 + j] + 0.3) / s)); } return L; }
function byPairs(c, uni, LB, tries, seed) { // hill-climbing on letter pairs from several starts
  const P = new Float64Array(676); for (let i = 1; i < c.length; i++) P[c[i - 1] * 26 + c[i]]++;
  const used = [...new Set(c)], r = rng(seed || 1), n = new Array(26).fill(0); c.forEach(x => n[x]++);
  const score = d => { let s = 0; for (const i of used) for (const j of used) { const k = P[i * 26 + j]; if (k) s += k * LB[d[i] * 26 + d[j]]; } return s; };
  let best = null, bs = -Infinity;
  for (let t = 0; t < tries; t++) {
    const d = byCounts(c, uni); if (t) for (let k = 0; k < 4 + t; k++) { const i = Math.floor(r() * 26), j = Math.floor(r() * 26); [d[i], d[j]] = [d[j], d[i]]; }
    let s = score(d), go = true;
    while (go) { go = false; for (let i = 0; i < 25; i++) for (let j = i + 1; j < 26; j++) { if (!n[i] && !n[j]) continue; [d[i], d[j]] = [d[j], d[i]]; const z = score(d); if (z > s + 1e-9) { s = z; go = true; } else [d[i], d[j]] = [d[j], d[i]]; } }
    if (s > bs) { bs = s; best = d.slice(); }
  }
  return best;
}
const share = (c, d, text) => { let k = 0; c.forEach((x, i) => { if (d[x] === text.charCodeAt(i) - 97) k++; }); return k / c.length; };
const LENS = [10, 20, 30, 40, 60, 80, 120, 160, 200, 240, 320, 400, 480, 600];
const solve = (S, p, n, key, how, LB) => { const x = S.pass[p].slice(0, n), e = encipher(x, 7 * key + p), d = how === 'count' ? byCounts(e.c, S.uni) : byPairs(e.c, S.uni, LB, 8, 3); return { x, c: e.c, d, right: share(e.c, d, x) }; };

/* ───── lab 5: how many readings survive ───── */
const LET = ['a', 'i', 'o', 'k', 'm', 'n', 't'], KEYS = perms([0, 1, 2, 3, 4, 5, 6]);
const LEX = {};
/* every assignment of the seven letters to the seven signs under which at least words − spare of the first k words are in the list */
function survivors(k, lang, spare) {
  const set = new Set(LEX[lang]), out = new Map();
  const signs = new Set(INSCR.slice(0, k).flat());
  for (const p of KEYS) { let miss = 0; const r = []; for (let i = 0; i < k && miss <= spare; i++) { const w = INSCR[i].map(g => LET[p[g]]).join(''); r.push(w); if (!set.has(w)) miss++; } if (miss <= spare) { const id = r.join(' '); if (!out.has(id)) out.set(id, r); } }
  return { n: out.size, list: [...out.values()], signs: signs.size };
}

/* two invented word lists: a is the language of the inscription, b a wrong guess; and the inscription as sign numbers */
LEX.a = ["aka", "ako", "ati", "iko", "ikok", "ina", "kak", "kami", "kiko", "kini", "kitat", "kot", "koti", "mak", "mam", "mi", "mika", "miki", "mimo", "mito", "mo", "mom", "momak", "mona", "monok", "naka", "nam", "nan", "nati", "nino", "no", "nokik", "ok", "omat", "ono", "ot", "tim", "tin", "to", "toki", "tot", "toto"];
LEX.b = ["am", "ami", "amo", "iki", "iman", "iti", "kana", "katon", "ki", "kika", "kin", "kok", "kono", "mako", "mama", "mim", "mono", "mot", "na", "namit", "ni", "niki", "nimi", "ninat", "nit", "niti", "nomo", "oki", "om", "omam", "ona", "ta", "taka", "takak", "tan", "tat", "tit", "toko", "tom", "tomi", "ton", "tono"];
const TRUE_WORDS = ['tim', 'iko', 'mom', 'kini', 'mito', 'nan', 'tot'], KEY5 = [4, 6, 2, 5, 0, 3, 1];
const INSCR = TRUE_WORDS.map(w => [...w].map(c => KEY5[LET.indexOf(c)]));
const PCT = (S, how, n, LB) => { let a = 0; for (let p = 0; p < 8; p++) for (let k = 1; k <= 3; k++) a += solve(S, p, n, k, how, LB).right; return a / 24; };
return { fmt, rng, shuffle, perms, GLYPHS, glyph, growth, mackay, kindOf, CARTS, NAMELIST, tryNames, CONS, VOW, GRID, gridClues, judgeGrid, namings, readWord, KEYBITS, H0, unicity, encipher, byCounts, logBig, byPairs, share, LENS, solve, PCT, LET, LEX, survivors, TRUE_WORDS, INSCR };
});
