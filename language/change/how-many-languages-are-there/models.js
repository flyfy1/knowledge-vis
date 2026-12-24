/* Models for "How many languages are there in the world?". Language-neutral; no DOM. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./data.js')); else root.LangModels = make(root.LangData); })(typeof self !== 'undefined' ? self : this, function (D) {
'use strict';
const fmt = (x, d) => { const [a, b] = Math.abs(x).toFixed(d || 0).split('.'), v = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); return (x < 0 && /[1-9]/.test(v) ? '−' : '') + v; };
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* ───── ch2: which entries count? Glottolog 5.4, 8,623 entries at language level ───── */
const KINDS = ['spoken', 'sign', 'spokenPast', 'pidgin', 'other', 'unsure', 'book'];
const R = D.rows, SIZE = { spoken: R.spoken, sign: R.sign, spokenPast: R.spokenPast + R.signPast, pidgin: R.pidgin + R.mixed, other: R.register + R.artificial, unsure: R.unclass + R.unattested, book: R.book };
const tally = on => KINDS.reduce((a, k) => a + (on.includes(k) ? SIZE[k] : 0), 0);
/* totals the reader's own count is set beside; the last is Glottolog's own "All", every kind but the withdrawn entries */
const MARKS = [['iso', D.iso.living], ['glotto', R.spoken + R.spokenPast], ['all', tally(KINDS.filter(k => k !== 'book'))]];

/* ───── ch3: fourteen pairs. Lexical distance (LDN × 100) from Wichmann 2019, table 2; one entry or two in each catalogue (own look-up) ───── */
const PAIRS = [['ms', 11.99, 2, 2], ['bs', 13.24, 2, 1], ['qu', 30.55, 2, 2], ['hi', 42.81, 2, 2], ['na', 43.36, 2, 2], ['de', 46.38, 2, 2], ['ru', 46.47, 2, 2], ['da', 49.21, 2, 2], ['kl', 50.36, 1, 2], ['nv', 57.08, 2, 2], ['ar', 58.14, 2, 2], ['zh', 60.13, 2, 2], ['ca', 65.89, 2, 2], ['ja', 66.80, 2, 2]]
  .map(([id, d, iso, glo]) => ({ id, d, iso, glo }));
const cut = c => { const v = PAIRS.map(p => (p.d < c ? 1 : 2)); return { v, one: v.filter(x => x === 1).length, iso: PAIRS.filter((p, i) => p.iso === v[i]).length, glo: PAIRS.filter((p, i) => p.glo === v[i]).length }; };

/* ───── ch5: every language splits at rate b and falls silent at rate d, per thousand years; no contact, no conquest ───── */
const N0 = 100, HORIZON = 5;
const grown = (b, d, t) => N0 * Math.exp((b - d) * t);
const gone = (b, d, t) => { if (Math.abs(b - d) < 1e-9) return b * t / (1 + b * t); const E = Math.exp((b - d) * t); return d * (E - 1) / (b * E - d); };
const spread = (b, d, t) => { if (Math.abs(b - d) < 1e-9) return Math.sqrt(N0 * 2 * b * t); const E = Math.exp((b - d) * t); return Math.sqrt(Math.max(0, N0 * (b + d) / (b - d) * E * (E - 1))); };
function history(b, d, seed) {
  const f = rng(seed), ev = []; // [time, line, +1 or −1]
  for (let l = 0; l < N0; l++) { let k = 1, t = 0; while (k > 0 && b + d > 0) { t += -Math.log(1 - f()) / (k * (b + d)); if (t > HORIZON) break; const up = f() * (b + d) < b; k += up ? 1 : -1; ev.push([t, l, up ? 1 : -1]); } }
  return ev.sort((x, y) => x[0] - y[0]);
}
function at(ev, t) {
  const n = Array(N0).fill(1), line = [[0, N0]]; let tot = N0, next = 0.05;
  for (const [u, l, s] of ev) { if (u > t) break; while (u > next) { line.push([next, tot]); next += 0.05; } n[l] += s; tot += s; }
  while (next < t) { line.push([next, tot]); next += 0.05; } line.push([t, tot]);
  const size = n.filter(x => x > 0).sort((x, y) => y - x);
  return { tot, size, lost: N0 - size.length, line, top: tot ? size.slice(0, 6).reduce((x, y) => x + y, 0) / tot : 0 };
}

/* ───── ch6: India 2011, first languages, in persons (census table C-16, statements 1 and 4) ───── */
const INDIA = 1210854977;
const LISTS = {
  lang: [['hindi', 528347193], ['bengali', 97237669], ['marathi', 83026680], ['telugu', 81127740], ['tamil', 69026881], ['gujarati', 55492554], ['urdu', 50772631], ['kannada', 43706512], ['odia', 37521324], ['malayalam', 34838819], ['punjabi', 33124726], ['assamese', 15311351]],
  mother: [['hindi', 322230097], ['bengali', 96177835], ['marathi', 82801140], ['telugu', 80912459], ['tamil', 68888839], ['gujarati', 55036204], ['urdu', 50725762], ['bhojpuri', 50579447], ['kannada', 43506272], ['malayalam', 34776533], ['odia', 34059266], ['punjabi', 31144095]],
};
const share = (k, n) => LISTS[k].slice(0, n).reduce((a, x) => a + x[1], 0) / INDIA;
const half = k => { let n = 1; while (share(k, n) < 0.5) n++; return n; };

/* ───── ch8: languages falling silent, start of 2027 to end of 2100; rate now, growth of the rate per year ───── */
const YEARS = 74, START = D.iso.living;
const lostBy = (r, g, t) => Math.min(START, g ? r * (Math.exp(g * t) - 1) / g : r * t);
const PRESET = { elcat: [3.5, 0], simons: [9, 0.8], slogan: [26, 0] };

/* ───── ch9: a world with exactly 1,000 languages and two incomplete lists ───── */
const TRUE = 1000, SHY = 0.2; // a hard-to-reach language is five times less likely to be listed
function lists(pa, pb, copy, shy, seed) {
  const f = rng(seed), hard = Math.round(TRUE * shy), cell = [];
  for (let i = 0; i < TRUE; i++) { const q = i < hard ? SHY : 1, a = f() < pa * q, own = f() < pb * q, c = f() < copy; cell.push((a ? 1 : 0) + (own || (a && c) ? 2 : 0)); }
  const m = cell.filter(x => x === 3).length, a = cell.filter(x => x & 1).length, b = cell.filter(x => x & 2).length;
  return { cell, hard, a, b, m, seen: a + b - m, est: (a + 1) * (b + 1) / (m + 1) - 1 };
}
/* the same estimate from expected counts, without chance */
const expected = (pa, pb, copy, shy) => { let A = 0, B = 0, m = 0; for (const [w, q] of [[1 - shy, 1], [shy, SHY]]) { const a = pa * q, own = pb * q, both = a * (own + (1 - own) * copy); A += w * a; B += w * (own * (1 - a)) + w * both; m += w * both; } return TRUE * A * B / m; };

return { D, fmt, rng, KINDS, SIZE, tally, MARKS, PAIRS, cut, N0, HORIZON, grown, gone, spread, history, at, INDIA, LISTS, share, half, YEARS, START, lostBy, PRESET, TRUE, lists, expected };
});
