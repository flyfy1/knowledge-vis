'use strict';
// Recomputes every kind of verdict with a different algorithm and pins every prose number.
// Run: node philosophy/reasoning/how-arguments-work/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);

/* ch3: resolution refutation. Premises plus the denied conclusion go into clauses; valid exactly when the empty clause can be derived. */
{
  const neg = l => (l[0] === '-' ? l[1] : '-' + l), cls = ([a, op, b], yes) => {
    const A = neg(a), Bn = neg(b);
    if (!op) return yes ? [[a]] : [[A]];
    if (op === '&') return yes ? [[a], [b]] : [[A, Bn]];
    if (op === '|') return yes ? [[a, b]] : [[A], [Bn]];
    if (op === '>') return yes ? [[A, b]] : [[a], [Bn]];
    return yes ? [[A, b], [a, Bn]] : [[a, b], [A, Bn]];
  };
  const refute = clauses => {
    const seen = new Map(), key = c => [...new Set(c)].sort().join();
    for (const c of clauses) seen.set(key(c), [...new Set(c)]);
    for (;;) {
      if (seen.has('')) return true;
      const L = [...seen.values()], add = [];
      for (let i = 0; i < L.length; i++) for (let j = i; j < L.length; j++) for (const x of L[i]) if (L[j].includes(neg(x))) { const r = [...L[i].filter(y => y !== x), ...L[j].filter(y => y !== neg(x))]; if (!seen.has(key(r))) add.push(r); }
      if (!add.length) return false;
      add.forEach(r => seen.set(key(r), [...new Set(r)]));
    }
  };
  const lits = ['P', '-P', 'Q', '-Q', 'R', '-R'], lines = [];
  for (const a of lits) { lines.push([a, '', 'P']); for (const op of ['&', '|', '>', '=']) for (const b of lits) lines.push([a, op, b]); }
  ok('150 possible lines', lines.length === 150);
  const same = (ps, c) => M.table(ps, c).valid === refute([...ps.flatMap(p => cls(p, true)), ...cls(c, false)]);
  let bad = 0, tried = 0;
  for (const p of lines) for (const c of lines) { tried++; if (!same([p], c)) bad++; }                      // every one-premise argument
  let x = 7; const rnd = () => (x = (x * 48271) % 2147483647) % 150;
  for (let k = 0; k < 15000; k++) { tried++; if (!same([lines[rnd()], lines[rnd()]], lines[rnd()])) bad++; }
  ok(`truth table agrees with resolution on ${tried} arguments`, bad === 0, bad);
  let r2 = 0; for (const p of lines) for (const c of lines) { const T = M.table([p], c); if (T.counters !== T.rows.filter(r => r.all && !M.truth(c, r.v)).length || T.rows.length !== 2 ** T.letters.length) r2++; } ok('row counts', r2 === 0);
  const want = { ac: false, mp: true, mt: true, da: false, chain: true, or: true, circle: true, clash: true };
  for (const [k, v] of Object.entries(want)) { ok(`preset ${k}`, M.table(...M.PRESETS[k]).valid === v); ok(`preset ${k} by resolution`, same(...M.PRESETS[k])); }
  ok('clash has no live row', !M.table(...M.PRESETS.clash).consistent); ok('or is inclusive', !M.table([['P', '|', 'Q'], ['P', '', 'P']], ['-Q', '', 'P']).valid);
  for (const k of ['ac', 'da']) { const [ps, c] = M.PRESETS[k]; ok(`${k} valid with "if and only if"`, M.table([['P', '=', 'Q'], ps[1]], c).valid); const R = M.table(ps, c).rows.filter(r => r.counter); ok(`${k}: one counterexample, no P but Q`, R.length === 1 && !R[0].v.P && R[0].v.Q); }
}

