'use strict';
// Recomputes each lab another way and pins every prose number.
// Run: node philosophy/reasoning/what-is-newcombs-paradox/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), read = f => fs.readFileSync(path.join(DIR, f), 'utf8'), PJ = JSON.parse(read('page.json')), REG = JSON.parse(read('REGISTRY.json'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
let sd = 29; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;

/* ch1: the same guesser written again with strings and a search; the guess never uses the choice it is guessing */
{
  const again = s => {                                                         // s: history as a string of 1 and 2
    for (const [k, need] of [[2, 2], [1, 2], [0, 1]]) { if (s.length < k) continue; const tail = s.slice(s.length - k), c = { 1: 0, 2: 0 }; for (let at = s.indexOf(tail); at >= 0 && at + k < s.length; at = s.indexOf(tail, at + 1)) c[s[at + k]]++; if (c[1] + c[2] >= need && c[1] !== c[2]) return [c[1] > c[2] ? 'one' : 'both', k, Math.max(c[1], c[2]), c[1] + c[2]].join(); }
    return 'one,,0,0';
  };
  let bad = 0, order = 0, pays = 0; for (let g = 0; g < 200; g++) {
    const G = M.game(); let s = ''; const lean = rnd(); for (let i = 0; i < 60; i++) {
      const before = JSON.stringify(G.next), p = G.next; if (again(s) !== [p.say, p.k, p.hit, p.of].join()) bad++;
      const ch = rnd() < lean ? 'one' : 'both', r = G.play(ch); if (JSON.stringify(r.guess) !== before || r.full !== (r.guess.say === 'one')) order++; s += ch === 'one' ? '1' : '2';
      if ((ch === 'one' ? r.else_ - r.got : r.got - r.else_) !== 1 || r.got !== (r.full ? 1000 : 0) + (ch === 'both' ? 1 : 0)) pays++;
    }
    const T = M.tally(G.rounds); if (T.n !== 60 || T.one + T.both !== 60 || T.total !== G.rounds.reduce((a, r) => a + r.got, 0) || T.left !== T.one) pays++;
  }
  ok('12,000 guesses by a second program', bad === 0, bad); ok('the guess stands before the choice', order === 0, order); ok('both boxes always 1 point more with the box as it is', pays === 0, pays);
  let h = 0; for (let s = 1; s <= 500; s++) h += M.tally(M.auto('coin', 50, s * 7919).rounds).hits; near('a coin is guessed about half the time', h / 25000, 0.5, 0.015);
  ok('averages are rounded before they are split', [[8000 / 21, '381'], [1000.96, '1,001'], [167.6667, '167.7'], [0, '0'], [999.95, '1,000'], [500, '500']].every(([x, s]) => M.average(x) === s));
  ok('steady choosers are read', M.tally(M.auto('one', 50, 1).rounds).hits === 50 && M.tally(M.auto('both', 50, 1).rounds).hits === 49);
}

/* ch4: people drawn at random; the crossing by bisection */
{
  for (const a of [0.5, 0.6, 0.9, 0.99, 1]) for (const m of [1000, 250000]) { const N = 200000, sum = { one: 0, both: 0 }; for (let i = 0; i < N; i++) { const right = rnd() < a; sum.one += right ? 1e6 : 0; sum.both += (right ? 0 : 1e6) + m; } const R = M.odds(a, m); near(`one box, by people ${a} ${m}`, R.one, sum.one / N, 6000); near(`both, by people ${a} ${m}`, R.both, sum.both / N, 6000); }
  for (const m of M.SMALLS) { let lo = 0.5, hi = 1; const d = q => q * 1e6 - ((1 - q) * 1e6 + m); for (let i = 0; i < 60; i++) { const x = (lo + hi) / 2; if (d(x) < 0) lo = x; else hi = x; } near('crossing by bisection ' + m, M.odds(0.7, m).even, hi, 1e-9); for (let a = 50; a <= 100; a++) { const w = 20 * a * 1000 - 1000000 - m, b = M.odds(a / 100, m).best; ok(`better average ${a} ${m}`, b === (w === 0 ? 'tie' : w > 0 ? 'one' : 'both'), b); } }
  near('Lewis 1979', M.odds(0.7).even, 0.5005, 1e-12);
  let odd = 0; for (let x = 0; x <= 1000; x += 5) for (let y = 0; y <= 1000; y += 5) { const one = x * 1000, both = (1000 - y) * 1000 + 1000; if ((one > both) !== ((x + y) / 2000 > M.odds(0.7).even + 1e-12)) odd++; } ok('unequal accuracies: their average decides', odd === 0, odd);
}

