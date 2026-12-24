/* Models for "Why is English spelling so weird?". Language-neutral; no DOM. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./data.js')); else root.SpellingModels = make(root.SpellingData); })(typeof self !== 'undefined' ? self : this, function (D) {
'use strict';
const fmt = (x, d) => { const [a, b] = Math.abs(x).toFixed(d || 0).split('.'), v = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); return (x < 0 && /[1-9]/.test(v) ? '−' : '') + v; };

/* CMUdict's codes in IPA (my own mapping). ER is the r-coloured vowel of "bird". */
const IPA = { IY: 'iː', IH: 'ɪ', EH: 'ɛ', AE: 'æ', AA: 'ɑ', AO: 'ɔ', UH: 'ʊ', UW: 'uː', AH: 'ʌ', ER: 'ɝ', EY: 'eɪ', AY: 'aɪ', OY: 'ɔɪ', OW: 'oʊ', AW: 'aʊ',
  P: 'p', B: 'b', T: 't', D: 'd', K: 'k', G: 'ɡ', F: 'f', V: 'v', TH: 'θ', DH: 'ð', S: 's', Z: 'z', SH: 'ʃ', ZH: 'ʒ', HH: 'h', CH: 'tʃ', JH: 'dʒ', M: 'm', N: 'n', NG: 'ŋ', L: 'l', R: 'r', W: 'w', Y: 'j' };
const VOWELS = ['IY', 'IH', 'EY', 'EH', 'AE', 'AA', 'AO', 'OW', 'UH', 'UW', 'AH', 'ER', 'AY', 'AW', 'OY'];
const ipa = p => p.map(x => IPA[x]).join('');
const LIST = D.slice(0, 200); // the fixed list of labs 4 and 5: the 200 commonest headwords of one syllable

/* ───── ch1: one vowel sound, how many spellings? The vowel letters of a word = everything from its first vowel letter to its last,
   with the consonants between them shown as "–" (a silent e at the end stays: a–e). gh counts as part of the vowel letters. ───── */
function vowelSpelling(w) {
  const s = w.replace(/^qu/, 'q').replace(/^y(?=[aeiou])/, ''), m = s.match(/^[^aeiouy]*([aeiouyw]*(?:gh)?)(.*)$/);
  let v = m[1], rest = m[2];
  if (/^[aeiouy]+w$/.test(v) === false && /w/.test(v)) { const i = v.indexOf('w'); if (i > 0 && i < v.length - 1) { rest = v.slice(i + 1) + rest; v = v.slice(0, i + 1); } }
  return /^[^aeiouy]+e$/.test(rest) ? v + '–e' : v;
}
const TAB = D.map(e => ({ w: e.w, s: e.us[0].find(p => VOWELS.includes(p)), v: vowelSpelling(e.w) }));
const group = (key, val, k) => { const m = new Map(); TAB.forEach(e => { if (e[key] !== k) return; if (!m.has(e[val])) m.set(e[val], []); m.get(e[val]).push(e.w); }); return [...m].map(([x, ws]) => ({ k: x, n: ws.length, ws })).sort((a, b) => b.n - a.n || (a.k < b.k ? -1 : 1)); };
const spellingsOf = s => group('s', 'v', s), soundsOf = v => group('v', 's', v);
const keys = k => [...new Set(TAB.map(e => e[k]))];
/* always guess the commonest partner: how many of the 966 words come out right in each direction? */
const guess = (from, to) => keys(from).reduce((a, k) => a + group(from, to, k)[0].n, 0);
const LETTERS = keys('v').map(v => [v, soundsOf(v).reduce((a, x) => a + x.n, 0)]).sort((a, b) => b[1] - a[1]);

