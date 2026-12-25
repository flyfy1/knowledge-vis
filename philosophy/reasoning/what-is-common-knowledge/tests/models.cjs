'use strict';
// Recomputes every model with a different method. Run: node philosophy/reasoning/what-is-common-knowledge/tests/models.cjs
const M = require('../models.js');
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const range = k => [...Array(k).keys()];

/* A general possible-worlds checker, written apart from models.js. Worlds are plain objects; what a person can tell is a string.
   Facts are sets of world numbers. knows(i, F) = worlds where every world person i cannot tell apart lies in F. */
class Worlds {
  constructor(list, people, view) { this.w = list; this.people = people; this.view = view; }
  knows(i, F) { const g = new Map(); this.w.forEach((w, x) => { const v = this.view(i, w); g.set(v, (g.get(v) ?? true) && F.has(x)); }); return new Set(range(this.w.length).filter(x => g.get(this.view(i, this.w[x])))); }
  every(F) { return this.people.map(i => this.knows(i, F)).reduce((a, b) => new Set([...a].filter(x => b.has(x)))); }
  common(F) { let S = new Set(F); for (;;) { const e = this.every(S), T = new Set([...S].filter(x => e.has(x))); if (T.size === S.size) return S; S = T; } }   // greatest fixed point
  fact(p) { return new Set(range(this.w.length).filter(x => p(this.w[x]))); }
  at(p) { return this.w.findIndex(p); }
}
const eyesList = k => { let L = ['']; for (let i = 0; i < k; i++) L = L.flatMap(s => [s + 'b', s + 'o']); return L; };
const others = (s, i) => s.slice(0, i) + '?' + s.slice(i + 1);
const real = (N, k) => 'b'.repeat(k) + 'o'.repeat(N - k);

/* days pass: whoever knows "mine are blue" leaves, everyone sees who left, and worlds with a different result are dropped */
function nights(list, people, view, isReal, max) {
  let W = list, left = {}; const log = [];
  for (let d = 1; d <= max; d++) {
    const S = new Worlds(W, people, view), goes = W.map(() => ''); people.forEach(i => { const K = S.knows(i, S.fact(w => w.e[i] === 'b')); W.forEach((w, x) => { if (K.has(x) && !(i in left)) goes[x] += i + ','; }); });
    const r = goes[S.at(isReal)]; W = W.filter((w, x) => goes[x] === r); r.split(',').filter(Boolean).forEach(i => { left[i] = d; }); log.push(W.length);
  }
  return { left, log, W };
}

/* ch2: leaving nights, worlds left each night, silent case */
for (let N = 3; N <= 7; N++) for (let k = 1; k <= N; k++) {
  const view = (i, w) => others(w.e, i), P = range(N), R = real(N, k), L = eyesList(N).map(e => ({ e }));
  const said = nights(L.filter(w => w.e.includes('b')), P, view, w => w.e === R, k + 2), quiet = nights(L, P, view, w => w.e === R, k + 2);
  ok(range(k).every(i => said.left[i] === k) && Object.keys(said.left).length === k, `leave on night k ${N} ${k}`);
  ok(Object.keys(quiet.left).length === 0 && quiet.log.every(x => x === 2 ** N), `silence ${N} ${k}`);
  for (let d = 0; d <= k; d++) { const m = M.island({ n: N, k, nights: d }); ok(m.count === (d ? said.log[d - 1] : 2 ** N - 1) && (m.left === (d === k ? k : 0)), `island ${N} ${k} night ${d}`); if (d < k) ok(m.low === d + 1 && (m.knows === (d === k - 1 ? k : 0)), `lowest ${N} ${k} ${d}`); }
  const s = M.island({ n: N, k, said: false, nights: 9 }); ok(s.count === 2 ** N && !s.left && !s.when, `island silent ${N} ${k}`);
  /* ch4: layers before and after, straight from the definition; and common knowledge as a fixed point */
  for (const [list, after] of [[L, false], [L.filter(w => w.e.includes('b')), true]]) {
    const S = new Worlds(list, P, view), F = S.fact(w => w.e.includes('b')), x = S.at(w => w.e === R); let G = F, d = 0; while (d < 12) { G = S.every(G); if (!G.has(x)) break; d++; }
    ok(after ? d === 12 && S.common(F).has(x) : d === k - 1 && !S.common(F).has(x), `layers ${N} ${k} ${after} ${d}`);
  }
}
/* "at least j": the same machine with a more exact statement; the case of 100 by the rule, checked here for all small cases */
for (let N = 3; N <= 7; N++) for (let k = 1; k <= N; k++) for (let j = 1; j <= k; j++) {
  const cnt = w => w.e.split('b').length - 1, r = nights(eyesList(N).map(e => ({ e })).filter(w => cnt(w) >= j), range(N), (i, w) => others(w.e, i), w => w.e === real(N, k), k + 1);
  ok(range(k).every(i => r.left[i] === M.leaveNight(k, j)), `at least ${j} of ${k} in ${N}`);
}
ok(M.leaveNight(100) === 100 && M.leaveNight(100, 99) === 2, 'a hundred');
/* brown-eyed people when only two colours are possible: they know "not blue" after night k, not before */
for (let k = 1; k <= 4; k++) { const N = 5, r = nights(eyesList(N).map(e => ({ e })).filter(w => w.e.includes('b')), range(N), (i, w) => others(w.e, i), w => w.e === real(N, k), k), S = new Worlds(r.W, range(N), (i, w) => others(w.e, i)); ok(range(N - k).every(i => S.knows(k + i, S.fact(w => w.e[k + i] === 'o')).has(0)), 'brown after ' + k); const q = nights(eyesList(N).map(e => ({ e })).filter(w => w.e.includes('b')), range(N), (i, w) => others(w.e, i), w => w.e === real(N, k), k - 1), T = new Worlds(q.W, range(N), (i, w) => others(w.e, i)); ok(!T.knows(k, T.fact(w => w.e[k] === 'o')).has(T.at(w => w.e === real(N, k))), 'brown before ' + k); }

