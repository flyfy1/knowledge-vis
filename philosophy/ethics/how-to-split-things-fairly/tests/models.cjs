'use strict';
// Checks every number and every "in all cases" claim of the essay. Run: node philosophy/ethics/how-to-split-things-fairly/tests/models.cjs (about half a minute)
const fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..');
const M = require('../models.js'), B = require('../bindings.cjs')(M);
let n = 0, fails = 0; const ok = (name, c, got) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (got !== undefined ? ' got ' + got : '')); } };
const near = (name, a, b, e = 1e-9) => ok(name, Math.abs(a - b) <= e, a + ' vs ' + b);
const gcd = (a, b) => (b ? gcd(b, a % b) : a), sum = a => a.reduce((s, x) => s + x, 0);
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

/* cakes. Values are measured again with ordinary decimals from the cumulative taste, not with the page's own function */
const cum = (t, x) => { let s = 0; for (let i = 0; i < t.length; i++) s += t[i] * Math.max(0, Math.min(1, x - i)); return s; };
const val = (t, p) => p.reduce((s, [a, b]) => s + cum(t, M.num(b)) - cum(t, M.num(a)), 0) / sum(t);
const whole = (ps, k) => { const all = ps.flat().map(([a, b]) => [M.num(a), M.num(b)]).sort((x, y) => x[0] - y[0]); let at = 0; for (const [a, b] of all) { if (Math.abs(a - at) > 1e-9 || b < a) return false; at = b; } return Math.abs(at - k) < 1e-9; };
const T = []; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) if (a + b + c && gcd(gcd(a, b), c) === 1) T.push([a, b, c]);
{
  let c = 0, few = 0, envy = 0, disagree = 0, broken = 0, scEnvy = 0, scFew = 0, cutsL = 0, cutsS = 0, scBroken = 0;
  for (const x of T) for (const y of T) for (const z of T) {
    c++; const ts = [x, y, z], L = M.lastDiminisher(ts), S = M.selfridgeConway(ts), m = ts.map(t => L.pieces.map(p => val(t, p))), k = ts.map(t => S.pieces.map(p => val(t, p)));
    if (m.some((r, i) => r[i] < 1 / 3 - 1e-9)) few++; const e = m.some((r, i) => r.some(v => v > r[i] + 1e-9)); if (e) envy++; if (e !== M.envies(L.table).length > 0) disagree++; if (!whole(L.pieces, 3)) broken++;
    if (k.some((r, i) => r.some(v => v > r[i] + 1e-9))) scEnvy++; if (k.some((r, i) => r[i] < 1 / 3 - 1e-9)) scFew++; if (!whole(S.pieces, 3)) scBroken++; cutsL = Math.max(cutsL, L.cuts); cutsS = Math.max(cutsS, S.cuts);
  }
  ok('49 tastes, 117,649 combinations', T.length === 49 && c === M.COUNTS.cakes, c); ok('last diminisher: nobody ever below a third', few === 0, few); ok('last diminisher: envy counted', envy === M.COUNTS.cakesWithEnvy, envy); ok('exact and decimal envy agree', disagree === 0, disagree); ok('whole cake handed out once', broken + scBroken === 0, broken + scBroken);
  ok('Selfridge and Conway: never envy', scEnvy === 0, scEnvy); ok('Selfridge and Conway: never below a third', scFew === 0, scFew); ok('at most five cuts, and five are used', cutsS === 5, cutsS); ok('last diminisher: at most four cuts', cutsL === 4, cutsL);
  for (const k in M.TASTES) for (const f of ['lastDiminisher', 'selfridgeConway']) { const R = M[f](M.TASTES[k]), e = M.envies(R.table).length; ok(`lab 2 ${k} ${f}`, R.table.every((r, i) => M.cmp(r[i], M.Q(1, 3)) >= 0) && (f === 'lastDiminisher' || !e) && whole(R.pieces, 6)); }
  const mix = M.lastDiminisher(M.TASTES.mixed); ok('lab 2 default: Ben envies Ana only, trimmed and left early', JSON.stringify(M.envies(mix.table)) === '[[1,0]]' && mix.steps.map(s => s.k).join() === 'cut,trim,pass,take,halve,choose');
}
{ // two people, every small cake: a cut at one's own half
  let bad = 0; for (const a of T) for (const b of T) { const h = M.cut(a, [[M.Q(0), M.Q(3)]], M.Q(sum(a), 2)), v = h.map(p => val(b, p)), c = v[1] > v[0] ? 1 : 0; if (Math.abs(val(a, h[0]) - 0.5) > 1e-9 || v[c] < 0.5 - 1e-9 || Math.abs(val(a, h[1 - c]) - 0.5) > 1e-9) bad++; } ok(`cut and choose secures half for both in ${T.length ** 2} cakes`, bad === 0, bad);
  near('half for A', M.halfAt(M.YOU), 25); near('half for B', M.halfAt(M.OTHERS.nuts), 75); for (const k in M.OTHERS) { near('tastes add up to 100 ' + k, sum(M.OTHERS[k]), 100); near('half of ' + k, M.leftOf(M.OTHERS[k], M.halfAt(M.OTHERS[k])), 50); }
  for (const k in M.OTHERS) { let top = 0, at = 0, wrong = 0; for (let x = 0; x <= 100; x++) { const R = M.cutChoose(x, k), l = M.leftOf(M.YOU, x), t = M.leftOf(M.OTHERS[k], x); if (R.you > top) { top = R.you; at = x; } if (R.worst > 50 || R.they < 50 || (x !== 25 && R.worst >= 50) || (!R.tie && Math.abs(R.you - (t > 50 ? 100 - l : l)) > 1e-9)) wrong++; } ok('lab 1 rules hold at every cut, ' + k, wrong === 0, wrong); ok('best cut against ' + k, k === 'same' ? top === 50 && at === 25 : k === 'nuts' ? at === 74 : at === 62, at + ' ' + top); }
}