/* ch5: a joint table of guess and choice; both rules read off from it */
{
  let bad = 0; for (let a = 50; a <= 100; a++) for (let s = 0; s <= 100; s += 5) {
    const A = a / 100, S = s / 100, j = { ff: S * A, fe: S * (1 - A), bf: (1 - S) * (1 - A), be: (1 - S) * A }, R = M.rules(A, S), full = j.ff + j.bf;
    if (Math.abs(R.q - full) > 1e-12 || Math.abs(R.cause.both - R.cause.one - 1000) > 1e-6 || Math.abs(R.cause.one - full * 1e6) > 1e-6) bad++;
    if (S > 0 && Math.abs(R.sign.one - j.ff / S * 1e6) > 1e-6) bad++; if (S < 1 && Math.abs(R.sign.both - (j.bf / (1 - S) * 1e6 + 1000)) > 1e-6) bad++; if ((a === 50 ? 'both' : 'one') !== R.sign.best) bad++;
  } ok('1,071 settings of the two rules from a joint table', bad === 0, bad);
  const g = 0.9; near('Gibbard and Harper’s own scale: one box', g * 100, 90, 1e-9); near('Gibbard and Harper’s own scale: both', (1 - g) * 101 + g * 10, 19.1, 1e-9);
}

/* ch6: a village of people drawn at random */
{
  for (const [k, r] of [[0.9, 0.6], [0.7, 0.8], [0.95, 0.95]]) { const c = { d: 0, dn: 0, o: 0, on: 0 }; for (let i = 0; i < 900000; i++) { const t = rnd() < 0.5, wish = rnd() < (t ? r : 1 - r), hum = rnd() < (t ? k : 1 - k), hic = rnd() < (t ? 0.8 : 0.1); if (!wish) continue; if (hum) { c.dn++; c.d += hic; } else { c.on++; c.o += hic; } } const R = M.habit(k, r); near(`hum, by villagers ${k} ${r}`, R.pDo, c.d / c.dn, 0.008); near(`no hum, by villagers ${k} ${r}`, R.pNot, c.o / c.on, 0.012); }
  let bad = 0; for (let k = 50; k <= 95; k += 5) for (let r = 50; r <= 100; r++) { const R = M.habit(k / 100, r / 100); if (R.causeDo - R.causeNot < 1.999999 || R.pDo < R.pNot - 1e-12) bad++; if ((R.sign === 'not') !== (10 * (R.pDo - R.pNot) > 2 + 1e-9) && R.sign !== 'tie') bad++; if ((R.pDo - R.pNot < 1e-9) !== (k === 50 || r === 100)) bad++; } ok('humming always wins by 2 on the causal rule; signs', bad === 0, bad);
  for (const r of [0.6, 0.8]) { const c = { d: 0, dn: 0, o: 0, on: 0 }; for (let i = 0; i < 900000; i++) { const t = rnd() < 0.5, wish = rnd() < (t ? r : 1 - r), hum = rnd() < (wish ? 0.8 : 0.2), hic = rnd() < (t ? 0.8 : 0.1); if (!wish) continue; if (hum) { c.dn++; c.d += hic; } else { c.on++; c.o += hic; } } near(`a trait that works only through the wish leaves no gap ${r}`, c.d / c.dn, c.o / c.on, 0.012); }
}

