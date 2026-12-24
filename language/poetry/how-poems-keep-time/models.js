/* Models for "What is iambic pentameter? How poems keep time". Language-neutral; no DOM. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.PoemModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => { const [a, b] = Math.abs(x).toFixed(d || 0).split('.'), v = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); return (x < 0 && /[1-9]/.test(v) ? '−' : '') + v; };

/* ───── English: dictionary stress (CMU Pronouncing Dictionary) for eight lines ─────
   Each syllable: [text, end of word?, code]. 1 stressed and 0 unstressed inside a longer word (from the dictionary);
   c a one-syllable word of content (guess: strong), f a one-syllable grammar word (guess: weak). Both may go either way. */
const LINES = [
  { id: 'summer', s: [['Shall', 1, 'f'], ['I', 1, 'f'], ['com', 0, '0'], ['pare', 1, '1'], ['thee', 1, 'f'], ['to', 1, 'f'], ['a', 1, 'f'], ['sum', 0, '1'], ['mer’s', 1, '0'], ['day?', 1, 'c']] },
  { id: 'clock', s: [['When', 1, 'f'], ['I', 1, 'f'], ['do', 1, 'f'], ['count', 1, 'c'], ['the', 1, 'f'], ['clock', 1, 'c'], ['that', 1, 'f'], ['tells', 1, 'c'], ['the', 1, 'f'], ['time', 1, 'c']] },
  { id: 'rough', s: [['Rough', 1, 'c'], ['winds', 1, 'c'], ['do', 1, 'f'], ['shake', 1, 'c'], ['the', 1, 'f'], ['dar', 0, '1'], ['ling', 1, '0'], ['buds', 1, 'c'], ['of', 1, 'f'], ['May', 1, 'c']] },
  { id: 'window', s: [['But', 1, 'f'], ['soft!', 1, 'c'], ['What', 1, 'f'], ['light', 1, 'c'], ['through', 1, 'f'], ['yon', 0, '1'], ['der', 1, '0'], ['win', 0, '1'], ['dow', 1, '0'], ['breaks?', 1, 'c']] },
  { id: 'batter', s: [['Bat', 0, '1'], ['ter', 1, '0'], ['my', 1, 'f'], ['heart,', 1, 'c'], ['three-', 0, 'c'], ['per', 0, '1'], ['soned', 1, '0'], ['God;', 1, 'c'], ['for', 1, 'f'], ['you', 1, 'f']] },
  { id: 'desert', s: [['And', 1, 'f'], ['dare', 1, 'c'], ['me', 1, 'f'], ['to', 1, 'f'], ['the', 1, 'f'], ['de', 0, '1'], ['sert', 1, '0'], ['with', 1, 'f'], ['thy', 1, 'f'], ['sword', 1, 'c']] },
  { id: 'minds', s: [['Let', 1, 'c'], ['me', 1, 'f'], ['not', 1, 'f'], ['to', 1, 'f'], ['the', 1, 'f'], ['mar', 0, '1'], ['riage', 1, '0'], ['of', 1, 'f'], ['true', 1, 'c'], ['minds', 1, 'c']] },
  { id: 'alice', s: [['the', 1, 'f'], ['most', 1, 'f'], ['con', 0, '0'], ['fus', 0, '1'], ['ing', 1, '0'], ['thing', 1, 'c'], ['I', 1, 'f'], ['ev', 0, '1'], ['er', 1, '0'], ['heard', 1, 'c']] },
];
const isFree = c => c === 'c' || c === 'f';
const guess = L => L.s.map(x => x[2] === '1' || x[2] === 'c' ? 1 : 0);
const STRICT = [0, 1, 0, 1, 0, 1, 0, 1, 0, 1];
const FEET = ['pyrrhic', 'iamb', 'trochee', 'spondee'];           // weak weak, weak strong, strong weak, strong strong
const feet = m => [0, 1, 2, 3, 4].map(i => FEET[m[2 * i] * 2 + m[2 * i + 1]]);
/* This page's simple test for "keeps to the usual changes": strong syllables only in even places, any even place may be light,
   and the first pair may be turned round. A deliberate simplification: heavy syllables in odd places are common in real verse. */
const usual = m => { const a = m[0] === 1 && m[1] === 0 ? [0, 1, ...m.slice(2)] : m; return [0, 2, 4, 6, 8].every(i => !a[i]); };
const strict = m => m.every((x, i) => x === STRICT[i]);
const conflicts = (L, m) => L.s.map((x, i) => (x[2] === '1' && !m[i]) || (x[2] === '0' && m[i]) ? i : -1).filter(i => i >= 0);
/* every reading the dictionary permits: words of more than one syllable are fixed, one-syllable words may go either way */
function readings(L) {
  let out = [[]];
  for (const x of L.s) out = out.flatMap(r => isFree(x[2]) ? [[...r, 0], [...r, 1]] : [[...r, Number(x[2])]]);
  return out;
}

