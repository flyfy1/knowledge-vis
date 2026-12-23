'use strict';
// Checks the page's models against direct searches, backward induction, random simulations that share no code with models.js,
// closed forms and published results; pins the numbers the prose states; verifies copy parity and REGISTRY.json.
// Run: node society/work/how-negotiation-works/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const say = (key, want) => ok(`prose ${key}`, B[key] === want, `${B[key]}, expected ${want}`);

/* an independent sampler: xorshift128 and the polar method */
let x = 123456789, y = 362436069, z = 521288629, w = 88675123;
const U = () => { const t = x ^ (x << 11); x = y; y = z; z = w; w = (w ^ (w >>> 19) ^ t ^ (t >>> 8)) >>> 0; return (w + 0.5) / 4294967296; };
let spare = null;
const G = () => { if (spare != null) { const v = spare; spare = null; return v; } let a, b, s; do { a = 2 * U() - 1; b = 2 * U() - 1; s = a * a + b * b; } while (s >= 1 || s === 0); const m = Math.sqrt(-2 * Math.log(s) / s); spare = b * m; return a * m; };
near('normal 1.96', M.Phi(1.96), 0.9750021, 1e-6); near('normal -3.5', M.Phi(-3.5), 0.000232629, 1e-8);

/* ch3: Nash by direct search of the product of gains; alternating offers by backward induction over a long but finite game */
for (const [a, b, r] of [[30, 0, 1], [60, 0, 1], [0, 0, 1], [20, 50, 1], [30, 0, 0.5], [45, 10, 0.2], [10, 35, 0.7]]) {
  let best = -1, at = null; for (let i = 0; i <= 100000; i++) { const s = a + (100 - a - b) * i / 100000, v = Math.pow(s - a, r) * (100 - b - s); if (v > best) { best = v; at = s; } }
  near(`Nash ${a},${b},${r}`, M.nash(a, b, r), at, 0.01);
}
for (const [a, b, d] of [[0, 0, 0.95], [30, 0, 0.95], [60, 0, 0.95], [0, 0, 0.5], [80, 0, 0.7], [20, 70, 0.9], [40, 40, 0.99], [30, 0, 0.6]]) {
  // last round: the proposer takes everything above the other's outside option; go back round by round. v = what the current proposer gets.
  let va = 100 - b, vb = 100 - a; for (let k = 0; k < 6000; k++) { const na = 100 - Math.max(b, d * vb), nb = 100 - Math.max(a, d * va); va = na; vb = nb; }
  near(`alternating offers ${a},${b},${d}`, M.turns(a, b, d), va, 1e-6);
}
for (const d of [0.5, 0.8, 0.95, 0.99]) near(`Rubinstein 1/(1+d), d=${d}`, M.turns(0, 0, d), 100 / (1 + d), 1e-6);
ok('no surplus, no split', M.nash(60, 60) === null && M.turns(60, 60, 0.9) === null);
// Binmore, Shaked & Sutton: the 2 pound option is idle, the 4 pound option pays about itself (player 2, 10% shrinkage)
near('option 2/7 is idle', 100 - M.turns(0, 200 / 7, 0.9), 100 - M.turns(0, 0, 0.9), 1e-6); near('option 4/7 pays itself', 100 - M.turns(0, 400 / 7, 0.9), 400 / 7, 1e-6);
near('split the difference, option 2', 100 - M.nash(0, 200 / 7), 64.3, 0.05); near('split the difference, option 4', 100 - M.nash(0, 400 / 7), 78.6, 0.05);
say('ch3.nash', '65'); say('ch3.turns', '51'); say('ch3.nash60', '80'); say('ch3.turns60', '62'); say('ch3.risk', '53');

// worked by hand in the text: 100/1.95, B's 40 shrunk once, and the point where a fallback starts to count, d/(1+d)
near('first mover 100/1.95', M.turns(0, 0, 0.95), 100 / 1.95, 1e-6); near('62 = 100 - 0.95 x 40', M.turns(60, 0, 0.95), 100 - 0.95 * 40, 1e-6);
for (const d of [0.5, 0.8, 0.95]) { const k = 100 * d / (1 + d); near(`idle below ${k.toFixed(1)}`, M.turns(k - 1, 0, d), M.turns(0, 0, d), 1e-6); ok(`counts above ${k.toFixed(1)}`, M.turns(k + 1, 0, d) > M.turns(0, 0, d) + 0.1); }

/* ch4: people drawn one by one, limits redrawn until they fall in 0..50 */
for (const [m, s] of [[25, 12], [15, 6], [35, 12], [10, 12], [40, 20]]) {
  const N = 120000, L = []; while (L.length < N) { const v = m + s * G(); if (v >= 0 && v <= 50) L.push(v); } L.sort((p, q) => p - q);
  const share = v => { let lo = 0, hi = N; while (lo < hi) { const k = (lo + hi) >> 1; if (L[k] <= v) lo = k + 1; else hi = k; } return lo / N; };
  for (const v of [10, 20, 40]) near(`accept ${v} at ${m}/${s}`, M.accept(v, m, s), share(v), 0.006);
  let b = 0; for (let v = 0; v <= 60; v += 0.5) if ((100 - v) * share(v) > (100 - b) * share(b)) b = v; const R = M.ultimatum({ m, s });
  near(`best take ${m}/${s}`, R.bestTake, (100 - b) * share(b), 0.5); near(`best offer ${m}/${s}`, R.best, b, 2.5);
}
say('ch4.no', '9'); say('ch4.no20', '67'); say('ch4.best', '41'); say('ch4.take', '55'); say('ch4.take10', '8'); say('ch4.best15', '26');