/* ch3: the four ways of telling, rebuilt with named states */
const subsets = N => range(2 ** N).map(m => range(N).map(i => (m >> i & 1 ? 'h' : '-')).join(''));
for (let N = 3; N <= 5; N++) for (let k = 1; k <= N; k++) for (const mode of ['silent', 'aloud', 'private', 'doubt']) {
  const all = 'h'.repeat(N), none = '-'.repeat(N), L = eyesList(N).flatMap(e => { const some = e.includes('b'); return (mode === 'silent' ? [none] : mode === 'aloud' ? (some ? [all] : []) : mode === 'private' ? (some ? subsets(N) : [none]) : (some ? [none, all, '-' + 'h'.repeat(N - 1)] : [none])).map(h => ({ e, h })); });
  const view = (i, w) => others(w.e, i) + w.h[i], isReal = w => w.e === real(N, k) && w.h === (mode === 'silent' ? none : all), r = nights(L, range(N), view, isReal, 2 * N + 2), m = M.telling({ n: N, k, mode });
  ok(range(N).every(i => (r.left[i] ?? null) === m.left[i]), `telling ${mode} ${N} ${k}`);
  const S = new Worlds(L, range(N), view), F = S.fact(w => w.e.includes('b')), x = S.at(isReal); let G = F, d = 0; while (d < 15) { G = S.every(G); if (!G.has(x)) break; d++; }
  ok(d === 15 ? m.depth === Infinity && S.common(F).has(x) : m.depth === d && !S.common(F).has(x), `telling layers ${mode} ${N} ${k} ${d}`);
  if (mode === 'private') ok(k === 1 ? m.left[0] === 1 : m.gone === 0 && m.depth === k - 1, 'private telling is no help');
  if (mode === 'doubt') ok(m.left[0] === k && range(k - 1).every(i => m.left[i + 1] === k + 1), 'doubt costs a night');
}