/* ───── ch3: seven long vowels. Place = [front 0 … back 1, close 0 … open 1]. Each may take its own step; heights are schematic. ───── */
const V7 = [
  { id: 'i', w: 'bite', from: 'iː', to: 'aɪ', a: [0, 0], b: [0.42, 1.0] }, { id: 'e', w: 'beet', from: 'eː', to: 'iː', a: [0.08, 0.36], b: [0, 0] },
  { id: 'ea', w: 'beat', from: 'ɛː', to: 'eː', a: [0.16, 0.68], b: [0.08, 0.36] }, { id: 'a', w: 'abate', from: 'aː', to: 'ɛː', a: [0.3, 1.0], b: [0.16, 0.68] },
  { id: 'u', w: 'foul', from: 'uː', to: 'aʊ', a: [1, 0], b: [0.62, 1.0] }, { id: 'o', w: 'fool', from: 'oː', to: 'uː', a: [1, 0.36], b: [1, 0] }, { id: 'oa', w: 'foal', from: 'ɔː', to: 'oː', a: [1, 0.68], b: [1, 0.36] }];
/* sets of words that differ only in the vowel; the vowel each had about 1400, by the id above (Jespersen 1909, 3.22-3.53, 4.52, 11.73; Wiktionary for the rest) */
const SETS = [
  ['b–t', { i: 'bite', e: 'beet', ea: 'beat', a: 'bate', o: 'boot', oa: 'boat' }], ['f–l', { i: 'file', e: 'feel', u: 'foul', o: 'fool', oa: 'foal' }], ['p–l', { i: 'pile', e: 'peel', ea: 'peal', a: 'pale', o: 'pool', oa: 'pole' }],
  ['h–l', { e: 'heel', ea: 'heal', a: 'hale', u: 'howl', oa: 'hole' }], ['m–t', { i: 'mite', e: 'meet', ea: 'meat', a: 'mate', o: 'moot', oa: 'moat' }]];
const now = (id, moved) => { const v = V7.find(x => x.id === id); return moved.includes(id) ? v.to : v.from; };
function collisions(moved, late) { // pairs of words in one set that sound the same
  const out = []; const snd = id => { let s = now(id, moved); if (late && id === 'ea' && s === 'eː') s = 'iː'; return s; };
  for (const [frame, ws] of SETS) { const ids = Object.keys(ws); ids.forEach((x, i) => ids.slice(i + 1).forEach(y => { if (snd(x) === snd(y)) out.push([ws[x], ws[y], snd(x), frame]); })); }
  return out;
}
const PAIRS = SETS.reduce((a, [, ws]) => { const n = Object.keys(ws).length; return a + n * (n - 1) / 2; }, 0);

/* ───── ch5: when was each letter written, and when was it heard? Years are rounded from the first edition of the OED (NED) and Jespersen 1909; a silent final e is not marked. ─────
   forms: [from year, spelling]; quiet: letters (by position in the last spelling) that the ear does not get, [first index, length, from, until, kind]
   kind: was = once heard, then lost; never = never heard in English; back = written first, heard later */
const WORDS = [
  { w: 'knight', forms: [[1000, 'cniht'], [1300, 'knight']], x: [{ i: 0, n: 1, kind: 'was', off: 1690 }, { i: 3, n: 2, kind: 'was', off: 1600 }] },
  { w: 'knife', forms: [[1100, 'cnif'], [1300, 'knife']], x: [{ i: 0, n: 1, kind: 'was', off: 1690 }] },
  { w: 'gnaw', forms: [[1000, 'gnagan'], [1300, 'gnaw']], x: [{ i: 0, n: 1, kind: 'was', off: 1690 }] },
  { w: 'write', forms: [[1000, 'writan'], [1300, 'write']], x: [{ i: 0, n: 1, kind: 'was', off: 1660 }] },
  { w: 'comb', forms: [[1000, 'camb'], [1300, 'comb']], x: [{ i: 3, n: 1, kind: 'was', off: 1620 }] },
  { w: 'hour', forms: [[1200, 'ure'], [1300, 'hour']], x: [{ i: 0, n: 1, kind: 'never' }] },
  { w: 'debt', forms: [[1200, 'dette'], [1550, 'debt']], x: [{ i: 2, n: 1, kind: 'never' }] },
  { w: 'doubt', forms: [[1200, 'doute'], [1550, 'doubt']], x: [{ i: 3, n: 1, kind: 'never' }] },
  { w: 'island', forms: [[1000, 'iland'], [1650, 'island']], x: [{ i: 1, n: 1, kind: 'never' }] },
  { w: 'delight', forms: [[1200, 'delit'], [1575, 'delight']], x: [{ i: 4, n: 2, kind: 'never' }] },
  { w: 'ghost', forms: [[1000, 'gast'], [1300, 'gost'], [1590, 'ghost']], x: [{ i: 1, n: 1, kind: 'never' }] },
  { w: 'fault', forms: [[1200, 'faute'], [1600, 'fault']], x: [{ i: 3, n: 1, kind: 'back', heard: 1800 }] }];