/* ch5: buyers drawn one by one */
for (const o of [{}, { A: 170 }, { A: 90, O: 110 }, { h: 0 }, { h: 0.6, w: 0.3 }, { A: 150, c: 90, w: 0.8 }]) {
  const P = Object.assign({ A: 130, O: 85, w: 0.6, h: 0.15, c: 70 }, o), R = M.opening(o), N = 150000; let d1 = 0, d2 = 0, g1 = 0, g2 = 0; const p1 = P.w * P.A + (1 - P.w) * P.O, p2 = P.w * P.O + (1 - P.w) * P.A;
  for (let i = 0; i < N; i++) { const lim = 120 + 18 * G(), stay = P.A <= (1 + P.h) * lim; if (stay && p1 <= lim && p1 >= P.c) { d1++; g1 += p1 - P.c; } if (stay && p2 <= lim && p2 >= P.c) { d2++; g2 += p2 - P.c; } }
  const k = JSON.stringify(o); near('open: price ' + k, R.mine.price, p1, 1e-9); near('open: deal ' + k, R.mine.deal, d1 / N, 0.006); near('open: gain ' + k, R.mine.gain, g1 / N, 0.35); near('wait: deal ' + k, R.theirs.deal, d2 / N, 0.006); near('wait: gain ' + k, R.theirs.gain, g2 / N, 0.35);
}
{ const L = M.opening({ A: 90, O: 110 }); ok('uninformed opener loses on price and on average gain', L.mine.price < L.theirs.price && L.mine.gain < L.theirs.gain); ok('the best ask is inside the range', M.bestAsk().A > 100 && M.bestAsk().A < 140); }
{ // best ask again, integrating over the buyers' limits step by step
  let b = -1, at = 0; for (let A = 80; A <= 200; A++) { const p = 0.6 * A + 34; let s = 0; for (let l = 0; l < 240; l += 0.05) if (p <= l && A <= 1.15 * l) s += Math.exp(-(((l - 120) / 18) ** 2) / 2) * 0.05 / (18 * Math.sqrt(2 * Math.PI)); if ((p - 70) * s > b) { b = (p - 70) * s; at = A; } } near('best ask', M.bestAsk().A, at, 1);
}
say('ch5.mine', '112'); say('ch5.theirs', '103'); say('ch5.deal', '65'); say('ch5.ask', '125'); say('ch5.deal170', '6'); say('ch5.lose', '98'); say('ch5.wait', '102');

/* ch6: sums by hand, the edge by a sort-and-scan that shares no code */
{
  const I = [[10, -10, 40], [8, -3, 12], [2, -7, 28], [5, 5, 0]], sc = L => [L.reduce((s, l, i) => s + I[i][0] * l, 0), L.reduce((s, l, i) => s + I[i][2] + I[i][1] * l, 0)];
  const m = M.pack([2, 2, 2, 2]), t = M.pack([2, 4, 0, 4]); ok('middle 50/50', m.me === 50 && m.you === 50 && sc([2, 2, 2, 2]).join() === '50,50'); ok('trade 72/68', t.me === 72 && t.you === 68 && sc([2, 4, 0, 4]).join() === '72,68' && t.edge);
  const all = []; for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) for (let c = 0; c < 5; c++) for (let d = 0; d < 5; d++) all.push(sc([a, b, c, d]));
  all.sort((p, q) => q[0] - p[0] || q[1] - p[1]); let top = -1, k = 0; for (let i = 0; i < all.length;) { let j = i; const e = all[i]; while (j < all.length && all[j][0] === e[0]) { if (all[j][1] === e[1] && e[1] > top) k++; j++; } top = Math.max(top, e[1]); i = j; }
  ok('edge count', k === M.PACK.filter(p => p.edge).length, k); ok('better than the middle', all.filter(p => p[0] >= 50 && p[1] >= 50 && p[0] + p[1] > 100).length === m.up);
  let bp = -1, bs = null; for (const p of all) if (p[0] >= 35 && p[1] >= 35 && (p[0] - 35) * (p[1] - 35) > bp) { bp = (p[0] - 35) * (p[1] - 35); bs = p; } ok('Nash package', bs.join() === '72,68' && M.nashPack.me === 72);
  const s1 = M.swap([2, 2, 2, 2]); ok('one swap helps both', s1.g > 0 && s1.L.filter(l => l !== 2).length <= 2); say('ch6.count', '625'); say('ch6.edge', String(k)); say('ch6.up', '89');
}

