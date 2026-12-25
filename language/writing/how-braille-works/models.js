/* How braille works: tables of cells and the models behind the labs. Pure functions, no page access.
   A cell is written as its raised dots in rising order, e.g. '124'; '' is the blank cell.
   English: The Rules of Unified English Braille, 3rd ed. 2024 (ICEB), sections 4, 6, 7, 8, 10.
   Chinese: GF 0019-2018 (Ministry of Education and State Language Commission, 2018), sections 5 to 11. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./data.js')); else root.BrailleModels = make(root.BRAILLE_SYL);
}(typeof self !== 'undefined' ? self : this, function (SYL) {
'use strict';
const fmt = (x, d = 0) => Number(x).toFixed(d).replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, ',');
const sortDots = s => [...new Set(s)].sort().join('');
const mask = c => [...c].reduce((a, d) => a | 1 << (d - 1), 0);
const fromMask = m => [1, 2, 3, 4, 5, 6].filter(d => m >> (d - 1) & 1).join('');
const uni = c => String.fromCharCode(0x2800 + mask(c));
const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };

/* ── English (UEB) ── */
const LET = { a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134', n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356' };
const NUM = '3456', CAP = '6';
const DIG = {}; 'abcdefghij'.split('').forEach((l, i) => { DIG[(i + 1) % 10] = LET[l]; });
const PUN = { ',': '2', ';': '23', ':': '25', '.': '256', '!': '235', '?': '236', '-': '36', '’': '3', '“': '236', '”': '356', ' ': '' };
const WORD = { b: 'but', c: 'can', d: 'do', e: 'every', f: 'from', g: 'go', h: 'have', j: 'just', k: 'knowledge', l: 'like', m: 'more', n: 'not', p: 'people', q: 'quite', r: 'rather', s: 'so', t: 'that', u: 'us', v: 'very', w: 'will', x: 'it', y: 'you', z: 'as' };
const ALONE = Object.assign(Object.fromEntries(Object.entries(WORD).map(([l, w]) => [LET[l], w])),
  { 16: 'child', 146: 'shall', 1456: 'this', 156: 'which', 1256: 'out', 34: 'still', 12346: 'and', 123456: 'for', 12356: 'of', 2346: 'the', 23456: 'with', 23: 'be', 26: 'enough', 2356: 'were', 236: 'his', 35: 'in', 356: 'was' });
const GROUP = { 12346: 'and', 123456: 'for', 12356: 'of', 2346: 'the', 23456: 'with', 16: 'ch', 126: 'gh', 146: 'sh', 1456: 'th', 156: 'wh', 1246: 'ed', 12456: 'er', 1256: 'ou', 246: 'ow', 34: 'st', 346: 'ing', 345: 'ar', 2: 'ea', 23: 'be, bb', 25: 'con, cc', 256: 'dis', 26: 'en', 235: 'ff', 2356: 'gg', 35: 'in' };
// names of the punctuation and indicator strings (sg.<key> in the copy)
const SIGN = { 2: 'comma', 23: 'semi', 25: 'colon', 256: 'stop', 235: 'excl', 236: 'quest', 36: 'hyph', 3: 'apos', 356: 'quote', 6: 'cap', 3456: 'num', 56: 'g1', 4: 'pre', 5: 'pre', 45: 'pre', 46: 'pre', 456: 'pre' };
const byCell = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
const LETTER_OF = byCell(LET), DIGIT_OF = byCell(DIG);
const english = c => ({ letter: LETTER_OF[c] || null, digit: DIGIT_OF[c] || null, alone: ALONE[c] || null, group: GROUP[c] || null, sign: SIGN[c] || null });
// uncontracted: one cell a character, dot 6 before a capital, dots 3456 before a run of digits
function plain(s) {
  const out = []; let num = false;
  for (const ch of s) {
    if (/\d/.test(ch)) { if (!num) out.push(NUM); num = true; out.push(DIG[ch]); continue; }
    num = false; const lo = ch.toLowerCase();
    if (LET[lo]) { if (lo !== ch) out.push(CAP); out.push(LET[lo]); } else if (ch in PUN) out.push(PUN[ch]); else throw new Error('no cell for ' + ch);
  }
  return out;
}
/* the pattern of the alphabet: ten top cells, then dot 3, dots 3 and 6, dot 6. French: World Braille Usage 2013, p. 180 */
const TOP = 'abcdefghij'.split('');
const ROWS = {
  '': { en: TOP, fr: TOP },
  3: { en: 'klmnopqrst'.split(''), fr: 'klmnopqrst'.split('') },
  36: { en: ['u', 'v', 'x', 'y', 'z', 'and', 'for', 'of', 'the', 'with'], fr: ['u', 'v', 'x', 'y', 'z', 'ç', 'é', 'à', 'è', 'ù'] },
  6: { en: ['ch', 'gh', 'sh', 'th', 'wh', 'ed', 'er', 'ou', 'ow', 'w'], fr: ['â', 'ê', 'î', 'ô', 'û', 'ë', 'ï', 'ü', 'œ', 'w'] },
};
const add = (l, extra) => sortDots(LET[l] + extra);