/* ch5: the exchange as worlds. World c = closed; world m = open and m messages arrived. */
{
  const T = 40, L = ['c', ...range(T)], view = (who, m) => (m === 'c' ? (who ? 'b0' : 'closed') : who ? 'b' + Math.ceil(m / 2) : 'a' + Math.floor(m / 2)), S = new Worlds(L, [0, 1], view), F = S.fact(m => m !== 'c');
  for (let m = 0; m <= 20; m++) { let G = F, d = 0; while (d < 60) { G = S.every(G); if (!G.has(m + 1)) break; d++; } ok(d === m, `layers after ${m} arrivals: ${d}`); }
  ok(S.common(F).size === 0 || !S.common(F).has(1), 'never common');
  /* consistent plans by brute force over cut-offs: Ann moves from her a-th message on, Bo from his b-th on; short exchange, chances summed directly */
  for (const p of [0.05, 0.1, 0.2, 0.3, 0.4]) for (const c of [0.5, 0.6, 0.75, 0.85, 1, 1.5, 2]) { if (Math.abs(c - 1 + p) < 1e-9) continue;   // the exact edge is a tie; the page says so
    const pr = m => p * (1 - p) ** m, gain = (types, act) => { let s = 0; for (const [w, other] of types) s += w * (other ? 1 : -c); return act * s; };
    const okPlan = (a, b) => { const A = i => i >= a, B = i => i >= b; for (let i = 1; i <= 25; i++) { const g = gain([[pr(2 * i - 2), B(i - 1)], [pr(2 * i - 1), B(i)]], 1); if (A(i) ? g < 0 : g > 0) return false; } if (B(0)) return false; if (gain([[p, A(1)]], 1) - c > 0) return false; for (let i = 1; i <= 25; i++) { const g = gain([[pr(2 * i - 1), A(i)], [pr(2 * i), A(i + 1)]], 1); if (B(i) ? g < 0 : g > 0) return false; } return true; };
    let any = null; for (let a = 1; a <= 12 && !any; a++) for (let b = 1; b <= 12 && !any; b++) if (okPlan(a, b)) any = [a, b];
    const P = M.plan({ p, c }); ok(P.holds === !!any && (!any || (P.a === any[0] && P.b === any[1])), `plan ${p} ${c} ${any} ${P.a} ${P.b}`); ok(P.holds === c < 1 - p - 1e-9, `edge ${p} ${c}`); if (any) ok(near(M.outcome(p, P.a, P.b).one, p, 1e-9), 'alone');
  }
  for (const p of [0.05, 0.1, 0.4]) { let s = 0, N = 40000; let ten = 0; for (let i = 1; i <= N; i++) { const x = M.exchange(p, i); s += x; if (x >= 10) ten++; } ok(Math.abs(s / N - M.mean(p)) < 0.03 * M.mean(p) + 0.01 && Math.abs(ten / N - M.through(p, 10)) < 0.01, `exchange ${p} ${s / N}`); ok(near(M.lostFirst(p), p / (p + (1 - p) * p)), 'no reply'); }
}

/* ch7: the conversation, with whole-number weights and information as sets, on every board */
{
  const run = (B, w) => { const N = B.row.length, win = x => B.star.includes(x); let open = new Set(range(N)), out = [], calm = 0; const p = (who, x) => { const g = who ? B.col : B.row; let a = 0, b = 0; for (const y of open) if (g[y] === g[x]) { b++; if (win(y)) a++; } return a / b; };
    for (let t = 0; t < 60 && calm < 3; t++) { const v = p(t % 2, w), next = new Set([...open].filter(x => Math.abs(p(t % 2, x) - v) < 1e-12)); calm = next.size === open.size ? calm + 1 : 0; open = next; out.push(v); } return { out, open, a: p(0, w), b: p(1, w) }; };
  const boards = [M.BOARDS.slow, M.BOARDS.cross, ...range(90).map(s => M.invent(s + 1))]; let miss = 0;
  boards.forEach((B, s) => { ok(B.row.length === (s === 1 ? 4 : 12) && B.star.length, 'board ' + s); B.row.forEach((_, w) => { const r = run(B, w), t = M.talk(B, w); ok(near(r.a, r.b, 1e-12), `agree ${s} ${w}`); ok(t.agree && near(t.end[0] / t.end[1], r.a) && t.said.every((x, i) => i >= r.out.length || near(x.f[0] / x.f[1], r.out[i])), `talk ${s} ${w}`); ok(t.said.at(-1).open.length === r.open.size, `open ${s} ${w}`); if (!near(t.end[0] / t.end[1], t.pooled[0] / t.pooled[1])) miss++; }); });
  ok(miss > 4, 'agreement can miss the pooled answer');
  ok(M.talk(M.BOARDS.slow, 3).said.map(x => x.f.join('/')).join(' ') === '1/3 1/4 1/3 1/4 0/1' && M.talk(M.BOARDS.slow, 3).said.map(x => x.open.length).join() === '12,8,6,4,1', 'the slow board');
  range(4).forEach(w => { const t = M.talk(M.BOARDS.cross, w); ok(t.end.join('/') === '1/2' && t.pooled[1] === 1, 'the cross'); });
  /* Aumann’s four states: each knows the other’s number, yet the numbers differ, because they are not common knowledge */
  const S = new Worlds(['a', 'b', 'c', 'd'], [0, 1], (i, w) => (i ? (w === 'd' ? 1 : 0) : 'ab'.includes(w) ? 0 : 1)), q = (i, w) => { const c = S.w.filter(x => S.view(i, x) === S.view(i, w)); return c.filter(x => 'ad'.includes(x)).length / c.length; };
  const both = S.fact(w => q(0, w) === 1 / 2 && q(1, w) === 1 / 3); ok(S.every(both).has(0) && !S.common(both).has(0), 'Aumann’s example');
}

