'use strict';
// Pins the page's models against closed forms and independent recomputation, derives every {=…} prose number from
// models.js, and verifies copy parity, no CJK in English, no hand-typed Chinese in index.html, and REGISTRY.json.
// Run: node psychology/motivation/what-keeps-us-going/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);

/* helpers */
near('Phi(1.96)', M.Phi(1.959964), 0.975, 1e-6);
ok('fmt', M.fmt(12345.6, 1) === '12,345.6' && M.fmt(-0.04, 1) === '0.0' && M.fmt(-2.3, 1) === '\u22122.3');

/* ch2: best time by brute force, without the closed form */
for (const o of [{}, { rate: 1 }, { rate: 3, worth: 20, hurry: 4 }, { rate: 0.1, worth: 5, hurry: 25 }]) {
  const p = Object.assign({}, M.VIG, o), v = M.vigour(o); let best = -Infinity, at = 0;
  for (let t = 0.05; t < 60; t += 0.001) { const g = p.worth - p.hurry / t - p.rate * t; if (g > best) { best = g; at = t; } }
  near('best time', v.t, at, 0.01); near('best net gain', v.net, best, 1e-4);
  near('at the tipping rate the best gain is zero', M.vigour(Object.assign({}, o, { rate: v.tip })).net, 0, 1e-9);
}
{ // the lesson does not depend on the settings: a richer background is always faster and always drops the dull job first
  let all = true;
  for (const worth of [4, 12, 20]) for (const hurry of [2, 10, 30]) { let last = Infinity; for (let rate = 0.05; rate < 4; rate += 0.05) { const v = M.vigour({ worth, hurry, rate }); if (v.t >= last || v.dullTip >= v.tip) all = false; last = v.t; } }
  ok('faster with a higher rate, dull job dropped first, for nine settings', all);
}
eq('ch2.t', 'ch2.t', '6.3'); eq('ch2.t1', 'ch2.t1', '3.2'); eq('ch2.dt', 'ch2.dt', '0.4'); eq('ch2.tip', 'ch2.tip', '3.6');

/* ch3: independent re-simulation of the month, written another way */
{
  const sim = o => {
    const E = 0.8, V = 10, A = 2, { G = 0.3, parts = 1, real = 1, gap = 6, strict = false, work = 9 } = o; let fin = 0, late = 0, tot = 0;
    for (let s = 0; s + gap <= 30; s++) {
      let left = work, dead = false;
      for (let d = 1; d <= 30; d++) {
        if (left < 1e-9 || dead) continue;
        let k = 1; while (work - left > k * work / parts - 1e-9) k++;           // number of the part in hand
        const due = 30 * k / parts;
        if (strict && d > due + 1e-9) { dead = true; continue; }
        if (d > s && d <= s + gap) continue;
        const u = x => E * V / (1 + G * Math.max(0, x)), m = real * u(due - d) + (1 - real) * u(30 - d), y = Math.min(left, 1 / (1 + (A / m) ** 4));
        left -= y; tot += y; if (d > 20) late += y;
      }
      if (left < 1e-9) fin++;
    }
    return { fin: fin / (31 - gap), last: late / tot };
  };
  for (const o of [{}, { parts: 3 }, { parts: 3, real: 0.3, strict: true }, { parts: 5, strict: true, gap: 9 }, { parts: 2, G: 0.8, gap: 3 }]) {
    const a = M.deadline(o), b = sim(o); near('chance of finishing ' + JSON.stringify(o), a.fin, b.fin, 1e-9); near('share in the last ten days ' + JSON.stringify(o), a.last, b.last, 1e-9);
  }
  near('half-way delay from the formula', M.urge(M.DL, M.deadline({}).half), M.DL.pull, 1e-9);
  // steeper with impulsiveness, as Steel et al. 2018 report; and the pattern survives other settings
  ok('more impulsive, later work', [0.1, 0.3, 0.6].map(G => M.deadline({ G, gap: 0 }).last).every((v, i, a) => !i || v > a[i - 1]));
  let same = true, helps = true, hurts = 0;
  for (const work of [7, 9, 11]) for (const gap of [4, 6, 9]) {
    const one = M.deadline({ work, gap }).fin;
    if (Math.abs(M.deadline({ work, gap, parts: 3, real: 0 }).fin - one) > 1e-9) same = false;
    if (M.deadline({ work, gap, parts: 3 }).fin < one) helps = false;
    if (M.deadline({ work, gap, parts: 3, real: 0.3, strict: true }).fin < one) hurts++;
  }
  ok('unfelt interim deadlines change nothing', same); ok('felt and recoverable ones never hurt', helps); ok('half-felt, unforgiving ones hurt in most of nine settings', hurts >= 6, hurts);
  eq('ch3.half', 'ch3.half', '10'); eq('ch3.fin', 'ch3.fin', '64'); eq('ch3.last', 'ch3.last', '71'); eq('ch3.felt', 'ch3.felt', '100'); eq('ch3.feltLast', 'ch3.feltLast', '11'); eq('ch3.none', 'ch3.none', '64'); eq('ch3.weak', 'ch3.weak', '44');
}