/* ───── Chinese: the four line types, five syllables; P level, Z oblique ───── */
const TYPES = { A: 'ZZPPZ', B: 'PPZZP', a: 'PPPZZ', b: 'ZZZPP' };
const NAMES = ['A', 'B', 'a', 'b'];
const flip = x => (x === 'P' ? 'Z' : 'P');
const five = k => [...TYPES[k]];
const seven = k => { const f = five(k), x = flip(f[1]); return [x, x, ...f]; };
const lineOf = (k, n) => (n === 7 ? seven(k) : five(k));
const second = (k, n) => lineOf(k, n)[1];
const level = k => TYPES[k][4] === 'P';
/* may line type k stand at place i (0 first) after type prev? returns the names of the rules it breaks */
function breaks(k, i, prev, n) {
  const out = [];
  if (i % 2 === 1 && !level(k)) out.push('rhyme');
  if (i > 0 && i % 2 === 0 && level(k)) out.push('end');
  if (i > 0 && i % 2 === 1 && second(k, n) === second(prev, n)) out.push('dui');
  if (i > 0 && i % 2 === 0 && second(k, n) !== second(prev, n)) out.push('nian');
  return out;
}
const follow = (i, prev, n) => NAMES.filter(k => !breaks(k, i, prev, n).length);
/* all legal poems of a given length that begin with the given lines */
function poems(len, n, start) {
  let out = [(start || []).slice()];
  for (let i = 0; i < out[0].length; i++) if (breaks(out[0][i], i, out[0][i - 1], n).length) return [];
  for (let i = out[0].length; i < len; i++) out = out.flatMap(p => follow(i, p[i - 1], n).map(k => [...p, k]));
  return out;
}

/* ───── reading a real poem against the types, after Wang Li's rules ───── */
const pz = (x, how) => (how === 'now' ? (x[2] <= 2 ? 'P' : 'Z') : how === 'other' && x[4] ? (x[3] === 'P' ? 'Z' : 'P') : x[3] === 'P' ? 'P' : 'Z');
/* marks: ok on the pattern; free differs where the pattern gives way; special the form PPZPZ; bend + rescue a pair; off outside these rules */
function judge(lines, how) {
  const T = lines.map(l => l.map(x => pz(x, how))), n = T[0].length, o = n - 5;
  const type = T.map(t => { const two = o ? flip(t[1]) : t[1]; return t[n - 1] === 'P' ? (two === 'P' ? 'B' : 'b') : (two === 'P' ? 'a' : 'A'); });
  const marks = T.map((t, i) => {
    const k = type[i], w = lineOf(k, n), f = t.slice(o), m = t.map((x, j) => (x === w[j] ? 'ok' : 'off'));
    if (o && m[0] === 'off') m[0] = 'free';
    const at = j => m[o + j], set = (j, v) => { m[o + j] = v; };
    if (k !== 'B' && at(0) === 'off') set(0, 'free');
    if (k === 'a') { if (f.join('') === 'PPZPZ') { set(2, 'special'); set(3, 'special'); } else if (at(2) === 'off') set(2, 'free'); }
    if (k === 'B') {
      if (at(0) === 'off' && at(2) === 'off') { set(0, 'bend'); set(2, 'rescue'); }
      else if (at(2) === 'off') set(2, 'free');
    }
    return m;
  });
  type.forEach((k, i) => {                                         // type A bent in the third or fourth place, answered in the next line
    if (k !== 'A') return; const m = marks[i], next = marks[i + 1], ans = type[i + 1] === 'B' && i % 2 === 0 && T[i + 1][o + 2] === 'P';
    if (m[o + 3] === 'off' && !m.slice(0, o + 2).includes('off')) { if (ans) { m[o + 3] = 'bend'; if (m[o + 2] === 'off') m[o + 2] = 'bend'; next[o + 2] = 'rescue'; } }
    if (m[o + 2] === 'off') { m[o + 2] = ans ? 'bend' : 'free'; if (ans) next[o + 2] = 'rescue'; }
  });
  const links = T.map((t, i) => (i === 0 ? null : i % 2 ? (t[1] !== T[i - 1][1] ? 'dui' : 'nodui') : (t[1] === T[i - 1][1] ? 'nian' : 'nonian')));
  const c = { ok: 0, free: 0, special: 0, bend: 0, rescue: 0, off: 0 }; marks.flat().forEach(x => { c[x]++; });
  return { T, type, marks, links, c, n: marks.flat().length, broken: links.filter(x => x === 'nodui' || x === 'nonian').length };
}
const LEVELNOW = x => x[3] === 'R' && x[2] <= 2;                    // an entering-tone character that sounds level in Mandarin