/* ch7: exact results for the linear equilibrium, the closed form for equal shading, and random traders */
{
  const E = M.hidden({ kb: 1, ks: 1 }, 480); near('trades 9/32', E.trade, 9 / 32, 0.003); near('closed 9/16', E.done, 9 / 16, 0.006); near('gains 27/32', E.kept, 27 / 32, 0.003); near('each 9/128', E.buy, 9 / 128, 0.0005);
  for (const [kb, ks] of [[0, 0], [1, 1], [1, 0], [0, 1], [0.5, 0.5], [1.5, 0.4]]) {
    const N = 300000, R = M.hidden({ kb, ks }); let tr = 0, good = 0, bu = 0, se = 0, tot = 0;
    for (let i = 0; i < N; i++) { const v = U(), c = U(), b = v > 0.25 ? v - kb * (v / 3 - 1 / 12) : v, s = c < 0.75 ? c + ks * (1 / 4 - c / 3) : c; if (v > c) { good++; tot += v - c; } if (b >= s) { tr++; bu += v - (b + s) / 2; se += (b + s) / 2 - c; } }
    const k = `${kb}/${ks}`; near('closed ' + k, R.done, tr / good, 0.008); near('kept ' + k, R.kept, (bu + se) / tot, 0.005); near('buyer ' + k, R.buy, bu / N, 0.001); near('seller ' + k, R.sell, se / N, 0.001);
  }
  // Myerson & Satterthwaite 1983: with uniform limits no voluntary, unsubsidised rule keeps more than 27/32. Trade when v - c >= t; the rule is feasible
  // only while the total of virtual gains (2v - 1) - 2c over the trades is not negative (their inequality 2). The smallest feasible t is 1/4.
  { const N = 800, room = t => { let g = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const v = (i + 0.5) / N, c = (j + 0.5) / N; if (v - c >= t) g += (2 * v - 1) - 2 * c; } return g / N / N; }; near('full efficiency needs a subsidy of 1/6', room(0), -1 / 6, 0.002); let lo = 0, hi = 0.5; for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2; room(m) >= 0 ? hi = m : lo = m; } near('best feasible threshold 1/4', hi, 0.25, 0.003); near('second best keeps 27/32', 1 - 3 * hi * hi + 2 * hi ** 3, E.kept, 0.005); }
  // the buyer's best bid at each value, searched over all bids, against a seller who asks 2c/3 + 1/4
  for (const v of [0.4, 0.6, 0.8, 1]) { let top = -1, at = 0; for (let b = 0.25; b <= v; b += 0.002) { let g = 0; for (let i = 0; i < 2000; i++) { const s = 2 * ((i + 0.5) / 2000) / 3 + 0.25; if (s <= b) g += v - (b + s) / 2; } if (g > top) { top = g; at = b; } } near(`best bid at ${v}`, at, 2 * v / 3 + 1 / 12, 0.006); near(`page's bid at ${v}`, M.bid(v, 1), at, 0.006); }
  ok('k = 1 is a best reply to k = 1', M.reply(1).k === 1); ok('an honest seller is exploited', M.reply(0).k > 1); ok('too much shading: no trade', M.hidden({ kb: 2, ks: 2 }).done < 0.001);
  say('ch7.done', '56'); say('ch7.cut', '16'); say('ch7.kept', '84'); say('ch7.more', '28'); say('ch7.done1', '81');
}
// ch5: the first number's weight decides the sign of the price gap: below one half, opening gives the lower price
ok('opening gives the lower price when the first number weighs less than half', M.opening({ w: 0.4 }).mine.price < M.opening({ w: 0.4 }).theirs.price && M.opening({ w: 0.5 }).mine.price === M.opening({ w: 0.5 }).theirs.price);
/* published counts turned into the percentages on the page */
near('10 minutes', 4 / 89 * 100, 4.5, 0.05); near('90 seconds', 22 / 70 * 100, 31.4, 0.05);

/* copy, HTML, registry */
if (fs.existsSync(path.join(DIR, 'copy.en.js'))) {
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  for (const l of ['zh', 'en']) { const src = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'), used = new Set([...src.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1])); for (const k of used) ok(`${l} binding ${k}`, B[k] != null); for (const k of Object.keys(B)) ok(`${l} uses ${k}`, used.has(k)); }
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...new Set([...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null))]; ok('keys used by app.js exist', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('draft has no status', PJ.status == null);
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')); ok('six concepts and the frontier', R.concepts.length <= 7);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, raw.includes(`id="${c.anchor.slice(1)}"`));
  for (const l of ['zh', 'en']) { const src = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); ok(`${l} title`, src.includes(`# ${R.title[l]} {#hero}`)); ok(`${l} desc`, src.includes(`desc: ${R.desc[l]}\n`)); }
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const mine = new Set(R.concepts.map(c => c.id)), clash = all.filter(a => taken.has(a) && !mine.has(taken.get(a))); ok('no alias clash', clash.length === 0, clash.join());
  ok('concept ids are free', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  ok('related pages are live', R.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