/* ch9: Death drawn at random; the balance by bisection; where the wavering ends */
{
  for (const [p, a, c] of [[0.9, 0.95, 0], [0.3, 0.8, 20], [0.5, 1, 5]]) { let here = 0; const N = 300000; for (let i = 0; i < N; i++) { const stay = rnd() < p, right = rnd() < a; here += stay === right ? 1 : 0; } const R = M.lean(p, a, c); near('Death in Damascus, by draws', R.here, here / N, 0.005); near('gap', R.gap, 100 * (1 - 2 * R.here) + c, 1e-9); }
  let bad = 0; for (let a = 51; a <= 100; a++) for (let c = 0; c <= 60; c += 5) { const q = M.rest(a / 100, c), g = p => M.lean(p, a / 100, c).gap; if (q.kind === 'stay') { if (!(g(0) > 0 && g(1) > 0)) bad++; continue; } let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const x = (lo + hi) / 2; if (g(x) > 0) lo = x; else hi = x; } if (Math.abs(hi - q.p) > 1e-9) bad++; } ok('650 balance points by bisection', bad === 0, bad);
  bad = 0; for (let a = 50; a <= 100; a++) for (let c = 0; c <= 60; c += 5) { const q = M.rest(a / 100, c); let p = 0.9; for (let i = 0; i < 4000; i++) p = M.think(p, a / 100, c, 'lean'); if (q.kind !== 'any' && Math.abs(p - q.p) > 0.005) bad++; } ok('small shifts always settle at the balance', bad === 0, bad);
  let p = 0.9; const f = []; for (let i = 0; i < 6; i++) { p = M.think(p, 0.95, 0, 'jump'); f.push(p); } ok('jumps flip for ever', f.join() === '0,1,0,1,0,1', f);
  near('the published case: life 1,000, journey 1, perfect foresight', M.rest(1, 1, 1000).p, 0.5005, 1e-12); ok('no foresight, free journey', M.rest(0.5, 0).kind === 'any'); ok('the best guess at a fair and a loaded coin', M.bestAgainstCoin(0.5) === 0.5 && M.bestAgainstCoin(0.8) === 0.8); ok('told a guess, does the opposite', ['one', 'both'].every(g => M.contrary(g) !== g));
}

/* prose, wording rules and registry */
{
  const want = { 'ch4.one50': '500,000', 'ch4.both50': '501,000', 'ch4.one60': '600,000', 'ch4.both60': '401,000', 'ch4.one99': '990,000', 'ch4.both99': '11,000', 'ch4.even': '50.05', 'ch6.gap50': '56', 'ch6.gap100': '0' };
  ok('no unpinned number', Object.keys(B).sort().join() === Object.keys(want).sort().join()); for (const k in want) ok('prose ' + k, B[k] === want[k], B[k]);
  { const ways = Array.from({ length: 4096 }, (_, x) => x.toString(2).replace(/0/g, '').length).filter(k => k >= 8).length; near('a coin: 8 of 12 or better, about one time in five', ways / 4096, 0.2, 0.01); }
  ok('90 of 100 without knowing anybody', 90 === Array.from({ length: 100 }, (_, i) => (i < 90 ? 'both' : 'one')).filter(c => c === 'both').length); ok('letters of 1974 add up', 89 + 37 + 13 + 5 + 4 === 148);
  ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  const slots = s => (String(s).match(/\{[a-z]\}/g) || []).sort().join(); ok('same slots in both languages', Object.keys(Z).every(k => slots(Z[k]) === slots(E[k])), Object.keys(Z).filter(k => slots(Z[k]) !== slots(E[k])).join());
  const app = read('app.js'); ok('only the language is stored; nothing is sent', (app.match(/setItem/g) || []).length === 1 && !/sessionStorage|fetch\(|sendBeacon|XMLHttp|dataLayer|gtag|integGtm|document\.cookie|location\.hash|indexedDB|new Image|WebSocket/.test(app));
  ok('no advice to the reader in a result', Object.keys(E).filter(k => /\.(say|v)\./.test(k)).every(k => !/you should|you must|you ought/i.test(E[k]) && !/你应该|你必须/.test(Z[k])));
  const SITE = JSON.parse(fs.readFileSync(path.join(DIR, '../../../site-registry.json'), 'utf8')).pages, refs = JSON.parse(read('refs.json')).refs, dead = refs.filter(r => !SITE[r.to] || SITE[r.to].status !== 'live' || !SITE[r.to].anchors.includes(r.anchor)); ok('every linked page is live and has the section', refs.length > 0 && dead.length === 0, dead.map(r => r.to + '#' + r.anchor).join());
  ok('status is absent (draft) or live (registered)', !('status' in PJ) || PJ.status === 'live', PJ.status); for (const [l, L] of [['zh', Z], ['en', E]]) { ok(l + ' registry title is the heading', L['doc.title'].startsWith(REG.title[l]), L['doc.title']); ok(l + ' registry description', L['doc.desc'] === REG.desc[l]); }
  ok('six concepts, anchors in the page', REG.concepts.length === 6 && REG.concepts.every(c => /^#ch([1-9]|1[01])$/.test(c.anchor)));
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
