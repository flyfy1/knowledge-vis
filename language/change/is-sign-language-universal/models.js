/* Models for "Is sign language universal?". Language-neutral; no DOM. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./data.js')); else root.SignModels = make(root.SignData); })(typeof self !== 'undefined' ? self : this, function (D) {
'use strict';
const fmt = (x, d) => { const [a, b] = Math.abs(x).toFixed(d || 0).split('.'), v = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); return (x < 0 && /[1-9]/.test(v) ? '−' : '') + v; };
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* ───── ch3: eight photographs from Long 1918, four choices each; the first choice listed is the gloss printed on the plate ───── */
const CARDS = [
  { id: 'tree', opts: ['tree', 'wave', 'tall', 'wind'], order: [1, 3, 0, 2] },
  { id: 'coffee', opts: ['coffee', 'rope', 'fight', 'button'], order: [2, 0, 3, 1] },
  { id: 'cat', opts: ['cat', 'smile', 'flute', 'stretch'], order: [1, 2, 3, 0] },
  { id: 'cracker', opts: ['cracker', 'telephone', 'elbow', 'toothache'], order: [0, 3, 1, 2] },
  { id: 'flower', opts: ['flower', 'cold', 'stink', 'secret'], order: [2, 0, 1, 3] },
  { id: 'meat', opts: ['meat', 'wait', 'wash', 'polite'], order: [1, 3, 2, 0] },
  { id: 'deer', opts: ['deer', 'surprise', 'surrender', 'headache'], order: [0, 2, 3, 1] },
  { id: 'apple', opts: ['apple', 'toothbrush', 'think', 'whisper'], order: [3, 2, 0, 1] },
];

/* ───── ch4: looks like it, and can be guessed (signs of Dutch Sign Language, real scores) ───── */
const SIGNS = []; for (let i = 0; i < D.ngt.length; i += 6) SIGNS.push({ non: Number(D.ngt.slice(i, i + 2)) / 10, sig: Number(D.ngt.slice(i + 2, i + 4)) / 10, c: parseInt(D.ngt[i + 4], 36), n: parseInt(D.ngt[i + 5], 36) });
const NAMED = { cat: { non: 4.3, sig: 6.5, c: 0, n: 9 }, tree: { non: 3.9, sig: 6.2, c: 3, n: 9 }, guitar: { non: 7.0, sig: 6.9, c: 9, n: 9 } };
function atLeast(who, r) { const g = SIGNS.filter(s => s[who] >= r - 1e-9); return { n: g.length, half: g.filter(s => 2 * s.c >= s.n).length, none: g.filter(s => s.c === 0).length }; }

/* ───── ch6: shared vocabulary = kinship + coincidence. Shares in %, as published (see the chapter) ───── */
const PAIRS = [['banzsl', 79, 87], ['asllsf', 61, 61], ['lsmlsf', 38, 38], ['lsmlse', 33, 33], ['aslbsl', 26, 32], ['lsmjsl', 23, 23]].map(([id, lo, hi]) => ({ id, lo, hi }));
/* if two unrelated sign languages match on a share a of signs, a share s of matches needs this share of inherited (or borrowed) signs */
const beyond = (s, a) => Math.max(0, (s - a) / (100 - a)) * 100;

/* ───── ch7: places in front of the signer. n places over an arc of ARC degrees; each point scatters with standard deviation sd ───── */
const ARC = 150;
const Phi = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x) / Math.SQRT2), z = x * x / 2, e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z); return x >= 0 ? (1 + e) / 2 : (1 - e) / 2; };
const angle = (i, n) => -ARC / 2 + i * ARC / (n - 1);
const hit = (i, n, sd) => { const h = ARC / (n - 1) / 2; return i === 0 || i === n - 1 ? Phi(h / sd) : 2 * Phi(h / sd) - 1; };
/* a verb that starts at place a and ends at place b is read right when both places are */
const both = (a, b, n, sd) => hit(a, n, sd) * hit(b, n, sd);
function space(n, sd) { let sum = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b) sum += both(a, b, n, sd); const k = n * (n - 1); return { k, right: sum / k, useful: sum }; }
const best = sd => { let n = 2; for (let k = 2; k <= 9; k++) if (space(k, sd).useful > space(n, sd).useful) n = k; return n; };
const nearest = (x, n) => Math.max(0, Math.min(n - 1, Math.round((x + ARC / 2) * (n - 1) / ARC)));
function gauss(f) { return Math.sqrt(-2 * Math.log(1 - f())) * Math.cos(2 * Math.PI * f()); }

/* ───── ch8: naming game (Baronchelli and others 2006) in GROUPS groups; a share p of conversations goes outside the group ───── */
const PEOPLE = 60, PER = 5, GROUPS = PEOPLE / PER, TALKS = 60; // TALKS: conversations per person at the end of the slider
function naming(p, seed) {
  const f = rng(seed), inv = Array.from({ length: PEOPLE }, () => []), snap = [inv.map(() => -1)]; let next = 0;
  const steps = TALKS * PEOPLE / 2; // each conversation involves two people
  for (let s = 1; s <= steps; s++) {
    const a = Math.floor(f() * PEOPLE), g = Math.floor(a / PER); let b;
    if (f() < p) { b = Math.floor(f() * (PEOPLE - PER)); if (b >= g * PER) b += PER; } else { b = g * PER + Math.floor(f() * (PER - 1)); if (b >= a) b++; }
    if (!inv[a].length) inv[a].push(next++);
    const w = inv[a][Math.floor(f() * inv[a].length)];
    if (inv[b].includes(w)) { inv[a] = [w]; inv[b] = [w]; } else inv[b].push(w);
    if (s % (PEOPLE / 2) === 0) snap.push(inv.map(v => (v.length ? v[v.length - 1] : -1)));
  }
  return snap; // snap[t][person]: the sign this person learned or used last after t conversations each
}
function census(row) { const c = new Map(); row.forEach(w => { if (w >= 0) c.set(w, (c.get(w) || 0) + 1); }); const v = [...c.entries()].sort((x, y) => y[1] - x[1] || x[0] - y[0]); return { kinds: v.length, top: v.length ? v[0][1] / PEOPLE : 0, order: v.map(x => x[0]) }; }

/* ───── published numbers used in prose and diagrams ───── */
const PUB = { pupils: [['1977', 25], ['1979', 100], ['1983', 400]], space: { early: 1.5, middle: 1.3, late: 0.7 }, milan: [[160, 4], [150, 16]], kocab: [[5, 8], [9, 10]] };

return { fmt, rng, gauss, CARDS, SIGNS, NAMED, atLeast, PAIRS, beyond, ARC, Phi, angle, hit, both, space, best, nearest, PEOPLE, PER, GROUPS, TALKS, naming, census, PUB };
});