/* ch4: the middle, and the check against the stamp cards (Kivetz et al. 2006: 15.6 and 12.7 days, 20% acceleration) */
{
  const time = (n, k, base, pause) => { let t = pause * (k - 1); const m = n / k; for (let j = 0; j < k; j++) for (let i = 1; i <= m; i++) t += 1 / (base + 1 / Math.min(i, m + 1 - i)); return t; };
  for (const k of M.SPLITS) near('time with ' + k, M.middle({ parts: k }).time, time(48, k, 0.2, 4), 1e-9);
  const p = M.middle({}).pull; ok('lowest in the middle, symmetric', p.indexOf(Math.min(...p)) === 23 && Math.abs(p[0] - p[47]) < 1e-12);
  const edge = []; for (const base of [0.1, 0.2, 0.4, 0.6]) for (const pause of [3, 4, 6, 8]) { const b = M.bestSplit({ base, pause }).k; if (b === 1 || b === 16) edge.push([base, pause, b].join()); }
  ok('some splitting helps and too much hurts in 15 of 16 settings; the exception is very appealing work with the longest rests', edge.join(' ') === '0.6,8,1', edge.join(' '));
  ok('with no rest the finest split wins', [0.1, 0.3, 0.6].every(base => M.bestSplit({ base, pause: 0 }).k === 16));
  const w = (len, given, k) => { let s = 0; for (let i = 1; i < 10; i++) s += 1 + k * (len - given - i) / len; return s; }, K = M.cards();
  near('fitted slope gives a 20% shorter last wait', (1 + K.slope * 0.1) / (1 + K.slope * 0.9), 0.8, 1e-12);
  near('predicted speed-up', K.fitted, 1 - w(12, 2, K.slope) / w(10, 0, K.slope), 1e-12); near('observed', K.seen, 1 - 12.7 / 15.6, 1e-12);
  // the same line drawn on speed instead of waiting time gives nearly the same small saving
  const sp = (len, given) => { const c = 0.25 / (0.9 - 1.25 * 0.1); let s = 0; for (let i = 1; i < 10; i++) s += 1 / (1 + c * (given + i) / len); return s; };
  near('straight line in speed agrees', 1 - sp(12, 2) / sp(10, 0), K.fitted, 0.005);
  ok('observed gap is larger than the straight line predicts, but its interval includes the prediction', K.fitted < K.seen && K.fitted * 15.6 > K.lowDays && K.fitted * 15.6 < 0.5 && K.fitted * 15.6 < K.highDays);
  near('upper end of the difference, from t = 2.0', K.highDays, 2.9 * (1 + 1.98 / 2), 1e-9);
  eq('ch4.one', 'ch4.one', '156'); eq('ch4.four', 'ch4.four', '105'); eq('ch4.best', 'ch4.best', '8'); eq('ch4.bt', 'ch4.bt', '94'); eq('ch4.many', 'ch4.many', '110'); eq('ch4.seen', 'ch4.seen', '19'); eq('ch4.fit', 'ch4.fit', '2'); eq('ch4.hiDays', 'ch4.hiDays', '6');
}

/* ch6: recovery after a reward against the published intervals (Deci et al. 1999, Table 7, children) */
{
  const CI = [[0, -0.51, -0.29], [4, -0.68, -0.31], [null, -0.71, -0.35]];
  ok('published intervals', JSON.stringify(Object.values(M.PUB.delay)) === JSON.stringify([[-0.40, -0.51, -0.29], [-0.49, -0.68, -0.31], [-0.53, -0.71, -0.35]]));
  // scan half-lives for the shortest that crosses all three, without the closed form
  const scan = (drop, late) => { for (let h = 0.1; h < 2000; h += 0.1) if (CI.every(([d, lo, hi]) => { const m = -drop * 2 ** (-(d == null ? late : d) / h); return m >= lo && m <= hi; })) return h; return NaN; };
  for (const [drop, late] of [[0.40, 11], [0.51, 8], [0.45, 14], [0.37, 9]]) near(`shortest half-life ${drop} ${late}`, M.recover({ drop, late }).least, scan(drop, late), 0.11);
  ok('a drop outside the first interval fits nothing', isNaN(M.recover({ drop: 0.6 }).least) && isNaN(M.recover({ drop: 0.2 }).least));
  let fl = Infinity, quick = false;
  for (let drop = 0.29; drop <= 0.5101; drop += 0.01) for (let late = 8; late <= 14; late++) { const l = M.recover({ drop, late }).least; if (l < fl) fl = l; for (const half of [1, 2, 3, 5, 10]) if (M.recover({ drop, late, half }).fit === 3) quick = true; }
  ok('no start or test day lets recovery within ten days fit', !quick); near('lowest half-life over every setting', fl, M.recover({ drop: 0.51, late: 8 }).least, 1e-6);
  eq('ch6.fast', 'ch6.fast', '\u22120.03'); eq('ch6.floor', 'ch6.floor', '15');
}