function atYear(e, y) {
  const f = e.forms.filter(([t]) => t <= y).pop();
  if (!f) return null;
  const last = f === e.forms[e.forms.length - 1], L = [...f[1]].map(c => ({ c, s: 'on' }));
  if (last) e.x.forEach(x => { for (let i = x.i; i < x.i + x.n; i++) L[i].s = x.kind === 'was' ? (y >= x.off ? 'lost' : 'on') : x.kind === 'back' ? (y >= x.heard ? 'on' : 'never') : 'never'; });
  return { form: f[1], L, silent: L.filter(l => l.s !== 'on').length };
}

/* ───── ch8: read a word of one syllable by rule. Rules can be switched off one by one. ───── */
const RULES = ['pair', 'magic', 'open', 'team', 'r', 'gone', 'family'];
const SHORT = { a: 'AE', e: 'EH', i: 'IH', o: 'AA', u: 'AH', y: 'IH' }, LONG = { a: 'EY', e: 'IY', i: 'AY', o: 'OW', u: 'UW', y: 'AY' };
const CONS = { b: 'B', c: 'K', d: 'D', f: 'F', g: 'G', h: 'HH', j: 'JH', k: 'K', l: 'L', m: 'M', n: 'N', p: 'P', q: 'K', r: 'R', s: 'S', t: 'T', v: 'V', w: 'W', x: 'K S', y: 'Y', z: 'Z' };
const TEAM = { ee: 'IY', ea: 'IY', oo: 'UW', ai: 'EY', ay: 'EY', oa: 'OW', ou: 'AW', ow: 'AW', oi: 'OY', oy: 'OY', au: 'AO', aw: 'AO', ew: 'UW', ie: 'IY', ue: 'UW', ey: 'EY', ei: 'IY', ui: 'UW', oe: 'OW' };
const RTAB = [['ear', 'IH R'], ['eer', 'IH R'], ['ere', 'IH R'], ['air', 'EH R'], ['are', 'EH R'], ['ore', 'AO R'], ['oor', 'AO R'], ['our', 'AO R'], ['oar', 'AO R'], ['ure', 'UH R'], ['ire', 'AY R'], ['ar', 'AA R'], ['or', 'AO R'], ['er', 'ER'], ['ir', 'ER'], ['ur', 'ER']];
const PAIR = [['tch', 'CH'], ['sch', 'S K'], ['ch', 'CH'], ['sh', 'SH'], ['th', 'TH'], ['ph', 'F'], ['ck', 'K'], ['wh', 'W'], ['qu', 'K W'], ['dge', 'JH'], ['ng', 'NG'], ['ss', 'S'], ['ll', 'L'], ['ff', 'F'], ['zz', 'Z'], ['dd', 'D'], ['gg', 'G'], ['bb', 'B'], ['tt', 'T']];
const isV = c => /[aeiou]/.test(c);
function read(w, on) {
  const R = new Set(on || RULES), out = []; let i = 0, s = w, end = s.length, vowel = false;
  const say = x => x.split(' ').forEach(p => out.push(p));
  let magic = false;
  if (R.has('magic') && /[aeiouy].*e$/.test(s) && !/[aeiouy]e$/.test(s.slice(-2)) && s.length > 2) { end = s.length - 1; magic = true; }
  while (i < end) {
    const r = s.slice(i), c = s[i], first = i === 0;
    if (R.has('gone')) { // letters that used to be heard
      if (first && /^kn|^gn/.test(r)) { say('N'); i += 2; continue; }
      if (first && /^wr/.test(r)) { say('R'); i += 2; continue; }
      if (!vowel && /^igh/.test(r)) { say('AY'); vowel = true; i += 3; continue; }
      if (vowel && /^gh/.test(r)) { i += 2; continue; }
      if (vowel && /^mb$/.test(r)) { say('M'); i += 2; continue; }
      if (!vowel && /^al[kfm]/.test(r)) { say(s[i + 2] === 'k' ? 'AO' : s[i + 2] === 'f' ? 'AE' : 'AA'); vowel = true; i += 2; continue; }
    }
    if (R.has('family') && !vowel) { // small families of words
      if (/^al(l|t|d|s)/.test(r)) { say('AO'); vowel = true; i++; continue; }
      if (/^i(nd|ld)$/.test(r)) { say('AY'); vowel = true; i++; continue; }
      if (/^o(ld|ll|st)$/.test(r)) { say('OW'); vowel = true; i++; continue; }
      if (/^wor/.test(r)) { say('W ER'); vowel = true; i += 3; continue; }
      if (/^war/.test(r)) { say('W AO R'); vowel = true; i += 3; continue; }
      if (/^wa(tch|sh|nt|s$)/.test(r)) { say('W AA'); vowel = true; i += 2; continue; }
      if (/^ook/.test(r)) { say('UH'); vowel = true; i += 2; continue; }
    }
    if (!vowel && R.has('r') && /^ear[a-z]/.test(r)) { say('ER'); vowel = true; i += 3; continue; }
    if (!vowel && R.has('r')) { const t = RTAB.find(([k]) => r.startsWith(k) && (k.length > 2 || !magic || i + 2 < end)); if (t) { say(t[1]); vowel = true; i += t[0].length; continue; } }
    if (!vowel && R.has('team') && TEAM[r.slice(0, 2)] && !(c === 'u' && first)) { const k = r.slice(0, 2); if (k === 'ie' && i + 2 === s.length) say('AY'); else say((k === 'ew' || k === 'ue') && /[fvmbph]$/.test(s.slice(0, i)) ? 'Y UW' : TEAM[k]); vowel = true; i += 2; continue; }
    if (R.has('pair')) {
      const t = PAIR.find(([k]) => r.startsWith(k) && (k !== 'ng' || (vowel && r !== 'nge'))); if (t) { say(t[1]); i += t[0].length; continue; }
      if (c === 'c' && /^c[eiy]/.test(r)) { say('S'); i++; continue; }
      if (c === 'g' && /^ge$/.test(r)) { say('JH'); i++; continue; }
    }
    if (c === 'n' && /^n[kx]/.test(r)) { say('NG'); i++; continue; }
    if (isV(c) || (c === 'y' && !(first && s.length > 1))) {
      const tail = s.slice(i + 1, end), last = i === s.length - 1;
      if (R.has('open') && !vowel && last) say(LONG[c]);
      else if (magic && !vowel && (tail.length === 1 || tail === 'th' || tail === 'st')) { if (c === 'u' && (i === 0 || /[fvmbphc]$/.test(s.slice(0, i)))) say('Y'); say(LONG[c]); }
      else say(SHORT[c]);
      vowel = true; i++; continue;
    }
    if (c === 's' && magic && i === end - 1 && isV(s[i - 1]) && i > 0) { say('Z'); i++; continue; }
    say(CONS[c]); i++;
  }
  return out;
}
/* AA (cot) and AO (caught) count as one sound unless r follows: a large share of Americans do not separate them. */
const one = p => p.map((x, i) => (x === 'AO' && p[i + 1] !== 'R' ? 'AA' : x)).join(' ');
const right = (e, on) => { const r = one(read(e.w, on)); return e.us.some(p => one(p) === r); };
const score = (on, words) => words.map(e => right(e, on));
const BANDS = []; for (let i = 0; i < 1000; i += 100) BANDS.push(D.slice(i, i + 100));
const bandShare = on => BANDS.map(b => b.filter(e => right(e, on)).length / b.length);