/* ch4: the classical distribution rules, and the medieval names, against brute force over areas */
{
  const rules = (a, b, c, fig, someone) => {
    const dist = q => ({ A: [1, 0], E: [1, 1], I: [0, 0], O: [0, 1] }[q]), neg = q => q === 'E' || q === 'O', part = q => q === 'I' || q === 'O';
    const Mmaj = fig === 1 || fig === 3, Mmin = fig <= 2, da = dist(a), db = dist(b), dc = dist(c);
    const mid = (Mmaj ? da[0] : da[1]) || (Mmin ? db[1] : db[0]), P = Mmaj ? da[1] : da[0], S = Mmin ? db[0] : db[1];
    if (!mid || (dc[0] && !S) || (dc[1] && !P)) return false;
    if (neg(a) && neg(b)) return false; if ((neg(a) || neg(b)) !== neg(c)) return false;
    return someone || !(part(c) && !part(a) && !part(b));
  };
  for (const someone of [false, true]) {
    const got = M.census(someone).sort().join(), want = []; for (let f = 1; f <= 4; f++) for (const a of 'AEIO') for (const b of 'AEIO') for (const c of 'AEIO') if (rules(a, b, c, f, someone)) want.push(a + b + c + f);
    ok(`syllogisms match the distribution rules (${someone})`, got === want.sort().join(), got);
  }
  const names = 'AAA1 EAE1 AII1 EIO1 EAE2 AEE2 EIO2 AOO2 IAI3 AII3 OAO3 EIO3 AEE4 IAI4 EIO4'.split(' '), weak = 'AAI1 EAO1 EAO2 AEO2 AAI3 EAO3 AAI4 EAO4 AEO4'.split(' ');
  ok('15 named moods', M.census(false).sort().join() === names.sort().join()); ok('24 with members', M.census(true).sort().join() === [...names, ...weak].sort().join());
  // real sets: up to four people, each in any of the eight areas; no counterexample needs more than two or three people
  const crowds = []; for (let k = 0; k <= 4; k++) (function go(c, from) { if (c.length === k) { crowds.push(c); return; } for (let i = from; i < 8; i++) go([...c, i], i); })([], 0);
  const set = (c, k) => new Set(c.map((r, i) => (r & M.BIT[k] ? i : -1)).filter(i => i >= 0)), all = [];
  const say = ([q, a, b], c) => { const X = [...set(c, a)], Y = set(c, b); return q === 'A' ? X.every(i => Y.has(i)) : q === 'E' ? !X.some(i => Y.has(i)) : q === 'I' ? X.some(i => Y.has(i)) : X.some(i => !Y.has(i)); };
  const q3 = []; for (const q of 'AEIO') for (const a of 'SMP') for (const b of 'SMP') q3.push([q, a, b]);
  const yes = new Map(q3.map(s => [s.join(''), crowds.map(c => say(s, c))])), pop = crowds.map(c => ['S', 'M', 'P'].every(k => set(c, k).size));
  let bad = 0, cnt = 0;
  for (const someone of [false, true]) for (const p of q3) for (const q of q3) for (const c of q3) { cnt++; const a = yes.get(p.join('')), b = yes.get(q.join('')), d = yes.get(c.join('')); let v = true; for (let i = 0; i < crowds.length && v; i++) if (a[i] && b[i] && !d[i] && (!someone || pop[i])) v = false; if (v !== M.circles([p, q], c, someone).valid) bad++; }
  ok(`circles agree with crowds of up to four people on all ${cnt} settings of the lab`, bad === 0, bad);
  const want = { barbara: [1, 1], middle: [0, 0], some: [0, 0], no: [1, 1], import: [0, 1] };
  for (const [k, [a, b]] of Object.entries(want)) { ok(`preset ${k}`, M.circles(...M.SYL[k], false).valid === !!a && M.circles(...M.SYL[k], true).valid === !!b); const R = M.circles(...M.SYL[k], false); if (!R.valid) ok(`${k}: the drawn counterexample is one`, M.SYL[k][0].every(p => M.holds(p, R.counter)) && !M.holds(M.SYL[k][1], R.counter)); }
  ok('ch2: goldfish argument valid, whale and shark argument not', M.circles([['A', 'M', 'P'], ['A', 'S', 'M']], ['A', 'S', 'P'], true).valid && !M.circles([['A', 'P', 'M'], ['A', 'S', 'M']], ['E', 'S', 'P'], true).valid);
  ok('undistributed middle found with nobody missing', M.circles(...M.SYL.middle, true).against > 0);
}

/* ch5: add up every joint history of who copied and who praised */
{
  const joint = (o, good) => { const p = good ? o.g : o.b; let s = 0; for (let m = 0; m < 2 ** (o.n - 1); m++) { let q = p; for (let i = 0; i < o.n - 1; i++) q *= m >> i & 1 ? o.copy : (1 - o.copy) * p; s += q; } return s; };
  for (const [k, c, b, pr] of [[6, 0.7, 0.4, 0.3], [3, 0.2, 0.1, 0.5], [9, 0.95, 0.6, 0.05], [1, 0.5, 0.4, 0.3], [5, 0, 0.4, 0.3], [7, 1, 0.4, 0.3]]) {
    const o = { ...M.EV, n: k, copy: c, b, prior: pr }, G = joint(o, true) * pr, H = joint(o, false) * (1 - pr); near(`reviews n=${k} copy=${c}`, M.reviews(o).post, G / (G + H), 1e-12);
  }
  near('no copying: worth n', M.reviews({ copy: 0, n: 8 }).worth, 8, 1e-9); near('all copying: worth one', M.reviews({ copy: 1, n: 8 }).worth, 1, 1e-9); near('useless praise', M.reviews({ b: 0.8 }).post, 0.3, 1e-12); near('n = 0', M.reviews({ n: 0 }).post, 0.3, 1e-12);
  near('queue by counting 1,000 shops', 300 * 0.7 / (300 * 0.7 + 700 * 0.2), M.bayes(0.3, 0.7, 0.2), 1e-12); near('offer day by counting', 210 / (210 + 455), M.bayes(0.3, 0.7, 0.65), 1e-12);
}

