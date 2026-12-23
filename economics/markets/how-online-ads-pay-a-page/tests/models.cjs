'use strict';
// Checks the models against published worked examples, exact integrals and separate simulations; then copy and registry
// hygiene. Run: node economics/markets/how-online-ads-pay-a-page/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const c = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, g, w, tol) => ok(name, Math.abs(g - w) <= tol, `got ${g}, expected ${w} ± ${tol}`);
let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
const simpson = (f, a, b, m = 2000) => { const h = (b - a) / m; let s = f(a) + f(b); for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };

/* ch3: by hand, and by tossing coins */
{
  const r = M.perClick(); near('$0.80 x 0.5% x 1000', r.e, 4, 1e-9); ok('click bid beats $3', r.winner === 'click'); near('level at 0.375%', r.even, 0.00375, 1e-12);
  let none = 0; for (let k = 0; k < 40000; k++) { let c = 0; for (let i = 0; i < 100; i++) if (rnd() < 0.005) c++; if (!c) none++; }
  near('100 showings: no click, simulated', none / 40000, M.perClick({ views: 100 }).none, 0.012); ok('and it passes one half', M.perClick({ views: 100 }).none > 0.5);
  ok("Google's own example: $5 x 50% beats $10 x 10%", 5 * 0.5 > 10 * 0.1);
}
/* ch4: exact revenue for independent uniform values. Second price: expected second-highest value, integrated from its
   density. First price: integral of the equilibrium bid over the density of the highest value; the bid itself comes from
   b(v) = v - (1/v^(n-1)) * integral of x^(n-1), not from (n-1)/n. */
for (let k = 2; k <= 8; k++) {
  const spa = 10 * simpson(x => x * k * (k - 1) * x ** (k - 2) * (1 - x), 0, 1);
  const bid = v => (v ? v - simpson(x => x ** (k - 1), 0, v, 60) / v ** (k - 1) : 0), fpa = 10 * simpson(v => bid(v) * k * v ** (k - 1), 0, 1, 400);
  near(`n=${k}: second price, integral`, M.second(k), spa, 1e-6); near(`n=${k}: first price, integral`, fpa, spa, 1e-4); near(`n=${k}: = 10(n-1)/(n+1)`, spa, 10 * (k - 1) / (k + 1), 1e-6);
  near(`n=${k}: shading`, bid(0.7) / 0.7, M.shade(k), 1e-6);
  let s = 0, t = 0; const N = 60000; for (let i = 0; i < N; i++) { const v = Array.from({ length: k }, rnd).sort((a, b) => b - a); s += v[1]; t += v[0]; }
  near(`n=${k}: second price, separate simulation`, 10 * s / N, M.second(k), 0.05); near(`n=${k}: honest bids under first price`, 10 * t / N, M.truthFirst(k), 0.05);
  for (const sd of [1, 2, 3]) {
    const r = M.market({ n: k, seed: sd }); near(`n=${k} seed ${sd}: before`, r.before, spa, 0.12); near(`n=${k} seed ${sd}: day of change`, r.jump, 10 * k / (k + 1), 0.25);
    near(`n=${k} seed ${sd}: learners reach the theory's income`, r.after, spa, 0.22); near(`n=${k} seed ${sd}: learners reach (n-1)/n`, r.frac, (k - 1) / k, 0.03);
  }
}
/* bidding away from equilibrium does not pay: a grid of deviations for one bidder */
for (const k of [2, 3, 5]) { let best = -1, at = 0; for (let g = 1; g <= 100; g++) { const f = g / 100, u = simpson(v => { const b = f * v, w = Math.min(1, b / M.shade(k)); return (v - b) * w ** (k - 1); }, 0, 1, 200); if (u > best) { best = u; at = f; } } near(`n=${k}: best reply to shaded rivals`, at, M.shade(k), 0.0101); }