/* ───── ch9: one spelling for each sound. The reader's tongue decides the spelling. ───── */
const NEW = { IY: 'ee', IH: 'i', EH: 'e', AE: 'a', AA: 'o', AO: 'aw', UH: 'u', UW: 'oo', AH: 'uh', ER: 'er', EY: 'ay', AY: 'ie', OY: 'oy', OW: 'oe', AW: 'ow',
  P: 'p', B: 'b', T: 't', D: 'd', K: 'k', G: 'g', F: 'f', V: 'v', TH: 'th', DH: 'dh', S: 's', Z: 'z', SH: 'sh', ZH: 'zh', HH: 'h', CH: 'ch', JH: 'j', M: 'm', N: 'n', NG: 'ng', L: 'l', R: 'r', W: 'w', Y: 'y' };
const NEWGB = { 'iː': 'ee', 'ɪ': 'i', 'ɛ': 'e', 'æ': 'a', 'ɒ': 'o', 'ɑː': 'aa', 'ɔː': 'aw', 'ʊ': 'u', 'uː': 'oo', 'ʌ': 'uh', 'ɜː': 'er', 'eɪ': 'ay', 'aɪ': 'ie', 'ɔɪ': 'oy', 'əʊ': 'oe', 'aʊ': 'ow', 'ɪə': 'eeuh', 'ɛə': 'air', 'ʊə': 'oouh',
  p: 'p', b: 'b', t: 't', d: 'd', k: 'k', 'ɡ': 'g', f: 'f', v: 'v', 'θ': 'th', 'ð': 'dh', s: 's', z: 'z', 'ʃ': 'sh', 'ʒ': 'zh', h: 'h', 'tʃ': 'ch', 'dʒ': 'j', m: 'm', n: 'n', 'ŋ': 'ng', l: 'l', r: 'r', w: 'w', j: 'y' };