/* ch8: every path, and a seeded crowd */
{
  for (const o of [{}, { n: 8, p: 0.6, ease: 0.3, base: 0.25 }, { n: 1, p: 0.3 }, { n: 12, p: 0.99, ease: 0.6, base: 0.9 }]) {
    const R = M.slope(o), k = R.steps.length; let end = 0, tot = 0;
    for (let m = 0; m < 2 ** (k + 1); m++) { let q = m >> k & 1 ? R.base : 1 - R.base; for (let i = 0; i < k; i++) q *= m >> i & 1 ? R.steps[i] : 1 - R.steps[i]; tot += q; if (m >> k & 1 || (m & (2 ** k - 1)) === 2 ** k - 1) end += q; }
    near('paths add to one', tot, 1, 1e-9); near('with the first step', R.withStep, end, 1e-9); near('extra', R.extra, end - R.base, 1e-9);
    ok('steps get easier, never above 1', R.steps.every((p, i) => p <= 1 && (!i || p >= R.steps[i - 1])));
  }
  let x = 11; const rnd = () => (x = (x * 48271) % 2147483647) / 2147483647; const o = { n: 5, p: 0.8, ease: 0.3, base: 0.1 }, R = M.slope(o); let hit = 0;
  for (let k = 0; k < 200000; k++) { let on = true; for (let i = 0; i < 5 && on; i++) on = rnd() < R.steps[i]; if (on) hit++; } near('200,000 walkers', hit / 200000, R.reach, 0.005);
  near('one step at 87% makes even odds', M.slope({ p: M.slope().half, base: 0 }).reach, 0.5, 1e-9); ok('stops at step 4 by default', M.slope().stops === 4);
  ok('drawn counts', M.slope().left.map(v => Math.round(v * 100)).join() === '100,80,64,51,41,33');
  near('ch8 60% case: small part left', M.slope({ base: 0.6 }).extra, 0.4 * 0.8 ** 5, 1e-12); ok('ch8 text: curve levels off', (() => { const s = M.slope({ n: 12, ease: 0.6 }).left; return s[11] - s[12] < 0.01 && s[0] - s[1] > 0.19; })());
}

/* ch11: the map as one formula, tried on all 128 subsets, and minimal cuts */
{
  const L = M.MAP.leaves, f = s => s.includes('v') && ((['a', 'b', 'c', 'd'].every(k => s.includes(k))) || (s.includes('e') && s.includes('f'))); let bad = 0;
  for (let m = 0; m < 128; m++) { const s = L.filter((_, i) => m >> i & 1); if (M.map(s).stands !== f(s)) bad++; const W = M.weak(s), sing = f(s) ? s.filter(k => !f(s.filter(y => y !== k))) : []; if (W.single.join() !== sing.join()) bad++;
    let few = 0; if (f(s)) { few = 9; for (let q = 0; q < 128; q++) { if ((q & m) !== q) continue; const left = L.filter((_, i) => (m & ~q) >> i & 1); if (!f(left)) few = Math.min(few, L.filter((_, i) => q >> i & 1).length); } } if (W.fewest !== few) bad++; }
  ok('map: all 128 sets', bad === 0, bad); ok('only the unspoken premise topples it alone', M.weak(L).single.join() === 'v');
  ok('two spoken ones are needed', 'abcdef'.split('').every(k => M.map(L.filter(x => x !== k)).stands) && !M.map(L.filter(x => x !== 'a' && x !== 'e')).stands);
}
const want = { 'ch4.strict': '15', 'ch4.loose': '24', 'ch4.gap': '9', 'ch4.bad': '241', 'ch5.queue': '60', 'ch5.promo': '32', 'ch5.indep': '96', 'ch5.copied': '63', 'ch5.worth': '2.0', 'ch8.p5': '33', 'ch8.p9': '59', 'ch8.p95': '77', 'ch8.half': '87' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.join() === ek.join()); ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'how-arguments-work') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'how-arguments-work'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