/* ch7: shares from the normal distribution, average output by simulation */
{
  const g = M.goals({}), z = y => Math.log(y / 10) / 0.3;
  near('easy', g.easy, 1 - M.Phi(z(11)), 2e-3); near('hit', g.hit, M.Phi(z(11)) - M.Phi(z(11 / 1.25)), 2e-3); near('near miss', g.near, M.Phi(z(11 / 1.25)) - M.Phi(z(11 * 0.85 / 1.25)), 2e-3); near('drop', g.drop, M.Phi(z(11 * 0.85 / 1.25)), 2e-3);
  let s = 11, a = 0, b = 0; const N = 300000, U = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < N; i++) { const y = 10 * Math.exp(0.3 * Math.sqrt(-2 * Math.log(U())) * Math.cos(2 * Math.PI * U())), t = y * 1.25; a += y; b += y >= 11 ? y : t >= 11 ? 11 : t >= 9.35 ? t : y; }
  near('average gain by simulation', g.lift, b / a - 1, 0.002);
  // the assumed effort rule is what a maximiser does: value y, cost y^2/(2 y0), each unit below the goal hurts lam
  for (const y0 of [7, 8.9, 10, 12]) { let bu = -Infinity, by = 0; for (let y = 0; y < 20; y += 0.001) { const u = y - y * y / (2 * y0) - 0.25 * Math.max(0, 11 - y); if (u > bu) { bu = u; by = y; } } const w = M.goalFor(y0, Object.assign({}, M.GOAL, { tol: 1 })); near('best effort for own output ' + y0, w.y, by, 0.01); }
  let own = true, spread = true; for (const lam of [0.1, 0.25, 0.4]) { let last = Infinity; for (const sd of [0.15, 0.3, 0.5]) { const x = M.bestGoal({ lam, sd }).lift; if (x >= lam) own = false; if (x >= last) spread = false; last = x; } }
  ok('one goal never matches personal goals, for nine settings', own); ok('and loses more the more people differ', spread);
  for (const tol of [0.05, 0.25]) ok('also with another give-up line ' + tol, M.bestGoal({ tol }).lift < 0.25);
  eq('ch7.lift', 'ch7.lift', '6.4'); eq('ch7.bestG', 'ch7.bestG', '14'); eq('ch7.bestL', 'ch7.bestL', '8.6'); eq('ch7.bestD', 'ch7.bestD', '0.28'); eq('ch7.own', 'ch7.own', '25'); eq('ch7.drop20', 'ch7.drop20', '85'); eq('ch7.lift20', 'ch7.lift20', '4.5');
}

/* published figures typed in the prose agree with those the diagrams are drawn from */
{
  const has = (k, v) => ok(`${k} states ${v} in both languages`, [Z, E].every(c => String(c[k]).includes(v)));
  has('ch1.p3', '0.43'); has('ch1.p3', '0.36'); has('ch1.p3', '0.04'); has('ch5.p3', '0.35'); has('ch5.p3', '0.15'); has('ch9.p2', '0.62'); has('ch9.p2', '2,141'); has('ch9.p2', '3,531'); has('ch9.p2', '1,775');
  ok('registry figures', M.PUB.work.ident === 0.43 && M.PUB.boss.other === 0.15 && M.PUB.depletion[2].d === 0.10);
}

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy key count matches', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const rawHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(rawHtml, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', leftover.length === 0, leftover.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app) && !/[\u4e00-\u9fff]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  ok('page.json layout is essay', PJ.layout === 'essay');
  ok('page.json is live', PJ.status === 'live');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('REGISTRY has <= 7 concepts (6 + 1 frontier)', REG.concepts.length <= 7);
  for (const c of REG.concepts) ok(`anchor ${c.anchor} exists in index.html`, rawHtml.includes(`id="${c.anchor.slice(1)}"`));
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const clash = all.filter(a => taken.has(a));
  ok('no alias collides with a live concept', clash.length === 0, clash.map(a => a + '<-' + taken.get(a)).join());
  ok('no concept id owned by another page', REG.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug));
  ok('relatedPages are live pages', REG.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