/* ───── chance: independent syllables, each strong (or level) with probability p ───── */
const COUPLE = { strictE: p => Math.pow(p * (1 - p), 5), usualE: p => ((1 - p) + p * (1 - p)) * Math.pow(1 - p, 4) };
const FITS5 = (() => { const out = { A: [], B: [], a: [], b: [] }; for (let i = 0; i < 32; i++) { const s = [...i.toString(2).padStart(5, '0')].map(x => (x === '1' ? 'P' : 'Z')).join('');
  if (s[1] === 'Z' && s[3] === 'P' && s[4] === 'Z') out.A.push(s); else if (['PPZZP', 'PPPZP', 'ZPPZP'].includes(s)) out.B.push(s);
  else if ((s[1] === 'P' && s.slice(3) === 'ZZ') || s === 'PPZPZ') out.a.push(s); else if (s.slice(1) === 'ZZPP') out.b.push(s); } return out; })();
const prob = (s, q) => [...s].reduce((a, x) => a * (x === 'P' ? q : 1 - q), 1);
const pType = (k, q, how) => (how === 'strict' ? [TYPES[k]] : FITS5[k]).reduce((a, s) => a + prob(s, q), 0);
/* chance that n lines in a row fit: English lines are independent; Chinese lines must also form a legal poem */
function chance(lang, how, p, n) {
  if (lang === 'en') return Math.pow(COUPLE[how + 'E'](p), n);
  return poems(n, 5).reduce((a, w) => a + w.reduce((b, k) => b * pType(k, p, how), 1), 0);
}

/* ───── timing: a line spoken with syllables of two lengths, and pulled towards equal beats ───── */
const WEAK = 160, STRONG = 300;                                     // ms, this page's own settings
const TIMED = [
  { id: 'even', s: [['When', 0], ['I', 1], ['do', 0], ['count', 1], ['the', 0], ['clock', 1], ['that', 0], ['tells', 1], ['the', 0], ['time', 1]] },
  { id: 'gap', s: [['Let', 1], ['me', 0], ['not', 0], ['to', 0], ['the', 0], ['mar', 1], ['riage', 0], ['of', 0], ['true', 1], ['minds', 1]] },
  { id: 'clash', s: [['Rough', 1], ['winds', 1], ['do', 0], ['shake', 1], ['the', 0], ['dar', 1], ['ling', 0], ['buds', 1], ['of', 0], ['May', 1]] },
];
/* e 0..1: each interval from one strong syllable to the next moves this share of the way to the mean interval */
function timing(L, e, pause) {
  const base = L.s.map(x => (x[1] ? STRONG : WEAK)), at = L.s.map((x, i) => (x[1] ? i : -1)).filter(i => i >= 0), gaps = [];
  for (let k = 0; k + 1 < at.length; k++) gaps.push(base.slice(at[k], at[k + 1]).reduce((a, b) => a + b, 0));
  const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length, goal = gaps.map(g => g + e * (mean - g)), dur = base.slice();
  goal.forEach((g, k) => { for (let i = at[k]; i < at[k + 1]; i++) dur[i] = base[i] * g / gaps[k]; });
  const start = []; let t = 0; dur.forEach(d => { start.push(t); t += d; });
  const sd = Math.sqrt(goal.reduce((a, g) => a + (g - mean) * (g - mean), 0) / goal.length);
  return { dur, start, at, gaps: goal, mean, cv: sd / mean, total: t, next: t + pause, lead: base.slice(0, at[0]).reduce((a, b) => a + b, 0), over: dur[at[at.length - 1]] + pause + base.slice(0, at[0]).reduce((a, b) => a + b, 0) };
}

/* ───── counts made for this page (tools/count.py, tools/english.py); see BRIEF.md ───── */
const TANG = { poems: 9445, all: 14476, B: { PPZZP: 5525, PPPZP: 595, ZPPZP: 422, ZPZZP: 16 }, a: { base: 5055, special: 850, zzz: 655 }, b: { tail2: 7360, tail3: 60 } };
const HAND = { lines: 107, strict: 38, turned: 29, pos: [40, 73, 19, 101, 13, 90, 23, 84, 21, 92], poly: [13, 272], mono: [54, 414] };
const PROSE = { alice: { n: 18252, strict: 107, usual: 1938 }, sonnets: { n: 1374, strict: 111, usual: 812 }, cry: { n: 9739, strict: 813, usual: 3677 } };
const DAUER = [['th', 380], ['it', 468], ['es', 477], ['el', 483], ['en', 493]];
return { fmt, LINES, isFree, guess, STRICT, FEET, feet, usual, strict, conflicts, readings, TYPES, NAMES, flip, lineOf, second, level, breaks, follow, poems, pz, judge, LEVELNOW, FITS5, pType, chance, WEAK, STRONG, TIMED, timing, TANG, HAND, PROSE, DAUER };
});