/* contractions: [print, kind, cells]; the sentences are our own, the cells after UEB 2024 and checked with liblouis 3.40 (en-ueb-g2). Kind '' spelled out, w whole word, g group of letters, s shortform */
const ITEMS = [
  { id: 'dinner', segs: [['We '], ['shall', 'w', ['146']], [' '], ['have', 'w', ['125']], [' d'], ['in', 'g', ['35']], ['n'], ['er', 'g', ['12456']], [' '], ['after', 's', ['1', '124']], [' '], ['the', 'w', ['2346']], [' '], ['sh', 'g', ['146']], ['ow', 'g', ['246']], ['.']] },
  { id: 'story', segs: [['My si'], ['st', 'g', ['34']], ['er', 'g', ['12456']], [' is r'], ['ea', 'g', ['2']], ['d'], ['ing', 'g', ['346']], [' a '], ['st', 'g', ['34']], ['ory.']] },
  { id: 'child', segs: [['Every', 'w', ['15']], [' '], ['child', 'w', ['16']], [' '], ['can', 'w', ['14']], [' '], ['have', 'w', ['125']], [' a '], ['good', 's', ['1245', '145']], [' '], ['friend', 's', ['124', '1235']], ['.']] },
  { id: 'you', segs: [['You', 'w', ['13456']], [' '], ['can', 'w', ['14']], [' '], ['do', 'w', ['145']], [' '], ['that', 'w', ['2345']], [' '], ['and', 'w', ['12346']], [' I '], ['will', 'w', ['2456']], [' '], ['not', 'w', ['1345']], ['.']] },
  { id: 'braille', segs: [['braille', 's', ['12', '1235', '123']]] },
  { id: 'friend', segs: [['friend', 's', ['124', '1235']]] },
  { id: 'today', segs: [['today', 's', ['2345', '145']]] },
  { id: 'people', segs: [['people', 'w', ['1234']]] },
];
const textOf = it => it.segs.map(s => s[0]).join('');
function contract(it, on) {
  return it.segs.map(([p, k, c]) => { const use = !!k && on.includes(k); return { p, k: use ? k : '', cells: use ? (/^[A-Z]/.test(p) ? [CAP] : []).concat(c) : plain(p) }; });
}
const count = segs => segs.reduce((a, s) => a + s.cells.length, 0);

/* pages: greedy line filling of a real paragraph, 25 lines to a page */
const SAMPLE = 'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, “and what is the use of a book,” thought Alice “without pictures or conversations?”';
const LINES = 25;
function wrap(words, w) { let lines = 1, x = 0; for (const n of words) { if (x && x + 1 + n > w) { lines++; x = 0; } x += (x ? 1 : 0) + n; } return lines; }
const SW = SAMPLE.split(' ').map(s => plain(s).length), REP = 40;
// cells in each word of the same paragraph in contracted braille, counted in the output of liblouis 3.40 (en-ueb-g2)
const SW2 = [6, 1, 5, 2, 3, 1, 4, 1, 5, 2, 2, 4, 2, 1, 5, 1, 1, 4, 4, 2, 2, 4, 2, 5, 2, 2, 5, 3, 1, 4, 2, 4, 1, 5, 1, 1, 2, 2, 8, 2, 8, 1, 2, 2, 3, 2, 1, 3, 1, 1, 6, 3, 6, 4, 8, 2, 10];
const cellsIn = short => (short ? SW2 : SW).reduce((a, n) => a + n + 1, 0); // each word with its space
const linesPer = (w, short) => wrap(Array(REP).fill(short ? SW2 : SW).flat(), w) / REP;
const linesPerChar = (w, short) => linesPer(w, short) / (SAMPLE.length + 1);
function book(pages, chars, w, short) { const lines = pages * chars * linesPerChar(w, short), n = Math.ceil(lines / LINES - 1e-9); return { pages: n, ratio: n / pages, fill: cellsIn(short) / (linesPer(w, short) * w) }; }