/* ch5: Edelman, Ostrovsky and Schwarz 2007: payments printed in the paper, then every bid in a small case */
{
  const a = M.slots(10, [200, 100], [4, 2]), b = M.slots(4, [200, 100], [10, 2]);
  ok('GSP payments $800 and $200', a.pay === 800 && b.pay === 200); ok('VCG payments $600 and $200', M.slots(10, [200, 100], [4, 2], 'vcg').pay === 600 && M.slots(4, [200, 100], [10, 2], 'vcg').pay === 200);
  const r = M.position(); ok('remark 3: $1,200 against $1,592', r.truth.profit === 1200 && r.best.profit === 1592 && M.position({ bid: 3 }).now.profit === 1592); ok('turning point 150', r.turn === 150);
  /* second implementation: rank by counting who is above, VCG as harm = others' welfare without me minus with me */
  const mine = (bid, v, clicks, riv, rule) => { const above = riv.filter(x => x >= bid).length; if (above >= clicks.length) return 0; const s = riv.slice().sort((x, y) => y - x);
    if (rule === 'gsp') return clicks[above] * (v - (s[above] || 0));
    const without = s.reduce((t, x, i) => t + x * (clicks[i] || 0), 0), withMe = s.reduce((t, x, i) => t + x * (clicks[i < above ? i : i + 1] || 0), 0); return v * clicks[above] - (without - withMe); };
  let same = true, vcg = true, honest = [], n1 = 0;
  for (const c2 of [20, 60, 100, 149, 150, 151, 180, 199]) for (let v = 1; v <= 12; v++) for (const rule of ['gsp', 'vcg']) {
    const p = M.position({ value: v, c2, rule }); for (const x of p.curve) { n1++; if (Math.abs(x.profit - mine(x.bid, v, [200, c2], [4, 2], rule)) > 1e-9) same = false; }
    const top = Math.max(...p.curve.map(x => x.profit)); if (rule === 'vcg' && top > p.truth.profit + 1e-9) vcg = false; if (rule === 'gsp' && v === 10) honest.push(top <= p.truth.profit + 1e-9);
  }
  ok(`every bid agrees with a second implementation (${n1})`, same); ok('VCG: honest is best in every case', vcg); ok('GSP at $10: honest is best up to 150 clicks and not beyond', honest.join() === 'true,true,true,true,true,false,false,false', honest.join());
  ok('one slot: GSP is second price', M.slots(10, [200], [4, 2]).pay === M.slots(10, [200], [4, 2], 'vcg').pay);
}
/* ch6: Ostrovsky and Schwarz: 0.33 to 0.42 with two bidders, under a third of a per cent with six; integrals; simulation */
{
  const a = M.floor({ n: 2, r: 5 }); near('0.33', a.none / 10, 0.33, 0.005); near('0.42', a.rev / 10, 0.42, 0.005); near('+25%', a.gain, 0.25, 1e-9); const g6 = M.floor({ n: 6, r: 5 }).gain; ok('six bidders: under 1/3 of 1%', g6 > 0 && g6 < 0.01 / 3, g6);
  for (const k of [2, 3, 6]) for (const r of [2, 5, 8]) { let s = 0, f1 = 0, N = 60000; for (let i = 0; i < N; i++) { const v = Array.from({ length: k }, () => rnd() * 10).sort((x, y) => y - x); if (v[0] >= r) s += Math.max(v[1], r); } near(`n=${k} floor ${r}: simulation`, s / N, M.floor({ n: k, r }).rev, 0.07);
    const q = r / 10, bid = v => v - simpson(x => x ** (k - 1), q, v, 60) / v ** (k - 1); f1 = 10 * simpson(v => bid(v) * k * v ** (k - 1), q, 1, 400); near(`n=${k} floor ${r}: first price in equilibrium earns the same`, f1, M.floor({ n: k, r }).rev, 1e-3); }
  let half = true; for (let k = 2; k <= 8; k++) for (const H of [4, 9, 14]) { let b = 0, at = 0; for (let i = 0; i <= 1000; i++) { const x = H * i / 1000, y = M.floor({ n: k, H }).at(x); if (y > b) { b = y; at = x; } } if (Math.abs(at - H / 2) > H / 500) half = false; } ok('the best floor is half the top value for every n', half);
  let steep = true; for (let k = 2; k <= 8; k++) for (let e = 0.5; e <= 4.5; e += 0.5) { const m = M.floor({ n: k }); if (m.at(5 + e) > m.at(5 - e) + 1e-9) steep = false; } ok('too high always hurts more than too low by the same amount', steep); ok('weak demand: a floor of 5 with top value 5 or 6 loses', M.floor({ r: 5, H: 5 }).gain < 0 && M.floor({ r: 5, H: 6 }).gain < 0);
}
/* ch7: published shares */
{ ok('ISBA 2020 adds up to 100', M.SHARES.isba20.reduce((a, x) => a + x[1], 0) === 100); ok('ISBA figures', M.SHARES.isba20.map(x => x[1]).join() === '7,8,10,15,8,1,51'); near('Google: 0.85 x 0.80', (1 - M.GOOGLE.buy) * M.GOOGLE.sell, 0.68, 1e-12); }
/* ch8: simulation of single page views, with and without a link */
{
  for (const rho of [-0.6, 0, 0.6]) {
    const p = M.views({ rho, sigma: 0.9 }), N = 400000, inc = new Float64Array(N); let s = 0, a = 0, q = 0;
    for (let i = 0; i < N; i++) { const z = gauss(), w = rho * z + Math.sqrt(1 - rho * rho) * gauss(), pr = 2 * Math.exp(0.9 * z - 0.405), ad = 2 * Math.exp(M.TAU * w - M.TAU ** 2 / 2); inc[i] = pr * ad / 1000 * 0.6; s += inc[i]; a += ad; q += pr; }
    near(`link ${rho}: income`, s / N * 50000, p.exact, p.exact * 0.02); near(`link ${rho}: product of averages`, (a / N) * (q / N) / 1000 * 0.6 * 50000, p.naive, p.naive * 0.02);
    inc.sort(); let t = 0; for (let i = N * 0.9; i < N; i++) t += inc[i]; near(`link ${rho}: top tenth`, t / s, p.top, 0.01); near(`link ${rho}: middle view`, inc[N / 2] * 1000, p.medianRpm, p.medianRpm * 0.02);
  }
  ok('independent: product of averages is exact', Math.abs(M.views().off) < 1e-12); ok('no link needed when prices are all alike', Math.abs(M.views({ sigma: 0, rho: 0.8 }).off) < 1e-12);
  near('tenths add to 1', M.views().tenths.reduce((x, y) => x + y, 0), 1, 1e-9); ok('top tenth above a tenth, median below average, at any spread', [0.1, 0.5, 1, 2].every(s => M.views({ sigma: s }).top > 0.1 && M.views({ sigma: s }).medianRpm < M.views({ sigma: s }).rpm));
}
/* ch11: simulation */
{
  for (const o of [{}, { kPrice: 5, kAds: 3 }, { kPrice: 1.2, kAds: 1.2 }]) { const r = M.range(o), q = r.p, g = k => Math.exp(gauss() * Math.log(k) / 1.2816), N = 200000, x = new Float64Array(N); for (let i = 0; i < N; i++) x[i] = q.views / 1000 * q.ads * g(q.kAds) * q.price * g(q.kPrice) * q.share * g(q.kShare); x.sort(); near('low end', x[N * 0.1], r.lo, r.lo * 0.03); near('high end', x[N * 0.9], r.hi, r.hi * 0.03); ok('all-bad to all-good is wider', r.worst < r.lo && r.best > r.hi); }
  const w = o => { const r = M.range(o); return r.hi / r.lo; }; ok('price uncertainty matters more than ads', w() / w({ kPrice: 1.1 }) > 2.5 && w() / w({ kAds: 1.1 }) < 1.3, [w(), w({ kPrice: 1.1 }), w({ kAds: 1.1 })].join());
}
/* diagrams to scale */
{
  const bars = (f, re) => [...read(`figures/dg-${f}.html`).matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"[^>]*data-v="([\d.]+)"/g)].map(m => [+m[1], +m[2], +m[3]]);
  for (const [f, i, k, cnt] of [['worth', 0, 10, 3], ['rules', 1, 14, 6], ['floor', 1, 13, 6], ['chain', 0, 3.4, 7], ['price', 0, 78, 8]]) { const b = bars(f); ok(`dg-${f} bars to scale`, b.length === cnt && b.every(x => Math.abs(x[i] - x[2] * k) < 0.1), JSON.stringify(b)); }
}
/* numbers written as text */
{
  const has = (k, l) => ok('text states ' + l, Object.values(Z).some(s => String(s).includes(l)) || Object.values(E).some(s => String(s).includes(l)), k);
  near('shoe shop: 2 in 10,000 x $15 x 1,000', 2 / 10000 * 15 * 1000, 3, 1e-9); near('50% more on the day of change', M.truthFirst(3) / M.second(3), 1.5, 1e-9); has(1, '5.3'); near('dg-rules label', 8 * M.shade(3), 5.33, 0.01);
  ok('bindings', B['ch3.e'] === '4' && B['ch5.p1'] === '1,200' && B['ch5.p2'] === '1,592' && B['ch5.turn'] === '150' && B['ch6.n0'] === '3.33' && B['ch6.n1'] === '4.17' && B['ch7.g'] === '0.68', JSON.stringify(B));
}
/* copy and registry */
{
  const CJK = /[\u4e00-\u9fff]/;
  ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  for (const k of Object.keys(E)) if (CJK.test(String(E[k]))) ok('no Chinese in en ' + k, false);
  ok('no Chinese in scripts', !CJK.test(read('app.js') + read('models.js')));
  const tags = s => (String(s).match(/<[^>]+>/g) || []).filter(x => !/lang|href/.test(x)).sort().join(); ok('same markup in both editions', Object.keys(Z).every(k => tags(Z[k]) === tags(E[k])), Object.keys(Z).filter(k => tags(Z[k]) !== tags(E[k])).join());
  const vars = s => (String(s).match(/\{\w+\}/g) || []).sort().join(); ok('same variables', Object.keys(Z).every(k => vars(Z[k]) === vars(E[k])), Object.keys(Z).filter(k => vars(Z[k]) !== vars(E[k])).join());
  const used = [...read('app.js').matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')); ok('keys used by app.js exist', used.every(k => Z[k] != null), used.filter(k => Z[k] == null).join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page is live', PJ.status === 'live'); ok('en description under 160', E['doc.desc'].length <= 160, E['doc.desc'].length);
  const REG = JSON.parse(read('REGISTRY.json')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), html = read('index.html');
  ok('at most 6 concepts and a frontier', REG.concepts.length <= 7);
  const taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('aliases free', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + ' > ' + taken.get(a)).join()); ok('aliases distinct', new Set(all).size === all.length);
  for (const c of REG.concepts) { ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)); ok('id free ' + c.id, !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug); ok('related live ' + c.id, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
