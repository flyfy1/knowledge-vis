/* Models for "What does the Turing test show?". Language-neutral; no DOM, no network, no storage. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.TuringModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => { const [a, b] = Math.abs(x).toFixed(d || 0).split('.'), v = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); return (x < 0 && /[1-9]/.test(v) ? '−' : '') + v; };
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* ───── ch4: a score against coin tossing. Exact binomial with p = 1/2 ───── */
const pmf = n => { const l = [-n * Math.LN2]; for (let k = 1; k <= n; k++) l.push(l[k - 1] + Math.log((n - k + 1) / k)); return l.map(Math.exp); };
// the numbers of wins that coin tossing gives in all but the outer 2.5% on each side
function band(n) { const p = pmf(n); let s = 0, lo = 0; while (s + p[lo] <= 0.025) { s += p[lo]; lo++; } return { lo, hi: n - lo, p }; }
const FORECAST = 0.3; // Turing's 1950 guess read as a share: at most 70% right means at least 30% wrong
function judge(k, n) { const b = band(n); return { share: k / n, lo: b.lo, hi: b.hi, forecast: k / n >= FORECAST - 1e-12, side: k < b.lo ? 'under' : k > b.hi ? 'over' : 'in' }; }
// wins and games as printed: PNAS 2026 tables 1 and 2, the 2014 press release (33% of 30 judges), Canterbury 2026
const RESULTS = { goost: [10, 30], eliza: [11, 60], llama: [49, 108], gpt45: [74, 107], gpt5: [89, 150], turbo: [1, 37], man: [21, 37] };

/* ───── ch5: hints that add up. Two witnesses side by side; right share = Φ(h·√(effective number)/√2) ───── */
const erf = x => { // series, then a continued fraction in the tail
  const a = Math.abs(x); let r;
  if (a < 3) { let t = a, s = a; for (let n = 1; n < 80; n++) { t *= -a * a / n; s += t / (2 * n + 1); } r = s * 2 / Math.sqrt(Math.PI); }
  else { let f = 0; for (let k = 60; k > 0; k--) f = k / 2 / (a + f); r = 1 - Math.exp(-a * a) / Math.sqrt(Math.PI) / (a + f); }
  return x < 0 ? -r : r;
};
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
const inv = p => { let lo = -8, hi = 8; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
const eff = (m, r) => m / (1 + (m - 1) * r); // r = how alike any two hints are
const right = (h, m, r) => Phi(h * Math.sqrt(eff(m, r)) / Math.SQRT2);
const hint = (share, m) => inv(share) * Math.SQRT2 / Math.sqrt(m);
const SHORT = 8, LONG = 22; // median messages per conversation, five and fifteen minutes (PNAS 2026)
const TALK = { eliza: { a: [53, 73], b: [79, 95] }, llama: { a: [49, 139], b: [67, 151] } }; // times the human was picked, Prolific judges in both studies

/* ───── ch6: a pattern program. The patterns themselves are page text (copy files), so the visible list is the program. Its input is one of the prepared lines, never typed text ───── */
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const tidy = s => String(s).replace(/\s+/g, ' ').trim().slice(0, 200);
function find(text, pattern, spaced) { // alternatives separated by "|"; "\u2026" (an ellipsis) stands for the rest of the sentence. Returns the keyword and the copied part as [start, end) in the text
  const low = text.toLowerCase().replace(/\u2019/g, "'");
  for (const alt of pattern.toLowerCase().split('|')) {
    if (alt === '\u2026') return { key: null, cut: null, x: '' };
    const star = alt.endsWith('\u2026'), word = star ? alt.slice(0, -1).trim() : alt, edge = spaced && /^[a-z]/.test(word);
    const m = new RegExp((edge ? "(?<![a-z'])" : '') + esc(word) + (edge ? "(?![a-z'])" : '')).exec(low);
    if (!m) continue;
    const at = m.index + word.length; if (!star) return { key: [m.index, at], cut: null, x: '' };
    const rest = text.slice(at), a = at + /^[\s,\uff0c]*/.exec(rest)[0].length, b = text.length - /[\s.,!?;\u3002\uff0c\uff01\uff1f\uff1b]*$/.exec(rest)[0].length;
    if (b > a) return { key: [m.index, at], cut: [a, b], x: text.slice(a, b) };
  }
  return null;
}
function swap(x, table, spaced) { // "i am=you are,my=your": every match is replaced once, longest first
  const T = table.split(',').map(p => p.split('=')).sort((a, b) => b[0].length - a[0].length), M = new Map(T);
  const re = new RegExp((spaced ? "(?<![a-z'])" : '') + '(' + T.map(p => esc(p[0])).join('|') + ')' + (spaced ? "(?![a-z'])" : ''), 'gi');
  return x.replace(/\u2019/g, "'").replace(re, w => M.get(w.toLowerCase()) || w);
}
// rules: [pattern, answer], tried from the top; the first match wins
function reply(text, rules, table, spaced) {
  const s = tidy(text);
  for (let i = 0; i < rules.length; i++) { const f = find(s, rules[i][0], spaced); if (f) return { rule: i + 1, key: f.key, ...(rules[i][1].includes('{x}') ? { cut: f.cut, raw: f.x, x: swap(f.x, table, spaced) } : { cut: null, raw: '', x: '' }) }; }
  return null;
}
// a prepared line: "I like [cats|olives]" has one place with words to choose from
function line(s, w) { const m = /\[([^\]]+)\]/.exec(s), words = m ? m[1].split('|') : []; return { words, text: m ? s.slice(0, m.index) + words[w || 0] + s.slice(m.index + m[0].length) : s }; }

/* ───── ch7: a table with one line for every possible talk ───── */
const digits = (words, len, turns) => words * 0 + Math.round(Math.log10(words) * len * turns); // words is a power of ten
const LLAMA = 405e9; // parameters of Llama 3.1 405B, from its own report
const passes = words => { let n = 1, k = words; while (k <= LLAMA) { k *= words; n++; } return n; }; // length in words at which the table has more lines

/* ───── ch8: signs in, signs out. Things 0-5, places 6-11, "where" 12, "what" 13, "don't know" 14 ───── */
const mix = (a, f) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function room(seed) {
  const f = rng(seed), th = mix([0, 1, 2, 3, 4, 5], f), pl = mix([6, 7, 8, 9, 10, 11], f), story = [0, 1, 2, 3].map(i => [th[i], pl[i]]);
  const asks = mix([[th[0], 12], [pl[1], 13], [th[2], 12], [th[4], 12], [pl[3], 13]], f);
  return { story, asks: asks.map(q => ({ q, a: answer(story, q), choices: mix([14, ...mix(story.flat().filter(s => s !== q[0] && s !== answer(story, q)), f).slice(0, answer(story, q) === 14 ? 4 : 3), ...(answer(story, q) === 14 ? [] : [answer(story, q)])], f) })) };
}
function answer(story, [s, kind]) { // the three rules, by shape alone
  const line = story.find(l => l[kind === 12 ? 0 : 1] === s); return line ? line[kind === 12 ? 1 : 0] : 14;
}
return { fmt, rng, pmf, band, judge, FORECAST, RESULTS, Phi, inv, eff, right, hint, SHORT, LONG, TALK, tidy, find, swap, reply, line, digits, LLAMA, passes, room, answer };
});