/* things that cannot be cut */
const rows = (m, s) => { if (m === 1) return s > 0 ? [[s]] : []; const o = []; for (let i = 1; i < s; i++) for (const r of rows(m - 1, s - i)) o.push([i, ...r]); return o; };
{
  const V = rows(4, 10), list = M.all(3, 4); let homes = 0, none = 0, four = 0, bad = 0, pareto = 0, tried = 0; ok('81 ways, all different', list.length === 81 && new Set(list.map(String)).size === 81);
  const brute = (H, a) => { const g = b => H.map((r, i) => sum(r.filter((_, j) => b[j] === i))), u = g(a); return !list.some(b => { const w = g(b); return w.every((x, i) => x >= u[i]) && w.some((x, i) => x > u[i]); }); };
  for (let i = 0; i < V.length; i++) for (let j = i; j < V.length; j++) for (let k = j; k < V.length; k++) {
    homes++; const H = [V[i], V[j], V[k]], R = M.judge(H, list); let e = false, f = false; for (const r of R) { if (r.enough) e = true; if (r.noenvy && !r.enough) bad++; if (r.enough && r.noenvy && r.equal && r.nowaste) f = true; } if (!e) none++; if (f) four++;
    if (homes % 2003 === 0) { tried++; if (R.some(r => r.nowaste !== brute(H, r.a))) pareto++; }
  }
  ok('homes', homes === M.COUNTS.homes, homes); ok('homes without enough', none === M.COUNTS.homesNotEnough, none); ok('homes with all four', four === M.COUNTS.homesAllFour, four); ok('no envy always means enough', bad === 0, bad); ok(`waste checked by brute force in ${tried} homes`, pareto === 0 && tried > 40, pareto);
  const W = rows(4, 8), l2 = M.all(2, 4); let two = 0; for (const a of W) for (const b of W) for (const r of M.judge([a, b], l2)) if (r.enough !== r.noenvy) two++; ok('two people: enough and no envy are the same', two === 0, two);
  const c = (h, ks) => M.judge(M.HOUSES[h]).filter(r => ks.every(k => r[k])).length, Hs = M.HOUSES; ok('ten points each', Object.values(Hs).every(H => H.every(r => sum(r) === 10)));
  ok('family 1: all four', c('h1', M.NOTIONS) > 0); ok('family 2: no envy, never equal', c('h2', ['noenvy']) > 0 && c('h2', ['equal']) === 0); ok('family 3: either, never both', c('h3', ['noenvy']) > 0 && c('h3', ['equal']) > 0 && c('h3', ['noenvy', 'equal']) === 0); ok('family 4: enough, never without envy', c('h4', ['enough']) > 0 && c('h4', ['noenvy']) === 0); ok('family 5: none of the first three', ['enough', 'noenvy', 'equal'].every(k => c('h5', [k]) === 0) && c('h5', ['nowaste']) > 0);
  for (const H of Object.values(Hs)) ok('a division without waste always exists', M.judge(H).some(r => r.nowaste));
  const S = M.judge([[1, 1, 0, 0], [0, 0, 1, 1]], [[0, 1, 0, 1], [0, 0, 1, 1]]); ok('Fig. 6: both without envy and equal, one wasteful', S[0].noenvy && S[0].equal && S[1].noenvy && S[1].equal && !S[0].nowaste && S[1].nowaste && S[0].own.join() === '1,1' && S[1].own.join() === '2,2');
  ok('all to one person wastes nothing', M.judge([[1, 2, 3, 4], [1, 2, 3, 4], [4, 3, 2, 1]]).find(r => r.a.every(x => x === 0)).nowaste);
  let ef1 = 0; for (let q = 0; q < 400; q++) { const H = [0, 1, 2].map(() => V[Math.floor(rnd() * V.length)]); if (!list.some(a => H.every((r, i) => [0, 1, 2].every(o => { const mine = sum(r.filter((_, j) => a[j] === i)), his = r.filter((_, j) => a[j] === o); return mine >= sum(his) - Math.max(0, ...his); })))) ef1++; } ok('up to one thing: possible in 400 drawn homes', ef1 === 0, ef1);
}