const BEFORE_R = { AA: 'aa', EH: 'ai', IH: 'ee', UH: 'oo' };
const respell = (e, acc) => (acc === 'gb' ? e.gb.map(x => NEWGB[x]) : e.us[0].map((x, i, p) => (p[i + 1] === 'R' && BEFORE_R[x]) || NEW[x])).join('');
function reform(words, acc) {
  const by = new Map(); words.forEach(e => { const k = respell(e, acc); if (!by.has(k)) by.set(k, []); by.get(k).push(e.w); });
  const clash = [...by].filter(([, v]) => v.length > 1).map(([k, v]) => ({ k, ws: v }));
  const len = f => words.reduce((a, e) => a + f(e).length, 0) / words.length;
  return { clash, lost: words.length - by.size, same: words.filter(e => respell(e, acc) === e.w).map(e => e.w), differ: words.filter(e => respell(e, 'us') !== respell(e, 'gb')).length, before: len(e => e.w), after: len(e => respell(e, acc)) };
}

/* ───── ch6 figure: how well a network trained on 10,000 words reads and writes new ones, per cent of words fully right (Marjou 2021, table 3) ───── */
const OTEANN = [['fi', 92.3, 97.7], ['it', 71.6, 94.5], ['es', 85.3, 66.9], ['de', 78.0, 69.1], ['fr', 79.6, 28.0], ['zh', 78.7, 19.9], ['en', 31.1, 36.1]];
const HANNA = { words: 17009, right: 8483, one: 6195, two: 1941, more: 390 };

return { D, LIST, fmt, IPA, ipa, VOWELS, vowelSpelling, TAB, spellingsOf, soundsOf, guess, LETTERS, V7, SETS, PAIRS, now, collisions, WORDS, atYear, RULES, read, right, score, BANDS, bandShare, respell, reform, OTEANN, HANNA };
});