/* ── Chinese, GF 0019-2018 ── */
const INI = { b: '12', p: '1234', m: '134', f: '124', d: '145', t: '2345', n: '1345', l: '123', g: '1245', k: '13', h: '125', j: '1245', q: '13', x: '125', zh: '34', ch: '12345', sh: '156', r: '245', z: '1356', c: '14', s: '234' };
const FIN = { a: '35', o: '26', e: '26', i: '24', u: '136', 'ü': '346', er: '1235', ai: '246', ao: '235', ei: '2346', ou: '12356', ia: '1246', iao: '345', ie: '15', iou: '1256', ua: '123456', uai: '13456', uei: '2456', uo: '135', 'üe': '23456', an: '1236', ang: '236', en: '356', eng: '3456', ian: '146', iang: '1346', in: '126', ing: '16', uan: '12456', uang: '2356', uen: '25', ong: '256', ueng: '256', 'üan': '12346', 'ün': '456', iong: '1456' };
const TONE = { 0: null, 1: '1', 2: '2', 3: '3', 4: '23' };
const Y = { yi: 'i', ya: 'ia', ye: 'ie', yao: 'iao', you: 'iou', yan: 'ian', yin: 'in', yang: 'iang', ying: 'ing', yong: 'iong', yu: 'ü', yue: 'üe', yuan: 'üan', yun: 'ün', wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wei: 'uei', wan: 'uan', wen: 'uen', wang: 'uang', weng: 'ueng' };
function parse(s) { // 'zhong4' > { i:'zh', f:'ong', t:4 }; f is '' when the initial stands alone (9.2)
  const t = Number(s.slice(-1)), b = s.slice(0, -1);
  if (Y[b]) return { b, i: '', f: Y[b], t };
  const m = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])?(.*)$/.exec(b), i = m[1] || ''; let f = m[2].replace(/v/g, 'ü');
  if (/^(zh|ch|sh|r|z|c|s)$/.test(i) && f === 'i') f = '';
  else { if (/^[jqx]$/.test(i)) f = f.replace(/^u/, 'ü'); f = { ui: 'uei', iu: 'iou', un: 'uen' }[f] || f; if (!FIN[f]) return null; }
  return { b, i, f, t };
}
// 10.2: is the tone sign left out? before = an initial-only syllable followed in the word by a final-only one (10.2.7)
function omitted(p, before) {
  if (!p.t) return true;
  if (p.i) {
    if (before && !p.f) return false;
    if (p.i === 'f') return p.t === 1;
    if (['p', 'm', 't', 'n', 'h', 'q', 'ch', 'r', 'c'].includes(p.i)) return p.t === 2 && p.b !== 'tou';
    return p.t === 4 && p.b !== 'le' && p.b !== 'zi';
  }
  if (p.b === 'yi') return p.t === 1; if (p.b === 'er') return p.t === 2; if (['wo', 'ye', 'you'].includes(p.b)) return p.t === 3;
  if (p.b === 'o') return true; if (p.b === 'e') return false;
  return p.t === 4;
}
function syllable(s, mode, before) { const p = parse(s); if (!p) return null; const c = []; if (p.i) c.push(INI[p.i]); if (p.f) c.push(FIN[p.f]); if (p.t && mode !== 'none' && !(mode === 'rule' && omitted(p, before))) c.push(TONE[p.t]); return c; }
function word(list, mode = 'rule') { const P = list.map(parse); return list.map((s, k) => syllable(s, mode, !P[k].f && !!P[k + 1] && !P[k + 1].i)); }
const KEYS = Object.keys(SYL).filter(k => parse(k));
const chars = keys => new Set(keys.flatMap(k => [...SYL[k]]));
const MODES = ['full', 'rule', 'none'], GROUPS = {};
for (const m of MODES) { const g = GROUPS[m] = new Map(); for (const k of KEYS) { const c = syllable(k, m).join(' '); if (!g.has(c)) g.set(c, []); g.get(c).push(k); } }
const MOST = Object.fromEntries(MODES.map(m => [m, Math.max(...[...GROUPS[m].values()].map(k => chars(k).size))]));
const alike = (s, mode) => { const keys = GROUPS[mode].get(syllable(s, mode).join(' ')); return { keys, chars: [...chars(keys)] }; };
const tonesOf = b => [1, 2, 3, 4, 0].filter(t => SYL[b + t]);
const chinese = c => ({ ini: Object.keys(INI).filter(k => INI[k] === c), fin: Object.keys(FIN).filter(k => FIN[k] === c), tone: Object.keys(TONE).filter(k => TONE[k] === c).map(Number) });

/* ── sizes: NLS Specification 800 as given by BANA; ADA Standards 2010 ── */
const SIZE = { dot: 2.34, cell: 6.2, line: 10.0, base: 1.44, high: 0.48 };
const DEVICES = [['one', 1, 40], ['monarch', 10, 32], ['canute', 9, 40], ['page', 25, 40]];
const LIFT = [['stop', 'STOP', ['34', '135', '1234']], ['alarm', 'ALARM', ['1', '123', '345', '134']], ['open', 'OPEN', ['135', '1234', '26']], ['close', 'CLOSE', ['14', '123', '135', '234', '15']], ['main', 'MAIN', ['134', '1', '35']], ['phone', 'PHONE', ['1234', '125', '5', '135']]];

return { fmt, sortDots, mask, fromMask, uni, choose, LET, NUM, CAP, DIG, PUN, ALONE, GROUP, SIGN, english, plain, TOP, ROWS, add, ITEMS, textOf, contract, count, SAMPLE, LINES, SW, SW2, cellsIn, wrap, linesPer, linesPerChar, book, INI, FIN, TONE, parse, omitted, syllable, word, SYL, KEYS, GROUPS, MOST, alike, tonesOf, chinese, SIZE, DEVICES, LIFT };
}));