/* rooms */
{
  for (let p = 0; p <= 1000; p += 5) { const s = [[700, 300], [600, 400]], q = [p, 1000 - p], free = [[0, 1], [1, 0]].some(a => a.every((r, i) => s[i][r] - q[r] >= s[i][1 - r] - q[1 - r])); ok('two rooms, price ' + p, free === (p >= 600 && p <= 700)); }
  for (const k in M.FLATS) { const V = M.FLATS[k], best = Math.max(...M.PERMS.map(s => sum(s.map((r, i) => V[i][r])))); ok('values add up to the rent, ' + k, V.every(r => sum(r) === M.RENT)); let c = 0, bad = 0; for (let a = 0; a <= 3000; a += 50) for (let b = 0; a + b <= 3000; b += 50) { const p = [a, b, 3000 - a - b], free = M.PERMS.filter(s => s.every((r, i) => [0, 1, 2].every(j => V[i][r] - p[r] >= V[i][j] - p[j]))), got = M.settle(V, p); if (!!got !== free.length > 0) bad++; if (got) { c++; if (sum(got.map((r, i) => V[i][r])) !== best) bad++; } } ok('prices without envy found by definition, ' + k, bad === 0, bad); ok('some price works, ' + k, k === 'alike' ? c === 1 : c > 20, c); }
  ok('even split: all want the big room', M.likes(M.FLATS.big, [1000, 1000, 1000]).every(l => l.join() === '0'));
  near('honest price', M.twoRooms(700, 600).price, 650); near('gain at 600', M.lieGain(600), 50); near('gain at 700', M.lieGain(700), 0); near('just below Ben', M.lieGain(599), -150.5); let up = 0; for (let v = 0; v <= 1000; v++) { if (M.lieGain(v) > 1e-9 !== (v >= 600 && v < 700)) up++; } ok('a lie pays only from 600 to below 700', up === 0, up);
  ok('income example: Ben would swap', 400 - 600 < 600 - 400);
  // honest and without envy at a fixed total: the price must stay put whatever the winner states, so on a 10-euro grid it lies within [b, b + 10] and within [a - 10, a]; never both once the values are more than 20 apart
  const envyFree = (a, b, p) => a - p >= 1000 - a - (1000 - p) && 1000 - b - (1000 - p) >= b - p; let both = 0, pairs = 0; for (let a = 300; a <= 900; a += 10) for (let b = 100; b < a - 20; b += 10) { pairs++; for (let p = 0; p <= 1000; p += 5) { let w = true; for (let x = b + 10; x <= 1000 && w; x += 10) w = envyFree(x, b, p); for (let y = 0; y < a && w; y += 10) w = envyFree(a, y, p); if (w) both++; } } ok(`no rent rule for two rooms is honest and without envy, ${pairs} pairs`, both === 0, both);
  ok('ten people, machine-checked limit: about 170 billion', Math.round(3401 * 10 ** 7 * (Math.floor(Math.log2(20)) + 1) / 1e10) === 17);
}