/* ch8: chances by listing every mixture, and the drawn islands against the rules */
for (const N of [6, 8]) for (let k = 1; k <= 5; k++) for (let m = 1; m <= 7; m++) for (const d of [0, 0.3, 0.5, 1]) {
  let all = 0, none = 0, wrong = 0; for (let x = 0; x < 2 ** N; x++) { const full = i => x >> i & 1, w = range(N).reduce((s, i) => s * (full(i) ? d : 1 - d), 1), go = range(k).filter(i => full(i) || m >= k).length; if (go === k) all += w; if (!go) { none += w; if (range(N - k).some(i => full(k + i) || m >= k + 1)) wrong += w; } }
  const P = M.crowdOdds({ n: N, k, m, d }); ok(near(P.all, all, 1e-9) && near(P.none, none, 1e-9) && near(P.wrong, wrong, 1e-9), `odds ${N} ${k} ${m} ${d}`);
}
for (let s = 1; s <= 200; s++) for (const k of [1, 3, 6]) for (const m of [1, 3, 7]) { const R = M.crowd({ k, m, d: 0.5, seed: s }), blue = range(k).filter(i => R.full[i] || m >= k); ok(R.right === blue.length && (R.wrong === 0 || R.right === 0) && (m < k || R.right === k), `crowd ${s} ${k} ${m}`); if (!R.right && !R.wrong) ok(range(12).every(i => !R.full[i]) || range(12).filter(i => R.full[i]).every(i => i < k), 'nobody deep enough'); }
{ const o = M.crowdOdds({ k: 3, m: 2, d: 0.5 }); ok(near(o.all, 0.125) && Math.abs(o.wrong - 0.125) < 0.0005, 'default odds'); }

/* ch3, the three islanders of figure 2, layer by layer */
{ const V = (i, w) => others(w.e, i), L = eyesList(3).map(e => ({ e })), chain = list => { const S = new Worlds(list, range(3), V), F = S.fact(w => w.e.includes('b')), x = S.at(w => w.e === 'bbb'); return [S.knows(0, S.fact(w => w.e.split('b').length > 2)).has(x), S.knows(0, S.knows(1, F)).has(x), S.knows(0, S.knows(1, S.knows(2, F))).has(x)].join(); };
  ok(chain(L) === 'true,true,false', 'before: A knows two, A knows B knows, not A knows B knows C knows'); ok(chain(L.filter(w => w.e.includes('b'))) === 'true,true,true', 'after: all three layers'); }
/* ch5: the dominoes need days on which the path may well be closed */
ok(!M.plan({ p: 0.1, c: 1.5, q: 0.5 }).holds && M.plan({ p: 0.1, c: 1.5, q: 0.95 }).holds, 'a path that is nearly always open changes the game');
/* ch7: with uneven chances one exchange gives the pooled answer (Geanakoplos and Polemarchakis: probability 1) */
{ const r = M.rng(77); let hit = 0, all = 0; for (let s = 1; s <= 90; s++) { const B = M.invent(s), wt = B.row.map(() => 1 + r()), w = Math.floor(r() * 12), sum = L => L.reduce((a, x) => a + wt[x], 0), p = (S, g) => { const c = S.filter(x => g[x] === g[w]); return sum(c.filter(x => B.star.includes(x))) / sum(c); };
    const after = (S, g) => { const v = p(S, g); return S.filter(x => { const c = S.filter(y => g[y] === g[x]); return Math.abs(sum(c.filter(y => B.star.includes(y))) / sum(c) - v) < 1e-12; }); };
    let S = range(12); S = after(S, B.row); S = after(S, B.col); const cell = range(12).filter(x => B.row[x] === B.row[w] && B.col[x] === B.col[w]), pooled = sum(cell.filter(x => B.star.includes(x))) / sum(cell); all++; if (near(p(S, B.row), pooled, 1e-9) && near(p(S, B.col), pooled, 1e-9)) hit++; } ok(hit === all, `uneven chances ${hit}/${all}`); }
/* ch8, figure 8: Bayer and Chan 2007, table 3, three players: choices in line with the equilibrium / cases */
{ const svg = require('fs').readFileSync(require('path').join(__dirname, '..', 'figures', 'dg-dirt.html'), 'utf8'), want = [[44, 48], [145, 280], [176, 320]].map(([a, b]) => Math.round(100 * a / b)); ok((svg.match(/(\d+)%<\/text>/g) || []).map(x => parseInt(x, 10)).join() === want.join(), `figure 8 ${want}`); ok(Math.round(100 * 244 / 391) === 62, 'pairs, two steps'); }

if (fails.length) { console.error(fails.slice(0, 20).map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