/* taxi and credit */
{
  let bad = 0, legsOver = 0, single = 0, pair = 0, c = 0; for (let a = 0; a <= 12; a++) for (let b = 0; b <= 12; b++) for (let d = 0; d <= 12; d++) { const f = [a, a + b, a + b + d]; if (!f[2]) continue; c++; const L = M.fare(f, 'legs'), S = M.shapley(M.ride(f), 3).value; if (L.pay.some((x, i) => Math.abs(x - S[i]) > 1e-9) || Math.abs(sum(L.pay) - f[2]) > 1e-9) bad++; if (L.over.length) legsOver++; const P = M.fare(f, 'far'); if (P.over.some(m => [1, 2, 4].includes(m))) single++; if (P.over.length) pair++; }
  ok(`leg by leg is the Shapley value on ${c} roads`, bad === 0, bad); ok('leg by leg: no group better off alone', legsOver === 0, legsOver); ok('by fare alone: never one person', single === 0, single); ok('by fare alone: sometimes two', pair > 0, pair);
  const S = M.shapley(M.ride([10, 20, 30]), 3); ok('3.33, 8.33, 18.33', S.value.map(x => M.fmt(x, 2)).join() === '3.33,8.33,18.33'); ok('six orders', S.rows.length === 6 && new Set(S.rows.map(r => r.o.join())).size === 6); ok('even split: Ana saves nothing', M.fare([10, 20, 30], 'even').pay[0] === 10); ok('shorter first leg: Ana loses', M.fare([5, 15, 25], 'even').over.includes(1)); const F = M.fare([10, 10, 30], 'far'); ok('6, 6 and 12 against 10', F.pay.join() === '6,6,18' && F.over.join() === '3');
  // uniqueness, checked another way: any game is a sum of "all of S needed" games, and the four conditions fix each of those
  for (let q = 0; q < 200; q++) { const w = [0]; for (let m = 1; m < 8; m++) w.push(Math.round(rnd() * 40 - 10)); const d = []; for (let m = 1; m < 8; m++) { let x = 0; for (let s = m; s; s = (s - 1) & m) { const bits = z => z.toString(2).split('1').length - 1; x += (-1) ** (bits(m) - bits(s)) * w[s]; } d[m] = x; } const got = [0, 0, 0]; for (let m = 1; m < 8; m++) { const who = [0, 1, 2].filter(i => m >> i & 1); who.forEach(i => { got[i] += d[m] / who.length; }); } const v = M.shapley(m => w[m], 3).value; ok('built from simple games ' + q, v.every((x, i) => Math.abs(x - got[i]) < 1e-9)); }
  // each condition is needed: a rule that breaks only that one
  const sub = [0, 1, 2, 3, 4, 5, 6, 7], g1 = m => [0, 0, 0, 120, 0, 0, 0, 150][m], g2 = m => [0, 5, 0, 5, 0, 5, 0, 5][m], nul = (v, i) => sub.every(m => v(m | 1 << i) === v(m)), eff = (r, v) => Math.abs(sum(r(v)) - v(7)) < 1e-9, add = r => r(m => g1(m) + g2(m)).every((x, i) => Math.abs(x - r(g1)[i] - r(g2)[i]) < 1e-9), nulls = r => [g1, g2].every(v => [0, 1, 2].every(i => !nul(v, i) || Math.abs(r(v)[i]) < 1e-9)), sym = r => Math.abs(r(g1)[0] - r(g1)[1]) < 1e-9 && Math.abs(r(g2)[1] - r(g2)[2]) < 1e-9;
  const R = { shapley: v => M.shapley(v, 3).value, twice: v => M.shapley(v, 3).value.map(x => 2 * x), order: v => [v(1), v(3) - v(1), v(7) - v(3)], even: v => [v(7) / 3, v(7) / 3, v(7) / 3], active: v => { const a = [0, 1, 2].filter(i => !nul(v, i)); return [0, 1, 2].map(i => (a.includes(i) ? v(7) / a.length : 0)); } }, tag = r => [eff(r, g1) && eff(r, g2), sym(r), nulls(r), add(r)].map(Number).join('');
  ok('four conditions, each needed', tag(R.shapley) === '1111' && tag(R.twice) === '0111' && tag(R.order) === '1011' && tag(R.even) === '1101' && tag(R.active) === '1110', Object.values(R).map(tag).join()); ok('7 and 1,023 groups', 2 ** 3 - 1 === 7 && 2 ** 10 - 1 === 1023);
}

/* shortfalls */
{
  const D = [100, 200, 300], round = a => a.map(x => M.fmt(x, 2)).join(); ok('as printed by Aumann and Maschler', round(M.claims(100, D, 'garment')) === '33.33,33.33,33.33' && round(M.claims(200, D, 'garment')) === '50.00,75.00,75.00' && round(M.claims(300, D, 'garment')) === '50.00,100.00,150.00'); ok('one garment', M.garment(1, 1, 0.5).join() === '0.75,0.25');
  let bad = 0, c = 0; for (const d of [D, [50, 200, 410], [10, 10, 500], [120, 130, 140, 700]]) for (let E = 0; E <= sum(d); E += 5) { c++; const x = M.claims(E, d, 'garment'); if (Math.abs(sum(x) - E) > 1e-6 || x.some((v, i) => v < -1e-9 || v > d[i] + 1e-9)) bad++; for (let i = 0; i < d.length; i++) for (let j = 0; j < i; j++) { const g = M.garment(x[i] + x[j], d[i], d[j]); if (Math.abs(g[0] - x[i]) > 1e-6) bad++; } } ok(`every pair shares by the garment rule in ${c} cases`, bad === 0, bad);
  let many = 0, cases = 0; for (let a = 1; a <= 4; a++) for (let b = a; b <= 4; b++) for (let e = b; e <= 4; e++) for (let E = 0; E <= a + b + e; E++) { cases++; const k = 12; let found = 0; for (let x = 0; x <= a * k; x++) for (let y = 0; y <= b * k; y++) { const z = E * k - x - y; if (z < 0 || z > e * k) continue; const d = [a * k, b * k, e * k], s = [x, y, z]; if ([[0, 1], [0, 2], [1, 2]].every(([i, j]) => Math.abs(M.garment(s[i] + s[j], d[i], d[j])[0] - s[i]) < 1e-9)) found++; } if (found !== 1) many++; } ok(`one and only one such division in ${cases} small cases`, many === 0, many);
  const same = (E, k) => M.claims(E, D, 'garment').every((x, i) => Math.abs(x - M.claims(E, D, k)[i]) < 1e-9); let wrong = 0; for (let E = 10; E <= 590; E += 10) { if (same(E, 'heads') !== (E <= 150)) wrong++; if (same(E, 'share') !== (E === 300)) wrong++; const l = M.claims(E, D, 'garment').map((x, i) => D[i] - x); if ((Math.max(...l) - Math.min(...l) < 1e-9) !== (E >= 450)) wrong++; } ok('lab 6 sentences hold at every step', wrong === 0, wrong);
  for (const E of [0, 600]) ok('ends agree ' + E, same(E, 'heads') && same(E, 'share'));
}

/* prose, wording and registry */
{
  const want = { 'ch1.gain': '89.4', 'ch2.a': '38.9', 'ch2.b': '33.3', 'ch2.c': '44.4', 'ch2.e': '36.1', 'ch2.n': '117,649', 'ch2.envy': '108,893', 'ch3.e': '36.1', 'ch3.own': '33.3', 'ch3.cuts': '5', 'ch4.homes': '102,340', 'ch4.none': '24,786', 'ch4.allfour': '6,012', 'ch7.helper': '10', 'ch7.key': '70', 'ch9.honest': '650', 'ch9.say': '610', 'ch9.price': '605', 'ch9.gain': '45', 'ch9.lose': '155', 'ch9.people': '250' };
  ok('no unpinned number', Object.keys(B).sort().join() === Object.keys(want).sort().join()); for (const k in want) ok('prose ' + k, B[k] === want[k], B[k]);
  global.window = {}; require('../copy.zh.js'); require('../copy.en.js'); const Z = window.ESSAY_COPY.zh, E = window.ESSAY_COPY.en, REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'); ok('only the language is stored; nothing is sent', (app.match(/setItem/g) || []).length === 1 && !/sessionStorage|fetch\(|sendBeacon|XMLHttp|document\.cookie|indexedDB/.test(app)); ok('no typing by the reader', !/type="(text|number|email)"|<textarea|contenteditable/.test(html));
  ok('held pages are not linked', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(html));
  for (const [l, L] of [['zh', Z], ['en', E]]) { ok(l + ' registry title', L['doc.title'].startsWith(REG.title[l])); ok(l + ' registry description', L['doc.desc'] === REG.desc[l]); } ok('page.json: a draft without status, or live', !('status' in PJ) || PJ.status === 'live'); ok('six concepts and the frontier, anchors in the page', REG.concepts.length === 7 && REG.concepts.every(c => /^#ch([1-9]|1[01])$/.test(c.anchor)));
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
